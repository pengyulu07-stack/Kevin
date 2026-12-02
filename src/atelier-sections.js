(() => {
 const areas=['work','editorial','navigation','taxonomy'];
 function show(area,mode='replace'){
  if(!areas.includes(area))area='work';document.body.dataset.studyArea=area;
  for(const section of document.querySelectorAll('[data-study-area]'))section.hidden=section.dataset.studyArea!==area;
  for(const b of document.querySelectorAll('[data-open-study]'))b.setAttribute('aria-current',b.dataset.openStudy===area?'page':'false');
  const u=new URL(location.href);u.searchParams.set('section',area);if(mode==='push')history.pushState(null,'',u);else if(mode==='replace')history.replaceState(null,'',u);
  window.dispatchEvent(new CustomEvent('ailleurs:study-area',{detail:{area}}));
 }
 for(const b of document.querySelectorAll('[data-open-study]'))b.onclick=()=>show(b.dataset.openStudy,'push');
 window.addEventListener('popstate',()=>show(new URLSearchParams(location.search).get('section')||'work','none'));
 show(new URLSearchParams(location.search).get('section')||'work');
})();
