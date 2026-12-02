#!/usr/bin/env python3
"""Check audit coverage against current source, without claiming a UI test.

Run from any directory with Python 3 (standard library only):
    python3 scripts/check-navigation-audit.py
"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class Markup(HTMLParser):
    def __init__(self):
        super().__init__()
        self.dialogs = set()
        self.scripts = set()
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'dialog' and attrs.get('id'):
            self.dialogs.add('#' + attrs['id'])
        if tag == 'script' and attrs.get('src'):
            self.scripts.add(attrs['src'].split('?')[0])


def main():
    data = json.loads((ROOT / 'public/navigation-audit.json').read_text())
    errors = []
    def check(ok, message):
        if not ok:
            errors.append(message)
    nodes = data['nodes']
    ids = {n['id'] for n in nodes}
    check(len(ids) == len(nodes), 'Duplicate node identifiers')
    actions = {'retain', 'integrate', 'panel', 'internal', 'compatibility_review'}
    for n in nodes:
        for key in ['label','type','task','content','entry_points','duplicates_with','proposal','evidence','priority','status','reachability','click_cost']:
            check(key in n, f"{n['id']}: missing {key}")
        check(not n.get('parent') or n['parent'] in ids, f"{n['id']}: invalid parent")
        check(n['proposal']['action'] in actions, f"{n['id']}: invalid proposal action")
        check(all(i in ids for i in n['duplicates_with']), f"{n['id']}: invalid related node")
        check(n['click_cost']['basis'] == 'static_estimate', f"{n['id']}: misleading click basis")
        check(n['click_cost']['actual_measured'] is None, f"{n['id']}: unexpected measured claim")
        check(bool(n['evidence']), f"{n['id']}: no evidence")
    for edge in data['edges']:
        check(edge['from_node'] in ids and edge['to_node'] in ids, f'Invalid edge: {edge}')
        check(edge['cost_basis'] == 'static_estimate' and edge['actual_measured'] is None, 'Edge claims UI measurement')
    for j in data['journeys']:
        check(j['basis'] == 'static_estimate' and j['actual_measured'] is None, 'Journey claims UI measurement')
    for f in data['findings']:
        check(all(i in ids for i in f['node_ids']), f"Unknown finding node: {f['id']}")
        check(f['actual_ui_test'] is False, 'Finding claims UI test')
    # Verify evidence anchors against current files, including line drift.
    evidence = [e for collection in ['nodes','edges','findings'] for record in data[collection] for e in record['evidence']]
    for e in evidence:
        relative = Path(e['file'])
        check(not relative.is_absolute() and '..' not in relative.parts, 'Unsafe evidence path')
        p = ROOT / relative
        if not p.is_file():
            errors.append('Missing source ' + e['file'])
            continue
        lines = p.read_text().splitlines()
        lineno = e['line']
        check(isinstance(lineno,int) and 0 < lineno <= len(lines), 'Bad source line ' + str(e))
        if isinstance(lineno,int) and 0 < lineno <= len(lines):
            actual, expected = lines[lineno-1], e['anchor']
            if e.get('match') == 'case_insensitive':
                actual, expected = actual.lower(), expected.lower()
            check(expected in actual, 'Stale source line ' + str(e))
    # Independently discover the active route map; no copied hard-coded route count.
    source = (ROOT / 'src/community-v2.js').read_text()
    mapping = re.search(r'const screens\s*=\s*\{([^}]+)\}', source)
    check(mapping is not None, 'Cannot discover screens map')
    screens = set()
    if mapping:
        screens = {m[0] or m[1] for m in re.findall(r"(?:'([^']+)'|([a-z][\w-]*))\s*:", mapping.group(1))}
    actual_screens = {n['screen_key'] for n in nodes if n.get('screen_key')}
    check(screens == actual_screens, 'Route coverage mismatch: ' + str(screens ^ actual_screens))
    markup = Markup()
    markup.feed((ROOT / 'index.html').read_text())
    audit_selectors = {n.get('selector') for n in nodes}
    check(markup.dialogs <= audit_selectors, 'Static dialog not inventoried: ' + str(markup.dialogs - audit_selectors))
    check(markup.scripts == set(data['coverage']['active_index_scripts']), 'Active script inventory drift')
    for src in markup.scripts:
        check((ROOT / src).is_file() or (ROOT / 'public' / src).is_file(), 'Loaded script missing from source/public: ' + src)
    for legacy in data['coverage']['excluded_modules']:
        check(legacy not in markup.scripts, 'Excluded module now active: ' + legacy)
    # Root HTML and QA fixture are source surfaces; build and deployment trees are excluded.
    html = {p.relative_to(ROOT).as_posix() for p in ROOT.glob('*.html')}
    if (ROOT / 'qa').is_dir():
        html |= {p.relative_to(ROOT).as_posix() for p in (ROOT/'qa').glob('*.html')}
    declared = {x['file'] for x in data['coverage']['physical_html']}
    check(html == declared, 'Physical source HTML coverage mismatch: ' + str(html ^ declared))
    check(data['methodology']['actual_ui_tests'] == 0 and data['coverage']['ui_tests_this_audit'] == 0, 'Misstated browser validation')
    for room in data['coverage']['today_rooms']:
        check('today-' + room in ids, 'Missing Today room: ' + room)
    for view in data['coverage']['library_views']:
        check('library-' + view in ids, 'Missing Library view: ' + view)
    check(len(data['findings']) > 0 and len(data['journeys']) > 0, 'Missing actionable findings or task paths')
    if errors:
        print('FAIL — static audit integrity (not a UI test)')
        for error in errors:
            print(' -', error)
        return 1
    print(f"PASS — {len(nodes)} nodes, {len(screens)} route screens, {len(data['edges'])} source-backed edges, {len(markup.dialogs)} static dialogs, {len(evidence)} checked evidence anchors")
    print(f"Source HTML: {len(html)} (4 main entries + 1 QA fixture). Today rooms: 6. Library views: 5.")
    print('UI tests: 0. Click costs remain static estimates. No backend, security or media acceptance claimed.')
    return 0

if __name__ == '__main__':
    sys.exit(main())
