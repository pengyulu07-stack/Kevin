import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import crypto from 'node:crypto';

const root=new URL('../',import.meta.url),read=path=>fs.readFile(new URL(path,root),'utf8');
const data=JSON.parse(await read('public/music-taxonomy.json'));
const raw=JSON.parse(await read('research/taxonomy/musicbrainz-core-genres.json'));
const rows=new Map(raw.genres.map(row=>['musicbrainz:'+row.id,row]));
assert.equal(data.concepts.length,raw.reported_count);
assert.equal(data.concepts.length,2228);
assert.equal(new Set(data.concepts.map(row=>row.id)).size,2228);
for(const row of data.concepts){assert.equal(row.label,rows.get(row.id)?.name);assert.equal(row.disambiguation||'',rows.get(row.id)?.disambiguation||'');}
const requestLog=(await read('research/taxonomy/requests.jsonl')).trim().split('\n').map(line=>JSON.parse(line));
const received=requestLog.filter(row=>row.status==='received'&&row.path);
assert.equal(received.filter(row=>row.url.includes('/genre/all?')).length,23);
for(const row of received){const bytes=await fs.readFile(new URL(row.path,root));assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),row.sha256,row.path);}
for(const row of data.concepts.filter(row=>row.lexical_provenance)){
  const source=JSON.parse(await read(row.lexical_provenance.artifact)).entities[row.lexical_provenance.provider_id];
  assert.equal(source.lastrevid,row.lexical_provenance.revision);
  for(const [locale,label] of Object.entries(row.labels))assert.equal(label,source.labels[locale].value);
  for(const alias of row.aliases){assert(source.aliases[alias.locale].some(value=>value.value===alias.value));assert.equal(alias.source_id,'wikidata-core');}
}
const module=await read('src/music-taxonomy.js'),window={};
vm.runInNewContext(module,{window,URL,AbortSignal,fetch:async()=>({ok:true,json:async()=>data})});
await window.AilleursMusicTaxonomy.ready;
const api=window.AilleursMusicTaxonomy;
assert.equal(api.state.status,'ready');assert.equal(api.stats().concepts,2228);assert.equal(api.stats().relations,7);
assert.equal(api.search('').length,0);assert.equal(api.search('   ').length,0);assert.equal(api.search('jazz',{limit:999}).length,20);assert.equal(api.search('jazz').length,12);
assert.equal(api.search('not a known music category QZX').length,0);
assert.equal(api.search('jazz',{types:['scene']}).length,0,'missing scene classification must not be invented from a genre label');
const city=api.resolveLabel('city pop')[0],trip=api.resolveLabel('trip-hop')[0];
assert(city&&trip);assert.equal(api.search('都市流行音樂',{locale:'zh'})[0].id,city.id);assert.equal(api.search('神遊音樂',{locale:'zh'})[0].id,trip.id);
assert.equal(api.resolveLabel('afrobeat')[0].id===api.resolveLabel('afrobeats')[0].id,false,'similar names and geographic words do not justify merging');
assert.equal(api.get(city.id).confidence.cultural_classification,null);assert.match(api.get(city.id).provenance.url,/musicbrainz\.org\/genre\//);
const returned=api.get(city.id);returned.label='changed';assert.equal(api.get(city.id).label,'city pop','callers cannot mutate shared taxonomy');
assert.equal(api.relations(city.id,{type:'broader',direction:'outgoing'})[0].to_concept.label,'pop');
assert(api.relations(trip.id,{type:'influenced'}).length>0);
assert(api.ancestors(trip.id).every(row=>row.concept.label!=='hip hop'),'influence is not a broader relation');
assert(api.ancestors(api.resolveLabel('neo-city pop')[0].id).some(row=>row.concept.label==='pop'&&row.inferred===true));
assert.equal(api.ancestors(city.id,{maxDepth:0}).length,0);
assert.throws(()=>api.relations(city.id,{direction:'unknown'}));
// Synthetic fixtures only check graph capability; they are not real catalog additions.
const fixture={schema_version:1,sources:[{id:'fixture',entity_base:'https://example.test/',checked_at:'test'}],concept_defaults:{kind:'genre',source_id:'fixture'},concepts:[{id:'f:a',label:'A'},{id:'f:b',label:'B'},{id:'f:c',label:'C'},{id:'f:d',label:'D'},{id:'f:e',label:'Shared alias',aliases:[{value:'ambiguous'}]},{id:'f:f',label:'Other alias',aliases:[{value:'ambiguous'}]}],relations:[{from:'f:a',to:'f:b',type:'broader',provenance:{url:'https://example.test/evidence'}},{from:'f:a',to:'f:c',type:'broader',provenance:{url:'https://example.test/evidence'}},{from:'f:b',to:'f:d',type:'broader',provenance:{url:'https://example.test/evidence'}},{from:'f:d',to:'f:a',type:'broader',provenance:{url:'https://example.test/evidence'}}]};
const graph=api.createIndex(fixture);assert.equal(graph.relations('f:a',{type:'broader',direction:'outgoing'}).length,2);assert.equal(graph.ancestors('f:a').length,3,'cycle-safe bounded traversal');assert.equal(graph.resolveLabel('ambiguous').length,2,'ambiguous aliases retain both identities');
assert.throws(()=>api.createIndex({...fixture,concepts:[...fixture.concepts,fixture.concepts[0]]}));
assert.throws(()=>api.createIndex({...fixture,relations:[{from:'f:a',to:'f:z',type:'broader',provenance:{url:'https://example.test/evidence'}}]}));
assert.equal(data.constraints.auto_assign_work_genres,false);assert.equal(data.constraints.genre_to_visual_mapping,false);assert.equal(data.constraints.genre_as_personal_attribute,false);
const failed={};vm.runInNewContext(module,{window:failed,URL,AbortSignal,fetch:async()=>({ok:false,status:503})});await failed.AilleursMusicTaxonomy.ready;assert.equal(failed.AilleursMusicTaxonomy.state.status,'unavailable');assert.equal(failed.AilleursMusicTaxonomy.stats().concepts,0);
console.log('PASS: 2228 exact provider identities, 23 page hashes and Wikidata lexical provenance; bounded/blank/localized search; no false identity merge; sourced relations, polyhierarchy/cycle fixture, influence separation, defensive copies and truthful load failure. Catalog validation, not 2228 cultural studies or browser acceptance.');
