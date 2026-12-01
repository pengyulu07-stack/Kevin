# Visual research reading ledger — 1 December 2026

Scope: evidence for the first eight-work, five-family comparison prototype. This is specialist visual research, **not an increment to the 1200 product-design evidence count**. No source below was visually inspected through a browser or its images downloaded by this researcher. Text, official object labels, interviews and selected research sections were read through the web reader. URLs were actually opened except where explicitly labelled discovery-only. Access date for every record: **2026-12-01 (Asia/Shanghai)**.

Research question: can a work change composition, typography, image treatment and pacing while the operation language remains recognizable? A palette alone cannot answer this. Compare the same work/content across fixed, image-color and feature-informed conditions, and compare editorial, work-centered and research organizations separately. Avoid changing both variables and attributing the result to one.

## Read sources and consequential observations

### VR-001 — Music as an object, behavior and setting

- Site/page: Cooper Hewitt, *Art of Noise In-Gallery Resources*.
- URL: https://www.cooperhewitt.org/art-of-noise-resources/
- Type/depth/position: institutional exhibition interpretation; Product Design, Sound Station, Graphic Design, Album Covers and Psychedelic Rock Posters sections plus their printed curator transcripts read. Audio, linked PDFs and exhibition not experienced.
- Evidence: the institution discusses product behavior with in-use videos and separates listening environments from graphic objects. Its graphic account connects typography, photography, abstraction and production traditions; some historical posters intentionally strain legibility.
- Problem/interpretation: a website that borrows only surface color misses musical use and historical graphic form. This is an analyst inference, not a tested conversion claim.
- Fit/application: main music action and visible queue; poster family for title art; keep small task labels in a stable readable style. Never imitate historical illegibility in Play/Comment.
- Limits/rights: a curated exhibition is not a controlled usability test. Labels are not permission to copy objects. Genre examples are historical cases, not universal genre-to-theme rules.
- Validation: compare first successful playback and version identification; check one sound source at a time and reduced-motion behavior.

### VR-002 — Typographic composition rather than red/black theming

- Site/page: MoMA, Jan Tschichold, *Plakate der Avantgarde*, 1930, object 502.1978.
- URL: https://www.moma.org/collection/works/7292
- Type/depth/position: object metadata and complete About-the-work gallery label read; image not inspected.
- Evidence: the official label describes horizontal/vertical text, asymmetry, balance and a restricted black/red language serving communication.
- Application: compare an asymmetric title axis, sharp rule and limited accent with a centered reading family. Body and functional controls remain horizontal. No copied poster, typeface or decorative red everywhere.
- Fit/limits/rights: suitable for a typographic family; not evidence that every modernist work or film wants this treatment. MoMA licensing requires separate permission for images.
- Validation: recognize the work title first, then locate the same primary action without searching; test long Chinese/Latin titles without clipping or rotated reading.

### VR-003 — Methods constrain music–color claims

- Paper: PerMagnus Lindborg and Anders K. Friberg, *Colour Association with Music Is Mediated by Emotion*, PLOS ONE 10(12), 2015, DOI 10.1371/journal.pone.0144013.
- URL: https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0144013
- Depth/position: Abstract; background critique; Methods; Perceptual Experiment; Agreement; planned tests; model-comparison discussion; interviews; Summary of results read. Not a full audit of every table, supporting data or reference.
- Evidence/limits: 22 participants recruited in art/design/media settings responded to 27 film-music excerpts. Three participants were excluded from later agreement analysis. Context, interface and sample matter; tempo was not significantly associated with patch parameters in this dataset. This does not validate an automatic universal aesthetic score.
- Application: distinguish sourced descriptors from user impressions; mark heuristic weights uncalibrated. Offer single-plan inspection as well as side-by-side comparison because surrounding colors can bias judgments.
- Validation: counterbalance plan order; compare same task/content and isolate layout from color. Ask relevance and readability separately from preference.

### VR-004 — OKLab is a tool, not a taste oracle

- Author/page: Björn Ottosson, *A perceptual color space for image processing*.
- URL: https://bottosson.github.io/posts/oklab/
- Depth/position: coordinate definitions, sRGB conversion, motivation/derivation and comparison caveat through the comparison table read; not all later illustrations/code independently reproduced.
- Evidence: separated lightness/chroma/hue operations and an explicit conversion model are useful for controlled changes. Derivation includes CAM16-generated datasets; the author cautions that those comparisons cannot establish the best match to human perception.
- Application: constrain palette transformations and diversity distances; still run actual foreground/background contrast gates and human page comparisons.
- Limits: no work identity, historical context, typography or composition model. An OKLab distance is not a measure of cultural relevance.
- Validation: test gamut conversion, contrast after final sRGB output and perceptible layout differences beyond color.

### VR-005 — Contrast algorithms must be named

- Site/page: Color.js, *Contrast*.
- URL: https://colorjs.io/docs/contrast.html
- Depth: introductory luminance/chromatic distinction, explicit algorithm API and APCA section read; not every cited primary vision study independently read.
- Evidence: algorithms have different scales/assumptions; the API requires naming one. Chromatic separation cannot stand in for a reading contrast check.
- Application: use an explicitly identified WCAG ratio for the current gate. Do not label an APCA number as WCAG 2.2 AA. Check labels and controls as well as headings.
- Limits: library documentation is engineering evidence, not an original aesthetic rationale.
- Validation: independently calculate known black/white and failing muted examples; test rendered token combinations, including states.

### VR-006 — Dynamic-color components are separable

- Repository/page: Material Foundation, *Material Color Utilities* README.
- URL: https://github.com/material-foundation/material-color-utilities
- Depth: README capabilities overview read, not underlying implementation or tests.
- Evidence: quantization, scheme creation, contrast, HCT, palettes and scoring are separate components.
- Application: make extraction an explicit comparator, not a disguised work-understanding algorithm; keep semantic token roles separate from raw image colors.
- Limits: no claim that the library's scoring provides AILLEURS cultural matching; no Material UI component adoption implied.
- Validation: an image-color plan must differ from feature-informed composition; do not count a library-generated palette as an accepted theme family.

### VR-007 — Text contrast is a threshold gate

- Site/page: W3C WAI, *Understanding SC 1.4.3 Contrast (Minimum)*.
- URL: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- Depth/position: criterion, intent, large-text definition, no-rounding and anti-aliasing cautions read.
- Evidence/application: normal text requires at least 4.5:1 and qualifying large text 3:1. Do not round a failing value upward or treat a thin display face as readable merely because its nominal colors pass.
- Limits: passing this criterion alone is not full WCAG compliance.
- Validation: each semantic text/surface combination, not just the hero title; visually check thin fonts and photo-overlaid text.

### VR-008 — Reflow belongs to the plan qualification

- Site/page: W3C WAI, *Understanding SC 1.4.10 Reflow*.
- URL: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
- Depth/position: criterion, basic reflow, exception discussion read.
- Evidence/application: ordinary vertical-reading content should function at 320 CSS px without two-dimensional scrolling. Essential two-dimensional artworks are a limited exception, not an excuse for all page columns.
- Validation: 320/390/768/1440px, long titles and enlarged text. Collapse optional research columns without losing source identity or draft state.
- Limits: no browser check by this researcher; prototype evidence belongs in VISUAL_TEST_RESULTS.md.

### VR-009 — Motion must remain optional

- Site/page: W3C WAI, *Understanding SC 2.3.3 Animation from Interactions*.
- URL: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- Depth/position: criterion, intent, relation to Pause/Stop/Hide and examples read.
- Evidence/application: nonessential interaction-triggered motion can be disabled; page-turn and parallax should respect reduced-motion and a visible user preference. This is a Level AAA criterion; do not mislabel it AA.
- Validation: theme switches and scroll have no required motion; reduced-motion retains all information; GIF behavior needs its own pause/static-fallback acceptance.

### VR-010 — Caligari has more than a monochrome identity

- Site/page: MoMA, *Das Cabinet des Dr. Caligari*, 2014 preservation screening.
- URL: https://www.moma.org/calendar/events/540
- Depth: film identity, restoration/context paragraphs and licensing sections read.
- Evidence: identifies Robert Wiene/1920 and discusses oblique sets, light/shadow and restored tinting.
- Application: angular framing or strong spatial contrast is a sourced **design inference**; an all-gray palette is only one comparator. Keep the film's version/tinting provenance visible.
- Limits/rights: this 75-minute screening is a particular restoration, not every edition's runtime. No still-reuse license is granted by the page. This is not evidence of having watched the film this turn.
- Identity correction: https://www.moma.org/collection/works/102450 was opened and is Guillermo Kuitca's *Untitled from Puro Teatro* (2003), **not Caligari**; rejected as a film source.
- Validation: title/year/director and edition remain clear when the geometry changes; buttons and reading baseline remain level.

### VR-011 — Tampopo identity and release layers

- Site/page: Criterion, *Tampopo*.
- URL: https://www.criterion.com/films/28880-tampopo
- Depth: synopsis, Film Info, credits, special features and linked designer entry read; supplements not watched.
- Evidence/application: 1985/Juzo Itami, episodic culinary framing and an edition with a new Ping Zhu cover. Distinguish the film's original identity from this later release artwork.
- Limits/rights: commercial page and curatorial interpretation; no whole-film viewing or general image reuse permission.
- Validation: a user can identify the film separately from the chosen cover edition; original poster claims require a separate original-poster source.

### VR-012 — An illustration translates specific scenes

- Site/page: Criterion, *Ping Zhu Harnesses the Wild Energy of Tampopo*.
- URL: https://www.criterion.com/current/posts/5985-ping-zhu-harnesses-the-wild-energy-of-tampopo
- Depth: article body read; embedded studio video not watched.
- Evidence: describes flowing brushwork and a noodle composition containing film moments, tied to the artist's stated aim.
- Application: test rhythmic small inset passages or a fluid edge treatment around the main work, with specific scene relationships. This does not license copying Zhu's artwork or inventing unrelated food GIFs.
- Limits: text account, no image/video analysis this turn. The feature-to-form relation is a proposal, not an artist-endorsed web design.
- Validation: each chosen illustration relates to this work; the illustration does not obscure title, edition or next action.

### VR-013 — MM..FOOD is versioned

- Site/page: Rhymesayers, *Celebrating 20 Years of MF DOOM's MM..FOOD*.
- URL: https://rhymesayers.com/blogs/news/celebrating-20-years-of-mf-dooms-mm-food
- Depth: dated announcement and release-content paragraphs read.
- Evidence/application: the anniversary edition is repackaged and its digital contents differ. Preserve release and track identity; do not combine 2004, deluxe and twentieth-anniversary descriptions as one unchanged object.
- Limits/rights: label announcement, not independent criticism or an image license. It does not by itself establish the original cover's creator.
- Validation: choose two releases and check track count, cover provenance and title survive every theme.

### VR-014 — Creator testimony about the MM..FOOD cover

- Site/page: The Hundreds, *Storytelling Towards Meaning: A Visit to the Studio of Artist Jason Jägel*.
- URL: https://thehundreds.com/blogs/content/jason-jagel-interview
- Depth/position: artist-interview passages on Jeff Jank/2004 cover work, storytelling, shapes and notebook margins read; not every surrounding shop/page element.
- Evidence: Jägel describes painting the cover and subsequent back-cover/single work, and discusses shape/language/storytelling as a process.
- Application: an annotated or collage-like family can use layered relations and purposeful margins, while functional controls remain orderly. His process is not a rule for all hip-hop.
- Limits/rights: first-person recollection edited by a brand publication; source supports testimony, not automatic copyright permission or consensus.
- Validation: recognize original album identity; captions/notes retain clear boundaries; refuse unrelated decorative images.

### VR-015 — Art image scale can have a real task

- Site/page: The Met, *Wheat Field with Cypresses*, Vincent van Gogh, 1889, object 1993.132.
- URL: https://www.metmuseum.org/art/collection/search/436535
- Depth: overview, object metadata, public-domain marker and displayed audio transcript read.
- Evidence: the institutional account connects paint handling and field/tree/sky arrangement; the page explicitly marks the image Public Domain.
- Application: compare generous image field with a compact caption/description; retain aspect ratio and allow detail inspection. Texture should not be a filter added over the painting.
- Limits: derivative studio versions exist; identity must remain this object. Artwork-image permission does not cover museum article text or every related image.
- Validation: no harmful crop, image-free fallback, visible source/rights, scale actually supports observing the described feature.

### VR-016 — Temple Gardens: verified work, uncleared image

- Site/page: The Met, *Temple Gardens*, Paul Klee, 1920, object 1987.455.2.
- URL: https://www.metmuseum.org/art/collection/search/484870
- Depth: overview, object metadata, image restriction and research resources read.
- Evidence: gouache/ink on three paper sheets; the museum explicitly restricts image enlargement/download. Its account of cutting and rearranging composition is tentative, not certain motivation.
- Application: keep as a purposeful image-free geometry/typography test with source link. A relation between segmented forms and page grouping is an **analyst inference**, not reproduction of the image.
- Limits/rights: no Public Domain marker observed. Exact-object API URL was attempted through web reader but inaccessible; no API rights assertion. Do not infer permission from Klee's death date or a generic Open Access footer.
- Validation: no image request when rights unresolved; no false “official cover”; source and epistemic status remain available.

### VR-017 — A book's pictured binding can be later

- Site/page: Jane Austen's House, *First edition: Pride and Prejudice*.
- URL: https://janeaustens.house/object/pride-and-prejudice-first-edition/
- Depth: object metadata and complete contextual paragraphs read.
- Evidence: identifies Austen, T. Egerton, January 1813 and three volumes; the institution considers the extant leather binding likely a later rebinding, while original binding was paper boards.
- Application: the work/edition/binding are different layers. Use typography or a verified edition image rather than labelling any antique-looking cover “1813 original.”
- Limits/rights: not a reading of the novel; no cover-reproduction license established.
- Validation: edition switch changes edition-specific material without changing the work identity; attribution distinguishes later binding.

### VR-018 — Dorian Gray edition ambiguity

- Site/page: The Rosenbach Museum & Library, *Biblioventures: The Picture of Dorian Gray*.
- URL: https://www.rosenbach.org/programs/biblioventures-the-picture-of-dorian-gray
- Depth: public Description and Reading Schedule sections read; paid program not accessed.
- Evidence/application: distinguishes 1890 magazine text from the 1891 twenty-chapter reading edition. The public description offers several interpretive frames, which should not be collapsed into a single genre-colored theme.
- Limits: no novel full reading or subscriber lesson claim; avoid copying the page's chapter-addition arithmetic without cross-checking.
- Validation: selected text edition is explicit; the portrait/identity motif can inform a visual hypothesis but no invented quotation or critical consensus is attached.

### VR-019 — Decoration and text were designed together

- Site/page: V&A, *William Morris: literature and book design*.
- URL: https://www.vam.ac.uk/articles/william-morris-text
- Depth: main article, Experiments with text, Ready for print and The Kelmscott Press read.
- Evidence: the institutional account treats spacing, margin, illustration and production as an integrated problem; historical density is not equivalent to ignoring readability.
- Application: the reading family has a deliberate text measure, margin and occasional initial/edge motif tied to content; avoid blanket parchment and generic medieval ornament for every book.
- Limits/rights: not an original Morris treatise reading, no image license inferred. A digital family is an adaptation, not a facsimile.
- Validation: reading speed/orientation and paragraph flow at enlarged text, not only thumbnail attractiveness.

### VR-020 — Chinese editorial-design practice

- Site/page: 中国作家网转载吴越《走得慢，才能走得稳——专访书籍设计师吕敬人》, source 解放日报, 2018-08-17.
- URL: https://www.chinawriter.com.cn/n1/2018/0817/c405057-30235190.html
- Depth: byline/source/date and main interview read, especially the book-as-directing section, 《中国记忆》《怀袖雅物》 examples and reading atmosphere section.
- Evidence: first-person designer testimony describes coordinating structure, reading levels, forms and cultural context, beyond adding a cover. Reprinted interview is not an anonymous uncredited repost.
- Application: compare editorial sequence and information arrangement before decorative skin; Chinese content should influence hierarchy/reading rhythm without arbitrary vertical typesetting.
- Limits: this is one historical practitioner's view, not a usability study; original newspaper was not separately opened. No copyright license or WeChat quality audit claimed.
- Validation: same work, different organizations, identify where meaning or orientation improves; test reader tasks, not award reputation.

### VR-021 — Color as an interactive exercise

- Site/page: The Johnson Collection, *Interaction of Color*, Josef Albers, 1963.
- URL: https://thejohnsoncollection.org/artwork/interaction-of-color/
- Depth: object label read; image/zoom controls only visible as text, not operated.
- Evidence: describes movable folders/flaps as instructional devices for color relationships.
- Application: actual comparison and isolation controls are more informative than static swatches. Store comparison context and allow return to a single unchanged plan.
- Limits/rights: not reading Albers's book; no portfolio-image reuse permission. NGA's separately opened catalog (https://www.nga.gov/artworks/55903-interaction-color) verifies its portfolio identity but provides no available media.
- Validation: changing surrounding surface can be compared while work/content stay fixed; do not claim a palette universally harmonious.

## Access failures and screened leads — not admitted as researched evidence

These URLs were opened but did not yield usable intended content. Do not retry via an access-control workaround or count them as read:

| Candidate | Actual outcome | Consequence |
|---|---|---|
| https://www.themorgan.org/exhibitions/oscar-wilde | 403 | Exhibition description was search-screened only; use accessible Rosenbach source for the present fixture |
| https://www.gutenberg.org/ebooks/174 | 503 | No ebook/full-text reading claim |
| https://iapa.cafa.edu.cn/iapa/c/?s=331631 | Timeout | CAFA-hosted lecture account remains a lead, not read evidence |
| https://pubmed.ncbi.nlm.nih.gov/23671106/ | Only a footer yielded in this opening | Palmer et al. 2013 remains prior abstract screening / cited trail, not this-turn full reading |
| https://collectionapi.metmuseum.org/public/collection/v1/objects/484870 | Web reader inaccessible | No direct API image-rights assertion for Temple Gardens |

Follow-up candidates genuinely discovered through searched primary/cultural records or links, but **not opened/read in this slice**:

| Lead | Why it could change the design | Next depth needed |
|---|---|---|
| https://www.bjork.fr/Vespertine-Inez-Vinoodh | Explicitly unofficial fan archive may point to original artwork credits | Find photographer/studio or label primary record before treating design attribution as established |
| https://www.bjork.fr/M-M-Paris.html | Possible album-by-album character/type relationship | Check quoted interview origin; no claim it is Björk's official site |
| https://www.criterion.com/current/posts/5985-ping-zhu-harnesses-the-wild-energy-of-tampopo (embedded studio video) | Directly visible process may contradict or refine text account | Actually watch relevant sequence and record timestamps |
| Criterion *Capturing Arsenic and Old Lace, in One Macabre Image*, linked from VR-012 | Another route from narrative to synthesized image | Open actual designer article; compare which specificity transfers |
| Criterion *The Artistic Synthesis That Gave Bloom to Our Exotica Cover*, linked from VR-012 | Art-historical reference as a traceable design choice | Read article and verify examples, not copy its palette |
| Criterion *David Plunkert Shares His Passion for Color and Shape*, linked from VR-012 | Shape-led alternative to image color extraction | Read article/view process |
| https://www.deutsche-kinemathek.de/system/files/m/u/presse/Pressemappen/EN/2020_Press_folder_Caligari.pdf | Film archive production/set history | Open/parse PDF with page-located notes |
| https://www.si.edu/object/interaction-color-josef-albers%3Asiris_sil_1025770 | Reliable bibliography/contents of Albers; metadata CC0 does not clear book | Read catalog then acquire authorized relevant chapters |
| https://www.unequalmeasure.org/jason-jagel-interview/ | A second direct interview can challenge the narrative assumption | Read named interview, separate testimony from art interpretation |
| https://www.sppc.edu.cn/sjzz/2018/0424/c992a14945/page.psp | Chinese academic design discussion beyond one practitioner interview | Check author, references and full argument |
| https://www.tsinghua.org.cn/upload/file/1539092310572.pdf | Designer education account with explicit sequence/space/rhythm | Page-located actual reading and rights check |
| https://www.thepaper.cn/newsDetail_forward_7528739 | Named cultural-publishing account of Lü Jingren practice | Check publishing account/originality, not classify all 澎湃号 as authoritative |
| DOI 10.1177/2041669518808535, *Color, Music, and Emotion: Bach to the Blues* | Broader genre/stimulus test of music–color association | Full methods/results and cross-study comparison |
| Holm, Aaltonen & Siirtola (2009), *Associating Colours with Musical Genres*, cited by VR-003 | Counterexample: label stereotypes vs sound perception | Original methods, category choices and limits |
| Eerola & Vuoskoski (2011), *A comparison of the discrete and dimensional models of emotion in music*, cited by VR-003 | Emotion-label model affects feature design | Original stimuli/validation methods |
| Friberg et al. (2014), arXiv:1403.7923, cited by VR-003 | Which audio features are perceptually meaningful | Original paper; actual availability in AILLEURS before using any field |
| Hansen, Pracejus & Gegenfurtner (2009), *Color perception in the intermediate periphery*, cited by VR-003 | Adjacent plans may affect judgments | Original experimental protocol; not assumed proven by citation |

The redesigned search now needs more primary non-Western graphic/film/publication traditions, counterexamples to the proposed five families, and modern reading studies. This slice **does not claim the roughly 50-source screening ambition, the 120 objects, 1200 observations or complete five-family qualification has been achieved**. Its output is a small applied reading set, rejected identities/rights assumptions, and explicit next evidence—not a padded URL corpus.
