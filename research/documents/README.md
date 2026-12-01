# Document intake sample

Public release candidates:

- `DOCUMENT_SOURCE_REGISTRY.csv`: five individually checked books, with reader/research access separated.
- `DOCUMENT_RESEARCH_EVIDENCE.jsonl`: seven source-located notes, with actual reading depth.
- `research/documents/reading-2026-12-01.md`: source identities, edition correction, chapter/page locators and access failures.
- `research/documents/resource-cards.json`: five reader-facing metadata cards; no full text or book images.
- `scripts/document-intake.py` and `scripts/check-document-intake.py`.

**Exclude `research/documents/local-only/` completely from public GitHub uploads and deployment packaging.** Static build currently does not copy research directories, but manual release code must honor this boundary too. The nested ignore file is an additional guard, not a substitute for release review.

Validated local command (bundled Python with pypdf):

```sh
/Users/kevinlu/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 scripts/check-document-intake.py
```

Run from `/Users/kevinlu/Documents/Codex/2026-10-27/new-chat-3/sites/daytone-free`. Rechecked on 1 December: this interpreter resolves `pypdf 6.21.4`. The shell's default `python3` does **not** contain pypdf and is not the interpreter used for the PASS result. No new package installation is needed in this workspace.

Use the same interpreter for intake, for example:

```sh
/Users/kevinlu/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 scripts/document-intake.py DOC-MUNSELL-1919
```

That intake command requires actual authorized network access and remains subject to the recorded provider 429. It is shown for reproducibility, not claimed as a successful current download.

This passes URL/origin/rights/size/signature/EOF/hash gates and exercises the parser with a generated local fixture. It is not real-provider download acceptance.

An allowed licensed/PD document may be prepared locally by `document-intake.py DOC-ID`. Current registered accessible file still faces a 429. For a source limited to personal reading, an explicit `--reading-only` request can download it without exporting a full-text corpus. A link-only/sample record cannot be ingested. No implicit change of rights occurs merely because a PDF link works.

Only an existing licensed text intake can be queried with `--query`; returns bounded literal matches with PDF page indices. It is lexical matching, not semantic retrieval, chapter inference, OCR or an AI research answer. Printed page labels need actual page verification and differ from PDF indices.

No source PDF completed local intake in this phase. Munsell is an actual web-PDF selected-page reading example, not a fictitious local checksum or completed full-book reading. No 120-source corpus or autonomous research system is claimed. The script is a trusted-source prototype, not a general malicious-upload scanner or production document service.
