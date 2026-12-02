# AILLEURS research protocol

Authority: 2026-12-01 user specification, earlier confirmed requests and MUSIC_REQUIREMENTS.md. This is an extension of the existing project. Research is not permission to replace its visual language or delete functions.

## Questions and gates

1. Can a person identify a recording/release, select a genuine video and share a playable work? Retain these acceptance gates while independently advancing research and real comparison prototypes, per the latest user instruction; no large replacement of live pages without evidence.
2. Which information helps someone decide to explore, listen/read/look, understand or contribute? Compare alternatives against these tasks, not aesthetic trends.
3. Which sources can legally and reliably supply each field, image, critical perspective or link?

Targets remain **30 design objects in each of film/music/books/art; 120 total; 10 independent evidence records per object; 1200 total**. Separate content registry: **30 valid sources per domain; 120 total**. These are not current completion counts. A partial object with two records does not satisfy the ten-record requirement. API policy documents support engineering and rights decisions; they do not substitute for cultural product design observations.

## Evidence method

- Discover and screen broadly, then redesign searches around gaps and counterexamples. Preserve the previous 51-source music screening file as leads only. Do not import it as completed evidence.
- Open actual work, navigation, search, contribution and reading surfaces. Observe before inferring. Record text-only inspection, screenshot, tested interaction, source code and official documentation separately. Never infer visual color, mobile behavior or hidden implementation from a text extraction.
- Cover all ten user-specified angles for every object. Multiple observations on one page count only when they answer distinct consequential questions; split paraphrases, repeated navigation links, About/FAQ boilerplate and inaccessible pages do not count.
- Every JSONL record requires id, object_id, site, page, url, accessed_at, material_type, reading_depth, evidence_locator, problem, observation, rationale, strengths, limitations, fit, application, implementation, validation. Rationale is an analyst inference unless explicitly attributed to the designer. Save short own-word notes and source positions, not copied articles.
- Screenshot evidence must be inspectable in research/screenshots. For textual sources, record the actual heading/section and a dated reading note. UI controls must be operated before claiming interaction verification. Failed access is a blocker/lead, not evidence of site quality.
- No credentials, session tokens, private account data or full restricted articles in evidence. Do not bypass challenges, login, paywalls or rate limits. Prefer authorized APIs for data.

## Selection rubric

Score relevance /25, architecture /20, usability /20, cultural and visual value /15, evidence quality /10, transferability /10, each with specific observed grounds. Unknown dimensions stay blank, not zero. Partial scoring cannot produce a final ranking. Awards and scale are discovery signals only. A complete review may reject a prestigious platform.

## Content and rights

Keep source identity separate from work identity and from member posts. A work may have several provider IDs, editions, evidence links and opinions; provider IDs do not authorize merging different recordings or translations. Register primary institutions/creators, specialist criticism, scholarship/archives, independent curators and Chinese-language publications/WeChat. Verify named authors, originality, article quality, dates and access before admitting the latter. No such creator/WeChat review is claimed yet.

Rights are field-level: public metadata does not license covers, article bodies, recordings or all images on the same site. Modes: api, embed, manual_review, link_only, blocked. Unknown rights default to external linking and human review. Every adapter emits provenance and a review state; it cannot auto-publish an unreviewed article or image.

## Reproducibility and handover

Run `python3 scripts/check-research.py` after changes. Normal mode validates the current partial dataset; `--acceptance` additionally enforces final counts per domain and ten valid records per object, and must fail until those requirements are met. Generated progress is arithmetic, not a quality certificate. Re-open decisive sources when applying an old observation.

Read FEATURE_ACCEPTANCE.md, TEST_RESULTS.md, BLOCKERS.md, DESIGN_DECISIONS.md and the registries at every continuation. Record production vs local tests, mocks vs real providers, and old vs current evidence. No final success claim before the corresponding gate is passed.

Artifact availability: screenshot artifacts from Dec 1 are retained in the user's local project. Public upload was rejected by automatic approval; no bypass attempted. Text registries can be versioned separately, but a remote clone without these files cannot independently pass evidence-file validation. This is an explicit distribution limitation, not permission to skip evidence checks.

## Visual and document extension

Apply AGENTS.md and additional FEATURE_ACCEPTANCE gates VIS/ASSET/DOC. Keep specialist visual-history/color/typography/editorial/album/poster/motion research independent from the 1200 product-design observations. Color libraries (OKLab/OKLCH/HCT/Material/Color.js/extraction) support implementation but are not an aesthetic rationale. Music-color studies are population/stimulus-specific evidence, not a deterministic genre palette. Record abstract-only vs methods/results reading.

Qualify high-quality families first; enforce 1000 meaningfully different plans only after semantic contrast, compatible parameter and responsive tests. Benchmark 80 varied works with five actual renders each; algorithm weight calibration and human task outcomes remain separate. Feature assertions and asset relationships require provenance/confidence. No fixed generic material bundle per theme.

Register documents as reader-access resources, research-processing resources, or both only when rights support both. Publisher availability of a sample is not a full PDF; a freely viewable book is not automatically licensed for processing, copying images or redistribution. Track actual file hash/completeness, chapters, page indices and printed page labels. Do not call a book read without the corresponding actual reading evidence.

## 2 December — taxonomy, editorial layouts and route audit

Read requirements/2026-12-02-editorial-taxonomy.txt in full at continuation. It supplements every prior requirement. Add >=50 substantially different publications with >=10 independent valuable interior/spread/case observations each; separate discovery/title/cover-only leads from actual interior reviews. Link this specialist corpus without double-counting the original1200. Maintain EDITORIAL_PUBLICATION_REGISTRY.csv, EDITORIAL_LAYOUT_RESEARCH.md and public/editorial-layout-library.json with evidence, rationale, source rights, fit/exclusion, composable rules and real desktop/mobile/task results. Never flatten a print spread as the webpage, hide controls/captions with collage, or count palette×font variants as qualified1000.

Audit all actual source routes, rooms, Library states, dialogs and dynamic entries; do not count old repo snapshots or unreferenced modules as live pages. Static task cost is not a measured user result. Keep new study tools in existing Atelier; page count is not the goal. Photography must be relevant and rights-labelled, vary scale/role purposefully, and never become generic equal thumbnails. Artwork detail must not be described as a newly found documentary photograph.

Music classification spans genres/styles/scenes/regions/eras/movements, multi-parent/related terms, aliases, cultural context and sourced confidence. Official catalog ingestion is identity evidence, not thousands of completed cultural reviews; relations need independent support. No giant UI menus, title-only merges or direct genre→color/personality inference. Preserve explicit Apple/iTunes preview versus user-requested YouTube playback.

Future recommendation research is required now; large personalized algorithms, daily30 and time/context playlists are later. Stage according to actual data/scale/cost. Separate domain preferences and visual taste, explicit mood/context from inferred behavior; consent, erase/off/edit/explain/exploration/diversity are contract gates. No new passive telemetry while only the research contract exists. Time never rigidly excludes genres. Optimize cultural discovery, not solely session length/plays.

User now authorizes downloading lawful project resources and publishing explicitly redistributable ones to the existing repository. This does not license protected magazine scans, article bodies or unreviewed images. Keep item-level author/source/rights/relation/conditions; do not retry previously rejected private screenshot publication via another transport.
