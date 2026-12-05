/* 前端按所选阶段筛选，不验证身份。无选择或未知数据时默认不展示。 */
(() => {
  'use strict';
  const definitions = [
    { id:'preschool', label:'学前阶段（3–6 岁照护者）' },
    { id:'primary', label:'小学阶段（6–12 岁）' },
    { id:'middle', label:'初中阶段（12–15 岁）' },
    { id:'high', label:'高中阶段（15–18 岁）' },
    { id:'adult', label:'成年人（18 岁及以上）' },
    { id:'educator', label:'家长与教育者' }
  ];
  const articleIds = {
    preschool:['p09','p11','new-y11'],
    primary:['p01','p02','p03','p04','prior-puberty','new-y01','new-y02','new-y03','new-y04','new-y05','new-y06','new-y07','new-y09'],
    middle:['p03','p04','p05','p06','prior-body-vulva','prior-body-penis','prior-consent','prior-puberty','prior-support','new-y04','new-y05','new-y06','new-y07','new-y08','new-y09','new-y10','extra-testicle-pain','knowledge-gender-orientation','knowledge-controlling-relationship','knowledge-check-claims'],
    high:['p05','p06','p07','p10','prior-body-vulva','prior-body-penis','prior-consent','prior-pain','prior-contraception','prior-condom','prior-emergency','prior-sti','prior-hiv-pep','prior-pregnancy-test','prior-myths','prior-support','new-y07','new-y08','new-y09','new-y10','extra-hpv-screen','extra-hepatitis-b','extra-testing-window','extra-barrier-care','extra-testicle-pain','knowledge-fertility-window','knowledge-contraception-compare','knowledge-pregnancy-options','knowledge-sti-specific','knowledge-hiv-treatment','knowledge-gender-orientation','knowledge-controlling-relationship','knowledge-doctor-visit','knowledge-check-claims'],
    adult:['p05','p07','p08','p10','p12','prior-body-vulva','prior-body-penis','prior-consent','prior-intimacy','prior-pain','prior-contraception','prior-condom','prior-emergency','prior-sti','prior-hiv-pep','prior-pregnancy-test','prior-myths','prior-support','new-y10','new-y12','extra-hpv-screen','extra-hepatitis-b','extra-testing-window','extra-barrier-care','extra-desire-communication','extra-menopause-comfort','extra-unusual-bleeding','extra-erection-care','extra-testicle-pain','extra-fertility-planning','extra-postpartum-intimacy','extra-accessible-health','knowledge-fertility-window','knowledge-contraception-compare','knowledge-pregnancy-options','knowledge-sti-specific','knowledge-hiv-treatment','knowledge-self-body','knowledge-gender-orientation','knowledge-controlling-relationship','knowledge-doctor-visit','knowledge-check-claims']
  };
  const lessonIds = {
    preschool:['care-respect'],
    primary:['child-boundary','child-privacy','puberty-periods','puberty-changes'],
    middle:['puberty-periods','puberty-changes','online-pressure','consent-dialogue'],
    high:['online-pressure','consent-dialogue','protect-pregnancy-sti','urgent-care'],
    adult:['consent-dialogue','protect-pregnancy-sti','urgent-care','adult-communication','adult-health-options','accessible-support','adult-condom-steps','adult-first-intimacy']
  };
  let current = 'preschool';
  const listeners = [];
  const byId = id => document.getElementById(id);
  function match(item, kind) {
    if (!current || !item) return false;
    if (Array.isArray(item.stageIds)) return item.stageIds.includes(current);
    if (current === 'educator') return kind === 'article' || kind === 'lesson';
    const ids = kind === 'article' ? articleIds[current] : kind === 'lesson' ? lessonIds[current] : [];
    return (ids || []).includes(item.id);
  }
  function report() {
    const status = byId('stage-status');
    if (status) status.textContent = current ? `当前学习阶段：${definitions.find(x=>x.id===current).label}。此筛选不验证年龄；内容尚待专业审核。` : '请选择学习阶段；紧急求助始终可用。此筛选不验证年龄。';
  }
  function allowsPoint(id) {
    return current === 'educator' || (id==='guide-consent' && ['middle','high','adult'].includes(current)) || (id==='guide-puberty' && ['primary','middle','high'].includes(current)) || (id==='guide-help' && ['high','adult'].includes(current));
  }
  function applySections() {
    const selected = Boolean(current);
    const videosAllowed = ['adult','educator'].includes(current);
    const resourcesAllowed = current === 'educator' || current === 'adult';
    const hasPoint=['guide-consent','guide-puberty','guide-help'].some(allowsPoint);
    const media=byId('media'); if(media)media.hidden=!videosAllowed&&!hasPoint;
    const sourceVideos=byId('source-videos'); if(sourceVideos)sourceVideos.hidden=!videosAllowed;
    document.querySelectorAll?.('#media [data-guide]').forEach(element=>{const figure=element.closest('figure');if(figure)figure.hidden=!allowsPoint('guide-'+element.dataset.guide);});
    document.querySelectorAll?.('#media .media-intro, #media .video-heading, #media .media-grid, #media .media-card, #media .media-note').forEach(element=>{element.hidden=!videosAllowed;});
    const resource=byId('resources'); if(resource)resource.hidden=!resourcesAllowed;
    const featured=document.querySelector?.('.av-featured'); if(featured)featured.hidden=!selected;
    document.querySelectorAll?.('.av-rail a[href^="#read/"]').forEach(link=>{
      let id='';try{id=decodeURIComponent(link.getAttribute('href').slice(6));}catch(_){}
      const article=(window.CONTENT_DATA?.articles||[]).find(x=>x.id===id);
      link.hidden=!match(article,'article');
    });
    // Keep the gallery proportional to the cards actually visible in this stage.
    const rail=document.querySelector?.('.av-rail');
    if (rail?.style && typeof rail.querySelectorAll === 'function') {
      const visible=Array.from(rail.querySelectorAll(':scope > a')).filter(link=>!link.hidden).length;
      const columns=Math.max(1,Math.min(visible,6));
      rail.style.setProperty('--av-columns',String(columns));
      rail.style.setProperty('--av-max',`${columns*200+(columns-1)*14}px`);
    }
    document.querySelectorAll?.('a[href="#resources"]').forEach(link=>{link.hidden=!resourcesAllowed;});
    document.querySelectorAll?.('a[href="#media"]').forEach(link=>{link.hidden=!videosAllowed&&!hasPoint;});
    document.querySelectorAll?.('a[href="#source-videos"]').forEach(link=>{link.hidden=!videosAllowed;});
    document.querySelectorAll?.('button[data-query="安全套"]').forEach(button=>{button.hidden=!['high','adult','educator'].includes(current);});
    const placeholders={
      preschool:'例如：身体、边界、求助', primary:'例如：成长、隐私、朋友',
      middle:'例如：青春期、同意、网络安全', high:'例如：同意、避孕、健康',
      adult:'例如：身体、沟通、避孕', educator:'例如：分龄教学、支持、资料'
    };
    ['hero-query','article-search','unified-query'].forEach(id=>{const input=byId(id);if(input)input.placeholder=placeholders[current] || '先选择学习阶段，再输入问题';});
  }
  const api = {
    definitions,
    get:()=>current,
    allowsArticle:item=>match(item,'article'),
    allowsLesson:item=>match(item,'lesson'),
    allowsVideo:()=>['adult','educator'].includes(current),
    allowsResource:()=>current==='adult'||current==='educator',
    allowsPoint,
    onChange:fn=>listeners.push(fn),
    set(value) {
      current=definitions.some(x=>x.id===value)?value:'';
      applySections(); report(); listeners.forEach(fn=>fn(current));
    }
  };
  window.AGE_STAGE = api;
  const selector=byId('stage-select');
  if (selector) {
    selector.value='preschool';
    selector.addEventListener('change',()=>api.set(selector.value));
  }
  applySections(); report();
})();
