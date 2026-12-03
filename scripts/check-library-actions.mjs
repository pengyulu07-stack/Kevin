import fs from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=await fs.readFile(new URL('../src/site-navigation.js',import.meta.url),'utf8');
const start=source.indexOf('  function collectionItem(item){'),end=source.indexOf('  let collectionRequest',start);
assert.ok(start>=0&&end>start);
class El{constructor(tag,cls,value){Object.assign(this,{tag,cls,textContent:value,children:[],handlers:{},classList:{add(){}}});}append(...nodes){this.children.push(...nodes);}addEventListener(type,handler){this.handlers[type]=handler;}setAttribute(k,v){this[k]=v;}}
const opens=[],discussions=[],postDiscussions=[],window={DaytoneListen:{open:work=>opens.push(work),fullVideo:work=>opens.push({...work,playback_mode:'video'})}},node=(...args)=>new El(...args),app={openHomePostDiscussion:id=>postDiscussions.push(id)};
const collectionButton=(label,action)=>{const button=node('button','',label);button.addEventListener('click',action);return button;};
const context={window,node,app,collectionButton,discussSong:work=>discussions.push(work)};
vm.runInNewContext(source.slice(start,end)+'\nthis.make=collectionItem;',context);
const raw={id:'test-only',title:'Work',day:'2026-12-02'},row=context.make({kind:'MUSIC',title:'Work',details:'Artist',raw});
row.children[0].handlers.click();assert.equal(discussions.length,1);assert.equal(opens.length,0,'cover must open reading, not start audio/video');
row.children[2].children[0].handlers.click();assert.equal(opens.at(-1).playback_mode,'preview');assert.equal(discussions.length,1,'preview action must not also open reading');
row.children[2].children[1].handlers.click();assert.equal(opens.at(-1).playback_mode,'video','YouTube remains an explicit independent action');
const film=context.make({kind:'FILM',title:'Film',details:'Director',raw:{id:'film-only'}});film.children[0].handlers.click();assert.deepEqual(postDiscussions,['film-only']);assert.equal(film.children.length,2,'nonmusic work must not gain music controls');
console.log('PASS: actual collection renderer in mocked DOM; cover→reading, preview→preview mode, explicit YouTube action, no double reading event and no music controls on film. Real main-site click acceptance pending.');
