# Editorial design and digital composition

User supplement retained verbatim in requirements/2026-12-02-editorial-taxonomy.txt. All original targets remain. Additional target: at least50 meaningfully varied publications, at least10 independent useful interior/spread/case studies each. No double counting the original1200 product-design evidence.

Entry: existing atelier.html, 杂志排版 area. References and exact reading boundaries: research/editorial/reading-2026-12-02.md. Machine-readable capabilities: public/editorial-layout-library.json. Candidate pool: EDITORIAL_PUBLICATION_REGISTRY.csv. Three publications have partial actual interior observations, one has designer-text reading; others remain discovery leads. Zero publications passed ten-case/full quality gate.

## Evidence to implementation

| Observed problem | Alternatives | Current experiment | Source basis | Code | Acceptance |
|---|---|---|---|---|---|
| A work's only difference was mostly palette/family | Full-page raster, arbitrary overlays, composable text/image rules | Three layouts independent of five art directions; ordinary-card and current-page controls | Emigre11, Citizen, Circular22; exact exclusions in reading note | src/editorial-layout.js, src/editorial-study.css | Actual browser desktop/mobile and user-task comparison pending |
| Huge Atelier page mixes study, documents and new-work search | New page per tool, hide every section, grouped research areas | Same Atelier with four task regions; visible work/size controls | New user request plus current source audit | src/atelier-sections.js | Browser switch/back/refresh/keyboard pending |
| Poster-like text may conceal source/action | Hover-only controls, duplicated headings, fixed action band | Existing persistent task controls and DOM reading order retained | Transfer limits from real print spreads | src/work-view.js | No conversion/readability superiority claim |
| Album preview button had no handler in standalone renderer | Include entire main-site globals, start YouTube, native audio fallback | Explicit iTunes preview separate from YouTube; visible failure; no silent substitute | Existing acceptance and observed source missing DaytoneListen in standalone | src/music-playback.js | Real audio plus no-search check pending |
| Library cover behaves differently from Today | Keep inconsistency, cover always plays, cover opens detail | Cover opens detail; explicit30s and YouTube controls | Static all-route audit | src/site-navigation.js | Real main-site click test pending |

## Combination and quality

Each method records slots, image ratio, text hierarchy, reading rhythm, fit/exclusion, mobile rules, source and validation. It is a small vocabulary to expand through evidence, not three allegedly complete universal templates. Compatibility uses content length, real image availability, rights and reading purpose; genre alone cannot choose a composition. Music preference and visual direction remain separate. User selects an art direction explicitly in this research surface; no inference from listening behavior.

Current themes remain five research candidates and zero human-qualified final themes. A method × family parameter product is not new accepted themes. No1000 claim. Current screenshot comparisons are not a replacement for80-work/400-preview acceptance. Expanded50/500 corpus remains open and must include non-Western, contemporary, traditional, experimental and digital-to-print counterexamples, with accessible full sequences rather than only covers.

## Provisional matching and snapshots

Editorial composition participates in a small inspectable candidate ranking: sourced true work features above the confidence gate, current image availability and an explicit visual-method choice. Genre, artist popularity and behavioral music preferences are not inputs. Scores are uncalibrated hypotheses; missing image excludes automatic photo-layout suitability while manual image-free exploration remains available. UI exposes reasons/candidates and preserves the user's method rather than forcing a winner. Current local snapshot records layout ID and library version; frozen public composition/CSS publication remains a separate unimplemented gate.

Browser availability changed during this phase. See TEST_RESULTS.md for the exact pre-final two-work observations and later code/mock-only verification; no56-publication,500-case or expanded multi-domain browser acceptance claim.

## 3 December: corrected evidence and completed first ten-case batches
Emigre:12 actual scans independently viewed by root,11 editorial layouts eligible,20–21 advertisement excluded. Citizen:15 official case-study images viewed,10 unique interiors eligible; cover images03/05/08/09 and detail10 duplicating11 excluded. Original3+3 descriptions replaced, not added again. Circular retains2 earlier partial observations. Total24 records,23 eligible cases,3 publications with interior observations,2 reaching ten-case material gate; none has completed full transfer/user aesthetic acceptance. Source scan files remain local-only. Research-to-product detail: research/product/20261203/research-application.md.
