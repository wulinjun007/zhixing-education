/* 首页目录按学习阶段提供站内入口；所有查询仍使用现有分龄过滤。 */
(() => {
  'use strict';
  const list = document.getElementById('directory-list');
  const stageStatus = document.getElementById('directory-stage');
  if (!list || !stageStatus || !window.AGE_STAGE) return;
  const assets = {
    blossom:'https://images.pexels.com/photos/7394448/pexels-photo-7394448.jpeg?auto=compress&w=1400',
    family:'https://images.pexels.com/photos/8035978/pexels-photo-8035978.jpeg?auto=compress&w=1400',
    mother:'https://images.pexels.com/photos/5094014/pexels-photo-5094014.jpeg?auto=compress&w=1400',
    friends:'https://images.pexels.com/photos/7267090/pexels-photo-7267090.jpeg?auto=compress&w=1400',
    access:'https://images.pexels.com/photos/7698665/pexels-photo-7698665.jpeg?auto=compress&w=1400',
    school:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/An_ICS_volunteer_delivers_a_sexual_health_lesson.jpg/960px-An_ICS_volunteer_delivers_a_sexual_health_lesson.jpg',
    period:'https://images.pexels.com/photos/3958548/pexels-photo-3958548.jpeg?auto=compress&w=1400',
    notebook:'https://images.pexels.com/photos/5554650/pexels-photo-5554650.jpeg?auto=compress&w=1400',
    book:'https://images.pexels.com/photos/30756622/pexels-photo-30756622.jpeg?auto=compress&w=1400',
    meds:'https://images.pexels.com/photos/13105348/pexels-photo-13105348.jpeg?auto=compress&w=1400',
    health:'https://images.pexels.com/photos/5995033/pexels-photo-5995033.jpeg?auto=compress&w=1400',
    consultation:'https://images.pexels.com/photos/6129681/pexels-photo-6129681.jpeg?auto=compress&w=1400'
  };
  const all=['preschool','primary','middle','high','adult','educator'];
  const older=['middle','high','adult','educator'];
  const mature=['high','adult','educator'];
  const items=[
    {id:'body',zh:'认识身体',en:'The Human Body',query:'身体',image:'blossom',stages:all},
    {id:'puberty',zh:'青春期与成长',en:'Puberty and Growing Up',query:'青春期',image:'school',stages:['primary','middle','high','educator']},
    {id:'period',zh:'月经与身体变化',en:'Periods and Body Changes',query:'月经',image:'period',stages:['primary','middle','high','adult','educator']},
    {id:'relationships',zh:'关系与沟通',en:'Relationships and Communication',query:'沟通',image:'friends',stages:all},
    {id:'boundaries',zh:'身体边界与同意',en:'Boundaries and Consent',query:'边界',image:'family',stages:all},
    {id:'intimacy',zh:'亲密关系与身体',en:'Intimacy and the Body',query:'亲密',image:'book',stages:mature},
    {id:'gender',zh:'性别与性取向',en:'Gender and Orientation',query:'性取向',image:'access',stages:older},
    {id:'contraception',zh:'避孕与生育选择',en:'Contraception and Reproductive Choices',query:'避孕',image:'meds',stages:mature},
    {id:'sti',zh:'性传播感染与健康',en:'Sexually Transmitted Infections',query:'感染',image:'health',stages:mature},
    {id:'privacy',zh:'网络、隐私与信息',en:'Privacy and Information',query:'隐私',image:'notebook',stages:all},
    {zh:'学习课程',en:'Learning Together',href:'#teaching',image:'school',stages:all},
    {zh:'文章与常见问题',en:'Questions and Articles',href:'#library',image:'book',stages:all},
    {zh:'找到帮助',en:'Finding Support',href:'#help',image:'consultation',stages:all}
  ];
  const stageLabel={preschool:'学前阶段（3–6 岁照护者）',primary:'小学阶段',middle:'初中阶段',high:'高中阶段',adult:'成人',educator:'家长与教育者'};
  const stageEnglish={preschool:'Preschool with a caregiver',primary:'Primary school',middle:'Middle school',high:'High school',adult:'Adults',educator:'Parents and educators'};
  function render() {
    const stage=window.AGE_STAGE.get();
    const en=window.ZHIXING_I18N?.getLocale?.()==='en';
    document.getElementById('directory-title').textContent=en?'Start by knowing yourself':'从认识自己开始';
    document.getElementById('directory-description').textContent=en?'Explore bodies, relationships and growing up with clear, considerate guidance.':'以清楚、温和的方式，了解身体、关系与成长。';
    document.getElementById('directory-credit-text').textContent=en?'Illustrative photos of everyday scenes and supplies · ':'图片为日常场景或用品示意 · ';
    document.getElementById('directory-credit-link').textContent=en?'Image sources and licenses':'图片来源与许可';
    list.setAttribute('aria-label',en?'Topics by learning stage':'分龄主题目录');
    stageStatus.textContent=en ? `Showing topics for: ${stageEnglish[stage] || 'this stage'}. Change the stage at any time.` : `正在展示：${stageLabel[stage] || '当前阶段'}适合的内容。可随时切换学习阶段。`;
    stageStatus.lang=en?'en':'zh-Hans';
    list.replaceChildren();
    items.filter(item=>item.stages.includes(stage)).forEach(item=>{
      const link=document.createElement('a');link.className='directory-card';link.href=item.href||`#topic/${item.id}`;
      const image=document.createElement('img');image.dataset.photoSubject=item.image;image.src=assets[item.image];image.alt='';image.loading='lazy';image.decoding='async';image.referrerPolicy='no-referrer';
      image.addEventListener('error',()=>{image.hidden=true;},{once:true});
      const text=document.createElement('span');text.className='directory-card-text';
      const isPreschoolPrivacy=stage==='preschool' && item.query==='隐私';
      const zh=isPreschoolPrivacy?'隐私与安全':item.zh, english=isPreschoolPrivacy?'Privacy and Safety':item.en;
      const title=document.createElement('strong');title.textContent=en?english:zh;
      const subtitle=document.createElement('small');subtitle.textContent=en?zh:english;subtitle.lang=en?'zh-Hans':'en';
      const arrow=document.createElement('span');arrow.className='directory-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';
      text.append(title,subtitle);link.append(image,text,arrow);
      list.append(link);
    });
  }
  const topicView=document.getElementById('topic-view');
  const home=document.getElementById('home-page');
  const articleView=document.getElementById('article-view');
  const data=window.CONTENT_DATA;
  const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el;};
  const bodyGroups=[
    {title:'认识生殖结构',ids:['adult-anatomy-internal-female','adult-anatomy-internal-male','adult-anatomy-vulva-clitoris','adult-anatomy-hymen','prior-body-vulva','prior-body-penis']},
    {title:'生殖细胞与身体发育',ids:['adult-anatomy-eggs-ovulation','adult-anatomy-semen-dreams','adult-anatomy-development']},
    {title:'发育、月经与身体变化',ids:['prior-puberty','p03','new-y04','adult-period-cycle-products','adult-breast-development-diversity','age-adult-arousal-variations']},
    {title:'身体护理与常见问题',ids:['p11','age-preschool-body-boundaries','new-y01','age-primary-life-origin','adult-vaginal-discharge','adult-foreskin-care','extra-erection-care','extra-menopause-comfort','extra-postpartum-intimacy','knowledge-self-body']}
  ];
  function articleCard(entry) {
    const card=make('article','topic-entry');
    if(window.AGE_STAGE.get()==='adult' && entry.illustration?.url){
      const image=make('img','topic-entry-image'); image.src=entry.illustration.url; image.alt=entry.illustration.alt; image.loading='lazy';
      image.addEventListener('error',()=>{image.hidden=true;},{once:true});card.append(image);
    }
    const text=make('div','topic-entry-copy');const eyebrow=make('p','topic-entry-type','文章');
    const title=make('h3','topic-entry-title');const link=make('a','',entry.title);link.href=`#read/${encodeURIComponent(entry.id)}`;
    link.addEventListener('click',()=>{window.ZHIXING_TOPIC_ORIGIN={hash:location.hash,articleId:entry.id,stage:window.AGE_STAGE.get()};});title.append(link);
    text.append(eyebrow,title,make('p','topic-entry-summary',entry.summary||entry.question||''));
    if(entry.illustration?.url && window.AGE_STAGE.get()==='adult'){
      const credit=make('a','topic-entry-credit','图片来源与许可 ↗');credit.href=entry.illustration.sourceUrl;credit.target='_blank';credit.rel='noopener noreferrer';text.append(credit);
    }
    card.append(text);return card;
  }
  function lessonCard(entry) {
    const card=make('article','topic-entry');const text=make('div','topic-entry-copy');
    const title=make('h3','topic-entry-title');const link=make('a','',entry.title);link.href=`#lesson-${encodeURIComponent(entry.id)}`;
    link.addEventListener('click',()=>{['teaching-audience','teaching-topic'].forEach(id=>{const select=document.getElementById(id);if(select && select.value){select.value='';select.dispatchEvent(new Event('change'));}});const target=document.getElementById(`lesson-${entry.id}`);if(target)target.open=true;});
    title.append(link);text.append(make('p','topic-entry-type','课程'),title,make('p','topic-entry-summary',entry.summary||''));card.append(text);return card;
  }
  function queryText(entry) {return [entry.title,entry.summary,entry.question,entry.ageNote,...(entry.sections||[]).map(x=>`${x.heading||''} ${x.body||''}`),...(entry.objectives||[]),...(entry.steps||[]).map(x=>`${x.title||''} ${x.body||''}`),entry.scenario?.prompt,...(entry.reflection||[])].join(' ');}
  function addGroup(container,title,entries,renderer){if(!entries.length)return;const section=make('section','topic-group');section.append(make('h2','topic-group-title',title));const grid=make('div','topic-entry-grid');entries.forEach(entry=>grid.append(renderer(entry)));section.append(grid);container.append(section);}
  function renderTopic(){
    if(!location.hash.startsWith('#topic/')){topicView.hidden=true;if(!location.hash.startsWith('#read/'))window.ZHIXING_TOPIC_ORIGIN=null;return;}
    const id=decodeURIComponent(location.hash.slice(7));const stage=window.AGE_STAGE.get();const topic=items.find(x=>x.id===id && x.stages.includes(stage));
    home.hidden=true;articleView.hidden=true;topicView.hidden=false;topicView.replaceChildren();
    const content=make('div','topic-inner');const back=make('a','topic-back','← 返回首页');back.href='#home';content.append(back);
    if(!topic){content.append(make('h1','topic-heading','该专题不属于当前学习阶段'),make('p','topic-intro','请在侧边栏切换阶段，或返回首页浏览当前阶段的内容。'));topicView.append(content);return;}
    const name=stage==='preschool' && id==='privacy'?'隐私与安全':topic.zh;
    const banner=make('div','topic-hero');const image=make('img','topic-hero-image');image.src=assets[topic.image];image.alt='';image.addEventListener('error',()=>{image.hidden=true;},{once:true});
    const titleBox=make('div','topic-hero-text');titleBox.append(make('p','topic-hero-kicker',topic.en),make('h1','topic-heading',name));banner.append(image,titleBox);content.append(banner);
    content.append(make('p','topic-intro',`当前阶段：${stageLabel[stage]}。下面只列出当前阶段可阅读的内容，可在侧边栏随时切换。`));
    if(id==='body' && stage!=='adult'){
      const en=window.ZHIXING_I18N?.getLocale?.()==='en';
      const switcher=make('div','topic-adult-switch');switcher.lang=en?'en':'zh-Hans';
      const button=make('button','topic-adult-button',en?'Explore adult body and reproductive anatomy':'查看成人身体与生殖系统');button.type='button';
      button.addEventListener('click',()=>{const selector=document.getElementById('stage-select');if(selector){selector.value='adult';selector.dispatchEvent(new Event('change',{bubbles:true}));}});
      switcher.append(button,make('p','topic-adult-explanation',en?'Changes the content filter to the adult stage. This does not verify age.':'点击后切换到成人学习阶段；这只是内容筛选，不会验证年龄。'));content.append(switcher);
    }
    content.append(make('p','topic-review','内容为编辑初稿，尚未经过独立医学、教育及儿童保护专业审核。'));
    if(id==='body' && stage==='adult'){const source=make('p','topic-reference');const a=make('a','', '参考专题：KnowSex 人类生殖系统 ↗');a.href='https://knowsex.net/main/human-reproductive-system/';a.target='_blank';a.rel='noopener noreferrer';source.append(a,document.createTextNode('（外部网站，含裸露解剖图片）'));content.append(source);}
    const available=(data?.articles||[]).filter(entry=>window.AGE_STAGE.allowsArticle(entry));
    const lessons=(window.TEACHING_LESSONS||[]).filter(entry=>window.AGE_STAGE.allowsLesson(entry));
    if(id==='body'){
      const used=new Set();bodyGroups.forEach(group=>{const chosen=group.ids.map(key=>available.find(x=>x.id===key)).filter(Boolean);chosen.forEach(x=>used.add(x.id));addGroup(content,group.title,chosen,articleCard);});
      const rest=available.filter(x=>x.topic==='body'&&!used.has(x.id));addGroup(content,'更多身体知识',rest,articleCard);
      addGroup(content,'相关课程',lessons.filter(x=>x.topic==='body'),lessonCard);
    }else{
      const query=stage==='preschool'&&topic.query==='沟通'?'表达':topic.query;
      // 青春期和月经专题只匹配标题，避免文章正文顺带提及产生无关结果。
      const directText=x=>x.title||'';
      const matcher=(id==='puberty'||id==='period')?directText:queryText;
      let related=available.filter(x=>matcher(x).includes(query));
      if(id==='gender'){const exact=available.find(x=>x.id==='knowledge-gender-orientation');if(exact)related=[exact,...related.filter(x=>x!==exact)];}
      const relatedLessons=lessons.filter(x=>matcher(x).includes(query));
      addGroup(content,'相关文章',related,articleCard);
      addGroup(content,'相关课程',relatedLessons,lessonCard);
      if(!related.length&&!relatedLessons.length)content.append(make('p','topic-empty','当前阶段的专题内容仍待补充；可以切换阶段或返回首页浏览其他主题。'));
    }
    topicView.append(content);window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',renderTopic);
  window.AGE_STAGE.onChange(renderTopic);
  window.addEventListener('zhixing:localechange',renderTopic);
  renderTopic();
  window.AGE_STAGE.onChange(render);
  window.addEventListener('zhixing:localechange',render);
  render();
})();
