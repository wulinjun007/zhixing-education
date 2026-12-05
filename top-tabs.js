/* Primary navigation: direct links to the existing learning pages. */
(() => {
  'use strict';
  const header = document.querySelector('.av-header');
  const nav = header?.querySelector('nav[aria-label="主导航"], nav[aria-label="Main navigation"]');
  if (!header || !nav) return;

  const tabs = [
    ['#teaching', '课程', 'Lessons'],
    ['#media', '视频', 'Videos'],
    ['#topic/body', '人类生殖系统', 'Human reproductive system'],
    ['#topic/puberty', '青春期', 'Puberty'],
    ['#topic/period', '月经周期', 'Menstrual cycle'],
    ['#topic/intimacy', '性行为', 'Sexual activity'],
    ['#topic/physiology', '性生理', 'Sexual physiology'],
    ['#topic/gender', '性取向', 'Sexual orientation'],
    ['#topic/contraception', '避孕', 'Contraception'],
    ['#topic/sti', '性传播疾病', 'Sexually transmitted infections'],
    ['#topic/privacy', '性与信息', 'Sex and information'],
    ['#library', '文章', 'Articles']
  ];

  // Keep the help action alongside the brand, outside the scrolling tabs.
  const help = header.querySelector('a[href="#help"]') || document.createElement('a');
  help.href = '#help';
  help.className = 'av-help top-tabs-help';
  header.insertBefore(help, nav);
  header.classList.add('top-tabs-header');
  nav.classList.add('top-tabs');
  nav.replaceChildren();
  const links = tabs.map(([href, zh, en]) => {
    const link = document.createElement('a');
    link.href = href;
    link.dataset.zh = zh;
    link.dataset.en = en;
    nav.append(link);
    return link;
  });

  function activeHref() {
    const hash = location.hash || '#home';
    if (hash.startsWith('#lesson-')) return '#teaching';
    if (hash.startsWith('#video-') || hash.startsWith('#media-') || hash === '#source-videos') return '#media';
    if (hash.startsWith('#read/')) {
      let id = '';
      try { id = decodeURIComponent(hash.slice(6)); } catch (_) { return '#library'; }
      const origin = window.ZHIXING_TOPIC_ORIGIN;
      return origin?.articleId === id && tabs.some(([href]) => href === origin.hash) ? origin.hash : '#library';
    }
    return hash;
  }
  function update() {
    const english = window.ZHIXING_I18N?.getLocale?.() === 'en';
    nav.setAttribute('aria-label', english ? 'Main navigation' : '主导航');
    links.forEach(link => {
      const label = english ? link.dataset.en : link.dataset.zh;
      if (link.textContent !== label) link.textContent = label;
      link.lang = english ? 'en' : 'zh-Hans';
      if (link.getAttribute('href') === activeHref()) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const helpLabel = english ? 'Get help' : '需要帮助';
    if (help.textContent !== helpLabel) help.textContent = helpLabel;
    help.lang = english ? 'en' : 'zh-Hans';
    if (activeHref() === '#help') help.setAttribute('aria-current', 'page');
    else help.removeAttribute('aria-current');
  }
  window.addEventListener('hashchange', update);
  window.addEventListener('zhixing:localechange', update);
  update();
})();
