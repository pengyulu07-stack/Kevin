# Work-led matching and curation — executable prototype v1

Status 2026-12-01: implemented research prototype in atelier.html / work-view.html. It does not replace published member themes or claim complete automated cultural research.

## Actual pipeline

`AilleursCuration.identify(domain, query)` → real provider candidates → user confirms provider identity → `resolve(candidate)` → rights-labelled metadata/image candidates and explicit research gaps → sourced feature assertions → hard contrast gate → five distinct family candidates → actual iframe rendering → bounded changes/upload → complete versioned local snapshot.

Music uses Apple album search + exact release lookup and the same server-backed YouTube track playback used in the main site. Books use Open Library work search/lookup; this does not confirm an edition or license a cover/full text. Film/art use Wikidata entity search, exact P31 gate, optional exact P18 image, then Commons per-file license check. Unknown types are rejected instead of guessed. The Met search endpoint returned 410 during this run; no functioning generic Met search claim. Existing reviewed Met object 436535 supplies the art baseline.

`pipeline` states distinguish confirmed identity, sourced-metadata-only or insufficient features, rights-labelled candidate or image-free fallback, and human research review required. Metadata and links are not a substitute for having read specialist criticism. A new work does not acquire invented historical/context/audio attributes.

## Feature contract

Each assertion: `key`, `value`, `source`, `assertion` in fact/interpretation/user, and `confidence`. Unknown or unsourced assertions contribute zero. Current five descriptors are limited design hypotheses (textual, intimate, fragmented, geometric, painterly/photographic), not a measured music-analysis model or universal cultural taxonomy.

The eight study works include hand-reviewed baseline features. General incoming works receive only actual metadata features; no private or inaccessible source is synthesized. More deeply researched work relations and page-attributed document claims remain open.

## Qualification and diversity

The registry contains **five candidate families, zero human-qualified final plans**; target remains 1000 genuinely distinct qualified plans. The engine explicitly computes WCAG relative-luminance contrast. Normal text/background, muted/background, text/surface, accent/background and control text/control pairs must pass 4.5. This narrow gate is not whole-site WCAG conformance. Focus/disabled/visited/embedded-provider states still need broader audit.

A family differs in typography, title/image relationship, composition, density and edge treatment. The current shortlist contains one of each family; no color-distance-only reranking. Initial score sums matching confidence, with interpretation downweighted to 0.6. This is intentionally experimental and uncalibrated, not an objective aesthetic evaluator. No inferred tempo → hue rule.

Fixed default, actual image extraction and feature-family modes are independently selectable from editorial, work-centered and research structures. Extraction uses retrieved image pixels with declared quantization, adjusts semantic accent for contrast, and keeps fixed composition. Unavailable image/CORS returns a visible fallback rather than a made-up palette. Single-plan enlargement mitigates adjacency bias but does not replace a counterbalanced user study.

## Theme and asset persistence

`AilleursVisualEngine.snapshot()` deep-copies engine/schema/version, exact provider identity, all theme tokens and options. Browser-local storage is explicit; publication is `local_draft_only`. Restore uses saved tokens without rerunning the current algorithm. This demonstrates snapshot behavior, not Supabase multi-user theme persistence. No existing share is migrated or recolored.

Uploads are static JPEG/PNG/WebP only, MIME + signature checked, <=8MiB, decode/pixel cap, re-encoded and bounded. Data remains in the local browser draft; no public upload/moderation claim. GIF is deliberately unavailable until static fallback, pause and performance controls are implemented. Malware detection, copyright adjudication, cloud privacy/deletion/moderation are not certified by a browser decoder.

Sources and resources remain separate: general color/art scholarship appears at the Reading Table; it is not presented as a review of every work. Klee's publisher sample is labelled sample, and Munsell's page-linked scan is distinct from an unverified local file. Published assets never inherit a license merely from a site's open metadata.

## Validation and remaining critical gates

See VISUAL_BENCHMARKS.md, VISUAL_TEST_RESULTS.md and TEST_RESULTS.md. Prototype layout/render, local-note/draft refresh, new-release pipeline and queue checks are separate from human preference/task improvement, public publication, physical-device, all-provider and 80-work acceptance. Original 120/1200/120 and 30-case music gates remain unchanged.

Follow-up identity behavior: candidate types are filtered before confirmation, not just rejected afterwards. Repeated lookup of the exact provider/id reuses the reviewed work rather than duplicating it or replacing its researched text; same-title different provider IDs remain separate. The comparison URL preserves work/theme/layout/size; same-browser refresh restores a confirmed custom work from its explicitly local cache. These do not establish cross-device publication.

## Editorial composition candidate extension, 2 December

AilleursEditorialLayout.recommend(work,library,{preferredMethod,intent}) returns method/eligible/score/matched/reason/confidence, from source-labelled fact/interpretation/user features only. Requires-image eligibility and contrast/readability of the independent theme remain hard gates. Initial feature weights are uncalibrated, not objective art judgments. No music taxonomy or listening-derived visual preference is inferred. Three composition capabilities are manually comparable in Atelier against current/card controls. User method choice is retained; candidates are explained, not automatically applied over it. Local snapshots add layoutLibraryVersion; public frozen layout asset/CSS persistence is still unimplemented and must not be inferred from saving an ID.
