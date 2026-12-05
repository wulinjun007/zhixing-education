/* 本地统一检索：按内容类型浏览课程、视频和科普内容。 */
(() => {
  'use strict';
  const data = window.CONTENT_DATA;
  const lessons = window.TEACHING_LESSONS;
  const refs = {
    query: document.getElementById('unified-query'),
    audience: document.getElementById('unified-audience'),
    results: document.getElementById('unified-results'),
    count: document.getElementById('unified-count'),
    empty: document.getElementById('unified-empty'),
    more: document.getElementById('unified-more')
  };
  if (Object.values(refs).some(x => !x)) return;
  if (!data || !Array.isArray(data.articles) || !Array.isArray(lessons)) {
    refs.count.textContent = '知识内容暂时无法加载，请检查网站文件是否完整。';
    refs.empty.hidden = true;
    return;
  }
  const arr = value => Array.isArray(value) ? value : [];
  const el = (tag, cls, text) => {
    const item = document.createElement(tag);
    if (cls) item.className = cls;
    if (text !== undefined) item.textContent = String(text);
    return item;
  };
  const audienceLabels = new Map(arr(data.audiences).map(a => [a.id, a.label]));
  const topicLabels = new Map(arr(data.topics).map(t => [t.id, t.label]));
  const media = [
    { type: '知识要点', id: 'guide-consent', title: '同意与停止', summary: '先询问、倾听，出现犹豫时暂停，尊重随时停止。', audiences: ['teen12','teen15','adult','educator','access'], topic: 'relationships', keywords: '边界 同意 自愿 拒绝 沟通 停止 询问', reviewStatus: '知识要点，内容待专业审核', destination: '#read/prior-consent' },
    { type: '知识要点', id: 'guide-puberty', title: '认识青春期', summary: '了解身体变化、月经和遗精，知道每个人的成长节奏不同。', audiences: ['child9','teen12','teen15','educator'], topic: 'body', keywords: '发育 变化 月经 来例假 梦遗 遗精 生理', reviewStatus: '知识要点，内容待专业审核', destination: '#read/prior-puberty' },
    { type: '知识要点', id: 'guide-help', title: '风险后及时求助', summary: '先到安全地点，尽快接受医疗评估，并寻找可信赖的人支持。', audiences: ['teen15','adult','educator','access'], topic: 'safety', keywords: '求助 怀孕 避孕 侵害 HIV 阻断药 pep 暴露 伤害', reviewStatus: '知识要点，内容待专业审核', destination: '#help' },
    { type: '视频', id: 'video-wet-dream', title: '青春期身体变化：梦遗', summary: 'AMAZE 中文动画，梦遗与青春期身体变化。', audiences: ['teen12','teen15','educator'], topic: 'body', keywords: '遗精 梦遗 发育 青春期', reviewStatus: '视频候选，未完整审看，适龄及授权待核', destination: '#media' },
    { type: '视频', id: 'video-period-products', title: '月经用品怎么认识', summary: 'AMAZE 中文动画，介绍月经用品。', audiences: ['teen12','teen15','educator'], topic: 'body', keywords: '月经 来例假 卫生巾 卫生棉条 月经杯', reviewStatus: '视频候选，未完整审看，适龄及授权待核', destination: '#media' },
    { type: '视频', id: 'video-consent', title: '认识性同意', summary: 'AMAZE 中文动画，认识同意和相互尊重。', audiences: ['teen12','teen15','educator'], topic: 'relationships', keywords: '同意 关系 拒绝 沟通 边界', reviewStatus: '视频候选，未完整审看，适龄及授权待核', destination: '#media' },
    { type: '视频', id: 'video-online-safety', title: '安全上网', summary: 'AMAZE 中文动画，了解网络安全。', audiences: ['teen12','teen15','educator'], topic: 'safety', keywords: '网络安全 上网 互联网 隐私', reviewStatus: '视频候选，未完整审看，适龄及授权待核', destination: '#media' }
  ];
  // The platform supplies a contact sheet for each episode. Show one genuine
  // frame; use the series cover if its preview cannot be reached.
  const seriesCover = 'https://i0.hdslb.com/bfs/archive/beec61a2c53dec09b8d47101e4ec56935d3ab4df.png';
  const episodePreviews = {
    'video-wet-dream':['https://bimp.hdslb.com/videoshotpvhdboss/345152785_71f0cb-0001.jpg',3],
    'video-period-products':['https://bimp.hdslb.com/videoshotpvhdboss/345152788_29ed0b-0001.jpg',3],
    'video-consent':['https://bimp.hdslb.com/videoshotpvhdboss/345153368_4b735b-0001.jpg',4],
    'video-online-safety':['https://bimp.hdslb.com/videoshotpvhdboss/345155279_f9a28b-0001.jpg',5]
  };
  media.filter(entry => entry.type === '视频').forEach(entry => {
    const preview = episodePreviews[entry.id];
    entry.thumbnail = preview[0];
    entry.spriteColumn = preview[1];
  });
  // Use existing media cards as anchors without starting their players.
  if (typeof document.querySelector === 'function') {
    const targets = [
      ['video-wet-dream','details[data-video-id="BV1H54y1V7h1"][data-page="4"]','.media-card'],
      ['video-period-products','details[data-video-id="BV1H54y1V7h1"][data-page="8"]','.media-card'],
      ['video-consent','details[data-video-id="BV1H54y1V7h1"][data-page="17"]','.media-card'],
      ['video-online-safety','details[data-video-id="BV1H54y1V7h1"][data-page="36"]','.media-card']
    ];
    targets.forEach(([id,selector,container]) => {
      const target = document.querySelector(selector)?.closest(container);
      if (target) {
        target.id = `media-${id}`;
        const entry = media.find(item => item.id === id);
        if (entry) entry.destination = `#media-${id}`;
      }
    });
  }
  const allEntries = [
    ...data.articles.map(a => ({ type:'文章', id:a.id, stageIds:a.stageIds, title:a.title, summary:a.summary || a.question || '', audiences:arr(a.audiences), topic:a.topic, keywords:[a.question,a.ageNote,...arr(a.sections).map(s => `${s.heading || ''} ${s.body || ''}`)].join(' '), reviewStatus:a.reviewStatus || '内容待独立专业审核', destination:`#read/${encodeURIComponent(a.id)}` })),
    ...lessons.map(l => ({ type:'课程', id:l.id, stageIds:l.stageIds, title:l.title, summary:l.summary || '', audiences:arr(l.audiences), topic:l.topic, keywords:[...arr(l.objectives),...arr(l.steps).map(s => `${s.title || ''} ${s.body || ''}`),l.scenario?.prompt,...arr(l.reflection)].join(' '), reviewStatus:l.reviewStatus || '内容待独立专业审核', destination:`#lesson-${encodeURIComponent(l.id)}` })),
    ...media,
    ...(window.EXTRA_VIDEO_INDEX || [])
  ];
  // Interleave formats so the first page is not dominated by articles.
  const buckets = ['文章','课程','知识要点','视频'].map(type => allEntries.filter(entry => entry.type === type));
  const entries = [];
  while (buckets.some(bucket => bucket.length)) buckets.forEach(bucket => { if (bucket.length) entries.push(bucket.shift()); });
  function searchTerms(q) {
    let terms = new Set([q]);
    [['安全套','避孕套'],['pep','阻断药'],['性传播感染','性病'],['月经','来例假'],['梦遗','遗精']].forEach(group => {
      const next = new Set(terms);
      terms.forEach(term => group.forEach(from => {
        if (term.includes(from)) group.forEach(to => next.add(term.replace(from,to)));
      }));
      terms = next;
    });
    return [...terms];
  }
  function card(entry) {
    const card = el('article','unified-card');
    card.lang = 'zh-Hans';
    if (entry.type === '视频') {
      // Avoid treating a generic learning photo as a frame from this video.
      // An absent or inaccessible platform frame gets an explicit text placeholder.
      card.dataset.moduleMedia = 'true';
      const cover = el('a', 'unified-video-preview');
      cover.href = entry.destination;
      cover.setAttribute('aria-label', `观看视频：${entry.title}`);
      const placeholder = el('span', 'unified-video-placeholder', '视频');
      cover.append(placeholder);
      if (typeof entry.thumbnail === 'string' && entry.thumbnail) {
        const img = el('img', 'unified-video-image');
        img.alt = entry.spriteColumn !== undefined ? `${entry.title}的视频画面` : `${entry.title}的视频封面`;
        img.loading = 'lazy';
        img.referrerPolicy = 'no-referrer';
        const label = entry.spriteColumn !== undefined ? el('span', 'unified-video-series', '视频画面') : null;
        if (label) {
          img.classList.add('unified-video-sprite');
          img.style.left = `-${entry.spriteColumn * 100}%`;
        }
        img.addEventListener('load', () => { placeholder.hidden = true; });
        img.addEventListener('error', () => {
          if (label && !img.dataset.fallback) {
            img.dataset.fallback = 'true'; img.classList.remove('unified-video-sprite'); img.style.left = '';
            img.alt = 'AMAZE 中文动画系列封面'; label.textContent = '系列封面'; img.src = seriesCover;
          } else { img.hidden = true; placeholder.hidden = false; if (label) label.hidden = true; }
        });
        img.src = entry.thumbnail;
        cover.prepend(img);
        if (label) cover.append(label);
      }
      card.append(cover);
    }
    const english = window.ZHIXING_I18N?.getLocale?.() === 'en' && entry.type === '文章' ? window.ANATOMY_EN?.[entry.id] : null;
    const meta = el('p','unified-meta', english ? 'Article · Body' : `${entry.type} · ${topicLabels.get(entry.topic) || '学习内容'}`);
    const title = el('h3','unified-title');
    const link = el('a','unified-link',english?.title || entry.title);
    if (english) { meta.lang = 'en'; title.lang = 'en'; }

    link.href = entry.destination;
    // Navigate explicitly: filter changes or other DOM updates can remove a
    // result during a click, cancelling the browser's default anchor action.
    if (entry.destination.startsWith('#')) link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (location.hash !== entry.destination) {
        event.preventDefault();
        location.hash = entry.destination;
      }
    });
    if (entry.type === '课程') link.addEventListener('click', () => {
      // Reset only the course filters so that the target is present; the search filter is preserved.
      ['teaching-audience','teaching-topic'].forEach(id => {
        const select = document.getElementById(id);
        if (select && select.value) {
          select.value = '';
          select.dispatchEvent(new Event('change'));
        }
      });
      const target = document.getElementById(`lesson-${entry.id}`);
      if (target) target.open = true;
    });
    title.append(link);
    const audience = entry.audiences.map(id => audienceLabels.get(id) || id).join('、');
    const hint = entry.type === '课程' ? '打开这节课程。' : (entry.type === '知识要点' || entry.type === '视频' ? '前往图文与视频区查看。' : '');
    const summary = el('p','unified-summary',english?.summary || entry.summary);
    const status = el('p','unified-status',english?.reviewStatus || entry.reviewStatus);
    if (english) { summary.lang = 'en'; status.lang = 'en'; }
    card.append(meta,title,summary,el('p','unified-audience',`适用读者：${audience || '待核'}`),status);
    if (hint) card.append(el('p','unified-hint',hint));
    return card;
  }
  const batchSize = 12;
  let limit = batchSize;
  function render() {
    const query = refs.query.value.trim().toLocaleLowerCase();
    const contentType = refs.audience.value;
    const terms = query ? searchTerms(query) : [];
    const found = entries.filter(entry => {
      if (contentType === 'course' && entry.type !== '课程') return false;
      if (contentType === 'video' && entry.type !== '视频') return false;
      if (contentType === 'knowledge' && !['文章','知识要点'].includes(entry.type)) return false;
      // Index translated anatomy text alongside the original in both interface languages.
      const translation = entry.type === '文章' ? window.ANATOMY_EN?.[entry.id] : null;
      const translatedText = translation ? [translation.title,translation.summary,translation.question,...arr(translation.sections).map(section => `${section.heading || ''} ${section.body || ''}`)].join(' ') : '';
      const corpus = [entry.title,entry.summary,entry.keywords,translatedText,topicLabels.get(entry.topic) || '',entry.type].join(' ').toLocaleLowerCase();
      return !query || terms.some(term => corpus.includes(term));
    });
    refs.results.replaceChildren(...found.slice(0,limit).map(card));
    const counts = ['文章','课程','知识要点','视频'].map(type => `${type} ${found.filter(x => x.type === type).length}`);
    refs.count.textContent = `找到 ${found.length} 条内容 · ${counts.join(' · ')} · 已显示 ${Math.min(found.length,limit)} 条`;
    refs.empty.hidden = found.length > 0;
    refs.more.hidden = found.length <= limit;
  }
  refs.audience.replaceChildren();
  [['','全部内容'],['course','课程'],['video','科普视频'],['knowledge','科普文章与知识']].forEach(([value,label]) => {
    const option = el('option','',label);
    option.value = value;
    refs.audience.append(option);
  });
  window.AGE_STAGE?.onChange(() => { refs.audience.value=''; limit=batchSize; render(); });
  refs.query.addEventListener('input', () => { limit = batchSize; render(); });
  refs.audience.addEventListener('change', () => { limit = batchSize; render(); });
  refs.more.addEventListener('click', () => { limit += batchSize; render(); });
  window.addEventListener('zhixing:localechange', () => render());
  render();
})();
