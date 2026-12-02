import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
const dataset=JSON.parse(await fs.readFile(new URL('../public/music-taxonomy.json',import.meta.url),'utf8'));
class El {constructor(tag='div'){Object.assign(this,{tagName:tag,children:[],dataset:{},value:'',hidden:false,_text:''});}append(...nodes){this.children.push(...nodes);}replaceChildren(...nodes){this.children=nodes;}set textContent(v){this._text=String(v);}get textContent(){return this._text+this.children.map(c=>c.textContent||'').join('');}addEventListener(type,fn){this[type]=fn;}}
const ids='navigation-status navigation-query navigation-list navigation-more taxonomy-status taxonomy-query taxonomy-results taxonomy-form'.split(' ');
async function surface(failed=false){
 const map=new Map(ids.map(id=>[id,new El()])),events={},window={addEventListener:(name,fn)=>events[name]=fn},document={currentScript:{src:'https://example.test/src/music-taxonomy.js'},body:{dataset:{}},createElement:tag=>new El(tag),getElementById:id=>map.get(id)};
 const navigation={nodes:Array.from({length:31},(_,i)=>({id:'n'+i,label:'Route '+i,type:'screen',task:'Read work',entry_points:['Lobby'],proposal:'retain',evidence:[{file:'index.html',line:10}]}))};
 const context=vm.createContext({window,document,URL,AbortSignal,Map,Set,Math,Number,String,Array,JSON,Error,fetch:async url=>({ok:!failed||!String(url).includes('music-taxonomy'),json:async()=>String(url).includes('music-taxonomy')?dataset:navigation})});
 vm.runInContext(await fs.readFile(new URL('../src/music-taxonomy.js',import.meta.url),'utf8'),context);
 await window.AilleursMusicTaxonomy.ready;
 vm.runInContext(await fs.readFile(new URL('../src/atelier-research.js',import.meta.url),'utf8'),context);
 const flush=async()=>{for(let i=0;i<12;i++)await Promise.resolve();};
 return {map,window,events,flush};
}
const good=await surface();good.map.get('taxonomy-query').value='pop';good.map.get('taxonomy-form').onsubmit({preventDefault(){}});await good.flush();assert.ok(good.map.get('taxonomy-results').children.length<=12);assert.ok(good.map.get('taxonomy-results').children.length>0);assert.equal(good.map.get('taxonomy-status').dataset.count,'2228');
good.map.get('taxonomy-query').value='';good.map.get('taxonomy-form').onsubmit({preventDefault(){}});assert.equal(good.map.get('taxonomy-results').children.length,0,'empty input must not become a giant taxonomy menu');
good.events['ailleurs:study-area']({detail:{area:'navigation'}});await good.flush();assert.equal(good.map.get('navigation-list').children.length,25);good.map.get('navigation-more').onclick();await good.flush();assert.equal(good.map.get('navigation-list').children.length,31);assert.equal(good.map.get('navigation-more').hidden,true);assert.match(good.map.get('navigation-status').textContent,/静态估计/);
const bad=await surface(true);bad.events['ailleurs:study-area']({detail:{area:'taxonomy'}});await bad.flush();assert.match(bad.map.get('taxonomy-status').textContent,/不可用/);assert.doesNotMatch(bad.map.get('taxonomy-status').textContent,/已接入/,'a swallowed provider failure must never be presented as ready');
console.log('PASS: real taxonomy data through mocked study DOM; bounded search, empty input, visible source failure and complete paged audit access. Not browser interaction acceptance.');
