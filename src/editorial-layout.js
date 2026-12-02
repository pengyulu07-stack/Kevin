/* Small composition vocabulary; no magazine spread is used as a flattened web page. */
(() => {
 const ids=['work','editorial','research','cards','photo-essay','parallel-notes','type-rhythm'];
 const normalize=id=>ids.includes(id)?id:'work';
 function recommend(work,library,{preferredMethod=null,intent='observe'}={}){
  const features=(work.features||[]).filter(f=>f.value===true&&f.source&&f.confidence>=.35&&['fact','interpretation','user'].includes(f.assertion));
  return library.methods.filter(m=>m.id!=='cards').map(method=>{
   const matched=features.filter(f=>(method.fitTraits||[]).includes(f.key)),eligible=!method.requiresImage||Boolean(work.image?.url);
   const score=matched.reduce((sum,f)=>sum+f.confidence*(f.assertion==='interpretation'?.6:1),0)+(intent==='research'&&method.id==='parallel-notes'?.3:0)+(preferredMethod===method.id?1:0);
   return {method,eligible,score,matched,reason:!eligible?'当前无已核定图像；可以选无图构图':matched.length?'依据：'+matched.map(f=>f.key+' / '+f.assertion).join('、'):preferredMethod===method.id?'当前明确选择；没有推断音乐或个人属性':'特征证据不足，保留为手动候选',confidence:'experimental_uncalibrated'};
  }).sort((a,b)=>Number(b.eligible)-Number(a.eligible)||b.score-a.score||a.method.id.localeCompare(b.method.id));
 }
 function mount({layout,shell,hero,art,titleArea,context,main,aside,work,node,link}){
  layout=normalize(layout);shell.dataset.editorialLayout=layout;aside.querySelector('.layout-reference')?.remove();hero.replaceChildren(...(['photo-essay','type-rhythm'].includes(layout)?[titleArea,art]:[art,titleArea]));
  if(!['photo-essay','parallel-notes','type-rhythm'].includes(layout))return;
  const credit=node('p','layout-reference');credit.append(document.createTextNode('编辑构图研究 · '),link('原始案例与应用依据','atelier.html?section=editorial&work='+encodeURIComponent(work.id)+'&method='+layout));aside.append(credit);
  if(layout==='photo-essay'||layout==='type-rhythm'){
   // DOM and visual order agree: identify → inspect image → read → act.
   hero.replaceChildren(titleArea,art);
  }
  if(layout==='parallel-notes')context.classList.add('reading-anchor');
 }
 window.AilleursEditorialLayout={version:'editorial-20261202-1',ids,normalize,recommend,mount};
})();
