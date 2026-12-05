/* The calendar is a usable daily index; the cinematic entrance remains an optional route. */
(() => {
  const app=window.DaytoneCommunity, host=document.getElementById('calendar-day-preview');
  const nav=document.getElementById('site-quick-nav');
  const preferences=document.getElementById('site-preferences');
  document.getElementById('preferences-account')?.addEventListener('click',()=>document.getElementById('account-button')?.click());
  preferences?.addEventListener('click',event=>{if(event.target.closest('button'))preferences.open=false;});
  document.addEventListener('click',event=>{if(preferences?.open&&!preferences.contains(event.target))preferences.open=false;});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&preferences?.open)preferences.open=false;});
  let request=0,period='month',monthCache=null,activeRoom='music';
  const roomCache=new Map(),roomPending=new Map();
  const rooms=[
    {key:'music',screen:'music-hub',number:'00',name:'Music',line:'Songs and charts.'},
    {key:'film',screen:'film-all',number:'01',name:'Film',line:'Films shared today.'},
    {key:'art',screen:'art-all',number:'02',name:'Art',line:'Art shared today.'},
    {key:'books',screen:'books-all',number:'03',name:'Books',line:'Books shared today.'},
    {key:'daily',screen:'daily-all',number:'04',name:'Daily Life',line:'Notes from today.'},
    {key:'news',screen:'welcome',number:'05',name:'News',line:'Recent stories and sources.'}
  ];
  // Curated source-linked discoveries are separate from members' daily shares.
  const filmPrints=[
    {src:'posters/caligari-1920.jpg',title:'The Cabinet of Dr. Caligari · 1920 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:The_Cabinet_of_Doctor_Caligari_Movie_poster.jpg'},
    {src:'posters/metropolis-1927.jpg',title:'Metropolis · 1927 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:Boris_Bilinski_-_Filmplakat_f%C3%BCr_Metropolis.jpg'},
    {src:'posters/the-general-1926.png',title:'The General · 1926 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:The_General_(1926)_-_Movie_Poster.png'},
    {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Gold_rush_poster.jpg/500px-Gold_rush_poster.jpg',title:'The Gold Rush · 1925 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:Gold_rush_poster.jpg'},
    {src:'https://upload.wikimedia.org/wikipedia/commons/2/27/Sunrise_-_A_Song_of_Two_Humans.jpg',title:'Sunrise: A Song of Two Humans · 1927 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:Sunrise_-_A_Song_of_Two_Humans.jpg'},
    {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Vertigomovie_restoration.jpg/500px-Vertigomovie_restoration.jpg',title:'Vertigo · 1958 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:Vertigomovie_restoration.jpg'},
    {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/The_Kid_%281921%29_poster.jpg/500px-The_Kid_%281921%29_poster.jpg',title:'The Kid · 1921 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:The_Kid_(1921)_poster.jpg'},
    {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/The_Passion_of_Joan_of_Arc_%281928%29_English_Poster_%28cropped%29.png/500px-The_Passion_of_Joan_of_Arc_%281928%29_English_Poster_%28cropped%29.png',title:'The Passion of Joan of Arc · 1928 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:The_Passion_of_Joan_of_Arc_(1928)_English_Poster_(cropped).png'},
    {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Vintage_Potemkin.jpg/500px-Vintage_Potemkin.jpg',title:'Battleship Potemkin · 1925 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:Vintage_Potemkin.jpg'},
    {src:'https://upload.wikimedia.org/wikipedia/commons/f/fa/Trip-to-moon-1902.jpg',title:'A Trip to the Moon · 1902 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:Trip-to-moon-1902.jpg'},
    {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Safety_last_poster.jpg/500px-Safety_last_poster.jpg',title:'Safety Last! · 1923 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:Safety_last_poster.jpg'},
    {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/The_Third_Man_%281949_American_theatrical_poster%29.jpg/500px-The_Third_Man_%281949_American_theatrical_poster%29.jpg',title:'The Third Man · 1949 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:The_Third_Man_(1949_American_theatrical_poster).jpg'},
    {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/The_Night_of_the_Hunter_%281955_poster%29.jpg/500px-The_Night_of_the_Hunter_%281955_poster%29.jpg',title:'The Night of the Hunter · 1955 poster',kind:'poster',source:'https://commons.wikimedia.org/wiki/File:The_Night_of_the_Hunter_(1955_poster).jpg'}
  ];
  const dayNumber=day=>Math.floor(Date.parse(day+'T12:00:00Z')/86400000);
  function editorialPrints(day,room){
    const pool=room==='music'?(window.AilleursMusicCovers||[]):room==='art'?(window.AilleursArtWorks||[]):room==='books'?(window.AilleursBookCovers||[]):filmPrints;
    if(!pool.length)return [];
    const dateOffset=dayNumber(day)-dayNumber('2026-11-18');
    // Four albums remain from the previous day; two enter the six-cover shelf.
    const stride=room==='music'?2:7;
    const start=((dateOffset*stride)%pool.length+pool.length)%pool.length;
    return Array.from({length:Math.min(6,pool.length)},(_,index)=>pool[(start+index)%pool.length]);
  }
  function showCornerPrints(head,day,shared=[]){
    if(!head)return;
    const corners=head.querySelector('.room-poster-corners');if(!corners)return;
    if(day<'2026-11-08'){corners.replaceChildren();return;}
    const unique=new Set(),items=[];
    for(const print of [...shared.slice(0,2),...editorialPrints(day,activeRoom)]){
      if(!print?.src||unique.has(print.src))continue;
      unique.add(print.src);items.push(print);if(items.length===3)break;
    }
    corners.replaceChildren();
    for(const print of items){
      const frame=node(print.source?'button':'span','room-poster-frame '+(print.kind||'still'));
      if(print.source){frame.type='button';frame.setAttribute('aria-label',print.title+' · open details');frame.addEventListener('click',()=>window.AilleursEditorial?.open(print,activeRoom));}
      const image=node('img');image.src=print.src;image.alt=print.title;image.loading='lazy';
      frame.append(image,node('span','room-print-caption',print.title));corners.append(frame);
    }
  }
  const layoutKey='daytone-display-mode';
  let layoutMode=localStorage.getItem(layoutKey)==='scenes'?'scenes':'edition';
  function setLayout(mode){
    layoutMode=mode==='scenes'?'scenes':'edition';
    document.body.dataset.layout=layoutMode;
    localStorage.setItem(layoutKey,layoutMode);
    document.querySelectorAll('[data-layout-choice]').forEach(button=>{
      const selected=button.dataset.layoutChoice===layoutMode;
      button.setAttribute('aria-pressed',String(selected));button.classList.toggle('selected',selected);
    });
  }
  document.querySelectorAll('[data-layout-choice]').forEach(button=>button.addEventListener('click',()=>setLayout(button.dataset.layoutChoice)));
  window.DaytoneSiteLayout={get:()=>layoutMode,set:setLayout};
  setLayout(layoutMode);
  const node=(tag,cls,content)=>el(tag,cls,content);
  const format=value=>new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(value+'T12:00:00Z'));
  function navigate(target){
    if(target==='music-hub')app.show('music-hub');
    else if(target==='playlists')window.DaytonePlaylists?.open();
    else app.show(target);
  }
  nav.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>navigate(button.dataset.go)));
  document.getElementById('jump-to-songs')?.addEventListener('click',()=>host.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}));
  function navState(screen){for(const button of nav.querySelectorAll('[data-go]')){
    const key=button.dataset.go;
    const active=screen===key;
    button.classList.toggle('active',active);if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
  }}
  function collectionButton(label,action,kind=''){
    const button=node('button','collection-link '+kind);button.type='button';button.textContent=label;
    button.addEventListener('click',action);return button;
  }
  function collectionItem(item){
    const row=node('article','collection-item'),kind=node('small','',item.kind),title=node('strong','',item.title),details=node('span','',item.details);
    const cover=node('button','collection-cover');cover.type='button';cover.title='Open '+item.title;
    cover.setAttribute('aria-label',cover.title);const imageUrl=item.cover;
    if(imageUrl){const image=node('img');image.src=imageUrl;image.alt='';image.loading='lazy';cover.append(image);}else cover.textContent=item.kind==='MUSIC'?'♫':'↗';
    const listen=()=>window.DaytoneListen?.fullVideo(item.raw);
    const discuss=()=>item.kind==='MUSIC'?discussSong(item.raw,item.raw.day):void app.openHomePostDiscussion(item.raw.id);
    cover.addEventListener('click',discuss);
    const copy=node('div','collection-item-copy');copy.append(kind,title,details);if(item.reason)copy.append(node('em','collection-item-reason',item.reason));copy.append(node('small','collection-item-action',item.kind==='MUSIC'?'Read & discuss ↗':'Open discussion ↗'));copy.addEventListener('click',discuss);copy.tabIndex=0;copy.setAttribute('role','button');copy.setAttribute('aria-label',(item.kind==='MUSIC'?'Discuss ':'Open ')+item.title);copy.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();discuss();}});
    row.append(cover,copy);if(item.kind==='MUSIC'){const media=node('div','collection-media-actions');const preview=collectionButton('30s',()=>window.DaytoneListen?.open({...item.raw,playback_mode:'preview'}));preview.setAttribute('aria-label','Apple Music preview: '+item.title);const video=collectionButton('YouTube',listen);video.setAttribute('aria-label','YouTube: '+item.title);media.append(preview,video);row.append(media);}return row;
  }
  let collectionRequest=0,libraryView='selection',libraryLayout='grid',collectionSearchSeed='';
  function openLibrary(view){libraryView=view;if(app.getScreen()==='explore')void renderCollection('explore');else app.show('explore');}
  window.DaytoneLibrary={openLikes(){openLibrary('likes');},openAll(){openLibrary('all');},openFollowing(){openLibrary('following');},openMine(){openLibrary('mine');}};
  async function renderCollection(screen){
    if(screen==='following'){openLibrary('following');return;}
    const current=++collectionRequest,following=libraryView==='following',root=document.getElementById('explore-content');
    root.replaceChildren(node('p','collection-status','Loading…'));
    if(libraryView==='selection'){
      root.replaceChildren();const tabs=node('div','library-tabs');
      for(const [key,label] of [['selection','Selected songs'],['likes','♡ Likes'],['following','Following'],['mine','Your shares'],['all','All shares']]){const button=collectionButton(label,()=>openLibrary(key));button.dataset.libraryTab=key;button.setAttribute('aria-pressed',String(key===libraryView));tabs.append(button);}root.append(tabs);
      const selection=node('section','library-selection');root.append(selection);await window.AilleursCatalog?.mount(selection,app.getDay());return;
    }
    if(!client){root.replaceChildren(node('p','collection-status','The shared collection is unavailable.'));return;}
    try{
      const [followed,groupResult,publicSongs,publicPosts,ownVotes]=await Promise.all([
        following&&user?client.from('user_chart_follows').select('genre').eq('user_id',user.id):{data:[],error:null},
        following&&user?client.from('music_groups').select('id,name').order('created_at',{ascending:false}):{data:[],error:null},
        fetchEveryRow(()=>client.from('songs').select('id,owner_id,day,title,artist,album,share_type,catalog_data,nickname,cover_path,audio_path,source_url,video_url,media_gallery,genres,genre,language,note,created_at').gte('day',window.AilleursLaunchDay).order('created_at',{ascending:false})),
        following?[]:fetchEveryRow(()=>client.from('posts').select('id,owner_id,day,category,title,creator,nickname,image_path,created_at').order('created_at',{ascending:false})),
        (libraryView==='likes'||following)&&user?fetchEveryRow(()=>client.from('song_votes').select('song_id').eq('user_id',user.id)):[]
      ]);
      if(followed.error)throw followed.error;
      if(groupResult.error)throw groupResult.error;
      if(current!==collectionRequest||app.getScreen()!==screen)return;
      root.replaceChildren();
      const tabs=node('div','library-tabs');
      for(const [key,label] of [['selection','Selected songs'],['likes','♡ Likes'],['following','Following'],['mine','Your shares'],['all','All shares']]){
        const button=collectionButton(label,()=>openLibrary(key));button.dataset.libraryTab=key;
        button.setAttribute('aria-pressed',String(key===libraryView));tabs.append(button);
      }
      root.append(tabs);
      if(following){
        const memberResult=user?await client.from('user_follows').select('followed_id').eq('follower_id',user.id):{data:[],error:null};
        if(memberResult.error)throw memberResult.error;
        if(current!==collectionRequest||app.getScreen()!==screen)return;
        const memberIds=new Set((memberResult.data||[]).map(row=>row.followed_id));
        const keys=new Set((followed.data||[]).map(row=>row.genre));
        const likedIds=new Set(ownVotes.map(vote=>vote.song_id));
        const likedSongs=publicSongs.filter(song=>likedIds.has(song.id));
        const normalizeArtist=value=>String(value||'').normalize('NFKC').toLocaleLowerCase().replace(/\b(feat\.?|ft\.?|featuring)\b.*$/i,'').replace(/[\s.,·&/()\[\]_-]+/g,'');
        const likedArtists=new Set(likedSongs.map(song=>normalizeArtist(song.artist)).filter(Boolean));
        const likedGenres=new Set(likedSongs.flatMap(song=>song.genres?.length?song.genres:[song.genre]).filter(Boolean));
        const likedWords=new Set(likedSongs.flatMap(song=>(String(song.note||'').toLocaleLowerCase().match(/[a-zà-ÿ]{4,}|[\p{Script=Han}]{2,}/gu)||[])));
        const coLiked=new Map();
        if(likedSongs.length){
          const likedVotes=await client.from('song_votes').select('user_id').in('song_id',likedSongs.slice(0,30).map(song=>song.id)).limit(1000);
          const peers=[...new Set((likedVotes.data||[]).map(vote=>vote.user_id).filter(id=>id&&id!==user?.id))].slice(0,60);
          if(peers.length){const peerVotes=await client.from('song_votes').select('song_id,user_id').in('user_id',peers).limit(1000);for(const vote of peerVotes.data||[])coLiked.set(vote.song_id,(coLiked.get(vote.song_id)||0)+1);}
        }
        if(current!==collectionRequest||app.getScreen()!==screen)return;
        const ranked=publicSongs.filter(song=>!likedIds.has(song.id)).map(song=>{
          const sameArtist=likedArtists.has(normalizeArtist(song.artist));
          const peers=coLiked.get(song.id)||0;
          const words=(String(song.note||'').toLocaleLowerCase().match(/[a-zà-ÿ]{4,}|[\p{Script=Han}]{2,}/gu)||[]).filter(word=>likedWords.has(word)).length;
          const genres=(song.genres?.length?song.genres:[song.genre]).filter(key=>likedGenres.has(key)).length;
          const score=(sameArtist?16:0)+Math.min(peers,3)*5+Math.min(words,3)*3+Math.min(genres,2);
          const reason=sameArtist?'More by an artist you like':peers?'Liked by people with similar picks':words?'Similar notes':genres?'From a chart you like':'';
          return {song,score,reason};
        }).filter(entry=>entry.score>=3).sort((a,b)=>b.score-a.score||b.song.created_at.localeCompare(a.song.created_at));
        const songKey=song=>String(song.title||'').normalize('NFKC').toLocaleLowerCase().replace(/\s+/g,' ').trim()+'|'+normalizeArtist(song.artist);
        const seenRecommendations=new Set(likedSongs.map(songKey));
        const recommendations=[];
        for(const entry of ranked){const key=songKey(entry.song);if(seenRecommendations.has(key))continue;seenRecommendations.add(key);recommendations.push(entry);if(recommendations.length===8)break;}
        const recommendedIds=new Set(recommendations.map(entry=>entry.song.id));
        if(recommendations.length){const section=node('div','collection-section');section.append(node('h2','','Recommended songs'));const list=node('div','collection-list');for(const {song,reason} of recommendations)list.append(collectionItem({kind:'MUSIC',title:song.title,details:[song.artist,song.nickname].filter(Boolean).join(' · '),cover:songCoverUrl(song),raw:song,reason}));section.append(list);root.append(section);}
        const intro=node('div','collection-section');intro.append(node('h2','','Your choices'));
        const choices=node('div','collection-categories');
        for(const key of keys)choices.append(collectionButton(musicGenreName(key)+' ↗',()=>app.openGenre(key)));
        for(const group of groupResult.data||[])choices.append(collectionButton(group.name+' · private ↗',()=>app.openGroup(group.id),'private'));
        if(!choices.childElementCount)intro.append(node('p','collection-status',user?'Follow a chart on Home, or join a private group.':'Log in to keep the charts and groups you follow.'));
        else intro.append(choices);
        intro.append(collectionButton('Choose music charts ↗',()=>app.show('music-hub'),'muted'));root.append(intro);
        if(memberIds.size){
          const people=node('div','collection-section');people.append(node('h2','','People you follow'));
          const buttons=node('div','collection-categories');
          for(const id of memberIds){const shared=publicSongs.find(song=>song.owner_id===id);buttons.append(collectionButton('@'+(shared?.nickname||'Member')+' ↗',()=>window.DaytoneSocial?.openProfile(id,shared?.nickname||'')));}
          people.append(buttons);root.append(people);
          const fromPeople=publicSongs.filter(song=>memberIds.has(song.owner_id));
          const feed=node('div','collection-section');feed.append(node('h2','','Shared by people you follow'));
          if(fromPeople.length){const list=node('div','collection-list');for(const song of fromPeople)list.append(collectionItem({kind:'MUSIC',title:song.title,details:[song.artist,song.nickname].filter(Boolean).join(' · '),cover:songCoverUrl(song),raw:song}));feed.append(list);}
          else feed.append(node('p','collection-status','Their new songs will appear here.'));
          root.append(feed);
        }
        const seenRecent=new Set(seenRecommendations);
        const recent=[];
        for(const song of publicSongs){const key=songKey(song);if(likedIds.has(song.id)||recommendedIds.has(song.id)||seenRecent.has(key)||![...keys].some(chart=>songInChart(song,chart)))continue;seenRecent.add(key);recent.push(song);if(recent.length===12)break;}
        const section=node('div','collection-section');section.append(node('h2','','New in your charts'));
        if(!recent.length)section.append(node('p','collection-status','New songs from followed charts will appear here.'));
        else {section.querySelector('h2').textContent='New near your likes and charts';const list=node('div','collection-list');recent.forEach(song=>list.append(collectionItem({kind:'MUSIC',title:song.title,details:[song.artist,song.nickname].filter(Boolean).join(' · '),cover:songCoverUrl(song),raw:song})));section.append(list);}
        root.append(section);
        return;
      }
      const items=[...publicSongs.map(song=>({kind:'MUSIC',title:song.title,details:[song.artist,song.nickname].filter(Boolean).join(' · '),cover:songCoverUrl(song),raw:song,date:song.created_at})),...publicPosts.map(post=>({kind:(post.category||'POST').toUpperCase(),title:post.title,details:[post.creator,post.nickname].filter(Boolean).join(' · '),cover:post.image_path?publicFile('images',post.image_path):'',raw:post,date:post.created_at}))].sort((a,b)=>b.date.localeCompare(a.date));
      if(current!==collectionRequest||app.getScreen()!==screen)return;
      const likedIds=new Set(ownVotes.map(vote=>vote.song_id));
      const latest=node('div','collection-section');
      const title=node('h2','',libraryView==='likes'?'Music you like':libraryView==='mine'?'Your shares':'All public shares');latest.append(title);
      const controls=node('div','collection-library-controls'),filters=node('div','collection-categories'),search=node('input','collection-search');
      const playAll=collectionButton('▷ Preview available · 30s',()=>{
        const visible=items.filter(item=>item.kind==='MUSIC'&&(libraryView==='all'||libraryView==='mine'&&user&&item.raw.owner_id===user.id||libraryView==='likes'&&likedIds.has(item.raw.id))&&matchesKind(item)&&(!search.value.trim()||[item.title,item.details].join(' ').toLocaleLowerCase().includes(search.value.trim().toLocaleLowerCase()))).map(item=>item.raw);
        if(!window.DaytoneListen?.playQueue(visible))toast('No in-site recordings in this list yet.');
      },'play-all');
      search.type='search';search.placeholder='Search titles and artists';search.setAttribute('aria-label','Search public shares');
      search.value=collectionSearchSeed;collectionSearchSeed='';
      let selected='ALL';const buttons=[];const matchesKind=item=>selected==='ALL'||selected==='SONG'&&item.kind==='MUSIC'&&item.raw.share_type!=='album'||selected==='ALBUM'&&item.kind==='MUSIC'&&item.raw.share_type==='album'||item.kind===selected;
      const list=node('div','collection-list library-grid');
      const update=()=>{
        const term=search.value.trim().toLocaleLowerCase();
        const shown=items.filter(item=>(libraryView==='all'||(libraryView==='mine'&&user&&item.raw.owner_id===user.id)||(libraryView==='likes'&&item.kind==='MUSIC'&&likedIds.has(item.raw.id)))&&matchesKind(item)&&(!term||[item.title,item.details,item.kind].join(' ').toLocaleLowerCase().includes(term)));
        title.textContent=libraryView==='likes'?'Music you like':libraryView==='mine'?'Your shares':'All public shares';
        filters.hidden=libraryView==='likes';
        list.classList.toggle('library-grid',libraryLayout==='grid');list.classList.toggle('library-list',libraryLayout==='list');
        list.replaceChildren();
        if(!shown.length)list.append(node('p','collection-status',libraryView==='likes'?(user?'Heart a song to keep it here.':'Log in to keep songs you like.'):libraryView==='mine'?(user?'Your posts will appear here.':'Log in to see your posts.'):'No matching shares.'));
        else shown.forEach(item=>list.append(collectionItem(item)));
        playAll.hidden=!shown.some(item=>item.kind==='MUSIC'&&window.DaytoneListen?.canPlayHere(item.raw));
        buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===selected)));
      };
      for(const [key,label] of [['ALL','All'],['SONG','Songs'],['ALBUM','Albums'],['FILM','Film'],['ART','Art'],['BOOKS','Books'],['DAILY','Daily Life'],['FORUM','Forum']]){
        const button=collectionButton(label,()=>{selected=key;update();});button.dataset.filter=key;buttons.push(button);filters.append(button);
      }
      filters.append(collectionButton('Playlists ↗',()=>navigate('playlists'),'muted'));
      const layouts=node('div','library-view-controls');
      for(const [key,label] of [['grid','▦'],['list','☷']]){const button=collectionButton(label,()=>{libraryLayout=key;update();});button.title=key==='grid'?'Grid view':'List view';button.setAttribute('aria-label',button.title);layouts.append(button);}
      search.addEventListener('input',update);controls.append(filters,layouts,search,playAll);latest.append(controls,list);update();
      root.append(latest);
    }catch(error){console.warn('Collection load failed',JSON.stringify(error));if(current===collectionRequest)root.replaceChildren(node('p','collection-status','Could not load this collection. Please try again.'));}
  }
  function discussSong(song){app.openMusicDiscussion(song);}
  function songRow(song,rank,count,day,voteUsers){
    const row=node('article','day-preview-row'),art=node('button','day-preview-art');
    art.type='button';art.classList.add(window.DaytoneListen?.canPlayHere(song)?'can-play':'find-only');art.title=window.DaytoneListen?.actionLabel(song)||'Find '+song.title;art.setAttribute('aria-label',art.title);
    art.classList.remove('can-play','find-only');art.title='Read '+song.title;art.setAttribute('aria-label',art.title);
    art.addEventListener('click',()=>discussSong(song,day));
    const coverUrl=songCoverUrl(song);art.dataset.artworkSong=song.id;art.dataset.artworkPending=String(!coverUrl);if(coverUrl){const image=node('img');image.src=coverUrl;image.alt='';image.loading='lazy';art.append(image);}else art.textContent='♫';
    const open=node('button','day-preview-open');open.type='button';open.append(node('small','',String(rank).padStart(2,'0')),node('strong','',song.title),node('span','',[song.artist,song.nickname].filter(Boolean).join(' · ')));
    open.setAttribute('aria-label','Read '+song.title+' shared by '+(song.nickname||song.artist||'a member'));
    open.append(node('em','music-work-kind',song.share_type==='album'?'Album':'Song'));
    open.addEventListener('click',()=>discussSong(song,day));
    const actions=node('div','day-preview-row-actions');
    const chosen=Boolean(user&&voteUsers?.get(song.id)?.has(user.id));
    const vote=node('button','day-preview-action day-preview-vote'+(chosen?' chosen':''),(chosen?'♥ ':'♡ ')+count);
    vote.type='button';vote.title=chosen?'Remove your vote':'Support this song';vote.setAttribute('aria-label',(chosen?'Remove your vote for ':'Support ')+song.title);vote.setAttribute('aria-pressed',String(chosen));
    vote.addEventListener('click',()=>void voteForSong(song.id,chosen));
    const discuss=node('button','day-preview-action day-preview-discuss');discuss.type='button';discuss.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v11H9l-5 3v-14Z"/><path d="M8 10.5h8"/></svg>';discuss.title='Discuss '+song.title;discuss.setAttribute('aria-label','Discuss '+song.title);discuss.addEventListener('click',()=>discussSong(song,day));
    const copy=node('button','paper-copy');copy.type='button';copy.title='Copy song title';copy.setAttribute('aria-label','Copy song title');const icon=node('span','paper-copy-icon');icon.setAttribute('aria-hidden','true');copy.append(icon);copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(song.title);toast('Copied: '+song.title);}catch{toast('Select the title to copy it.');}});
    if(window.DaytoneListen?.canPlayHere(song)){const play=node('button','day-preview-action shared-song-play','▷ 30s');play.type='button';play.setAttribute('aria-label','Apple Music 30-second preview: '+song.title);play.addEventListener('click',()=>window.DaytoneListen.open(song));actions.append(play);}
    actions.append(vote,discuss);
    const videoLinks=node('span','day-preview-video-links');
    videoLinks.append(window.DaytoneListen.videoSearchLink('youtube',song),window.DaytoneListen.videoSearchLink('bilibili',song),window.DaytoneListen.musicServiceLinks(song));
    videoLinks.append(copy);
    const more=node('details','song-platform-menu'),moreLabel=node('summary','','•••');moreLabel.setAttribute('aria-label','More options for '+song.title);more.append(moreLabel,videoLinks);actions.append(more);
    const discover=node('button','day-preview-discover','Related songs');discover.type='button';discover.title='More by this artist and related songs';discover.addEventListener('click',()=>discussSong(song,day));videoLinks.append(discover);
    const sleeve=node('div','day-preview-cover');sleeve.append(art,window.DaytoneListen.coverPlay(song.title,()=>window.DaytoneListen.fullVideo(song)));
    row.append(sleeve,open,actions);return row;
  }
  function renderGallery(host,rows,counts,day){
    host.replaceChildren();const heading=node('div','edition-gallery-head');heading.append(node('div','', ''));
    heading.firstChild.append(node('small','','MUSIC / TODAY'),node('h3','','Songs on display'));
    const all=node('button','','Explore the full gallery ↗');all.type='button';all.addEventListener('click',()=>{app.setDay(day);app.show('music');});heading.append(all);host.append(heading);
    if(!rows.length){host.append(node('p','day-preview-empty','No songs shared on this date yet.'));return;}
    const wall=node('div','edition-gallery-wall');
    rows.slice(0,3).forEach((song,index)=>{
      const card=node('article','edition-gallery-card'+(index===0?' lead':''));
      const scene=node('img','edition-gallery-scene');scene.src=['music-2.png','music-1.png','music-3.png'][index];scene.alt='';scene.loading='lazy';card.append(scene);
      const cover=node('button','edition-gallery-cover');cover.type='button';cover.setAttribute('aria-label','Read '+song.title);cover.title=cover.getAttribute('aria-label');
      const coverUrl=songCoverUrl(song);if(coverUrl){const image=node('img');image.src=coverUrl;image.alt='';image.loading='lazy';cover.append(image);}else cover.append(node('span','','♫'));
      cover.addEventListener('click',()=>discussSong(song,day));const sleeve=node('div','edition-gallery-sleeve');sleeve.append(cover,window.DaytoneListen.coverPlay(song.title,()=>window.DaytoneListen.fullVideo(song)));card.append(sleeve);
      const videoLinks=node('div','edition-gallery-video-links');
      videoLinks.append(window.DaytoneListen.videoSearchLink('youtube',song),window.DaytoneListen.videoSearchLink('bilibili',song),window.DaytoneListen.musicServiceLinks(song));card.append(videoLinks);
      const caption=node('div','edition-gallery-caption');caption.append(node('small','',String(index+1).padStart(2,'0')+' / '+(counts.get(song.id)||0)+((counts.get(song.id)||0)===1?' vote':' votes')),node('h4','',song.title),node('p','',[song.artist,song.nickname].filter(Boolean).join(' · ')));
      const discuss=node('button','edition-gallery-discuss','Discuss ↗');discuss.type='button';discuss.addEventListener('click',()=>discussSong(song,day));caption.append(discuss);card.append(caption);wall.append(card);
    });host.append(wall);
  }
  function selectRoom(key){
    if(!rooms.some(room=>room.key===key)||key===activeRoom)return;
    const direction=rooms.findIndex(room=>room.key===key)>rooms.findIndex(room=>room.key===activeRoom)?'next':'previous';
    const change=()=>{
      activeRoom=key;document.body.dataset.activeRoom=key;
      const jump=document.getElementById('jump-to-songs');if(jump)jump.textContent='See '+rooms.find(room=>room.key===key).name+' ↓';
      const introduction=document.querySelector('.welcome-heading>p:last-of-type');if(introduction)introduction.textContent='Choose a date, then browse what people shared.';
      void render();
    };
    change();
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    host.dataset.roomMotion=direction;
    clearTimeout(selectRoom.motionTimer);
    selectRoom.motionTimer=setTimeout(()=>delete host.dataset.roomMotion,360);
  }
  function stepRoom(direction){const index=rooms.findIndex(room=>room.key===activeRoom);selectRoom(rooms[(index+direction+rooms.length)%rooms.length].key);}
  function roomShelf(day){
    const shelf=node('section','room-shelf room-switcher'),head=node('div','room-shelf-head');
    head.append(node('div','', ''));head.firstChild.append(node('small','','AILLEURS / SPACES'),node('h3','','Browse the spaces'),node('span','room-swipe-hint','Swipe left or right to change spaces.'));
    const controls=node('div','room-shelf-controls'),previous=node('button','','←'),next=node('button','','→');
    previous.type=next.type='button';previous.setAttribute('aria-label','Previous room');next.setAttribute('aria-label','Next room');controls.append(previous,next);head.append(controls);shelf.append(head);
    const track=node('div','room-shelf-track');track.setAttribute('aria-label','Choose a room');
    for(const room of rooms){const card=node('button','room-shelf-card '+(room.key==='news'?'room-news':room.screen)+(room.key===activeRoom?' selected':''));card.type='button';card.setAttribute('aria-pressed',String(room.key===activeRoom));card.append(node('small','',room.number+' / AILLEURS'),node('strong','',room.name),node('span','',room.line),node('em','',room.key===activeRoom?'In this room':'Show this room ↗'));card.addEventListener('click',()=>selectRoom(room.key));track.append(card);}shelf.append(track);
    previous.addEventListener('click',()=>stepRoom(-1));next.addEventListener('click',()=>stepRoom(1));
    if(day>='2026-11-08'&&['music','film','art','books'].includes(activeRoom)){
      const section=node('section','room-daily-prints '+activeRoom);
      const heading=node('div','room-daily-prints-heading');
      const isZh=window.DaytoneLanguage?.get()==='zh';
      const dateLabel=isZh?`${day.slice(0,4)}年${Number(day.slice(5,7))}月${Number(day.slice(8))}日`:format(day);
      const labels={music:['六张专辑','SIX ALBUMS','专辑封面','Album covers'],film:['六部电影','SIX FILMS','海报与剧照','Posters & frames'],art:['六件艺术作品','SIX ARTWORKS','馆藏作品','Museum works'],books:['六本书','SIX BOOKS','书籍封面','Book covers']};
      const [zhTitle,enTitle,zhDetail,enDetail]=labels[activeRoom];
      heading.append(node('small','',isZh?dateLabel+' · '+zhTitle:enTitle+' / '+dateLabel),node('span','',isZh?zhDetail:enDetail));
      const list=node('div','room-daily-prints-list');
      for(const [index,print] of editorialPrints(day,activeRoom).entries()){
        const music=activeRoom==='music',card=node(music?'article':'button','room-daily-print '+(print.kind||'album'));
        const read=music?node('button','room-daily-print-open'):card;read.type='button';read.addEventListener('click',()=>window.AilleursEditorial?.open(print,activeRoom));
        read.setAttribute('aria-label',(index+1)+' of 6: '+print.title+(print.artist?' by '+print.artist:'')+' · '+(isZh?'查看站内详情':'Open details here'));
        const image=node('img');image.src=print.src;image.alt='';image.loading=index<3?'eager':'lazy';image.decoding='async';
        const caption=node('span','room-daily-print-caption');caption.append(node('strong','',print.title),node('small','',print.artist||(activeRoom==='film'?(isZh?'电影图像':'Film image'):(isZh?'馆藏资料':'Museum record'))));
        caption.append(node('em','',isZh?'查看详情':'View details'));
        if(activeRoom==='music'&&index>=4)caption.append(node('small','room-daily-new',isZh?'今日加入':'NEW TODAY'));
        if(music){const sleeve=node('div','room-daily-print-sleeve');read.append(image);sleeve.append(read,window.DaytoneListen.coverPlay(print.title,()=>window.DaytoneListen.fullAlbum(print)));card.append(sleeve,caption);caption.addEventListener('click',()=>read.click());}
        else card.append(image,caption);list.append(card);
      }
      section.id=activeRoom==='music'?'music-albums':'';
      if(activeRoom==='music'){section.tabIndex=-1;heading.firstChild.textContent=isZh?'今日专辑 · '+dateLabel:'Albums / '+dateLabel;heading.lastChild.remove();}
      section.append(heading,list);shelf.append(section);
    }
    return shelf;
  }
  function previewFrame(day){
    host.replaceChildren();host.dataset.room=activeRoom;host.classList.toggle('music-index',activeRoom==='music');
    const shelf=roomShelf(day);host.append(shelf);
    requestAnimationFrame(()=>{const strip=host.querySelector('.room-shelf-track'),selected=strip?.querySelector('.selected');if(strip&&selected)strip.scrollLeft=selected.offsetLeft-strip.offsetLeft-(strip.clientWidth-selected.clientWidth)/2;});
    if(activeRoom==='news'){const roomContent=node('section','room-content');host.append(roomContent);return {roomContent};}
    if(activeRoom==='music'){
      const zh=window.DaytoneLanguage?.get()==='zh';
      const navigation=node('nav','music-section-nav');navigation.setAttribute('aria-label',zh?'音乐页导航':'Music sections');
      for(const [id,label] of [['music-albums',zh?'专辑':'Albums'],['music-shares',zh?'大家的分享':'Shared music']]){const link=node('a','',label);link.href='#'+id;link.addEventListener('click',event=>{event.preventDefault();const target=document.getElementById(id);if(!target)return;target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});target.focus({preventScroll:true});});navigation.append(link);}
      const share=node('button','music-share-primary',zh?'＋ 分享音乐':'＋ Share music');share.type='button';share.addEventListener('click',openUpload);navigation.append(share);
      shelf.querySelector('.room-shelf-track').after(navigation);
      const music=node('section','day-preview-section day-preview-main');music.id='music-shares';music.tabIndex=-1;
      const sectionHead=node('div','music-section-heading'),all=node('button','music-all-shares',zh?'查看全部':'All shares');all.type='button';all.addEventListener('click',()=>{app.setDay(day);app.show('music-all');});sectionHead.append(node('h3','',zh?'大家的分享':'Shared music'),all);music.append(sectionHead);host.append(music);
      const secondary=node('div','music-secondary'),chart=node('details','music-chart'),chartLabel=node('summary','',zh?'热门分享':'Popular shares'),periodic=node('section','day-preview-section day-preview-periodic');chart.append(chartLabel,periodic);
      const periodHead=node('div','period-head'),tabs=node('div','period-tabs');for(const [key,label] of [['month',zh?'月':'Month'],['week',zh?'周':'Week']]){const button=node('button',period===key?'active':'',label);button.type='button';button.setAttribute('aria-pressed',String(period===key));button.addEventListener('click',async()=>{period=key;await render();host.querySelector('.music-chart .period-tabs button[aria-pressed="true"]')?.focus({preventScroll:true});});tabs.append(button);}periodHead.append(tabs);periodic.append(periodHead);
      const gallery=node('section','edition-gallery'),archive=node('section','month-archive');gallery.hidden=true;secondary.append(chart,archive);host.append(gallery,secondary);
      return {music,periodic,gallery,archive};
    }
    const head=node('div','day-preview-head');
    head.append(node('div','', ''),node('small','',format(day)+' / A DAY TO SHARE'));
    head.firstChild.append(node('p','kicker','ON THE CALENDAR'),node('h2','', activeRoom==='music'?'Music on this day':rooms.find(room=>room.key===activeRoom).name+' on this day'));
    head.append(node('div','room-poster-corners'));showCornerPrints(head,day);
    host.append(head);
    if(activeRoom!=='music'){
      const roomContent=node('section','room-content');host.append(roomContent);return {roomContent};
    }
    const grid=node('div','day-preview-grid');
    const music=node('section','day-preview-section day-preview-main'),periodic=node('section','day-preview-section day-preview-periodic');
    music.append(node('h3','','Top 5 on this date'));const periodHead=node('div','period-head');periodHead.append(node('h3','','Popular songs'));const tabs=node('div','period-tabs');for(const [key,label] of [['month','Month'],['week','Week']]){const button=node('button',period===key?'active':'',label);button.type='button';button.setAttribute('aria-pressed',String(period===key));button.addEventListener('click',()=>{period=key;void render();});tabs.append(button);}periodHead.append(tabs);periodic.append(periodHead);
    grid.append(music,periodic);host.append(grid);const gallery=node('section','edition-gallery'),archive=node('section','month-archive');host.append(gallery,archive);return {music,periodic,gallery,archive};
  }
  function boundaries(day){const date=new Date(day+'T12:00:00Z'),monday=new Date(date);monday.setUTCDate(date.getUTCDate()-((date.getUTCDay()+6)%7));return {start:day.slice(0,7)+'-01',end:new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,1)).toISOString().slice(0,10),weekStart:monday.toISOString().slice(0,10),weekEnd:new Date(monday.getTime()+7*86400000).toISOString().slice(0,10)};}
  async function loadMonth(day){const {start,end}=boundaries(day);if(monthCache?.key===start&&Date.now()-monthCache.at<120000)return monthCache;const songs=await fetchEveryRow(()=>client.from('songs').select('id,day,title,artist,album,share_type,catalog_data,nickname,cover_path,audio_path,source_url,video_url,media_gallery,created_at').gte('day',start<window.AilleursLaunchDay?window.AilleursLaunchDay:start).lt('day',end).order('day',{ascending:false}).order('created_at',{ascending:false}));const counts=new Map(),voteUsers=new Map();for(let i=0;i<songs.length;i+=100){const votes=await fetchEveryRow(()=>client.from('song_votes').select('song_id,user_id').in('song_id',songs.slice(i,i+100).map(item=>item.id)));for(const vote of votes){counts.set(vote.song_id,(counts.get(vote.song_id)||0)+1);if(!voteUsers.has(vote.song_id))voteUsers.set(vote.song_id,new Set());voteUsers.get(vote.song_id).add(vote.user_id);}}monthCache={key:start,at:Date.now(),songs,counts,voteUsers};return monthCache;}
  function ranked(rows,counts){return [...rows].sort((a,b)=>(counts.get(b.id)||0)-(counts.get(a.id)||0)||b.created_at.localeCompare(a.created_at));}
  function periodRank(rows,counts,voteUsers){const map=new Map();for(const song of rows){const key=((song.share_type||'song')+'|'+song.title+'|'+(song.artist||'')).normalize('NFKC').toLocaleLowerCase().replace(/\s+/g,' ').trim(),votes=counts.get(song.id)||0,entry=map.get(key);if(!entry)map.set(key,{song,supporters:new Set(voteUsers.get(song.id)||[])});else{for(const uid of voteUsers.get(song.id)||[])entry.supporters.add(uid);if(votes>(counts.get(entry.song.id)||0))entry.song=song;}}return [...map.values()].map(entry=>({...entry,votes:entry.supporters.size})).sort((a,b)=>b.votes-a.votes||b.song.created_at.localeCompare(a.song.created_at));}
  function renderArchive(host,songs,counts,voteUsers,day){host.replaceChildren();host.append(node('p','kicker','MUSIC / ARCHIVE'),node('h3','',new Intl.DateTimeFormat('en-US',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(day+'T12:00:00Z'))),node('p','period-caption','Open a date to see the songs shared that day.'));const days=new Map();for(const song of songs){if(!days.has(song.day))days.set(song.day,[]);days.get(song.day).push(song);}if(!days.size){host.append(node('p','day-preview-empty','No songs shared this month yet.'));return;}for(const [date,items] of [...days].sort((a,b)=>b[0].localeCompare(a[0]))){const details=node('details','month-day');const summary=node('summary');summary.append(node('span','',format(date)),node('small','',items.length+' '+(items.length===1?'share':'shares')+' ↗'));details.append(summary);const list=node('div','month-day-list');ranked(items,counts).forEach((song,i)=>list.append(songRow(song,i+1,counts.get(song.id)||0,date,voteUsers)));details.append(list);host.append(details);}}
  function getRoomPosts(room,day){
    const key=room+'|'+day,cached=roomCache.get(key);
    if(cached&&Date.now()-cached.at<90000)return Promise.resolve(cached.rows);
    if(roomPending.has(key))return roomPending.get(key);
    const pending=fetchEveryRow(()=>client.from('posts').select('id,day,category,title,creator,body,nickname,image_path,created_at').eq('category',room).eq('day',day).order('created_at',{ascending:false}))
      .then(rows=>{roomCache.set(key,{rows,at:Date.now()});return rows;}).finally(()=>roomPending.delete(key));
    roomPending.set(key,pending);return pending;
  }
  async function renderRoomContent(host,day,room,current){
    const title=rooms.find(item=>item.key===room).name;
    const cached=roomCache.get(room+'|'+day);
    if(!cached)host.append(node('p','day-preview-loading','Loading '+title+'…'));
    try{
      const posts=cached&&Date.now()-cached.at<90000?cached.rows:await getRoomPosts(room,day);
      if(current!==request||room!==activeRoom||day!==app.getDay())return;
      showCornerPrints(host.parentElement?.querySelector('.day-preview-head'),day,posts.filter(post=>post.image_path).map(post=>({src:publicFile('images',post.image_path),title:post.title+' · shared image',kind:'shared'})));
      host.replaceChildren();
      const intro=node('div','room-content-intro');intro.append(node('p','kicker',room==='forum'?'FORUM / DISCUSSION':title.toUpperCase()+' / SHARED'),node('h3','',room==='forum'?'Discussions on this date':title+' on this date'));host.append(intro);
      if(!posts.length)host.append(node('p','day-preview-empty',room==='forum'?'No discussions started on this date.':'No '+title.toLowerCase()+' shared on this date.'));
      const list=node('div','room-content-list');posts.forEach(post=>{
        const card=node('article','room-content-card'),open=node('button','room-content-open');open.type='button';open.setAttribute('aria-label','Open '+post.title);
        if(post.image_path){const image=node('img','room-content-image');image.src=publicFile('images',post.image_path);image.alt='';image.loading='lazy';open.append(image);}
        const copy=node('div','room-content-copy');copy.append(node('small','',new Date(post.created_at).toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})+' / @'+post.nickname),node('h4','',post.title));if(post.creator)copy.append(node('p','',post.creator));if(post.body)copy.append(node('p','',post.body.length>180?post.body.slice(0,180)+'…':post.body));open.append(copy);open.addEventListener('click',()=>void app.openHomePostDiscussion(post.id));card.append(open);list.append(card);
      });host.append(list);
      const actions=node('div','day-preview-actions'),all=node('button','','Open '+title+' ↗'),post=node('button','','＋ Share in '+title);all.type=post.type='button';all.addEventListener('click',()=>{app.setDay(day);app.show(room==='forum'?'forum-all':room+'-all');});post.addEventListener('click',()=>{app.show(room==='forum'?'forum-all':room+'-all');document.getElementById('generic-post')?.click();});actions.append(all,post);host.append(actions);
      const next=rooms[(rooms.findIndex(item=>item.key===room)+1)%rooms.length];if(next.key!=='music')setTimeout(()=>{if(client)void getRoomPosts(next.key,day).catch(()=>{});},250);
    }catch(error){if(current!==request)return;host.replaceChildren(node('p','day-preview-empty','Could not load '+title+'. Please try again.'));}
  }
  async function render(){
    const chartOpen=Boolean(host.querySelector('.music-chart[open]'));
    const openArchiveDates=new Set([...host.querySelectorAll('.month-day[open] summary span')].map(item=>item.textContent));
    const current=++request,day=app.getDay(),{music,periodic,gallery,archive,roomContent}=previewFrame(day);
    const chart=host.querySelector('.music-chart');if(chart)chart.open=chartOpen;
    if(roomContent){if(activeRoom==='news')window.AilleursNews?.render(roomContent);else if(client)void renderRoomContent(roomContent,day,activeRoom,current);else roomContent.append(node('p','day-preview-empty','The shared database is unavailable.'));return;}
    music.append(node('p','day-preview-loading','Loading today’s music…'));periodic.append(node('p','day-preview-loading','Loading the chart…'));archive.append(node('p','day-preview-loading','Opening the month…'));
    if(!client){music.append(node('p','','The shared database is unavailable.'));return;}
    try{
      const {songs,counts,voteUsers}=await loadMonth(day);
      if(current!==request||day!==app.getDay())return;
      music.querySelector('.day-preview-loading')?.remove();periodic.querySelector('.day-preview-loading')?.remove();
      const todayRows=ranked(songs.filter(song=>song.day===day),counts).slice(0,5);
      const coverRows=[...todayRows,...songs.filter(song=>song.day!==day).sort((a,b)=>Math.abs(dayNumber(a.day)-dayNumber(day))-Math.abs(dayNumber(b.day)-dayNumber(day)))];
      showCornerPrints(host.querySelector('.day-preview-head'),day,coverRows.filter(song=>song.cover_path).map(song=>({src:songCoverUrl(song),title:song.title+' · '+(song.artist||'shared album cover'),kind:'album'})));
      if(!todayRows.length)music.append(node('p','day-preview-empty',day<window.AilleursLaunchDay?'No public songs for this day.':'No songs yet. Share the first one.'));
      else todayRows.forEach((song,i)=>music.append(songRow(song,i+1,counts.get(song.id)||0,day,voteUsers)));
      gallery.hidden=true;
      if(todayRows.filter(song=>window.DaytoneListen?.canPlayHere(song)).length>1){const musicActions=node('div','day-preview-actions'),playToday=node('button','play-available','▷ Preview shared songs · 30s');playToday.type='button';playToday.addEventListener('click',()=>window.DaytoneListen?.playQueue(todayRows));musicActions.append(playToday);music.append(musicActions);}
      const {weekStart,weekEnd}=boundaries(day),periodRows=songs.filter(song=>period==='month'||song.day>=weekStart&&song.day<weekEnd),leaders=periodRank(periodRows,counts,voteUsers).slice(0,5);
      periodic.append(node('p','period-caption',period==='month'?'Most supported songs shared this month.':'Most supported songs shared this week.'));
      if(!leaders.length)periodic.append(node('p','day-preview-empty','The chart is waiting for its first song.'));
      else leaders.forEach((item,i)=>periodic.append(songRow(item.song,i+1,counts.get(item.song.id)||0,item.song.day,voteUsers)));
      if(leaders.filter(item=>window.DaytoneListen?.canPlayHere(item.song)).length>1){const playChart=node('button','play-available','▷ Preview available · 30s');playChart.type='button';playChart.addEventListener('click',()=>window.DaytoneListen?.playQueue(leaders.map(item=>item.song)));periodic.append(playChart);}
      renderArchive(archive,songs,counts,voteUsers,day);
      for(const summary of archive.querySelectorAll('.month-day summary'))if(openArchiveDates.has(summary.querySelector('span')?.textContent))summary.parentElement.open=true;
      setTimeout(()=>{if(client)void getRoomPosts('film',day).catch(()=>{});},300);
    }catch(error){if(current!==request)return;music.querySelector('.day-preview-loading')?.remove();periodic.querySelector('.day-preview-loading')?.remove();archive.replaceChildren();music.append(node('p','day-preview-empty','Could not load this month. Please try again.'));}
  }
  window.addEventListener('daytone:calendar-day',()=>void render());
  window.addEventListener('daytone:language',()=>{if(app.getScreen()==='welcome')void render();});
  window.addEventListener('daytone:screen-changed',event=>{navState(event.detail.screen);if(event.detail.screen==='welcome')void render();else if(['following','explore'].includes(event.detail.screen))void renderCollection(event.detail.screen);else roomCache.clear();});
  window.addEventListener('daytone:day',()=>{if(app.getScreen()==='explore'&&libraryView==='selection')void renderCollection('explore');});
  window.addEventListener('daytone:songs-loaded',()=>{monthCache=null;if(app.getScreen()==='welcome')void render();else if(app.getScreen()==='explore'&&libraryView!=='selection')void renderCollection('explore');});
  window.addEventListener('daytone:posts-changed',()=>{roomCache.clear();if(app.getScreen()==='welcome')void render();else if(app.getScreen()==='explore'&&libraryView!=='selection')void renderCollection('explore');});
  window.addEventListener('daytone:forum-edited',()=>{roomCache.clear();if(app.getScreen()==='welcome')void render();else if(app.getScreen()==='explore'&&libraryView!=='selection')void renderCollection('explore');});
  let lastFocusRefresh=0;
  const refreshOnReturn=()=>{if(document.hidden||Date.now()-lastFocusRefresh<15000)return;lastFocusRefresh=Date.now();monthCache=null;roomCache.clear();const screen=app.getScreen();if(screen==='welcome')void render();else if(screen==='explore'&&libraryView!=='selection')void renderCollection('explore');};
  window.addEventListener('focus',refreshOnReturn);
  document.addEventListener('visibilitychange',refreshOnReturn);
  let liveDate=today();
  const refreshDate=()=>{const next=today();if(next===liveDate)return;const followToday=app.getDay()===liveDate;liveDate=next;if(followToday)app.setDay(next);};
  setInterval(refreshDate,60000);
  window.addEventListener('focus',refreshDate);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDate();});
  let gestureAmount=0,gestureTimer=0,gestureLockedUntil=0;
  const gestureSurface=document.getElementById('welcome');
  const gestureExcluded='input,select,textarea,summary,dialog,.room-shelf-track,.calendar-follow-controls,[contenteditable],audio,video,iframe';
  gestureSurface.addEventListener('wheel',event=>{
    if(app.getScreen()!=='welcome'||event.ctrlKey||event.metaKey||event.shiftKey||!(event.target instanceof Element)||event.target.closest(gestureExcluded))return;
    // Only a deliberate two-finger horizontal gesture over the daily spread changes spaces.
    // Leave vertical scrolling and the category strip to the browser.
    const x=event.deltaX*(event.deltaMode===1?16:1),y=event.deltaY*(event.deltaMode===1?16:1);
    if(Math.abs(x)<8||Math.abs(x)<Math.abs(y)*1.6){gestureAmount=0;return;}
    event.preventDefault();
    if(Date.now()<gestureLockedUntil)return;
    gestureAmount+=x;clearTimeout(gestureTimer);
    gestureTimer=setTimeout(()=>gestureAmount=0,220);
    if(Math.abs(gestureAmount)<90)return;
    const direction=gestureAmount<0?1:-1;gestureAmount=0;gestureLockedUntil=Date.now()+760;
    stepRoom(direction);
  },{passive:false});
  let touchStart=null;
  gestureSurface.addEventListener('touchstart',event=>{const touch=event.touches[0];touchStart=touch&&event.target instanceof Element&&!event.target.closest(gestureExcluded)?{x:touch.clientX,y:touch.clientY}:null;},{passive:true});
  gestureSurface.addEventListener('touchend',event=>{if(!touchStart||app.getScreen()!=='welcome')return;const touch=event.changedTouches[0],dx=touch.clientX-touchStart.x,dy=touch.clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>110&&Math.abs(dx)>Math.abs(dy)*1.6)stepRoom(dx>0?1:-1);},{passive:true});
  document.body.dataset.activeRoom=activeRoom;
  window.AilleursRooms={select:selectRoom};
  navState(app.getScreen());if(app.getScreen()==='welcome')void render();else if(['following','explore'].includes(app.getScreen()))void renderCollection(app.getScreen());
})();
