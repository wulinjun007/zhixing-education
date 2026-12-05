/* 为阶段框架、读者卡和搜索结果补充适龄的情境示意。 */
(() => {
  'use strict';
  const scenes = [
    ['照护者倾听孩子表达','A caregiver listens to a child'],
    ['两位成年人交谈','Two adults talking'],
    ['照护者和孩子一起关注网络隐私','A caregiver and child look at online privacy'],
    ['月经用品与日历','Period supplies and a calendar'],
    ['医生与成年人交流','A doctor talks with an adult'],
    ['成年人和医生讨论健康选择','Adults discuss health choices with a doctor'],
    ['老师倾听学生','A teacher listens to a student'],
    ['不同年龄和身体状况的人一起学习','People of different ages and abilities learning together']
  ];
  const stageScene={preschool:0,primary:6,middle:2,high:4,adult:4,educator:0};
  const audienceScene={care0:0,child5:0,child9:6,teen12:2,teen15:6,adult:4,educator:6,access:7};
  const topicScene={relationships:1,rights:0,gender:7,safety:2,skills:6,body:7,sexuality:1,health:4};
  const locale=()=>window.ZHIXING_I18N?.getLocale?.() === 'en' ? 'en':'zh-Hans';
  const assets=window.CONTENT_DATA;
  function setLabel(node,index) {
    const en=locale()==='en';
    node.setAttribute('aria-label',en ? `Illustrative scene: ${scenes[index][1]}.` : `情境示意：${scenes[index][0]}。`);
    node.lang=en?'en':'zh-Hans';
    const caption=node.parentElement?.querySelector('.module-media-caption');
    if(caption){caption.textContent=en?'Illustrative scene':'情境示意';caption.lang=en?'en':'zh-Hans';}
  }
  const scenePhoto={0:'family',1:'friends',3:'period',4:'consultation',6:'classroom',7:'accessible'};
  const sensitive = item => /性侵|侵害|暴力|骚扰|感染|艾滋|梅毒|疾病|避孕|怀孕|安全套|性行为|裸照|勒索|abuse|violence|infection|disease|pregnan|contracep|condom|hiv/i.test([item?.title,item?.summary].join(' '));
  const photoAltEn={family:'A parent and child talking at home',friends:'Friends talking together',accessible:'Friends spending time together',period:'Period supplies',consultation:'A healthcare professional and a visitor talking',classroom:'A puberty education lesson in Uganda'};
  function photo(index, inButton=false) {
    const media=window.LEARNING_PHOTOS?.[scenePhoto[index]];
    if(!media)return inButton?comicInButton(index):comic(index);
    const wrap=document.createElement(inButton?'span':'figure');wrap.className=inButton?'audience-media':'module-media';
    const img=document.createElement('img');img.className='module-media-photo';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.alt=locale()==='en'?(photoAltEn[scenePhoto[index]]||media.alt):media.alt; img.dataset.photoKey=scenePhoto[index];
    img.onerror=()=>{img.hidden=true;const fallback=document.createElement('span');fallback.className='module-media-failed';fallback.textContent='图片暂时无法加载';wrap.prepend(fallback);};
    img.src=media.url;wrap.append(img);
    const caption=document.createElement(inButton?'span':'figcaption');caption.className='module-media-caption';
    if(inButton)caption.textContent=locale()==='en'?'Illustrative photo':'情境照片';
    else { caption.append(document.createTextNode(locale()==='en'?'Illustrative photo · ':'情境照片 · '));const link=document.createElement('a');link.href='photo-credits.html';link.textContent=locale()==='en'?'Image credits':'图片来源';caption.append(link); }
    wrap.append(caption);return wrap;
  }
  function comic(index) {
    const fig=document.createElement('figure');fig.className='module-media';
    const picture=document.createElement('span');picture.className='module-media-picture';picture.setAttribute('role','img');picture.dataset.scene=String(index);
    picture.style.backgroundPosition=`${(index%4)*100/3}% ${Math.floor(index/4)*100}%`;
    const caption=document.createElement('figcaption');caption.className='module-media-caption';
    fig.append(picture,caption);setLabel(picture,index);
    const check=new Image();check.onerror=()=>{picture.classList.add('module-media-failed');picture.textContent=locale()==='en'?'Image unavailable':'图片暂时无法加载';picture.style.backgroundImage='none';};check.src='illustration-comic-v2.png';
    return fig;
  }
  function comicInButton(index) {
    // Buttons cannot contain a figure or link; retain the ordinary button label for screen readers.
    const wrap=document.createElement('span');wrap.className='audience-media';
    const picture=document.createElement('span');picture.className='module-media-picture';picture.setAttribute('role','img');picture.dataset.scene=String(index);
    picture.style.backgroundPosition=`${(index%4)*100/3}% ${Math.floor(index/4)*100}%`;
    const caption=document.createElement('span');caption.className='module-media-caption';
    wrap.append(picture,caption);setLabel(picture,index);
    const check=new Image();check.onerror=()=>{picture.classList.add('module-media-failed');picture.textContent=locale()==='en'?'Image unavailable':'图片暂时无法加载';picture.style.backgroundImage='none';};check.src='illustration-comic-v2.png';
    return wrap;
  }
  function realIllustration(item) {
    const media=item.illustration, en=locale()==='en';
    const fig=document.createElement('figure');fig.className='module-media module-media-anatomy';
    const img=document.createElement('img');img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
    img.alt=(en && window.ANATOMY_EN?.[item.id]?.illustration?.alt) || media.alt;
    img.dataset.articleId=item.id;img.lang=en?'en':'zh-Hans';
    img.addEventListener('error',()=>{img.hidden=true;const p=document.createElement('span');p.className='module-media-failed';p.textContent=locale()==='en'?'Image unavailable; see the source link':'图片暂时无法加载，可查看来源';fig.prepend(p);},{once:true});
    img.src=media.url;
    const caption=document.createElement('figcaption');caption.className='module-media-real-credit';
    const text=document.createElement('span');text.className='module-media-credit-text';text.textContent=en?`Diagram by ${media.author} · `:`示意图：${media.author} · `;
    const source=document.createElement('a');source.href=media.sourceUrl;source.target='_blank';source.rel='noopener noreferrer';source.className='module-media-source';source.textContent=en?'Source':'图片来源';
    const license=document.createElement('a');license.href=media.licenseUrl;license.target='_blank';license.rel='noopener noreferrer';license.textContent=media.license;
    caption.append(text,source,document.createTextNode(' · '),license);fig.append(img,caption);return fig;
  }
  function entryFor(card){
    const href=(card.querySelector('.unified-link') || card.querySelector('.article-card-link'))?.getAttribute('href') || '';
    let id=''; try { id=decodeURIComponent(href.replace(/^#(?:read\/|lesson-)/,'')); } catch (_) {return null;}
    if(href.startsWith('#read/'))return (assets?.articles||[]).find(x=>x.id===id)||null;
    if(href.startsWith('#lesson-'))return (window.TEACHING_LESSONS||[]).find(x=>x.id===id)||null;
    if(href.startsWith('#video-'))return (window.EXTRA_VIDEO_INDEX||[]).find(x=>x.id===href.slice(7))||null;
    return null;
  }
  function inferScene(item,card){
    const content=[item?.title,item?.summary,(card.querySelector('.unified-title') || card.querySelector('.article-card-title'))?.textContent].join(' ');
    if (/月经|卫生巾|period|menstrual/i.test(content)) return 3;
    if (/网络|隐私|照片|隐私|online|privacy/i.test(content)) return 2;
    if (/医生|就医|医院|检查|感染|医疗|doctor|healthcare/i.test(content)) return 4;
    if (/残障|轮椅|多元|差异|disab|divers/i.test(content)) return 7;
    if (/幼儿|照护|身体自主|child|caregiver/i.test(content)) return 0;
    if (/边界|同意|consent|boundary/i.test(content)) return window.AGE_STAGE?.get() === 'adult' ? 1 : 0;
    if (/求助|保护|老师|学生|support|teacher/i.test(content)) return 6;
    return topicScene[item?.topic] ?? 7;
  }
  function mountStages(){
    const card=document.querySelector('#age-framework-content .age-framework-card');
    if(card && !card.dataset.moduleMedia){const index=stageScene[window.AGE_STAGE?.get()] ?? 7;card.dataset.moduleMedia='true';card.prepend(photo(index));}
  }
  function mountAudiences(){
    const nodes=document.querySelectorAll('#audience-grid .audience-card');
    nodes.forEach(card=>{
      if(card.dataset.moduleMedia)return;
      const name=card.querySelector('.card-title')?.textContent;
      const audience=(assets?.audiences||[]).find(x=>x.label===name);
      const index=audienceScene[audience?.id] ?? 7;
      card.dataset.moduleMedia='true';card.prepend(photo(index,true));
    });
  }
  function mountResults(){
    document.querySelectorAll('#unified-results .unified-card').forEach(card=>{
      if(card.dataset.moduleMedia)return;
      const item=entryFor(card), index=inferScene(item,card);
      // Never add a detailed anatomical diagram outside the adult stage.
      const canUseDiagram=window.AGE_STAGE?.get()==='adult' && item?.illustration?.url && item.illustration.sourceUrl && item.illustration.licenseUrl;
      card.dataset.moduleMedia='true';card.prepend(canUseDiagram?realIllustration(item):(sensitive(item)?comic(index):photo(index)));
    });
  }
  function mountArticles(){
    document.querySelectorAll('#article-results .article-card').forEach(card=>{
      if(card.dataset.moduleMedia)return;
      const item=entryFor(card), index=inferScene(item,card);
      const canUseDiagram=window.AGE_STAGE?.get()==='adult' && item?.illustration?.url && item.illustration.sourceUrl && item.illustration.licenseUrl;
      card.dataset.moduleMedia='true';card.prepend(canUseDiagram?realIllustration(item):(sensitive(item)?comic(index):photo(index)));
    });
  }
  const mount=()=>{mountStages();mountAudiences();mountResults();mountArticles();};
  function refreshLabels(){
    document.querySelectorAll('.module-media-picture[data-scene]').forEach(node=>setLabel(node,Number(node.dataset.scene)));
    document.querySelectorAll('.module-media-photo[data-photo-key]').forEach(img=>{const media=window.LEARNING_PHOTOS?.[img.dataset.photoKey];if(media)img.alt=locale()==='en'?(photoAltEn[img.dataset.photoKey]||media.alt):media.alt;});
    document.querySelectorAll('.module-media-caption').forEach(c=>{if(c.parentElement?.querySelector('.module-media-photo')){const link=c.querySelector('a');if(link){c.firstChild.textContent=locale()==='en'?'Illustrative photo · ':'情境照片 · ';link.textContent=locale()==='en'?'Image credits':'图片来源';}else c.textContent=locale()==='en'?'Illustrative photo':'情境照片';}});
    document.querySelectorAll('.module-media-anatomy img[data-article-id]').forEach(img=>{
      const item=(assets?.articles||[]).find(x=>x.id===img.dataset.articleId);
      if(item)img.alt=(locale()==='en'&&window.ANATOMY_EN?.[item.id]?.illustration?.alt)||item.illustration.alt;
      img.lang=locale();
    });
    document.querySelectorAll('.module-media-anatomy').forEach(fig=>{
      const en=locale()==='en', img=fig.querySelector('img'),item=(assets?.articles||[]).find(x=>x.id===img?.dataset.articleId);
      if(!item)return;
      const text=fig.querySelector('.module-media-credit-text'),link=fig.querySelector('.module-media-source');
      if(text)text.textContent=en?`Diagram by ${item.illustration.author} · `:`示意图：${item.illustration.author} · `;
      if(link)link.textContent=en?'Source':'图片来源';
    });
  }
  mount();
  if(typeof MutationObserver!=='undefined'){
    ['age-framework-content','audience-grid','unified-results','article-results'].forEach(id=>{const el=document.getElementById(id);if(el)new MutationObserver(mount).observe(el,{childList:true});});
  } else window.AGE_STAGE?.onChange(mount);
  window.addEventListener('zhixing:localechange',()=>{mount();refreshLabels();});
})();
