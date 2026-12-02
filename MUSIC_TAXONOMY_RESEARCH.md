# Music taxonomy: a real vocabulary before a recommendation model

Checked 2 December 2026. This is a bounded music-classification implementation, not completion of AILLEURS' wider research corpus, recommendation system or visual families.

## What is usable now

`public/music-taxonomy.json` contains **2,228 MusicBrainz genre identities** from 23 actual paginated responses, with the provider's official MBIDs, names and disambiguation. This was the complete count returned by that provider snapshot, not a claim to enumerate all music worldwide. The import does not mean that 2,228 cultural histories were read, that each term is universally accepted, or that the terms have been assigned to AILLEURS works.

Two directly inspected genre pages supply seven limited, attributed relationship assertions. City pop and trip hop also have 76 multilingual alias records and localized labels taken from two linked Wikidata entities. These are provider lexical records, not 76 independent cultural reviews. Empty aliases and relationships elsewhere remain unknown. Source identity, cultural certainty and translation review are separate fields.

The browser module supplies a small search index. Empty queries return no options; default results are 12 and the hard maximum is 20. It creates no global menu. It does not write user tags, infer personal characteristics, generate colors, or train recommendations.

## Sources actually checked

| Source and original URL | Reading / inspection depth | Result and application |
|---|---|---|
| [MusicBrainz genre documentation](https://musicbrainz.org/doc/Genre) | Relevant documentation body read | Accepted genre terms are a selected part of a subjective voting/tag system. Provider acceptance is not objective musical truth. |
| [MusicBrainz API](https://musicbrainz.org/doc/MusicBrainz_API) | Genre/all, paging, identification and rate sections read; endpoint actually executed | Documented paginated endpoint retains identifiers. No HTML-list-only or invented names. |
| [MusicBrainz Database](https://musicbrainz.org/doc/MusicBrainz_Database) and [Data License](https://musicbrainz.org/doc/About/Data_License) | Core/supplementary breakdown and license sections read | Genre names, aliases and MBIDs are core CC0; genre-to-work tags and votes are supplementary. Only core identities and selected core relationships are included. |
| [MusicBrainz rate rules](https://musicbrainz.org/doc/MusicBrainz_API/Rate_Limiting) | User agent, per-IP limit and 503 behavior read | Sequential pages, more than one second apart, meaningful user agent; bounded 503 backoff. No access-control bypass. |
| [City pop](https://musicbrainz.org/genre/5fef47af-772b-48e2-8e49-855f7d999e81) | Overview relationships actually read | Parent, derivative and influence links kept as different predicates. Japan recorded as a source origin-area statement, not an attribute of listeners. |
| [Trip hop](https://musicbrainz.org/genre/45eb1d9c-588c-4dc8-9394-a14b7c8f02bc) | Overview relationships actually read | Downtempo parent and hip-hop influence must not become interchangeable hierarchical edges. |
| [Wikidata licensing](https://www.wikidata.org/wiki/Wikidata:Licensing), [Q11307326 data](https://www.wikidata.org/wiki/Special:EntityData/Q11307326.json), [Q205560 data](https://www.wikidata.org/wiki/Special:EntityData/Q205560.json) | License sections and actual structured JSON inspected; no article-reading claim | Structured labels/aliases are CC0. Original JSON, revision ids and hashes retained. Provider links support the two explicit cross-source mappings. |
| [Discogs genre/style guidelines](https://support.discogs.com/hc/en-us/articles/360005055213-Database-Guidelines-9-Genres-Styles) | Genre/style body read | Its operational broad-genre/finer-style model is useful but not a universal ontology. Multiple genres are permitted; its dropdown-size warning supports search rather than huge menus. |
| [Discogs API terms](https://support.discogs.com/hc/en-us/articles/360009334593-API-Terms-of-Use) | Content, eligibility, access and restrictions sections screened | API and content have eligibility/contract restrictions and mixed data rights. No Discogs API account, client, bulk dataset or images were imported. Documentation is linked, not copied. |
| [Musicmap](https://musicmap.info/) | Synopsis, purpose, compass and genre-definition sections read; not all genre essays | Separate historical influence, parentage and backlash; preserve uncertainty. Its popular-music scope deliberately excludes much classical/traditional/world material, so it cannot alone provide global coverage. All-rights-reserved material was not bulk imported. |
| [W3C SKOS](https://www.w3.org/TR/skos-reference/) | Lexical labels, relations, alternate paths, cycles and mapping sections read; not entire specification | Model direct broader links separately from inferred ancestry. Relatedness is not automatically transitive; close match is not a merge instruction. |
| [MetaBrainz genre-matching repository](https://github.com/metabrainz/genre-matching/blob/master/README.md) | Data collection and mapping-method sections screened | Different source hierarchies require explicit mappings and review. No old training data, work tags or derived mappings imported from it. |
| [Every Noise](https://everynoise.com/) / [AllMusic genres](https://www.allmusic.com/genres) | Access attempted only | Every Noise was blocked by robots in the web tool; AllMusic returned 403. No alternate scraping, data extraction or claimed reading. |

The requested broader discovery programme remains open. This source set establishes a licensed vocabulary and graph contract; it is not presented as the approximately 50-source music-taxonomy literature review or as the overall design/content corpus.

## Classification distinctions

These are AILLEURS working field definitions, not a claim that scholars use these terms consistently everywhere:

- **Genre**: a culturally and historically situated musical practice/category; preserve a provider's terminology and disputes.
- **Style**: a provider's finer-grained descriptor or convention. Discogs uses it beneath broad genres, but that does not prove equivalence with a MusicBrainz term.
- **Scene**: a documented social network of places, venues, participants and activity. A city word in a genre name is insufficient evidence.
- **Region**: a named geographic relation, such as documented origin or circulation. It is distinct from language, nationality and a listener's location.
- **Era**: an explicitly sourced time interval or phase; it is not the user's current time of day.
- **Movement**: a documented collective cultural/aesthetic formation. It may intersect genres, scenes and eras without being a subtype of one genre.

The source catalog calls all imported identities genres. The model does not silently retype them as scenes, movements or regions. `facet_assertions` can add separately sourced statements later. Style, scene, era and movement currently have no complete imported coverage. Region has one limited origin-area assertion. The full graph must allow multiple parents, related concepts, influence and disagreements without forcing every term into a tree.

## Evidence-to-code decisions

1. Use the actual `genre/all` JSON rather than republishing proprietary genre maps. All 23 raw pages and SHA256 values are stored under `research/taxonomy/`; `build-taxonomy.py` regenerates the public snapshot without network.
2. Do not import work-to-genre votes along with core vocabulary. Their license and confidence differ. Later entity assignment must record source, entity/version, statement, date, rights and confidence independently.
3. `broader` is a direct provider assertion; `ancestors()` is a bounded, cycle-safe inference and marks results `inferred:true`. Influence does not count as parentage. Synthetic polyhierarchy tests do not add synthetic concepts to the actual dataset.
4. Exact aliases can resolve to multiple identities; retain ambiguity. In particular, **afrobeat** and **afrobeats** retain separate MBIDs and provider disambiguation. Punctuation normalization is a search convenience, not a new sourced synonym.
5. Imported names get identity confidence 1 only in the narrow sense that they exactly match the stored provider response. Cultural classification confidence remains null; numeric confidence has not been calibrated. No personal or visual inference is licensed by a genre name.
6. The API exposes data and bounded search only. Atelier chooses an appropriate small result set and displays source/coverage; the main product does not gain 2,228 menu entries or automatically rewrite member labels.

## Integration contract

```js
await AilleursMusicTaxonomy.ready;
AilleursMusicTaxonomy.state; // ready or unavailable; never substitute fake data
AilleursMusicTaxonomy.search('jazz', {limit:12, types:['genre'], locale:'en'});
AilleursMusicTaxonomy.search('都市流行音樂', {locale:'zh'});
AilleursMusicTaxonomy.resolveLabel('trip-hop'); // array, exact normalized lexical match
AilleursMusicTaxonomy.get('musicbrainz:45eb1d9c-588c-4dc8-9394-a14b7c8f02bc');
AilleursMusicTaxonomy.relations(id, {type:'broader', direction:'outgoing'});
AilleursMusicTaxonomy.ancestors(id, {maxDepth:8});
AilleursMusicTaxonomy.stats();
```

Keep `genre/style/scene/region/era/movement` separately typed in future work assertions. Do not infer a work's genre solely from its artist, a record label, a word in its title or its cover. Do not infer preferred photography, color, politics or personality from a user's musical preference. A later recommendation system should combine optional, informed signals with explicit controls, explanation, deletion and exploration; this module collects no behavior or personal data.

## Actual checks and remaining work

`node scripts/check-music-taxonomy.mjs` verifies source-exact 2,228 identities, all received-file hashes, Wikidata lexical provenance, capped and empty search, localized/alias matches, similar-name separation, source URLs, defensive copies, hierarchy versus influence, synthetic multiple-parent/cycle handling, invalid graphs and truthful load failure. This is a local data/module check, not live browser usability or a musicological review of every category.

The raw genre lookup with `inc=aliases+genre-rels+area-rels` returned only id/name/disambiguation; the implementation does **not** assume those extras were supplied. Alias-page access was unavailable and a later jazz-fusion page returned 429; further MusicBrainz browsing stopped. Seven semantic edges come only from the two successfully read overview pages. Additional non-Western, Chinese-language, ethnomusicological, scene and historical research remains needed, as do reviewed cross-provider mappings, disputed assertions, source updates and licensed work assignments. No recommender model or genre-to-color mapping was created.
