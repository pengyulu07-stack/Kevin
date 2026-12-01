# AILLEURS change and deployment log

## 2026-12-01 — audit and search diagnostics

- Read existing requirements, architecture/release notes, source, database aggregates and production flow. Existing remote news updates preserved.
- Search service v5 deployed: allowlisted provider diagnosis for both API steps, generated request correlation, logs only status/reason/count/cache/timing. No query text, user id, credentials or raw provider response logged.
- Frontend: actionable server configuration messages; candidates merged/deduplicated and chosen video retained when asynchronous results arrive. Local tests/build separate from production release verification.
- Established research, source/rights, decision, IA, acceptance, blocker and test ledgers with honest partial states. Existing screened links not relabeled as research.
- Initial exact-id, rights-aware Met metadata intake and review queue; no article scraping or automatic user-content publication.

Public frontend commit and checks are appended only after the publication actually succeeds. Earlier deployment history remains in MUSIC_RELEASE_*.md.

Frontend source published to main: cd72129cbfe6e234d67d328feee866ae97cce29a (parent 0046680d1ca80ab0bc5a771168d14bf7332c799f), tree 600e6fe6b7a8935a1aaec7448368e52c2af6a64e. Seven code/test/HTML files only; public news-feed preserved. Pages deployment verification pending at this entry. Research ledgers and screenshots currently reside in the local project; screenshot public upload was rejected by automatic approval review despite visual inspection. Do not claim those images were committed to GitHub.

Verification update: Pages workflow 46578800355 completed success. Actual browser-loaded script URLs have 20261201a; actionable configuration failure and album type wording observed in production. Screenshot error presentation saved locally only. No public test post, no real general-video result, no persistence/player acceptance claimed.

Research text and intake implementation versioned in d0123fc20acdea17a2265b28eab4f0bc01b195ef (21 files; no screenshots). Includes all eleven requested ledger/registry files. Local screenshot evidence remains outside the public commit as recorded above. This entry is maintained locally after that commit to avoid implying a self-referencing commit hash.

## 2026-12-01 — real search, persistence repair and context ownership

- User saved server key; real production song and album API searches and native playback verified, with explicit partial gates in TEST_RESULTS.md.
- Applied fix_song_video_url_constraint to production. Real insert failure reproduced before migration; actual song/album publication succeeded afterwards.
- Search service v6 deployed with isolate-local request dedup; secret save produced active v7. Client six-hour bounded cache, player DOM state diagnostics.
- Removed automatic source-summary writes into member notes; work lookup now rejects disambiguation by pageprops and text, checks category in first paragraph including Chinese. Triggered by actual Vespertine disambiguation failure.
- Frontend code published in f9d8951516445aaa5d86ba5af71f9a74ed1df687, tree 93308e832f8d2a10105ed02692a0d4faf4e4fb82, preserving base d0123fc20acdea17a2265b28eab4f0bc01b195ef. Pages and loaded-asset verification pending at this entry.
- Two marked public test shares and associated events removed; two orphan cover uploads remain pending supported cleanup.

Production gate caught a failed f9d8951 release: one transferred script was truncated although local tests and Pages passed. Only that file's blob differed from local across nine files. Replaced it using independently verified Git blob SHA and cache-busted 20261201c in repair commit 14c30b7e76bd3bae641f30e08b798b4e18050b20. No source feature rollback or secret changes. Browser recheck pending.

Repair verification: Pages 46617079687 succeeded; actual 20261201c asset loaded, real Vespertine candidates and native PLAYING returned, authored note preserved and correct attributed album context displayed. Negative search message verified; all three MM..FOOD presets started this turn. See structured production runs, not just deployment status.
