#!/usr/bin/env python3
import argparse, collections, csv, json, re
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('--acceptance',action='store_true');args=p.parse_args()
def csv_rows(name):
    with (ROOT/name).open() as file:return list(csv.DictReader(file))
design=csv_rows('DESIGN_SOURCE_REGISTRY.csv');content=csv_rows('CONTENT_SOURCE_REGISTRY.csv');rights=csv_rows('SOURCE_RIGHTS_MATRIX.csv')
evidence=[json.loads(line) for line in (ROOT/'DESIGN_EVIDENCE.jsonl').read_text().splitlines() if line.strip()]
required='id object_id site page url accessed_at material_type reading_depth evidence_locator problem observation rationale strengths limitations fit application implementation validation'.split()
for rows,key in [(design,'id'),(content,'id'),(evidence,'id'),(rights,'source_id')]:
    ids=[row[key] for row in rows];assert len(ids)==len(set(ids)),f'duplicate {key}'
objects={row['id']:row for row in design};source_ids={row['id'] for row in content}
seen=set()
for row in evidence:
    assert all(row.get(key) for key in required),(row.get('id'),'missing evidence field')
    assert row['object_id'] in objects
    assert row['reading_depth'] in ['text_sections_read','browser_observed','interaction_tested','official_document_sections_read']
    assert row['url'].startswith('https://') and re.match(r'^\d{4}-\d\d-\d\d',row['accessed_at'])
    fingerprint=(row['object_id'],row['observation']);assert fingerprint not in seen;seen.add(fingerprint)
    for locator in row['evidence_locator'].split(';'):
        path=locator.strip().split('#')[0]
        assert (ROOT/path).is_file(),f'missing evidence artifact {path}'
for row in rights:assert row['source_id'] in source_ids
assert source_ids=={row['source_id'] for row in rights},'every source needs rights entry'
for row in content:
    assert all(row.get(key) for key in ['id','name','domain','type','official_url','content_url','access_mode','language','fields','rights','update_method','status','last_checked','reliability','display'])
for name in ['RESEARCH_PROTOCOL.md','INFORMATION_ARCHITECTURE.md','DESIGN_DECISIONS.md','FEATURE_ACCEPTANCE.md','TEST_RESULTS.md','BLOCKERS.md','CHANGELOG.md']:
    assert (ROOT/name).is_file()
eligible=[row for row in evidence if row.get('counts_as_product_design_evidence',True)]
counts=collections.Counter(row['object_id'] for row in eligible)
progress={'design_objects':len(design),'design_objects_with_ten_records':sum(counts[row['id']]>=10 for row in design),'evidence_records':len(eligible),'traceable_records_including_specialist':len(evidence),
          'design_by_domain':dict(collections.Counter(row['domain'] for row in design)),
          'content_by_domain':dict(collections.Counter(row['domain'] for row in content if row['status']=='reviewed')),
          'targets':{'design_per_domain':30,'evidence_total':1200,'evidence_per_object':10,'content_per_domain':30},
          'quality_review':'manual_required'}
(ROOT/'research/progress.json').write_text(json.dumps(progress,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(progress,ensure_ascii=False))
if args.acceptance:
    for domain in ['film','music','books','art']:
        assert progress['design_by_domain'].get(domain,0)>=30,f'{domain}: fewer than 30 design objects'
        assert progress['content_by_domain'].get(domain,0)>=30,f'{domain}: fewer than 30 reviewed content sources'
    assert len(eligible)>=1200 and all(counts[row['id']]>=10 for row in design),'evidence target incomplete'
print('PASS: current dataset schema and evidence links' if not args.acceptance else 'PASS: final quantity gates; human quality review still required')
