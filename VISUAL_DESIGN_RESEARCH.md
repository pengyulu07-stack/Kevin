# AILLEURS — first applied visual research findings

Date: 2026-12-01. Status: **research informing a first operable prototype**, not accepted production visual system. The 120 design objects, 1200 independent product observations, 120 cultural content sources, 1000 qualified plans and 80-work/five-plan benchmark remain separate unfulfilled requirements. The detailed source positions, reading depths, failures, rights and validation hypotheses are in [the reading ledger](research/visual-reading-2026-12-01.md). Source IDs below refer to that ledger, not to completed records in DESIGN_EVIDENCE.jsonl.

## What the prototype needs to distinguish

The important question is not whether one palette is prettier. A work page has to support recognizing a work/version, deciding to engage, engaging with the work, checking an attributed interpretation and contributing a response. A plan that looks compelling at thumbnail scale can fail these tasks. Keep the main action, source identity, Like/Comment semantics, focus behavior and error handling fixed while comparing expressive form.

Two independent variables should be controllable:

1. **Visual derivation:** fixed AILLEURS default; image-color extraction; feature-informed family. The same work and copy remain visible. Extraction must use an actually retrieved, permitted image; no image means an explicit unavailable comparator or a declared default fallback, not an invented extracted palette.
2. **Information organization:** editorial introduction; work-centered engagement; reading/research workspace. A visual family may work in more than one structure. Do not change all content and then attribute improved orientation to its palette.

The website is allowed to interpret a work. Interpretation must stay identifiable as interpretation: a cultural source can establish a work's date or a creator's stated process; the decision to use a split grid or ample margins remains the designer's inference. Measured audio features, curator descriptions, user impressions and missing values must not share one unqualified feature field.

## Five provisional visual families to compare

These are **proposed compositions for testing**, not five historically universal categories or five accepted finished themes. Specific RGB tokens and final names belong in the implementation registry; they must pass rendered checks. Related historical examples do not license their images or typography for reproduction.

| Family / role | Form worth testing | Evidence connection | Good first use | Rejection or restraint condition | Concrete validation |
|---|---|---|---|---|---|
| Reading / archival | Stable text measure, quiet outer margins, clear source/edition line, restrained initial or edge motif; no forced old-paper filter | VR-019 and VR-020: book design is an editorial/structural task, not an outer wrapper | Book passages, sustained criticism, image-free works | Dense historic printing cannot justify small text; no pseudo-antique cover presented as original | Read a paragraph at 320px/enlarged text; find edition and citation without scrolling to the end |
| Typographic poster | Asymmetric title/image axes, limited accent, sharp rules, a clearly sized first action; body and controls remain horizontal | VR-002, VR-001 | Title-led film/music work, weak-image case | No arbitrary rotation of paragraphs/buttons; no reduction to red/black recoloring | Long Chinese/Latin titles fit; Play/Read remains findable before and after theme changes |
| Annotated collage | Distinct main artwork plus a bounded margin/inset for specific source-linked fragments; controlled overlap outside functional regions | VR-014, VR-012 | MM..FOOD or a specifically episodic/narrative work | No generic stickers or unrelated GIFs; no overlap of captions, buttons or source labels | Every fragment has an actual work relation; source inspection and media start require no extra guessing |
| Quiet photographic | One intact image plane, deliberate crop policy, visually quiet text field, low-motion transition only if useful | VR-001, VR-015; intentionally not a genre rule | Photography-rich work or contemplative image observation | Missing image/rights becomes an image-free plan; no text on an uncontrolled photo; no fabricated “calm” audio score | Identify represented object; inspect image detail; check contrast across actual overlay positions |
| Geometric field / exhibition | Image retains its own colors; external blocks establish grouping and viewing rhythm, with ample neutral separation | VR-016, VR-021 | Art comparison, segmented composition, no-image rights case | Blocks must communicate grouping rather than become random colored cards; no imitation of a protected artwork | Preserve image aspect ratio and clear content order; test source/description alongside view at mobile width |

Changing only hue or two pixels of radius does not produce another family. A family should have an observable difference in title/image relation, grouping, text measure, density or edge treatment, while the interaction contract remains consistent. Conversely, changing many parameters simultaneously is not evidence of better design. Record which effective dimensions differ before calling five recommendations diverse.

## Work-specific evidence that changes the prototype

| Work | Verified source/identity boundary | Design hypothesis and what must remain uncertain |
|---|---|---|
| The Cabinet of Dr. Caligari | [MoMA preservation screening](https://www.moma.org/calendar/events/540), VR-010 | Compare angular framing with an unrotated reading plane. The source also discusses restoration tinting: monochrome must not be treated as the only authentic visual identity. Runtime belongs to a specified edition. |
| Tampopo | [Criterion work page](https://www.criterion.com/films/28880-tampopo) and [Ping Zhu text account](https://www.criterion.com/current/posts/5985-ping-zhu-harnesses-the-wild-energy-of-tampopo), VR-011/012 | A fluid or episodic composition has a stronger rationale than a generic “Japanese cinema” palette. Ping Zhu's later release design is not the original film poster. The embedded process video has not been watched. |
| MM..FOOD | [Rhymesayers anniversary announcement](https://rhymesayers.com/blogs/news/celebrating-20-years-of-mf-dooms-mm-food), [Jägel interview](https://thehundreds.com/blogs/content/jason-jagel-interview), VR-013/014 | Test layered annotation and purposeful margins, while original/deluxe/anniversary cover and track differences stay explicit. No claim that all hip-hop should use collage. |
| Vespertine | Existing real catalog identity and production test; work-specific visual attribution still needs a primary studio/label source | Use it as a deliberately different photographic/quiet comparator, clearly a design hypothesis. Unofficial Björk fan archive leads must not be relabelled as the artist's official evidence. Do not invent measured timbre/tempo. |
| Pride and Prejudice | [Jane Austen's House first-edition object](https://janeaustens.house/object/pride-and-prejudice-first-edition/), VR-017 | Reading/edition design should separate 1813 work/edition from likely later leather rebinding. A typographic image-free plan is preferable to a falsely “original” antique cover. This turn did not reread the novel. |
| The Picture of Dorian Gray | [Rosenbach public program description/reading schedule](https://www.rosenbach.org/programs/biblioventures-the-picture-of-dorian-gray), VR-018 | Explicitly distinguish 1890 magazine and 1891 book text. A portrait or duality arrangement is an interpretation to test, not an objective feature inferred from the title alone. No paid lecture or whole-book reading claimed. |
| Wheat Field with Cypresses | [Met exact object 436535](https://www.metmuseum.org/art/collection/search/436535), VR-015 | Give the work enough area for observation; preserve orientation/aspect and item-specific Public Domain provenance. Frame color is a separate page decision from modifying the image. |
| Temple Gardens | [Met exact object 484870](https://www.metmuseum.org/art/collection/search/484870), VR-016 | Useful contrast to a landscape, including a legitimate image-free plan: institution restricts enlargement/download and no PD marker was observed. Segment/grouping hypothesis is optional; the museum's own account of rearrangement is tentative. |

Rejected source identity: MoMA collection/works/102450 is a 2003 Guillermo Kuitca print, not Caligari. This was actually opened and corrected before use. Correct-looking URLs and successful HTTP responses do not establish work identity.

## What the color research does and does not justify

VR-003 supplies a useful caution: personal response, context and method matter. It supports keeping human choice and uncertainty, not assigning a universal music-to-color formula. VR-004/005/006 support controllable color operations and named contrast calculations. They cannot identify a film, infer an album's cultural setting, or decide whether a composition is aesthetically appropriate.

Recommendations should therefore preserve an evidence chain: feature with source and epistemic kind → candidate family rationale → hard usability/accessibility gates → diversity reranking → actual rendered comparison → human acceptance or rejection. Initial weights are hypotheses. An impressive numeric score must not hide missing evidence. Missing audio analysis should remain missing, and user-adjusted expression should not become a supposed fact about the work.

## Operation and visual gates

- Normal text/surface pairs: WCAG contrast ratio at least 4.5:1; qualifying large text 3:1, without rounding a failure upward (VR-007). Test actual image overlays and interaction states. This is a limited gate, not a whole-site conformance claim.
- Reading and task content must reflow at 320 CSS px (VR-008); research columns can stack without hiding source provenance. Artwork exceptions do not exempt ordinary paragraphs or controls.
- Honor reduced-motion and provide an explicit motion preference (VR-009). No animated page turn or parallax is necessary merely to signal culture. GIF pause/static-fallback and performance require separate implementation tests.
- Play, read/detail, like, comment, source and next-track remain distinguishable actions. Color-only or icon-only semantics do not pass by appearance. A compact persistent action row should not cover the text or image being inspected.
- Five small previews need a single-plan inspection route. Record order and context; otherwise nearby palettes can influence preference independently of work relevance (VR-003/021).
- Every no-image fallback should be intentionally composed and labelled accurately; absent rights cannot be silently repaired with an unrelated decorative picture.

## Decision and implementation trace to complete

| Research → observed issue | Alternatives actually worth comparing | Implementation surface | Evidence required before acceptance |
|---|---|---|---|
| Work meaning reduced to color → little cultural specificity | Fixed vs extraction vs feature-informed composition | Theme engine + real comparator page | Same content/work, saved plan identity, visible effective differences |
| All content in a long page → source and response may be lost | Editorial vs work-centered vs optional research workspace | Structure switch / routed prototype | First-action success, wrong actions, scroll, backtracking, source recognition |
| Cover image treated as immutable work identity → wrong edition associations | Work identity plus separately sourced release/edition/binding | Work model and identity line | Version survives theme, playback and refresh choices |
| Strong visual hero can bury function → readers hesitate | Consistent primary action and reachable social row | Preview template / page controls | Actual keyboard/mobile tasks; no overlap with media or reading |
| Source presence mistaken for license/reading → unsupported material | Item-level rights and depth flags, no-image fallback | Asset/doc registries and render gates | Demonstrated rejected image or unprocessed book stays unavailable, not fabricated |

The parent implementation owns code, runtime integration, screenshots, publication and test outcomes. This research slice does **not** assert those surfaces already implement the table. When code exists, add its exact path and actual tests to DESIGN_DECISIONS.md and VISUAL_TEST_RESULTS.md rather than changing research prose into a success certificate.

## Remaining decisive research

The reading ledger records substantial selected primary material, explicit access failures and a broader discovered trail. The approximately 50 genuinely relevant source discovery/screening ambition is not yet fulfilled by this slice, and no source count is substituted for design quality. Needed next: more non-Western publication/poster traditions; direct visual inspection of original objects; designer-video timestamps; full music–color replication comparison; typography/reading task studies; conflicting design examples; primary Vespertine visual credits. These gaps should refine the families rather than postpone using the current prototype to expose failures.

## 3 December — situated record design and editorial sequences
Actual new evidence is in research/product/20261203/research-application.md and the corrected EDITORIAL_EVIDENCE.jsonl. Eleven Emigre editorial spreads plus one excluded advertisement and ten unique Citizen interiors were visually reviewed; covered or misidentified old evidence replaced, no protected scans published. Blue Note paper DOI10.14201/pmrt.32249: selected methods/history/design/conclusion pages read and figures11/12/17 inspected; not full-text reading or completed genre review. Type-only, segmented photo and punctuation-dominant covers coexist within one label, a direct counterexample to assigning one palette per genre. Album images remain rights-restricted. None of these observations constitutes a qualified new visual family or increments the1000 count.

## 3 December targeted correction
Ten actual reference images across five original designer/institution cases reviewed; region-specific alternatives, evidence/rights limits and unresolved button/player research are in [the current investigation](research/visual/20261203/reading.md). These supplement, and do not qualify, the five provisional families. No new qualified visual plan. See exact image evidence in research/visual/20261203/evidence.jsonl.
