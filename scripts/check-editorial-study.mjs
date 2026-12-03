import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
const library=await read('public/editorial-layout-library.json'),refs=new Map(library.references.map(r=>[r.id,r]));
assert.equal(refs.size,library.references.length,'duplicate reference identity');
assert.equal(new Set(library.methods.map(m=>m.id)).size,library.methods.length);
for(const method of library.methods){
 assert.ok(method.slots.includes('sources')&&method.slots.includes('identity')&&method.slots.includes('media'),'same essential information must remain available');
 assert.ok(method.rules.mobile&&method.rules.image&&method.fit.length&&method.avoid.length);
 for(const id of method.references){assert.ok(refs.has(id),'method must resolve actual evidence');assert.ok(refs.get(id).depth.includes('visually observed')||refs.get(id).depth.includes('visually inspected'),'layout cannot claim a visually-uninspected reference');}
}
for(const r of library.references){assert.ok(r.url.startsWith('https://')&&r.rights&&r.depth&&r.limit);for(const e of r.evidence)await fs.access(new URL(e.split('#')[0],root));}
const window={};vm.runInNewContext(await fs.readFile(new URL('src/editorial-layout.js',root),'utf8'),{window});
assert.equal(window.AilleursEditorialLayout.normalize('unknown'),'work');
const ranked=work=>window.AilleursEditorialLayout.recommend(work,library);
assert.equal(ranked({features:[{key:'geometric',value:true,confidence:1,assertion:'fact'}]})[0].score,0,'unsourced work features must not choose editorial direction');
assert.ok(ranked({features:[],genres:['ambient']}).every(r=>r.score===0),'music genre must not infer visual taste');
assert.equal(ranked({features:[],image:null}).find(r=>r.method.id==='photo-essay').eligible,false,'no invented image to satisfy photo layout');
assert.equal(ranked({image:{url:'https://example.test/work.jpg'},features:[{key:'geometric',source:'https://example.test/source',assertion:'fact',confidence:1,value:true}]})[0].method.id,'type-rhythm');
assert.equal(window.AilleursEditorialLayout.recommend({features:[]},library,{preferredMethod:'parallel-notes'})[0].method.id,'parallel-notes','explicit visual choice independent of music preference');
assert.notEqual(library.methods.find(m=>m.id==='photo-essay').composition,library.methods.find(m=>m.id==='parallel-notes').composition,'not only palette variation');
const work=await fs.readFile(new URL('src/work-view.js',root),'utf8');assert.ok(work.includes('AilleursEditorialLayout.normalize(s.options.layout)'),'snapshot layout must restore through the same contract');
if(process.argv.includes('--acceptance'))throw Error('Not accepted: two publications reached ten reviewed layout cases; human transfer/aesthetic comparisons and the full 50-publication scope remain open.');
console.log('PASS: source-to-method trace, actual evidence files, essential slots, distinct composition rules, responsive/exclusion contracts and versioned snapshot route. No browser or human-aesthetic acceptance implied.');
