import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';

// Exercises asynchronous queue orchestration, not YouTube media or transport.
class Element extends EventTarget {
  constructor(tag=''){super();Object.assign(this,{tagName:tag.toUpperCase(),children:[],dataset:{},attributes:{},className:'',textContent:'',hidden:false,isConnected:true,checked:false});this.classList={add:(name)=>{this.className+=' '+name;}};}
  append(...nodes){this.children.push(...nodes);for(const n of nodes)n.parent=this;}
  play(){this.paused=false;return Promise.resolve();}
  pause(){this.paused=true;}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);this.isConnected=false;}
  replaceChildren(...nodes){this.children=nodes;}
  setAttribute(key,value){this.attributes[key]=value;}
  closest(){return null;}
}
class CustomEventFake extends Event {constructor(type,{detail}={}){super(type);this.detail=detail;}}
const document={createElement:tag=>new Element(tag),createTextNode:value=>({textContent:value}),body:new Element('body')};
let searches=[],players=[],mode='normal',release;
const window={AilleursVideoSearch:{async search(title,artist,kind,refresh){searches.push({title,artist,kind,refresh});if(mode==='deferred')return new Promise(resolve=>release=resolve);if(mode==='failure')return {available:false,reason:'quota_exceeded',items:[]};if(mode==='alternates')return {available:true,items:[{id:'lllllllllll',title:title+' Live'}]};return {available:true,request_id:'test-only',items:[{id:title==='Second'?'bbbbbbbbbbb':'aaaaaaaaaaa',title:title+' studio',channel:artist},{id:'ccccccccccc',title:title+' alternate',channel:artist}]};}},AilleursVideoPlayer:{mount(host,items,options){const item={host,items,options,destroyed:false,paused:false};players.push(item);return {destroy(){item.destroyed=true;},pause(){item.paused=true;},resume(){item.paused=false;}};},destroy(){},errorText:code=>'Native player error '+code}};
vm.runInNewContext(await fs.readFile(new URL('../src/music-playback.js',import.meta.url),'utf8'),{window,document,URL,CustomEvent:CustomEventFake,MutationObserver:class{observe(){}disconnect(){}},WeakMap,Number,String,Boolean,Promise});
const api=window.AilleursMusicPlayback;
const event=(host,type,detail)=>host.dispatchEvent(new CustomEventFake(type,{detail}));
const flush=async()=>{await Promise.resolve();await Promise.resolve();await Promise.resolve();};
const work={title:'Release',artist:'Artist',share_type:'album',video_url:'https://www.youtube.com/watch?v=ddddddddddd',tracks:[{id:'one',title:'First',trackNumber:1},{id:'two',title:'Second',trackNumber:2}]};
assert.equal(api.tracksFor(work)[0].video_url,'','whole-album video must not become each track video');
const saved=await api.resolve({title:'Saved choice',artist:'Artist',video_url:'https://www.youtube.com/watch?v=ddddddddddd'});
assert.equal(saved.origin,'saved');assert.equal(saved.items[0].id,'ddddddddddd');assert.equal(searches.length,0,'saved choice must not query or silently change');
await api.resolve({title:'Saved choice',artist:'Artist',video_url:'https://www.youtube.com/watch?v=ddddddddddd'},{refresh:true});assert.equal(searches.length,1,'explicit alternative search can bypass a failed saved choice without rewriting it');searches=[];
assert.equal(api.videoId('https://evil.invalid/watch?v=aaaaaaaaaaa'),'');
for(const label of ['Live','現場','en vivo','ao vivo','ライブ','라이브','Cover','Remix','Remastered','國語版','Cantonese'])assert.equal(api.versionFit({title:'Recording'},{title:'Recording '+label}).canAutoSelect,false,label+' is an unrequested observable version');
assert.equal(api.versionFit({title:'Recording (Live)'},{title:'Recording studio'}).canAutoSelect,false);
assert.equal(api.versionFit({title:'Recording (Live)'},{title:'Recording 現場'}).canAutoSelect,true);
assert.equal(api.versionFit({title:'Recording (國語版)'},{title:'Recording Mandarin'}).canAutoSelect,true);
assert.equal(api.versionFit({title:'Mysterons'},{title:'Mysterons - Portishead Roseland NYC (proper audio)'}).canAutoSelect,false,'observed production failure: venue-labelled performance must not silently replace the album recording');
assert.equal(api.versionFit({title:'Mysterons'},{title:'Mysterons'}).canAutoSelect,true);
assert.equal(api.versionFit({title:'Close To You',artist:'Lady Gaga',album:'Harlequin'},{title:'Lady Gaga, Joaquin Phoenix - (They Long To Be) Close To You (Music From The Motion Picture)'}).canAutoSelect,false,'real general-search failure: official-channel film duet is not the requested solo album recording');
assert.equal(api.versionFit({title:'Close To You',artist:'Lady Gaga',album:'Harlequin'},{title:'Lady Gaga - Close To You (Lyrics)'}).canAutoSelect,true,'labels alone do not reject an unlabelled candidate or prove its recording identity');
assert.equal(api.versionFit({title:'Track',artist:'Artist',album:'Original Motion Picture Soundtrack'},{title:'Artist - Track (Original Motion Picture Soundtrack)'}).canAutoSelect,true,'a requested soundtrack context remains eligible');
assert.equal(api.versionFit({title:'Track',artist:'Artist',album:'Live Through This'},{title:'Artist - Track'}).canAutoSelect,true,'a word in an album name must not invent a live recording flag');

const host=new Element('section'),queue=api.mount(host,work,{continuous:true});
assert.equal(searches.length,0,'reading an album must not prefetch every track');
await queue.play(0);assert.equal(searches.length,1);assert.equal(searches[0].kind,'song');
let stage=players.at(-1).host;
event(stage,'ailleurs:video-state',{id:'aaaaaaaaaaa',state:0});await flush();assert.equal(queue.getState().index,0,'unstarted/stray END must not skip a track');
event(stage,'ailleurs:video-state',{id:'aaaaaaaaaaa',state:1});event(stage,'ailleurs:video-state',{id:'aaaaaaaaaaa',state:0});event(stage,'ailleurs:video-state',{id:'aaaaaaaaaaa',state:0});await flush();
assert.equal(queue.getState().index,1);assert.equal(searches.length,2,'one genuine END advances once and searches next track only');assert.equal(players.at(-1).items[0].id,'bbbbbbbbbbb');
stage=players.at(-1).host;event(stage,'ailleurs:video-error',{id:'bbbbbbbbbbb',code:150});await flush();assert.equal(queue.getState().state,'error');assert.equal(searches.length,2,'native failure must not trigger an automatic quota-consuming retry or skip');
event(stage,'ailleurs:video-autoplay-blocked',{id:'bbbbbbbbbbb'});assert.equal(queue.getState().state,'blocked');assert.equal(searches.length,2);
const list=host.children.find(n=>n.className==='music-playback-candidates');list.children[1].dispatchEvent(new Event('click'));assert.equal(queue.getState().videoId,'ccccccccccc','another candidate requires explicit choice');
api.pauseAll();assert.equal(queue.getState().state,'paused');assert.equal(players.at(-1).paused,true);assert.equal(queue.getState().videoId,'ccccccccccc','cross-frame pause preserves explicit alternative');
const callsBeforeResume=searches.length;host.children.find(n=>n.className==='music-playback-controls').children[0].dispatchEvent(new Event('click'));assert.equal(players.at(-1).paused,false);assert.equal(searches.length,callsBeforeResume,'resume does not search again');
mode='deferred';const pending=queue.play(0);queue.stop();const count=players.length;release({available:true,items:[{id:'eeeeeeeeeee',title:'stale'}]});await pending;assert.equal(players.length,count,'Stop invalidates pending search');assert.equal(queue.getState().state,'stopped');
const pausedPending=queue.play(0);api.pauseAll();release({available:true,items:[{id:'fffffffffff',title:'late after cross-frame pause'}]});await pausedPending;assert.equal(players.length,count,'global pause invalidates in-flight automatic playback');
mode='failure';await queue.play(0);assert.equal(queue.getState().state,'unavailable');assert.equal(host.dataset.searchReason,'quota_exceeded');
queue.destroy();const before=searches.length;await queue.play(1);assert.equal(searches.length,before,'destroyed controller cannot restart');
mode='alternates';const alternateHost=new Element('section'),alternate=api.mount(alternateHost,{title:'Recording',artist:'Artist'});const playerCount=players.length;await alternate.play();assert.equal(alternate.getState().state,'needs_choice');assert.equal(players.length,playerCount,'unrequested live-only search must not silently become studio playback');alternateHost.children.find(n=>n.className==='music-playback-candidates').children[0].dispatchEvent(new Event('click'));assert.equal(players.length,playerCount+1,'explicit alternative remains playable');alternate.destroy();
mode='normal';const previewHost=new Element('section'),previewQueue=api.mount(previewHost,{title:'Preview work',artist:'Artist',previewUrl:'https://audio-ssl.itunes.apple.com/test-only.m4a'});const beforePreview=searches.length;const previewList=previewHost.children.find(n=>n.className==='music-playback-tracks');previewList.children[0].children[1].dispatchEvent(new Event('click'));await flush();assert.equal(searches.length,beforePreview,'Apple preview never invokes YouTube search');assert.equal(previewQueue.getState().state,'preview');const previewStage=previewHost.children.find(n=>n.className==='music-playback-stage'),audio=previewStage.children.at(-1);assert.equal(audio.tagName,'AUDIO');assert.equal(audio.paused,false);audio.dispatchEvent(new Event('error'));assert.equal(previewQueue.getState().state,'error');assert.equal(searches.length,beforePreview,'preview failure never silently switches to YouTube');previewQueue.stop();assert.equal(audio.isConnected,false);previewQueue.destroy();
mode='normal';const recoveryHost=new Element('section'),recovery=api.mount(recoveryHost,{title:'Saved',artist:'Artist',video_url:'https://www.youtube.com/watch?v=ddddddddddd'});const beforeRecovery=players.length;await recovery.play(0,true);assert.equal(recovery.getState().state,'needs_choice');assert.equal(players.length,beforeRecovery,'explicit recovery search never autoplays a replacement, even without version labels');recoveryHost.children.find(n=>n.className==='music-playback-candidates').children[0].dispatchEvent(new Event('click'));assert.equal(players.length,beforeRecovery+1,'explicit recovery choice remains playable');recovery.destroy();
const delegated=[];window.DaytoneListen={fullVideo:(work,options)=>delegated.push({work,options})};const local=api.mount(new Element('section'),work);const beforeDelegate=searches.length;await local.play(1);assert.equal(delegated.at(-1).options.startIndex,1);assert.equal(searches.length,beforeDelegate,'detail delegates media ownership to the global player');local.destroy();
console.log('PASS: saved video preservation, album/track identity, lazy real-search contract, one END/one advance, explicit alternative, native error/autoplay block without retry, stale search cancellation, cross-frame pause/resume without new search, quota visibility, disposed controller. Fake transport/player; browser playback unverified.');
