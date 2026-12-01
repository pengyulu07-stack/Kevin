/* One video-selection flow for music shares and author edits. */
(() => {
  const pending=new Map(),cache=new Map();
  const normal=value=>window.AilleursMusicSearch?.normal(value)||String(value||'').normalize('NFKC').toLowerCase().trim();
  const messages={
    unconfigured:'YouTube search is not configured on the server. Add a video link or choose No video.',
    invalid_configuration:'The server cannot access the YouTube API. Add a video link or choose No video.',
    quota_exceeded:'Video search has reached today’s limit. You can still add a video link.',
    rate_limited:'Please wait a moment before searching again.',
    sign_in_required:'Log in again to search for video versions.',
    auth_unavailable:'Could not check your session. Please retry.',
    provider_unavailable:'YouTube did not respond. Please retry.'
  };
  async function search(title,artist,kind='song',retry=false){
    const key=[kind,normal(title),normal(artist)].join('|');
    if(retry)cache.delete(key);
    const hit=cache.get(key);if(hit&&Date.now()-hit.at<6*60*60*1000)return hit.result;
    if(hit)cache.delete(key);
    if(pending.has(key))return pending.get(key);
    const task=(async()=>{
      try{
        const response=await client.functions.invoke('song-video-search',{body:{title,artist,kind}});
        const data=response.data;
        if(response.error||!data?.available){let reason=data?.reason;if(!reason&&response.error?.context){try{reason=(await response.error.context.json()).reason;}catch{}}return {available:false,reason:reason||'provider_unavailable',request_id:data?.request_id||'',items:[]};}
        const items=(data.items||[]).filter(item=>/^[\w-]{11}$/.test(item.id)).slice(0,3);
        const result={available:true,items,reason:data.reason||null,request_id:data.request_id||''};if(cache.size>=100)cache.delete(cache.keys().next().value);cache.set(key,{at:Date.now(),result});return result;
      }catch{return {available:false,reason:'provider_unavailable',items:[]};}
      finally{pending.delete(key);}
    })();pending.set(key,task);return task;
  }
  function mount(form,{videoField='video_url',host=form,auto=true}={}){
    if(!form||host.querySelector('.publish-video-results'))return;
    const title=form.elements.title,artist=form.elements.artist,video=form.elements[videoField];
    if(!title||!artist||!video)return;
    const section=el('section','publish-video-results');section.hidden=true;
    section.setAttribute('aria-label','Choose a video');
    const head=el('div','video-picker-head'),heading=el('h3','','Video'),retry=el('button','','Find videos');
    retry.type='button';head.append(heading,retry);
    const status=el('p','video-picker-status');status.setAttribute('role','status');
    const cards=el('div','publish-video-grid'),stage=el('div','publish-video-stage');
    const none=el('button','video-picker-none','No video');none.type='button';none.setAttribute('aria-pressed','false');
    section.append(head,status,cards,stage,none);
    section.hidden=!title.value.trim();status.textContent='Choose a video, add a link, or share without one.';
    const note=form.elements.note?.closest('label');if(note&&host===form)note.after(section);else host.append(section);
    let generation=0,timer,disposed=false,selectedItem=null;
    const identity=()=>({title:form.dataset.entryTrackTitle||title.value.trim(),artist:artist.value.trim(),kind:form.dataset.entryTrackTitle?'song':form.elements.share_type?.value||form.dataset.shareType||'song'});
    const apply=(item)=>{
      selectedItem=item;video.value=item?.url||'';video.dispatchEvent(new Event('input',{bubbles:true}));
      form.dataset.videoDecision=item?'selected':'none';
      form.dataset.videoAutoSelection=item?.url||'';
      if(form.elements.confirm_video)form.elements.confirm_video.checked=Boolean(item);
      form.querySelectorAll('.youtube-publish-preview,.publish-source-preview[data-source-field="video_url"]').forEach(e=>e.hidden=true);
      none.setAttribute('aria-pressed',String(!item));
      for(const button of cards.querySelectorAll('.video-use')){const selected=button.dataset.video===item?.url;button.textContent=selected?'Selected':'Use this video';button.setAttribute('aria-pressed',String(selected));}
      stage.replaceChildren();
      if(item){window.AilleursVideoPlayer?.mount(stage,[{...item,name:item.title}],{autoplay:false});status.textContent='Selected: '+item.title;}
      else status.textContent='This share will have no video.';
    };
    const render=rows=>{
      const merged=new Map(rows.map(item=>[item.url,item]));
      if(selectedItem&&video.value===selectedItem.url&&!merged.has(selectedItem.url))merged.set(selectedItem.url,selectedItem);
      rows=[...merged.values()];cards.replaceChildren();
      if(!selectedItem)stage.replaceChildren();
      for(const item of rows){
        const card=el('article','publish-video-card'),watch=el('button','publish-video-watch');watch.type='button';watch.setAttribute('aria-label','Preview video: '+item.title);
        const image=el('img');image.src=item.thumbnail||'https://i.ytimg.com/vi/'+item.id+'/mqdefault.jpg';image.alt='';image.loading='lazy';
        watch.append(image,el('span','','▶'));watc…2332 tokens truncated…art() {
      const token = ++state.token;
      clearTimeout(state.timer); try { state.player?.destroy(); } catch {} state.player = null;
      claim(host);
      stage.replaceChildren(); const frame = document.createElement('iframe');
      const url = new URL('https://www.youtube-nocookie.com/embed/' + selected.id);
      url.search = new URLSearchParams({enablejsapi:'1',origin:location.origin,playsinline:'1',rel:'0',autoplay:'1'});
      if(options.muted)url.searchParams.set('mute','1');
      frame.src = url.href; frame.title = (selected.name || selected.title || options.title || '') + ' — YouTube';
      frame.referrerPolicy = 'strict-origin-when-cross-origin'; frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; frame.allowFullscreen = true;
      host.dataset.videoState='connecting';host.dataset.videoId=selected.id;delete host.dataset.videoError;
      stage.append(frame); message(tr('正在连接 YouTube…', 'Connecting to YouTube…'));
      state.timer = setTimeout(() => { if(token === state.token)message(tr('连接较慢。可继续点击播放器，或重试。', 'The connection is taking longer. Try the player or retry.'),true); },15000);
      try {
        const YT = await loadAPI(); if(token !== state.token || !host.isConnected) return;
        state.player = new YT.Player(frame,{events:{
          onReady: () => { if(token !== state.token)return; clearTimeout(state.timer);host.dataset.videoState='ready';message(''); },
          onStateChange: event => { if(token !== state.token)return; host.dataset.videoState=String(event.data);host.dispatchEvent(new CustomEvent('ailleurs:video-state',{detail:{id:selected.id,state:event.data}}));if(event.data === 1){clearTimeout(state.timer);message('');claim(host);} },
          onError: event => { if(token !== state.token)return;clearTimeout(state.timer);host.dataset.videoState='error';host.dataset.videoError=String(event.data);host.dispatchEvent(new CustomEvent('ailleurs:video-error',{detail:{id:selected.id,code:event.data}}));message(errorText(event.data),true); },
          onAutoplayBlocked: () => { if(token !== state.token)return;clearTimeout(state.timer);message(tr('点击播放器中的播放按钮即可继续。','Press play in the player to continue.')); }
        }});
      } catch { if(token === state.token) {clearTimeout(state.timer);message(tr('播放状态暂时无法读取；仍可尝试上方播放器。','Playback status is unavailable; you can still try the player above.'),true);} }
    }
    function choose(video, play = false) {
      selected = video;host.dataset.videoId=video.id;host.dataset.videoState='poster';delete host.dataset.videoError; ++state.token; clearTimeout(state.timer); try { state.player?.destroy(); } catch {} state.player = null;
      heading.textContent = video.name || video.title || options.title || 'Video';
      credit.textContent = [video.kind,video.channel || video.artist].filter(Boolean).join(' · ');
      source.href = 'https://www.youtube.com/watch?v=' + video.id;
      [...choices.children].forEach((button,index) => button.setAttribute('aria-pressed',String(valid[index] === video)));
      message(''); stage.replaceChildren();
      if(play) { void start(); return; }
      const poster = document.createElement('button'); poster.type = 'button'; poster.className = 'music-video-poster'; poster.setAttribute('aria-label',tr('播放完整视频：','Play full video: ') + heading.textContent);
      const image = document.createElement('img'); image.src = 'https://i.ytimg.com/vi/'+video.id+'/hqdefault.jpg'; image.alt = ''; image.loading = 'lazy';
      const icon = document.createElement('span'); icon.textContent = '▶'; poster.append(image,icon); poster.addEventListener('click',() => void start()); stage.append(poster);
    }
    for(const video of valid) {
      const button = document.createElement('button');button.type = 'button';
      const image = document.createElement('img'); image.src = 'https://i.ytimg.com/vi/'+video.id+'/mqdefault.jpg'; image.alt = '';image.loading = 'lazy';
      const label = document.createElement('span');label.textContent = video.name || video.title;
      button.append(image,label);button.addEventListener('click',() => choose(video,true)); choices.append(button);
    }
    choices.hidden = valid.length < 2; retry.addEventListener('click',() => void start());
    state.observer = new MutationObserver(() => { if(!host.isConnected || host.closest('dialog:not([open])'))destroy(host); });
    state.observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
    choose(selected,Boolean(options.autoplay));
    return {play:start,destroy:() => destroy(host)};
  }
  function destroy(host) { const state = instances.get(host); if(!state)return; ++state.token;clearTimeout(state.timer);state.observer?.disconnect();try {state.player?.destroy();}catch{}instances.delete(host); }
  window.AilleursVideoPlayer = { mount, destroy, claim, errorText };
})();
