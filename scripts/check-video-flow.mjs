import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';

// A DOM boundary fake lets a real delayed provider result race a user's click.
// It does not test layout, browser media, Supabase transport or persistence.
class Element {
  constructor(tag='',className='',text=''){Object.assign(this,{tag,className,textContent:text,children:[],dataset:{},listeners:{},attributes:{},value:'',hidden:false});}
  append(...items){this.children.push(...items);}
  replaceChildren(...items){this.children=items;}
  after(item){this.afterElement=item;}
  closest(){return null;}
  setAttribute(key,value){this.attributes[key]=value;}
  addEventListener(key,fn){(this.listeners[key]??=[]).push(fn);}
  dispatchEvent(event){for(const fn of this.listeners[event.type]||[])fn(event);}
  querySelectorAll(selector){const name=selector.startsWith('.')?selector.slice(1):'';return this.children.flatMap(item=>item instanceof Element?[...(item.className.split(' ').includes(name)?[item]:[]),...item.querySelectorAll(selector)]:[]);}
  querySelector(selector){return this.querySelectorAll(selector)[0]||null;}
}
const form=new Element('form'), noteLabel=new Element('label');
form.elements={title:new Element('input'),artist:new Element('input'),video_url:new Element('input'),share_type:{value:'song'},confirm_video:{checked:false},note:{closest:()=>noteLabel}};
form.elements.title.value='HandClap';form.elements.artist.value='Fitz and The Tantrums';
const known={id:'aaaaaaaaaaa',title:'HandClap',url:'https://www.youtube.com/watch?v=aaaaaaaaaaa',channel:'Artist'};
let resolve, mounts=0;
const context={window:{AilleursMusicVideos:{find:()=>[known]},AilleursVideoPlayer:{mount(host){mounts++;host.append(new Element('iframe'));}}},client:{functions:{invoke:()=>new Promise(done=>resolve=done)}},el:(...args)=>new Element(...args),Event,Map,Set,clearTimeout,setTimeout};
vm.runInNewContext(await fs.readFile(new URL('../src/music-video-search.js',import.meta.url),'utf8'),context);
const controller=context.window.AilleursVideoSearch.mount(form);
const task=controller.search();
controller.section.querySelector('.video-use').dispatchEvent(new Event('click'));
assert.equal(form.elements.video_url.value,known.url);assert.equal(mounts,1);
resolve({data:{available:true,items:[{id:'bbbbbbbbbbb',url:'https://www.youtube.com/watch?v=bbbbbbbbbbb',title:'HandClap official'}],request_id:'safe-test-id'}});
await task;
assert.equal(form.elements.video_url.value,known.url,'late response must preserve chosen URL');
assert.equal(mounts,1,'late response must not recreate the selected player');
assert.equal(controller.section.querySelectorAll('.video-use').find(button=>button.dataset.video===known.url).attributes['aria-pressed'],'true');
assert.equal(form.dataset.videoSearchRequest,'safe-test-id');
form.elements.title.dispatchEvent(new Event('input'));
assert.equal(form.elements.video_url.value,'');assert.equal(controller.section.querySelector('.publish-video-stage').children.length,0);
const failure=controller.search(true);resolve({data:{available:false,reason:'unconfigured',request_id:'missing-key'}});await failure;
assert.match(controller.section.querySelector('.video-picker-status').textContent,/not configured on the server/);
assert.equal(form.dataset.videoSearchReason,'unconfigured');
controller.section.querySelector('.video-picker-none').dispatchEvent(new Event('click'));
assert.equal(context.window.AilleursVideoSearch.validate(form),'');
console.log('PASS: delayed results preserve selected URL, selected button and player; identity changes clear stale state; missing server config remains explicit despite preset candidates; explicit No video validates. DOM fake, no real provider.');
