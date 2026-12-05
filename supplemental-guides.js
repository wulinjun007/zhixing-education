/* 分龄原创学习指南；整理自公开权威资料，尚待独立专业审核。 */
(() => {
  'use strict';
  if (!window.CONTENT_DATA || !Array.isArray(window.CONTENT_DATA.articles)) return;
  const common = {
    readingTime:'约 5 分钟', updatedAt:'2026-12-06', reviewer:'暂无，待独立专业审核',
    reviewStatus:'编辑初稿，尚未经过独立医学、教育、儿童保护或法律专业审核。'
  };
  const articles = [
    {
      id:'guide-puberty-care', title:'青春期发育与日常护理：每个人都有自己的节奏',
      question:'朋友长高或身体变化比我早，是不是我有问题？',
      summary:'认识常见变化、温和护理和需要向医护咨询的情况。', topic:'body',
      audiences:['child9','teen12','teen15','educator'], stageIds:['primary','middle','high','educator'],
      ageNote:'适合小学及青春期读者；年幼儿童建议由可信任的成人陪伴阅读。',
      sections:[
        {heading:'变化没有统一时间表',body:'青春期可能出现身高增长、毛发变化、体味变化、皮肤出油或痘痘；部分人会经历乳房发育、月经初潮、声音变化或遗精。出现的时间和顺序因人而异，不必用同龄人或网络照片衡量自己。'},
        {heading:'怎样照顾身体',body:'规律洗手、刷牙和清洗身体，运动出汗后更换干净衣物；外生殖器保持温和清洁，不强行拉开包皮，也不冲洗阴道内部。皮肤问题持续或影响心情时，可以向医护咨询，不必相信速效广告。'},
        {heading:'什么时候咨询',body:'如果身体变化让你担心，或似乎比同龄人明显早或晚，可以和可信任的照护者或医护人员讨论。医生会结合年龄、生长情况和个人健康评估；咨询不意味着一定患病。'},
        {heading:'尊重彼此',body:'不要嘲笑他人的身体、体味或发育速度，也不要未经同意拍照或传播隐私。任何人都可以就不舒服的玩笑或触碰说不，并寻求可信任成年人的帮助。'}
      ],
      sources:[{name:'NHS：青春期提前或延迟',url:'https://www.nhs.uk/conditions/early-or-delayed-puberty/'},{name:'NHS：青少年个人卫生',url:'https://www.schoolhealth.cnwl.nhs.uk/young-people/health-and-wellbeing-zone/personal-hygiene/'},{name:'NHS：包皮紧窄',url:'https://www.nhs.uk/conditions/phimosis/'}]
    },
    {
      id:'guide-period-pain-heavy', title:'月经疼痛和经量变化：什么时候需要帮助',
      question:'经痛影响上学或工作，经量很多也只能忍着吗？',
      summary:'理解经痛和经量差异，识别需要就医的变化。',topic:'body',
      audiences:['child9','teen12','teen15','adult','educator'],stageIds:['primary','middle','high','adult','educator'],
      ageNote:'适合对月经有疑问的读者；年幼儿童建议有可信任成人陪伴。',
      sections:[
        {heading:'不同的人体验不同',body:'月经期间可能出现下腹部痉挛、腰部不适或疲惫；出血量和持续时间也不完全一样。感到明显不适或担忧时，即使别人说“正常”，也可以寻求帮助。'},
        {heading:'怎样观察经量',body:'如果经常需要每一到两小时更换卫生巾或棉条、出血超过七天，或因为出血影响日常活动，可以向医护人员说明。症状持续、疲劳明显或经间出血也值得咨询；这些线索不是自我诊断。'},
        {heading:'疼痛和就医',body:'热水袋等温暖方式可能帮助部分人缓解经痛。疼痛明显影响学习、工作或生活，或者比平时更严重、持续不缓解时，应咨询医护人员；如需用药，应先了解说明、禁忌并咨询医生或药师。'},
        {heading:'出现严重症状',body:'如果出血大量并伴明显头晕、晕厥，或有剧烈腹痛，应尽快急诊；若可能怀孕又有腹痛或异常出血，也应及时接受评估。就诊时可自愿记录出血时间、用品更换情况和疼痛，但不需要在网站上传隐私信息。'}
      ],
      sources:[{name:'NHS：经痛',url:'https://www.nhs.uk/symptoms/period-pain/'},{name:'NHS：经量过多',url:'https://www.nhs.uk/conditions/heavy-periods/'},{name:'NHS：宫外孕症状',url:'https://www.nhs.uk/conditions/ectopic-pregnancy/symptoms/'}]
    },
    {
      id:'guide-contraception-choices', title:'避孕方式怎么比较：为一次咨询做准备',
      question:'安全套、避孕药和长效方法，怎么选择才适合自己？',
      summary:'比较使用方式、保护范围与个人需求，理解紧急避孕和当地服务的差异。',topic:'health',
      audiences:['teen15','adult','educator'],stageIds:['high','adult','educator'],
      ageNote:'适合高中阶段、成人和教育者；产品、服务与医疗建议因地区及个人情况而异。',
      sections:[
        {heading:'从自己的需要出发',body:'可以考虑是否需要长期避孕、是否能记住按时使用、既往疾病和药物、费用、可及性以及是否希望以后怀孕。没有一种方法适合每个人；医生或药师可以协助比较。'},
        {heading:'常见选择如何不同',body:'安全套按次使用，可以降低怀孕和多种性传播感染的风险；口服避孕药需要按具体产品说明使用。宫内节育器和皮下埋植剂等由专业人员评估、放置和移除，可提供较长时间的避孕。它们通常不能预防性传播感染，必要时仍可配合安全套。'},
        {heading:'正确使用与日常使用',body:'日常使用可能出现遗忘、延迟或破损，因此实际效果与完全按要求使用时不同。看比较数据时，要留意统计人群和时间，并向医护询问适合自己的选择和可能的不良反应；不要自己停用处方药。'},
        {heading:'可能发生避孕失败时',body:'安全套破损或其他可能导致怀孕的无保护接触后，应尽快咨询正规医疗机构或药师。紧急避孕方式包括不同药物和铜宫内节育器，适用期限与个人条件各不相同；越早咨询越好。后续也要询问验孕时机与感染风险评估。'}
      ],
      sources:[{name:'WHO：避孕与计划生育',url:'https://www.who.int/news-room/fact-sheets/detail/family-planning-contraception'},{name:'NHS：避孕方法',url:'https://www.nhs.uk/contraception/methods-of-contraception/'},{name:'NHS：避孕方法的有效性',url:'https://www.nhs.uk/contraception/choosing-contraception/how-well-it-works-at-preventing-pregnancy/'},{name:'WHO：紧急避孕',url:'https://www.who.int/news-room/fact-sheets/detail/emergency-contraception'}]
    },
    {
      id:'guide-information-safety', title:'健康信息怎么核查：遇到网络压力如何求助',
      question:'短视频说某种方法百分之百有效，陌生人又让我保密，怎么办？',
      summary:'学习核查来源、识别夸大宣传，并在不舒服的网络互动中寻找支持。',topic:'rights',
      audiences:['child9','teen12','teen15','adult','educator'],stageIds:['primary','middle','high','adult','educator'],
      ageNote:'适合小学及以上读者；年幼儿童建议与可信任成人一起学习。',
      sections:[
        {heading:'先停一停，再核查',body:'看清作者、机构、发布时间和原始依据，尝试找到当地公共卫生机构、正规医院或世界卫生组织等来源交叉核对。热门、粉丝多或画面专业，并不能单独证明信息可靠。'},
        {heading:'留意广告与绝对化承诺',body:'“百分之百有效”“适合所有人”“不用看医生”等说法值得怀疑。留意内容是否在销售产品，证据是否适用于自己的情况和所在地区；健康决策有疑问时，可以向有资质的医护人员确认。'},
        {heading:'网上有人施压时',body:'如果有人要求私密照片、个人信息、见面或对不舒服的事保密，不必答应。停止回应、使用平台的屏蔽和举报功能，并告诉可信任的成人或支持者；对方的威胁不是你的错。'},
        {heading:'寻找安全支持',body:'优先联系不会伤害自己的人；如果第一次求助没有得到帮助，可以再找其他可信任的人。不要继续转发私密图片或向陌生人提供信息。若面临现实中的即时危险，应联系所在地紧急服务或当地可信的儿童保护机构。'}
      ],
      sources:[{name:'WHO：应对健康相关虚假信息',url:'https://www.who.int/news-room/questions-and-answers/item/disinformation-and-public-health'},{name:'UNICEF：帮助儿童安全上网',url:'https://www.unicef.org/parenting/child-care/keep-your-child-safe-online'}]
    }
  ];
  const seen = new Set(window.CONTENT_DATA.articles.map(item => item.id));
  articles.forEach(article => { if (!seen.has(article.id)) window.CONTENT_DATA.articles.push({...common, ...article}); });
})();
