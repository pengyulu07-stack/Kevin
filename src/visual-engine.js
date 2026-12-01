/* Deterministic, inspectable candidates; aesthetic weights are uncalibrated. */
(() => {
  const version='atelier-1';
  const rgb=hex=>{if(!/^#[0-9a-f]{6}$/i.test(hex))throw Error('Six-digit sRGB required');return hex.slice(1).match(/../g).map(x=>parseInt(x,16));};
  const luminance=hex=>rgb(hex).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
  const contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
  const hex=values=>'#'+values.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
  function validate(theme){
    const c=theme.colors,checks=[['text','background',4.5],['muted','background',4.5],['text','surface',4.5],['accent','background',4.5],['onControl','control',4.5]];
    const results=checks.map(([a,b,min])=>({pair:a+'/'+b,ratio:contrast(c[a],c[b]),minimum:min}));
    return {valid:results.every(x=>x.ratio>=x.minimum),checks:results};
  }
  function qualified(registry){return registry.families.filter(t=>validate(t).valid);}
  function recommend(work,registry){
    const features=(work.features||[]).filter(f=>f.source&&['fact','interpretation','user'].includes(f.assertion)&&f.confidence>=.35&&f.value===true);
    return qualified(registry).map(theme=>{
      const matched=features.filter(f=>theme.traits.includes(f.key));
      // Interpretation contributes less than sourced fact; this is a prototype ranking, not aesthetic truth.
      const score=matched.reduce((s,f)=>s+f.confidence*(f.assertion==='interpretation'?.6:1),0);
      return {theme,score,matched,confidence:features.length?'experimental':'insufficient_features',reason:matched.length?matched.map(f=>f.key+' · '+f.assertion).join(' / '):'默认候选：没有足够证据判定适配'};
    }).sort((a,b)=>b.score-a.score||(a.theme.id==='imprint'?-1:b.theme.id==='imprint'?1:a.theme.id.localeCompare(b.theme.id))).slice(0,5);
  }
  function readable(color,bg){
    const start=rgb(color),dark=luminance(bg)>.45,target=dark?[0,0,0]:[255,255,255];
    for(let n=0;n<=100;n++){const h=hex(start.map((v,i)=>v+(target[i]-v)*n/100));if(contrast(h,bg)>=4.5)return h;}
    return dark?'#000000':'#ffffff';
  }
  function fromCover(base,color){
    const theme=structuredClone(base);theme.id='cover-extraction';theme.name='封面取色';theme.colors.accent=readable(color,theme.colors.background);
    theme.colors.surface=hex(rgb(theme.colors.background).map((v,i)=>v*.92+rgb(color)[i]*.08));
    if(!validate(theme).valid)theme.colors.surface=base.colors.surface;
    return theme;
  }
  async function extract(imageUrl){
    if(!imageUrl)throw Error('当前作品没有已许可的图像；取色比较使用固定主题。');
    const image=new Image();image.crossOrigin='anonymous';image.src=imageUrl;
    await Promise.race([image.decode(),new Promise((_,reject)=>setTimeout(()=>reject(Error('图像取色超时；保留固定主题。')),8000))]);
    const canvas=document.createElement('canvas');canvas.width=48;canvas.height=48;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0,48,48);
    let data;try{data=ctx.getImageData(0,0,48,48).data;}catch{throw Error('图像不允许跨域读取像素；没有伪造取色结果。');}
    const bins=new Map();
    for(let i=0;i<data.length;i+=4){if(data[i+3]<200)continue;const p=[data[i],data[i+1],data[i+2]],k=p.map(v=>Math.floor(v/32)).join(',');const b=bins.get(k)||{n:0,sum:[0,0,0]};b.n++;p.forEach((v,j)=>b.sum[j]+=v);bins.set(k,b);}
    const best=[...bins.values()].sort((a,b)=>b.n-a.n)[0];if(!best)throw Error('图像无有效像素。');return hex(best.sum.map(v=>v/best.n));
  }
  function snapshot(work,theme,options={}){
    if(!validate(theme).valid)throw Error('Theme failed contrast gate');
    return {schema:1,engine:version,createdAt:new Date().toISOString(),workIdentity:{provider:work.provider,id:work.providerId,title:work.title,creator:work.creator},theme:structuredClone(theme),options:structuredClone(options),publication:'local_draft_only'};
  }
  window.AilleursVisualEngine={version,rgb,contrast,validate,qualified,recommend,readable,fromCover,extract,snapshot};
})();
