/* 分龄增补：编辑草稿，适龄与内容尚待独立专业审核。 */
(() => {
  'use strict';
  if (!window.CONTENT_DATA || !Array.isArray(window.CONTENT_DATA.articles) || !Array.isArray(window.TEACHING_LESSONS)) return;
  const ref = {
    whoEducation: {name:'世界卫生组织：全面性教育',url:'https://www.who.int/en/news-room/questions-and-answers/item/comprehensive-sexuality-education'},
    unfpa: {name:'联合国人口基金会中国：全面性教育技术指南',url:'https://china.unfpa.org/zh-Hans/publications/22110701'},
    unicefSafety: {name:'联合国儿童基金会：保护儿童免受性虐待',url:'https://www.unicef.org/egypt/sexual-abuse-children'},
    unicefParent: {name:'联合国儿童基金会：6—10 岁积极养育',url:'https://www.unicef.org/asia-pacific/place-for-parents/positive-parenting-tips-6-10'},
    reproduction: {name:'NHS：怀孕与生殖',url:'https://www.wchc.nhs.uk/services/lets-talk/young-people/relationships-and-sex-education-rse/pregnancy-and-reproduction/'},
    conception: {name:'NHS：月经周期中的生育',url:'https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/'},
    arousal: {name:'NHS 牛津郡性健康服务：欲望与唤起',url:'https://www.sexualhealthoxfordshire.nhs.uk/services/psychosexual-therapy/desire-arousal/'},
    erection: {name:'NHS 性健康服务：勃起与个体差异',url:'https://www.sextherapylondon.nhs.uk/sexual-difficulties/our-self-help-booklets/getting-and-keeping-erections/print'},
    pain: {name:'NHS 性健康服务：疼痛与插入困难',url:'https://www.sextherapylondon.nhs.uk/sexual-difficulties/our-self-help-booklets/difficulties-vaginal-penetration/print'},
    condoms: {name:'世界卫生组织：安全套',url:'https://www.who.int/news-room/questions-and-answers/item/condoms'},
    virginity: {name:'世界卫生组织：消除所谓的处女检查',url:'https://www.who.int/publications/i/item/WHO-RHR-18.15'},
    bleeding: {name:'NHS：阴道异常出血',url:'https://www.nhs.uk/symptoms/vaginal-bleeding-between-periods-or-after-sex/'}
  };
  const reviewStatus = '编辑初稿，尚未经过独立医学、教育、儿童保护或法律专业审核。';
  const withMeta = item => ({...item, updatedAt:'2026-12-05', reviewer:'尚未经过独立专业审核', reviewStatus});

  const articles = [
    {
      id:'age-preschool-body-boundaries', title:'3—6 岁：和孩子认识身体与边界',
      question:'孩子还小，照护者可以怎样开始谈身体和求助？',
      summary:'面向照护者，用准确名称、日常情境和尊重孩子感受的方式建立身体边界。',
      audiences:['care0','child5','educator'], stageIds:['preschool','educator'], topic:'body', readingTime:'约 4 分钟',
      ageNote:'面向 3—6 岁孩子的照护者与教育者；根据理解能力使用短句，推荐可信赖的大人陪伴。',
      sections:[
        {heading:'像认识手和脚一样认识身体',body:'用简短、准确的名称介绍身体，包括阴茎、外阴等部位。隐私部位通常由内衣或泳衣遮盖；身体本身没有不干净或羞耻的部分。不要要求孩子展示身体或分享私人经历。'},
        {heading:'用照护情境解释界限',body:'拥抱或牵手前先询问，别人拒绝时停下来。清洁、换衣和就医检查可能是必要照护，大人应事先解释原因、尊重感受，并在可行时给孩子选择。不能仅凭接触是否感觉舒服判断是否安全。'},
        {heading:'练习寻求安全支持',body:'用虚构故事问：“如果有人让你害怕，或者要求你保守让你不安的秘密，可以找谁？”孩子可以告诉感到安全的成年人；如果第一个人没有帮助，再找另一个。发生伤害不是孩子的错。'}
      ],sources:[ref.whoEducation,ref.unicefSafety,ref.unfpa]
    },
    {
      id:'age-primary-life-origin', title:'生命从哪里来：给小学生的简明回答',
      question:'小宝宝是怎样开始长大的？',
      summary:'用简单、准确的细胞和孕育知识回答问题，也尊重不同的家庭经历。',
      audiences:['child5','child9','educator'], stageIds:['primary','educator'], topic:'body', readingTime:'约 4 分钟',
      ageNote:'面向小学阶段及支持者；可按孩子理解程度阅读，文中不介绍亲密行为步骤。',
      sections:[
        {heading:'身体里有不同的细胞',body:'人体中有许多很小的细胞。卵细胞和精子细胞相遇并结合，可以形成受精卵；这只是怀孕可能发生的开始，不是每次结合都会发展成怀孕。'},
        {heading:'从细胞到宝宝',body:'如果受精卵在子宫内着床并继续发育，会逐渐形成胚胎和胎儿，在孕育过程中得到照顾。孩子出生和成长需要医疗照护，也需要安全、稳定的支持。'},
        {heading:'每个家庭的经历不同',body:'有些家庭会通过医疗帮助怀孕，也有收养、重组或由不同亲人照顾孩子的家庭。孩子不需要公开自己的出生或家庭经历；如果对身体或家庭有疑问，可以和可信赖的成年人慢慢讨论。'}
      ],sources:[ref.reproduction,ref.conception,ref.unfpa]
    },
    {
      id:'age-primary-school-respect', title:'在学校尊重身体差异与隐私',
      question:'同学的身体变化和我不同，可以开玩笑吗？',
      summary:'学会不比较、不传播他人的身体信息，并在嘲笑或偷拍发生时寻找帮助。',
      audiences:['child5','child9','educator'], stageIds:['primary','educator'], topic:'safety', readingTime:'约 4 分钟',
      ageNote:'面向小学阶段与教育者；使用虚构情境，不要求讲述个人经历。',
      sections:[
        {heading:'身体的变化不一样',body:'身高、体型、皮肤和发育速度都有差异；月经或其他身体变化不是取笑的理由。不要给别人的身体起外号，也不依据外观判断一个人的价值。'},
        {heading:'隐私需要被保护',body:'更衣和使用洗手间时尊重他人空间；不要偷看、偷拍或传播他人的身体照片，也不把同学的身体情况发到群里。没有得到允许，不代表可以拍或转发。'},
        {heading:'遇到问题可以求助',body:'如果有人反复嘲笑、偷拍或威胁，可以在安全情况下停止互动，找可信赖的老师、照护者或其他安全成年人。如果第一个人没有提供帮助，可以再找另一个；责任在伤害或传播的人。'}
      ],sources:[ref.unicefParent,ref.whoEducation,ref.unfpa]
    },
    {
      id:'age-adult-arousal-variations', title:'成年人的身体反应：欲望、唤起和差异',
      question:'有身体反应就一定表示愿意吗？',
      summary:'了解常见生理反应与个体差异，理解身体反应、意愿与同意是不同的事。',
      audiences:['adult'], stageIds:['adult'], topic:'sexuality', readingTime:'约 5 分钟',
      ageNote:'仅面向成年人；反复疼痛或担忧请向正规医疗机构咨询。',
      sections:[
        {heading:'反应不是统一模板',body:'性欲和身体唤起并不总是同时发生。唤起时，有些人可能出现勃起、外阴充血或阴道润滑，也有人感觉不同；疲劳、压力、药物和身体状况都可能影响反应。没有固定时长或必须达到的表现。'},
        {heading:'身体反应不等于同意',body:'勃起、润滑或其他生理反应可能自动发生，不能证明当事人愿意。任何亲密接触都需要双方自愿、清楚沟通；一方犹豫、不舒服或希望停止时，应立即停止。'},
        {heading:'不适时寻求照顾',body:'不必把疼痛当成必须忍受的过程。身体持续或反复不适、出血、勃起变化或其他问题影响生活时，可到正规医疗机构咨询；个人原因需要专业评估。'}
      ],sources:[ref.arousal,ref.erection,ref.pain]
    },
    {
      id:'age-adult-intimacy-basics', title:'成年人亲密行为基础：选择、保护与舒适',
      question:'两个人选择亲密接触时，有哪些基础知识？',
      summary:'以尊重双方意愿为前提，客观介绍阴道性交的基本概念、风险与停止信号。',
      audiences:['adult'], stageIds:['adult'], topic:'sexuality', readingTime:'约 6 分钟',
      ageNote:'仅面向成年人，采用医学和教育性语言；不把任何行为作为义务或健康标准。',
      sections:[
        {heading:'先沟通与选择',body:'亲密接触有多种形式，包括交谈、拥抱等，也可以不进行性行为。双方应在清醒、自愿的情况下讨论边界、保护和暂停方式；以前答应过不代表现在也同意，任何一方都可以改变主意。'},
        {heading:'认识一种可能的行为',body:'阴道性交指阴茎进入阴道的行为。精子进入生殖道可能导致怀孕；没有明显射精也不能保证没有怀孕风险。具体感染风险取决于接触方式及健康状况；不能从外表判断是否存在感染。'},
        {heading:'保护、舒适和停止',body:'如选择有怀孕或感染风险的接触，提前讨论避孕和防护。安全套正确且持续使用可以降低风险，但不能消除所有风险；乳胶安全套可搭配水基或硅基润滑剂。疼痛、不适或任何一方想停时，立即停止；反复疼痛、明显出血或其他担忧可就医。'},
        {heading:'风险发生之后',body:'保护措施破损或无保护接触后，如担心怀孕或感染应尽快咨询正规医疗机构。紧急避孕及 HIV 暴露后预防具有时间要求，适用方法由医务人员结合情况评估。'}
      ],sources:[ref.reproduction,ref.condoms,ref.pain,{name:'WHO：紧急避孕',url:'https://www.who.int/news-room/fact-sheets/detail/emergency-contraception'},{name:'WHO：HIV 暴露后预防',url:'https://www.who.int/publications/i/item/9789240095137'}]
    },
    {
      id:'age-adult-myths-evidence', title:'常见误区：第一次、出血与身体反应',
      question:'第一次一定会出血，或身体有反应就表示同意吗？',
      summary:'用可核实的医学依据解释常见误会，避免将身体外观当成人的经历证明。',
      audiences:['teen15','adult'], stageIds:['high','adult'], topic:'rights', readingTime:'约 4 分钟',
      ageNote:'适合高中阶段及成年人；使用健康信息讨论，不安排行为实操。',
      sections:[
        {heading:'误区：外观能证明过去的经历',body:'外阴和处女膜的形态存在差异。世界卫生组织指出，外观不能可靠证明是否有过阴道性交，也不存在能够证明此类既往经历的医学检查。'},
        {heading:'误区：第一次一定疼痛或出血',body:'有人可能出血，有人不会；没有出血不能推断既往经历，也不需要忍受疼痛。发生明显或持续疼痛、反复或令人担忧的出血时，可向正规医疗机构咨询；大量出血或剧烈疼痛应尽快就医。'},
        {heading:'误区：身体反应表示同意',body:'身体反应可能自动出现，不能代替自愿同意。尊重拒绝和随时停止，也不以影视内容、身体大小或他人的经历作为唯一标准。'}
      ],sources:[ref.virginity,ref.bleeding,ref.arousal,ref.pain]
    }
  ];

  const lessons = [
    {
      id:'age-lesson-preschool-boundaries', title:'3—6 岁照护者课：在生活中练习身体边界',
      audiences:['care0','child5','educator'], stageIds:['preschool','educator'], topic:'rights', duration:'约 8 分钟',
      summary:'用虚构情景学习准确命名、询问和找安全的人，不要求孩子展示身体。',
      objectives:['能用简单语言解释隐私与必要照护','知道尊重拒绝并支持孩子持续求助'],
      steps:[
        {title:'从生活说起',body:'在换衣或看病前，用短句说明要做什么和为什么。准确说出身体名称，不将身体描绘为羞耻或肮脏。'},
        {title:'给孩子表达空间',body:'练习询问“可以牵手吗”，允许以挥手代替拥抱；需要清洁或诊疗时说明原因，并尽可能让孩子选择适合的协助方式。'},
        {title:'用虚构故事练求助',body:'说出可以找安全大人或专业人士；如果第一次求助没有得到帮助，再找另一个。不要要求孩子讲述真实的隐私经历。'}
      ],
      scenario:{prompt:'孩子说不想拥抱一位来访者，照护者如何回应？',choices:[{text:'尊重拒绝，提议挥手问好',feedback:'问候有多种方式，不必强迫身体接触。'},{text:'要求孩子必须拥抱以示礼貌',feedback:'应尊重身体边界，让孩子选择不接触的问候方式。'}]},
      reflection:['在必要照护前，可以怎样说明？','孩子不愿意找某位成年人时，还能向谁求助？'],sources:[ref.whoEducation,ref.unicefSafety,ref.unfpa]
    },
    {
      id:'age-lesson-primary-life', title:'小学生课：用细胞和孕育解释生命起源',
      audiences:['child5','child9','educator'], stageIds:['primary','educator'], topic:'body', duration:'约 8 分钟',
      summary:'用简短问题认识受精、子宫孕育和多样的家庭，不讲性行为过程。',
      objectives:['能知道精子与卵细胞结合可能形成受精卵','能尊重不同家庭并保护他人隐私'],
      steps:[
        {title:'认识细胞',body:'人体有许多微小细胞。精子与卵细胞结合可能形成受精卵；若在子宫内着床并继续发育，可能形成胚胎和胎儿。'},
        {title:'理解照护与差异',body:'孩子出生和成长需要照护。家庭可能通过不同方式形成，有些人需要医疗帮助，也有收养等情况。'},
        {title:'用虚构问题讨论',body:'请学习者想一想“怎样尊重同学的家庭隐私”，不要求任何人解释自己的出生或家庭情况。'}
      ],
      scenario:{prompt:'一位同学不想回答别人问的家庭问题，旁人应该怎么做？',choices:[{text:'尊重选择，停止追问',feedback:'每个人都可以保护自己的家庭与身体隐私。'},{text:'继续追问并在群里讨论',feedback:'这可能侵犯隐私；应停止追问和传播。'}]},
      reflection:['细胞结合与在子宫内继续发育是同一件事吗？','为什么不应该要求同学解释家庭经历？'],sources:[ref.reproduction,ref.conception,ref.unfpa]
    },
    {
      id:'age-lesson-primary-respect', title:'小学生课：不嘲笑、不偷拍、会求助',
      audiences:['child5','child9','educator'], stageIds:['primary','educator'], topic:'safety', duration:'约 8 分钟',
      summary:'用虚构校园情境练习尊重身体差异、保护隐私和寻找安全支持。',
      objectives:['知道身体差异不应成为嘲笑理由','识别未经同意的偷拍和传播，并知道如何求助'],
      steps:[
        {title:'认识差异',body:'身体发育的时间与外观各不相同，不因为一个人的体型、皮肤或生理变化给其起外号。'},
        {title:'保护隐私',body:'在更衣和洗手间尊重空间，不偷看、偷拍或传播他人的身体情况。'},
        {title:'找到支持',body:'有人被嘲笑或偷拍时，不参与传播；在安全情况下找可信赖的老师、照护者或其他成年人协助。'}
      ],
      scenario:{prompt:'有人在群里传播同学未经允许拍摄的照片。',choices:[{text:'不转发，并找安全可信的成年人协助',feedback:'停止传播和安全求助有助于保护当事人。'},{text:'转发给更多人确认内容',feedback:'继续传播会扩大伤害；不要下载或再次转发。'}]},
      reflection:['不同的身体发育速度说明了什么？','如果第一位求助对象没有帮助，还可以怎么办？'],sources:[ref.unicefParent,ref.unicefSafety,ref.unfpa]
    }
  ];
  window.CONTENT_DATA.articles.push(...articles.map(withMeta));
  window.TEACHING_LESSONS.push(...lessons.map(withMeta));
})();
