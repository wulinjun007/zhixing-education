/* 知识库专题补充：原创编辑草稿；尚未经过独立专业审核。 */
(() => {
  const reviewStatus = '编辑初稿，尚未经过独立医学、教育、儿童保护或法律专业审核';
  const S = {
    guidance: {name:'UNFPA 中国：全面性教育技术指南',url:'https://china.unfpa.org/zh-Hans/publications/22110701'},
    fertility: {name:'NHS：生育力观察与避孕',url:'https://www.nhs.uk/contraception/methods-of-contraception/natural-family-planning/'},
    contraception: {name:'WHO：避孕与计划生育',url:'https://www.who.int/news-room/fact-sheets/detail/family-planning-contraception'},
    effectiveness: {name:'NHS：不同避孕方法的有效性',url:'https://www.nhs.uk/contraception/choosing-contraception/how-well-it-works-at-preventing-pregnancy/'},
    abortion: {name:'WHO：人工流产照护',url:'https://www.who.int/news-room/fact-sheets/detail/abortion'},
    sti: {name:'WHO：性传播感染',url:'https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)'},
    test: {name:'美国 CDC：性传播感染检测',url:'https://www.cdc.gov/sti/testing/index.html'},
    hiv: {name:'WHO：HIV 与艾滋病问答',url:'https://www.who.int/news-room/questions-and-answers/item/hiv-aids'},
    pleasure: {name:'NHS：关系与亲密',url:'https://www.devonsexualhealth.nhs.uk/your-sexual-health/relationships-and-intimacy/'},
    gender: {name:'WHO：性别与健康问答',url:'https://www.who.int/news-room/questions-and-answers/item/gender-and-health/'},
    violence: {name:'WHO：针对妇女的暴力',url:'https://www.who.int/news-room/fact-sheets/detail/violence-against-women'},
    visit: {name:'NHS：性健康就诊流程',url:'https://www.mtw.nhs.uk/your-sexual-health-appointment'},
    myth: {name:'湖南省卫生健康委：健康科普辟谣',url:'https://wjw.hunan.gov.cn/wjw/pyyd/py_index.html'},
    policy: {name:'中国国务院：中国妇女和儿童发展纲要',url:'https://app.www.gov.cn/govdata/gov/202109/27/476292/article.html'}
  };
  const articles = [
    {
      id:'knowledge-fertility-window', title:'受孕与“安全期”：身体周期并不总像日历', question:'月经刚结束或按日历计算的安全期，就一定不会怀孕吗？',
      summary:'了解排卵、受孕与周期波动，也理解日历预测和体外射精的局限。', audiences:['teen15','adult'], topic:'health',readingTime:'约 5 分钟',
      sections:[
        {heading:'受孕与排卵',body:'卵子释放后可能与精子结合，形成受精卵；排卵时间和月经周期因人而异，也可能随压力、疾病等情况变化。精子可在生殖道内存活一段时间，所以靠一次月经日期并不能可靠判断所有日子的怀孕风险。'},
        {heading:'日历不是保证',body:'单靠手机日历或“安全期”推算不能保证不怀孕。生育力观察是需要学习、持续记录和按规范使用的一组方法，仍存在使用失败的可能；体外射精也不可靠。以上方法都不能预防性传播感染。'},
        {heading:'有风险后怎么办',body:'如果近期发生可能导致怀孕的无保护接触，尽快咨询医生或药师，讨论是否适合紧急避孕；方法不同，适用时限不同。月经推迟或担心怀孕时，可咨询验孕时机及结果解读。'}
      ],sources:[S.fertility,S.contraception,{name:'NHS：月经周期与受孕',url:'https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/'},{name:'NHS：月经周期不规律',url:'https://www.nhs.uk/symptoms/irregular-periods/'}],reviewStatus,ageNote:'适合有青春期、生育和避孕疑问的青少年及成人；个人风险请向医务人员咨询。'
    },
    {
      id:'knowledge-contraception-compare',title:'避孕方法比较：如何做适合自己的选择',question:'安全套、避孕药和宫内节育器，应该怎样比较？',
      summary:'从使用方式、效果、感染预防和可获得性四个方面，准备一次有用的咨询。',audiences:['teen15','adult'],topic:'health',readingTime:'约 6 分钟',
      sections:[
        {heading:'先看实际需求',body:'可以和医务人员讨论是否希望长期避孕、能否按时用药、既往疾病、药物、个人偏好及费用。外用安全套每次使用，口服药需要按方案服用，宫内节育器需要由专业人员评估和放置。没有一种方法适合所有人。'},
        {heading:'“正确使用”和“日常使用”不同',body:'研究中常区分完全按说明使用与日常使用；遗忘、使用错误或安全套滑脱会影响实际效果。不同研究、产品及人群的数字可能不同，不能把统计值当成个人保证；也不要将英国的产品供应情况当作中国本地现状。'},
        {heading:'同时考虑感染预防',body:'安全套正确、持续使用可以降低怀孕和多种性传播感染风险，但不能消除全部风险。避孕药和宫内节育器一般不能预防性传播感染；需要时可与医护人员讨论同时使用安全套。'},
        {heading:'咨询时可以问',body:'这个方法适合我的健康情况吗？如何开始和停止？漏用或不适时怎么办？在哪里可以获得、费用多少？不同地区、产品和政策可能变化，先向当地正规机构确认。'}
      ],sources:[S.contraception,S.effectiveness,S.policy],reviewStatus,ageNote:'适合有避孕需求的青少年及成人；药品和操作必须由专业人员评估。'
    },
    {
      id:'knowledge-pregnancy-options',title:'未计划怀孕：如何确认并获得支持',question:'验孕结果可能是阳性，接下来可以做什么？',
      summary:'先确认怀孕和身体安全，再在不受胁迫的情况下了解可获得的医疗咨询与选择。',audiences:['teen15','adult'],topic:'health',readingTime:'约 5 分钟',
      sections:[
        {heading:'先确认与评估',body:'家用验孕结果需要结合检测时间和说明解读。结果阳性、不确定或月经迟迟未至，可以到正规医疗机构咨询是否需要复测、检查孕周及怀孕位置。若出现明显单侧腹痛、晕厥或大量出血等情况，应尽快急诊评估。'},
        {heading:'在安全和尊重中了解选择',body:'个人情况和所在地可提供的服务不同；可向正规医疗机构询问继续妊娠及相关照护，或不继续妊娠时可获得的合法医疗服务、时间安排与后续照护。任何人都不应通过恐吓或强迫代替当事人决定。'},
        {heading:'寻求可依赖的人',body:'可以找让自己感到安全的人陪伴。就诊时询问费用、隐私保护及结果获取方式；未成年人的服务流程及可能的报告要求因当地规定和具体情况而异，应向机构或专业人员核实。不要自行购买不明来源药物。'}
      ],sources:[S.abortion,{name:'NHS：宫外孕的警示症状',url:'https://www.nhs.uk/conditions/ectopic-pregnancy/symptoms/'},S.policy],reviewStatus,ageNote:'适合需要生殖健康咨询的青少年及成人；当地法律及医疗流程需专业核实。'
    },
    {
      id:'knowledge-sti-specific',title:'梅毒、淋病和衣原体：症状不等于答案',question:'没有明显症状，还需要考虑性传播感染吗？',
      summary:'认识几类常见感染、可能的检测方式和及时规范治疗的重要性。',audiences:['teen15','adult'],topic:'health',readingTime:'约 5 分钟',
      sections:[
        {heading:'症状可能不同，也可能没有',body:'梅毒、淋病和衣原体感染是不同的感染，部分人可能没有明显症状。生殖器溃疡、异常分泌物或排尿疼痛等值得咨询，但不能仅凭症状自行判断是哪一种疾病。'},
        {heading:'检测应结合接触情况',body:'医护人员会根据症状、发生接触的部位和时间、既往检测及当地指南决定是否需要血液、尿液或其他部位的样本。过早检测或选择不合适的检测可能影响结果，是否需要复查应遵医嘱；美国筛查建议并不自动等于中国当地要求。'},
        {heading:'结果出来之后',body:'如检测阳性，应到正规医疗机构讨论治疗、复查以及伴侣告知和检测。不要自行吃抗生素或中途停药；治疗期间如何避免再感染，应向医生询问。保护隐私、避免指责有助于获得支持。'}
      ],sources:[S.sti,S.test],reviewStatus,ageNote:'适合有防护或检测疑虑的青少年及成人；检测与治疗由医务人员决定。'
    },
    {
      id:'knowledge-hiv-treatment',title:'HIV 治疗、病毒载量与减少污名',question:'HIV 感染者接受治疗后，关系和生活还能怎样继续？',
      summary:'理解抗病毒治疗、定期监测以及病毒检测不到时的性传播风险。',audiences:['teen15','adult'],topic:'health',readingTime:'约 5 分钟',
      sections:[
        {heading:'治疗与长期照护',body:'HIV 可以通过抗病毒治疗得到控制。规律用药和复查有助于维持健康；是否达到病毒载量检测不到，需要结合检测结果由医疗团队判断。治疗方案和复查应遵循医嘱。'},
        {heading:'理解 U=U 的条件',body:'WHO 指出，接受抗病毒治疗并维持病毒载量检测不到的人，不会通过性接触将 HIV 传给伴侣。这一结论针对 HIV 性传播，不等于可以停药，也不代表能防止其他性传播感染或怀孕。'},
        {heading:'日常相处与支持',body:'握手、拥抱、共同进餐等日常接触不会传播 HIV。不要未经允许公开他人的感染状态；需要检测、治疗或暴露后预防时，可以向正规医疗机构或当地疾控咨询。'}
      ],sources:[S.hiv,{name:'WHO：病毒抑制与传播风险',url:'https://www.who.int/publications/i/item/9789240055179'},{name:'美国 CDC：HIV 治疗与其他感染',url:'https://www.cdc.gov/std/treatment-guidelines/hiv.htm'}],reviewStatus,ageNote:'适合青少年及成人了解健康、治疗和反污名；个体治疗由专业人员管理。'
    },
    {
      id:'knowledge-self-body',title:'认识自己的身体：隐私、卫生和差异',question:'一个人探索自己的身体正常吗？',
      summary:'以不羞耻的方式认识自我探索、私人空间与身体不适时的处理。',audiences:['adult'],topic:'sexuality',readingTime:'约 4 分钟',
      sections:[
        {heading:'感受各有不同',body:'有些人会通过触摸自己的身体认识感受，也有人没有兴趣；两者都不需要被评价。自我探索没有统一的次数或必须达到的结果，不会因为未达到他人的期待而变得“不正常”。'},
        {heading:'尊重隐私与舒适',body:'选择私密、安全的空间，保持手部及相关用品清洁，避免造成疼痛或损伤；如果不舒服就停止。任何共同的身体接触都需要双方明确、自愿的同意。'},
        {heading:'什么时候寻求帮助',body:'如果出现持续疼痛、出血、皮肤损伤，或某种行为已经明显干扰日常生活而让自己困扰，可以向正规医疗机构或心理专业人员咨询。无需因为个人差异自行贴上疾病标签。'}
      ],sources:[S.pleasure,S.guidance],reviewStatus,ageNote:'此篇面向成年人；儿童相关内容应由照护者使用适龄、非羞辱性表达。'
    },
    {
      id:'knowledge-gender-orientation',title:'性别与性取向：从尊重差异开始',question:'性别表达和喜欢什么样的人，是同一件事吗？',
      summary:'认识性别认同、表达与性取向的区别，练习尊重别人和保护隐私。',audiences:['teen12','teen15','adult','educator'],topic:'gender',readingTime:'约 5 分钟',
      sections:[
        {heading:'几个不同的概念',body:'性别认同是个人对自身性别的感受；性别表达包括外表、穿着及表达方式；性取向描述对他人可能产生的情感、浪漫或身体吸引。这些概念有关联，但不能互相简单推断。'},
        {heading:'不要替别人定义',body:'一个人的外貌、兴趣、声音或朋友圈不能可靠说明其性别认同或性取向。每个人理解自己的过程都可能不同，也不必急于选择标签。可以礼貌地使用对方希望被称呼的方式。'},
        {heading:'尊重隐私与安全',body:'不要未经允许公开他人谈过的私人信息；遇到嘲笑或排斥时，可寻求可信赖的人或专业支持。家长和教育者可以先倾听，避免把差异当成错误或用羞辱方式回应。'}
      ],sources:[S.gender,S.guidance],reviewStatus,ageNote:'适合青少年、成人和教育者；重在准确术语、尊重与隐私。'
    },
    {
      id:'knowledge-controlling-relationship',title:'关系中的控制：从识别到安全求助',question:'对方说“因为在乎”，就可以查看手机或威胁我吗？',
      summary:'识别持续控制、恐吓与限制，考虑适合自身处境的安全支持。',audiences:['teen12','teen15','adult','educator'],topic:'safety',readingTime:'约 5 分钟',
      sections:[
        {heading:'留意行为而不是理由',body:'持续检查手机、限制与朋友来往、威胁传播私人信息、通过恐吓或施压要求亲密接触，都可能是关系中不安全的信号。一次争执与长期控制需要区分；任何人都不应以爱或关系为理由强迫别人。'},
        {heading:'安全优先',body:'如果感到危险，优先考虑能否到安全地点，联系让自己感到安全的人、专业机构或当地紧急服务。是否离开、保存记录或联系对方，应结合具体风险决定；不要让受害者独自面对可能升级的危险。'},
        {heading:'陪伴他人时',body:'先倾听，相信并尊重对方的节奏，不责怪，也不要未经同意擅自联系可能造成危险的人。可一起寻找适合的专业支持；如有迫在眉睫的人身危险，应及时联系当地紧急服务。'}
      ],sources:[S.violence,S.guidance,{name:'WHO：亲密伴侣暴力与性暴力应对指南',url:'https://www.who.int/publications/b/31321'}],reviewStatus,ageNote:'适合青少年、成人与支持者；未成年人的保护及报告义务应咨询当地专业人员。'
    },
    {
      id:'knowledge-doctor-visit',title:'性健康就诊前：怎么问、带什么',question:'担心尴尬，不知道应该向医生说明什么？',
      summary:'整理就诊问题、现有资料和隐私需求，让医疗沟通更清楚。',audiences:['teen15','adult','access'],topic:'skills',readingTime:'约 4 分钟',
      sections:[
        {heading:'整理要说明的信息',body:'可以提前记下症状开始时间、变化、既往检查结果、用药与疫苗接种记录；若担心感染或怀孕，尽可能说明相关接触时间与保护措施，帮助医生决定合适的评估。无法确定的地方可以直接说不确定。'},
        {heading:'准备具体问题',body:'可询问：需要哪些检查、目的是什么？结果什么时候出来？是否需要复查？有什么风险和费用？如果听不懂，可以请对方换一种方式解释，也可以询问能否获得文字或辅助沟通支持。'},
        {heading:'提前询问隐私安排',body:'可以询问挂号、报告获取、联系你的方式以及何种情况下信息可能需要共享。不同机构和所在地要求可能不同；英国医疗机构的保密承诺不能直接套用在中国。若就诊涉及未成年人或安全风险，具体处理应咨询当地机构。'}
      ],sources:[S.visit,S.guidance],reviewStatus,ageNote:'适合有就医需求的青少年、成人和残障人士；可依自身情况与机构沟通。'
    },
    {
      id:'knowledge-check-claims',title:'如何辨别性健康信息和商业宣传',question:'看到“包治”“零风险”或匿名专家推荐，应该相信吗？',
      summary:'通过来源、证据、适用人群和商业利益识别不可靠信息。',audiences:['teen12','teen15','adult','educator'],topic:'skills',readingTime:'约 5 分钟',
      sections:[
        {heading:'先看是谁在说',body:'核对发布者是否是正规医疗机构、公共卫生机构或有明确专业背景的人员；看看发布日期、参考资料以及是否有产品销售或推广。截图、转发量和匿名自述都不能单独证明健康信息可靠。'},
        {heading:'看结论适用于谁',body:'警惕“适合所有人”“一次见效”“绝对安全”“不用看医生”等承诺。不同产品和个人健康状况有差异；研究结果、海外产品与当地政策也不能不加区分地套用。'},
        {heading:'用可信来源交叉核对',body:'可从国家或地方卫生健康部门、疾控机构及正规医疗机构寻找资料，核对原始页面的日期、产品名称和适用范围；不明白时咨询医师或药师。涉及急症或近期暴露，先及时寻求医疗评估，不必等待网上争论结束。'}
      ],sources:[S.myth,S.policy,S.guidance,{name:'WHO：辨别健康信息',url:'https://www.who.int/news-room/questions-and-answers/item/disinformation-and-public-health'}],reviewStatus,ageNote:'适合青少年、成人和教育者；科普平台不能代替个人诊断。'
    }
  ];
  window.CONTENT_DATA.articles.push(...articles);
})();

/* 公开来源交叉核查：补充网络安全可执行的沟通建议。 */
(() => {
  const article = window.CONTENT_DATA.articles.find(item => item.id === 'p06');
  if (!article || article.sections.some(section => section.heading === '提前约定和持续沟通')) return;
  article.sections.push({
    heading: '提前约定和持续沟通',
    body: '可以和让自己感到安全的照护者或教育者一起讨论上网时如何保护个人信息、遇到陌生人索要照片或要求保密时如何求助。大人应以倾听和支持为先，而不是用责怪代替沟通；如果某位大人不安全，可以找另一位可信赖的人。'
  });
})();

/* 中国本地教育框架：由公开官方原文核对，不作个人法律意见。 */
(() => {
  const article = window.CONTENT_DATA.articles.find(item => item.id === 'p09');
  if (!article || article.sections.some(section => section.heading === '给教育者的参考')) return;
  article.sections.push({ heading: '给教育者的参考', body: '中国教育部《未成年人学校保护规定》提出，学校应有针对性地开展青春期教育和性教育，帮助学生了解生理健康知识、提高防范性侵害与性骚扰的意识和能力。实际教学仍应结合学生的发展阶段、学校保护流程与专业支持。' });
  article.sources.push({name: '中国教育部：未成年人学校保护规定（第 42 条）', url: 'https://www.moe.gov.cn/jyb_xxgk/xxgk/zhengce/guizhang/202112/t20211206_584982.html'});
})();
