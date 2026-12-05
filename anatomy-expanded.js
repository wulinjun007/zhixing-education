/* 面向成人的原创解剖与生理补充；依据所列医学机构资料整理，尚待独立专业审核。 */
(() => {
  'use strict';
  if (!Array.isArray(window.CONTENT_DATA?.articles)) return;
  const common = {
    audiences:['adult'], stageIds:['adult'], topic:'body', readingTime:'约 5 分钟',
    updatedAt:'2026-12-06', reviewer:'尚未经过独立专业审核',
    reviewStatus:'编辑初稿，尚未经过独立医学、教育、儿童保护或法律专业审核。',
    ageNote:'仅在成人阶段显示。身体存在自然差异；有个人健康疑问请咨询正规医疗机构。'
  };
  const articles = [
    {
      id:'adult-anatomy-vulva-clitoris', title:'认识外阴与阴蒂：看得见的部分和内部结构',
      question:'外阴和阴道一样吗？阴蒂是不是只有外面看到的一小部分？',
      summary:'认识外阴的主要结构，以及阴蒂可见部分与内部勃起组织之间的关系。',
      illustration:{url:'assets/anatomy/clitoris-anatomy.svg',alt:'外阴与阴蒂内部结构示意：①阴蒂头，②阴蒂海绵体，③阴蒂脚，④尿道口，⑤阴道口，⑥前庭球；图中文字可能随浏览器语言变化',author:'Amphis（原图）、Marnanel（矢量化）、Xeror（多语言优化）',sourceUrl:'https://commons.wikimedia.org/wiki/File:Clitoris_Anatomy.svg',license:'公共领域（作者声明）',licenseUrl:'https://commons.wikimedia.org/wiki/File:Clitoris_Anatomy.svg#Licensing',changes:'未修改'},
      sections:[
        {heading:'先分清外阴与阴道',body:'外阴是外部生殖结构的统称，包括阴唇、阴蒂和阴道口等；阴道则是身体内部通向宫颈的肌性管道。尿道口和阴道口是不同的开口，分别与排尿和阴道相通。身体的形状、颜色和左右是否对称都可能有自然差异。'},
        {heading:'阴蒂不只有表面的一点',body:'阴蒂是有神经和勃起组织的器官。阴蒂头位于外阴前部，可能被阴蒂包皮部分覆盖；它是可能从外部看到的一部分。阴蒂的体部和两侧的阴蒂脚延伸在身体内部，邻近的前庭球也含有勃起组织。图中为帮助理解位置的示意，并不能代表每个人的实际形状或比例。'},
        {heading:'怎样阅读图中的标注',body:'图中数字对应：① 阴蒂头；② 阴蒂海绵体；③ 阴蒂脚；④ 尿道口；⑤ 阴道口；⑥ 前庭球。原图也含多语言文字标注，显示方式可能随浏览器语言变化。示意图用于帮助认识位置，实际身体有差异。'},
        {heading:'日常护理与何时求助',body:'外阴一般可用温水温和清洗，避免过度清洗或将香味产品用于敏感部位，也不需要冲洗阴道内部。如果出现持续瘙痒、明显疼痛、肿胀、皮肤变化或异常分泌物，可以向正规医疗机构咨询。'}
      ],
      sources:[{name:'美国国家癌症研究所：外生殖器',url:'https://training.seer.cancer.gov/anatomy/reproductive/female/genitalia.html'},{name:'克利夫兰医学中心：阴蒂结构与功能',url:'https://my.clevelandclinic.org/health/body/22823-clitoris'},{name:'英国 NHS：外阴护理',url:'https://www.kentcht.nhs.uk/leaflet/vulva-care/'}]
    },
    {
      id:'adult-anatomy-hymen', title:'阴道口周围的组织：认识处女膜与常见误解',
      question:'处女膜是什么？能不能通过外观判断性经历？',
      summary:'认识阴道口附近组织的自然差异，澄清出血和所谓“处女检查”的误区。',
      sections:[
        {heading:'它在哪里，有什么不同',body:'处女膜是阴道口周围的薄组织，也有“阴道前膜”等称呼。它通常有开口，外形、厚度和弹性因人而异；它不是必须被“打开”的完整封膜。少见的组织形态可能影响经血排出或造成不适，需要由专业人员评估。'},
        {heading:'外观不能证明经历',body:'外观受到发育和个人差异等多种因素影响。世界卫生组织指出，没有任何检查能证明一个人是否有过阴道性交，所谓“处女检查”没有科学依据。不要让任何人用这种检查评价、羞辱或胁迫你。'},
        {heading:'第一次一定会流血吗',body:'不一定。有的人会出血，有的人不会；是否出血不能证明任何人的性经历或品格。出现疼痛或不适时可以停下来；如果出血持续、反复或令人担心，可以到正规医疗机构咨询。'},
        {heading:'就医时的身体自主权',body:'如果确有医疗检查需要，医务人员应解释目的、过程和可选择的方式。你可以提问、表达不适、要求暂停，并讨论是否需要支持人员陪同；医疗检查不同于声称能证明性经历的检查。'}
      ],
      sources:[{name:'世界卫生组织：消除所谓“处女检查”',url:'https://www.who.int/publications-detail-redirect/WHO-RHR-18.15'},{name:'英国 NHS：性行为初次出血常见问题',url:'https://collingwoodsurgery.nhs.uk/new-york/common-questions/sexual-healthdoes-a-woman-always-bleed-when-she-has-sex-for-the-first-time'},{name:'英国 NHS 儿童保护指南：处女检查',url:'https://www.safeguarding-guide.nhs.uk/types-of-abuse-exploitation-and-neglect/s3-07/'}]
    },
    {
      id:'adult-anatomy-eggs-ovulation', title:'卵细胞、排卵与月经周期',
      question:'卵细胞从哪里来？排卵、受精和月经有什么关系？',
      summary:'把卵巢、排卵、子宫内膜和月经串起来，理解周期存在差异。',
      extraIllustrations:[{src:'assets/anatomy/menstrual-cycle-zh.png',alt:'以28天为例展示卵泡、激素和子宫内膜在月经周期中的变化',caption:'月经周期示意：28 天只是一个例子，周期长短和排卵时间因人而异，不能据此判断安全日期。',credit:'Chris 73 原作，KaurJmeb 中文改编，Dingar 简体中文改编；本站未再修改，CC BY-SA 3.0',sourceName:'Wikimedia Commons 图片来源',sourceUrl:'https://commons.wikimedia.org/wiki/File:MenstrualCycle_zh_hans.png',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}],
      sections:[
        {heading:'卵细胞与卵巢',body:'卵巢中有包含未成熟卵细胞的卵泡。激素变化会影响卵泡发育；排卵是卵巢释放卵细胞的过程。每个人的卵巢状态和排卵情况不同，也有周期不排卵的情况。'},
        {heading:'排卵后会发生什么',body:'排出后的卵细胞可能被输卵管捕获。若精子与卵细胞结合，受精通常发生在输卵管；形成的早期胚胎可继续移动，之后可能在子宫内膜着床。并不是每次排卵或受精都会形成妊娠。'},
        {heading:'月经与周期',body:'月经周期通常从出血第一天算到下一次出血开始前一天。周期中子宫内膜在激素影响下发生变化；如果没有发生妊娠，激素水平下降，部分内膜与血液经阴道排出。周期长短和变化因人而异。'},
        {heading:'不能把日历当作保证',body:'排卵时间可能变化，即使周期看起来规律，也不能仅凭某一天推断一定不会怀孕。若需要避孕，可向医生或药师了解合适方法；明显异常出血、严重疼痛或怀孕可能伴疼痛时，应及时就医。'}
      ],
      sources:[{name:'美国国家癌症研究所：卵巢',url:'https://training.seer.cancer.gov/anatomy/reproductive/female/ovaries.html'},{name:'英国 NHS：月经周期与生育',url:'https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/'},{name:'英国利兹教学医院：生育服务及受精过程',url:'https://www.leedsth.nhs.uk/services/fertility/services-and-treatments/'},{name:'英国 NHS：异位妊娠的症状',url:'https://www.nhs.uk/conditions/ectopic-pregnancy/symptoms/'}]
    },
    {
      id:'adult-anatomy-semen-dreams', title:'精子、精液与遗精：三个容易混淆的概念',
      question:'精子与精液是一回事吗？睡眠中射精需要担心吗？',
      summary:'认识生殖细胞、射精和睡眠中射精的区别，并了解何时咨询医务人员。',
      sections:[
        {heading:'精子和精液不是同一个概念',body:'精子是生殖细胞，通常在睾丸形成、在附睾继续成熟。精液是射精时排出的液体，主要由相关腺体分泌物组成，通常含有精子。精液的外观或单次排出量不能可靠判断生育能力。'},
        {heading:'射精时经过哪些结构',body:'射精时，精子可从附睾经输精管向前移动；精囊、前列腺等的分泌物参与形成精液，再经尿道排出。身体的状态、既往手术和疾病等可能影响这个过程。'},
        {heading:'什么是遗精',body:'遗精是睡眠中不自主地射精，可能伴随梦境，也可能记不得梦。它可以是正常的身体现象；发生频率存在个人差异，发生或没有发生都不必用来评价身体是否健康。'},
        {heading:'什么时候寻求帮助',body:'如果射精或排尿时疼痛，精液反复带血，或有其他让你担心的变化，可以咨询医生。突然出现明显睾丸疼痛应立即就医，尤其伴随恶心、腹痛或疼痛持续时。'}
      ],
      sources:[{name:'美国国家医学图书馆：精子排出的路径',url:'https://medlineplus.gov/ency/anatomyvideos/000121.htm'},{name:'美国国家医学图书馆：精液检查',url:'https://medlineplus.gov/lab-tests/semen-analysis/'},{name:'英国 NHS：阴茎、射精与遗精',url:'https://www.sexualhealthsthelens.nhs.uk/adult-the-penis'},{name:'英国 NHS：睾丸疼痛',url:'https://www.nhs.uk/symptoms/testicle-pain/'}]
    },
    {
      id:'adult-anatomy-development', title:'身体从共同的早期组织发育：理解差异',
      question:'不同人的生殖结构为什么既有相似之处，也有差异？',
      summary:'用简明语言了解胚胎早期组织、发育差异与尊重个人身体。',
      extraIllustrations:[{src:'assets/anatomy/genital-development.png',alt:'人类外生殖结构从共同早期组织发展形成不同结构的医学示意图',caption:'外生殖结构的胚胎发育示意。图示为简化模型，身体发育和结构存在多样性。图中数字请参阅图片来源说明。',credit:'Sciencia58；本站未修改原图，CC0 1.0',sourceName:'Wikimedia Commons 图片来源',sourceUrl:'https://commons.wikimedia.org/wiki/File:Human_genitalia_-_development_1.png',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}],
      sections:[
        {heading:'从早期组织开始',body:'胚胎发育早期，生殖系统相关结构有共同的组织基础。随后多种遗传和激素因素参与发育，形成不同的内部和外部结构。医学上的“共同来源”描述发育过程，并不意味着每个人的器官外观或功能完全相同。'},
        {heading:'身体不是只有一种模板',body:'人的染色体、激素、外生殖器和内部器官可能存在多种组合与发育差异。身体外观不能单独说明一个人的染色体、激素水平、性别认同或生育能力。'},
        {heading:'遇到疑问如何沟通',body:'如果你对自己的发育、身体变化或生育有疑问，可以向合格医务人员咨询。检查和治疗需要结合个人情况，先了解目的与选择，尊重本人的意愿、隐私及知情决定。'}
      ],
      sources:[{name:'美国国家医学图书馆：生殖器官的胚胎发育与差异',url:'https://medlineplus.gov/ency/article/003269.htm'},{name:'英国 NHS：性发育差异',url:'https://www.nhs.uk/conditions/differences-in-sex-development/'}]
    }
  ];
  const existing=new Set(window.CONTENT_DATA.articles.map(item=>item.id));
  window.CONTENT_DATA.articles.push(...articles.filter(item=>!existing.has(item.id)).map(item=>({...common,...item})));
})();
