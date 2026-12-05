/* 教学内容只在本地渲染；练习选择不会发送或持久保存。 */
(() => {
  'use strict';
  const data = window.CONTENT_DATA;
  const lessons = window.TEACHING_LESSONS;
  const byId = id => document.getElementById(id);
  const refs = {
    audience: byId('teaching-audience'), topic: byId('teaching-topic'),
    count: byId('teaching-count'), list: byId('teaching-list'), empty: byId('teaching-empty')
  };
  if (Object.values(refs).some(item => !item)) return;
  if (!data || !Array.isArray(lessons)) {
    refs.count.textContent = '教学内容暂时无法加载，请检查网站文件是否完整。';
    refs.empty.hidden = true;
    return;
  }
  const make = (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined && content !== null) element.textContent = String(content);
    return element;
  };
  const values = x => Array.isArray(x) ? x : [];
  const detailView = make('div', 'lesson-detail-view');
  refs.list.parentElement?.append(detailView);
  const audienceItems = values(data.audiences);
  const topicItems = values(data.topics);
  const labelFor = (items, id) => (items.find(item => item.id === id) || {}).label || id;
  function initSelect(select, title, items) {
    const first = make('option', '', title);
    first.value = '';
    select.replaceChildren(first);
    items.forEach(item => {
      const option = make('option', '', item.label);
      option.value = item.id;
      select.append(option);
    });
  }
  function externalLink(source) {
    let href = '';
    try {
      const parsed = new URL(source.url);
      if (['https:', 'http:'].includes(parsed.protocol)) href = parsed.href;
    } catch (_) { /* An unverified URL is displayed as text, never as a link. */ }
    if (!href) return make('span', '', `${source.name || '资料'}（链接待核）`);
    const link = make('a', '', source.name || '查看资料');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }
  function listSection(title, entries, className) {
    const section = make('section', className);
    section.append(make('h4', '', title));
    const list = make('ul');
    entries.forEach(entry => list.append(make('li', '', entry)));
    section.append(list);
    return section;
  }
  function card(lesson, isDetail = false) {
    const details = make('details', 'teaching-card');
    details.id = `lesson-${lesson.id}`;
    const summary = make('summary', 'teaching-summary');
    if (!isDetail) {
      summary.addEventListener('click', event => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        location.hash = `#lesson-${encodeURIComponent(lesson.id)}`;
      });
    } else {
      details.open = true;
      summary.addEventListener('click', event => event.preventDefault());
      details.removeAttribute('id');
      details.dataset.lessonId = lesson.id;
    }
    const summaryText = make('span', 'teaching-summary-text');
    const title = make('strong', 'teaching-title', lesson.title);
    if (isDetail) summaryText.append(title);
    else {
      const link = make('a', 'teaching-detail-link');
      link.href = `#lesson-${encodeURIComponent(lesson.id)}`;
      link.append(title);
      summaryText.append(link);
    }
    summaryText.append(make('span', 'teaching-description', lesson.summary));
    const metaParts = isDetail
      ? [values(lesson.audiences).map(id => labelFor(audienceItems, id)).join('、'), labelFor(topicItems, lesson.topic), lesson.duration]
      : [labelFor(topicItems, lesson.topic), lesson.duration];
    const meta = make('span', 'teaching-meta', metaParts.filter(Boolean).join(' · '));
    summary.append(summaryText, meta);
    details.append(summary);
    const body = make('div', 'teaching-body');
    body.append(listSection('学习目标', values(lesson.objectives), 'teaching-objectives'));
    const steps = make('section', 'teaching-steps');
    steps.append(make('h4', '', '学习步骤'));
    const stepList = make('ol');
    values(lesson.steps).forEach(step => {
      const li = make('li');
      li.append(make('strong', '', step.title), make('p', '', step.body));
      stepList.append(li);
    });
    steps.append(stepList);
    body.append(steps);
    if (lesson.scenario) {
      const scenario = make('section', 'teaching-scenario');
      scenario.append(make('h4', '', '情境练习'), make('p', '', lesson.scenario.prompt));
      const options = make('div', 'teaching-options');
      const feedback = make('p', 'teaching-feedback');
      feedback.setAttribute('aria-live', 'polite');
      feedback.setAttribute('role', 'status');
      const buttons = [];
      values(lesson.scenario.choices).forEach(choice => {
        const button = make('button', 'teaching-choice', choice.text);
        button.type = 'button';
        button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', () => {
          buttons.forEach(item => item.setAttribute('aria-pressed', item === button ? 'true' : 'false'));
          feedback.textContent = choice.feedback || '';
        });
        buttons.push(button);
        options.append(button);
      });
      scenario.append(options, feedback);
      body.append(scenario);
    }
    body.append(listSection('想一想', values(lesson.reflection), 'teaching-reflection'));
    const sources = make('section', 'teaching-sources');
    sources.append(make('h4', '', '参考资料'));
    const sourceList = make('ul');
    values(lesson.sources).forEach(source => {
      const li = make('li');
      li.append(externalLink(source));
      sourceList.append(li);
    });
    sources.append(sourceList);
    const reviewer = typeof lesson.reviewer === 'string' && lesson.reviewer.trim() ? lesson.reviewer : '暂无，待审核';
    const updated = typeof lesson.updatedAt === 'string' && lesson.updatedAt.trim() ? lesson.updatedAt : '未记录';
    body.append(sources, make('p', 'teaching-review', lesson.reviewStatus || '内容尚待专业审核。'), make('p', 'teaching-reviewer', `独立专业审核者：${reviewer}`), make('p', 'teaching-updated', `内容更新时间：${updated}`));
    details.append(body);
    return details;
  }
  function render() {
    const selectedAudience = refs.audience.value;
    const selectedTopic = refs.topic.value;
    const found = lessons.filter(item => window.AGE_STAGE?.allowsLesson(item) && (!selectedAudience || values(item.audiences).includes(selectedAudience)) && (!selectedTopic || item.topic === selectedTopic));
    refs.list.replaceChildren(...found.map(lesson => card(lesson)));
    refs.count.textContent = `找到 ${found.length} 节课程`;
    refs.empty.hidden = found.length !== 0;
    renderDetail();
  }
  function renderDetail() {
    detailView.replaceChildren();
    if (!location.hash.startsWith('#lesson-')) return;
    let id = '';
    try { id = decodeURIComponent(location.hash.slice(8)); } catch (_) { /* malformed link */ }
    const lesson = lessons.find(item => item.id === id);
    const back = make('a', 'lesson-detail-back', '← 返回课程列表');
    back.href = '#teaching';
    detailView.append(back);
    if (!lesson) {
      detailView.append(make('h1', 'lesson-detail-title', '没有找到这节课程'));
      return;
    }
    if (!window.AGE_STAGE?.allowsLesson(lesson)) return;
    detailView.append(card(lesson, true));
  }
  function updateFilterOptions() {
    const available = lessons.filter(item => window.AGE_STAGE?.allowsLesson(item));
    const audiences = new Set(available.flatMap(item => values(item.audiences)));
    const topics = new Set(available.map(item => item.topic));
    initSelect(refs.audience, '所有学习对象', audienceItems.filter(item => audiences.has(item.id)));
    initSelect(refs.topic, '所有主题', topicItems.filter(item => topics.has(item.id)));
  }
  updateFilterOptions();
  window.AGE_STAGE?.onChange(() => { updateFilterOptions(); render(); });
  refs.audience.addEventListener('change', render);
  refs.topic.addEventListener('change', render);
  window.addEventListener('hashchange', renderDetail);
  render();
})();
