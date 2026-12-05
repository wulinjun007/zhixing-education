(() => {
  'use strict';
  const data = window.CONTENT_DATA;
  if (!data || !Array.isArray(data.articles) || !Array.isArray(data.resources)) {
    const target = document.getElementById('article-count');
    if (target) target.textContent = '内容暂时无法加载，请检查网站文件是否完整。';
    return;
  }
  const byId = id => document.getElementById(id);
  const refs = {
    home: byId('home-page'), article: byId('article-view'), audiences: byId('audience-grid'), topics: byId('topic-grid'),
    audienceFilter: byId('audience-filter'), topicFilter: byId('topic-filter'), search: byId('article-search'),
    results: byId('article-results'), count: byId('article-count'), empty: byId('article-empty'), clear: byId('clear-articles'), articleMore: byId('article-more'),
    resourceQuery: byId('resource-query'), resourceType: byId('resource-type'), resources: byId('resource-list'),
    resourceCount: byId('resource-count'), resourceEmpty: byId('resource-empty'), resourceMore: byId('resource-more')
  };
  if (Object.values(refs).some(v => !v)) {
    console.error('网页缺少课程或资源所需的容器，无法加载完整内容。');
    return;
  }
  const node = (tag, className, content) => {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (content !== undefined && content !== null) n.textContent = String(content);
    return n;
  };
  const labelFor = (list, id) => (list.find(item => item.id === id) || {}).label || id || '';
  const safeUrl = input => {
    try {
      const u = new URL(input);
      return ['http:', 'https:'].includes(u.protocol) ? u.href : '';
    } catch (_) { return ''; }
  };
  function externalLink(label, url, className) {
    const href = safeUrl(url);
    if (!href) return node('span', className, `${label}（链接待核）`);
    const link = node('a', className, label);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }
  function initSelect(select, firstLabel, values) {
    select.replaceChildren();
    const first = node('option', '', firstLabel);
    first.value = '';
    select.append(first);
    values.forEach(item => {
      const option = node('option', '', item.label);
      option.value = item.id;
      select.append(option);
    });
  }
  initSelect(refs.audienceFilter, '所有读者', data.audiences || []);
  initSelect(refs.topicFilter, '所有主题', data.topics || []);
  initSelect(refs.resourceType, '全部资料', [
    { id: 'video', label: '视频与频道候选' },
    { id: 'evidence', label: '机构资料与研究' },
    { id: 'github', label: 'GitHub 项目' },
    { id: 'websites', label: '网站参考' }
  ]);
  const batchSize = 9;
  let articleLimit = batchSize;
  let resourceLimit = batchSize;
  const articleUrl = id => `#read/${encodeURIComponent(id)}`;
  function audienceButton(entry) {
    const button = node('button', 'audience-card');
    button.type = 'button';
    button.append(node('strong', 'card-title', entry.label), node('span', 'card-description', entry.description), node('span', 'card-action', '查看适合的内容'));
    button.addEventListener('click', () => {
      refs.audienceFilter.value = entry.id;
      refs.topicFilter.value = '';
      refs.search.value = '';
      articleLimit = batchSize;
      renderArticles();
      navigateHomeTo('library');
    });
    return button;
  }
  function topicButton(entry) {
    const button = node('button', 'topic-card');
    button.type = 'button';
    button.append(node('strong', 'card-title', entry.label), node('span', 'card-description', entry.description), node('span', 'card-action', '查看主题内容'));
    button.addEventListener('click', () => {
      refs.topicFilter.value = entry.id;
      refs.search.value = '';
      articleLimit = batchSize;
      renderArticles();
      navigateHomeTo('library');
    });
    return button;
  }
  function renderNavigation() {
    const stage = window.AGE_STAGE?.get();
    const audiencesByStage = {preschool:['care0'],primary:['child5','child9'],middle:['teen12'],high:['teen15'],adult:['adult','access'],educator:['educator','care0','access']};
    const topicsByStage = {preschool:['relationships','rights','safety','skills','body'],primary:['relationships','rights','gender','safety','skills','body'],middle:['relationships','rights','gender','safety','skills','body','health'],high:['relationships','rights','gender','safety','skills','body','sexuality','health'],adult:['relationships','rights','gender','safety','skills','body','sexuality','health'],educator:['relationships','rights','gender','safety','skills','body','sexuality','health']};
    refs.audiences.replaceChildren(...(data.audiences || []).filter(item => (audiencesByStage[stage] || []).includes(item.id)).map(audienceButton));
    refs.topics.replaceChildren(...(data.topics || []).filter(item => (topicsByStage[stage] || []).includes(item.id)).map(topicButton));
  }
  renderNavigation();

  // Narrow terminology aliases only: preserve the reader's words and do not infer intent.
  function equivalentQueries(query) {
    const groups = [
      ['安全套', '避孕套'],
      ['pep', '阻断药'],
      ['性传播感染', '性病'],
      ['月经', '来例假']
    ];
    let terms = new Set([query]);
    groups.forEach(group => {
      const expanded = new Set(terms);
      terms.forEach(term => group.forEach(from => {
        if (term.includes(from)) group.forEach(to => expanded.add(term.replace(from, to)));
      }));
      terms = expanded;
    });
    return Array.from(terms);
  }
  function renderArticles() {
    const audience = refs.audienceFilter.value;
    const topic = refs.topicFilter.value;
    const query = refs.search.value.trim().toLocaleLowerCase();
    const terms = query ? equivalentQueries(query) : [];
    const filtered = data.articles.filter(article => {
      if (!window.AGE_STAGE?.allowsArticle(article)) return false;
      if (audience && !(article.audiences || []).includes(audience)) return false;
      if (topic && article.topic !== topic) return false;
      const corpus = [article.title, article.question, article.summary, article.ageNote,
        labelFor(data.topics || [], article.topic), ...(article.sections || []).map(s => `${s.heading} ${s.body}`)].join(' ').toLocaleLowerCase();
      return !query || terms.some(term => corpus.includes(term));
    });
    refs.results.replaceChildren();
    refs.count.textContent = `找到 ${filtered.length} 篇内容`;
    refs.empty.hidden = filtered.length > 0;
    refs.articleMore.hidden = filtered.length <= articleLimit;
    filtered.slice(0, articleLimit).forEach(article => {
      const card = node('article', 'article-card');
      const meta = node('p', 'article-card-meta', [labelFor(data.topics || [], article.topic), article.readingTime].filter(Boolean).join(' · '));
      const heading = node('h3', 'article-card-title');
      const link = node('a', 'article-card-link', article.title);
      link.href = articleUrl(article.id);
      heading.append(link);
      const summary = node('p', 'article-card-summary', article.summary || article.question || '');
      const audienceText = (article.audiences || []).map(id => labelFor(data.audiences || [], id)).filter(Boolean).join('、');
      const extra = node('p', 'article-card-audience', audienceText ? `适合：${audienceText}` : '');
      card.append(meta, heading, summary, extra, node('p', 'article-card-status', article.reviewStatus || '尚未经过独立专业审核'));
      refs.results.append(card);
    });
  }
  const isVideo = resource => Boolean(resource.isVideo) || ['视频', '频道'].includes(resource.category);
  const isGithub = resource => resource.category === 'GitHub项目';
  const isWebsite = resource => resource.category === '网站参考';
  const resourceFields = [
    ['发布者', 'creator'], ['发布或更新日期', 'published'], ['适用人群', 'audience'], ['主题', 'theme'],
    ['资料简介', 'summary'], ['与任务的相关性', 'relevance'], ['相关依据', 'evidence'], ['适用限制', 'limitations'], ['GitHub 许可标识', 'license'], ['版权与使用', 'copyright'],
    ['核验程度', 'verification'], ['查阅日期', 'accessDate'], ['审核状态', 'reviewStatus']
  ];
  function renderResources() {
    const type = refs.resourceType.value;
    const query = refs.resourceQuery.value.trim().toLocaleLowerCase();
    const filtered = data.resources.filter(resource => {
      if (!window.AGE_STAGE?.allowsResource()) return false;
      if (type === 'video' && !isVideo(resource)) return false;
      if (type === 'evidence' && (isVideo(resource) || isGithub(resource) || isWebsite(resource))) return false;
      if (type === 'github' && !isGithub(resource)) return false;
      if (type === 'websites' && !isWebsite(resource)) return false;
      const corpus = [resource.id, resource.title, resource.creator, resource.platform, resource.category, resource.theme,
        resource.audience, resource.summary, resource.relevance, resource.license, resource.limitations].join(' ').toLocaleLowerCase();
      return !query || corpus.includes(query);
    });
    refs.resources.replaceChildren();
    refs.resourceCount.textContent = `找到 ${filtered.length} 条资料`;
    refs.resourceEmpty.hidden = filtered.length > 0;
    refs.resourceMore.hidden = filtered.length <= resourceLimit;
    filtered.slice(0, resourceLimit).forEach(resource => {
      const card = node('article', 'resource-card');
      const meta = node('p', 'resource-meta', [resource.id, resource.category, resource.platform].filter(Boolean).join(' · '));
      const heading = node('h3', 'resource-title');
      heading.append(externalLink(resource.title || '未命名资料', resource.url, 'resource-link'));
      card.append(meta, heading);
      if (isVideo(resource)) card.append(node('p', 'resource-candidate', '视频或频道候选：未完整审看，适龄性及使用授权待核。'));
      if (isGithub(resource)) card.append(node('p', 'resource-candidate', 'GitHub 项目候选：热度不代表教育或医学质量，内容、运行情况及授权需核查。'));
      if (resource.summary) card.append(node('p', 'resource-summary', resource.summary));
      const details = node('details', 'resource-details');
      details.append(node('summary', '', '查看来源与核验信息'));
      const dl = node('dl', 'resource-fields');
      resourceFields.forEach(([label, key]) => {
        if (!resource[key]) return;
        dl.append(node('dt', '', label), node('dd', '', resource[key]));
      });
      details.append(dl);
      card.append(details);
      refs.resources.append(card);
    });
  }
  function showArticle(originalArticle, preservePosition = false) {
    // Access checks always use the original record in route(); translations are display-only copies.
    const wantsEnglish = window.ZHIXING_I18N?.getLocale?.() === 'en';
    const translated = wantsEnglish ? window.ANATOMY_EN?.[originalArticle.id] : null;
    const isEnglish = Boolean(translated);
    const article = translated ? {
      ...originalArticle, ...translated,
      illustration: originalArticle.illustration,
      sources: (originalArticle.sources || []).map(source => ({...source, name: translated.sourceNames?.[source.url] || source.name}))
    } : originalArticle;
    refs.home.hidden = true;
    refs.article.hidden = false;
    refs.article.replaceChildren();
    const container = node('article', 'article-detail');
    container.lang = isEnglish ? 'en' : 'zh-Hans';
    const origin = window.ZHIXING_TOPIC_ORIGIN;
    const fromTopic = origin?.articleId === originalArticle.id && origin.stage === window.AGE_STAGE?.get() && /^#topic\/[a-z-]+$/.test(origin.hash || '');
    const back = node('a', 'article-return', fromTopic ? (isEnglish ? '← Back to topic' : '← 返回专题') : (isEnglish ? '← Back to the library' : '← 返回知识库'));
    back.href = fromTopic ? origin.hash : '#knowledge';
    const meta = node('p', 'article-meta', [isEnglish && article.topic === 'body' ? 'Body' : labelFor(data.topics || [], article.topic), article.readingTime].filter(Boolean).join(' · '));
    const h1 = node('h1', 'article-title', article.title);
    h1.tabIndex = -1;
    const lead = node('p', 'article-intro', article.summary || article.question || '');
    const notice = node('p', 'article-review', article.reviewStatus || '尚未经过独立专业审核');
    container.append(back, meta, h1, lead);
    if (wantsEnglish && !translated) {
      const missing = node('p', 'article-review', 'English translation is not available for this article; the Chinese original is shown.');
      missing.lang = 'en'; container.insertBefore(missing, h1);
    }
    if (article.question) container.append(node('p', 'article-question', `${isEnglish ? 'You may be wondering: ' : '你可能想问：'}${article.question}`));
    if (article.ageNote) container.append(node('p', 'article-age', article.ageNote.replace('仅在成人阶段显示。', '适合成人阅读。')));
    const reviewer = typeof article.reviewer === 'string' && article.reviewer.trim() ? article.reviewer : '暂无，待审核';
    const updated = typeof article.updatedAt === 'string' && article.updatedAt.trim() ? article.updatedAt : '未记录';
    // Keep review information available next to the references, without interrupting reading.
    // Illustrations are explicitly limited to the adult learning stage.
    if (window.AGE_STAGE?.get() === 'adult' && article.illustration) {
      const media = article.illustration;
      const figure = node('figure', 'article-illustration');
      const img = node('img');
      img.src = media.url;
      img.alt = media.alt;
      img.loading = 'lazy';
      img.addEventListener('error', () => {
        img.hidden = true;
        const fallback = node('p', 'article-image-error', isEnglish ? 'Image unavailable. Use the original image link below.' : '图片暂时无法加载，请通过下方来源链接查看原图。');
        figure.insertBefore(fallback, figure.firstChild);
      }, { once: true });
      const caption = node('figcaption');
      caption.append(node('span', '', `${media.alt} · 作者：${media.author} · ${media.changes} · `));
      caption.append(externalLink('图片来源', media.sourceUrl, 'source-link'));
      caption.append(document.createTextNode(' · '));
      caption.append(externalLink(media.license, media.licenseUrl, 'source-link'));
      figure.append(img, caption);
      window.renderAnatomyLegend?.(figure, article);
      container.append(figure);
    }
    // Additional educational illustrations follow the same adult-stage boundary
    // as the main anatomy figure. Images are not links and can use the site viewer.
    if (window.AGE_STAGE?.get() === 'adult' && Array.isArray(article.extraIllustrations)) {
      article.extraIllustrations.forEach(media => {
        if (!media || typeof media.src !== 'string' || !media.src || typeof media.alt !== 'string' || !media.alt.trim()) return;
        const figure = node('figure', 'article-illustration article-extra-illustration');
        const img = node('img');
        img.src = media.src;
        img.alt = media.alt;
        img.loading = 'lazy';
        img.addEventListener('error', () => {
          img.hidden = true;
          figure.insertBefore(node('p', 'article-image-error', isEnglish ? 'Image unavailable. See the source below.' : '图片暂时无法加载，可查看下方来源。'), figure.firstChild);
        }, { once: true });
        const caption = node('figcaption');
        caption.append(node('span', '', media.caption || media.alt));
        if (media.credit) caption.append(document.createTextNode(` · ${media.credit}`));
        if (media.sourceUrl) {
          caption.append(document.createTextNode(' · '));
          caption.append(externalLink(media.sourceName || (isEnglish ? 'Image source' : '图片来源'), media.sourceUrl, 'source-link'));
        }
        if (media.licenseUrl) {
          caption.append(document.createTextNode(' · '));
          caption.append(externalLink(isEnglish ? 'License' : '许可条款', media.licenseUrl, 'source-link'));
        }
        figure.append(img, caption);
        container.append(figure);
      });
    }
    (article.sections || []).forEach(section => {
      const block = node('section', 'article-section');
      block.append(node('h2', '', section.heading), node('p', '', section.body));
      container.append(block);
    });
    const sources = node('section', 'article-sources');
    sources.append(node('h2', '', isEnglish ? 'References' : '参考资料'));
    if ((article.sources || []).length) {
      const list = node('ul');
      article.sources.forEach(source => {
        const item = node('li');
        item.append(externalLink(source.name, source.url, 'source-link'));
        list.append(item);
      });
      sources.append(list);
    } else sources.append(node('p', '', isEnglish ? 'References have not yet been added.' : '本篇来源待补充。'));
    const reviewDetails = node('details', 'article-review-details');
    reviewDetails.append(node('summary', '', isEnglish ? 'Review and update information' : '审核与更新时间'), notice,
      node('p', 'article-reviewer', `${isEnglish ? 'Independent reviewer: ' : '独立专业审核者：'}${reviewer}`),
      node('p', 'article-updated', `${isEnglish ? 'Last updated: ' : '内容更新时间：'}${updated}`));
    container.append(sources, reviewDetails, node('p', 'article-review-footer', isEnglish ? 'Educational information; not independently reviewed for medical, child protection or legal accuracy. It does not replace professional advice.' : '本内容为科普资料，未经独立医学、儿童保护与法律审签，不代替专业建议。'));
    refs.article.append(container);
    if (!preservePosition) { window.scrollTo(0, 0); h1.focus({ preventScroll: true }); }
  }
  function navigateHomeTo(id) {
    const hash = `#${id}`;
    if (location.hash === hash) {
      route();
      window.scrollTo({top:0,behavior:'instant'});
    } else location.hash = hash;
  }
  function route() {
    if (location.hash.startsWith('#read/')) {
      let id = '';
      try { id = decodeURIComponent(location.hash.slice(6)); } catch (_) { /* malformed link */ }
      const found = data.articles.find(item => item.id === id);
      if (found && window.AGE_STAGE?.allowsArticle(found)) { showArticle(found); return; }
      if (found) {
        refs.home.hidden = true; refs.article.hidden = false;
        refs.article.replaceChildren(node('h1', 'article-title', '此内容不属于当前选择的学习阶段'));
        refs.article.append(node('p', 'article-review', '请先选择合适的学习阶段；紧急求助不受限制。'));
        const help = node('a', 'article-return', '需要帮助'); help.href = '#help'; refs.article.append(help);
        return;
      }
      refs.home.hidden = true;
      refs.article.hidden = false;
      refs.article.replaceChildren(node('h1', 'article-title', '没有找到这篇内容'));
      const back = node('a', 'article-return', '返回知识库');
      back.href = '#knowledge';
      refs.article.append(back);
      return;
    }
    if (location.hash.startsWith('#lesson-')) {
      let id = ''; try { id = decodeURIComponent(location.hash.slice(8)); } catch (_) {}
      const lesson = (window.TEACHING_LESSONS || []).find(item => item.id === id);
      if (lesson && !window.AGE_STAGE?.allowsLesson(lesson)) {
        refs.home.hidden = true; refs.article.hidden = false;
        refs.article.replaceChildren(node('h1', 'article-title', '此课程不属于当前选择的学习阶段'));
        const help = node('a', 'article-return', '需要帮助'); help.href = '#help'; refs.article.append(help);
        return;
      }
    }
    const returningFromArticle = !refs.article.hidden;
    refs.article.hidden = true;
    refs.home.hidden = false;
    // Page-like section transitions and deep links are handled by page-views.js.
    // Keep the previous behavior for installations that do not load that optional script.
    if (location.hash && !refs.home.classList?.contains('page-views-ready')) {
      let targetId = '';
      try { targetId = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
      if (returningFromArticle || targetId === 'library' || targetId === 'help') {
        requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView());
      }
    }
  }
  window.addEventListener('zhixing:localechange', () => {
    if (!location.hash.startsWith('#read/')) return;
    let id = '';
    try { id = decodeURIComponent(location.hash.slice(6)); } catch (_) { return; }
    const original = data.articles.find(item => item.id === id);
    if (original && window.AGE_STAGE?.allowsArticle(original)) showArticle(original, true);
  });
  function resetArticles() { articleLimit = batchSize; renderArticles(); }
  function resetResources() { resourceLimit = batchSize; renderResources(); }
  // A local search: no query is sent to a service or placed in the URL.
  function searchFromHero(query) {
    refs.topicFilter.value = '';
    refs.search.value = String(query || '').trim();
    resetArticles();
    navigateHomeTo('library');
  }
  const heroForm = byId('hero-search');
  const heroQuery = byId('hero-query');
  if (heroForm && heroQuery) {
    heroForm.addEventListener('submit', event => {
      event.preventDefault();
      searchFromHero(heroQuery.value);
    });
    document.querySelectorAll('button[data-query]').forEach(button => {
      button.addEventListener('click', () => {
        const query = button.dataset.query || '';
        heroQuery.value = query;
        searchFromHero(query);
      });
    });
  }
  [refs.audienceFilter, refs.topicFilter].forEach(select => select.addEventListener('change', resetArticles));
  refs.search.addEventListener('input', resetArticles);
  refs.articleMore.addEventListener('click', () => { articleLimit += batchSize; renderArticles(); });
  refs.clear.addEventListener('click', () => {
    refs.audienceFilter.value = '';
    refs.topicFilter.value = '';
    refs.search.value = '';
    resetArticles();
    refs.search.focus();
  });
  refs.resourceQuery.addEventListener('input', resetResources);
  refs.resourceType.addEventListener('change', resetResources);
  refs.resourceMore.addEventListener('click', () => { resourceLimit += batchSize; renderResources(); });
  const caregiverLink = byId('caregiver-link');
  if (caregiverLink) caregiverLink.addEventListener('click', event => {
    event.preventDefault();
    refs.audienceFilter.value = 'educator';
    refs.topicFilter.value = '';
    refs.search.value = '';
    resetArticles();
    navigateHomeTo('library');
  });
  const mobileMenu = byId('mobile-menu');
  if (mobileMenu) mobileMenu.addEventListener('click', event => {
    if (event.target.closest('a')) mobileMenu.open = false;
  });
  window.addEventListener('hashchange', route);
  window.AGE_STAGE?.onChange(() => {
    refs.audienceFilter.value = ''; refs.topicFilter.value = ''; refs.search.value = '';
    articleLimit = batchSize; resourceLimit = batchSize; renderNavigation(); renderArticles(); renderResources(); route();
  });
  renderArticles();
  renderResources();
  route();
})();
