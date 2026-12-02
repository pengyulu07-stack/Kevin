# AILLEURS

Public site: https://pengyulu07-stack.github.io/Kevin/

AILLEURS is the existing cultural project, formerly named DAYTONE in implementation. Its intended scope is film, music, books and art: discovering works, member expression, attributed research and discussion. Music currently has the most developed implementation; other rooms and many acceptance gates remain incomplete. Historical behavior below is not a current acceptance certificate.

## Current development and verification

Interactive comparison: [Atelier](atelier.html). Eight baseline works × five real family pages, independent fixed/image-color/feature and editorial/work/research comparisons, plus sample-external provider lookup. These are working research prototypes, not 1000 qualified themes or a complete automated research system. See VISUAL_MATCHING_SPEC.md and VISUAL_TEST_RESULTS.md.

Start every continuation with MUSIC_REQUIREMENTS.md, RESEARCH_PROTOCOL.md, FEATURE_ACCEPTANCE.md, BLOCKERS.md, TEST_RESULTS.md and DESIGN_DECISIONS.md. The 1 December user specification preserves earlier confirmed requirements. The 120 design objects / 1200 evidence records and separate 120 content sources are final targets, not current counts. Run `python3 scripts/check-research.py`; `--acceptance` must continue to fail until all final thresholds are actually met.

The user saved YOUTUBE_API_KEY on 1 December; real nonpreset September and Vespertine searches, selected-video publication, database readback, refresh and native playback were verified. September also played in another account/browser and at 390px; 光辉岁月 returned new candidates and played. General YouTube acceptance remains partial: 30-case coverage, relogin, physical-device and version/exception gates are not all passed. MM..FOOD presets remain a separate regression baseline. See TEST_RESULTS.md and research/youtube-production-runs-20261201.jsonl. No server credential belongs in public/config.js or this repository.

Local checks: `node scripts/check-music.mjs`, `node scripts/check-sharing.mjs`, `node scripts/check-video-flow.mjs`, then `node scripts/build.mjs`. Mocked tests are identified in their output. `python3 scripts/ingest-source.py met 436535` performs one exact-id public metadata lookup into research/intake; it does not publish or scrape articles. Items require review; same-title records are not automatically merged.

## Historical visitor guide (requires continued acceptance audit)


- Create an account with a six-digit ID, password, and nickname. Use the same credentials on another device. There is no email recovery, so keep them safe.
- Share up to eight songs per category and language chart per account, per day. A song in multiple categories uses one slot in each. Only the song title is required. Artist, note, audio, music link, and cover image are optional.
- Keep public or private-group playlists beyond daily charts. Link the original platform, paste and review a track list (up to 200 names), add a playlist cover or individual album-photo URLs, and copy any song title. Platform URLs alone do not guarantee full track import.
- Choose text notifications for all activity or followed charts, groups and replies to your work. Show them in a bell, a right rail, or both; dismissals and settings sync with the account.
- Share up to three forum posts per day. Only the forum title is required. A photo, body text, link, and post type are optional.
- Comment with text or a photo and respond with one of six reactions: 👍 👎 🐶 ❤️ 😭 🤮.
- The music gallery shows today's Top 5 songs by 👍 and ❤️ support. Top 1–3 show rotating cover art; Top 4–5 show only title, contributor, and a copy button. The full music list groups songs by contributor.
- The forum entrance shows the Top 3 by discussion activity (two points per comment, one per reaction). The full forum list shows every post from the selected date, newest first.
- Still images up to 15 MB are compressed in the browser to about 1 MB before upload. GIFs must already be under 1 MB. Audio is limited to 8 MB.

Share only audio and images you have permission to publish. External music links depend on the original platform.

## Technical notes

GitHub Pages hosts the static files in the public `main` branch root. Supabase project `wzgsutbopmfbcxhvvqkv` provides Auth, Postgres, and Storage. `public/config.js` contains a browser publishable key; never put a database password or service role key in client code. Database rules are in `schema.sql` and `migrations/`.

Run the local build with `node scripts/build.mjs`, then serve `dist/`. The published site uses the files in `dist/` at the repository root.

Free hosting and storage have limits. The site owner should keep a backup of this source and the database/media. No free provider can guarantee that one URL will work unchanged for ten years.

2 December extension: Atelier now has a dedicated editorial-study region at atelier.html?section=editorial, keeping the same work and size controls. See EDITORIAL_LAYOUT_RESEARCH.md, NAVIGATION_AUDIT.md, MUSIC_TAXONOMY_RESEARCH.md and RECOMMENDATION_RESEARCH.md for actual scope and limits. Original corpus and functional acceptance targets are unchanged.
