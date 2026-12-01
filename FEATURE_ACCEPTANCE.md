# Feature acceptance

Updated 2026-12-01. Status vocabulary: not_started, research, design, implemented, local_tested, production_tested, external_blocked. Individual checks have their own status; a subsystem inherits its unpassed critical gates.

| ID | Gate | Current status | Required proof |
|---|---|---|---|
| YT-01 | Real recording candidates, including simplified/traditional Chinese | production_tested (narrow) | 光辉岁月 returned multiple artists and original album choice on Dec 1; expand languages and same-name cases |
| YT-02 | Selected recording/release automatically triggers general YouTube search | external_blocked | Dec 1 authenticated request reached v5 and returned unconfigured; server key absent |
| YT-03 | Search + videos.list verifies public embeddable candidates, version labels | local_tested | Mocked details filtering; real nonpreset acceptance outstanding |
| YT-04 | User can preview and select; late response/retry preserves selection | local_tested | Delayed-result DOM regression PASS; real provider selection and browser playback still required |
| YT-05 | Publication persists chosen URL + recording/release identity | external_blocked | Real UI publication in an authorized test target; query exact row; never infer from schema |
| YT-06 | Refresh, relogin, another user/device play the same saved choice | external_blocked | Second identity plus desktop/mobile player state and error capture |
| YT-07 | Configuration/quota/network/auth/no-match/non-embed/invalid-video visible | local_tested (partial) | Mock error mapping and native player errors; production failure states need independent checks |
| YT-08 | Thirty representative nonpreset cases | design | research/youtube-acceptance-cases.json; no preset ID or mocked response may satisfy a real case |
| YT-09 | System recommendations use same full flow, gaps resolved | not_started | Five old album gaps and per-song matching still open; old 25/30 album playback is historical |
| SHARE-01 | Song vs album identity and explicit entry-track distinction | implemented | Old rollback tests and Donuts browser observation are dated Nov 22, not full public acceptance |
| SHARE-02 | Edit/delete/likes/comments preserve ownership, video and references | local_tested (partial) | RLS rollback test; real cross-user negative and synchronization tests outstanding |
| IA-01 | Compare actual magazine/work-centered/research prototypes | research | Same works/tasks at 1440, 768, 390 and 320 CSS px; keyboard, reduced-motion, scroll/click cost |
| SRC-01 | Rights-aware metadata ingestion with stable provider identity | implemented | Initial Met adapter; no automatic canonical merge or public publication |
| SRC-02 | 120 cultural content sources incl. Chinese/independent/scholarly diversity | research | Source quality + rights checked individually, domain counts enforced |
| RES-01 | 120 design objects and 1200 independent observations | research | Strict validator plus human evidence review; count alone insufficient |

## End-to-end case record

Each run: case_id, UTC time, deployment commit/function version, environment/origin/viewport, input title/artist/kind, recording/release id, redacted request id, provider reason and candidate IDs/version/channel, user preview/selection, database share id and readback, refresh/relogin/second-user result, player state/error, screenshot location, result and blocker. No keys, headers, passwords or bearer tokens.

A video found by the API may be unavailable for the viewer's region or rights. Verify the actual IFrame player on the public origin; distinguish ready from PLAYING and from full-duration availability. Do not download media to test it. A no-result test passes only if it produces a truthful visible outcome and the expected absence is independently reviewed.
