/* Checked reader editions. Public reading access is separate from book metadata and research-processing rights. */
(() => {
 const norm=v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const zh=()=>window.DaytoneLanguage?.get?.()==='zh',say=(a,b)=>zh()?a:b;
 let registry,pending;
 async function load(){if(registry)return registry;if(pending)return pending;pending=(async()=>{const r=await fetch('book-reading-resources.json?v=20261206a',{signal:AbortSignal.timeout(6500)});if(!r.ok)throw Error('resource registry unavailable');const d=await r.json();if(d.schema!==1||!Array.isArray(d.resources))throw Error('resource registry invalid');registry=d.resources;return registry;})();try{return await pending;}finally{pending=null;}}
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
 function matches(resource,print){return norm(resource.title)===norm(String(print.title||'').split(' · ')[0])&&norm(resource.author)===norm(print.artist);}
 function safe(url,resource){try{const u=new URL(url),base=new URL(resource.landing_url);return u.protocol==='https:'&&u.hostname==='standardebooks.org'&&base.hostname===u.hostname&&u.pathname.startsWith(base.pathname.replace(/\/$/,'')+'/')?u.href:'';}catch{return '';}}
 function link(text,url,resource){const href=safe(url,resource);if(!href)return null;const a=el('a','',text+' ↗');a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;}
 async function mount(host,print){
  host.replaceChildren();host.hidden=true;let resources;try{resources=await load();}catch{if(host.isConnected){host.hidden=false;host.append(el('h3','',say('阅读资源暂不可用','Reading resources unavailable')),el('p','',say('已核验的阅读版本暂未载入，请重试。书目资料仍可浏览。','Checked reading editions could not load. The book record remains available.')));const retry=el('button','outline-button',say('重试','Retry'));retry.type='button';retry.addEventListener('click',()=>void mount(host,print));host.append(retry);}return {status:'error'};}
  if(!host.isConnected)return {status:'stale'};const r=resources.find(r=>matches(r,print));if(!r)return {status:'no_checked_edition'};
  host.hidden=false;host.classList.add('book-reading-resources');host.append(el('h3','',say('阅读这部作品','Read this work')),el('p','book-reading-edition',r.provider+' · '+say('英文电子书版本','English ebook edition')));
  host.append(el('p','',say('在提供方网站阅读原作；这里的书目、用户评论与研究资料保持独立。','Read the work on the provider’s website, separately from this catalog record, member comments and research.')));
  const actions=el('div','book-reading-actions');for(const [label,url]of [[say('从目录开始','Start with contents'),r.toc_url],[say('连续单页阅读','Read on one page'),r.single_page_url]]){const a=link(label,url,r);if(a)actions.append(a);}host.append(actions);
  const formats=el('details','book-reading-formats');formats.append(el('summary','',say('下载到阅读器','Download for an ereader')));const list=el('ul');for(const f of r.formats||[]){const a=link(f.label,f.url,r);if(!a)continue;const li=el('li');li.append(a,el('span','',say(f.device_zh,f.device_en)));list.append(li);}formats.append(list);host.append(formats);
  const provenance=el('details','book-reading-provenance');provenance.append(el('summary','',say('版本、来源与使用范围','Edition, provenance and access scope')),el('p','',say(r.edition_zh,r.edition_en)),el('p','',say('提供方将原文的公版判断限定于美国，并提醒其他地区读者核查当地适用范围。开放阅读不代表本站获得完整书籍、封面或第三方图片的复制与处理许可。','The provider’s public-domain statement concerns the United States and asks readers elsewhere to check applicable rights. Reader access does not grant this site permission to reproduce or process the entire book, cover or third-party images.')));
  const l=link(say('查看提供方版本说明','View provider edition statement'),r.imprint_url,r);if(l)provenance.append(l);provenance.append(el('small','',say('上次核验：','Last checked: ')+r.checked_at));host.append(provenance);
  return {status:'ready',id:r.id};
 }
 window.AilleursBookReading={load,matches,safe,mount};
})();
