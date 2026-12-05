/* 原平台播放器和元数据链接：不在本站复制视频或独立显示未经授权的封面。 */
(() => {
 'use strict';
 const entries = [{"id": "BV19y4y1F7ma", "cid": 1275416032, "title": "如何预防艾滋病丨中职学生性与生殖健康系列讲座", "publisher": "你我伙伴", "audience": "中职学生；年龄建议待完整审看", "href": "https://www.bilibili.com/video/BV19y4y1F7ma/", "first": "https://i2.hdslb.com/bfs/storyff/n230922a214uik97uz6ipq2irychk7pg_firsti.jpg"}, {"id": "BV1xp4y1w7ex", "cid": 1275416105, "title": "如何预防性传播疾病丨中职学生性与生殖健康系列讲座", "publisher": "你我伙伴", "audience": "中职学生；年龄建议待完整审看", "href": "https://www.bilibili.com/video/BV1xp4y1w7ex/", "first": "https://i2.hdslb.com/bfs/storyff/n230922a2k26h17i9vn8j304nkvk8fjx_firsti.jpg"}, {"id": "BV1eN411J7Q9", "cid": 1275416126, "title": "怎么选择适合自己的避孕方法丨中职学生性与生殖健康系列讲座", "publisher": "你我伙伴", "audience": "中职学生；年龄建议待完整审看", "href": "https://www.bilibili.com/video/BV1eN411J7Q9/", "first": "https://i2.hdslb.com/bfs/storyff/n230922a21uke7ez4g43hb36quchky5x_firsti.jpg"}, {"id": "BV1g34y1A7nu", "cid": 1275416118, "title": "意外怀孕怎么办丨中职学生性与生殖健康系列讲座", "publisher": "你我伙伴", "audience": "中职学生；年龄建议待完整审看", "href": "https://www.bilibili.com/video/BV1g34y1A7nu/", "first": "https://i2.hdslb.com/bfs/storyff/n230922a22mvmj0ufocia1p1noq4kp5m_firsti.jpg"}, {"id": "BV11w41127ir", "cid": 1275416123, "title": "月经的应对丨中职学生性与生殖健康系列讲座", "publisher": "你我伙伴", "audience": "中职学生；年龄建议待完整审看", "href": "https://www.bilibili.com/video/BV11w41127ir/", "first": "https://i2.hdslb.com/bfs/storyff/n230922a23byizj947s31i1twmb1xo2h_firsti.jpg"}, {"id": "BV1p8411c75r", "cid": 1041686853, "title": "【儿童防性侵动画课程】第一集：认识身体和隐私部位", "publisher": "女童保护", "audience": "儿童防护课程；具体年龄待审核，建议照护者先看", "href": "https://www.bilibili.com/video/BV1p8411c75r/", "first": "https://i0.hdslb.com/bfs/storyff/n230306a23sw8r43709ckh3w28cc2fsz_firsti.jpg"}, {"id": "BV1kk4y187Ku", "cid": 1045293409, "title": "【儿童防性侵动画课程】第二集：如何分辨性侵害", "publisher": "女童保护", "audience": "儿童防护课程；具体年龄待审核，建议照护者先看", "href": "https://www.bilibili.com/video/BV1kk4y187Ku/", "first": "https://i2.hdslb.com/bfs/storyff/n230309a2kh3548ean25msp0nltcdn5t_firsti.jpg"}, {"id": "BV1qY411B7kL", "cid": 1046570946, "title": "【儿童防性侵动画课程】第三集：如何防范性侵害（上）", "publisher": "女童保护", "audience": "儿童防护课程；具体年龄待审核，建议照护者先看", "href": "https://www.bilibili.com/video/BV1qY411B7kL/", "first": "https://i0.hdslb.com/bfs/storyff/n230310a21760zwchjgd263idz5i6n7h_firsti.jpg"}, {"id": "BV1xYVv6yEde", "cid": 38787809573, "title": "【动漫版】《中国公民健康素养——基本知识与技能（2024年版）》第22条：关爱青少年和女性生殖健康，选择安全、适宜的避孕措施，预防和减少非意愿妊娠，保护生育能力", "publisher": "健康广东", "audience": "青少年与成人；具体年龄待审核", "href": "https://www.bilibili.com/video/BV1xYVv6yEde/", "first": "https://i0.hdslb.com/bfs/storyff/_00000tq559tavfvel297hkn10jy6agb_firsti.jpg"}];
 const container = document.getElementById('source-video-cards');
 if (!container) return;
 window.EXTRA_VIDEO_INDEX = entries.map((v,i) => ({type:'视频',id:v.id,title:v.title,summary:'原平台视频：'+v.publisher,audiences:i >= 5 && i <= 7 ? ['educator'] : ['teen15','adult','educator'],topic:i >= 5 && i <= 7 ? 'safety' : 'health',keywords:v.title+' '+v.publisher,reviewStatus:'视频候选，未完整审看，适龄及授权待核',destination:'#video-'+v.id}));
 const make = (tag, cls, text) => { const e=document.createElement(tag); if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e; };
 function renderVideos(){
  container.replaceChildren();
  if (!window.AGE_STAGE?.allowsVideo()) return;
  for(const v of entries){
    const card=make('article','source-video-card');card.id='video-'+v.id;
    const content=make('div','source-video-content');content.append(make('p','source-video-meta',v.publisher+' · '+v.audience),make('h3','',v.title));
    const trigger=make('button','source-video-open','加载原平台播放器');trigger.type='button';
    const holder=make('div','source-video-holder');
    trigger.addEventListener('click',()=>{
      if (!window.AGE_STAGE?.allowsVideo() || holder.children.length) return;
      const frame=make('iframe','source-video-player');
      const params=new URLSearchParams({bvid:v.id,cid:String(v.cid),page:'1',autoplay:'0',danmaku:'0'});
      frame.src='https://player.bilibili.com/player.html?'+params;frame.title=v.title+'：B站官方播放器';frame.referrerPolicy='strict-origin-when-cross-origin';frame.setAttribute('allowfullscreen','');holder.append(frame);trigger.hidden=true;
    });
    const link=make('a','source-video-link','打开原视频');link.href=v.href;link.target='_blank';link.rel='noopener noreferrer';
    const first=make('a','source-video-link','查看平台提供的原始首帧');first.href=v.first;first.target='_blank';first.rel='noopener noreferrer';
    content.append(make('p','source-video-meta','独立专业审核者：暂无，待审核；视频内容更新时间：未记录。'),trigger,holder,link,first);card.append(content);container.append(card);
  }
 }
 window.AGE_STAGE?.onChange(renderVideos);
 renderVideos();
})();
