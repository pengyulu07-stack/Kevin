/* Versioned per-share presentation. Saved tokens are validated, never re-recommended on read. */
(() => {
  'use strict';
  const RENDERER='share-reading-1', forms=new WeakMap();
  const ids=['imprint','cut-paper','night-screen','margin-notes','gallery'];
  const compositions=['offset-spread','collage','cinematic','marginalia','gallery'];
  const fonts=['Georgia, "Songti SC", serif','system-ui, sans-serif','Impact, "Arial Narrow", sans-serif','Helvetica, Arial, sans-serif','"Trebuchet MS", Arial, sans-serif'];
  const roles=['background','surface','text','muted','accent','line','control','onControl','focus','error'];
  const zh=()=>window.DaytoneLanguage?.get?.()==='zh',say=(cn,en)=>zh()?cn:en;
  const norm=v=>String(v||'').normalize('NFKC').toLowerCase().trim();
  const copy=v=>JSON.parse(JSON.stringify(v));
  const identity=d=>({provider:'apple',collectionId:String(d?.collectionId||''),trackId:String(d?.trackId||''),title:norm(d?.title),artist:norm(d?.artist)});
  const same=(a,b)=>['provider','collectionId','trackId','title','artist'].every(k=>a?.[k]===b?.[k]);
  const known=d=>!!(d?.title&&d?.artist&&/^\d{4,20}$/.test(String(d.trackId||d.collectionId||'')));
  function sanitize(value,catalog){
    try{
      if(!value||JSON.stringify(value).length>18000||value.schema!==1||value.renderer!==RENDERER||!known(catalog)||!same(value.identity,identity(catalog)))return null;
      const t=value.theme;if(!t||!ids.includes(t.id)||!Number.isInteger(t.version)||t.version<1||t.version>100||!compositions.includes(t.composition)||!fonts.includes(t.typography?.heading)||!fonts.includes(t.typography?.body))return null;
      const colors={};for(const role of roles){if(!/^#[0-9a-f]{6}$/i.test(t.colors?.[role]||''))return null;colors[role]=t.colors[role];}
      const typography={heading:t.typography.heading,body:t.typography.body,scale:Math.max(1.1,Math.min(1.6,Number(t.typography.scale)||1.25))};
      const theme={id:t.id,version:t.version,name:String(t.name||t.id).slice(0,80),composition:t.composition,colors,typography};
      if(!window.AilleursVisualEngine?.validate(theme).valid)return null;
      for(const [a,b]of [['muted','surface'],['accent','surface']])if(window.AilleursVisualEngine.contrast(colors[a],colors[b])<4.5)return null;
      if(!Number.isFinite(Date.parse(value.createdAt)))return null;
      return {schema:1,renderer:RENDERER,engine:String(value.engine||'').slice(0,40),createdAt:value.createdAt,identity:identity(catalog),theme,
        options:{density:value.options?.density==='compact'?'compact':'spacious',hideImage:value.options?.hideImage===true,motion:false},
        assets:{cover:'this_share_cover',gallery:'this_share_media_gallery'}};
    }catch{return null;}
  }
  function snapshot(theme,catalog,options={}){
    const v={schema:1,renderer:RENDERER,engine:window.AilleursVisualEngine.version,createdAt:new Date().toISOString(),identity:identity(catalog),theme:copy(theme),options};
    const result=sanitize(v,catalog);if(!result)throw Error(say('作品身份或设计未通过检查。','The work identity or design did not pass validation.'));return result;
  }
  let registry;
  const ready=fetch('VISUAL_THEME_REGISTRY.json',{signal:AbortSignal.timeout(6500)}).then(r=>{if(!r.ok)throw Error('theme registry unavailable');return r.json();}).then(r=>{registry=r;return r;}).catch(()=>null);
  function apply(host,song){
    if(!host)return null;host.classList.remove('share-design-applied');delete host.dataset.shareFamily;delete host.dataset.shareDensity;delete host.dataset.shareImage;delete host.dataset.shareRenderer;
    for(const role of roles)host.style.removeProperty('--share-'+role);host.style.removeProperty('--share-heading');host.style.removeProperty('--share-body');
    const value=sanitize(song?.catalog_data?.presentation,song?.catalog_data);if(!value)return null;
    host.classList.add('share-design-applied');host.dataset.shareRenderer=value.renderer;host.dataset.shareFamily=value.theme.id;host.dataset.shareDensity=value.options.density;host.dataset.shareImage=value.options.hideImage?'off':'on';
    for(const role of roles)host.style.setProperty('--share-'+role,value.theme.colors[role]);host.style.setProperty('--share-heading',value.theme.typography.heading);host.style.setProperty('--share-body',value.theme.typography.body);
    return value;
  }
  const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
  function preview(host,data,value,note){
    host.replaceChildren();apply(host,{catalog_data:{...data,presentation:value}});
    const article=node('article','song-card'),art=node('div','song-art'),meta=node('div','song-meta');
    if(data.artworkUrl&&/^https:\/\/(?:[a-z0-9-]+\.)*mzstatic\.com\//i.test(data.artworkUrl)){const img=node('img');img.src=data.artworkUrl;img.alt=data.title;art.classList.add('has-image');art.append(img);}
    meta.append(node('small','music-work-kind',data.trackId?say('单曲','Song'):say('专辑','Album')),node('h3','',data.title||say('作品预览','Work preview')),node('p','song-byline',data.artist||''));
    if(note)meta.append(node('div','song-note',note));
    const controls=node('div','share-preview-actions');for(const label of [say('30秒试听','30s preview'),say('讨论','Discuss')]){const b=node('button','',label);b.type='button';b.disabled=true;controls.append(b);}meta.append(controls);const hero=node('div','share-design-hero');hero.append(art,meta);article.append(hero);host.append(article);
  }
  function catalogFor(form,fallback){let d;try{d=JSON.parse(form.dataset.catalogData||'null')||fallback||{};}catch{d={};}if(norm(form.elements.title?.value)!==norm(d.title)||norm(form.elements.artist?.value)!==norm(d.artist))return {};return d;}
  function mount(form,{catalog=null,host=null}={}){
    if(!form)return;forms.get(form)?.abort.abort();forms.get(form)?.section.remove();
    if(catalog)form.dataset.catalogData=JSON.stringify(catalog);
    const section=node('details','share-design-picker'),summary=node('summary','',say('页面设计','Page design')),intro=node('p','share-design-help',say('选择作品版本后，可比较五种排版。默认沿用 AILLEURS。','After choosing a recording or release, compare five compositions or keep AILLEURS.'));
    const options=node('fieldset','share-design-options'),legend=node('legend','',say('选择一种设计','Choose a design'));options.append(legend);
    const status=node('p','share-design-status');status.setAttribute('role','status');
    const tools=node('div','share-design-settings'),sizeLabel=node('label','',say('预览尺寸','Preview size')),size=node('select');size.setAttribute('aria-label',say('设计预览尺寸','Design preview size'));size.append(new Option(say('桌面','Desktop'),'desktop'),new Option(say('手机','Phone'),'phone'));sizeLabel.append(size);
    const dense=node('label'),density=node('input');density.type='checkbox';dense.append(density,document.createTextNode(say('紧凑阅读','Compact reading')));
    const hide=node('label'),hideImage=node('input');hideImage.type='checkbox';hide.append(hideImage,document.createTextNode(say('隐藏封面','Hide cover')));tools.append(sizeLabel,dense,hide);
    const viewport=node('div','share-design-viewport'),canvas=node('div','share-design-canvas');viewport.append(canvas);
    section.append(summary,intro,options,tools,status,viewport);(host||form.querySelector('.form-actions')).before(section);
    const state={section,abort:new AbortController(),selected:sanitize(catalog?.presentation,catalog),key:null};forms.set(form,state);
    let rendering=0;
    function update(){
      if(forms.get(form)!==state)return;
      const data=catalogFor(form,catalog),key=JSON.stringify(identity(data));
      if(state.key&&state.key!==key)state.selected=null;state.key=key;
      if(state.selected&&!sanitize(state.selected,data))state.selected=null;
      canvas.dataset.previewSize=size.value;density.checked=state.selected?.options.density==='compact';hideImage.checked=!!state.selected?.options.hideImage;
      options.querySelectorAll('input[type=radio]').forEach(r=>{r.checked=r.value===(state.selected?.theme.id||'default');r.disabled=r.value!=='default'&&!known(data);});
      tools.hidden=!state.selected;viewport.hidden=!known(data);
      status.textContent=!registry?say('设计选项暂不可用，将保留默认设计。','Design options are unavailable; the default remains available.'):!known(data)?say('请先确认歌曲或专辑版本。','Choose the recording or release first.'):state.selected?say('将保存此条分享的完整设计；其他分享不受影响。','The full design will be saved with this share independently.'):say('使用 AILLEURS 默认设计。','Using the AILLEURS default.');
      preview(canvas,data,state.selected,form.elements.note?.value||'');
    }
    function controls(){
      if(forms.get(form)!==state)return;
      for(const [id,name,theme]of [['default','AILLEURS',null],...(registry?.families||[]).filter(t=>ids.includes(t.id)).map(t=>[t.id,t.name,t])]){
        const label=node('label','share-design-choice'),radio=node('input');radio.type='radio';radio.name='share_design';radio.value=id;const title=node('span','',name);if(!zh()&&theme)title.textContent=({'imprint':'Book page','cut-paper':'Cut and rhythm','night-screen':'Night screen','margin-notes':'Margin notes','gallery':'Gallery'})[id];label.append(radio,title);options.append(label);
        radio.addEventListener('change',()=>{if(!radio.checked)return;try{state.selected=theme?snapshot(theme,catalogFor(form,catalog),{density:theme.density==='compact'||theme.density==='dense'?'compact':'spacious',hideImage:false}):null;update();}catch(e){status.textContent=e.message;}});
      }
      update();
    }
    density.addEventListener('change',()=>{if(state.selected)state.selected.options.density=density.checked?'compact':'spacious';update();});hideImage.addEventListener('change',()=>{if(state.selected)state.selected.options.hideImage=hideImage.checked;update();});size.addEventListener('change',update);
    form.addEventListener('input',()=>{if(rendering)return;rendering=requestAnimationFrame(()=>{rendering=0;update();});},{signal:state.abort.signal});form.addEventListener('daytone:recording-selected',update,{signal:state.abort.signal});
    form.addEventListener('reset',()=>{state.selected=null;state.key=null;setTimeout(update,0);},{signal:state.abort.signal});
    ready.then(controls);return state;
  }
  function current(form,catalog){const s=forms.get(form);return s?sanitize(s.selected,catalog):undefined;}
  document.addEventListener('DOMContentLoaded',()=>mount(document.getElementById('upload-form')));
  function organize(host){const card=host?.querySelector('.song-card'),meta=card?.querySelector('.song-meta'),art=card?.querySelector('.song-art');if(!card||!meta||!art)return;for(const part of [...meta.children])if(part.matches('.comment-section,.song-inline-video,.song-research,.song-related-photos'))card.append(part);if(!card.querySelector('.share-design-hero')){const hero=node('div','share-design-hero');card.insertBefore(hero,art);hero.append(art,meta);}}
  window.AilleursShareDesign={ready,sanitize,snapshot,apply,mount,current,organize,renderer:RENDERER};
})();
