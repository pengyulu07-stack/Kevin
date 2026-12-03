/* Recording-aware, on-demand YouTube discovery shared by editorial and member music. */
(() => {
  const mounted = new WeakMap(),activeControllers=new Set();
  const tr=(cn,en)=>window.DaytoneLanguage?.get?.()==='zh'?cn:en;
  const text=value=>String(value||'').trim();
  function videoId(value){
    try{const u=new URL(value);if(u.protocol!=='https:')return '';const host=u.hostname.replace(/^www\./,'');
      const id=host==='youtu.be'?u.pathname.slice(1):['youtube.com','m.youtube.com','music.youtube.com','youtube-nocookie.com'].includes(host)?u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1]:'';
      return /^[\w-]{11}$/.test(id||'')?id:'';
    }catch{return '';}
  }
  function normalizeTrack(row,work={},index=0){
    return {id:text(row.id||row.trackId)||String(index+1),title:text(row.title||row.trackName),artist:text(row.artist||row.artistName||work.artist),album:text(row.album||row.collectionName||work.title),
      source_url:text(row.source_url||row.trackViewUrl),previewUrl:text(row.previewUrl),video_url:text(row.video_url),trackNumber:Number(row.trackNumber)||index+1,discNumber:Number(row.discNumber)||1};
  }
  function tracksFor(work){
    const tracks=work.tracks||work.catalog_data?.tracks||work.catalogData?.tracks;
    const rows=Array.isArray(tracks)&&tracks.length?tracks:[work];
    return rows.slice(0,200).map((row,i)=>normalizeTrack(row,work,i)).filter(row=>row.title);
  }
  const messages={
    sign_in_required:['登录后可搜索视频版本。','Sign in to find video versions.'],
    auth_unavailable:['暂时无法检查登录状态，请稍后重试。','Could not check your session. Please try again.'],
    unconfigured:['视频搜索服务尚未配置。','Video search is not configured on the server.'],
    invalid_configuration:['视频搜索服务暂时无法访问 YouTube。','The search service cannot access YouTube.'],
    quota_exceeded:['今天的视频搜索额度已用完。','Video search has reached today’s limit.'],
    rate_limited:['搜索过于频繁，请稍后重试。','Please wait a moment before searching again.'],
    no_matching_videos:['没有找到相符的视频。请检查歌手和录音版本。','No matching video was found. Check the artist and recording version.'],
    no_embeddable_videos:['相符的视频不允许在这里播放。','Matching videos cannot be embedded here.'],
    provider_unavailable:['视频搜索暂时不可用，请重试。','Video search is unavailable. Please try again.']
  };
  const errorMessage=reason=>tr(...(messages[reason]||messages.provider_unavailable));
  // These are observable title labels, not inferred acoustic properties.
  const versionCues={live:/\blive\b|现场|現場|演唱会|演唱會|\ben vivo\b|\bao vivo\b|ライブ|라이브/i,performance:/\broseland(?:\s+nyc)?\b|\bin\s+concert\b|\bmtv\s+unplugged\b|\btiny\s+desk\b|\b(?:kexp|kcrw|bbc)\s+(?:live|session)s?\b/i,cover:/\bcover\b|翻唱|カバー|커버/i,remix:/\bremix\b|混音/i,karaoke:/\bkaraoke\b|伴奏|卡拉/i,instrumental:/\binstrumental\b|纯音乐|純音樂|インスト/i,remaster:/\bremaster(?:ed)?\b|重制|重製|再版/i,mandarin:/国语|國語|普通话|普通話|\bmandarin\b/i,cantonese:/粤语|粵語|广东话|廣東話|\bcantonese\b/i};
  function versionFit(track,video){
    const requested=text(track.title),candidate=text(video.title||video.name);
    const requestedLabels=Object.keys(versionCues).filter(key=>versionCues[key].test(requested));
    const labels=Object.keys(versionCues).filter(key=>versionCues[key].test(candidate));
    const soundtrack=/soundtrack|music from (?:the )?motion picture|original motion picture|电影原声|電影原聲|原声带|原聲帶|\bost\b|サウンドトラック|사운드트랙/i;
    if(soundtrack.test(requested+' '+text(track.album)))requestedLabels.push('soundtrack');
    if(soundtrack.test(candidate))labels.push('soundtrack');
    const performer=text(track.artist),prefix=candidate.split(/\s+[-–—]\s+/)[0];
    const name=value=>value.normalize('NFKC').toLocaleLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
    // Observable extra credits are not proof of the same album recording.
    // Do not guess from channel reputation or silently choose a duet instead.
    if(performer&&prefix!==candidate&&name(prefix).includes(name(performer))&&name(prefix)!==name(performer)&&/[,;&/]|\s(?:feat\.?|ft\.?|with|x)\s/i.test(prefix))labels.push('additional_performer');
    const missing=requestedLabels.filter(key=>!labels.includes(key)),extra=labels.filter(key=>!requestedLabels.includes(key));
    return {canAutoSelect:!missing.length&&!extra.length,requested:requestedLabels,observed:labels,missing,extra};
  }
  async function resolve(track,{refresh=false}={}){
    const saved=videoId(track.video_url)||videoId(track.source_url);
    if(saved&&!refresh)return {available:true,origin:'saved',request_id:'',items:[{id:saved,title:track.title,artist:track.artist,kind:tr('分享者选择的视频','Shared video'),url:'https://www.youtube.com/watch?v='+saved}]};
    if(!window.AilleursVideoSearch?.search)return {available:false,reason:'provider_unavailable',items:[]};
    try{
      const result=await window.AilleursVideoSearch.search(track.title,track.artist,'song',refresh);
      return {...result,origin:'search',items:(result.items||[]).filter(row=>/^[\w-]{11}$/.test(row.id)).slice(0,3).map(row=>({...row,versionFit:versionFit(track,row)}))};
    }catch{return {available:false,origin:'search',reason:'provider_unavailable',items:[]};}
  }
  const el=(tag,cls='',value)=>{const n=document.createElement(tag);n.className=cls;if(value!=null)n.textContent=value;return n;};
  function mount(host,work,options={}){
    if(!host)return null;mounted.get(host)?.destroy();host.replaceChildren();host.classList.add('music-playback');
    const tracks=tracksFor(work);if(!tracks.length)return null;
    const title=el('h3','',tracks.length>1?tr('曲目与视频','Tracks & video'):tr('在这里听','Listen here'));
    const controls=el('div','music-playback-controls'),start=el('button','',tracks.length>1?tr('YouTube 连续播放','Play album on YouTube'):tr('YouTube 播放','Play on YouTube'));
    const previous=el('button','',tr('上一首','Previous')),next=el('button','',tr('下一首','Next')),stop=el('button','',tr('停止','Stop'));
    for(const button of [start,previous,next,stop]){button.type='button';button.className='outline-button';}
    const label=el('label','music-playback-continuous'),continuous=el('input');continuous.type='checkbox';continuous.checked=Boolean(options.continuous);label.append(continuous,document.createTextNode(tr('连续播放','Continue through tracks')));
    const now=el('p','music-playback-now'),status=el('p','music-playback-status');status.setAttribute('role','status');
    const stage=el('div','music-playback-stage'),candidates=el('div','music-playback-candidates'),retry=el('button','',tr('重新搜索','Search again'));retry.type='button';retry.className='outline-button';retry.hidden=true;
    const list=el('ol','music-playback-tracks'),listMore=el('details','music-playback-more'),summary=el('summary','',tr('全部 '+tracks.length+' 首曲目','All '+tracks.length+' tracks'));
    const extra=el('ol');extra.start=4;listMore.append(summary,extra);listMore.hidden=tracks.length<=3;
    let previewAudio=null;
    let index=Math.max(0,Math.min(tracks.length-1,Number(options.startIndex)||0)),generation=0,controller=null,disposed=false,played=false,ended=false,currentVideo='',state='idle',searchRequests=0;
    const rows=[];
    function showState(value){state=value;host.dataset.playbackState=value;host.dataset.trackId=tracks[index].id;host.dataset.trackIndex=String(index);start.textContent=value==='paused'?tr('继续 YouTube','Resume YouTube'):(tracks.length>1?tr('YouTube 连续播放','Play album on YouTube'):tr('YouTube 播放','Play on YouTube'));}
    function update(){previous.disabled=index===0;next.disabled=index===tracks.length-1;now.textContent=(index+1)+' / '+tracks.length+' · '+tracks[index].title+' · '+tracks[index].artist;rows.forEach((button,i)=>button.setAttribute('aria-current',i===index?'true':'false'));}
    function stopPlayback(){if(previewAudio){previewAudio.pause();previewAudio.remove();previewAudio=null;}++generation;controller?.destroy();controller=null;window.AilleursVideoPlayer?.destroy(stage);stage.replaceChildren();currentVideo='';played=false;ended=false;showState('stopped');}
    async function play(at=index,refresh=false){
      if(disposed||!Number.isInteger(at)||at<0||at>=tracks.length)return false;
      if(!options.inDock&&window.DaytoneListen?.fullVideo){
        stopPlayback();index=at;update();showState('in_global_player');
        return window.DaytoneListen.fullVideo({...work,tracks},{startIndex:at,continuous:continuous.checked});
      }
      const failedVideo=refresh&&state==='error'?currentVideo:'';
      stopPlayback();delete host.dataset.videoError;index=at;const own=++generation;update();retry.hidden=true;candidates.replaceChildren();showState('searching');status.textContent=tr('正在查找 '+tracks[index].title+' 的视频版本…','Finding video versions of '+tracks[index].title+'…');
      const track=tracks[index];if(refresh||(!videoId(track.video_url)&&!videoId(track.source_url)))searchRequests++;const result=await resolve(track,{refresh});
      if(disposed||own!==generation||!host.isConnected)return false;
      if(failedVideo)result.items=(result.items||[]).filter(video=>video.id!==failedVideo);
      host.dataset.searchRequest=result.request_id||'';host.dataset.searchOrigin=result.origin||'';
      if(!result.available||!result.items?.length){showState('unavailable');host.dataset.searchReason=result.reason||'no_matching_videos';status.textContent=errorMessage(result.reason||'no_matching_videos');retry.hidden=false;return false;}
      delete host.dataset.searchReason;
      status.textContent=result.origin==='saved'?tr('保留分享者所选的视频。','Playing the shared video choice.'):tr('YouTube 搜索结果；请核对歌手、语言及录音版本。','YouTube results; check the performer, language and recording version.');
      const select=(video,autoplay=true)=>{
        played=false;ended=false;currentVideo=video.id;showState('connecting');
        controller=window.AilleursVideoPlayer?.mount(stage,[video],{autoplay});
        for(const b of candidates.children)b.setAttribute('aria-pressed',String(b.dataset.videoId===video.id));
        host.dispatchEvent(new CustomEvent('ailleurs:playback-choice',{detail:{track_id:track.id,video_id:video.id,origin:result.origin,persisted:false}}));
        options.onChoice?.({track,video,origin:result.origin});
      };
      for(const video of result.items){const button=el('button','music-playback-candidate outline-button');button.type='button';button.dataset.videoId=video.id;button.setAttribute('aria-label',tr('选择 YouTube 视频：','Choose YouTube video: ')+video.title);button.append(el('strong','',video.title),el('small','',[video.kind,video.channel,video.versionFit?.observed?.map(label=>label.replaceAll('_',' ')).join(', ')].filter(Boolean).join(' · ')));button.addEventListener('click',()=>select(video));candidates.append(button);}
      const suggested=result.origin==='saved'?result.items[0]:result.items.find(item=>item.versionFit?.canAutoSelect);
      candidates.hidden=result.items.length<2&&Boolean(suggested)&&!refresh;
      if(suggested&&!refresh)select(suggested);else{showState('needs_choice');status.textContent=refresh?tr('请选择一个视频试听；原分享的视频选择不会因此改变。','Choose a video to try. The original share’s saved choice will stay unchanged.'):tr('找到的候选标有不同录音版本，请先选择。','The candidates have different recording-version labels. Choose a version before playing.');}
      return true;
    }
    function change(step){const at=index+step;if(at>=0&&at<tracks.length)return play(at);return Promise.resolve(false);}
    function pause(){if(disposed)return;previewAudio?.pause();++generation;controller?.pause?.();played=false;ended=false;showState('paused');}
    const onState=event=>{if(disposed||event.detail?.id!==currentVideo)return;const code=event.detail.state;if(code===1){played=true;ended=false;showState('playing');}else if(code===2)showState('paused');else if(code===3)showState('buffering');else if(code===0&&played&&!ended){ended=true;showState('ended');if(continuous.checked&&index<tracks.length-1)void change(1);else{status.textContent=tr('播放结束。','Playback finished.');options.onEnded?.({track:tracks[index],video_id:currentVideo});}}};
    const onError=event=>{if(event.detail?.id!==currentVideo)return;showState('error');host.dataset.videoError=String(event.detail.code);status.textContent=window.AilleursVideoPlayer?.errorText(event.detail.code)||tr('视频暂时无法播放，请选择其他版本。','The video cannot play. Choose another version.');retry.hidden=false;retry.textContent=tr('查找其他视频版本','Find other video versions');};
    const onBlocked=event=>{if(event.detail?.id!==currentVideo)return;showState('blocked');status.textContent=tr('浏览器需要你点击播放器中的播放按钮。','Press play inside the player to continue.');};
    stage.addEventListener('ailleurs:video-state',onState);stage.addEventListener('ailleurs:video-error',onError);stage.addEventListener('ailleurs:video-autoplay-blocked',onBlocked);
    function previewTrack(track,i){
      stopPlayback();index=i;update();
      if(window.DaytoneListen?.open){window.DaytoneListen.open({...track,id:work.id,print:work.print,playback_mode:'preview'});return;}
      if(!track.previewUrl){status.textContent=tr('此曲目暂无试听；请主动选择 YouTube。','No preview is available; choose YouTube explicitly for a full video.');showState('unavailable');return;}
      window.AilleursVideoPlayer?.claim?.(host);previewAudio=el('audio','music-playback-native-preview');previewAudio.controls=true;previewAudio.preload='none';previewAudio.src=track.previewUrl;previewAudio.setAttribute('aria-label','Apple Music preview: '+track.title);stage.append(previewAudio);showState('preview');
      status.textContent=tr('30 秒试听由 iTunes 提供。','30-second preview provided courtesy of iTunes.');
      previewAudio.addEventListener('timeupdate',()=>{if(previewAudio&&previewAudio.currentTime>=30)previewAudio.pause();});
      previewAudio.addEventListener('error',()=>{status.textContent=tr('试听不可用；没有自动切换 YouTube。','Preview unavailable; YouTube was not started.');showState('error');});
      void previewAudio.play().catch(()=>{status.textContent=tr('请点击音频控件试听。','Press play in the audio control.');});
    }
    tracks.forEach((track,i)=>{
      const row=el('li','music-playback-row'),number=el('span','music-playback-number',String(track.trackNumber).padStart(2,'0'));
      const button=el('button','music-playback-track',track.title);button.type='button';button.setAttribute('aria-label','Apple Music 30-second preview: '+track.title);button.title=tr('试听 30 秒','Preview · 30s');button.addEventListener('click',()=>previewTrack(track,i));
      const video=el('button','music-playback-video','YouTube');video.type='button';video.setAttribute('aria-label','YouTube track: '+track.title);video.addEventListener('click',()=>void play(i));
      row.append(number,button,video);rows.push(button);(i<3?list:extra).append(row);
    });
    start.addEventListener('click',()=>{if(state==='paused'&&controller?.resume){controller.resume();return;}if(tracks.length>1)continuous.checked=true;void play(index);});previous.addEventListener('click',()=>void change(-1));next.addEventListener('click',()=>void change(1));stop.addEventListener('click',stopPlayback);retry.addEventListener('click',()=>void play(index,true));
    controls.append(start,previous,next,stop);if(tracks.length>1)controls.append(label);else{previous.hidden=true;next.hidden=true;}
    host.append(title,controls,now,status,stage,candidates,retry,list,listMore);status.textContent='';update();showState('idle');
    const observer=new MutationObserver(()=>{if(!host.isConnected||(!options.inDock&&host.closest('dialog:not([open])')))api.destroy();});observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
    const api={play,pause,next:()=>change(1),previous:()=>change(-1),stop:stopPlayback,getState:()=>({index,state,track:tracks[index],videoId:currentVideo,continuous:continuous.checked,searchRequests}),destroy(){if(disposed)return;stopPlayback();disposed=true;observer.disconnect();stage.removeEventListener('ailleurs:video-state',onState);stage.removeEventListener('ailleurs:video-error',onError);stage.removeEventListener('ailleurs:video-autoplay-blocked',onBlocked);mounted.delete(host);activeControllers.delete(api);}};
    mounted.set(host,api);activeControllers.add(api);if(options.autoplay)void play(index);return api;
  }
  function pauseAll(){for(const controller of activeControllers)controller.pause();window.AilleursVideoPlayer?.pauseAll?.();}
  window.AilleursMusicPlayback={mount,resolve,tracksFor,normalizeTrack,videoId,versionFit,errorMessage,pauseAll};
})();
