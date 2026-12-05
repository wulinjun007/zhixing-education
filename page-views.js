/* Route the existing site sections as page-like views without bypassing stage filters. */
(() => {
  'use strict';
  const home = document.getElementById('home-page');
  if (!home) return;
  // Show the video catalog first; explanatory and older video material follows.
  const videoCatalog = document.getElementById('source-videos');
  const olderVideos = document.getElementById('media');
  if (videoCatalog && olderVideos) home.insertBefore(videoCatalog, olderVideos);
  const children = Array.from(home.children);
  const sectionViews = {
    home: ['home', 'home-directory', 'original-home'],
    age: ['age-path', 'audiences'],
    knowledge: ['knowledge'],
    topics: ['topics'],
    teaching: ['teaching'],
    media: ['media', 'source-videos'],
    library: ['library'],
    resources: ['resources'],
    help: ['help']
  };
  const byId = id => document.getElementById(id);
  const notice = home.querySelector(':scope > .notice');
  const support = home.querySelector(':scope > .support-band');
  const unavailable = document.createElement('p');
  unavailable.className = 'page-view-unavailable layout';
  unavailable.hidden = true;
  home.append(unavailable);
  children.push(unavailable);
  home.classList.add('page-views-ready');
  let lastRoute = null;
  function classify() {
    const hash = location.hash || '#home';
    if (hash.startsWith('#read/') || hash.startsWith('#topic/')) return {view:'detail',hash};
    if (hash.startsWith('#lesson-')) return {view:'teaching',hash,lesson:true};
    if (hash.startsWith('#video-')) return {view:'media',hash,video:true};
    if (hash.startsWith('#media-')) return {view:'media',hash,deep:hash.slice(1)};
    const key = hash.slice(1);
    if (!key || key === 'home') return {view:'home',hash};
    if (key === 'original-home') return {view:'home',hash,deep:key};
    if (key === 'audiences' || key === 'age-path') return {view:'knowledge',hash};
    if (key === 'source-videos') return {view:'media',hash,deep:key};
    for (const [view,ids] of Object.entries(sectionViews)) {
      if (ids.includes(key)) return {view,hash};
    }
    // Preserve old links to a child within one of the existing sections.
    let decoded = key;
    try { decoded = decodeURIComponent(key); } catch (_) { return {view:'home',hash}; }
    const target = byId(decoded);
    const top = target && children.find(node => node === target || node.contains(target));
    if (top?.id) {
      for (const [view,ids] of Object.entries(sectionViews)) {
        if (ids.includes(top.id)) return {view,hash,deep:decoded};
      }
    }
    return {view:'home',hash};
  }
  function render() {
    const current = classify();
    byId('teaching')?.toggleAttribute('data-lesson-detail', Boolean(current.lesson));
    const isNewRoute = current.hash !== lastRoute;
    for (const child of children) {
      const active = current.view !== 'detail' && (
        (sectionViews[current.view]?.includes(child.id) && !(current.view === 'media' && child === olderVideos && !current.deep)) ||
        (child === notice && current.view !== 'help' && !current.lesson && !current.video) ||
        (child === support && current.view === 'age') ||
        (child === unavailable && (current.view === 'media' || current.view === 'resources'))
      );
      child.toggleAttribute('data-view-active', Boolean(active));
    }
    const contentIds = sectionViews[current.view] || [];
    const anyAllowed = contentIds.some(id => { const el=byId(id); return el && !el.hidden; });
    unavailable.hidden = !['media','resources'].includes(current.view) || anyAllowed;
    if (!unavailable.hidden) {
      const en = window.ZHIXING_I18N?.getLocale?.() === 'en';
      unavailable.textContent = en ? 'This section is not available in the current learning stage. You can choose another stage.' : '当前学习阶段暂不展示此栏目，可在学习阶段中切换适合的内容。';
      unavailable.lang = en ? 'en' : 'zh-Hans';
    }
    document.querySelectorAll('.av-header nav a, .stage-navigation a').forEach(link => {
      const key = link.getAttribute('href')?.slice(1);
      const active = key && (sectionViews[current.view] || []).includes(key);
      if (active) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
    });
    if ((isNewRoute || current.deep) && current.view !== 'detail') {
      if (current.deep) {
        let id = current.deep;
        try { id = decodeURIComponent(id); } catch (_) { /* keep original */ }
        if (id.startsWith('lesson-')) {
          const lesson = (window.TEACHING_LESSONS || []).find(item => item.id === id.slice(7));
          if (lesson && window.AGE_STAGE?.allowsLesson(lesson)) {
            ['teaching-audience','teaching-topic'].forEach(key => {
              const select=byId(key);
              if (select?.value) { select.value=''; select.dispatchEvent(new Event('change')); }
            });
          }
        }
        requestAnimationFrame(() => {
          const target = byId(id);
          if (target && !target.closest('[hidden]')) {
            if (id.startsWith('lesson-') && target.tagName === 'DETAILS') target.open = true;
            if (id.startsWith('media-video-') && window.AGE_STAGE?.allowsVideo()) {
              const details = target.querySelector('details'); if (details) details.open = true;
            }
            target.scrollIntoView({block:'start'});
          } else window.scrollTo({top:0,behavior:'instant'});
        });
      } else window.scrollTo({top:0,behavior:'instant'});
    }
    lastRoute = current.hash;
  }
  window.addEventListener('hashchange',render);
  window.AGE_STAGE?.onChange(render);
  window.addEventListener('zhixing:localechange',render);
  document.addEventListener('click',event => {
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || link.getAttribute('href') !== (location.hash || '#home')) return;
    const current = classify();
    if (!current.deep && current.view !== 'detail') {
      event.preventDefault();
      window.scrollTo({top:0,behavior:'instant'});
    }
  });
  render();
})();
