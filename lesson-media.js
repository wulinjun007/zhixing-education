/* 课程素材目录：真实照片及明确标识的原创情境漫画。 */
(() => {
  'use strict';
  const assets = {
    family: {url:'https://images.pexels.com/photos/8035978/pexels-photo-8035978.jpeg?auto=compress&w=900', alt:'母亲与孩子在家中交谈', source:'https://www.pexels.com/photo/mother-talking-to-her-son-8035978/', author:'Kampus Production', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'亲子沟通场景'},
    friends: {url:'https://images.pexels.com/photos/7267090/pexels-photo-7267090.jpeg?auto=compress&w=900', alt:'朋友在一起交流', source:'https://www.pexels.com/photo/happy-women-smiling-and-talking-at-home-7267090/', author:'Sarah Chai', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'日常交流场景'},
    accessible: {url:'https://images.pexels.com/photos/7698665/pexels-photo-7698665.jpeg?auto=compress&w=900', alt:'不同身体状况的朋友在一起', source:'https://www.pexels.com/photo/girl-in-wheelchair-talking-with-friend-7698665/', author:'Meruyert Gonullu', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'朋友相处场景'},
    period: {url:'https://images.pexels.com/photos/3958548/pexels-photo-3958548.jpeg?auto=compress&dpr=1&h=750&w=1260', alt:'卫生巾用品照片', source:'https://www.pexels.com/photo/close-up-of-sanitary-pad-3958548/', author:'Polina Zimmerman', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'月经用品示意'},
    classroom: {url:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/An_ICS_volunteer_delivers_a_sexual_health_lesson.jpg/960px-An_ICS_volunteer_delivers_a_sexual_health_lesson.jpg', alt:'乌干达学校的一节青春期教育课', source:'https://commons.wikimedia.org/wiki/File:An_ICS_volunteer_delivers_a_sexual_health_lesson.jpg', author:'International Citizen Service / Remi Bumstead', license:'CC BY 2.0', licenseUrl:'https://creativecommons.org/licenses/by/2.0/', note:'乌干达学校的青春期教育场景'},
    consultation: {url:'https://images.pexels.com/photos/6129681/pexels-photo-6129681.jpeg?auto=compress&dpr=1&h=750&w=1260', alt:'医疗人员与来访者交流', source:'https://www.pexels.com/photo/doctor-talking-to-a-patient-6129681/', author:'RDNE Stock project', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'通用医疗交流示意，不代表图中人物的健康状况'}
  };
  window.LEARNING_PHOTOS = assets;
  // 情境漫画只解释互动场景，不作为解剖或医疗操作图。
  const scenes = [
    '照护者询问孩子并尊重停止', '成年人交流感受与边界', '保护网络隐私并向可信任的成人求助',
    '月经用品与日历', '医生和成年患者交流', '成年伴侣与医生讨论计划生育和安全套包装',
    '可信赖的成人在教室倾听孩子', '不同年龄和身体状况的人一起学习'
  ];
  const mediaByLesson = {
    'care-respect':'family', 'child-boundary':0, 'child-privacy':2,
    'puberty-periods':'period', 'puberty-changes':'classroom',
    'online-pressure':2, 'consent-dialogue':1, 'protect-pregnancy-sti':'consultation',
    'urgent-care':'consultation', 'adult-communication':'friends', 'adult-health-options':'consultation',
    'accessible-support':'accessible', 'adult-condom-steps':5, 'adult-first-intimacy':1,
    'age-lesson-preschool-boundaries':0, 'age-lesson-primary-life':7, 'age-lesson-primary-respect':6
  };
  // 用同一张 4 × 2 漫画图，避免为每张卡片重复请求素材。
  function setComic(figure, index, description) {
    figure.classList.add('lesson-media-comic');
    figure.setAttribute('role','img');
    figure.setAttribute('aria-label', `漫画场景：${description}。情境示意，不是解剖或医疗操作图。`);
    const x = (index % 4) * 100 / 3;
    const y = Math.floor(index / 4) * 100;
    const image = new Image();
    image.onload = () => {
      figure.style.backgroundImage = 'url("illustration-comic-v2.png")';
      figure.style.backgroundPosition = `${x}% ${y}%`;
    };
    image.onerror = () => { figure.classList.add('media-unavailable'); figure.textContent = '漫画暂时无法加载'; };
    image.src = 'illustration-comic-v2.png';
  }
  const topicPhoto = {'人际关系':'friends','理解性别':'accessible','健康与福祉技能':'classroom','人体与发育':'period'};
  const topicScenes = {'人际关系':1,'价值、权利与文化':7,'理解性别':7,'暴力与安全':2,'健康与福祉技能':6,'人体与发育':3,'性与性行为':1,'性与生殖健康':4};
  const topics = document.getElementById('topic-grid');
  function mountTopics() {
    if (!topics) return;
    topics.querySelectorAll('.topic-card').forEach(card => {
      if (card.dataset.mediaProcessed === 'true') return;
      const title = card.querySelector('.card-title');
      const index = topicScenes[title?.textContent];
      if (index === undefined) return;
      card.dataset.mediaProcessed = 'true';
      const figure = document.createElement('span'); figure.className = 'topic-media-preview';
      const photo = assets[topicPhoto[title?.textContent]];
      if (photo) { const img=document.createElement('img'); img.alt=photo.alt; img.loading='lazy'; img.decoding='async'; img.referrerPolicy='no-referrer'; img.onerror=()=>{img.hidden=true;figure.classList.add('media-unavailable');figure.textContent='图片暂时无法加载';}; img.src=photo.url; figure.append(img); }
      else setComic(figure,index,scenes[index]);
      card.prepend(figure);
    });
  }
  mountTopics();
  if (topics && typeof MutationObserver !== 'undefined') new MutationObserver(mountTopics).observe(topics,{childList:true});
  const list = document.getElementById('teaching-list');
  if (!list) return;
  function mount() {
    list.querySelectorAll('.teaching-card').forEach(card => {
      if (card.dataset.mediaProcessed === 'true') return;
      card.dataset.mediaProcessed = 'true';
      const lessonId = card.id.replace(/^lesson-/, '');
      const selection = mediaByLesson[lessonId];
      const isComic = Number.isInteger(selection) && selection >= 0 && selection < scenes.length;
      const media = isComic ? {alt: scenes[selection]} : assets[selection];
      const summary = card.querySelector('.teaching-summary');
      const body = card.querySelector('.teaching-body');
      if (!summary || !body) return;
      if (!media) {
        const pending = document.createElement('p');
        pending.className = 'lesson-media-credit';
        pending.textContent = '本课程的相关图片或视频尚待核验。';
        body.prepend(pending);
        return;
      }
      summary.classList.add('has-media');
      const figure = document.createElement('span');
      figure.className = 'lesson-media-preview';
      const credit = document.createElement('p'); credit.className = 'lesson-media-credit';
      if (isComic) {
        setComic(figure, selection, media.alt);
        summary.append(figure);
        credit.textContent = `情境漫画：${media.alt}。仅用于理解交流场景，并非精确解剖或医疗操作示意图。`;
      } else {
        const img = document.createElement('img');
        img.loading = 'lazy'; img.decoding = 'async'; img.referrerPolicy = 'no-referrer';
        img.alt = media.alt;
        img.addEventListener('error', () => { img.hidden = true; figure.classList.add('media-unavailable'); figure.textContent = '图片暂时无法加载'; }, {once:true});
        figure.append(img); summary.append(figure); img.src = media.url;
        credit.append(document.createTextNode(`${media.note} · 图片：${media.author} · `));
        const source = document.createElement('a'); source.href=media.source;source.target='_blank';source.rel='noopener noreferrer';source.textContent='原始图片';
        const license = document.createElement('a'); license.href=media.licenseUrl;license.target='_blank';license.rel='noopener noreferrer';license.textContent=media.license;
        credit.append(source,document.createTextNode(' · '),license);
      }
      body.prepend(credit);
    });
  }
  mount();
  if (typeof MutationObserver !== 'undefined') new MutationObserver(mount).observe(list,{childList:true});
  else {
    window.AGE_STAGE?.onChange(() => { mount(); mountTopics(); });
    ['teaching-audience','teaching-topic'].forEach(id=>document.getElementById(id)?.addEventListener('change',mount));
  }
})();
