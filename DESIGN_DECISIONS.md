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

## D-YT-003 — separate regex length from repetition

Evidence: real September publish returned invalid repetition count; inspected songs_video_url_check and PostgreSQL regex bounds (https://www.postgresql.org/docs/current/functions-matching.html, 9.7.3). Alternatives: reduce accepted URLs to 255 characters, weaken validation, or preserve HTTPS/whitespace rule and use char_length <=2048. Chose the last. Implementation: migrations/20261201_fix_song_video_url_constraint.sql applied production. Actual boundaries and song/album inserts passed; unchanged RLS.

## D-SRC-002 — context is not the member's voice

Evidence: actual Vespertine composer populated Your note with a disambiguation list and public About reused it. An exact title plus artist mention and the word album was insufficient. Alternatives: auto-fill with a disclaimer, ask for every source use, or keep source context in a separate attributed panel. Chose the separate panel; user can write freely. Reject disambiguation pageprops/text before identity/category checks; require category in introductory paragraph, including Chinese. Implementation: src/song-research.js and src/work-research.js. Local observed-failure fixtures pass; browser production verification tracked independently.

## D-YT-004 — do not silently substitute failed videos

Actual September candidate B2mmDEv0OEk was returned after API checks yet failed native player 150. The user can preview another candidate; the selected aqZxIL4YE2I persisted and played for another account and at 390px. Retain visible native error and explicit user version choice. API response cannot certify region/rights playback; do not auto-publish the first candidate or replace a user's saved choice silently. General catalog language/version distinction remains a known improvement.

## D-VIS-001 — compare composition separately from information structure

Evidence VR-003 PLOS experiment limits and VR-001/002/019/020 historical/graphic sources in research/visual-reading-2026-12-01.md; current IA hypotheses. Choice: actual iframe rendering with appearance and IA as independent controls, five complete family previews plus single-plan inspection. No palette-only success claim. First eight works expose image/no-image and edition differences. Implementation atelier.html, src/atelier*, work-view.html, src/work-view.js, visual-engine.js. Recorded 40 desktop and 40 320px renders; no human winner yet.

## D-VIS-002 — no invented cover in the image-free case

Actual Pride comparison initially repeated the same large title in a fabricated cover block and the page heading. This consumed space without helping identify an edition. Changed to one title axis with an accent rule; retained source/version evidence. Temple Gardens remains without downloaded image because the institution restricts it. Root image-source URLs were checked; an incorrect Caligari MoMA object URL was rejected and replaced with the actual preservation event page.

## D-MUSIC-005 — lazy per-track queue instead of full-album-only support

Official IFrame state/error/autoplay documentation plus explicit latest user requirement. Shared controller binds stable track identity and searches only on play/advance. Saved video is immutable unless user explicitly edits; unrequested observed live/cover/remaster/language tags stop automatic choice, not secretly rewrite a recording. Native error stops; natural played→ended advances once; other preview frames pause. This is title-label evidence, not acoustic fingerprinting. Local boundary tests pass; production outcome separate.

## D-DOC-003 — expose actual reader resources, not an imaginary corpus

Publisher/full PDF/sample metadata and Munsell selected PDF pages are documented in DOCUMENT_RESEARCH_EVIDENCE.jsonl. Reading Table now shows five resources with rights, access and reading-depth distinctions; Klee remains sample, OBP PDF failure explicit, Munsell edition corrected to actual1919 title page. Local intake gates exist but no provider file passed full local intake. No PDF, extracted full text or third-party image is published in this change.

## D-ID-006 — filter entity type before the confirmation click

Production In the Mood for Love query offered a same-name EP and scientific article alongside the actual film; post-click P31 validation would reject them, but would waste the user's choice. Fetch candidate entity types in one bounded batch before displaying, retain strict validation on resolve and explicit unsupported-type outcome. Local mixed-type fixture verifies only film is offered. Cache the exact fetched entity within that candidate to avoid duplicate entity reads. Also preserve a newly selected local work and current theme/layout/size in the comparison URL so refresh does not drop it back to the sample set.

## D-EDIT-007 — composition as sourced capabilities

Evidence: research/editorial/reading-2026-12-02.md and EDITORIAL_EVIDENCE.jsonl. Same content formerly mostly changed family/palette; alternatives were raster spreads, random overlays or controlled text/image rules. Chose photo opening, parallel evidence margin and display-title rhythm with fixed media/source/note controls, plus current/card controls. Specific print exclusions are documented; no hidden captions or rotated controls. Implementation: editorial-layout.js/editorial-study.css, existing Atelier area. Two works initially observed locally; final browser/aesthetic/task gates open. Methods×families are not additional qualified themes.

## D-NAV-008 — one study location, explicit reading vs playback

New research remains in existing Atelier, grouped by actual task with URLs/back restoration. Static route audit separates reachable source routes from old snapshots. Found Today/Library cover inconsistency; chose cover→reading in Library with explicit30s and YouTube actions. Actual collection renderer passes mocked event tests; public clicking remains unverified. Standalone Apple preview had no DaytoneListen dependency, now native audio fallback plays and never silently switches to YouTube; real local playback recorded.

## D-TAX-009 — provider identity is not cultural certainty

Official MusicBrainz core directory supplies2228 stable IDs/names; only selected aliases/relations enriched with provenance. Public bounded search, no blank menu; exact labels may be ambiguous and do not auto-merge. No bulk user-post retagging, invented hierarchy, genre→color mapping or implied personality. Recommendation stays separate research/interfaces without new tracking.

## DD-20261203 — Library reading, explicit media and intact imagery
Evidence: corrected Emigre06–07/12–13/22–23 image–text counterpoint; Citizen16 complete photographs and photo/reading alternation; Met824468 book-cover context, exact-ID CC0 response and actual downloaded file. Current problem: selected Library preview controls entered ordinary YouTube route, narrow screen overflowed the search/action row, generic album-details labels obscured release identity, cover had no direct keyboard enlargement. Alternatives: retain giant identical cards and overlay controls; move all context into a new experimental lab; or retain the Library index and improve its primary reading sequence. Chosen third: separate30s from YouTube, identify the album by name, four/two-column responsive grid with stable controls, source-labelled book paper in Library heading, full artwork enlargement with Escape/focus return, reduced-motion section navigation. Implementation: index.html,src/music-catalog.js,src/editorial-detail.js,src/music-index.css. Real local browser checks:1440/390px no horizontal overflow; native Hunter Apple preview4.9s ready4 with zeroYT frames; cover→details; overlayEscape→cover; comment→textarea. GuestYT reached visible sign-in gate, not playback acceptance. No new visual family accepted; no genre→colour rule. Final production check recorded separately.

## DD-20261203-PREVIEW — fix explicit choice before aesthetic redesign
Evidence: actual public Tomorrow ordinary button→YouTube; native Close To You150; actual Portishead computed100%-width double buttons. Official IFrame state/error requirements and W3C hover/focus explanation support task boundaries; five original design case studies remain supplementary research, not a selected universal art direction. Alternatives: change only labels; remove saved videos; or make the default controller preview-only and retain explicit video actions. Chose third: open defaults to exact title+artist Apple preview; fullVideo owns full playback; no-preview/error never starts YouTube. Explicit search-again can bypass a failed saved choice without persistence. Modal posters and album queues delegate to global controller, whose lifecycle survives modal closure. Related artwork and preview use separate sibling controls; focus/touch/narrow screens expose the preview. Track rows retain44px controls but avoid two full-width rectangles. Code:listen.js,music-playback.js,music-video-player.js,main.js,community-v2.js,music-catalog.js,editorial-detail.js,site-navigation.js,social.js,playlists.js,music-index.css. Actual local audio/related/track/lifecycle evidence in TEST_RESULTS. Full video continuity and broad path acceptance pending production native tests; no global aesthetic winner.

## DD-20261203-LIFETIME — a stable media parent across native modality
Actual production native18.84→0 reset disproved the earlier assumption that controller retention was enough. Original Chrome moveBefore engineering explanation identifies remove/reinsert resets; actual WebView lacks that API. WHATWG issue10811 establishes why an outside popover can be inert under a modal. Compared state-preserving move (unsupported here), hidden player/restarting seek (fails requirements), unrelated popover (inert), custom modal focus/inert framework (larger regression surface), and one stable native presentation shell. Chose the last: permanent media subtree, native modality around active reader plus player; nonmodal visible player between readers; closed empty shell; active-reader inertness/Escape/focus return maintained. Reading content is adopted before any native media starts. No artwork/layout aesthetic selected by this engineering change. Native production progress, frame identity/dimensions, stop and desktop/mobile controls remain the acceptance proof.

## DD-20261203-EVENING — distinct cover actions and native media states
Actual user screenshots and native baseline: Fire Related button72x44 below a72x72 cover created a116px sleeve; source URL existed, native time0/durationNaN/ready0; partial curl timed out after14721bytes despite206. Navidrome original keyboard/pointer/clipping fixes and Spotify actual original mini-player modes support separate sibling controls inside a stable image box, not nested buttons or transparent interception. Alternatives of a below-cover bar, duplicated large Apple/YouTube controls and hover autoplay rejected. Related uses Apple30s; Today image overlay explicitly YouTube; remaining cover opens details. Opacity/pointer state and focus-within preserve geometry; touch action stays visible.
Audio now distinguishes loading, real progress, pause/end, permission rejection, decode/resource errors and12s no-progress timeout; terminal failure cancels resource and hides invalid native0:00, explicit retry repeats exact selected resource. No provider/version/DB substitution. Native source tests obtained30.019s duration and actual currentTime for the four screenshot songs, but CDN stalls remain; do not call all reliable.
Window comparison: uniform scale shrinks native controls; newiframe resets playback; chosen stable-DOM layout states retain media. Compact changes supplementary content while playing, expanded restores it; error/candidate choices remain available. Width resize and move support pointer and keyboard with viewport clamping. Arbitrary-height resize and full artwork-driven player art direction remain unimplemented/unqualified. Local measured UI checks in controls-local.json; exact native lifecycle requires final deployed test.
