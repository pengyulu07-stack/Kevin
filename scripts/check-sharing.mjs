import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { stripTypeScriptTypes } from 'node:module';
import {normal,rankVideos,plainText,providerFailure} from '../supabase/functions/song-video-search/helpers.js';
const root=new URL('../',import.meta.url);
let handler,searchCalls=0;
const env={SUPABASE_URL:'https://test.invalid',SUPABASE_ANON_KEY:'test-publishable',YOUTUBE_API_KEY:'test-placeholder'};
const mock=async input=>{
  const url=String(input);
  if(url.includes('/auth/v1/user'))return Response.json({id:'test-user'});
  if(url.includes('/youtube/v3/search')){searchCalls++;await new Promise(resolve=>setTimeout(resolve,5));return Response.json({items:[
    {id:{videoId:'aaaaaaaaaaa'},snippet:{title:'Fitz and The Tantrums - HandClap [Official Video]',channelTitle:'Fitz and The Tantrums'}},
    {id:{videoId:'bbbbbbbbbbb'},snippet:{title:'HandClap karaoke',channelTitle:'Someone'}},
    {id:{videoId:'ccccccccccc'},snippet:{title:'Fitz and The Tantrums - HandClap',channelTitle:'Fitz and The Tantrums'}}
  ]});}
  if(url.includes('/youtube/v3/videos'))return Response.json({items:[
    {id:'aaaaaaaaaaa',status:{embeddable:true,privacyStatus:'public'},contentDetails:{duration:'PT3M12S'}},
    {id:'bbbbbbbbbbb',status:{embeddable:true,privacyStatus:'public'}},
    {id:'ccccccccccc',status:{embeddable:false,privacyStatus:'public'}}
  ]});
  throw Error('Unexpected network route');
};
const context={Deno:{env:{get:key=>env[key]},serve:fn=>handler=fn},normal,rankVideos,plainText,providerFailure,crypto,console:{info(){}},fetch:mock,Response,URL,URLSearchParams,AbortSignal,Map,Date};
vm.runInNewContext(stripTypeScriptTypes(await fs.readFile(new URL('supabase/functions/song-video-search/index.ts',root),'utf8')).replace(/^import .*\n/,''),context);
assert.equal((await handler(new Request('https://test.invalid',{method:'POST'}))).status,401);
const request=()=>new Request('https://test.invalid',{method:'POST',headers:{Authorization:'Bearer test-user','Content-Type':'application/json'},body:JSON.stringify({title:'HandClap',artist:'Fitz and The Tantrums'})});
const parallel=await Promise.all([handler(request()),handler(request())]);
const result=await parallel[0].json();const other=await parallel[1].json();
assert.equal(searchCalls,1,'parallel identical searches should make one provider request');assert.notEqual(result.request_id,other.request_id);
assert.equal(other.deduplicated,true);
assert.equal(result.available,true);assert.equal(result.items.length,1);assert.equal(result.items[0].id,'aaaaaaaaaaa');assert.equal(result.items[0].duration,'PT3M12S');
delete env.YOUTUBE_API_KEY;
assert.equal((await (await handler(request())).json()).reason,'unconfigured');
assert.equal(providerFailure({error:{details:[{reason:'API_KEY_INVALID'}]}}),'invalid_configuration');
assert.equal(providerFailure({error:{errors:[{reason:'quotaExceeded'}]}}),'quota_exceeded');
assert.equal(providerFailure({error:{errors:[{reason:'accessNotConfigured'}]}}),'invalid_configuration');
assert.equal(normal('Héroes'),normal('Heroes'));
assert.equal(plainText('A &amp; B &#39;Music&#39;'),"A & B 'Music'");
const sharingContext={window:{addEventListener(){}},document:{addEventListener(){}},URL};
vm.runInNewContext(await fs.readFile(new URL('src/music-sharing.js',root),'utf8'),sharingContext);
const sharing=sharingContext.window.AilleursMusicSharing;
const cleaned=sharing.sanitize({title:'Album',artist:'Artist',artworkUrl:'javascript:alert(1)',tracks:[{id:1,title:'Wrong host',source_url:'https://evil.invalid/x'},{id:2,title:'Good',source_url:'https://music.apple.com/us/album/test/123?i=456',previewUrl:'https://audio-ssl.itunes.apple.com/a.m4a'}]});
assert.equal(cleaned.artworkUrl,'');assert.equal(cleaned.tracks.length,1);
assert.equal(Object.keys(sharing.dataFor({dataset:{catalogData:JSON.stringify({title:'Old',artist:'Artist'})},elements:{title:{value:'New'},artist:{value:'Artist'}}})).length,0);
console.log('PASS: video authentication, version/artist filtering, embeddability, duration, missing configuration, entity decoding, album metadata safety and stale identity. Network fully mocked.');
