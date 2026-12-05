/* On-demand bibliographic discovery. A matched citation is not a read article or verified interpretation. */
(() => {
  const cache=new Map(),pending=new Map(),MAX=40;
  const norm=v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const plain=v=>new DOMParser().parseFromString(String(v||''),'text/html').body.textContent.trim();
  const zh=()=>window.DaytoneLanguage?.get?.()==='zh',say=(a,b)=>zh()?a:b;
  function match(item,title,creator){
    const wanted=norm(title),heading=norm(plain(item.title?.[0]));if(!wanted||!heading||!/^10\.\d{4,9}\/\S+$/i.test(item.DOI||''))return false;
    const quoted=(' '+heading+' ').includes(' '+wanted+' ');if(!quoted)return false;
    const short=wanted.length<8||wanted.split(' ').length===1;
    return !short||(creator&&(' '+heading+' ').includes(' '+norm(creator)+' '));
  }
  async function search({title,creator='',domain=''}){
    title=String(title||'').trim().slice(0,160);creator=String(creator||'').trim().slice(0,100);if(title.length<2)throw Error('identity');
    const key=JSON.stringify([title,creator,domain]),old=cache.get(key);if(old&&Date.now()-old.at<300000)return old.data;if(pending.has(key))return pending.get(key);
    const task=(async()=>{
      const u=new URL('https://api.crossref.org/works');u.search=new URLSearchParams({'query.bibliographic':[title,creator,domain].filter(Boolean).join(' '),rows:'12',select:'DOI,title,author,container-title,published,type,publisher,license'});
      const r=await fetch(u,{mode:'cors',signal:AbortSignal.timeout(9000)});if(!r.ok)throw Error(r.status===429?'limit':'network');
      const payload=await r.json(),seen=new Set(),data=(payload.message?.items||[]).filter(i=>{if(!match(i,title,creator)||seen.has(i.DOI))return false;seen.add(i.DOI);return true;}).slice(0,5).map(i=>({doi:i.DOI,title:plain(i.title[0]),authors:(i.author||[]).slice(0,3).map(a=>[a.given,a.family].filter(Boolean).join(' ')).filter(Boolean).join(', '),venue:plain(i['container-title']?.[0]||i.publisher||''),year:i.published?.['date-parts']?.[0]?.[0]||'',type:i.type||''}));
      if(cache.size>=MAX)cache.delete(cache.keys().next().value);cache.set(key,{at:Date.now(),data});return data;
    })();pending.set(key,task);try{return await task;}finally{pending.delete(key);}
  }
  function mount(host,work){
    if(!host||!work?.title)return;
    const area=document.createElement('details');area.className='research-bibliography';const summary=document.createElement('summary');summary.textContent=say('寻找相关学术文献','Find related scholarly reading');
    const note=document.createElement('p');note.textContent=say('从 Crossref 检索题名相关的书目。候选尚未阅读全文或确认论点；同名作品仍需检查。访问方式与版权以原出版页面为准。','Search Crossref for title-related bibliography. Candidate texts and arguments have not been reviewed; check namesakes. Access and rights remain those of the original publication.');
    const status=document.createElement('p');status.setAttribute('role','status');const list=document.createElement('ol'),retry=document.createElement('button');retry.type='button';retry.textContent=say('重新检索','Retry search');retry.hidden=true;
    let loaded=false,busy=false;async function run(){if(busy)return;busy=true;retry.hidden=true;status.textContent=say('正在检索相关书目…','Searching related bibliography…');
      try{const rows=await search(work);if(!area.isConnected)return;list.replaceChildren();for(const r of rows){const li=document.createElement('li'),a=document.createElement('a');a.textContent=r.title+' ↗';a.href='https://doi.org/'+encodeURI(r.doi).replace(/#/g,'%23').replace(/\?/g,'%3F');a.target='_blank';a.rel='noopener noreferrer';const meta=document.createElement('small');meta.textContent=[r.authors,r.venue,r.year,r.type].filter(Boolean).join(' · ');li.append(a,meta);list.append(li);}loaded=true;status.textContent=rows.length?say(rows.length+' 条题名匹配候选；阅读前请核对作品身份。',rows.length+' title-related candidates; verify the work before reading.'):say('本次未找到通过题名消歧检查的书目。没有生成研究结论。','No bibliography passed the title checks. No research conclusions were generated.');}
      catch(e){if(area.isConnected){status.textContent=e.message==='limit'?say('检索服务请求超限，请稍后重试。','Search rate limit reached. Try again later.'):say('文献检索暂不可用，请重试。','Bibliography search is unavailable. Please retry.');retry.hidden=false;}}
      finally{busy=false;}}
    area.addEventListener('toggle',()=>{if(area.open&&!loaded)void run();});retry.addEventListener('click',()=>void run());area.append(summary,note,status,list,retry);host.append(area);return area;
  }
  window.AilleursBibliography={match,search,mount};
})();
