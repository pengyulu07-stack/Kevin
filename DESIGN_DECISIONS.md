# Evidence-to-implementation decisions

## D-YT-001 — distinguish configuration failure

Evidence: Dec 1 production UI September request plus structured service log, request 225a3596-baf3-4e48-af8f-80117f50a4f1; YouTube search/list, videos/list and policy docs checked. Problem: unconfigured and invalid server configuration both displayed a generic temporary problem, encouraging futile retries. Alternatives: silent fallback, generic retry, actionable diagnosis. Choice: explicit missing-server-key/API-access message; manual URL and No video remain available. No credentials/provider raw error are shown.

Implementation: src/music-video-search.js messages + diagnostic dataset; supabase/functions/song-video-search/index.ts request id/allowlisted reason/count/timing log; helpers.js providerFailure handles both search and details errors. JWT and existing database preserved. Tests: check-sharing mock; production log confirms missing config. Full search remains blocked.

## D-YT-002 — preserve an explicit selection during asynchronous results

Evidence: source audit of render/run in src/music-video-search.js. Old render always replaced the stage and replaced preset candidates with returned candidates. A user could choose/preview while the provider request was pending, then lose the visible choice/player. Alternatives: disable all choices until response, cancel remote search on selection, merge and retain the selected candidate. Choice: deduplicate by URL, retain selectedItem until identity changes, keep mounted stage on response; explicit play remains separate. A request generation guard prevents old work results from overwriting a new work.

Validation: delayed-provider DOM regression checks selected URL/button/stage; input identity change clears selection; failure reason stays visible even when preset choices exist. Production playback and persistence are separate gates.

## D-RES-001 — partial evidence is visible and fails final acceptance

Problem: old screened links risk being counted as completed observations. Choice: structured CSV/JSONL records, reading-depth flags, independent design/content registries, field-specific rights, and a validator with a strict final-count gate. No generated filler observations. Implementation: RESEARCH_PROTOCOL.md, registries, scripts/check-research.py. Strict failure is expected until the whole corpus is genuinely reviewed.

## D-SRC-001 — start ingestion with explicit museum identity

Evidence: Met collection page/API/Open Access policy, SRC-met. Choice: exact numeric museum id → bounded metadata → provenance + only isPublicDomain images → local review queue. Alternative fuzzy auto-merging rejected: same title is not same work. Source/creator/work/post remain separate concepts. Adapter cannot ingest arbitrary URLs or publish. Validation: real endpoint smoke test, stable id, image rights condition, duplicate upsert, error record. Other adapters remain planned.
