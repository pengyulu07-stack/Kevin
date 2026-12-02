(async()=>{
  const $=id=>document.getElementById(id),engine=window.AilleursVisualEngine;
  const [registry,catalog]=await Promise.all([fetch('VISUAL_THEME_REGISTRY.json').then(r=>r.json()),fetch('atelier-works.json').then(r=>r.json())]);
  const works=catalog.works;let current=works[0],themeId=engine.recommend(current,registry)[0]?.theme.id;
  const names={music:'音乐',film:'电影',books:'书籍',art:'艺术'};
  const option=work=>{const e=document.createElement('option');e.value=work.id;e.textContent=names[work.domain]+' / '+work.title+' · '+work.creator;return e;};
  works.forEach(w=>$('work-select').append(option(w)));
  function url(work,theme,mode,layout,mini=false){const u=new URL('work-view.html',location.href);u.search=new URLSearchParams({work:work.id,theme,mode,layout,mini:mini?'1':'0'});return u.href;}
  function themes(){
    const rows=engine.recommend(current,registry);if(!rows.some(r=>r.theme.id===themeId))themeId=rows[0]?.theme.id;
    $('theme-list').replaceChildren();
    for(const row of rows){const t=row.theme,b=document.createElement('button');b.type='button';b.className='theme-option';b.setAttribute('aria-pressed',String(themeId===t.id));b.setAttribute('aria-label','选择 '+t.name+' 页面设计');
      const frame=document.createElement('iframe');frame.src=url(current,t.id,'feature','work',true);frame.title=t.name+' 实际页面预览';frame.tabIndex=-1;frame.loading='lazy';frame.setAttribute('aria-hidden','true');
      const name=document.createElement('span');name.className='theme-name';name.textContent=t.name;const reason=document.createElement('small');reason.textContent=row.matched.length?'有作品特征支持':'探索另一种表达';
      b.append(frame,name,reason);b.onclick=()=>{themeId=t.id;themes();render();};$('theme-list').append(b);
    }
    $('matching-note').textContent='五种构图均经过文字对比度门槛检查。匹配为未校准的研究候选；作品事实和设计解释可在页面中查看。';
  }
  function render(){
    const axis=$('compare-axis').value,layout=$('layout-select').value,grid=$('preview-grid');grid.replaceChildren();grid.dataset.axis=axis;grid.dataset.size=$('size-select').value;
    const sets=axis==='appearance'?[['固定主题','fixed',layout],['图像取色','cover',layout],['作品特征方案','feature',layout]]:axis==='structure'?[['编辑页','feature','editorial'],['作品页','feature','work'],['研究空间','feature','research']]:[['当前方案','feature',layout]];
    for(const [label,mode,structure] of sets){const card=document.createElement('article');card.className='preview-card';const cap=document.createElement('div');cap.className='preview-caption';const strong=document.createElement('strong');strong.textContent=label;const link=document.createElement('a');link.href=url(current,themeId,mode,structure);link.target='_blank';link.rel='noopener';link.textContent='单独查看';cap.append(strong,link);const view=document.createElement('div');view.className='preview-viewport';const frame=document.createElement('iframe');frame.src=link.href;frame.loading='lazy';frame.title=current.title+' / '+label;view.append(frame);card.append(cap,view);grid.append(card);}
    const u=new URL(location.href);u.searchParams.set('work',current.id);u.searchParams.set('axis',axis);u.searchParams.set('theme',themeId);u.searchParams.set('layout',layout);u.searchParams.set('size',$('size-select').value);history.replaceState(null,'',u);window.dispatchEvent(new CustomEvent('ailleurs:atelier-work',{detail:{work:current,themeId}}));
  }
  $('work-select').onchange=()=>{current=works.find(w=>w.id===$('work-select').value);themeId=engine.recommend(current,registry)[0]?.theme.id;themes();render();};
  for(const id of ['compare-axis','layout-select','size-select'])$(id).onchange=render;
  $('default-theme').onclick=()=>{themeId='imprint';$('compare-axis').value='single';themes();render();};
  const initial=new URLSearchParams(location.search);
  if(initial.get('work')&&!works.some(w=>w.id===initial.get('work'))){try{const saved=JSON.parse(localStorage.getItem('ailleurs:atelier:work:'+initial.get('work')));if(saved?.id===initial.get('work')&&saved.title&&saved.providerId&&['music','film','books','art'].includes(saved.domain)){works.push(saved);$('work-select').append(option(saved));}}catch{}}
  if(works.some(w=>w.id===initial.get('work'))){current=works.find(w=>w.id===initial.get('work'));themeId=engine.recommend(current,registry)[0]?.theme.id;$('work-select').value=current.id;}
  if(['appearance','structure','single'].includes(initial.get('axis')))$('compare-axis').value=initial.get('axis');if(registry.families.some(t=>t.id===initial.get('theme')))themeId=initial.get('theme');if(['work','editorial','research'].includes(initial.get('layout')))$('layout-select').value=initial.get('layout');if(['responsive','320','390'].includes(initial.get('size')))$('size-select').value=initial.get('size');themes();render();
  const resourceLabels={
    'DOC-MUNSELL-1919':'1919 第五版 · 原始扫描 136 页；已核读选页，本地全文接入未通过',
    'DOC-FEELING-COLOUR-2025':'完整电子书出版入口；目录已核，当前 PDF 访问失败，正文未读',
    'DOC-INTRO-ART-2016':'完整 HTML 阅读；已读第 2 章选段，第三方图片权利另查',
    'DOC-KLEE-1988':'样本与图书馆入口；不标为完整免费 PDF',
    'DOC-MET-ACQUISITIONS-1985':'出版方完整 PDF 入口；限个人／非商业教育阅读，未读全书'
  };
  try{const resources=await fetch('document-resources.json').then(r=>r.json());for(const resource of resources){const card=document.createElement('article');const h=document.createElement('h3');const a=document.createElement('a');a.href=resource.url;a.target='_blank';a.rel='noopener';a.textContent=resource.title;h.append(a);const author=document.createElement('p');author.textContent=resource.author;const state=document.createElement('p');state.className='fine';state.textContent=resourceLabels[resource.id];card.append(h,author,state);for(const citation of resource.page_citations){const l=document.createElement('a');l.href=citation.url;l.target='_blank';l.rel='noopener';l.textContent=citation.label;card.append(l,document.createElement('br'));}$('document-list').append(card);}}
  catch{$('document-list').textContent='文献入口加载失败；没有替换成未核查链接。';}
  let request=0;
  $('discover-form').onsubmit=async event=>{event.preventDefault();const generation=++request,form=event.currentTarget,button=form.querySelector('button');button.disabled=true;$('discover-status').textContent='正在搜索真实作品…';$('discover-results').replaceChildren();
    try{const candidates=await window.AilleursCuration.identify(form.elements.domain.value,form.elements.query.value);if(generation!==request)return;$('discover-status').textContent=candidates.length?'选择正确作品；音乐选择具体发行版，书籍暂确认原作。':'没有结果。请修改名称或创作者，没有使用预设作品替代。';
      for(const c of candidates){const b=document.createElement('button');b.type='button';b.className='identity-option';const title=document.createElement('span');title.textContent=c.title;const meta=document.createElement('small');meta.textContent=[c.creator,c.date,c.description,c.provider].filter(Boolean).join(' · ');title.append(meta);const action=document.createElement('span');action.textContent='确认作品';b.append(title,action);b.onclick=async()=>{b.disabled=true;$('discover-status').textContent='正在核对身份、资料及素材权限…';try{const w=await window.AilleursCuration.resolve(c);const known=works.find(item=>window.AilleursCuration.sameIdentity(item,w));current=known||w;if(!known){localStorage.setItem('ailleurs:atelier:work:'+w.id,JSON.stringify(w));works.push(w);$('work-select').append(option(w));}$('work-select').value=current.id;themeId=engine.recommend(current,registry)[0]?.theme.id;themes();render();$('discover-status').textContent='已生成五个页面候选。专业资料缺口与素材状态在页面中显示；尚未公开发布。';$('preview-grid').scrollIntoView({behavior:'auto',block:'start'});}catch(error){$('discover-status').textContent=error.message;}finally{b.disabled=false;}};$('discover-results').append(b);}
    }catch(error){if(generation===request)$('discover-status').textContent=error.message;}finally{button.disabled=false;}
  };
  // A comparison must never create several simultaneous soundtracks.
  window.addEventListener('message',event=>{if(event.origin!==location.origin||event.data?.type!=='ailleurs:study-playing')return;for(const f of document.querySelectorAll('iframe'))if(f.contentWindow!==event.source)f.contentWindow?.postMessage({type:'ailleurs:study-pause'},location.origin);});
})().catch(error=>{document.getElementById('matching-note').textContent='比较页面无法加载：'+error.message;});
