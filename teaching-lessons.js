/* 教学内容草稿：以权威资料为参考，尚未经过独立专业审核。 */
(() => {
  const S = {
    education: { name: '联合国教科文组织：全面性教育介绍', url: 'https://www.unesco.org/en/health-education/cse' },
    online: { name: '联合国儿童基金会：保护儿童网络安全', url: 'https://www.unicef.org/parenting/child-care/keep-your-child-safe-online' },
    periods: { name: '联合国儿童基金会：在家谈论月经', url: 'https://www.unicef.org/parenting/health/talking-about-periods-at-home' },
    puberty: { name: 'NHS：青春期变化与支持', url: 'https://derbyshireteenhealth.nhs.uk/your-body/puberty' },
    condoms: { name: '世界卫生组织：安全套与性传播感染预防', url: 'https://www.who.int/teams/global-hiv-hepatitis-and-stis-programmes/stis/prevention/condoms' },
    sti: { name: '世界卫生组织：性传播感染', url: 'https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)' },
    emergency: { name: '世界卫生组织：紧急避孕', url: 'https://www.who.int/news-room/fact-sheets/detail/emergency-contraception' },
    pep: { name: '世界卫生组织：HIV 暴露后预防指南', url: 'https://www.who.int/publications/i/item/9789240095137' },
    assault: { name: '世界卫生组织：应对儿童和青少年遭受性虐待', url: 'https://www.who.int/news/item/19-10-2017-responding-to-children-and-adolescents-who-have-been-sexually-abused' },
    contraception: { name: '世界卫生组织：避孕与计划生育', url: 'https://www.who.int/news-room/fact-sheets/detail/family-planning-contraception' },
    disability: { name: '世界卫生组织：残障与健康', url: 'https://www.who.int/news-room/fact-sheets/detail/disability-and-health' },
    pain: { name: 'NHS：阴道干涩', url: 'https://www.nhs.uk/symptoms/vaginal-dryness/' }
  };
  const reviewStatus = '内容草稿，尚未经过独立医学、教育或法律专业审核。';
  window.TEACHING_LESSONS = [
    {
      id: 'care-respect', title: '照护幼儿：从日常照顾开始认识身体', audiences: ['care0', 'educator'], topic: 'body', duration: '约 8 分钟',
      summary: '用平静、准确的语言介绍身体，在换洗和看病时尊重孩子的感受。',
      objectives: ['能用恰当名称介绍身体部位和隐私部位', '在必要照护时解释、观察并安抚孩子'],
      steps: [
        { title: '给身体正确的名字', body: '像说手和脚一样，用准确、适龄的词说阴茎、外阴等身体部位。说明身体没有羞耻的部分，泳衣遮住的部位通常属于隐私部位。' },
        { title: '照护前先解释', body: '换尿布、洗澡或看病前，告诉孩子要做什么、为什么；尽量提供小选择，例如先洗手还是先换衣服。必要照护仍需进行，过程中观察并安抚孩子。' },
        { title: '练习寻求支持', body: '告诉孩子如果有人让自己不舒服，可以告诉可信赖的大人；遇到危险或受到伤害不是孩子的错。不要承诺对所有情况绝对保密。' }
      ],
      scenario: { prompt: '换衣服时，孩子表现出抗拒。照护者可以怎么做？', choices: [
        { text: '停下来解释，提供可行的小选择并温和完成必要照护', feedback: '这样既重视孩子的感受，也兼顾健康和照护需要。' },
        { text: '不解释，责怪孩子不听话', feedback: '责怪可能让孩子更难表达不适；先解释并给出适合年龄的选择更有帮助。' }
      ] }, reflection: ['如果孩子表达不舒服，我能怎样回应？', '孩子可以向哪些可信赖的大人求助？'], sources: [S.education, S.assault, { name: 'WHO：全面性教育（中文）', url: 'https://www.who.int/zh/news-room/fact-sheets/detail/comprehensive-sexuality-education' }, { name: 'UNFPA 中国：全面性教育技术指南', url: 'https://china.unfpa.org/zh-Hans/publications/22110701' }], reviewStatus
    },
    {
      id: 'child-boundary', title: '我的身体，我可以说不', audiences: ['child5', 'educator'], topic: 'rights', duration: '约 7 分钟',
      summary: '认识身体界限，练习拒绝不想要的拥抱，并寻找可信赖的大人。',
      objectives: ['知道日常接触前要问对方是否愿意', '知道可以拒绝不舒服的接触并继续寻找帮助'],
      steps: [
        { title: '每个人都有身体界限', body: '拥抱、牵手和挠痒都需要对方愿意；即使是熟人，也可以选择挥手或说你好。别人说不时，要停下来。' },
        { title: '听从不舒服的感觉', body: '如果接触让你害怕或不舒服，可以说“不”、离开，到安全的地方，告诉可信赖的大人。如果第一个人没有帮助，可以再找另一个。' },
        { title: '需要照护时也可以提问', body: '医生检查或照护者清洁有时是为了健康，大人应说明原因并尊重你的感受。任何人让你保守让你害怕的秘密，都可以向安全的大人求助。' }
      ],
      scenario: { prompt: '小朋友不想拥抱来访的亲戚，大家可以怎么做？', choices: [
        { text: '尊重他的选择，改成挥手问好', feedback: '问候可以有很多方式，身体接触不应靠强迫。' },
        { text: '告诉他不抱就是不礼貌，必须抱', feedback: '礼貌不需要强迫身体接触，尊重拒绝能帮助孩子建立界限感。' }
      ] }, reflection: ['有哪些不需要身体接触的打招呼方式？', '如果第一次求助没有人听见，还可以怎么办？'], sources: [S.education, S.assault, { name: 'WHO：全面性教育（中文）', url: 'https://www.who.int/zh/news-room/fact-sheets/detail/comprehensive-sexuality-education' }, { name: 'UNFPA 中国：全面性教育技术指南', url: 'https://china.unfpa.org/zh-Hans/publications/22110701' }], reviewStatus
    },
    {
      id: 'child-privacy', title: '保护隐私和照片', audiences: ['child5', 'child9', 'educator'], topic: 'safety', duration: '约 7 分钟',
      summary: '学会保护身体隐私，遇到让人不舒服的照片或要求时寻求帮助。',
      objectives: ['能区分适合公开分享和需要保护的信息', '知道不舒服的网络要求可以拒绝并求助'],
      steps: [
        { title: '认识隐私', body: '身体隐私部位、住址、账号密码和让人难堪的照片，都需要谨慎保护。未经允许，不拍摄或传播别人的隐私照片。' },
        { title: '遇到要求先停下来', body: '如果有人索要私密照片、要求保密或让你不舒服，可以停止对话，不按对方要求操作，并尽快告诉可信赖的大人。' },
        { title: '求助不是告状', body: '如果已经发出信息或图片，也可以继续求助；大人应先安慰和保护孩子，不责怪孩子。' }
      ],
      scenario: { prompt: '网上有人说只有发送私人照片才肯和你做朋友。可以怎么回应？', choices: [
        { text: '停止对话，找可信赖的大人商量', feedback: '朋友不应要求你用私密照片换取关系；求助可以帮助你保护自己。' },
        { text: '按要求发送，并答应保密', feedback: '对方可能继续施压或传播图片。即使已经发送，也仍然可以寻求帮助。' }
      ] }, reflection: ['哪些信息适合先和可信赖的大人商量再分享？', '别人提出让你不舒服的要求时，可以向谁求助？'], sources: [S.online, S.education], reviewStatus
    },
    {
      id: 'puberty-periods', title: '青春期和第一次月经', audiences: ['child9', 'teen12', 'educator'], topic: 'body', duration: '约 9 分钟',
      summary: '认识月经、卫生用品和身体变化，知道遇到困扰可以寻求照顾。',
      objectives: ['了解月经是青春期常见的生理过程', '知道如何准备用品并在身体不适时求助'],
      steps: [
        { title: '认识月经', body: '月经是子宫内膜周期性脱落并排出体外的过程。开始的时间和周期因人而异，刚开始时周期可能不规律；月经不肮脏，也不必羞耻。' },
        { title: '准备和清洁', body: '可以在书包里准备卫生巾、备用内裤和纸巾，按用品说明及实际需要及时更换。清洁外阴时用温水即可，不需要冲洗阴道内部。' },
        { title: '关注不适', body: '如果疼痛严重影响日常活动、出血特别多或让人担忧，请告诉可信赖的大人并咨询医生。学校遇到困难时也可以向老师或校医求助。' }
      ],
      scenario: { prompt: '同学第一次来月经，感到慌张。旁边的人能做什么？', choices: [
        { text: '尊重隐私，陪她找用品或可信赖的大人', feedback: '提供用品和陪伴能帮助她处理当下的需要，不必传播她的情况。' },
        { text: '当众大声告诉其他同学', feedback: '公开他人的身体情况可能让她尴尬；可以私下问她需要什么帮助。' }
      ] }, reflection: ['第一次月经时，身边有什么可用的支持？', '什么样的不适值得咨询医生？'], sources: [S.periods, S.puberty, { name: 'NHS：外阴护理', url: 'https://www.kentcht.nhs.uk/leaflet/vulva-care/' }, { name: 'NHS：阴道炎及护理建议', url: 'https://www.nhs.uk/conditions/vaginitis/' }], reviewStatus
    },
    {
      id: 'puberty-changes', title: '青春期变化：每个人都有自己的节奏', audiences: ['child9', 'teen12', 'educator'], topic: 'body', duration: '约 8 分钟',
      summary: '了解体毛、声音变化、勃起和遗精等现象，减少比较与羞耻。',
      objectives: ['认识青春期变化存在个体差异', '知道私密身体问题可以向可信赖的大人或医生提问'],
      steps: [
        { title: '变化有早有晚', body: '青春期可能出现身高变化、体毛增多、声音变化和情绪起伏。不同人的开始时间和速度不一样，比较外貌并不能判断一个人的价值。' },
        { title: '了解遗精和勃起', body: '部分人会出现勃起或睡眠时射精，也叫遗精，这是青春期可能出现的生理现象；不是每个人都会以同样方式经历。更换和清洗衣物即可。' },
        { title: '尊重他人的隐私', body: '不嘲笑身体变化，不传播他人的身体情况。对疼痛、持续不适或其他担忧，可以私下向可信赖的大人或医生询问。' }
      ],
      scenario: { prompt: '一位同学因青春期变化被起外号，旁边的人可以怎么做？', choices: [
        { text: '不跟着嘲笑，必要时找老师帮助制止', feedback: '身体变化因人而异，制止嘲笑并尊重隐私可以帮助建立安全环境。' },
        { text: '把他的情况发到班级群里', feedback: '传播身体隐私可能带来伤害；应停止传播并尊重当事人。' }
      ] }, reflection: ['为什么不能用身体发育的速度评价一个人？', '身体变化让人担心时可以向谁询问？'], sources: [S.puberty, S.education, { name: 'NHS：青春期的身体变化', url: 'https://www.wchc.nhs.uk/services/lets-talk/young-people/relationships-and-sex-education-rse/puberty/' }], reviewStatus
    },
    {
      id: 'online-pressure', title: '网络里的施压与求助', audiences: ['teen12', 'teen15', 'educator'], topic: 'safety', duration: '约 10 分钟',
      summary: '识别要求私密图片、威胁传播等线上施压，练习安全应对。',
      objectives: ['识别网络中的强迫和未经同意的传播', '知道如何停止联系并寻找支持'],
      steps: [
        { title: '识别危险信号', body: '对方以喜欢、保密、送礼或威胁为条件索要私密图片，都是需要警惕的施压。收到或拥有图片，不等于获得了转发许可。' },
        { title: '停止互动并寻求支持', body: '不必满足对方要求；在安全情况下停止对话、使用平台的举报和屏蔽功能，并找可信赖的大人或专业机构帮助。不要为了收集证据继续接触或传播图片。' },
        { title: '被威胁时不必独自处理', body: '不要责怪受害者；如涉及现实危险或未成年人，请及时寻求可信赖的大人、警方或当地专业机构帮助。处理截图和证据可先咨询专业人员。' }
      ],
      scenario: { prompt: '某人威胁说，如果不继续发照片，就把已有的照片发给同学。', choices: [
        { text: '停止回应，找可信赖的大人协助并使用平台举报', feedback: '威胁是施压，寻求支持有助于安全处理；责任在威胁和传播的人。' },
        { text: '继续满足要求，希望对方自行停止', feedback: '继续发送不能保证威胁停止。即使之前发送过，也可以寻求支持。' }
      ] }, reflection: ['网络聊天中哪些行为表明对方在施压？', '怎样帮助朋友而不继续传播其隐私？'], sources: [S.online, S.assault, { name: 'UNICEF：网络性勒索与求助', url: 'https://www.unicef.org/parenting/child-care/digital-parenting/what-is-sextortion' }, { name: 'UNICEF：网络安全', url: 'https://www.unicef.org/thailand/campaigns/onlinesafety' }], reviewStatus
    },
    {
      id: 'consent-dialogue', title: '理解同意：询问、倾听与随时停止', audiences: ['teen12', 'teen15', 'adult'], topic: 'relationships', duration: '约 9 分钟',
      summary: '练习在日常接触和亲密关系中表达意愿、尊重拒绝。',
      objectives: ['理解同意需要自愿且可以改变', '能在不确定时询问并尊重对方的回答'],
      steps: [
        { title: '同意不是默认', body: '先询问，给对方真正拒绝的空间。沉默、犹豫、害怕或没有反抗都不能当成同意；关系亲密或过去答应过也不代表这次答应。' },
        { title: '意愿可以变化', body: '任何人都可以随时改变主意；对方说不、退开或显得不舒服时，停下来并询问需要什么。不要用生气、威胁或反复纠缠逼人答应。' },
        { title: '练习清晰沟通', body: '可以说“这样你愿意吗？”“我想停一下”。当一个人无法清醒表达意愿时，不应继续亲密接触。' }
      ],
      scenario: { prompt: '两个人原本同意牵手，后来其中一人说想停下来。', choices: [
        { text: '立刻松开，并尊重对方', feedback: '同意可以随时改变，尊重停止的决定是建立信任的基础。' },
        { text: '因为之前同意过，所以继续牵着', feedback: '之前的同意不代表以后持续同意。对方说停，应当停下来。' }
      ] }, reflection: ['如何给对方表达拒绝的空间？', '听到“我想停一下”时可以怎样回应？'], sources: [S.education, S.assault], reviewStatus
    },
    {
      id: 'protect-pregnancy-sti', title: '了解避孕与感染预防', audiences: ['teen15', 'adult'], topic: 'health', duration: '约 10 分钟',
      summary: '认识怀孕与性传播感染风险，了解保护措施的作用和局限。',
      objectives: ['知道避孕和感染预防是两个相关但不同的问题', '能向医生或正规医疗机构询问适合自己的选择'],
      steps: [
        { title: '区分两类风险', body: '可能导致怀孕的接触与传播感染的接触并不完全相同。有些感染即使没有明显症状也可能传播，是否检测应与医务人员讨论。' },
        { title: '认识保护方式', body: '安全套在正确且持续使用时，可降低多数性传播感染及意外怀孕风险，但不能消除所有风险。其他避孕方法通常不能预防性传播感染。' },
        { title: '提前沟通和咨询', body: '亲密行为应建立在自愿、清醒和相互尊重之上。对不同避孕方式、疫苗、检测和个人健康情况，可咨询专业医务人员。' }
      ],
      scenario: { prompt: '有人认为只要对方看起来健康，就不必考虑感染风险。', choices: [
        { text: '了解风险，讨论保护方式和是否咨询检测', feedback: '外表无法可靠判断是否有感染；讨论保护和检测有助于做出知情决定。' },
        { text: '仅凭外表确认没有感染', feedback: '一些感染没有明显症状，因此外表不能作为排除感染的依据。' }
      ] }, reflection: ['避孕与感染预防分别解决什么问题？', '有哪些健康问题适合咨询医务人员？'], sources: [S.condoms, S.sti, S.contraception], reviewStatus
    },
    {
      id: 'urgent-care', title: '保护措施失效或遭受侵害后：及时求助', audiences: ['teen15', 'adult'], topic: 'safety', duration: '约 10 分钟',
      summary: '知道紧急避孕和 HIV 暴露后预防有时间要求，尽快获得专业评估。',
      objectives: ['知道不必独自承担意外或侵害后的压力', '理解及时就医对于部分预防措施很重要'],
      steps: [
        { title: '先到安全的地方', body: '如果遭受强迫或侵害，责任不在受害者。尽量前往安全地点，联系可信赖的人陪伴；有紧迫危险时联系当地警方或急救服务。' },
        { title: '尽快寻求医疗评估', body: '发生无保护接触、保护措施破损或性侵后，尽早去正规医疗机构，说明需要评估怀孕、感染和身体伤害风险。紧急避孕越早越好，不同方法的时间和适用情况不同，应由医生或药师判断。' },
        { title: '了解时间敏感的预防', body: '如可能暴露于 HIV，应尽快咨询暴露后预防（PEP）；世界卫生组织建议尽早开始，最好在 24 小时内，且不晚于 72 小时。超过时间也应就医，获得其他检测、治疗和支持。' }
      ],
      scenario: { prompt: '一次保护措施破损后，有人担心怀孕或感染，但觉得可以过几天再说。', choices: [
        { text: '尽快到正规医疗机构咨询并评估', feedback: '部分预防措施有时间要求，尽早评估能保留更多选择。' },
        { text: '等待症状出现后再寻求帮助', feedback: '不能依靠症状判断风险，等待可能错过一些预防措施的时间窗口。' }
      ] }, reflection: ['为什么出现风险后需要尽快咨询？', '如何在不责怪当事人的前提下提供陪伴？'], sources: [S.emergency, S.pep, S.assault], reviewStatus
    },
    {
      id: 'adult-communication', title: '成人亲密关系中的沟通与舒适', audiences: ['adult'], topic: 'relationships', duration: '约 10 分钟',
      summary: '在亲密关系中讨论意愿、节奏、身体舒适与停止的信号。',
      objectives: ['能表达意愿并尊重双方界限', '知道持续疼痛或不适时应停止并寻求帮助'],
      steps: [
        { title: '先谈彼此的意愿', body: '在双方清醒、自愿的情况下，讨论哪些接触可以接受、哪些不愿意，以及如何表达暂停。不想进行亲密行为也应被尊重。' },
        { title: '留意反馈', body: '过程中的意愿和舒适度可能变化；询问并留意对方表达，出现犹豫、疼痛或不适时停下来。不要把忍耐疼痛当成必须完成的事。' },
        { title: '身体不适可以就医', body: '反复或持续的疼痛、干涩、出血或其他令人担忧的症状，可以向正规医疗机构咨询。医生可根据具体情况评估原因和处理方式。' }
      ],
      scenario: { prompt: '伴侣说今天不舒服，希望暂停亲密接触。', choices: [
        { text: '停止并询问对方是否需要休息或帮助', feedback: '尊重对方的决定有助于保护身体舒适和关系中的信任。' },
        { text: '要求对方忍一下，认为这是义务', feedback: '亲密行为不是义务；疼痛或拒绝都应被认真对待。' }
      ] }, reflection: ['可以用什么话表达自己的边界？', '如果身体持续不适，下一步可以做什么？'], sources: [S.education, S.pain], reviewStatus
    },
    {
      id: 'adult-health-options', title: '成人生殖健康：选择、检查与咨询', audiences: ['adult'], topic: 'health', duration: '约 9 分钟',
      summary: '了解避孕方式、性传播感染检测与疫苗咨询，准备与医生讨论的问题。',
      objectives: ['知道不同避孕方法的特点和适用情况不同', '知道无症状不等于没有感染'],
      steps: [
        { title: '比较选择', body: '避孕方式包括安全套、口服避孕药、宫内节育器等；选择会受到健康状况、个人偏好和当地可获得性影响。应与医生或药师讨论适用性与正确使用。' },
        { title: '了解感染和检测', body: '一些性传播感染可能没有明显症状。是否需要检测、检测时机和后续处理，应由医务人员结合具体情况提供建议。' },
        { title: '询问疫苗与筛查', body: '可就 HPV、乙肝等疫苗以及适合自己的筛查向正规医疗机构咨询；接种和筛查安排需依据当地现行建议与个人情况决定。' }
      ],
      scenario: { prompt: '有人想选择长期避孕方式，但不知道自己的健康状况是否适合。', choices: [
        { text: '向医生咨询不同方式的适用性和后续安排', feedback: '专业咨询可以结合健康状况、偏好和当地服务，帮助作出选择。' },
        { text: '直接照搬朋友的选择，不考虑个人情况', feedback: '朋友的选择不一定适合每个人，个人情况和方法特点都需要考虑。' }
      ] }, reflection: ['咨询避孕方式时，可以询问哪些适用性问题？', '为什么没有症状也可能需要咨询检测？'], sources: [S.contraception, S.sti], reviewStatus
    },
    {
      id: 'accessible-support', title: '残障者的自主选择与支持', audiences: ['access', 'educator', 'adult'], topic: 'rights', duration: '约 10 分钟',
      summary: '让信息和沟通更易理解，支持当事人表达身体界限和获得帮助。',
      objectives: ['理解残障者同样有获得性健康信息和表达意愿的权利', '能提供适合个人的沟通支持并尊重隐私'],
      steps: [
        { title: '先问当事人的需要', body: '直接与当事人沟通，询问他们偏好的表达方式和支持。可使用简单语言、文字、图片、手语或辅助沟通工具，不因残障而默认其没有理解和选择能力。' },
        { title: '保护隐私和决定空间', body: '解释照护或检查的目的，在可能时提供私下沟通机会；支持者帮助理解信息和表达偏好，不替当事人作出其能够作出的决定。必要照护也应尽可能尊重意愿和舒适。' },
        { title: '认真回应求助', body: '如果有人表示受到伤害，先倾听、保障安全并联系适当的专业支持；不要责怪或承诺绝对保密。涉及法定报告等要求时，应由当地专业人员判断。' }
      ],
      scenario: { prompt: '一位使用辅助沟通工具的人正在就医，陪同者准备替他回答所有问题。', choices: [
        { text: '给当事人时间，使用其偏好的沟通方式直接询问', feedback: '可及的沟通能帮助当事人表达自身意愿；需要时再邀请支持者协助。' },
        { text: '不询问当事人，只听陪同者的回答', feedback: '这样可能忽略当事人的偏好与感受，应尽可能直接提供沟通和选择机会。' }
      ] }, reflection: ['怎样让信息和沟通方式更容易被理解？', '帮助别人表达意见时，如何避免替其决定？'], sources: [S.disability, S.education], reviewStatus
    },
    {
      id: 'adult-condom-steps', title: '成人实用课：正确使用外用安全套', audiences: ['adult'], topic: 'health', duration: '约 10 分钟',
      summary: '学习外用安全套的检查、使用和破损后处理，了解安全套与润滑剂的兼容性。',
      objectives: ['能按顺序说明外用安全套的关键使用步骤', '遇到破损或滑脱时知道停止并及时评估风险'],
      steps: [
        { title: '使用前检查', body: '每次使用新的安全套，检查有效期、包装及产品说明；包装破损或产品过期时换新。轻轻打开包装，避免用牙齿、剪刀或尖锐指甲损坏。' },
        { title: '接触前正确佩戴', body: '在生殖器接触前，将卷边朝外的安全套放在勃起的阴茎顶端，捏住前端排出空气并留下储精空间，沿阴茎展开至根部。如果戴反，丢弃并换新的，不要翻转后继续使用。' },
        { title: '润滑与使用后处理', body: '乳胶安全套可搭配水基或硅基润滑剂；凡士林、婴儿油等油性产品会削弱乳胶。不要同时使用两只安全套，也不要重复使用。结束后在阴茎仍勃起时扶住套的根部退出，小心取下，包好丢入垃圾桶。' },
        { title: '破损或滑脱时', body: '立即停止，安全取下或更换安全套。若存在怀孕或感染风险，尽快向正规医疗机构咨询紧急避孕、HIV 暴露后预防和检测是否适用；不要等待症状出现。若无法取出滑脱的安全套或感到不适，寻求医务人员帮助。' }
      ],
      scenario: { prompt: '使用中发现安全套破损，双方应该怎么处理？', choices: [
        { text: '立即停止，换新并尽快咨询是否需要医疗评估', feedback: '及时停止和专业咨询有助于处理可能的怀孕与感染风险；某些预防措施有时间要求。' },
        { text: '继续使用破损的安全套，等有症状再说', feedback: '破损会影响保护效果，一些感染可能没有症状，应尽早咨询专业人员。' }
      ] }, reflection: ['乳胶安全套不应搭配哪些润滑产品？', '破损后为什么要尽快评估风险？'],
      sources: [{ name: '美国疾病控制与预防中心：安全套使用概览', url: 'https://www.cdc.gov/condom-use/' }, { name: '美国疾病控制与预防中心：外用安全套使用方法（含医学示意图）', url: 'https://www.cdc.gov/condom-use/resources/external.html' }, S.emergency, S.pep], reviewStatus
    },
    {
      id: 'adult-first-intimacy', title: '成人实用课：第一次亲密接触的准备', audiences: ['adult'], topic: 'relationships', duration: '约 10 分钟',
      summary: '以自愿、沟通、舒适和保护为基础，了解亲密接触前可共同考虑的事项。',
      objectives: ['能事先沟通边界、保护方式和暂停信号', '知道不需要通过性交证明亲密，疼痛时应停止'],
      steps: [
        { title: '确认彼此愿意', body: '在双方清醒、自愿、没有压力时，讨论愿意或不愿意的接触，以及如何说停。任何一方都能改变主意，停下来不需要解释或证明。亲密关系有许多形式，不是每个人都需要或想要性交。' },
        { title: '提前讨论保护', body: '如果可能发生有怀孕或感染风险的接触，提前商量适合的避孕和感染预防方式，准备安全套并了解正确使用。是否需要检测或其他避孕方法，可以向正规医疗机构咨询。' },
        { title: '关注舒适和润滑', body: '不必追求完成某种行为或设定进度。若有干涩或摩擦不适，可考虑适合身体及所用安全套材质的水基或硅基润滑剂，并按产品说明使用；乳胶安全套避免油性产品。' },
        { title: '疼痛时停下来', body: '出现疼痛或任何一方想停时，应停止并沟通，不需要忍耐或勉强继续。若疼痛持续、反复发生，或有出血等令人担忧的症状，可向正规医疗机构咨询。' }
      ],
      scenario: { prompt: '两位成年人事先有过亲密计划，但其中一人在过程中感到疼痛并想停下。', choices: [
        { text: '停止接触，关心对方感受，必要时咨询医生', feedback: '计划可以改变；尊重停止和处理不适，比完成原定计划更重要。' },
        { text: '因为是第一次，要求对方忍耐并继续', feedback: '第一次也不需要忍受疼痛；应停止，持续或反复不适时可寻求专业帮助。' }
      ] }, reflection: ['双方可以怎样表达同意、拒绝和暂停？', '哪些准备能帮助减少意外怀孕或感染的风险？'],
      sources: [S.education, S.condoms, S.pain, { name: 'NHS 性健康服务：疼痛与插入困难', url: 'https://www.sextherapylondon.nhs.uk/sexual-difficulties/our-self-help-booklets/difficulties-vaginal-penetration/print' }], reviewStatus
    }
  ];
})();
