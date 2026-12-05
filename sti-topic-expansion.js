/* 性传播感染独立专题：原创编辑草稿，未经过独立医学及教育专业审核。 */
(() => {
  'use strict';
  if (!window.CONTENT_DATA || !Array.isArray(window.CONTENT_DATA.articles)) return;
  if (Array.isArray(window.CONTENT_DATA.topics) && !window.CONTENT_DATA.topics.some(t => t.id === 'sti')) window.CONTENT_DATA.topics.push({id:'sti', label:'性传播感染与健康'});
  const shared = {
    audiences: ['teen15', 'adult', 'educator'], stageIds: ['high', 'adult', 'educator'],
    topic: 'sti', readingTime: '约 5 分钟', updatedAt: '2026-12-06',
    reviewer: '暂无，待独立专业审核',
    reviewStatus: '编辑初稿，尚未经过独立医学、教育、儿童保护或法律专业审核。',
    ageNote: '适合高中阶段、成人及教育者；诊断和治疗请咨询正规医疗机构。'
  };
  const entries = [
    {
      id: 'topic-sti-syphilis', title: '梅毒：没有症状也需要检测吗？',
      question: '皮肤上的伤口不痛、后来消失，是不是就没事了？',
      summary: '认识梅毒的可能表现、检测与治疗，以及孕期检查的重要性。',
      sections: [
        {heading: '它是什么', body: '梅毒由细菌引起，可通过接触感染部位传播，也可能在孕期传给胎儿。外生殖器、肛门或口腔附近出现无痛溃疡，可能是早期表现；有些人没有察觉。不能凭外观或是否疼痛判断是否感染。'},
        {heading: '症状消失不等于感染消失', body: '伤口或皮疹可能自行消退，但未治疗的感染可以继续存在，并在之后影响身体。担心暴露或发现异常时，尽早就医；医生会结合病史和血液等检查判断，并根据情况说明是否需要复查。'},
        {heading: '及时治疗和支持', body: '梅毒通常可以用适当的抗生素治愈，具体用药、疗程和复查应由医生确定。孕期应按当地产检安排接受检查；如果确诊，应尽快咨询医生。也可与医护讨论如何安全地通知伴侣检测，避免再次感染。'},
        {heading: '降低风险', body: '正确、持续使用安全套可以降低风险，但没有覆盖到的部位仍可能传播。不要自行用药，也不应因为感染而责备或羞辱任何人。'}
      ],
      sources: [{name: 'WHO：梅毒', url: 'https://www.who.int/news-room/fact-sheets/detail/syphilis'}, {name: 'CDC：梅毒基础知识', url: 'https://www.cdc.gov/syphilis/about/index.html'}]
    },
    {
      id: 'topic-sti-gonorrhoea', title: '淋病：症状、检测与治疗',
      question: '没有不舒服，是否就可以排除淋病？',
      summary: '了解可能没有症状的细菌感染，以及检测、治疗和伴侣支持。',
      sections: [
        {heading: '感染可能不明显', body: '淋病是由细菌引起的感染，可以影响生殖道、直肠或咽部。一些人没有症状；可能出现的表现包括排尿疼痛、分泌物变化，或下腹、睾丸不适。这些表现也可能有其他原因。'},
        {heading: '如何检查', body: '应向医务人员说明相关情况，以便决定是否检测以及采集尿液或相关部位的拭子。若近期有可能的暴露，咨询何时检测和是否需要复查；单靠症状无法判断感染。'},
        {heading: '治疗与复查', body: '淋病可用抗生素治疗，但耐药使治疗选择更复杂；请按医嘱完成治疗，不自行购买或分享抗生素。根据医务人员建议处理伴侣检测治疗、复查以及何时恢复性接触，避免再次感染。'},
        {heading: '何时尽快就医', body: '出现持续或加重的下腹痛、发热、睾丸疼痛或明显不适时应及时就医；突发剧烈睾丸痛需要急诊评估。孕期出现症状或担心暴露，也应尽早咨询产科或相关门诊。'}
      ],
      sources: [{name: 'WHO：淋病', url: 'https://www.who.int/news-room/fact-sheets/detail/gonorrhoea-(neisseria-gonorrhoeae-infection)'}, {name: 'NHS：睾丸疼痛', url: 'https://www.nhs.uk/symptoms/testicle-pain/'}]
    },
    {
      id: 'topic-sti-genital-warts', title: '尖锐湿疣与 HPV：发现异常后怎么办',
      question: '发现小突起就一定是尖锐湿疣或癌症吗？',
      summary: '理解生殖器疣与 HPV 的关系、就医判断、疫苗及预防的边界。',
      sections: [
        {heading: '先让专业人员判断', body: '生殖器疣通常表现为局部小突起或一组突起；外观相似的情况有多种，不能凭图片自行确诊。发现新出现的异常增生、肿块或伤口，可咨询正规医疗机构。'},
        {heading: 'HPV 与疣', body: 'HPV 有多种类型；引起大多数生殖器疣的类型与造成癌症的高风险类型不同。感染后症状可能在较久以后才出现，不能通过发现时间推断感染来源或时间。'},
        {heading: '治疗与预防', body: '疣可以接受医生评估和治疗，但治疗后仍可能复发；治疗疣不等于彻底清除病毒。HPV 疫苗用于预防所覆盖类型的感染及相关疾病，不能治疗已有感染；是否适合接种和筛查应咨询当地专业机构。'},
        {heading: '保护和沟通', body: '安全套可降低 HPV 传播风险，但无法覆盖所有接触皮肤。出现疣时可和医生讨论暂缓性接触、治疗及伴侣沟通；感染不代表一个人的品格或价值。'}
      ],
      sources: [{name: 'CDC：生殖器 HPV 感染', url: 'https://www.cdc.gov/sti/about/about-genital-hpv-infection.html'}, {name: 'CDC：肛门生殖器疣诊疗指导', url: 'https://www.cdc.gov/std/treatment-guidelines/anogenital-warts.htm'}]
    },
    {
      id: 'topic-sti-hiv-aids', title: 'HIV 与艾滋病：检测、治疗和日常相处',
      question: 'HIV 感染和艾滋病是同一回事吗？',
      summary: '了解 HIV、艾滋病、检测与持续治疗，以及不产生歧视的日常相处。',
      sections: [
        {heading: 'HIV 与艾滋病', body: 'HIV 是一种影响免疫系统的病毒；艾滋病是 HIV 感染发展到严重阶段可能出现的状态。感染 HIV 不等于已经发展为艾滋病。有效的抗病毒治疗能够控制病毒，帮助人们维持健康生活。'},
        {heading: '怎样传播，怎样不传播', body: 'HIV 可通过某些体液传播，例如无保护性接触、共用受污染注射器，以及怀孕、分娩或哺乳等途径。日常拥抱、握手、共用餐具和食物不会传播 HIV。'},
        {heading: '检测和及时求助', body: '无法通过外表或症状判断是否感染。担心近期暴露时尽快联系正规医疗机构，询问检测时机、可能需要的复查及暴露后预防（PEP）；PEP 需要尽快开始，通常应在暴露后 72 小时内启动，不应等待症状出现；超过这个时间仍应咨询检测和其他照护。'},
        {heading: '治疗与尊重', body: '持续接受治疗并经检测确认病毒载量不可检测的人，不会通过性接触将 HIV 传给伴侣。治疗及监测应由医务人员持续指导。保护个人隐私，避免以感染状况评价或排斥他人。'}
      ],
      sources: [{name: 'WHO：HIV 与艾滋病', url: 'https://www.who.int/news-room/fact-sheets/detail/hiv-aids'}, {name: 'WHO：HIV 问答', url: 'https://www.who.int/news-room/questions-and-answers/item/hiv-aids'}, {name: 'CDC：暴露后预防', url: 'https://www.cdc.gov/hivnexus/hcp/pep/index.html'}]
    }
  ];
  const existing = new Set(window.CONTENT_DATA.articles.map(item => item.id));
  entries.forEach(entry => { if (!existing.has(entry.id)) window.CONTENT_DATA.articles.push({...shared, ...entry}); });
})();
