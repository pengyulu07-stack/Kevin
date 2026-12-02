/* A sourced concept index, not a genre menu or a genre-to-aesthetics rule. */
(() => {
  const normalize=value=>String(value||'').normalize('NFKD').replace(/\p{M}/gu,'').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const copy=value=>JSON.parse(JSON.stringify(value));
  const bounded=value=>Math.min(20,Math.max(1,Math.floor(Number(value)||12)));
  function createIndex(data){
    if(data?.schema_version!==1||!Array.isArray(data.concepts)||!Array.isArray(data.relations))throw Error('Unsupported music taxonomy dataset');
    const sources=new Map((data.sources||[]).map(source=>[source.id,source])),nodes=new Map(),labels=new Map();
    for(const raw of data.concepts){
      if(!raw.id||!raw.label||nodes.has(raw.id))throw Error('Missing or duplicate music concept identity');
      const row={...copy(data.concept_defaults||{}),...copy(raw)};
      row.provider_id ||= row.id.split(':').slice(1).join(':');row.aliases ||= [];
      const source=sources.get(row.source_id);if(!source)throw Error('Unknown music taxonomy source');
      row.provenance={...row.provenance,source_id:source.id,url:(source.entity_base||'')+row.provider_id,checked_at:source.checked_at};
      row.labels ||= {};row.facet_assertions ||= [];
      const nameEntries=[{value:row.label,locale:null,kind:'preferred'},...Object.entries(row.labels).map(([locale,value])=>({value,locale,kind:'localized'})),...row.aliases.map(alias=>typeof alias==='string'?{value:alias,locale:null,kind:'alias'}:{...alias,kind:'alias'})];
      const searchNames=nameEntries.map(name=>({...name,normalized:normalize(name.value)})).filter(name=>name.normalized);
      nodes.set(row.id,{row,names:searchNames});
      for(const name of searchNames){const set=labels.get(name.normalized)||new Set();set.add(row.id);labels.set(name.normalized,set);}
    }
    const edges=data.relations.map(copy);for(const edge of edges){if(!nodes.has(edge.from)||!nodes.has(edge.to)||!edge.type||!edge.provenance?.url)throw Error('Unsourced or dangling music relation');}
    const get=id=>{const node=nodes.get(id);return node?copy(node.row):null;};
    function search(query,{limit=12,types=[],locale='en'}={}){
      const wanted=normalize(query);if(!wanted)return [];
      const terms=wanted.split(' '),ranked=[];
      for(const {row,names} of nodes.values()){
        if(types.length&&!types.includes(row.kind)&&!row.facet_assertions.some(f=>types.includes(f.type)))continue;
        let best=null;
        for(const name of names){const text=name.normalized;if(!terms.every(term=>text.includes(term)))continue;
          const score=text===wanted?100:text.startsWith(wanted)?80:60;
          const candidate={score:score+(name.locale===locale?2:0),name};if(!best||candidate.score>best.score)best=candidate;
        }
        if(best)ranked.push({row,best});
      }
      return ranked.sort((a,b)=>b.best.score-a.best.score||a.row.label.localeCompare(b.row.label)).slice(0,bounded(limit)).map(({row,best})=>({...copy(row),matched_label:best.name.value,matched_locale:best.name.locale,match_type:best.name.kind}));
    }
    function resolveLabel(label){return [...(labels.get(normalize(label))||[])].map(get);}
    function relations(id,{type=null,direction='both'}={}){
      if(!['both','outgoing','incoming'].includes(direction))throw Error('Unknown relation direction');
      return edges.filter(edge=>(!type||edge.type===type)&&((direction!=='incoming'&&edge.from===id)||(direction!=='outgoing'&&edge.to===id))).map(edge=>({...copy(edge),from_concept:get(edge.from),to_concept:get(edge.to)}));
    }
    function ancestors(id,{maxDepth=8}={}){
      const found=new Map(),seen=new Set([id]),queue=[{id,depth:0}];
      while(queue.length){const current=queue.shift();if(current.depth>=Math.min(12,Math.max(0,maxDepth)))continue;
        for(const edge of edges.filter(e=>e.from===current.id&&e.type==='broader'))if(!seen.has(edge.to)){seen.add(edge.to);found.set(edge.to,{concept:get(edge.to),depth:current.depth+1,via:copy(edge),inferred:true});queue.push({id:edge.to,depth:current.depth+1});}
      }return [...found.values()];
    }
    return {get,search,resolveLabel,relations,ancestors,stats:()=>({concepts:nodes.size,relations:edges.length,aliases:[...nodes.values()].reduce((n,x)=>n+x.row.aliases.length,0),facet_types:copy(data.facet_types||[]),coverage:copy(data.coverage||{}),status:data.status})};
  }
  let current=null;const state={status:'loading',error:null};
  const script=typeof document!=='undefined'?document.currentScript:null;
  const url=script?.src?new URL('../music-taxonomy.json',script.src).href:'music-taxonomy.json';
  const api={createIndex,normalize,state,search:(...args)=>current?.search(...args)||[],get:id=>current?.get(id)||null,resolveLabel:label=>current?.resolveLabel(label)||[],relations:(...args)=>current?.relations(...args)||[],ancestors:(...args)=>current?.ancestors(...args)||[],stats:()=>current?.stats()||{concepts:0,relations:0,status:state.status}};
  api.ready=(async()=>{try{const response=await fetch(url,{signal:AbortSignal.timeout(12000)});if(!response.ok)throw Error('Music taxonomy could not be loaded');current=createIndex(await response.json());state.status='ready';return api;}catch(error){state.status='unavailable';state.error=String(error.message||error);return api;}})();
  window.AilleursMusicTaxonomy=api;
})();
