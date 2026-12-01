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
