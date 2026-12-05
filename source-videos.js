/* 原平台视频：视频卡显示原平台封面，按需加载官方播放器。 */
(() => {
 'use strict';
 const entries = [{"id": "BV19y4y1F7ma", "cid": 1275416032, "title": "如何预防艾滋病丨中职学生性与生殖健康系列讲座", "publisher": "你我伙伴", "audience": "中职学生；年龄建议待完整审看", "href": "https://www.bilibili.com/video/BV19y4y1F7ma/", "first": "https://i2.hdslb.com/bfs/storyff/n230922a214uik97uz6ipq2irychk7pg_firsti.jpg", "cover": "https://i2.hdslb.com/bfs/archive/e0143a2058c4bd5f8ac4851416a6041946a791a7.jpg"}, {"id": "BV1xp4y1w7ex", "cid": 1275416105, "title": "如何预防性传播疾病丨中职学生性与生殖健康系列讲座", "publisher": "你我伙伴", "audience": "中职学生；年龄建议待完整审看", "href": "https://www.bilibili.com/video/BV1xp4y1w7ex/", "first": "https://i2.hdslb.com/bfs/storyff/n230922a2k26h17i9vn8j304nkvk8fjx_firsti.jpg", "cover": "https://i2.hdslb.com/bfs/archive/54fa560ccf030ae1fbb22b061e6b29761613f34f.jpg"}, {"id": "BV1eN411J7Q9", "cid": 1275416126, "title": "怎么选择适合自己的避孕方法丨中职学生性与生殖健康系列讲座", "publisher": "你我伙伴", "audience": "中职学生；年龄建议待完整审看", "href": "https://www.bilibili.com/video/BV1eN411J7Q9/", "first": "https://i2.hdslb.com/bfs/storyff/n230922a21uke7ez4g43hb36quchky5x_firsti.jpg", "cover": "https://i1.hdslb.com/bfs/archive/dbe6bcdd42676dbdf075c99c345c3254c4a35c85.jpg"}, {"id": "BV1g34y1A7nu", "cid": 1275416118, "title": "意外怀孕怎么办丨中职学生性与生殖健康系列讲座", "publisher": "你我伙伴", "audience": "中职学生；年龄建议待完整审看", "href": "https://www.bilibili.com/video/BV1g34y1A7nu/", "first": "https://i2.hdslb.com/bfs/storyff/n230922a22mvmj0ufocia1p1noq4kp5m_firsti.jpg", "cover": "https://i2.hdslb.com/bfs/archive/821e4773ac6254d87fd7fdfaba5974ab2aa22019.jpg"}, {"id": "BV11w41127ir", "cid": 1275416123, "title": "月经的应对丨中职学生性与生殖健康系列讲座", "publisher": "你我伙伴", "audience": "中职学生；年龄建议待完整审看", "href": "https://www.bilibili.com/video/BV11w41127ir/", "first": "https://i2.hdslb.com/bfs/storyff/n230922a23byizj947s31i1twmb1xo2h_firsti.jpg", "cover": "https://i0.hdslb.com/bfs/archive/ccd91717e181d6eb0f6e1a15b366d16797e9f1cb.jpg"}, {"id": "BV1p8411c75r", "cid": 1041686853, "title": "【儿童防性侵动画课程】第一集：认识身体和隐私部位", "publisher": "女童保护", "audience": "儿童防护课程；具体年龄待审核，建议照护者先看", "href": "https://www.bilibili.com/video/BV1p8411c75r/", "first": "https://i0.hdslb.com/bfs/storyff/n230306a23sw8r43709ckh3w28cc2fsz_firsti.jpg", "cover": "https://i1.hdslb.com/bfs/archive/6446f3bc90c9889eab6d94e6b653ebac2430b555.jpg"}, {"id": "BV1kk4y187Ku", "cid": 1045293409, "title": "【儿童防性侵动画课程】第二集：如何分辨性侵害", "publisher": "女童保护", "audience": "儿童防护课程；具体年龄待审核，建议照护者先看", "href": "https://www.bilibili.com/video/BV1kk4y187Ku/", "first": "https://i2.hdslb.com/bfs/storyff/n230309a2kh3548ean25msp0nltcdn5t_firsti.jpg", "cover": "https://i1.hdslb.com/bfs/archive/4af46bb7e4588edfa87fd3aee71087428a23a561.jpg"}, {"id": "BV1qY411B7kL", "cid": 1046570946, "title": "【儿童防性侵动画课程】第三集：如何防范性侵害（上）", "publisher": "女童保护", "audience": "儿童防护课程；具体年龄待审核，建议照护者先看", "href": "https://www.bilibili.com/video/BV1qY411B7kL/", "first": "https://i0.hdslb.com/bfs/storyff/n230310a21760zwchjgd263idz5i6n7h_firsti.jpg", "cover": "https://i1.hdslb.com/bfs/archive/11fab9ccccf7c679cf16ebcbcc78da56b84ce780.jpg"}, {"id": "BV1xYVv6yEde", "cid": 38787809573, "title": "【动漫版】《中国公民健康素养——基本知识与技能（2024年版）》第22条：关爱青少年和女性生殖健康，选择安全、适宜的避孕措施，预防和减少非意愿妊娠，保护生育能力", "publisher": "健康广东", "audience": "青少年与成人；具体年龄待审核", "href": "https://www.bilibili.com/video/BV1xYVv6yEde/", "first": "https://i0.hdslb.com/bfs/storyff/_00000tq559tavfvel297hkn10jy6agb_firsti.jpg", "cover": "https://i1.hdslb.com/bfs/archive/306a2da366537fd2bae47e08ad64c5c9efde9a4b.jpg"}];
 // One authoritative preview per video shared by the catalog, search and homepage.
 // A verified platform cover, when present, takes precedence over the literal first frame.
 window.ZHIXING_VIDEO_COVERS = Object.fromEntries(entries.map(v => [v.id, v.cover || v.first]));
 const container = document.getElementById('source-video-cards');
 if (!container) return;
 window.EXTRA_VIDEO_INDEX = entries.map((v,i) => ({type:'视频',id:v.id,title:v.title,thumbnail:window.ZHIXING_VIDEO_COVERS[v.id],summary:'原平台视频：'+v.publisher,audiences:i >= 5 && i <= 7 ? ['educator'] : ['teen15','adult','educator'],topic:i >= 5 && i <= 7 ? 'safety' : 'health',keywords:v.title+' '+v.publisher,reviewStatus:'视频候选，未完整审看，适龄及授权待核',destination:'#video-'+v.id}));
 const make = (tag, cls, text) => { const e=document.createElement(tag); if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e; };
 const cards = new Map();
 const section=container.parentElement;
 const back=make('a','source-video-back','← 返回全部视频'); back.href='#media'; back.hidden=true;
 const missing=make('p','source-video-missing','没有找到这个视频，请返回视频目录。'); missing.hidden=true;
 section.insertBefore(back,container); section.insertBefore(missing,container);
 for (const v of entries) {
   const card=make('article','source-video-card'); card.id='video-'+v.id;
   const summary=make('a','source-video-summary'); summary.href='#video-'+v.id;
   const preview=make('span','source-video-preview');
   const img=make('img','source-video-poster'); img.src=window.ZHIXING_VIDEO_COVERS[v.id]; img.alt=''; img.loading='lazy';
   img.referrerPolicy='no-referrer'; img.addEventListener('error',()=>{img.hidden=true;preview.classList.add('poster-unavailable');},{once:true});
   const play=make('span','source-video-play','▶'); play.setAttribute('aria-hidden','true');
   preview.append(img,play);
   const heading=make('span','source-video-heading');
   heading.append(make('span','source-video-title',v.title),make('span','source-video-publisher',v.publisher));
   summary.append(preview,heading); card.append(summary);
   const body=make('div','source-video-body');
   const ageHint = v.id==='BV1p8411c75r'||v.id==='BV1kk4y187Ku'||v.id==='BV1qY411B7kL' ? '儿童保护视频，建议照护者先观看；适龄性尚待审核。' : '视频适龄性与内容尚待审核。';
   body.append(make('p','source-video-note',ageHint));
   const holder=make('div','source-video-holder'); body.append(holder);
   const fallback=make('a','source-video-link','无法播放？打开原视频 ↗'); fallback.href=v.href;fallback.target='_blank';fallback.rel='noopener noreferrer';body.append(fallback);
   body.hidden=true; card.append(body);container.append(card);cards.set(v.id,{card,body,holder,video:v});
 }
 function openDeepLink(){
   const isDetail=location.hash.startsWith('#video-');
   let id=isDetail?location.hash.slice(7):'';try{id=decodeURIComponent(id);}catch(_){}
   const selected=cards.get(id);
   section.toggleAttribute('data-video-detail',isDetail);
   back.hidden=!isDetail; missing.hidden=!isDetail||Boolean(selected);
   for(const [key,item] of cards){
     const active=isDetail && key===id;
     item.card.hidden=isDetail&&!active;
     item.body.hidden=!active;
     if(!active){item.holder.replaceChildren();continue;}
     if(!item.holder.querySelector('iframe')){
       const frame=make('iframe','source-video-player');
       const params=new URLSearchParams({bvid:item.video.id,p:'1',poster:'1',autoplay:'0',danmaku:'0'});
       frame.src='https://player.bilibili.com/player.html?'+params;
       frame.title=item.video.title+'：B站官方播放器';frame.loading='lazy';
       frame.referrerPolicy='strict-origin-when-cross-origin';frame.setAttribute('allowfullscreen','');
       item.holder.append(frame);
     }
   }
 }

 window.addEventListener('hashchange',openDeepLink);
 openDeepLink();
})();
