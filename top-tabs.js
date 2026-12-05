/* Primary navigation: the tab row written in index.html, wired to the existing learning pages. */
(() => {
  'use strict';
  const header = document.querySelector('.av-header');
  const bar = header?.querySelector('.top-tabs-bar');
  const nav = bar?.querySelector('nav');
  const help = header?.querySelector('.top-tabs-help');
  // A copy of the page saved before the tab row existed keeps its plain navigation.
  if (!bar || !nav || !help) return;
  const links = Array.from(nav.querySelectorAll('a'));

  const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  // Jump for readers who ask for less motion; glide otherwise.
  const scrollRow = (left, instant = false) => {
    if (instant || reducedMotion()) nav.scrollLeft = left;
    else nav.scrollTo({ left, behavior: 'smooth' });
  };
  const arrowLabels = [['prev', -1, '向左滚动页签', 'Scroll tabs left'], ['next', 1, '向右滚动页签', 'Scroll tabs right']];
  // Arrows serve pointer users, who cannot swipe. Keyboard users reach each tab with Tab,
  // which scrolls it into view, so the arrows stay out of the tab order.
  const arrows = arrowLabels.map(([name, direction]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `top-tabs-arrow top-tabs-${name}`;
    button.tabIndex = -1;
    button.addEventListener('click', () => scrollRow(nav.scrollLeft + direction * nav.clientWidth * 0.75));
    bar.append(button);
    return button;
  });

  function activeHref() {
    const hash = location.hash || '#home';
    if (hash.startsWith('#lesson-')) return '#teaching';
    if (hash.startsWith('#video-') || hash.startsWith('#media-') || hash === '#source-videos') return '#media';
    if (hash.startsWith('#read/')) {
      let id = '';
      try { id = decodeURIComponent(hash.slice(6)); } catch (_) { return '#library'; }
      const origin = window.ZHIXING_TOPIC_ORIGIN;
      return origin?.articleId === id && links.some(link => link.getAttribute('href') === origin.hash) ? origin.hash : '#library';
    }
    return hash;
  }
  // Edge hints appear only where tabs are hidden beyond the visible row.
  function syncOverflow() {
    bar.toggleAttribute('data-more-start', nav.scrollLeft > 1);
    bar.toggleAttribute('data-more-end', nav.scrollLeft < nav.scrollWidth - nav.clientWidth - 1);
  }
  // Keep a tab in view when the row is wider than the screen. The fades and arrows at the ends
  // of the row count as outside the visible area, so a tab is never left half covered.
  function reveal(link, instant = false) {
    if (!link || nav.scrollWidth <= nav.clientWidth) return;
    const edge = parseFloat(getComputedStyle(bar, '::after').width) || 0;
    const lead = nav.scrollLeft > 1 ? edge : 0;
    const trail = nav.scrollLeft < nav.scrollWidth - nav.clientWidth - 1 ? edge : 0;
    const row = nav.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    // Where the tab sits inside the visible part of the row.
    const left = item.left - row.left;
    const right = item.right - row.left;
    if (left >= lead && right <= nav.clientWidth - trail) return;
    // Centre the tab; its place in the row's full content includes how far the row has scrolled.
    scrollRow(nav.scrollLeft + (left + right - nav.clientWidth) / 2, instant);
  }
  function layout(instant = false) {
    syncOverflow();
    reveal(links.find(link => link.hasAttribute('aria-current')), instant);
  }
  let first = true;
  function update() {
    const english = window.ZHIXING_I18N?.getLocale?.() === 'en';
    nav.setAttribute('aria-label', english ? 'Main navigation' : '主导航');
    const active = activeHref();
    links.forEach(link => {
      const label = english ? link.dataset.en : link.dataset.zh;
      if (link.textContent !== label) link.textContent = label;
      // A hidden bold copy reads this label, so the row keeps its width when a tab becomes current.
      link.dataset.label = label;
      link.lang = english ? 'en' : 'zh-Hans';
      if (link.getAttribute('href') === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const helpLabel = english ? 'Get help' : '需要帮助';
    if (help.textContent !== helpLabel) help.textContent = helpLabel;
    help.lang = english ? 'en' : 'zh-Hans';
    if (active === '#help') help.setAttribute('aria-current', 'page');
    else help.removeAttribute('aria-current');
    arrows.forEach((button, index) => button.setAttribute('aria-label', arrowLabels[index][english ? 3 : 2]));
    // On first paint the current tab is placed directly, without a glide across the row.
    layout(first);
    first = false;
  }
  nav.addEventListener('scroll', syncOverflow, { passive: true });
  // The browser leaves a partly visible tab where it is, and cancels scrolling that starts while
  // focus moves, so follow the focus on the next frame.
  nav.addEventListener('focusin', event => {
    const link = event.target.closest('a');
    requestAnimationFrame(() => reveal(link));
  });
  window.addEventListener('resize', () => layout(true));
  document.fonts?.ready?.then(syncOverflow);
  window.addEventListener('hashchange', update);
  window.addEventListener('zhixing:localechange', update);
  update();
})();
