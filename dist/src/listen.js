/* A song opens immediately; remote players load only after the listener asks. */
(() => {
  const dialog=document.createElement('dialog');
  dialog.id='listen-dialog';dialog.className='listen-dialog';
  dialog.innerHTML='<div class="listen-shell"><div class="listen-top"><div><small>AILLEURS / LISTEN</small><h2>Listen</h2></div><button type="button" aria-label="Close player">×</button></div><div id="listen-body"></div></div>';
  document.body.append(dialog);
  // The media subtree never moves. Native modal readers share one stable
  // presentation layer with it; append()/insertBefore() reload iframe state
  // in browsers without state-preserving DOM moves (including this WebView).
  const layer=document.createElement('dialog');layer.id='music-global-layer';layer.setAttribute('role','presentation');document.body.append(layer);
  const readers=[],readerOpeners=new WeakMap();let readerOrder=0;
  function activeReader(){return [...readers].reverse().find(reader=>reader.open);}
  function syncReaderLayer(){
    const active=activeReader(),modal=layer.matches(':modal');
    for(const reader of readers)reader.inert=reader.open&&reader!==active;
    if(active&&!modal){if(layer.open)layer.close();layer.showModal();}
    else if(!active){if(modal)layer.close();if(!dock.hidden&&!layer.open)layer.show();else if(dock.hidden&&layer.open)layer.close();}
    if(active){layer.setAttribute('role','dialog');layer.setAttribute('aria-label',active.getAttribute('aria-label')||'Work details and player');}
    else{layer.setAttribute('role','presentation');layer.removeAttribute('aria-label');}
  }
  function presentReader(reader){
    // Returning to a work makes room for its header/close action without
    // moving or replacing the live media subtree.
    if(!dock.hidden&&['compact','expanded'].includes(dock.dataset.view))setView('compact');
    if(!readers.includes(reader)){
      // This first adoption happens before a reader can start native media.
      layer.append(reader);readers.push(reader);
      reader.addEventListener('close',()=>{syncReaderLayer();const opener=readerOpeners.get(reader);if(opener?.isConnected&&!activeReader())opener.focus({preventScroll:true});});
    }else{readers.splice(readers.indexOf(reader),1);readers.push(reader);}
    if(!reader.open)readerOpeners.set(reader,document.activeElement);
    reader.style.zIndex=String(++readerOrder);reader.inert=false;
    if(!reader.open)reader.show();syncReaderLayer();
    reader.querySelector('button,a[href],input,textarea,select,[tabindex="0"]')?.focus({preventScroll:true});
  }
  layer.addEventListener('cancel',event=>{
    event.preventDefault();const reader=activeReader();if(!reader)return;
    const cancel=new Event('cancel',{cancelable:true});reader.dispatchEvent(cancel);if(!cancel.defaultPrevented)reader.close();
  });
  const body=dialog.querySelector('#listen-body');
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  const dock=document.createElement('section');dock.id='daytone-player-dock';dock.className='daytone-player-dock';dock.hidden=true;
  dock.innerHTML='<div class="player-dock-head"><div><small>NOW PLAYING / AILLEURS</small><strong id="player-dock-title"></strong><span id="player-dock-artist"></span></div><div class="player-dock-actions"><span id="player-dock-position" hidden></span><button type="button" id="player-dock-previous" hidden aria-label="Previous song">⏮</button><button type="button" id="player-dock-next" hidden aria-label="Next song">⏭</button><button type="button" id="player-dock-details">Details</button><a id="player-dock-source" target="_blank" rel="noopener noreferrer">Original ↗</a><button type="button" id="player-dock-close" aria-label="Stop and close player">×</button></div></div><div id="player-dock-content"></div>';
  layer.append(dock);
  const dockContent=dock.querySelector('#player-dock-content');
  const windowTools=document.createElement('div');windowTools.className='player-window-tools';
  windowTools.innerHTML='<details><summary aria-label="Player window options">Window ⋯</summary><div class="player-window-panel"><label>View <select aria-label="Player view"><option value="docked">Docked</option><option value="compact">Compact</option><option value="expanded">Expanded</option></select></label><fieldset><legend>Position and size · pixels</legend><div class="player-window-fields"><label>Left <input type="number" name="left" step="12"></label><label>Top <input type="number" name="top" step="12"></label><label>Width <input type="number" name="width" step="12"></label><label>Height <input type="number" name="height" step="12"></label></div><button type="button">Apply position and size</button></fieldset><p>Drag the title bar or window edges. Focus the title bar and use arrow keys to move; Shift moves farther.</p><p class="player-window-status" role="status"></p></div></details>';
  dock.querySelector('#player-dock-close').before(windowTools);
  const viewSelect=windowTools.querySelector('select'),windowOptions=windowTools.querySelector('details'),geometryFields=windowTools.querySelector('fieldset'),titleBar=dock.querySelector('.player-dock-head');
  const interactive='button,a,input,select,textarea,summary,details,[contenteditable],.player-dock-actions';
  titleBar.tabIndex=0;titleBar.setAttribute('aria-label','Player title bar; arrow keys move floating player');
  let floating=false,drag=null;
  function keepInView(){if(!floating)return;const rect=dock.getBoundingClientRect();dock.style.setProperty('--player-left',Math.max(8,Math.min(rect.left,innerWidth-rect.width-8))+'px');dock.style.setProperty('--player-top',Math.max(8,Math.min(rect.top,innerHeight-Math.min(rect.height,innerHeight-16)-8))+'px');}
  function setView(value){dock.dataset.view=value;floating=value!=='docked';dock.classList.toggle('player-floating',floating);
    dock.style.removeProperty('--player-height');
    if(!floating){for(const key of ['--player-left','--player-top','--player-width'])dock.style.removeProperty(key);}
    else{const width=Math.min(innerWidth-16,value==='expanded'?840:360);dock.style.setProperty('--player-width',width+'px');dock.style.setProperty('--player-left',Math.max(8,innerWidth-width-16)+'px');dock.style.setProperty('--player-top',(value==='compact'?Math.max(16,innerHeight-dock.getBoundingClientRect().height-16):16)+'px');keepInView();}
    viewSelect.value=value;geometryFields.disabled=!floating;syncGeometryFields();placeWindowOptions();}
  viewSelect.addEventListener('change',()=>setView(viewSelect.value));setView('docked');
  function moveBy(dx,dy){const r=dock.getBoundingClientRect();dock.style.setProperty('--player-left',r.left+dx+'px');dock.style.setProperty('--player-top',r.top+dy+'px');keepInView();}
  function syncGeometryFields(){const r=dock.getBoundingClientRect();for(const [name,value]of Object.entries({left:r.left,top:r.top,width:r.width,height:r.height}))windowTools.querySelector('[name='+name+']').value=Math.round(value);}
  function minimumHeight(){
    const frame=dockContent.querySelector('.music-video-stage');
    // Keep the native video viewport visible instead of making it an audio-only player.
    const minimum=frame?frame.getBoundingClientRect().top-dock.getBoundingClientRect().top+200+14:150;
    return Math.min(innerHeight-16,Math.max(150,minimum));
  }
  function geometry(left,top,width,height){
    const w=Math.max(Math.min(348,innerWidth-16),Math.min(innerWidth-16,width)),h=Math.max(minimumHeight(),Math.min(innerHeight-16,height));
    dock.style.setProperty('--player-width',w+'px');dock.style.setProperty('--player-height',h+'px');
    dock.style.setProperty('--player-left',left+'px');dock.style.setProperty('--player-top',top+'px');keepInView();
  }
  function placeWindowOptions(){
    if(!windowOptions.open)return;const summary=windowOptions.querySelector('summary').getBoundingClientRect(),panel=windowTools.querySelector('.player-window-panel');
    const below=innerHeight-summary.bottom-16,above=summary.top-16;
    panel.style.maxHeight=Math.max(80,Math.max(below,above))+'px';const r=panel.getBoundingClientRect();
    panel.style.left=Math.max(8,Math.min(summary.right-r.width,innerWidth-r.width-8))+'px';
    panel.style.top=(below>=r.height?summary.bottom+8:Math.max(8,summary.top-r.height-8))+'px';
  }
  // Native toggle is queued: never overwrite an input the user has begun editing.
  windowOptions.querySelector('summary').addEventListener('click',()=>{if(!windowOptions.open)syncGeometryFields();});
  windowOptions.addEventListener('toggle',()=>{if(windowOptions.open)placeWindowOptions();});
  windowTools.querySelector('button').addEventListener('click',()=>{
    if(!floating)return;const values=['left','top','width','height'].map(name=>windowTools.querySelector('[name='+name+']').valueAsNumber);
    if(!values.every(Number.isFinite)){windowTools.querySelector('.player-window-status').textContent='Enter a number in each field.';return;}
    geometry(...values);syncGeometryFields();windowTools.querySelector('.player-window-status').textContent='Position and size applied.';
  });
  windowTools.addEventListener('keydown',event=>{if(event.key==='Escape'&&windowOptions.open){event.preventDefault();event.stopPropagation();windowOptions.open=false;windowOptions.querySelector('summary').focus();}});
  dock.addEventListener('pointerdown',event=>{if(windowOptions.open&&!windowTools.contains(event.target))windowOptions.open=false;});
  function beginDrag(event,mode,edge=''){
    if(!floating||event.button!==0||!event.isPrimary)return;
    drag={mode,edge,x:event.clientX,y:event.clientY,rect:dock.getBoundingClientRect(),pointer:event.pointerId,handle:event.currentTarget};
    event.currentTarget.setPointerCapture(event.pointerId);event.preventDefault();dock.classList.add('player-manipulating');
  }
  titleBar.addEventListener('pointerdown',event=>{if(!event.target.closest(interactive))beginDrag(event,'move');});
  titleBar.addEventListener('keydown',event=>{
    if(!floating||event.target!==titleBar||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
    event.preventDefault();const d=event.shiftKey?32:12;moveBy(event.key==='ArrowLeft'?-d:event.key==='ArrowRight'?d:0,event.key==='ArrowUp'?-d:event.key==='ArrowDown'?d:0);
  });
  titleBar.addEventListener('dblclick',event=>{if(floating&&!event.target.closest(interactive))setView(dock.dataset.view==='expanded'?'compact':'expanded');});
  const handles=[titleBar];
  for(const edge of ['n','e','s','w','ne','se','sw','nw']){
    const handle=document.createElement('span');handle.className='player-resize-edge';handle.dataset.edge=edge;handle.setAttribute('aria-hidden','true');dock.append(handle);handles.push(handle);
    handle.addEventListener('pointerdown',event=>beginDrag(event,'resize',edge));
  }
  for(const handle of handles){
    handle.addEventListener('pointermove',event=>{
      if(!drag||drag.handle!==handle||drag.pointer!==event.pointerId)return;
      const dx=event.clientX-drag.x,dy=event.clientY-drag.y,r=drag.rect;
      if(drag.mode==='move'){dock.style.setProperty('--player-left',r.left+dx+'px');dock.style.setProperty('--player-top',r.top+dy+'px');keepInView();return;}
      const e=drag.edge,minW=Math.min(348,innerWidth-16),minH=minimumHeight();
      const left=e.includes('w')?Math.min(r.right-minW,Math.max(8,r.left+dx)):r.left;
      const top=e.includes('n')?Math.min(r.bottom-minH,Math.max(8,r.top+dy)):r.top;
      const width=e.includes('w')?r.right-left:e.includes('e')?r.width+dx:r.width;
      const height=e.includes('n')?r.bottom-top:e.includes('s')?r.height+dy:r.height;
      geometry(left,top,width,height);
    });
    for(const name of ['pointerup','pointercancel','lostpointercapture'])handle.addEventListener(name,event=>{if(drag?.pointer===event.pointerId){drag=null;dock.classList.remove('player-manipulating');}});
  }
  window.addEventListener('resize',()=>{if(floating){const r=dock.getBoundingClientRect();dock.style.setProperty('--player-width',Math.min(r.width,innerWidth-16)+'px');if(dock.style.getPropertyValue('--player-height'))dock.style.setProperty('--player-height',Math.min(r.height,innerHeight-16)+'px');keepInView();}placeWindowOptions();});
  new ResizeObserver(keepInView).observe(dock);
  let queue=null,playbackGeneration=0,currentSong=null,dockPlayback=null,audioCleanup=null;
  function clearDockMedia(){
    audioCleanup?.();audioCleanup=null;
    const previous=dockPlayback;dockPlayback=null;
    try{previous?.destroy();}
    finally{dockContent.querySelectorAll('audio').forEach(audio=>audio.pause());dockContent.replaceChildren();}
  }
  dock.querySelector('#player-dock-details').addEventListener('click',()=>{if(currentSong?.print)window.AilleursEditorial?.open(currentSong.print,'music');else if(currentSong)window.DaytoneCommunity?.openMusicDiscussion(currentSong);});
  dock.querySelector('#player-dock-close').addEventListener('click',event=>{event.stopPropagation();playbackGeneration++;queue=null;currentSong=null;try{clearDockMedia();}finally{dock.hidden=true;document.body.classList.remove('player-dock-open');syncReaderLayer();}});
  dock.querySelector('#player-dock-previous').addEventListener('click',()=>advance(-1));
  dock.querySelector('#player-dock-next').addEventListener('click',()=>advance(1));
  const node=(tag,className,value)=>{const item=document.createElement(tag);item.className=className;if(value!=null)item.textContent=value;return item;};
  const tr=(cn,en)=>localStorage.getItem('daytone-language')==='zh'?cn:en;
  const previewCache=new Map();
  const normalize=value=>String(value||'').normalize('NFKC').toLocaleLowerCase().replace(/[\s\p{P}\p{S}]/gu,'');
  async function previewCandidates(song){
    const title=String(song?.title||'').trim(),artist=String(song?.artist||'').trim();
    if(!title)return [];
    const key=normalize(title)+'|'+normalize(artist)+'|'+String(song?.source_url||'');
    if(previewCache.has(key))return previewCache.get(key);
    try{
      try{
        const direct=new URL(song?.source_url||'');
        if(direct.hostname==='music.apple.com'){
          const trackId=direct.searchParams.get('i')||(direct.pathname.includes('/song/')?direct.pathname.match(/\/(\d+)\/?$/)?.[1]:null);
          if(trackId&&/^\d+$/.test(trackId)){
            const lookup=await fetch('https://itunes.apple.com/lookup?id='+trackId+'&entity=song&country=US');
            if(lookup.ok){
              const data=await lookup.json();
              const exact=(data.results||[]).find(item=>String(item.trackId)===trackId&&item.previewUrl&&normalize(item.trackName)===normalize(title)&&(!artist||normalize(item.artistName)===normalize(artist)));
              if(exact){previewCache.set(key,[exact]);return [exact];}
            }
          }
        }
      }catch{ /* A catalog lookup failure still allows title and artist search. */ }
      const results=[];
      for(const country of ['CN','US']){
        const query=new URL('https://itunes.apple.com/search');
        query.search=new URLSearchParams({term:[title,artist].filter(Boolean).join(' '),media:'music',entity:'song',country,limit:'25'}).toString();
        const response=await fetch(query.href);
        if(!response.ok)continue;
        const data=await response.json();results.push(...(data.results||[]));
        if(results.some(item=>item.previewUrl&&normalize(item.trackName)===normalize(title)&&(!artist||normalize(item.artistName)===normalize(artist))))break;
      }
      const sameTitle=results.filter(item=>item.previewUrl&&normalize(item.trackName)===normalize(title));
      const exact=sameTitle.filter(item=>artist&&normalize(item.artistName)===normalize(artist));
      const found=[...new Map((exact.length?exact:sameTitle).map(item=>[item.trackId||item.previewUrl,item])).values()].slice(0,3);
      previewCache.set(key,found);
      return found;
    }catch{return [];}
  }
  function addPreviewChoices(song){
    const area=node('section','listen-preview-area');
    area.append(node('h4','',tr('在这里试听 · 30 秒片段','Listen here · 30-second previews')));
    const status=node('p','listen-note',tr('正在寻找相符版本…','Checking for a matching recording…'));area.append(status);body.append(area);
    void previewCandidates(song).then(items=>{
      if(!area.isConnected)return;
      status.textContent=items.length?tr('请核对歌手和版本。30 秒试听由 iTunes 提供，可在原平台打开完整歌曲。','Check the artist and version. The 30-second preview is provided courtesy of iTunes; open the original service for the full song.'):tr('暂时没有找到标题相符的试听。','No matching preview was found for this title and artist.');
      for(const item of items){
        const button=node('button','listen-preview-choice');button.type='button';
        const image=node('img','');image.src=item.artworkUrl100||'';image.alt='';
        const copy=node('span','');copy.append(node('strong','',item.trackName),node('small','',[item.artistName,item.collectionName].filter(Boolean).join(' · ')));
        button.append(image,copy,node('b','','▶'));
        button.setAttribute('aria-label',tr('试听','Preview')+' '+item.trackName+' · '+item.artistName);
        button.addEventListener('click',()=>{
          const audio=node('audio','listen-player');audio.controls=true;audio.preload='metadata';audio.src=item.previewUrl;
          openDock({title:item.trackName,artist:item.artistName,source_url:item.trackViewUrl||item.collectionViewUrl,previewUrl:item.previewUrl},audio);
        });
        area.append(button);
      }
    });
  }
  function platform(value){try{const host=new URL(value).hostname;return ['soundcloud.com','www.soundcloud.com','m.soundcloud.com'].includes(host)?'SoundCloud':['bilibili.com','www.bilibili.com','m.bilibili.com'].includes(host)?'Bilibili':['youtube.com','www.youtube.com','m.youtube.com','music.youtube.com','youtu.be'].includes(host)?'YouTube':['c6.y.qq.com','y.qq.com','i.y.qq.com'].includes(host)?'QQ Music':['music.163.com','y.music.163.com'].includes(host)?'NetEase Music':host==='open.spotify.com'?'Spotify':host==='music.apple.com'?'Apple Music':'Original link';}catch{return 'Original link';}}
  function videoSearchUrl(provider,song){
    const query=[song?.title,song?.artist].filter(Boolean).join(' ').trim();
    const base=provider==='bilibili'?'https://search.bilibili.com/all?keyword=':'https://www.youtube.com/results?search_query=';
    return base+encodeURIComponent(query);
  }
  function videoSearchLink(provider,song,extraClass=''){
    const name=provider==='bilibili'?'Bilibili':'YouTube';
    const link=node('a','video-search-link '+extraClass);
    link.dataset.provider=provider;
    link.innerHTML=provider==='bilibili'?'<svg viewBox="0 0 28 24" aria-hidden="true"><path d="M6 6 4 3m18 3 2-3M4 7h20v14H4z"/><path d="m10 11 4 3-4 3m8-6-4 3 4 3"/></svg>':'<svg viewBox="0 0 28 20" aria-hidden="true"><rect x="1" y="1" width="26" height="18" rx="5"/><path d="m12 6 7 4-7 4z"/></svg>';
    link.href=videoSearchUrl(provider,song);link.target='_blank';link.rel='noopener noreferrer';
    link.title='Search '+(provider==='bilibili'?'B 站':name)+' for '+song.title;link.setAttribute('aria-label',link.title);
    return link;
  }
  const preferredServices={
    soundcloud:{name:'SoundCloud',mark:'☁',base:'https://soundcloud.com/search?q='},
    qq:{name:'QQ Music',mark:'Q',base:'https://y.qq.com/n/ryqq/search?w='},
    netease:{name:'NetEase Music',mark:'♫',base:'https://music.163.com/#/search/m/?s='},
    spotify:{name:'Spotify',mark:'≋',base:'https://open.spotify.com/search/'},
    apple:{name:'Apple Music',mark:'♪',base:'https://music.apple.com/us/search?term='}
  };
  function preferredPlatform(){const saved=localStorage.getItem('daytone-preferred-platform');return preferredServices[saved]?saved:'soundcloud';}
  function setPreferredPlatform(value){const key=preferredServices[value]?value:'soundcloud';localStorage.setItem('daytone-preferred-platform',key);window.dispatchEvent(new Event('daytone:playback-preference'));}
  function preferredSearchLink(song){
    const key=preferredPlatform(),service=preferredServices[key],link=node('a','video-search-link preferred-service-link',service.mark);
    link.href=service.base+encodeURIComponent([song?.title,song?.artist].filter(Boolean).join(' '));
    link.target='_blank';link.rel='noopener noreferrer';link.dataset.provider=key;
    link.title='Find '+song.title+' on '+service.name;link.setAttribute('aria-label',link.title);
    return link;
  }
  function musicServiceLinks(song){
    const links=document.createDocumentFragment();
    for(const key of ['soundcloud','qq','netease']){
      const service=preferredServices[key];
      const link=node('a','video-search-link music-service-link',key==='netease'?'网易':key==='qq'?'QQ':service.mark);
      link.dataset.provider=key;
      const direct=platform(song?.source_url)===service.name&&(key!=='soundcloud'||Boolean(soundCloudTrackUrl(song?.source_url)));
      link.href=direct?song.source_url:service.base+encodeURIComponent([song?.title,song?.artist].filter(Boolean).join(' '));
      link.target='_blank';link.rel='noopener noreferrer';
      const displayName=key==='netease'&&localStorage.getItem('daytone-language')==='zh'?'网易云音乐':service.name;
      link.title=(direct?'Open shared version on ':'Find on ')+displayName;
      link.setAttribute('aria-label',link.title);
      links.append(link);
    }
    if(!['soundcloud','qq','netease'].includes(preferredPlatform()))links.append(preferredSearchLink(song));
    return links;
  }
  function directLink(url,label){const link=node('a','listen-original',label+' ↗');link.href=url;link.target='_blank';link.rel='noopener noreferrer';return link;}
  function searchLinks(title,artist){
    const term=[title,artist].filter(Boolean).join(' '),details=node('details','listen-search'),links=node('div','listen-links');
    details.append(node('summary','',tr('在其他平台查找这首歌','Find this song on another service')));
    for(const [host,label] of [
      ['https://soundcloud.com/search?q=','SoundCloud'],
      ['https://y.qq.com/n/ryqq/search?w=','QQ Music'],
      ['https://music.163.com/#/search/m/?s=',localStorage.getItem('daytone-language')==='zh'?'网易云音乐':'NetEase Music'],
      ['https://search.bilibili.com/all?keyword=','Bilibili'],
      ['https://www.youtube.com/results?search_query=','YouTube'],
      ['https://open.spotify.com/search/','Spotify'],
      ['https://music.apple.com/us/search?term=','Apple Music']
    ]){const link=node('a','listen-provider',label+' ↗');link.href=host+encodeURIComponent(term);link.target='_blank';link.rel='noopener noreferrer';links.append(link);}
    details.append(links);return details;
  }
  function playerFor(url){const player=typeof musicEmbed==='function'?musicEmbed(url):null;if(player){player.classList.add('listen-player');if(player.tagName==='IFRAME')player.loading='eager';}return player;}
  function canPlayHere(song){return Boolean(song?.previewUrl || song?.audio_path || (song?.source_url && playerFor(song.source_url)) || (song?.video_url && playerFor(song.video_url)) || (window.AilleursMusicPlayback&&song?.title&&song?.artist));}
  function actionLabel(song){return (song?.audio_path?'Play uploaded audio: ':'Apple Music 30-second preview: ') + String(song?.title||'song');}
  function updateQueueControls(){
    const active=Boolean(queue),position=dock.querySelector('#player-dock-position');
    position.hidden=!active;position.textContent=active?(queue.index+1)+' / '+queue.items.length:'';
    for(const [id,enabled] of [['player-dock-previous',active&&queue.index>0],['player-dock-next',active&&queue.index<queue.items.length-1]]){
      const button=dock.querySelector('#'+id);button.hidden=!active;button.disabled=!enabled;
    }
  }
  function advance(step){if(!queue)return;const next=queue.index+step;if(next<0||next>=queue.items.length)return;queue.index=next;open(queue.items[next],true);}
  function playQueue(items){const seen=new Set(),playable=(items||[]).filter(song=>{if(!canPlayHere(song))return false;const key=song.id||song.source_url||song.audio_path;if(seen.has(key))return false;seen.add(key);return true;});if(!playable.length){return false;}queue={items:playable,index:0};open(playable[0],true);return true;}
  let soundCloudApi;
  function onSoundCloudFinish(frame,song){
    if(!queue||!frame.src.startsWith('https://w.soundcloud.com/player/')||/\/sets\//.test(song?.source_url||''))return;
    soundCloudApi ||= new Promise((resolve,reject)=>{
      if(window.SC?.Widget){resolve(window.SC);return;}
      const script=document.createElement('script');script.src='https://w.soundcloud.com/player/api.js';script.onload=()=>resolve(window.SC);script.onerror=reject;document.head.append(script);
    });
    void soundCloudApi.then(api=>{
      if(!frame.isConnected||!queue||!api?.Widget)return;
      const widget=api.Widget(frame);
      widget.bind(api.Widget.Events.FINISH,()=>{if(frame.isConnected&&queue)advance(1);});
    }).catch(()=>{});
  }
  function openDock(song,player){
    window.AilleursMusicPlayback?.pauseAll?.();
    currentSong=song;dock.querySelector('#player-dock-details').hidden=!(song.print||song.id);
    clearDockMedia();
    dock.querySelector('#player-dock-title').textContent=(song.title||'')+(song.previewUrl?' · '+tr('30 秒试听','30-second preview'):'');
    dock.querySelector('#player-dock-artist').textContent=song.artist||'';
    const link=dock.querySelector('#player-dock-source');link.hidden=!song.source_url;if(song.source_url){link.href=song.source_url;link.textContent='Open on '+platform(song.source_url)+' ↗';}
    dock.classList.toggle('video',player.classList.contains('video-player'));
    dock.classList.toggle('soundcloud',platform(song.source_url)==='SoundCloud');
    updateQueueControls();
    if(player.tagName==='IFRAME' && typeof youtubeVideoId==='function' && youtubeVideoId(song.source_url)){
      const stage=node('div','');dockContent.append(stage);window.AilleursVideoPlayer.mount(stage,[{id:youtubeVideoId(song.source_url),name:song.title,artist:song.artist}],{autoplay:true});
    }else if(player.tagName==='IFRAME'){
      const url=new URL(player.src);url.searchParams.set(url.hostname==='w.soundcloud.com'?'auto_play':'autoplay',url.hostname==='w.soundcloud.com'?'true':'1');player.src=url.href;
      const status=node('p','player-dock-status','Opening '+platform(song.source_url)+'…');dockContent.append(status,player);
      const timer=setTimeout(()=>{if(status.isConnected)status.textContent='Still loading? Use the original link above.';},6000);
      player.addEventListener('load',()=>{clearTimeout(timer);status.remove();onSoundCloudFinish(player,song);},{once:true});
    }else{dockContent.append(player);if(player.tagName==='AUDIO')watchAudio(player,song);}
    dock.hidden=false;syncReaderLayer();document.body.classList.add('player-dock-open');if(dialog.open)dialog.close();
  }
  function watchAudio(audio,song){
    // Do not leave an indefinite native 0:00 / 0:00 control on a failed request.
    // Metadata, actual progress, permission rejection and resource failure are
    // distinct states. A retry repeats this exact resource, never a new version.
    const status=node('p','listen-audio-status',tr('正在载入 Apple 30 秒试听…','Loading Apple 30-second preview…'));
    const action=node('button','outline-button listen-audio-retry');action.type='button';action.hidden=true;
    status.setAttribute('role','status');dockContent.append(status,action);
    audio.preload='metadata';audio.controls=false;audio.hidden=true;
    let disposed=false,failed=false,timer,lastTime=0,progressed=false;
    const listeners=[],active=()=>!disposed&&!failed&&audio.isConnected;
    const on=(type,fn)=>{audio.addEventListener(type,fn);listeners.push([type,fn]);};
    function state(value,message){if(!active())return;dock.dataset.audioState=value;if(message!=null)status.textContent=message;
      window.dispatchEvent(new CustomEvent('ailleurs:preview-state',{detail:{title:song.title,artist:song.artist,state:value}}));}
    function arm(){clearTimeout(timer);timer=setTimeout(()=>fail('timeout'),12000);}
    function fail(reason){if(!active())return;clearTimeout(timer);audio.pause();audio.hidden=true;audio.controls=false;
      const messages={timeout:tr('试听资源没有及时响应。可重试同一版本，或在 Apple Music 打开。','The preview did not respond in time. Retry this version or open Apple Music.'),network:tr('试听音频网络请求失败。','The preview audio request failed.'),decode:tr('浏览器无法解码这段试听音频。','This browser could not decode the preview audio.'),unsupported:tr('试听资源不可用，或浏览器不支持其格式。','The preview resource is unavailable or its format is unsupported.')};
      state(reason,messages[reason]||tr('试听无法载入。','The preview could not load.'));failed=true;audio.removeAttribute('src');audio.load();action.textContent=tr('重试此试听','Retry this preview');action.hidden=false;action.onclick=()=>open({...song,playback_mode:'preview'});
    }
    function metadata(){if(!active()||!Number.isFinite(audio.duration)||audio.duration<=0)return;audio.hidden=false;audio.controls=true;}
    function attempt(){if(!active())return;action.hidden=true;state('loading',tr('正在载入试听…','Loading preview…'));arm();void audio.play().catch(error=>{
      if(!active()||error.name==='AbortError')return;
      if(error.name==='NotAllowedError'){clearTimeout(timer);metadata();state('blocked',tr('浏览器需要你再次点击播放。','Your browser needs another click to start playback.'));action.textContent=tr('开始试听 · 30s','Start preview · 30s');action.hidden=false;action.onclick=attempt;}
      else fail(audio.error?.code===3?'decode':audio.error?.code===4?'unsupported':'network');
    });}
    on('loadedmetadata',metadata);on('durationchange',metadata);
    on('timeupdate',()=>{if(!active())return;metadata();if(audio.currentTime>lastTime+.05){progressed=true;clearTimeout(timer);action.hidden=true;state('playing',tr('30 秒试听 · iTunes 提供','30-second preview · courtesy of iTunes'));}lastTime=audio.currentTime;});
    on('waiting',()=>{if(progressed){state('buffering',tr('试听正在缓冲…','Buffering preview…'));arm();}});
    on('playing',()=>{metadata();if(progressed)clearTimeout(timer);});
    on('play',()=>{if(active())arm();});
    on('pause',()=>{if(active()&&!audio.ended){clearTimeout(timer);state('paused',tr('试听已暂停','Preview paused'));}});
    on('ended',()=>{clearTimeout(timer);state('ended',tr('试听结束 · 在 Apple Music 收听完整歌曲','Preview ended · hear the full song on Apple Music'));if(queue)advance(1);});
    on('error',()=>fail(audio.error?.code===3?'decode':audio.error?.code===4?'unsupported':'network'));
    audioCleanup=()=>{disposed=true;clearTimeout(timer);for(const [type,fn]of listeners)audio.removeEventListener(type,fn);audio.pause();audio.removeAttribute('src');audio.load();};
    attempt();
  }
  function attachPlayer(player,label,sourceUrl){
    if(player.tagName!=='IFRAME'){body.append(player);return;}
    const stage=node('div','listen-player-stage'),status=node('p','listen-player-status','Opening '+label+'…');
    stage.append(status,player);body.append(stage);
    const timer=setTimeout(()=>{if(stage.isConnected&&status.isConnected)status.textContent='Still loading? Open in '+label+' instead.';},6000);
    player.addEventListener('load',()=>{clearTimeout(timer);status.remove();stage.classList.add('ready');},{once:true});
    if(sourceUrl){const link=directLink(sourceUrl,'Open in '+label);link.classList.add('listen-player-link');stage.after(link);}
  }
  function sourceSection(song){
    if(song.audio_path){const audio=node('audio','listen-player');audio.controls=true;audio.preload='metadata';audio.src=publicFile('tracks',song.audio_path);body.append(audio);void audio.play().catch(()=>{});return true;}
    const source=song.video_url||song.source_url;if(!source)return false;
    const label=platform(source);
    const player=playerFor(source);
    if(player){attachPlayer(player,label,source);return true;}
    body.append(directLink(source,tr('在 '+label+' 打开分享版本','Open shared version in '+label)));return true;
  }
  async function open(song,fromQueue=false,options={}){
    const playbackRequest=++playbackGeneration;
    const title=String(song?.title||'').trim(),artist=String(song?.artist||'').trim();if(!title)return;
    if(!fromQueue)queue=null;
    // Ordinary listening is an Apple preview. A full video always needs an
    // explicit YouTube action, even when the post already has a saved video.
    if(window.AilleursMusicPlayback && song.playback_mode==='video'){
      const area=node('div','music-auto-listen');
      openDock({...song,previewUrl:''},area);dock.classList.add('video');
      dockPlayback=window.AilleursMusicPlayback.mount(area,song,{autoplay:true,inDock:true,startIndex:options.startIndex,continuous:Boolean(options.continuous||fromQueue),onEnded(){if(playbackRequest===playbackGeneration&&queue)advance(1);}});
      return;
    }
    if(song.previewUrl){
      try{const url=new URL(song.previewUrl);if(url.protocol!=='https:'||!/(^|\.)(itunes\.apple\.com|mzstatic\.com)$/.test(url.hostname))throw Error();
        const audio=node('audio','listen-player');audio.controls=true;audio.preload='none';audio.src=url.href;
        audio.addEventListener('timeupdate',()=>{if(audio.currentTime>=30&&audio.duration>30.25){audio.pause();audio.currentTime=0;if(queue)advance(1);}});
        openDock(song,audio);return;
      }catch{/* Only catalog preview hosts are accepted. */}
    }
    if(song.audio_path){const audio=node('audio','listen-player');audio.controls=true;audio.preload='metadata';audio.src=publicFile('tracks',song.audio_path);openDock(song,audio);return;}
    // Stop the preceding media before waiting for a catalog response. Closing
    // or choosing a newer work invalidates this request through the generation.
    window.AilleursMusicPlayback?.pauseAll?.();
    const checking=node('p','listen-note',tr('正在寻找相符的 Apple Music 试听…','Finding a matching Apple Music preview…'));
    openDock(song,checking);
    {
      const candidates=await previewCandidates(song);if(playbackRequest!==playbackGeneration)return;
      const match=candidates.find(row=>normalize(row.trackName)===normalize(title)&&artist&&normalize(row.artistName)===normalize(artist));
      if(match){const audio=node('audio','listen-player');audio.controls=true;audio.preload='none';audio.src=match.previewUrl;audio.addEventListener('timeupdate',()=>{if(audio.currentTime>=30&&audio.duration>30.25){audio.pause();audio.currentTime=0;if(queue)advance(1);}});openDock({...song,source_url:match.trackViewUrl||song.source_url,previewUrl:match.previewUrl},audio);return;}
    }
    if(playbackRequest!==playbackGeneration)return;
    const unavailable=node('div','listen-preview-unavailable');
    unavailable.setAttribute('role','status');unavailable.append(node('p','listen-note',tr('未找到歌名与歌手相符的试听。没有自动切换 YouTube。','No preview matching this title and artist is available. YouTube was not started.')));
    const video=node('button','',tr('选择 YouTube 完整视频','Choose a full video on YouTube'));video.type='button';video.addEventListener('click',()=>fullVideo(song));unavailable.append(video,searchLinks(title,artist));
    openDock(song,unavailable);
  }
  function fullVideo(song,options={}){return open({...song,playback_mode:'video'},false,options);}
  async function fullAlbum(print){
    const request=++playbackGeneration;queue=null;
    const checking=node('p','listen-note',tr('正在读取这张专辑的曲目…','Loading this album’s tracks…'));
    openDock({...print,source_url:print.source},checking);
    const albumId=String(print.source||'').match(/\/(\d+)(?:[?/#]|$)/)?.[1];
    const album=albumId?await window.AilleursCatalog?.album(albumId):null;
    if(request!==playbackGeneration)return;
    if(!album?.tracks?.length){checking.textContent=tr('无法读取这个发行版本的曲目。请打开作品详情核对版本。','The track list for this edition is unavailable. Open its details to check the release.');return;}
    return fullVideo({title:album.title,artist:album.artist,album:album.title,source_url:album.source,share_type:'album',tracks:album.tracks,print},{continuous:true});
  }
  function coverPlay(title,play){
    const button=node('button','cover-play-action');button.type='button';button.setAttribute('aria-label','Play on YouTube: '+title);button.title='Play on YouTube';
    const icon=node('span','','▶');icon.setAttribute('aria-hidden','true');button.append(icon,node('small','','YouTube'));
    button.addEventListener('click',event=>{event.stopPropagation();play();});return button;
  }
  function openSource(song){const player=playerFor(song?.source_url);if(!player)return false;queue=null;++playbackGeneration;openDock(song,player);return true;}
  function openVideo(song){
    const source=song?.video_url||song?.source_url;
    if(platform(source)==='YouTube')return fullVideo(song);
    if(!['YouTube','Bilibili'].includes(platform(source)))return;
    const player=playerFor(source);if(player){queue=null;++playbackGeneration;openDock({...song,source_url:source},player);}
  }
  dialog.addEventListener('close',()=>{body.querySelectorAll('audio').forEach(audio=>audio.pause());body.replaceChildren();});
  // Kept for older reading callers. Reparenting live media is never allowed.
  const attachTo=()=>{};
  new ResizeObserver(()=>document.documentElement.style.setProperty('--music-dock-height',dock.hidden?'0px':dock.getBoundingClientRect().height+'px')).observe(dock);
  window.DaytoneListen={attachTo,presentReader,open,fullVideo,fullAlbum,coverPlay,openVideo,openSource,playQueue,videoSearchUrl,videoSearchLink,preferredPlatform,setPreferredPlatform,preferredSearchLink,musicServiceLinks,canPlayHere,actionLabel};
})();
