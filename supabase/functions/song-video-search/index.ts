import { normal, rankVideos, plainText, providerFailure } from './helpers.js';
const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Content-Type':'application/json; charset=utf-8'};
const cache=new Map<string,{at:number,result:any}>();
const inFlight=new Map<string,Promise<any>>();
const limits=new Map<string,{at:number,count:number}>();
const reply=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers});
Deno.serve(async(request:Request)=>{
  const requestId=crypto.randomUUID(),started=Date.now();
  const respond=(data:any,status=200)=>{
    console.info(JSON.stringify({event:'video_search',request_id:requestId,reason:data.reason||'ok',status,count:data.items?.length||0,cached:Boolean(data.cached),elapsed_ms:Date.now()-started}));
    return reply({...data,request_id:requestId},status);
  };
  if(request.method==='OPTIONS')return new Response('ok',{headers});
  if(request.method!=='POST')return respond({available:false,reason:'method_not_allowed'},405);
  const authorization=request.headers.get('Authorization')||'';
  if(!authorization.startsWith('Bearer '))return respond({available:false,reason:'sign_in_required'},401);
  let uid='';
  try{
    const check=await fetch(Deno.env.get('SUPABASE_URL')+'/auth/v1/user',{headers:{Authorization:authorization,apikey:Deno.env.get('SUPABASE_ANON_KEY')||request.headers.get('apikey')||''},signal:AbortSignal.timeout(5000)});
    const account=check.ok?await check.json():null;
    if(!account?.id)return respond({available:false,reason:'sign_in_required'},401);
    uid=account.id;
  }catch{return respond({available:false,reason:'auth_unavailable'},503);}
  let title='',artist='',kind='song';
  try{const body=await request.json();title=String(body.title||'').trim().slice(0,100);artist=String(body.artist||'').trim().slice(0,100);kind=body.kind==='album'?'album':'song';}
  catch{return respond({available:false,reason:'invalid_request'},400);}
  if(!normal(title))return respond({available:false,reason:'title_required'},400);
  const key=Deno.env.get('YOUTUBE_API_KEY');
  if(!key)return respond({available:false,reason:'unconfigured',items:[]});
  const cacheKey=kind+'|'+normal(title)+'|'+normal(artist),cached=cache.get(cacheKey);
  if(cached&&Date.now()-cached.at<6*60*60*1000)return respond({...cached.result,cached:true});
  if(cached)cache.delete(cacheKey);
  const existing=inFlight.get(cacheKey);
  if(existing)return respond({...await existing,deduplicated:true});
  const quota=limits.get(uid),now=Date.now();
  if(quota&&now-quota.at<60000&&quota.count>=12)return respond({available:false,reason:'rate_limited',items:[]});
  limits.set(uid,quota&&now-quota.at<60000?{at:quota.at,count:quota.count+1}:{at:now,count:1});
  const task=(async()=>{
  try{
    const url=new URL('https://www.googleapis.com/youtube/v3/search');
    url.search=new URLSearchParams({part:'snippet',q:[title,artist,kind==='album'?'full album':'official'].filter(Boolean).join(' '),type:'video',videoEmbeddable:'true',videoSyndicated:'true',maxResults:'12',safeSearch:'moderate',key}).toString();
    const response=await fetch(url,{signal:AbortSignal.timeout(8000)});
    if(!response.ok){const failure=await response.json().catch(()=>({}));return ({available:false,reason:providerFailure(failure),items:[]});}
    const data=await response.json();
    const found=(data.items||[]).filter((item:any)=>/^[\w-]{11}$/.test(item.id?.videoId||'')).map((item:any)=>({id:item.id.videoId,title:plainText(item.snippet?.title),channel:plainText(item.snippet?.channelTitle),thumbnail:'https://i.ytimg.com/vi/'+item.id.videoId+'/mqdefault.jpg',url:'https://www.youtube.com/watch?v='+item.id.videoId}));
    let rows=found;
    if(found.length){
      const details=new URL('https://www.googleapis.com/youtube/v3/videos');details.search=new URLSearchParams({part:'status,contentDetails',id:found.map((item:any)=>item.id).join(','),key}).toString();
      const status=await fetch(details,{signal:AbortSignal.timeout(6000)});
      if(!status.ok)return ({available:false,reason:providerFailure(await status.json().catch(()=>({}))),items:[]});
      const body=await status.json(),allowed=new Map((body.items||[]).filter((item:any)=>item.status?.embeddable&&item.status?.privacyStatus==='public').map((item:any)=>[item.id,item.contentDetails?.duration||'']));
      rows=found.filter((item:any)=>allowed.has(item.id)).map((item:any)=>({...item,duration:allowed.get(item.id)}));
    }
    const items=rankVideos(rows,title,artist,kind);
    if(cache.size>300)cache.delete(cache.keys().next().value!);
    
    return ({available:true,items,reason:items.length?null:found.length&&!rows.length?'no_embeddable_videos':'no_matching_videos'});
  }catch{return ({available:false,reason:'provider_unavailable',items:[]});}
  })();
  inFlight.set(cacheKey,task);
  try{
    const result=await task;
    if(result.available)cache.set(cacheKey,{at:Date.now(),result});
    return respond(result);
  }finally{inFlight.delete(cacheKey);}

});