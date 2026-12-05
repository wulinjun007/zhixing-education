/* 原创身体知识专题，尚未经过独立专业审核。 */
(() => {
  'use strict';
  if (!window.CONTENT_DATA || !Array.isArray(window.CONTENT_DATA.articles)) return;
  if (Array.isArray(window.CONTENT_DATA.topics) && !window.CONTENT_DATA.topics.some(t => t.id === 'physiology')) window.CONTENT_DATA.topics.push({id:'physiology', label:'性生理与身体反应'});
  const common = {
    topic: 'physiology', readingTime: '约 5 分钟', updatedAt: '2026-12-06',
    reviewer: '暂无，待独立专业审核',
    reviewStatus: '编辑初稿，尚未经过独立医学、教育、儿童保护或法律专业审核。'
  };
  const articles = [
    {
      id:'topic-sexual-physiology', title:'性生理：身体反应和感受可以各不相同',
      question:'身体发生反应，就一定代表我想要或同意吗？',
      summary:'理解欲望、身体唤起及高潮的区别，认识差异、沟通与就医的意义。',
      audiences:['teen15','adult','educator'], stageIds:['high','adult','educator'],
      ageNote:'适合高中阶段、成人与教育者，内容是生理与健康信息。',
      sections:[
        {heading:'欲望与身体反应',body:'性欲是对性活动的兴趣或愿望；身体唤起涉及血流、心率或呼吸等变化。勃起或阴道润滑只是可能出现的身体反应，每个人的体验不尽相同，也可能随着压力、健康、药物或情境变化。'},
        {heading:'身体反应不是同意',body:'身体可能自动产生反应，它不能说明一个人希望发生什么，更不能代替明确、自愿的同意。一个人可以表达自己的意愿，也可以随时改变主意；尊重和沟通始终重要。'},
        {heading:'高潮和恢复',body:'有些人可能体验到高潮，伴随短暂的肌肉收缩等感觉；也有人没有体验或并不追求。身体反应没有必须完成的标准顺序或目标，不必把他人的经历作为衡量自己的标准。'},
        {heading:'何时寻求帮助',body:'身体出现持续疼痛、不适，或反应变化给自己带来困扰时，可以向正规医疗机构说明症状和使用的药物。任何接触都应以舒适和自愿为前提，疼痛时可以停止并寻求帮助。'}
      ],
      sources:[{name:'NHS：欲望和唤起',url:'https://www.sexualhealthoxfordshire.nhs.uk/services/psychosexual-therapy/desire-arousal/'},{name:'NHS：身体反应与性健康（PDF）',url:'https://www.sexualhealth.cnwl.nhs.uk/media/axrfwkwj/pleasure_women.pdf'}]
    },
    {
      id:'topic-pre-ejaculate-pregnancy', title:'没有射精就不会怀孕吗？',
      question:'射精前出现的液体会带来怀孕风险吗？',
      summary:'说明射精前液可能含有精子，了解避孕、检测和及时求助。',
      audiences:['teen15','adult','educator'], stageIds:['high','adult','educator'],
      ageNote:'适合高中阶段、成人及教育者；具体避孕选择应咨询医务人员。',
      sections:[
        {heading:'先弄清风险',body:'射精前液是射精之前可能出现的液体，有时可能含有精子。若含有精子的液体进入阴道，存在怀孕可能；没有射精并不能证明风险为零。体外射精也不是可靠的避孕保证。'},
        {heading:'减少怀孕和感染风险',body:'可以与专业人员讨论适合自己的避孕方式。正确、持续使用安全套能够降低怀孕和多种性传播感染的风险，但不能消除所有风险；其他避孕方法通常不预防性传播感染。'},
        {heading:'如果发生无保护接触',body:'担心怀孕时，尽快联系医生或药师了解紧急避孕是否适合自己；不同方法的适用时间不同。不要等待症状出现才咨询，并按医务人员或试剂说明了解验孕和复查的时机。'},
        {heading:'一起沟通',body:'双方都可以就保护措施、边界和担忧进行沟通。遇到压力或胁迫时，优先寻找可信任的人和正规支持机构。'}
      ],
      sources:[{name:'NHS：青年性健康与避孕',url:'https://www.letstalkaboutit.nhs.uk/directory-services/young-peoples-area'},{name:'NHS：关系与性健康常见误区',url:'https://www.wchc.nhs.uk/services/lets-talk/parents-and-carers/relationships-and-sex-education-rse/sexual-health/'},{name:'WHO：紧急避孕',url:'https://www.who.int/news-room/fact-sheets/detail/emergency-contraception'}]
    },
    {
      id:'topic-spontaneous-erections', title:'随机勃起：身体会有自动反应',
      question:'没有想到性，为什么阴茎也可能勃起？',
      summary:'了解青春期和其他年龄都可能出现的自发勃起，以及需要及时就医的情况。',
      audiences:['teen12','teen15','adult','educator'], stageIds:['middle','high','adult','educator'],
      ageNote:'适合初中及以上读者；学习者可以和可信任的照护者一起阅读。',
      sections:[
        {heading:'这是可能出现的身体变化',body:'勃起是阴茎充血后变得较硬的生理反应。青春期中可能更常出现，也可能在睡眠、醒来时或日常生活中发生；有时并没有明显的原因。每个人发生的频率都不同。'},
        {heading:'不需要因为它感到羞耻',body:'身体自动反应不能说明一个人的意图，也不代表同意。它通常会自行消退；在公共场合感到尴尬时，可以从容等待、调整坐姿或去私密空间，无需嘲笑自己或别人。'},
        {heading:'何时求医',body:'勃起伴随明显疼痛、持续不消退或出现损伤时，应及时寻求医疗帮助。持续超过 3 至 4 小时属于紧急情况，应立即到急诊处理；不要等它自行消退。'}
      ],
      sources:[{name:'NHS：青春期身体变化',url:'https://www.justonenorfolk.nhs.uk/child-development-additional-needs/supporting-development/puberty/'},{name:'NHS：持续勃起与急诊',url:'https://www.nhs.uk/conditions/priapism/'}]
    }
  ];
  const seen = new Set(window.CONTENT_DATA.articles.map(x => x.id));
  articles.forEach(article => { if (!seen.has(article.id)) window.CONTENT_DATA.articles.push({...common, ...article}); });
})();
