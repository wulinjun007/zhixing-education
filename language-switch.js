/* 界面语言切换；文章、课程和未翻译内容继续显示中文原文。 */
(() => {
  'use strict';
  const KEY = 'zhixing.locale';
  const supported = new Set(['zh-Hans','en']);
  let locale = 'zh-Hans';
  try { const saved=localStorage.getItem(KEY); if (supported.has(saved)) locale=saved; } catch (_) {}
  const words = {
    '跳到主要内容':'Skip to main content','/ 身体与成长':'/ Bodies & Growing Up',
    '分龄学习':'Learning stages','知识库':'Knowledge','认识身体':'Understanding the body','课程':'Lessons','科普视频':'Videos','资料':'Resources','需要帮助':'Get help',
    '选择学习阶段':'Choose a learning stage','默认展示学前阶段，建议照护者陪同；可随时切换。':'Preschool is shown by default. A caregiver should accompany children; change this at any time.',
    '3–6 岁 · 学前':'Ages 3–6 · Preschool','6–12 岁 · 小学':'Ages 6–12 · Primary','12–15 岁 · 初中':'Ages 12–15 · Middle school','15–18 岁 · 高中':'Ages 15–18 · High school','18 岁及以上 · 成人':'Ages 18+ · Adults','家长与教育者':'Parents & educators',
    '探索':'Explore','资料与来源':'Sources','关于阶段与隐私':'About stages & privacy',
    '年龄仅用于内容分流，边界年龄有重叠，请按实际学段选择，18 岁也可选成人；可随时更换，不是年龄身份验证。选择只在当前页面内使用，不要求填写真实年龄或私密经历。外部图片由第三方提供，加载时可能产生访问记录。':'Stages filter content and overlap at the boundaries; choose the appropriate school stage. At 18 you may also choose the adult stage. This is not age verification. The selection stays on this page; no real age or private experiences are requested. Third-party images may record visits.',
    '身体 · 关系 · 成长':'Bodies · Relationships · Growing up','今天，你想认识':'What would you like','什么？':'to learn today?',
    '把值得了解的问题，认真说清楚。':'Clear answers to questions that matter.','开始认识自己':'Start exploring',
    '第一次月经':'First period','理解同意':'Understanding consent','网络与隐私':'Online privacy','避孕与防护':'Contraception & protection','分龄课程':'Age-appropriate lessons','找到帮助':'Find help','从真实视频，开始学习':'Explore educational videos','搜索你关心的问题':'Search for a topic','搜索':'Search','什么是同意':'What is consent?','安全套怎么用':'How to use a condom',
    '内容审核中':'Content awaiting review','学习路径':'Learning path','找到适合的学习方式':'Find a learning path','成长阶段':'Growing up','从适合自己的内容开始':'Start with content for you','从一个问题，找到相关内容':'Find answers to your questions','输入你想了解的问题':'Enter a question','适用读者':'Audience','全部读者':'All audiences','查看更多结果':'Show more results','学习主题':'Topics','你想了解什么？':'What would you like to learn?','知识要点':'Key points','换一种方式，认识自己':'Another way to learn','关键知识要点':'Key points','科普视频候选':'Video candidates','原平台视频':'Original videos','更多真实科普视频':'More educational videos','学习课程':'Lessons','一起练习，把知识用起来':'Learn and practise','全部主题':'All topics','问题与文章':'Questions & articles','把问题，慢慢说清楚':'Explore your questions','搜索知识':'Search knowledge','清除筛选':'Clear filters','查看更多文章':'Show more articles','暂时没有找到相关内容':'No matching content found',
    '给照护者与教育者':'For caregivers & educators','先照顾好自己的安全':'Put your safety first','资料与来源':'Sources & references','把来源留在这里':'Our sources','关于资料候选':'About candidate resources','搜索资料':'Search resources','资料类型':'Resource type','全部资料':'All resources','查看更多资料':'Show more resources','开始探索':'Explore','了解更多':'Learn more','视频':'Videos','科普资料不能代替医疗建议':'Educational information is not a substitute for medical advice.',
    '复制 110':'Copy 110','复制 120':'Copy 120','号码用途说明 ↗':'About these numbers ↗',
    '返回知识库':'Back to knowledge','← 返回知识库':'← Back to knowledge','展开或收起视频':'Open or close video','在 B 站打开原视频 ↗':'Open the original video on Bilibili ↗',
    '查看来源与核验信息':'View source and verification','查看适合的内容':'Explore content','查看主题内容':'Explore topic','没有找到匹配的资料，请更换关键词或类型。':'No resources found. Try another keyword or type.',
    '没有找到符合条件的课程，请尝试更换读者或主题。':'No lessons found. Try another audience or topic.','没有找到匹配的内容，可以换个关键词或读者试试。':'No results found. Try another keyword or audience.'
  };
  const stageNames = {preschool:'Preschool (ages 3–6, with a caregiver)',primary:'Primary (ages 6–12)',middle:'Middle school (ages 12–15)',high:'High school (ages 15–18)',adult:'Adult (18+)',educator:'Parents and educators'};
  const stageShort = {preschool:'Preschool',primary:'Primary',middle:'Middle school',high:'High school',adult:'Adult',educator:'Educator'};
  const roots = '.av-header, .stage-bar, .av-hero, .av-featured, .av-search, .notice, .section-heading, .knowledge-controls, .resource-controls, .filter-panel, .teaching-filters, .results-head, .result-count, .section-hint, .knowledge-note, .empty, .more-button, .link-button, .site-footer, #article-view .article-return, .help-copy';
  const original = new WeakMap();
  const rootElements = () => document.querySelectorAll(roots);
  function translateText(node) {
    // The tab row sets its own labels and lang attributes (top-tabs.js).
    if(node.parentElement?.closest('.top-tabs')) return;
    const current=node.nodeValue;
    if (!original.has(node)) original.set(node,current);
    const source=original.get(node);
    const translated = words[source.trim()];
    let result = source;
    if (locale === 'en' && translated) result=source.replace(source.trim(),translated);
    else if (locale === 'en') {
      const count=source.trim().match(/^找到\s*(\d+)\s*(篇内容|节课程|条资料|条结果)$/);
      if(count) { const kinds={'篇内容':'articles','节课程':'lessons','条资料':'resources','条结果':'results'};result=`${count[1]} ${kinds[count[2]]} found`; }
    }
    if (node.nodeValue !== result) node.nodeValue=result;
    const parent=node.parentElement;
    if(parent && parent.children.length===0 && parent.childNodes.length===1) {
      if(locale==='en' && result!==source) parent.lang='en';
      else if(parent.lang==='en') parent.removeAttribute('lang');
    }
  }
  function translateRoots() {
    rootElements().forEach(root => {
      const walker=document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;while((node=walker.nextNode())) translateText(node);
    });
  }
  function stageStatus() {
    const value=document.getElementById('stage-select')?.value || '';
    const status=document.getElementById('stage-status');
    const toggle=document.getElementById('stage-toggle');
    const toggleText=document.getElementById('stage-toggle-text');
    if (status) {
      const chinese = value ? `当前学习阶段：${window.AGE_STAGE?.definitions.find(x=>x.id===value)?.label || ''}。此筛选不验证年龄；内容尚待专业审核。` : '请选择学习阶段；紧急求助始终可用。此筛选不验证年龄。';
      const english = value ? `Current stage: ${stageNames[value]}. This filter does not verify age. Content awaits professional review.` : 'Choose a stage; urgent help is always available. This is not age verification.';
      const text=locale==='en'?english:chinese;if(status.textContent!==text)status.textContent=text;status.lang=locale;
    }
    if(toggleText) {
      const cn={preschool:'学前',primary:'小学',middle:'初中',high:'高中',adult:'成人',educator:'教育者'};
      const text=locale==='en'?(value?`Stage · ${stageShort[value]}`:'Choose stage'):(value?`阶段 · ${cn[value]}`:'选择阶段');
      if(toggleText.textContent!==text)toggleText.textContent=text;toggleText.lang=locale;
    }
    if(toggle) toggle.setAttribute('aria-label',locale==='en'?`Learning stage: ${stageNames[value] || 'not selected'}. Activate to change.`:`学习阶段：${document.getElementById('stage-select')?.selectedOptions[0]?.textContent || '尚未选择'}。点击切换学习阶段`);
  }
  function placeholderTexts() {
    document.querySelectorAll('input[placeholder]').forEach(input=>{
      if (!input.dataset.zhPlaceholder) input.dataset.zhPlaceholder=input.placeholder;
      // Stage-specific prompts are supplied in Chinese by stage-control; they are examples only.
      if(locale==='en') input.placeholder='Search (Chinese content)';
      else {
        const stage=window.AGE_STAGE?.get();
        const examples={preschool:'例如：身体、边界、求助',primary:'例如：成长、隐私、朋友',middle:'例如：青春期、同意、网络安全',high:'例如：同意、避孕、健康',adult:'例如：身体、沟通、避孕',educator:'例如：分龄教学、支持、资料'};
        input.placeholder=['hero-query','article-search','unified-query'].includes(input.id) ? (examples[stage] || '先选择学习阶段，再输入问题') : input.dataset.zhPlaceholder;
      }
      input.lang=locale;
    });
  }
  const header=document.querySelector('.av-header');
  const control=document.createElement('div');control.className='language-control';control.lang='en';
  const label=document.createElement('label');label.htmlFor='site-language';label.textContent='Language / 语言';
  const select=document.createElement('select');select.id='site-language';select.setAttribute('aria-label','Language / 语言');
  [['zh-Hans','简体中文'],['en','English']].forEach(([value,text])=>{const option=document.createElement('option');option.value=value;option.textContent=text;select.append(option);});
  select.value=locale;control.append(label,select);header?.append(control);
  const note=document.createElement('p');note.className='language-coverage';note.lang='en';note.textContent='English covers navigation, selected controls and six adult anatomy articles. Other articles, lessons, videos and some labels remain in Chinese; translations and medical content await independent professional review.';note.hidden=locale!=='en';
  const main=document.getElementById('main');main?.prepend(note);
  function render() {
    document.documentElement.lang=locale;
    document.querySelectorAll('main, .stage-bar, .av-header, .site-footer').forEach(el=>{el.lang='zh-Hans';});
    control.lang='en';note.hidden=locale!=='en';select.value=locale;
    document.title=locale==='en'?'Zhixing | Learning about bodies and relationships':'知性｜视频知识探索';
    translateRoots();stageStatus();placeholderTexts();
  }
  let running=false;
  function refresh(){if(running)return;running=true;try{translateRoots();stageStatus();placeholderTexts();}finally{running=false;}}
  const api={getLocale:()=>locale,setLocale(value){if(!supported.has(value))return false;locale=value;try{localStorage.setItem(KEY,locale)}catch(_){}render();window.dispatchEvent(new CustomEvent('zhixing:localechange',{detail:{locale}}));return true;}};
  window.ZHIXING_I18N=api;
  select.addEventListener('change',()=>api.setLocale(select.value));
  document.getElementById('stage-select')?.addEventListener('change',refresh);
  render();
  if(typeof MutationObserver!=='undefined')new MutationObserver(refresh).observe(document.body,{childList:true,subtree:true});
})();
