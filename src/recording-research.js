/* Reviewed notes identify a provider recording, not every performance with the same title. */
(() => {
  const norm=v=>String(v||'').normalize('NFKC').toLowerCase().trim();
  const zh=()=>window.DaytoneLanguage?.get?.()==='zh';
  const text=(a,b)=>zh()?a:b;
  const ready=fetch('recording-research.json?v=20261205a',{signal:AbortSignal.timeout(6500)}).then(r=>{if(!r.ok)throw Error('notes unavailable');return r.json();}).then(d=>d.schema===1&&Array.isArray(d.articles)?d.articles:[]).catch(()=>[]);
  const el=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value)n.textContent=value;return n;};
  function find(rows,value){
    const d=value?.catalog_data||value||{};
    return rows.find(a=>String(a.identity.trackId)===String(d.trackId)&&String(a.identity.collectionId)===String(d.collectionId)&&norm(a.identity.trackName)===norm(d.trackName||d.title)&&norm(a.identity.artistName)===norm(d.artistName||d.artist))||null;
  }
  function link(label,url){try{const u=new URL(url);if(u.protocol!=='https:')return null;const a=el('a','',label);a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';return a;}catch{return null;}}
  async function mount(host,value){
    const a=find(await ready,value);if(!a||!host?.isConnected)return null;
    const lang=zh()?'zh':'en',section=el('section','recording-research');section.dataset.recordingId=String(a.identity.trackId);section.setAttribute('aria-label',text('录音研究','Recording research'));
    const head=el('header');head.append(el('small','research-kicker',text('录音札记 / AILLEURS','RECORDING NOTE / AILLEURS')),el('h3','',a.headline[lang]));
    head.append(el('p','recording-identity',a.identity.trackName+' · '+a.identity.artistName+'\n'+a.identity.collectionName+' · '+text('第','Track ')+a.identity.trackNumber+text('轨','')));
    section.append(head);for(const paragraph of a.body[lang].split(/\n\n/))section.append(el('p','recording-body',paragraph));
    const details=el('details','recording-sources'),summary=el('summary','',text('出处与版本说明','Sources and recording edition'));details.append(summary);
    const list=el('ol');for(const s of a.sources){const li=el('li'),source=link(s.title+' ↗',s.url);if(source)li.append(source);li.append(el('p','',s.author+(s.date?' · '+s.date:'')),el('small','',s.read));list.append(li);}details.append(list);
    details.append(el('p','',text('这是一篇有出处的编辑札记，未进行新的音频比对；不会代替你的个人感受。','A sourced editorial note, without a new audio comparison. It remains separate from your own words.')));
    for(const caveat of a.identity_caveats)details.append(el('p','recording-caveat',caveat));section.append(details);
    for(const d of a.related_documents.filter(d=>d.sample_url)){
      const box=el('aside','recording-document');box.append(el('h4','',text('延伸阅读 · 专业书籍试读','Further reading · book preview')),el('p','',d.title+' — '+d.author+' · '+d.publisher+' · '+d.year));
      box.append(el('p','',text('16页商业授权试读，并非免费全书。已读引言为PDF第9–11页（印刷第1–3页）；正文未接入全文检索。','A 16-page authorized commercial preview, not a free complete book. Selected introduction: PDF pages 9–11 (printed 1–3); no full-text search corpus.')));
      const sample=link(text('阅读原始试读 PDF ↗','Open publisher preview PDF ↗'),d.sample_url);if(sample)box.append(sample);const pub=link(text('出版社版本 ↗','Publisher edition ↗'),d.landing_url);if(pub)box.append(pub);section.append(box);
    }
    host.prepend(section);return a;
  }
  window.AilleursRecordingResearch={ready,find,mount};
})();
