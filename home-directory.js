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
    {id:'body',zh:'认识身体：人类生殖系统',en:'The Human Reproductive System',query:'身体',image:'blossom',stages:all},
    {id:'puberty',zh:'青春期',en:'Puberty and Growing Up',query:'青春期',image:'school',stages:['primary','middle','high','adult','educator']},
    {id:'period',zh:'月经周期',en:'Menstrual Cycle',query:'月经',image:'period',stages:['primary','middle','high','adult','educator']},
    {id:'relationships',zh:'关系与沟通',en:'Relationships and Communication',query:'沟通',image:'friends',stages:all},
    {id:'boundaries',zh:'身体边界与同意',en:'Boundaries and Consent',query:'边界',image:'family',stages:all},
    {id:'intimacy',zh:'性行为',en:'Sexual Activity',query:'亲密',image:'book',stages:mature},
    {id:'physiology',zh:'性生理',en:'Sexual Physiology',query:'身体反应',image:'health',stages:['adult','educator']},
    {id:'gender',zh:'性取向',en:'Sexual Orientation',query:'性取向',image:'access',stages:older},
    {id:'contraception',zh:'避孕',en:'Contraception',query:'避孕',image:'meds',stages:mature},
    {id:'sti',zh:'性传播疾病',en:'Sexually Transmitted Infections',query:'感染',image:'health',stages:mature},
    {id:'privacy',zh:'性与信息',en:'Sex and Information',query:'隐私',image:'notebook',stages:all},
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
  const featured = document.createElement('div');
  featured.className = 'home-featured-learning';
  list.before(featured);
  function learningCard(item, kind) {
    const link=document.createElement('a'); link.className='learning-card learning-card-'+kind; link.href=item.href;
    const image=document.createElement('img'); image.src=item.image; image.alt=''; image.loading='lazy'; image.decoding='async'; image.referrerPolicy='no-referrer';
    image.addEventListener('error',()=>{image.hidden=true;},{once:true});
    const visual=document.createElement('span'); visual.className='learning-card-visual'; visual.append(image);
    if(kind==='video') { const play=document.createElement('span'); play.className='learning-play'; play.setAttribute('aria-hidden','true'); play.textContent='▶'; visual.append(play); }
    const body=document.createElement('span'); body.className='learning-card-body';
    const meta=document.createElement('span'); meta.className='learning-card-meta'; meta.textContent=item.meta;
    const title=document.createElement('strong'); title.textContent=item.title;
    const desc=document.createElement('span'); desc.className='learning-card-description'; desc.textContent=item.summary;
    body.append(meta,title,desc); link.append(visual,body); return link;
  }
  function featuredGroup(title, more, href, entries, kind) {
    if(!entries.length) return;
    const section=document.createElement('section'); section.className='learning-group';
    const top=document.createElement('div'); top.className='learning-group-heading';
    const heading=document.createElement('h2'); heading.textContent=title;
    const allLink=document.createElement('a'); allLink.href=href; allLink.textContent=more+' →';
    top.append(heading,allLink);
    const cards=document.createElement('div'); cards.className='learning-grid';
    entries.forEach(item=>cards.append(learningCard(item,kind))); section.append(top,cards); featured.append(section);
  }
  function render() {
    const en=window.ZHIXING_I18N?.getLocale?.()==='en';
    document.getElementById('directory-title').textContent=en?'Learn about bodies and relationships':'从认识自己开始';
    document.getElementById('directory-description').textContent=en?'Choose a path below. Girl and boy topics are separated so content stays clear.':'先选路径。女孩和男孩相关内容已分开，方便对照护者和学习者查找。';
    document.querySelector('.directory-kicker').hidden=true;
    const stage = window.AGE_STAGE?.get?.() || '';
    const stageLabels = {preschool:'学前照护',primary:'小学',middle:'初中',high:'高中',adult:'成人',educator:'教育者'};
    stageStatus.hidden = false;
    stageStatus.textContent = en
      ? `Current stage: ${stage || 'not selected'}`
      : `当前学习阶段：${stageLabels[stage] || stage || '未选择'}`;
    document.getElementById('directory-credit-text').textContent=en?'Image credits · ':'图片来源 · ';
    document.getElementById('directory-credit-link').textContent=en?'Sources and licenses':'查看作者与许可';
    list.setAttribute('aria-label',en?'Explore topics':'按主题浏览');
    featured.replaceChildren();

    // 清晰的男女分栏入口
    const paths = document.createElement('div');
    paths.className = 'gender-paths';
    const girlPath = document.createElement('a');
    girlPath.className = 'gender-path gender-path-girl';
    girlPath.href = '#topic/body';
    girlPath.innerHTML = `<strong>${en?'Girl topics':'女孩相关'}</strong><span>${en?'Body, periods, and development':'身体结构、月经与发育'}</span>`;
    const boyPath = document.createElement('a');
    boyPath.className = 'gender-path gender-path-boy';
    boyPath.href = '#topic/body';
    boyPath.innerHTML = `<strong>${en?'Boy topics':'男孩相关'}</strong><span>${en?'Body, development, and care':'身体结构、发育与护理'}</span>`;
    paths.append(girlPath, boyPath);
    featured.append(paths);

    const lessons=window.TEACHING_LESSONS||[];
    const selectedLessons=[['adult-first-intimacy',assets.friends],['consent-dialogue',assets.family],['care-respect',assets.mother]].map(([id,image])=>{
      const item=lessons.find(x=>x.id===id); return item && {href:`#lesson-${encodeURIComponent(item.id)}`,image,meta:item.duration||'课程',title:item.title,summary:item.summary||''};
    }).filter(Boolean);
    const videos=[
      {href:'#video-BV11w41127ir',image:window.ZHIXING_VIDEO_COVERS?.BV11w41127ir || '',meta:'你我伙伴 · 科普视频',title:'月经的应对',summary:'了解月经期间可以如何照顾自己。'},
      {href:'#video-BV1eN411J7Q9',image:window.ZHIXING_VIDEO_COVERS?.BV1eN411J7Q9 || '',meta:'你我伙伴 · 科普视频',title:'怎么选择适合自己的避孕方法',summary:'认识不同的避孕选择。'},
      {href:'#video-BV1p8411c75r',image:window.ZHIXING_VIDEO_COVERS?.BV1p8411c75r || '',meta:'女童保护 · 科普视频',title:'认识身体和隐私部位',summary:'和孩子一起认识身体与隐私。'}
    ];
    const femaleArticles = [
      {href:'#read/adult-anatomy-internal-female', image:'assets/anatomy/female-sagittal-1.jpg', meta:en?'Article':'科普文章', title:en?'Female reproductive anatomy':'认识女性常见生殖结构', summary:en?'Overview of common female reproductive structures.':'用示意图认识盆腔中的结构及其作用。'},
      {href:'#read/adult-anatomy-vulva-clitoris', image:'assets/anatomy/vulva-anatomy-labeled.jpg', meta:en?'Article':'科普文章', title:en?'Vulva and clitoris':'认识外阴与阴蒂', summary:en?'External structures and their functions.':'认识外阴各部分及阴蒂的位置与作用。'},
      {href:'#read/p03', image:'assets/anatomy/menstrual-cycle-zh.png', meta:en?'Article':'科普文章', title:en?'First period':'第一次月经怎么办', summary:en?'What to know about the first period.':'知道初潮是可能发生的变化，并找到用品与帮助。'}
    ];
    const maleArticles = [
      {href:'#read/adult-anatomy-internal-male', image:'assets/anatomy/male-sagittal-1.jpg', meta:en?'Article':'科普文章', title:en?'Male reproductive anatomy':'认识男性常见生殖结构', summary:en?'Overview of common male reproductive structures.':'结合剖面图认识睾丸、附睾、输精管及相关腺体。'},
      {href:'#read/prior-body-penis', image:'assets/anatomy/male-frontal-1.jpg', meta:en?'Article':'科普文章', title:en?'Penis basics':'认识阴茎', summary:en?'Basic structure and common questions.':'认识阴茎的基本结构与常见问题。'},
      {href:'#read/adult-foreskin-care', image:'assets/anatomy/male-sketch.jpg', meta:en?'Article':'科普文章', title:en?'Foreskin care':'包皮护理', summary:en?'Everyday care for the foreskin.':'了解日常清洁与何时需要关注。'}
    ];

    featuredGroup(en?'Girl body':'女孩身体',en?'Girl topics':'女孩相关','#topic/body',femaleArticles,'article');
    featuredGroup(en?'Boy body':'男孩身体',en?'Boy topics':'男孩相关','#topic/body',maleArticles,'article');
    featuredGroup(en?'Lessons':'精选课程',en?'All lessons':'全部课程','#teaching',selectedLessons,'lesson');
    featuredGroup(en?'Videos':'科普视频',en?'All videos':'全部视频','#media',videos,'video');

    list.replaceChildren();
    const heading=document.createElement('h2'); heading.className='directory-topics-title'; heading.textContent=en?'Shared topics':'共同主题'; list.append(heading);
    const links=document.createElement('div'); links.className='directory-topic-links';
    // 共同主题：边界、关系、隐私、帮助等，不混入性别特定内容
    const sharedIds = ['boundaries','relationships','privacy','contraception','sti','gender'];
    items.filter(item=>item.id && sharedIds.includes(item.id)).forEach(item=>{
      const link=document.createElement('a'); link.className='directory-topic-link'; link.href=`#topic/${item.id}`; link.textContent=en?item.en:item.zh; links.append(link);
    });
    list.append(links);
    const old=document.getElementById('original-home'); if(old) old.hidden=location.hash!=='#original-home';
  }
  window.addEventListener('hashchange',()=>{ const old=document.getElementById('original-home'); if(old) old.hidden=location.hash!=='#original-home'; });
  const topicView=document.getElementById('topic-view');
  const home=document.getElementById('home-page');
  const articleView=document.getElementById('article-view');
  const data=window.CONTENT_DATA;
  const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el;};
  const bodyGroups=[
    {title:'女性生殖结构',ids:['adult-anatomy-internal-female','adult-anatomy-vulva-clitoris','adult-anatomy-hymen','prior-body-vulva','adult-vaginal-discharge','adult-breast-development-diversity']},
    {title:'男性生殖结构',ids:['adult-anatomy-internal-male','prior-body-penis','adult-foreskin-care','extra-erection-care','adult-anatomy-semen-dreams']},
    {title:'生殖细胞与身体发育',ids:['adult-anatomy-eggs-ovulation','adult-anatomy-development']},
    {title:'发育、月经与身体变化',ids:['prior-puberty','p03','new-y04','adult-period-cycle-products','age-adult-arousal-variations']},
    {title:'身体护理与常见问题',ids:['p11','age-preschool-body-boundaries','new-y01','age-primary-life-origin','extra-menopause-comfort','extra-postpartum-intimacy','knowledge-self-body']}
  ];
  function articleCard(entry) {
    const card=make('article','topic-entry');
    const fallbackMap = {
      body: 'assets/anatomy/female-body-front-organs.jpg',
      sexuality: 'assets/anatomy/responsibility-infographic.jpg',
      health: 'assets/home/pexels-5995033.jpg',
      safety: 'assets/home/pexels-8035978.jpg',
      relationships: 'assets/home/pexels-7267090.jpg'
    };
    const imgUrl = entry.illustration?.url || fallbackMap[entry.topic] || 'assets/home/pexels-7394448.jpg';
    const image=make('img','topic-entry-image'); image.src=imgUrl; image.alt=entry.illustration?.alt || entry.title || ''; image.loading='lazy';
    image.addEventListener('error',()=>{image.hidden=true;},{once:true});card.append(image);
    const text=make('div','topic-entry-copy');const eyebrow=make('p','topic-entry-type','文章');
    const title=make('h3','topic-entry-title');const link=make('a','',entry.title);link.href=`#read/${encodeURIComponent(entry.id)}`;
    link.addEventListener('click',()=>{window.ZHIXING_TOPIC_ORIGIN={hash:location.hash,articleId:entry.id,stage:window.AGE_STAGE.get()};});title.append(link);
    text.append(eyebrow,title,make('p','topic-entry-summary',entry.summary||entry.question||''));
    if(entry.illustration?.url && entry.illustration.sourceUrl){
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
    const id=decodeURIComponent(location.hash.slice(7));const topic=items.find(x=>x.id===id);
    home.hidden=true;articleView.hidden=true;topicView.hidden=false;topicView.replaceChildren();
    const content=make('div','topic-inner');const back=make('a','topic-back','← 返回首页');back.href='#home';content.append(back);
    if(!topic){content.append(make('h1','topic-heading','没有找到这个专题'),make('p','topic-intro','返回首页浏览其他主题。'));topicView.append(content);return;}
    const name=topic.zh;
    const banner=make('div','topic-hero');const image=make('img','topic-hero-image');image.src=assets[topic.image];image.alt='';image.addEventListener('error',()=>{image.hidden=true;},{once:true});
    const titleBox=make('div','topic-hero-text');titleBox.append(make('p','topic-hero-kicker',topic.en),make('h1','topic-heading',name));banner.append(image,titleBox);content.append(banner);
    // Optional illustrated guide for this topic (topic-guide.js).
    window.renderTopicGuide?.(content,id);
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
      if(!related.length&&!relatedLessons.length)content.append(make('p','topic-empty','这个专题的内容正在补充，可以返回首页浏览其他主题。'));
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
