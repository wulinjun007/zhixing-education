/* Two-language text legends for the original educational illustrations.
   Images, source links and licence terms are never altered. */
(() => {
  'use strict';
  const state = new WeakMap();
  const selectedLocale = () => window.ZHIXING_I18N?.getLocale?.() === 'en' ? 'en' : 'zh-Hans';
  const element = (tag, text) => { const n = document.createElement(tag); if (text) n.textContent = text; return n; };
  const link = (text, url) => {
    const a = element('a', text); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a;
  };
  function update(figure, locale) {
    const data = state.get(figure);
    if (!data) return;
    const en = locale === 'en';
    const t = data.translation;
    data.control.value = en ? 'en' : 'zh-Hans';
    data.controlLabel.textContent = en ? 'Legend language' : '图例语言';
    data.content.lang = en ? 'en' : 'zh-Hans';
    data.image.alt = en ? (t.alt || 'An anatomical diagram with Chinese labels.') : data.originalAlt;
    data.image.lang = en ? 'en' : 'zh';
    data.controlContainer.lang = en ? 'en' : 'zh-Hans';
    const fallback = figure.querySelector('.article-image-error');
    if (fallback) { fallback.textContent = en ? 'Image unavailable. Use the original image link below.' : '图片暂时无法加载，请通过下方来源链接查看原图。'; fallback.lang = en ? 'en' : 'zh-Hans'; }
    data.content.replaceChildren();
    data.content.append(element('p', en ? 'The labels in the original image remain in Chinese. This legend explains selected structures; it is not a complete translation of the image. Translation has not been independently reviewed.' : '原图中的标注仍为中文。以下图例只说明部分主要结构，不是原图全部文字的翻译。译文尚未经独立专业审核。'));
    const list = element('dl'); list.className = 'body-legend-terms';
    for (const term of t.legend || []) {
      const first = element('dt', en ? term.en : term.zh);
      const second = element('dd', en ? term.zh : term.en);
      first.lang = en ? 'en' : 'zh'; second.lang = en ? 'zh' : 'en';
      list.append(first, second);
    }
    data.content.append(list);
    const credits = element('p');
    credits.append(document.createTextNode(en ? `Image by ${data.media.author}; unmodified. ` : `图片作者：${data.media.author}；原图未修改。`));
    credits.append(link(en ? 'Original image' : '图片来源', data.media.sourceUrl));
    credits.append(document.createTextNode(' · '));
    credits.append(link(data.media.license, data.media.licenseUrl));
    data.content.append(credits);
  }
  window.renderAnatomyLegend = (figure, article) => {
    const translation = window.ANATOMY_EN?.[article.id]?.illustration;
    const media = article.illustration;
    const image = figure?.querySelector('img');
    if (!image || !media || !translation || !Array.isArray(translation.legend)) return;
    if (state.has(figure)) { update(figure, selectedLocale()); return; }
    const caption = figure.querySelector('figcaption');
    if (!caption) return;
    const label = element('label'); label.className = 'body-legend-control';
    const labelText = element('span');
    const select = element('select');
    const zh = element('option', '中文'); zh.value = 'zh-Hans';
    const en = element('option', 'English'); en.value = 'en';
    select.append(zh, en); label.append(labelText, select);
    const content = element('div'); content.className = 'body-legend-content';
    caption.replaceChildren(label, content);
    state.set(figure, { media, image, translation, control: select, controlContainer: label, controlLabel: labelText, content, originalAlt: media.alt });
    select.addEventListener('change', () => update(figure, select.value));
    update(figure, selectedLocale());
  };
  window.addEventListener('zhixing:localechange', () => {
    document.querySelectorAll('.article-illustration').forEach(figure => update(figure, selectedLocale()));
  });
})();
