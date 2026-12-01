import fs from 'node:fs/promises';import vm from 'node:vm';import assert from 'node:assert/strict';
const window={};vm.runInNewContext(await fs.readFile(new URL('../src/visual-engine.js',import.meta.url),'utf8'),{window,structuredClone});const e=window.AilleursVisualEngine;
const registry=JSON.parse(await fs.readFile(new URL('../VISUAL_THEME_REGISTRY.json',import.meta.url))),works=JSON.parse(await fs.readFile(new URL('../public/atelier-works.json',import.meta.url))).works;
assert.equal(e.contrast('#000000','#ffffff'),21);assert.equal(registry.qualified_count,0,'Human review must not be inferred from contrast checks');
assert.equal(new Set(registry.families.map(x=>JSON.stringify([x.typography,x.shape,x.density,x.composition]))).size,5);
for(const theme of registry.families){assert(e.validate(theme).valid,theme.id);const fail=structuredClone(theme);fail.colors.muted=fail.colors.background;assert(!e.validate(fail).valid);}
for(const work of works){const picks=e.recommend(work,registry);assert.equal(picks.length,5);assert.equal(new Set(picks.map(x=>x.theme.id)).size,5);assert(picks.every(x=>x.matched.every(f=>f.source&&f.confidence>=.35)));}
const missing=e.recommend({features:[{key:'intimate',value:true,confidence:1}]},registry);assert(missing.every(x=>x.score===0),'Unsourced feature must never influence score');
const original=registry.families[0],snapshot=e.snapshot(works[0],original,{hideImage:true});const saved=snapshot.theme.colors.accent;original.colors.accent='#000000';assert.equal(snapshot.theme.colors.accent,saved,'Published/draft snapshots cannot follow mutable registry');assert(snapshot.publication==='local_draft_only');
for(const color of ['#ffffff','#f4f1e9','#000000','#ff0000','#00ffff']){const cover=e.fromCover(registry.families[1],color);assert(e.validate(cover).valid);}
console.log('PASS: named WCAG ratio; five meaningfully different parameter families; hard failure on unreadable text; unsourced features excluded; diverse recommendations for eight works; immutable versioned snapshots; readable cover transformation. No human aesthetic or browser acceptance implied.');
