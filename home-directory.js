/* 首页目录按学习阶段提供站内入口；所有查询仍使用现有分龄过滤。 */
(() => {
  'use strict';
  const list = document.getElementById('directory-list');
  const stageStatus = document.getElementById('directory-stage');
  if (!list || !stageStatus || !window.AGE_STAGE) return;
  const assets = {
    blossom:'assets/home/pexels-7394448.jpg',
    family:'assets/home/pexels-8035978.jpg',
    mother:'assets/home/pexels-5094014.jpg',
    friends:'assets/home/pexels-7267090.jpg',
    access:'assets/home/pexels-7698665.jpg',
    school:'assets/home/commons-sexual-health-lesson.jpg',
    period:'assets/home/pexels-3958548.jpg',
    notebook:'assets/home/pexels-5554650.jpg',
    book:'assets/home/pexels-30756622.jpg',
    meds:'assets/home/pexels-13105348.jpg',
    health:'assets/home/pexels-5995033.jpg',
    consultation:'assets/home/pexels-6129681.jpg'
  };
  const all=['preschool','primary','middle','high','adult','educator'];
  const older=['middle','high','adult','educator'];
  const mature=['high','adult','educator'];
  const items=[
    {id:'body',zh:'认识身体',en:'The Human Body',query:'身体',image:'blossom',stages:all},
    {id:'puberty',zh:'青春期与成长',en:'Puberty and Growing Up',query:'青春期',image:'school',stages:['primary','middle','high','adult','educator']},
    {id:'period',zh:'月经与身体变化',en:'Periods and Body Changes',query:'月经',image:'period',stages:['primary','middle','high','adult','educator']},
    {id:'relationships',zh:'关系与沟通',en:'Relationships and Communication',query:'沟通',image:'friends',stages:all},
    {id:'boundaries',zh:'身体边界与同意',en:'Boundaries and Consent',query:'边界',image:'family',stages:all},
    {id:'intimacy',zh:'亲密关系与身体',en:'Intimacy and the Body',query:'亲密',image:'book',stages:mature},
    {id:'physiology',zh:'性生理与身体反应',en:'Sexual Physiology and Body Responses',query:'身体反应',image:'health',stages:['adult','educator']},
    {id:'gender',zh:'性别与性取向',en:'Gender and Orientation',query:'性取向',image:'access',stages:older},
    {id:'contraception',zh:'避孕与生育选择',en:'Contraception and Reproductive Choices',query:'避孕',image:'meds',stages:mature},
    {id:'sti',zh:'性传播感染与健康',en:'Sexually Transmitted Infections',query:'感染',image:'health',stages:mature},
    {id:'privacy',zh:'网络、隐私与信息',en:'Privacy and Information',query:'隐私',image:'notebook',stages:all},
    {zh:'学习课程',en:'Learning Together',href:'#teaching',image:'school',stages:all},
    {zh:'文章与常见问题',en:'Questions and Articles',href:'#library',image:'book',stages:all},
    {zh:'找到帮助',en:'Finding Support',href:'#help',image:'consultation',stages:all}
  ];
  // Explicit topic memberships preserve closely related content even when its title uses different words.
  // New records can opt into these pages using the corresponding topic identifier.
  const topicMappings={
    puberty:{articles:['p04','prior-puberty','new-y04','new-y07','adult-breast-development-diversity','adult-anatomy-semen-dreams'],lessons:['puberty-periods','puberty-changes'],topics:['puberty'],keywords:['青春期','身体发育','生长发育','遗精','月经初潮']},
    period:{articles:['p03','new-y05','adult-period-cycle-products','adult-anatomy-eggs-ovulation','extra-menopause-comfort','extra-unusual-bleeding'],lessons:['puberty-periods'],topics:['period','menstruation'],keywords:['月经','经期','痛经','绝经']},
    relationships:{articles:['p02','p05','prior-consent','prior-intimacy','new-y03','new-y08','extra-desire-communication','knowledge-controlling-relationship'],lessons:['consent-dialogue','adult-communication','adult-first-intimacy'],topics:['relationships'],keywords:['亲密关系','伴侣沟通','朋友之间','同伴压力']},
    boundaries:{articles:['p01','p05','prior-consent','prior-support','new-y01','new-y02','new-y11','age-preschool-body-boundaries','age-primary-school-respect'],lessons:['care-respect','child-boundary','consent-dialogue','age-lesson-preschool-boundaries','age-lesson-primary-respect'],topics:['boundaries','consent'],keywords:['身体边界','身体自主','性同意','尊重边界']},
    intimacy:{articles:['p08','prior-intimacy','prior-pain','prior-myths','extra-desire-communication','extra-menopause-comfort','extra-postpartum-intimacy','age-adult-intimacy-basics','age-adult-myths-evidence'],lessons:['adult-communication','adult-first-intimacy'],topics:['intimacy'],keywords:['亲密接触','亲密行为','性行为','性交疼痛']},
    physiology:{articles:['age-adult-arousal-variations','prior-body-vulva','prior-body-penis','extra-erection-care','adult-anatomy-vulva-clitoris','adult-anatomy-semen-dreams','extra-desire-communication','extra-menopause-comfort','age-adult-myths-evidence'],lessons:['adult-communication'],topics:['physiology','sexual-physiology'],keywords:['性生理','性反应','身体反应','性唤起','性高潮','勃起变化']},
    gender:{articles:['p02','new-y10','knowledge-gender-orientation'],lessons:[],topics:['gender','orientation'],keywords:['性别认同','性别表达','性取向']},
    contraception:{articles:['p07','prior-contraception','prior-condom','prior-emergency','prior-pregnancy-test','extra-barrier-care','extra-fertility-planning','knowledge-fertility-window','knowledge-contraception-compare','knowledge-pregnancy-options'],lessons:['protect-pregnancy-sti','adult-health-options','adult-condom-steps'],topics:['contraception'],keywords:['避孕','安全套','受孕','怀孕检测','验孕']},
    sti:{articles:['p07','prior-sti','prior-hiv-pep','extra-hpv-screen','extra-hepatitis-b','extra-testing-window','extra-barrier-care','knowledge-sti-specific','knowledge-hiv-treatment','topic-sti-syphilis','topic-sti-gonorrhoea','topic-sti-genital-warts','topic-sti-hiv-aids'],lessons:['protect-pregnancy-sti','urgent-care'],topics:['sti','sexual-health-infections'],keywords:['性传播感染','性传播疾病','梅毒','淋病','衣原体','HIV','HPV']},
    privacy:{articles:['p01','p06','new-y02','new-y06','new-y09','new-y11','age-primary-school-respect','knowledge-check-claims'],lessons:['child-privacy','online-pressure','age-lesson-primary-respect'],topics:['privacy','information'],keywords:['网络隐私','网络安全','健康信息','私密照片','网络骚扰']}
  };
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
      const mapping=topicMappings[id] || {articles:[],lessons:[],topics:[id],keywords:[]};
      const matches=(entry,explicitIds)=>{
        if(explicitIds.includes(entry.id) || mapping.topics.includes(entry.topic)) return true;
        // Limit fallback keywords to title and summary, so passing mentions in the body do not flood a topic.
        const overview=[entry.title,entry.summary,entry.question].filter(Boolean).join(' ').toLocaleLowerCase();
        return mapping.keywords.some(word=>overview.includes(word.toLocaleLowerCase()));
      };
      const related=available.filter(entry=>matches(entry,mapping.articles));
      const relatedLessons=lessons.filter(entry=>matches(entry,mapping.lessons));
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
