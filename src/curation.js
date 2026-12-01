/* Identity first. Network failures and missing research remain visible. */
(() => {
  const allowedTypes={film:['Q11424','Q24869','Q202866','Q226730'],art:['Q3305213','Q838948','Q860861','Q132137','Q93184','Q125191']};
  const typeMatches=(entity,domain)=>(entity?.claims?.P31||[]).some(x=>(allowedTypes[domain]||[]).includes(x.mainsnak?.datavalue?.value?.id));
  const safe=url=>{try{const u=new URL(url);return u.protocol==='https:'?u.href:'';}catch{return '';}};
  async function read(url){const response=await fetch(url,{signal:AbortSignal.timeout(10000)});if(!response.ok)throw Error('来源返回 '+response.status+'；未替换成预设结果。');const data=await response.json();if(data.error)throw Error('来源暂不能完成请求；'+(data.error.code||'unknown'));return data;}
  async function identify(domain,query){
    if(query.trim().length<2)throw Error('请输入至少两个字符。');
    if(domain==='music'){
      const u=new URL('https://itunes.apple.com/search');u.search=new URLSearchParams({term:query,entity:'album',limit:'8',country:'us'});
      const body=await read(u);const terms=query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(t=>t.length>1&&!['the','of','and','an'].includes(t));const rows=(body.results||[]).filter(r=>terms.length<2||terms.filter(t=>(r.collectionName+' '+r.artistName).toLowerCase().includes(t)).length/terms.length>=.4);return rows.map(r=>({id:String(r.collectionId),domain,provider:'apple',title:r.collectionName,creator:r.artistName,date:(r.releaseDate||'').slice(0,4),source:safe(r.collectionViewUrl),image:safe(r.artworkUrl100?.replace('100x100bb','600x600bb')),raw:r}));
    }
    if(domain==='books'){
      const u=new URL('https://openlibrary.org/search.json');u.search=new URLSearchParams({q:query,limit:'8',fields:'key,title,author_name,first_publish_year,edition_count'});
      const body=await read(u);return (body.docs||[]).filter(r=>/^\/works\/OL\d+W$/.test(r.key)).map(r=>({id:r.key.split('/').pop(),domain,provider:'openlibrary',title:r.title,creator:(r.author_name||[]).join(', '),date:String(r.first_publish_year||''),source:'https://openlibrary.org'+r.key,editionCount:r.edition_count}));
    }
    const u=new URL('https://www.wikidata.org/w/api.php');u.search=new URLSearchParams({action:'wbsearchentities',search:query,language:/[\p{Script=Han}]/u.test(query)?'zh':'en',uselang:'en',format:'json',origin:'*',maxlag:'5',limit:'8'});
    const body=await read(u),found=(body.search||[]).filter(r=>/^Q\d+$/.test(r.id));if(!found.length)return [];
    const details=new URL('https://www.wikidata.org/w/api.php');details.search=new URLSearchParams({action:'wbgetentities',ids:found.map(r=>r.id).join('|'),props:'claims|sitelinks',format:'json',origin:'*',maxlag:'5'});const entities=(await read(details)).entities||{};
    return found.filter(r=>typeMatches(entities[r.id],domain)).map(r=>({id:r.id,domain,provider:'wikidata',title:r.label,creator:'',description:r.description||'',source:'https://www.wikidata.org/wiki/'+r.id,entity:entities[r.id]}));
  }
  async function resolve(candidate){
    const c=candidate,work={id:c.provider+'-'+c.id,provider:c.provider,providerId:c.id,domain:c.domain,kind:c.domain==='music'?'album':c.domain==='books'?'book':c.domain==='film'?'film':'artwork',title:c.title,creator:c.creator,date:c.date||'',source:c.source,features:[],sources:[{title:c.provider+' · 身份来源',url:c.source,kind:'identity',reading:'live_metadata'}],lead:'从确认作品开始。',note:'身份资料已取得。专业解读尚未核查；这里不会用未阅读的文章或自动生成的介绍填补空缺。',pipeline:[{stage:'identity',state:'confirmed_by_user'}]};
    if(c.provider==='apple'){
      const u=new URL('https://itunes.apple.com/lookup');u.search=new URLSearchParams({id:c.id,entity:'song',country:'us',limit:'200'});
      const body=await read(u);work.tracks=(body.results||[]).filter(r=>r.kind==='song').map(r=>({id:String(r.trackId),title:r.trackName,artist:r.artistName,previewUrl:safe(r.previewUrl),source_url:safe(r.trackViewUrl)}));
      if(c.image)work.image={url:c.image,rights:'catalog_display',credit:'Apple Music · 目录封面',source:c.source,relation:'selected release cover'};
    }else if(c.provider==='openlibrary'){
      const body=await read('https://openlibrary.org/works/'+c.id+'.json');
      if(body.key!=='/works/'+c.id)throw Error('作品标识不一致。');
      work.note='已确认原作记录；此记录有 '+(c.editionCount||'多个')+' 个版本。具体译本、完整电子书及处理权限仍需确认。';
      work.features.push({key:'textual',value:true,source:c.source,assertion:'fact',confidence:1});
    }else{
      const body=c.entity?{entities:{[c.id]:c.entity}}:await read('https://www.wikidata.org/wiki/Special:EntityData/'+c.id+'.json');const entity=body.entities?.[c.id];if(!entity)throw Error('没有可确认的实体。');
      if(!typeMatches(entity,c.domain))throw Error('尚不能核实它是所选领域的作品。请打开来源确认；没有猜测类型。');
      work.note=c.description+'。创作者、历史背景和专业评论仍待核查。';
      const creatorIds=(entity.claims?.[c.domain==='film'?'P57':'P170']||[]).map(x=>x.mainsnak?.datavalue?.value?.id).filter(x=>/^Q\d+$/.test(x)).slice(0,3);
      if(creatorIds.length){const labelsUrl=new URL('https://www.wikidata.org/w/api.php');labelsUrl.search=new URLSearchParams({action:'wbgetentities',ids:creatorIds.join('|'),props:'labels',languages:'zh|en',format:'json',origin:'*',maxlag:'5'});const labels=await read(labelsUrl);work.creator=creatorIds.map(id=>labels.entities?.[id]?.labels?.zh?.value||labels.entities?.[id]?.labels?.en?.value||id).join(', ');}
      const date=(entity.claims?.P577||entity.claims?.P571||[])[0]?.mainsnak?.datavalue?.value?.time;work.date=date?.match(/^\+(\d{4})/)?.[1]||'';
      const image=(entity.claims?.P18||[])[0]?.mainsnak?.datavalue?.value;
      if(image){try{const asset=await commonsFile(image,c.source);if(asset)work.image=asset;}catch{work.assetWarning='图像权利未核实，保留无图设计。';}}
      const wiki=entity.sitelinks?.enwiki?.url;if(wiki)work.sources.push({title:'作品条目 · 待核读',url:safe(wiki),kind:'context',reading:'link_only_not_read'});
    }
    work.pipeline.push({stage:'features',state:work.features.length?'sourced_metadata_only':'insufficient_evidence'},{stage:'assets',state:work.image?'rights_labelled_candidate':'no_image_fallback'},{stage:'research',state:'human_review_required'});
    return work;
  }
  async function commonsFile(filename,relationSource){
    const u=new URL('https://commons.wikimedia.org/w/api.php');u.search=new URLSearchParams({action:'query',format:'json',origin:'*',titles:'File:'+filename,prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'1000',maxlag:'5'});
    const body=await read(u),row=Object.values(body.query?.pages||{})[0],info=row?.imageinfo?.[0],m=info?.extmetadata;if(!m)return null;
    const rights=m.LicenseShortName?.value||'';if(!/^(CC0|Public domain|CC BY(?:-SA)? [34]\.0)$/i.test(rights))return null;
    const url=safe(info.thumburl||info.url);if(!url||!/^https:\/\/(?:upload|thumb)\.wikimedia\.org\//.test(url))return null;
    const strip=value=>String(value||'').replace(/<[^>]*>/g,'').slice(0,240);
    return {url,source:safe(info.descriptionurl),credit:strip(m.Artist?.value)+' · '+rights,rights,relation:'exact entity P18',relationSource,licenseUrl:safe(m.LicenseUrl?.value)};
  }
  const sameIdentity=(a,b)=>Boolean(a?.provider&&a?.providerId&&b?.provider&&b?.providerId&&a.provider===b.provider&&String(a.providerId)===String(b.providerId));
  window.AilleursCuration={identify,resolve,commonsFile,sameIdentity};
})();
