# Feature acceptance

Updated 2026-12-01. Status vocabulary: not_started, research, design, implemented, local_tested, production_tested, external_blocked. Individual checks have their own status; a subsystem inherits its unpassed critical gates.

| ID | Gate | Current status | Required proof |
|---|---|---|---|
| YT-01 | Real recording candidates, including simplified/traditional Chinese | production_tested (narrow) | 光辉岁月 returned multiple artists and original album choice on Dec 1; expand languages and same-name cases |
| YT-02 | Selected recording/release automatically triggers general YouTube search | production_tested (narrow) | Dec 1 v7 actual September, 光辉岁月 and Vespertine requests; matrix incomplete |
| YT-03 | Search + videos.list verifies public embeddable candidates, version labels | production_tested (partial) | Three real queries; native September first-candidate 150 contradicts availability. Mandarin and surround versions need better distinction |
| YT-04 | User can preview and select; late response/retry preserves selection | production_tested (partial) | Real September and Vespertine selection/native playback; delayed-result race tested locally |
| YT-05 | Publication persists chosen URL + recording/release identity | production_tested (narrow) | Two marked temporary shares saved and SQL-read back; actual regex failure repaired; test posts removed |
| YT-06 | Refresh, relogin, another user/device play the same saved choice | production_tested (partial) | Both reloads play; September another account/browser and 390px play. Relogin and physical-device tests still open |
| YT-07 | Configuration/quota/network/auth/no-match/non-embed/invalid-video visible | local_tested (partial) | Mock error mapping and native player errors; production failure states need independent checks |
| YT-08 | Thirty representative nonpreset cases | production_tested (incomplete) | Two partial positive cases, one negative-search pass, 27 not run; supplemental 光辉岁月 and preset regression excluded from count |
| YT-09 | System recommendations use same full flow, gaps resolved | production_tested (partial) | Existing system Potholderz and prototype Hidden Place auto-search/play; native error stop, seek-assisted progression and preset mutual exclusion observed. Cocoon fails embedding; remaining albums/tracks and full uninterrupted queue unpassed |
| SHARE-01 | Song vs album identity and explicit entry-track distinction | production_tested (partial) | Real Vespertine album release, 12 tracks, whole-album video saved; optional entry-track change/save remains unverified |
| SHARE-02 | Edit/delete/likes/comments preserve ownership, video and references | local_tested (partial) | RLS rollback test; real cross-user negative and synchronization tests outstanding |
| IA-01 | Compare actual magazine/work-centered/research prototypes | local_tested (partial) | Real three-structure/fixed-cover-feature prototype; 40 desktop and 40 320px renders; participant task/keyboard/zoom/cost checks open |
| SRC-01 | Rights-aware metadata ingestion with stable provider identity | implemented | Initial Met adapter; no automatic canonical merge or public publication |
| SRC-02 | 120 cultural content sources incl. Chinese/independent/scholarly diversity | research | Source quality + rights checked individually, domain counts enforced |
| RES-01 | 120 design objects and 1200 independent observations | research | Strict validator plus human evidence review; count alone insufficient |

## End-to-end case record

Each run: case_id, UTC time, deployment commit/function version, environment/origin/viewport, input title/artist/kind, recording/release id, redacted request id, provider reason and candidate IDs/version/channel, user preview/selection, database share id and readback, refresh/relogin/second-user result, player state/error, screenshot location, result and blocker. No keys, headers, passwords or bearer tokens.

A video found by the API may be unavailable for the viewer's region or rights. Verify the actual IFrame player on the public origin; distinguish ready from PLAYING and from full-duration availability. Do not download media to test it. A no-result test passes only if it produces a truthful visible outcome and the expected absence is independently reviewed.

## Additional visual and document gates (extension, not replacement)

| ID | Gate | Current status | Required proof |
|---|---|---|---|
| VIS-01 | Stable interaction language plus work-driven visual families | research | Primary visual/historical references; no copied UI system or cover color on every control |
| VIS-02 | 1000 distinct qualified token plans | implemented (five candidates, zero qualified) | Family review, semantic roles/type/shape/density/image/motion, duplicate rejection, contrast and responsive gates; parameter count alone fails |
| VIS-03 | Sourced feature model and five diverse recommendations | design | Fact/inference/user flags and confidence; missing features not invented; initial weights calibrated experimentally |
| VIS-04 | Real desktop/mobile theme choice, default, adjustments and per-share snapshot | local_tested (local draft only) | Publish/reload/cross-user independence; algorithm upgrades preserve old published snapshots |
| ASSET-01 | Work-triggered relevant, rights-cleared dynamic media | research | Work relation and item rights for each asset; no unrelated stock mood images or fixed assets per theme |
| ASSET-02 | GIF/upload/reduced-motion safety and lifecycle | design | Types, bytes, decode/malware/privacy/delete/moderation/rights; pause/static fallback/performance testing |
| DOC-01 | Reader ebook vs research document registries | implemented (five reviewed samples) | Publisher permission, version/ISBN/DOI, actual file/completeness; third-party images separate |
| DOC-02 | Rights-gated document parsing/retrieval with page attribution | local_tested (fixture; provider intake blocked) | Actual PDF text/OCR/TOC/pages and cited claims; no full-book-reading claim from abstract or filename |
| VIS-05 | 20 works in each domain × five rendered recommendations | local_tested (eight-work subset) | 80 works/400 real renders, current/fixed/cover-color/new comparisons, desktop/mobile/task/performance/a11y results |

New deliverables remain required: VISUAL_DESIGN_RESEARCH.md, VISUAL_THEME_REGISTRY.json, VISUAL_MATCHING_SPEC.md, VISUAL_ASSET_REGISTRY.jsonl, DOCUMENT_SOURCE_REGISTRY.csv, DOCUMENT_RESEARCH_EVIDENCE.jsonl, VISUAL_BENCHMARKS.md, VISUAL_TEST_RESULTS.md. None may be called complete merely because its scaffold exists. Prior 120 design objects / 1200 observations / 120 content sources stay independent gates.

## 2 December additional gates — no replacement of original targets

| ID | Gate | Current status | Required proof |
|---|---|---|---|
| EDIT-01 | 50 publications ×10 independent interior/spread/case studies | research | 56 discovery candidates;3 publications partially visually observed, none passed10-case gate; exact scope in editorial ledger |
| EDIT-02 | Composable layout capabilities, same-content controls and four-domain experiments inside Atelier | local_tested (two-work pre-final subset) |3 provisional methods; current/card controls; real Wheat Field and MM..FOOD observations. Final integration/all-domain/task/aesthetic qualification pending |
| NAV-01 | All source routes/states/entries/redundancy audit | local_tested (static only) |80 typed nodes/67 edges/160 code anchors,8 static journeys; live task cost and consolidation proposals unverified |
| TAX-01 | Real fine-grained multi-axis cultural classification | local_tested (catalog subset) |2228 official IDs/names,2 lexical enrichments/76 aliases/7 sourced edges; other facets/cultural histories incomplete. No actual browser search acceptance |
| REC-01 | Scale-appropriate future recommendation research/interfaces | research | actual methods/limits/dated sources, consent/domain isolation/explanation/clear/off/diversity; no premature tracking/model |
| PHOTO-01 | Real content-related image roles and reading rhythm | research | source/author/item rights, varied composition and responsive/cropping/task evidence; no unrelated stock or fake documentary images |

## 3 December — cumulative verified inventory, not completion by tooling
- Original design objects4 partially studied /120;0 complete ten-dimension object reviews.120 full reviews remain;116 not yet admitted.
- Original design evidence13 traceable records /1200;1187 further records needed. Schema/link gate passed; record admission is not complete design-to-production/user acceptance.
- Content sources13 reviewed within stated scope /120:film2,music5,books4,art2;107 remain. One additional AIC source is rights_pending and excluded. Reviewed source entry does not mean provider intake is fully integrated.
- Publications56 discovery leads,3 actually have interior observations;2 reach10-case material threshold.23 eligible unique interior cases (Emigre11,Citizen10,Circular2);one separate advertisement excluded.48 publications still below10;distribution-aware minimum478 further cases required (the11th Emigre case cannot cover another publication).0 publications fully accepted through all transfer/user-aesthetic checks.
- Visual plans:5 provisional families;0 qualified full plans /1000.1000 remain; no multiplied parameters counted.
- New physical asset intake:4 distinct exact-ID CC0 images downloaded and viewed;one applied to Library,three accumulated for relevant contexts. This is not a general photography/materials library completion.

## 3 December correction supersedes prior inventory and ordinary-play assumption
Ordinary music listening defaults to Apple30s; fullYouTube requires explicit choice. Uploaded audio and explicitly labelled original-playlist players remain distinct actions. Missing or failed preview must never silently start a video. Global media ownership must survive modal close; actual native progress is required, not retained iframe alone. Related cover→reading and distinct30s→preview, visible on keyboard/touch/narrow screen. Current code implemented and locally tested within the precise TEST_RESULTS scope; production and complete all-entry audit pending.

Corrected cumulative inventory:4partial design objects,0complete/120;10eligible original product observations,3additional specialist observations excluded from1200,1190remain.13reviewed cultural sources/120.57publication leads,4with actual interiors,24eligible unique cases;2ten-case material gates,0full publication acceptance;477distribution-aware minimum further cases.0qualified visual schemes/1000. Ten new specialist image observations are separate from original1200 and do not count as ten themes or ten website objects.

Specific public gate update: native full-video Detailsclose/Today continuity passed on beaf0bb and savedMFDOOMbaseline retained. This does not accept the fullplayer (resize/drag stillopen), fullalbumqueue/nativeendtoend, recordingidentity or30nonpreset matrix. Current real-search film-duet mismatch requires explicit-version choice after newlabelgate, not automatic success.
