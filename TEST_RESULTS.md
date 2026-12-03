# Test results

## 2026-12-01 current audit

Base production main: 0046680d1ca80ab0bc5a771168d14bf7332c799f. Compared with b33cb190a05de01e7b73b7a04537916d07dad679: eight intervening commits only change news-feed.json. Supabase search v4 active at start; v5 deployed with auth retained.

| Check | Result | Scope / evidence |
|---|---|---|
| Real 光辉岁月 title-only recording search | PASS, narrow production check | Ten candidates including multiple artists; chose Beyond / 命運派對; original Apple recording 1443905206 |
| Automatic YouTube after that selection | BLOCKED | Two visible candidates were preset library; general search unavailable, not counted as API success |
| September / Earth, Wind & Fire | BLOCKED | Real catalog candidates; selected 1456623340; authenticated server v5 reason unconfigured, request 225a3596-baf3-4e48-af8f-80117f50a4f1 |
| Database aggregate | OBSERVED | 43 songs, all share_type=song; video_url count 0; no evidence of an album or saved selected video in production |
| Endpoint status aggregate | OBSERVED | Initial two POST and two OPTIONS requests returned 200; this did not prove functional success |
| check-sharing.mjs | PASS | Mock network only: auth, public/embeddable filter, duration, missing config, provider error allowlist, safe album metadata/stale identity |
| check-music.mjs | PASS | Syntax and existing catalog/search invariants; bundled metadata is not editorial or playback acceptance |
| Static build | PASS | Local build after code changes; publication separately recorded in CHANGELOG |

Local screenshots: research/screenshots/youtube-failure-before-20261201.jpg (form context; error text below viewport, so this image alone is not proof of the error) and met-work-desktop-20261201.jpg. The latter captures a provenance selection after a desktop observation; not a mobile test. Browser test drafts cancelled without publishing.

## Historical evidence

Nov 20: 30 PLAYING videos covered 25/30 curated albums on the public origin. This is dated preset playback evidence, not general search or Dec 1 acceptance. Nov 22: owner/identity SQL transaction rollback and Donuts album/31-track UI observation, no real public album publication. Keep original research and release files; do not reset their dates.

## Outstanding

Thirty real nonpreset end-to-end cases; actual selected video save/readback; refresh/relogin; second-user and mobile playback; edited share behavior; quota/provider/invalid-video production failures; five curated album gaps; all-room click/keyboard/layout audit; three IA prototype task comparison. No success claim for these gates.

## Additional local checks, 1 December

- check-video-flow.mjs PASS: delayed result retains selected URL/button and mounted player; changing title clears selection; retry missing-config state remains explicit with preset candidates. Fake DOM/provider, not browser playback.
- Met exact-id API intake PASS after network-enabled run; restricted sandbox attempt failed URLError and is retained in requests.jsonl. Rights fixture denied non-public-domain image and untrusted host; real object identity 436535, five allowed image references, pending review/not published. No media downloaded.
- check-research.py PASS for schema, uniqueness, artifact links and registry/rights joins. Strict --acceptance FAIL as expected: only four partial objects and ten evidence records; no object yet has ten independent records. Six reviewed content-source entries plus one rights-pending entry. Counts are not a claim of full design/source research.

## Production verification after publication, 1 December

Pages workflow 46578800355 succeeded for cd72129cbfe6e234d67d328feee866ae97cce29a. Browser DOM confirmed music-video-search.js and music-sharing.js actually loaded with v=20261201a. Real September recording selection triggered auto search and displayed the new explicit missing-server-configuration message. DOM diagnostic: reason=unconfigured, state=unavailable, request_id=17de55ff-fd1a-48b2-bdc5-d96d139e5cd9. Local screenshot research/screenshots/youtube-config-error-20261201.jpg shows the message, retry and No video controls. This verifies configuration-error presentation only, not YouTube result or playback success.

Album radio changed heading to Share an album, intro to Enter an album, choose its release, title label and Publish album button. Draft cancelled without publication. Supabase console login had expired; opening the Secrets page redirects to sign-in. Connector access remains sufficient for database/function audit but does not expose a secret-setting capability.

Current schema inspection (single JSON aggregate, Dec 1): songs has 22 columns including share_type, catalog_data, video_url and media_gallery; RLS enabled. Public SELECT is explicit. Authenticated INSERT enforces owner/current Shanghai day/profile nickname and owned storage path prefixes. UPDATE has owner predicate in both USING and WITH CHECK. No direct DELETE policy returned; deletion RPC/application path not audited in this slice. No schema or existing row mutation performed during this turn.

## After user saved the server key, 1 December (current)

The earlier missing-key observations above are historical. The user saved YOUTUBE_API_KEY at 09:06 UTC; no secret value was read. Production function version 7 returned genuine nonpreset candidates. Structured per-case evidence: research/youtube-production-runs-20261201.jsonl.

| Check | Actual result | Limit |
|---|---|---|
| September → Apple recording 1456623340 → automatic YouTube | Three API candidates; request 32abd73a-971d-40b0-99fa-8dbbfca9cd14 | First candidate B2mmDEv0OEk failed native embed with 150 despite API embeddable=true; third aqZxIL4YE2I played |
| September save/readback/refresh | Selected video URL and recording identity matched exact DB row; native playback after refresh | No full-duration or relogin test |
| September different account/browser | Same saved video PLAYING; other account had no Edit control | UI ownership observation, not a malicious-write isolation test or different physical device |
| September 390 × 844 | Native video PLAYING at 10.308s; page width 390, dialog 390, dock 340 | Not a 320px or all-layout audit |
| 光辉岁月 / Beyond | Real recording 1525184618, three API results plus two separately identified presets; new Fq6gZBTwPFk PLAYING | No public write; Mandarin variant also returned, language/version review remains open |
| Vespertine / Björk album | Release 20920260, 12 tracks, three full-album candidates; NHz1j1RVm6M played | Alternate surround downmix is a different version; not all candidates validated |
| Vespertine save/readback/refresh | share_type=album, release id, 12 tracks, chosen URL persisted; native PLAYING after reload at 10.332s / 3348.141s | No relogin, second-user/mobile album or entry-track persistence test |
| MM..FOOD baseline | Existing 16 tracks and three presets rendered; Beef Rapp XvKDFX00tsU started native playback | Preset regression only, not general search; other two not rechecked |

Actual publication initially failed with PostgreSQL `invalid regular expression: invalid repetition count(s)`. Root cause: songs_video_url_check used {1,2048}, beyond PostgreSQL's 255 repetition bound. Applied fix_song_video_url_constraint, preserving the HTTPS/no-whitespace rule and separate <=2048 character limit. Actual boundary query accepted valid HTTPS/null and rejected HTTP, whitespace and overlength; real browser publication then passed. Other tables' URL checks were inspected and did not need changing.

Temporary shares were explicitly marked as test verification, with no invented user opinion, likes or comments. Both exact test rows and their two activity events were removed after readback. Two generated cover files remain in Storage pending supported API cleanup; no direct SQL deletion of Storage metadata attempted. Local screenshots are not uploaded to the public repository.

Local regression: check-music.mjs (including album disambiguation), check-sharing.mjs (network mocked, concurrent requests deduplicated), check-video-flow.mjs PASS. Static build via `node scripts/build.mjs` PASS; `npm` was unavailable, so no npm invocation is claimed successful. Client cache now expires after six hours with a 100-entry bound; server in-flight dedup is isolate-local, not distributed rate limiting.

Thirty-case matrix remains incomplete: two partially verified positive cases, one negative-search pass, 27 not run; supplementary 光辉岁月 preview and preset regression do not increase that count. No overall YouTube completion claim.

## Release artifact failure and repair

f9d8951 Pages run 46616271495 succeeded, but actual browser loading found a SyntaxError in music-video-search.js and missing candidate UI. A large combined shell result had inserted an output-truncation marker and adjacent player text into that one file's transferred content. This release FAILED production verification. Local source itself remained valid.

Compared all nine uploaded blobs against locally computed Git blob hashes: eight matched, only search differed. Re-transferred search alone and checked returned blob SHA ffe8cc8af1ca6309ce057beda17893acfb721c45 against the local bytes; changed its asset version to 20261201c. Repair commit 14c30b7e76bd3bae641f30e08b798b4e18050b20, tree d15926e342f98c1a4f05533e1c723bc45e88a2e1. Actual post-repair browser check remains required; do not substitute workflow success.

## Repair release verified on the public origin

Pages run 46617079687 succeeded for 14c30b7e76bd3bae641f30e08b798b4e18050b20. Browser actually loaded music-video-search.js?v=20261201c and other changed scripts ?v=20261201b. Real Vespertine release selection automatically returned three candidates (request f4e8ba4c-2780-4315-83ae-cc802785e60e), native video PLAYING 8.678s/3348.141s; new DOM diagnostic state=1. No new script error observed; console retained the older failed 20261201b error. My own note remained unchanged while the separate attributed context correctly described Björk's album instead of the disambiguation list. Draft cancelled without another public share.

Nonexistent-work negative case YTCASE-30 returned no real catalog or video candidates, reason no_matching_videos and explicit visible no-match message, request 79bd7a60-bc2d-44a4-87c2-13d2308287e8. No false fallback and no public write; publication not applicable without a confirmed work.

MM..FOOD regression after repair: Hoe Cakes Mv6kY_-zt-4 PLAYING 6.271s/234.421s; Rapp Snitch Knishes dERcdvcXuE0 PLAYING 6.629s/172.941s. Together with earlier Beef Rapp, all three presets started native playback this turn. Full-duration completion not tested.

Final cleanup aggregate: zero temporary rows, 43 total songs (original count restored); two test activity events removed. Two orphaned uploaded covers remain pending supported Storage API cleanup.

## Evening phase — actual prototypes and system track playback

Source2e449e2120cb627b36878e39058d6549cfc14058, Pages46675833963 success. All48 uploaded source/text blobs compared to local Git hashes before ref update. Actual public Atelier loaded five real theme previews, three comparison frames and five document resource cards; no script errors observed in that tab. Original main loaded new playback/sharing/listen/editorial scripts with20261201d; Preferences contains actual Atelier link. Intervening news-only583082f preserved.

See VISUAL_TEST_RESULTS.md for40 desktop/40 320px actual render checks, overflow correction, local note/theme snapshot refresh, image extraction/no-image fallback and real sample-external release flow. These are not human aesthetic/80-work acceptance. Actual production book OL59800W and filmQ1056853 confirmed through live providers and generated five pages with explicit research gaps.

Music structured records: research/youtube-queue-production-20261201.jsonl. Hidden Place auto-searched and played native17.679s/265.621s without configured/preset video. Existing system MM..FOOD Potholderz auto-searched and played4.282s/201.154s; this is a real system-recommendation general-search path. Original Beef Rapp preset then played while Potholderz native element paused, verifying no simultaneous audio within the main page.

Failure retained: Cocoon candidate3vbiWbx6Hos and explicit alternativef2QNR-r4IDs both embed-denied; Instrumental-labelled candidate was not automatically selected. No quota loop or silent skip. Seek-assisted Hidden Place end advanced to Cocoon and stopped on the same native error; initial selector wait timed out, later DOM confirmed index1. This is not a full-duration uninterrupted listen or success for all album tracks. Exact native Cocoon error number was not captured, so none is invented.

No database mutations or new public test shares in this evening phase. Local snapshot/notes do not satisfy public multi-user theme publication/isolation. Document provider intake remains blocked as recorded; fixture checks pass with the specified bundled Python interpreter.

## 2026-12-02 — final identity and reading-entry release verification

Code commit d2d85cd12786790ae2ed8b4c11b6ab7b5ec15d68, tree21241a63391693ee8d18f77bc39817e29a0950c8; all11 transferred text/source blobs independently matched local Git hashes before branch update. Pages46679511596 completed success. Actual public DOM loaded curation/atelier20261201f.

- Reload of the custom In the Mood for Love work restored wikidata-Q1056853, five candidate frames, selected identity and URL axis/theme/layout/size. Exact same identity confirmed again: only one matching option, total remains9. This verifies one browser's local workflow, not shared cloud persistence.
- Actual film search In the Mood for Love returned two films:2000WongKar-wai and2015AakritiKohli. Same-name2000EP and unrelated article no longer offered. Same-title different films remain separate; no title-only merge.
- Pride and Prejudice media area now has the actual official Gutenberg1342 landing link and visible temporary-unavailability/edition-unconfirmed warning. Official landing/HTML attempts returned503/timeouts; underlying electronic print source was not verified. Keeping an external link is not a successful ebook ingestion claim.
- Public final MM..FOOD single cut-paper page selected and rendered; screenshot research/benchmarks/atelier-production-final.jpg remains local. Main system music code unchanged from the already recorded real playback checks.
- Console audit retained repeated MutationObserver.observe non-Node errors with no source URL/stack supplied by the browser log tool. No matching failing call was located in the newly added static Atelier/curation/visual bootstrap paths. Attribution is unresolved; do not claim a globally clean console, or assert an injected-browser origin without evidence. Observed identity/filter/reader workflows completed despite these errors.

No database writes, credential changes or additional public member content in this final release check. Original broader acceptance gates remain open.

## 2026-12-02 — editorial layout, navigation and taxonomy extension

Actual pre-final local browser evidence is in research/editorial/browser-runs-20261202.jsonl. Wheat Field photo-essay and Atelier same-content current/card/editorial controls rendered. MM..FOOD parallel-notes at320px had document width320, flex stacking. Explicit Apple/iTunes native preview played7.989994s of30.000998s with readyState4/noerror; no YouTube request/iframe. Stop removed audio. This is actual local playback, not a mocked or production result.

Browser tool became unavailable before final compact controls, taxonomy/navigation area, task-history UI, Library cover/read action and expanded cross-domain/layout render review. No alternate browser automation was used. Those final changes have code/mock-contract/build verification only; no claim of final-browser or production acceptance. Earlier40+40 baseline renders do not certify these new compositions.

check-editorial-study.mjs checks source/method/evidence/slots; check-atelier-research.mjs exercises real2228 data through mocked DOM, blank/bounded/failure/paging; check-library-actions.mjs covers actual renderer in mocked DOM; check-music-playback.mjs additionally covers native-preview branch/no-video fallback. Existing music, sharing, video-flow, curation and visual-engine checks pass. These are not user preference experiments or aesthetic winners.

Final source inventory check:80 typed nodes,15 routed screens,67 edges,160 code anchors. Taxonomy check:2228 core identities against23 original pages and hashes;2 lexical enrichments/76 aliases/7 source-backed edges. Actual study-area UI after integration remains unverified. New runtime ranking excludes unsourced features and genre-as-visual-taste, reports image eligibility and experimental score, retains explicit manual choice; mocked/schema checks passed. Original research --acceptance still fails fewer than30/design-domain; editorial --acceptance still fails no publication meeting10 cases. These are correctly unpassed final gates, not test failures hidden by implementation success.

## Release eab27a1 — deployment and public artifact check

81 source/text/data entries independently matched local Git blob SHA before the main ref update. Code commit eab27a1fbed9093f355afef617424f2cc02c7545, tree d04846e82f52686eb55124c9abae0c2302b25318. Pages46912661256 completed success. Public atelier.html, editorial-layout.js, music-taxonomy.json, navigation-audit.json and music-playback.js were fetched with macOS system curl's default certificate validation: all five bytes exactly match the local sources. Evidence research/editorial/public-transport-eab27a1.json. Python's earlier attempt lacked local issuer certificates; validation was never disabled. Web text service could not access these URLs; no site-UI failure inferred from that tool limitation.

Open-in-Codex returned queued, so no successful visible-page handoff or final production click test is claimed. Source/raw licensed metadata are published; restricted magazine screenshots remain local. Snapshot and deployment checks do not qualify a visual design or replace the original research/YouTube acceptance gates.

## 2026-12-03 — formal Library / artwork batch (local)
Actual browser against built dist,1440×900 and390×844. Before/after screenshots in research/product/20261203, local-only. Library layout: scrollWidth equals viewport1440 and390; desktop four282px columns, mobile two151px columns; search/action remain inside viewport; source image loaded. Hunter explicit Apple preview: currentTime4.905205,duration30.003991,readyState4,paused=false,zeroYouTube iframes. Cover opens Homogenic reading without media; enlargement Escape removes overlay only and restores focus to cover; header comment focuses textarea. Mobile work dialog390px/clientWidth390/scrollWidth390; cover contain;close44px. Today mobile paper calendar and six album entries present, no horizontal overflow. Search Mysterons reduces local catalogue to correct track. Guest explicit YouTube invokes video-version lookup and displays sign-in requirement; authenticated lookup, new persistence and cross-account playback NOT retested this batch. No posted comment/like/test share.
Checks passed:check-music.mjs(allJSsyntax plus catalogue),check-music-playback.mjs(mockqueuecontract),check-library-actions.mjs(mockrenderer),check-editorial-study.mjs(source/ruletrace),check-research.py(schema/links). These mocks do not substitute for native browser results.

### Production discovery after 2d16bf26
All8 critical public text/CC0 image files matched local Git blob hashes. Loaded catalog/detail/index versions20261203a confirmed in authenticated public browser. Mysterons general search returned3 real candidates and native playback started, but the first was RoselandNYC performance wdF3uOX_J3g: WRONG VERSION for an album recording, so failed. Explicit close left dock/iframe visible in that attempt. Code now gates named performance/session labels and explicitly destroys dock controller on close/replacement; native post-fix check pending. No saved share changed; this supplemental case does not complete the30-case matrix.

Post-fix4dcd07c7: performance candidate correctly excluded from automatic choice; Topic studio candidate slDNOtOQ8oA selected, but native embed denied. Error remained visible; no silent switch to Roseland. Close still failed: screenshot established fixed dock taller than viewport, with its close header above visible top. No JS errors. Added bounded82dvh dock with independently scrolling content and always-visible44px close. Post-CSS native retest pending.

### Final public checks — d7e7c894
Pages47040467705 success. Public loaded listen/music-playback20261203b and music-index20261203c. Logged-in real Mysterons query request e442aa0c-10b6-4250-a19f-96080cca6d47,origin=search,returned native playing candidate SgrCL7ytEpM (Portishead - Mysterons,third-party Layne®). Roseland-labelled candidates retained as explicit alternatives, not automatic choice. Earlier Topic candidate slDNOtOQ8oA denied native embedding; error visible and no silent performance fallback. Third-party recording not independently compared, so exact version identity not fully accepted. Phone390×844: dock692.078px,close top164.922/bottom209.922,height45,content overflowauto. Actual close click: hidden=true,0 dockiframes. Search cleared/player stopped afterwards. No member content, like,comment or share changed.30-case/save/reload/relogin/cross-user matrix remains incomplete. Local-only screenshots and structured results in research/product/20261203.

## 3 December — explicit preview / global ownership correction (local)
Baseline reproduced on public55e1a39c: Tomorrow Is Today ordinary detail button mounted YouTube. Close To You / Lady Gaga savedogV8N3wnk3s failed native embedding. Portishead track component inherited music-extras.css100% width on both controls, creating two full-width44px buttons per track. Screenshots are local-only in research/product/20261203-rectification.

Built dist tested through actual browser. Tomorrow Is Today ordinary detail action: Apple audio ready4,paused=false,currentTime9.800407,duration30.019002;0YouTubeiframes. After closing discussion: audio paused=false,time27.165472,dock returned to body. Separate related Close To You preview retained Tomorrow detail heading and created0videoiframes. Related cover was subsequently clicked and actual heading changed to Close To You without a video start. Stop removed dock media. No share/comment/like was submitted.

Native saved Close To You error150 confirmed from DOM event attributes; explicit Find other video versions bypasses saved choice and reaches the genuine sign-in gate in the localhost guest session. A misleading Edit song button appeared transiently, but account and server search state establish that this was not an authenticated provider test. Public logged-in test still required. No saved URL modified. Other observed local native embed failures remain failures; no general video success claimed from iframe presence.

Portishead actual390px dialog width/scrollWidth390; first three repaired rows49px each, number/title/explicitYouTube separated. Primary title is a30s action. Mobile related-preview visibility initially failed under a desktop fine-pointer viewport emulation; a max-width600px visible override corrected it, and actual computed visibility of three buttons was visible in the subsequent390px observation. Browser viewport later reverted to1345px during actions; only observations with measured390px count as mobile evidence.

Global video iframe remains after modal close and returns to body; this verifies lifecycle retention, **not playback continuity**, because native video failed. Playback progress/navigation acceptance needs a playable real candidate. Floating/resize/move modes not implemented. Mocked queue,library,sharing,video-flow and catalogue/syntax checks passed; research schema and editorial trace passed. None replace30nonpreset search/save/reload/cross-user cases.

### Public de5bc99 — successful recovery, then a newly verified continuity failure
Pages47077899327 success; actual page loaded20261203d. Tomorrow ordinary Apple preview native time7.345542/30.019002,ready4,paused=false,0YTframes;afterclosingtime14.115982,paused=false. Close To You savedogV8N3wnk3s failed150; explicit alternate search request3c849de9-8202-4a8e-ab4c-914f5efc8c6b returned VLFEscJoHZI(IyanMusic,Lyrics) and MAPpDQj6Cj0(BenOakman,musicvideo). Actual native first candidate playing,time16.056189,ready4. Not saved; third-party recording identity not independently compared.

Returning to Details then closing proved the old reparenting design still fails: native video18.841488s→0s,paused=true,ready0. Thus de5bc99 did NOT pass full video continuity. Actual browser does not implement Element.moveBefore. Chrome's original engineering explanation and WHATWG inertness issue were read; a separate external popover would remain inert under a native modal and is not a reliable fix.

New implementation uses one stable presentation dialog containing the media subtree permanently. Work readers are adopted before media starts and shown within that same native modal boundary; closing a reader changes the presentation mode, never the media parent. The shell remains closed when no reader/media is active. Native Escape, focus return, local album reading and Apple track action checked; native local fixture still hit embed150, so no local video-progress success inferred. Production progress regression required after patch. Local fixture was temporary built output, never a general-search acceptance sample or published product surface.

### Public beaf0bb — stable native lifetime passed; recording matching failed separately
Pages47079886842 success. Real search request11ffbb59-032c-4c9f-a35d-f12c83232560 returned I2zS0mWRW58(InterscopeRecords film duet) and MAPpDQj6Cj0. Native actual video time45.110353,paused=false,ready4 beforeDetails;51.072292 afterclosing;64.239741 afterToday navigation. Media parent stayed music-global-layer; no new search or restart/seek used. Thus this specific native reader/navigation continuity regression passed. Recording identity did NOT pass: the duet/film-version labels differ from the requested Harlequin solo album context. Added explicit soundtrack-context and additional-performer automatic-selection gates; user may still select an alternative consciously. These are observable metadata gates, not audio fingerprinting.

MM..FOOD regression through actual Today album: original BeefRapp official audioXvKDFX00tsU played. Native11.679079→12.520177s acrossalbum-detailclose,paused=false,ready4. Existing three video choices and16catalogtracks remained present. This is a saved/preset regression, explicitly excluded from nonpreset search acceptance. NativeStop removed playback afterwards.

Narrow-window check requested390×844 but actual browser reported418×772,clientWidth/scrollWidth418: count actual418only. Visible frame310×200;close44×45 inside actualviewport. Local earlier measured390still separate evidence. Screenshotpublic-mmfood-continuous-mobile.jpg is local-only. No30case completion, shared-choice persistence, cross-user, resize/drag or aesthetic qualification inferred. Structured public evidence inresearch/product/20261203-rectification/public-stable-lifetime.json.

### Final public 2f88dee — wrong-version automatic selection prevented
Pages47081367880 success. Four actual publicfiles(index,listen,music-playback,music-index) byte-for-byte match testedlocal; hashesinpublic-transport.json. Actual loadedmusic-playback20261203f. Real authenticated alternate search request5fc9cbe0-3d64-4cd3-978a-748660e92ee3 returnedMAPpDQj6Cj0 andI2zS0mWRW58; UI labels soundtrack / soundtrack+additionalperformer, state=needs_choice,0dockiframes. Thus explicit unrequested film/duet auto-selection regression passed; correct Harlequinsolo native candidate not established. No claim of acoustic matching or a fully correct search. NativeStop closed the dock; no savedURLor membercontentchanged. Version-choice screenshotlocal-only; structuredresultpublic-version-gate.json. Full30case/save/reload/relogin/cross-user and allmajorvisualrequirementsremain open.

### Public9074c31 control repair / recovery review
Pages47082238330success. Actual loadedmusic-index/music-playback20261203g; controlbackgroundrgb35/37/39instead ofnativegray107/107/107,foreground240/237/231,visiblemaincontrols44px. Candidatesreuseexistingoutline-button,observed61.92/81.52px;no new artdirection. RealproviderreturnedunlabelledlyricscandidateVLFEscJoHZIwhichremainedautoeligiblebylabels;thisdoesnotproverecordingidentity. Recoveryflowtightenedfurther: anyexplicitFindother/searchagainmustdisplaychoicesfirst,evenoneunlabelledcandidate;onlyexplicitcandidateclickmaystartreplacement. Originalsavedshareunchanged. Mockedrecoverychoicecontractadded;finalnativeUIproofpending.

### Final3465eb9 recovery end-to-end interaction
Pages47082833293success. Actual loadedmusic-playback20261203h. Real authenticated searchrequest99a5ab78-4cb4-4e99-a976-209d5a1ee478 returnedunlabelledVLFEscJoHZI andsoundtrackMAPpDQj6Cj0. Beforechoice:needs_choice,0iframes,visiblemessageoriginalsavedchoiceunchanged. ActualcandidateclickVLFEscJoHZI thennativevideo6.161016s,paused=false,ready4. Stopclosedplayer. Thispasseserror→realalternatesearch→deliberatechoice→nativeplaybackinteraction;exactHarlequinalbumrecordingidentityandshared-choicepersistencearestillunverified. Local-onlyscreenshotpublic-final-recovery-choice.jpg;structuredproofpublic-final-recovery.json. PublicbrowserleftinLibrary,nomediaplaying.

## 3 December evening — screenshot reproduction and functional trial
Baseline real Chrome and actual IAB reproduced Fire Related audio0/durationNaN/ready0; exact source URL existed and HTTP206 did not establish playback. A ranged curl received14721/65536bytes then25s timeout. Native IAB PianoMan6.789412/30.019002s, UptownGirl2.666114s, Woman3.513608s, Fire explicit same-resource retry6.276877s then buffering6.33322s. All Apple;zeroYTframes. These prove starts/progress, not stable full30s across allfour. native-related-local.json records limits.
Playwright real local UI: cover72x72; absolute button60x44 inside; row93px before/afterhover; opacity0/pointer-eventsnone when hidden; Tab→play enters action; cover non-overlay opens correct EssentialBillyJoel album withoutmedia. Deliberately aborted audio only tests visible error/noYTfallback, not provider success. Window compact360px→keyboardleft12px→resize372px→expanded840px→docked;390px window x22,width360,body nooverflow. Actual TodayMMfood explicitcover starts16-trackglobalcontroller withoutopeningdetail; guest search reports signin gate, not native playback success. Console pageerrorsnone. controls-local.json and local-only screens.
Final public native player continuity, final audio retry/late-metadata guard and production controls remain pending at this entry. No member content written.
