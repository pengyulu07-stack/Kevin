# AILLEURS information architecture research

Status 2026-12-01: research, no overall winner selected. Existing paper calendar, Lobby/rooms, Scenes placement, work-led colors/background imagery, six-album shelf and Library correction remain constraints. MUSIC_ARCHITECTURE_2026-11-22.md is a historical partial audit; its album proposal is now partly implemented, not fully accepted.

## Three prototype hypotheses to implement and compare

| Prototype | Composition | Suitable task | Predicted cost / risk | Mobile adaptation |
|---|---|---|---|---|
| P1 editorial issue | Calendar/Lobby → lead work + concise editor argument → member shares → related essays | Find an unexpected work and understand the curator's connection | Low initial choice count; editorial emphasis can bury personal contributions; long vertical flow | One main work, short related row, no giant repeat hero |
| P2 work-centered route | Stable share/work URL; artwork + author/note + explicit media action; context lead, sources, contributions | Open a share, understand its version, listen/read and respond | Direct linking and refresh stability; too many sections can recreate encyclopedia scrolling | Compact title/artwork, native media, reachable like/comment, expandable *secondary* detail |
| P3 reading/research workspace | Main work/essay + optional secondary evidence/notes column + named relations | Compare claims, images, passages or recordings while writing | Strong context preservation but high density; cannot become default for casual discovery | Source/notes drawer opened intentionally, preserve scroll and draft; never force two narrow columns |

These can serve different tasks in one system. Magazine vs details vs research is not necessarily an exclusive site-wide choice. Unified search with domain/type/version filters, visual archives and themed collections must be tested across all three rather than hidden behind a new navigation wall.

## Comparison protocol (not yet executed)

Use identical content: one single, one album, one film, one book with multiple editions, one artwork. Tasks: identify version; play without opening details; open details without playback; find an attributed critical view; comment before reaching page end; save privately; relate two works; return to a date. Record first-action success, wrong-action count, required clicks, actual scroll distance, backtracking, keyboard focus, readability, mobile overlap and subjective orientation. Do not claim improved conversion from visual preference alone.

## Current audit findings

- Dec 1: initial session restoration briefly shows guest UI and opens signup before account resolves. Treat this as a real auth-loading usability defect to investigate; the later koko state was verified.
- Homepage vs Library collection vs old cards do not yet share one cover/read/play contract. Audit dynamic handlers in addition to the old 134-static-control inventory.
- Music search can identify 光辉岁月; general YouTube search remains server-blocked. Search errors should identify the action the user can take, not present an empty player.
- Member notes are currently auto-filled with Wikipedia text in song-research.js. This confuses source context with personal expression; compare an attributed separate context block with opt-in insertion, preserving existing user notes. No automatic migration/deletion.
- Met observed desktop composition places work image beside visible context and labels provenance separately. This supports testing purposeful image scale, not copying its institutional navigation or making every domain identical.
- Open Library text inspection exposes both work/edition relationships and overloaded subjects; this is a useful counterexample to simply displaying every available metadata field.

## Scope still to audit

All rooms and routes; dynamic Library rows; upload/edit forms; sticky social actions; source/gallery controls; collections, notifications, account and privacy; news; empty/loading/error states; keyboard and reduced motion. Each region must answer purpose, user, position, visibility, size, click outcome and alternatives. No claim that all controls have been tested.

## First actual comparison prototype, 1 December evening

atelier.html and work-view.html now render eight works across four domains with independent appearance and structure selectors. Three IA bodies are actual pages, not wireframe labels: editorial gives a continuous image/introduction spread, work route pairs recognition and action, research retains adjacent text/source columns on desktop and stacks at small widths. Persistent note/save/adjust actions stay reachable. All five visual families have complete page renders and single-plan view, not just palette swatches.

Actual checks: appearance and structure switching; fixed/cover/feature modes; true cover pixel extraction and explicit no-image fallback; local note/design restore; real new Apple release → tracks → five renders. A 320px overflow was found and fixed, then 40 work/theme combinations checked. No participant task winner or conversion improvement is declared. The ordinary site's current route and paper calendar remain intact; a small Preferences entry opens the comparison. Reading Table connects five verified document resources with sample/full and reading/processing distinctions.

Historical findings above about missing key and auto-filled member notes are resolved as recorded in TEST_RESULTS.md; remaining all-room and navigation audit continues.

## 2 December — complete source inventory and task regions

NAVIGATION_AUDIT.md and public/navigation-audit.json now inventory4 main HTML entries plus a QA fixture,15 routed screens,6 Today rooms,5 Library states and major dialogs/panels.80 nodes are typed structures, not80 independent pages;67 source-backed edges and160 verified code anchors. Eight journeys report conditional static navigation activations with actual_measured=null. Current source-only cover/read correction is distinguished from its pre-patch finding. Four new Atelier research regions remain inside the same page.

Three consolidation proposals in the audit must be compared through actual tasks before removing routes. New Atelier comparisons now include same-content current/card and three editorial composition methods, with independent art direction. Initial two-work local browser and standalone Apple audio checks happened before final integration. Final navigation/taxonomy/compact controls and all-domain method task tests remain unpassed due to browser tool removal. No overall IA winner or reduced-click benefit asserted.
