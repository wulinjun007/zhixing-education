/* 原创成人身体知识：依据下列医学机构资料整理，待独立专业审核。 */
(() => {
  'use strict';
  if (!window.CONTENT_DATA || !Array.isArray(window.CONTENT_DATA.articles)) return;
  const sources = {
    female:{name:'美国国家癌症研究所：女性生殖系统',url:'https://training.seer.cancer.gov/anatomy/reproductive/female/'},
    ovary:{name:'美国国家癌症研究所：卵巢',url:'https://training.seer.cancer.gov/anatomy/reproductive/female/ovaries.html'},
    vulva:{name:'英国 NHS：外阴护理',url:'https://www.kentcht.nhs.uk/leaflet/vulva-care/'},
    sperm:{name:'美国国家医学图书馆：精子的路径',url:'https://medlineplus.gov/ency/imagepages/19073.htm'},
    semen:{name:'美国国家医学图书馆：精子排出的路径',url:'https://medlineplus.gov/ency/anatomyvideos/000121.htm'},
    foreskin:{name:'英国 NHS：包皮紧窄',url:'https://www.nhs.uk/conditions/phimosis/'},
    pain:{name:'英国 NHS：睾丸疼痛',url:'https://www.nhs.uk/symptoms/testicle-pain/'},
    discharge:{name:'英国 NHS：阴道分泌物',url:'https://www.nhs.uk/symptoms/vaginal-discharge/'},
    periods:{name:'英国 NHS：月经',url:'https://www.nhs.uk/conditions/periods/'},
    firstPeriod:{name:'英国 NHS：月经初潮与用品',url:'https://www.nhs.uk/conditions/periods/starting-periods/'},
    fertility:{name:'英国 NHS：月经周期中的生育',url:'https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/'},
    breast:{name:'美国国家癌症研究所：乳房的结构',url:'https://training.seer.cancer.gov/breast/anatomy.html'},
    virginity:{name:'世界卫生组织：消除所谓的处女检查',url:'https://www.who.int/publications-detail-redirect/WHO-RHR-18.15'},
    puberty:{name:'英国 NHS：青春期提早或延迟',url:'https://www.nhs.uk/conditions/early-or-delayed-puberty/'},
    differences:{name:'英国 NHS：性发育差异',url:'https://www.nhs.uk/conditions/differences-in-sex-development/'}
  };
  const shared={audiences:['adult'],stageIds:['adult'],topic:'body',readingTime:'约 5 分钟',updatedAt:'2026-12-06',reviewer:'尚未经过独立专业审核',reviewStatus:'编辑初稿，尚未经过独立医学、教育、儿童保护或法律专业审核。',ageNote:'仅在成人阶段显示。身体状况各不相同，个人疑问请咨询正规医疗机构。'};
  const articles=[
    {
      id:'adult-anatomy-internal-female',title:'认识女性常见生殖结构',question:'卵巢、输卵管、子宫、宫颈和阴道分别在哪里？',
      summary:'用示意图和简明介绍认识盆腔中的结构，了解它们各自的作用。',
      illustration:{url:'assets/anatomy/female-reproductive-structure.jpg',alt:'女性内生殖器结构示意图，标注卵巢、输卵管、子宫等部位',author:'Chunjie11',sourceUrl:'https://commons.wikimedia.org/wiki/File:%E5%A5%B3%E6%80%A7%E7%94%9F%E6%AE%96%E5%99%A8%E7%BB%93%E6%9E%84.jpg',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',changes:'未修改'},
      extraIllustrations:[
        {src:'assets/anatomy/female-reproductive-blausen-zh.png',alt:'女性生殖系统位置示意，标注子宫、卵巢、输卵管、宫颈和阴道等结构',caption:'女性生殖系统的另一种视角。图示为简化示意，实际身体结构存在个体差异。',credit:'BruceBlaus 原作，Witcater 简体中文改编；本站未再修改，CC BY-SA 3.0',sourceName:'Wikimedia Commons 图片来源',sourceUrl:'https://commons.wikimedia.org/wiki/File:Blausen_0399_FemaleReproSystem_01_CHS_%E5%A5%B3%E6%80%A7%E7%94%9F%E6%AE%96%E7%B3%BB%E7%BB%9F_%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87.png',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},
        {src:'assets/anatomy/female-sagittal-1.jpg',alt:'女性生殖系统侧面剖面示意图（教育用）',caption:'侧面剖面示意：子宫、宫颈、阴道、卵巢、输卵管与膀胱的相对位置。图为简化教育图，存在个体差异。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/female-sagittal-2.jpg',alt:'女性生殖系统侧面剖面示意图（教育用，另一种标注）',caption:'另一种侧面剖面视角，帮助对照理解内部结构。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/female-frontal-1.jpg',alt:'女性生殖系统正面示意图（教育用）',caption:'正面视角：卵巢、输卵管、子宫、宫颈与阴道的大致关系。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/female-frontal-2.jpg',alt:'女性内生殖器正面示意图（教育用）',caption:'正面简化图，便于快速认识主要结构名称。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/female-3d-sagittal.jpg',alt:'女性生殖系统3D风格侧面示意图',caption:'3D 感侧面模型，帮助建立空间位置概念。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/female-3d-frontal.jpg',alt:'女性生殖系统3D风格正面示意图',caption:'3D 感正面模型，对照卵巢与子宫位置。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/female-sketch.jpg',alt:'女性生殖系统手绘风格示意图',caption:'手绘笔记风格，适合快速理解结构关系。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/female-colorful.jpg',alt:'女性生殖系统彩色平面示意图',caption:'彩色平面风格，结构更易区分。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''}
      ],
      sections:[
        {heading:'从外到内认识',body:'外阴指身体外部的相关结构，包括阴唇、阴蒂和阴道口。阴道是通向宫颈的肌性管道；宫颈是子宫的下部。尿道口和阴道口是不同的开口。图示帮助认识位置，但每个人的身体可能有自然差异。'},
        {heading:'卵巢、输卵管和子宫',body:'卵巢参与产生激素，卵细胞在卵巢中发育；排卵时卵细胞可能被输卵管捕获。输卵管是卵细胞运输的通道，受精通常发生在输卵管。子宫是怀孕后胚胎可能着床并继续发育的地方。'},
        {heading:'认识差异',body:'身体形状、器官状态和生育能力会因人而异，也可能受疾病、手术或发育差异影响。一个人的价值不能由身体外观或生育能力决定；有持续不适时可以咨询医务人员。'}
      ],sources:[sources.female,sources.ovary,sources.vulva,sources.fertility]
    },
    {
      id:'adult-anatomy-internal-male',title:'认识男性常见生殖结构',question:'精子从哪里产生，怎样到达尿道？',
      summary:'结合剖面图认识睾丸、附睾、输精管及相关腺体，并分清精子与精液。',
      illustration:{url:'assets/anatomy/Human_male_reproductive_system_zh.svg',alt:'男性生殖系统中文剖面示意图，标注睾丸、附睾、输精管及尿道等',author:'Wumingbai',sourceUrl:'https://commons.wikimedia.org/wiki/File:Human_male_reproductive_system_zh.svg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'未修改'},
      extraIllustrations:[
        {src:'assets/anatomy/male-sagittal-1.jpg',alt:'男性生殖系统侧面剖面示意图（教育用）',caption:'侧面剖面示意：膀胱、前列腺、精囊、输精管、尿道、阴茎与睾丸的相对位置。图为简化教育图，存在个体差异。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/male-sagittal-2.jpg',alt:'男性生殖系统侧面剖面示意图（教育用，另一种标注）',caption:'另一种侧面视角，帮助对照理解精子输送路径。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/male-frontal-1.jpg',alt:'男性生殖系统正面示意图（教育用）',caption:'正面视角：双侧睾丸、附睾、输精管、前列腺与精囊的大致关系。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/male-3d-sagittal.jpg',alt:'男性生殖系统3D风格侧面示意图',caption:'3D 感侧面模型，帮助理解精子输送路径。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/male-3d-frontal.jpg',alt:'男性生殖系统3D风格正面示意图',caption:'3D 感正面模型，对照双侧结构。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/male-sketch.jpg',alt:'男性生殖系统手绘风格示意图',caption:'手绘笔记风格，适合快速理解结构关系。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/male-colorful.jpg',alt:'男性生殖系统彩色平面示意图',caption:'彩色平面风格，结构更易区分。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/intercourse-schematic.jpg',alt:'性交解剖关系简化示意图',caption:'简化示意：阴道性交时阴茎与阴道、宫颈、子宫的大致位置关系。图为教育用抽象示意，非真实比例。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/intercourse-line.jpg',alt:'性交解剖关系线条示意图',caption:'线条示意版本，帮助理解交合时的解剖关系。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''}
      ],
      sections:[
        {heading:'结构和路径',body:'睾丸产生精子和激素。精子进入附睾后继续成熟并储存，随后可经输精管向前输送；精囊和前列腺等产生的液体参与形成精液，最终经尿道排出。尿道也用于排尿，但两种过程受身体机制调节。'},
        {heading:'精子与精液',body:'精子是生殖细胞；精液是射精时排出的液体，其中可含精子以及多种腺体分泌物。外观、量与生育能力不能凭单次观察判断；有疑问可以咨询正规医疗机构。'},
        {heading:'疼痛和护理',body:'外部皮肤可用温水温和清洁。若包皮后退后不能恢复原位，或突然出现剧烈睾丸疼痛，应立即就医，不要等待自行缓解。'}
      ],sources:[sources.sperm,sources.semen,sources.foreskin,sources.pain]
    },
    {
      id:'adult-anatomy-male-body-overview',title:'认识男性整体身体结构',question:'从整体上看，主要器官和骨骼在身体的什么位置？',
      summary:'用正面、骨骼和肌肉示意图，帮助建立身体整体结构的空间概念。',
      illustration:{url:'assets/anatomy/male-body-front-organs.jpg',alt:'男性整体身体正面结构示意图，标注主要器官',author:'本站教育示意图',sourceUrl:'',license:'教育用AI生成',licenseUrl:'',changes:'未修改'},
      extraIllustrations:[
        {src:'assets/anatomy/male-body-skeleton.jpg',alt:'男性骨骼正面示意图',caption:'骨骼正面示意：颅骨、脊柱、肋骨、骨盆、股骨等主要骨骼位置。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/male-skeleton-back.jpg',alt:'男性骨骼背面示意图',caption:'背面骨骼视角，帮助对照脊柱与骨盆关系。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/male-body-muscles.jpg',alt:'男性肌肉系统正面示意图',caption:'主要浅层肌肉群示意，便于理解体表与内部结构的关系。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/male-torso-organs.jpg',alt:'男性躯干主要器官示意图',caption:'躯干正面器官分布：心脏、肺、肝、胃、肾等。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''}
      ],
      sections:[
        {heading:'整体视角',body:'认识身体可以从骨骼、肌肉和主要器官三个层面入手。骨骼提供支撑，肌肉负责运动，胸腔和腹腔内的器官完成呼吸、循环、消化等功能。图示为简化教育图，实际位置和大小存在个体差异。'},
        {heading:'主要器官位置',body:'心脏和肺位于胸腔；肝、胃、脾、肠主要在腹腔；肾脏在腰部后方；膀胱在盆腔。生殖相关结构位于盆腔和会阴区域。对照示意图有助于理解相对位置，但不能替代医学影像或专业诊断。'},
        {heading:'个体差异',body:'身高、体型、器官位置和大小会因人而异，也可能受疾病、手术或发育差异影响。有持续不适或疑问时，应咨询正规医疗机构。'}
      ],sources:[sources.female,sources.sperm]
    },
    {
      id:'adult-anatomy-female-body-overview',title:'认识女性整体身体结构',question:'从整体上看，主要器官和骨骼在身体的什么位置？',
      summary:'用正面、骨骼和肌肉示意图，帮助建立女性身体整体结构的空间概念。',
      illustration:{url:'assets/anatomy/female-body-front-organs.jpg',alt:'女性整体身体正面结构示意图，标注主要器官',author:'本站教育示意图',sourceUrl:'',license:'教育用AI生成',licenseUrl:'',changes:'未修改'},
      extraIllustrations:[
        {src:'assets/anatomy/female-body-skeleton.jpg',alt:'女性骨骼正面示意图',caption:'骨骼正面示意：颅骨、脊柱、肋骨、骨盆、股骨等主要骨骼位置。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/female-skeleton-back.jpg',alt:'女性骨骼背面示意图',caption:'背面骨骼视角，帮助对照脊柱与骨盆关系。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/female-body-muscles.jpg',alt:'女性肌肉系统正面示意图',caption:'主要浅层肌肉群示意，便于理解体表与内部结构的关系。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/female-torso-organs.jpg',alt:'女性躯干主要器官示意图',caption:'躯干正面器官分布：心脏、肺、肝、胃、肾、子宫等。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''}
      ],
      sections:[
        {heading:'整体视角',body:'认识身体可以从骨骼、肌肉和主要器官三个层面入手。骨骼提供支撑，肌肉负责运动，胸腔和腹腔内的器官完成呼吸、循环、消化等功能。图示为简化教育图，实际位置和大小存在个体差异。'},
        {heading:'主要器官位置',body:'心脏和肺位于胸腔；肝、胃、脾、肠主要在腹腔；肾脏在腰部后方；膀胱和子宫位于盆腔。生殖相关结构位于盆腔和会阴区域。对照示意图有助于理解相对位置，但不能替代医学影像或专业诊断。'},
        {heading:'个体差异',body:'身高、体型、器官位置和大小会因人而异，也可能受疾病、手术或发育差异影响。有持续不适或疑问时，应咨询正规医疗机构。'}
      ],sources:[sources.female,sources.sperm]
    },
    {
      id:'adult-anatomy-organs-meridians',title:'主要器官位置与经脉示意',question:'不同部位有哪些重要器官？经脉大致怎么走？',
      summary:'用带简短说明的器官图和经脉示意，帮助对照身体各部位的结构与传统经络概念。',
      illustration:{url:'assets/anatomy/torso-organs-explained.jpg',alt:'躯干主要器官及功能简注示意图',author:'本站教育示意图',sourceUrl:'',license:'教育用AI生成',licenseUrl:'',changes:'未修改'},
      extraIllustrations:[
        {src:'assets/anatomy/head-neck-organs.jpg',alt:'头颈部主要结构示意图',caption:'头颈侧面：脑、喉、气管、食管的大致位置。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/pelvic-female.jpg',alt:'女性盆腔器官简化示意图',caption:'女性盆腔侧面简化：子宫、膀胱、直肠的相对位置。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/pelvic-male.jpg',alt:'男性盆腔器官简化示意图',caption:'男性盆腔侧面简化：膀胱、前列腺、直肠的相对位置。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/meridians-front.jpg',alt:'经脉正面示意',caption:'经脉正面示意（任脉、肺经、心经、脾经等）。图为教育简化，非精确穴位图。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/meridians-back.jpg',alt:'经脉背面示意',caption:'经脉背面示意（督脉、膀胱经等）。图为教育简化。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/age-proportions.jpg',alt:'儿童与成人身体比例对照',caption:'儿童与成人骨骼比例对照：儿童头身比更大。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''}
      ],
      sections:[
        {heading:'主要器官与功能',body:'心脏负责泵血，肺负责气体交换，肝参与代谢，胃和肠参与消化，肾负责过滤血液形成尿液。这些器官的位置可通过示意图大致对照，但个体差异存在，具体问题需咨询医生。'},
        {heading:'盆腔结构',body:'盆腔内有膀胱、直肠，以及生殖相关器官。女性盆腔可见子宫等结构，男性可见前列腺等结构。示意图帮助理解相对位置。'},
        {heading:'经脉示意',body:'经脉是传统医学中的概念，用于描述气血运行的通路。本站提供的经脉图为简化教育示意，帮助建立基本印象，不能替代专业中医诊断或治疗。'},
        {heading:'年龄差异',body:'儿童与成人的身体比例不同，儿童头部相对身体更大。发育过程中比例会逐渐变化。'}
      ],sources:[sources.female,sources.sperm]
    },
    {
      id:'adult-sexual-responsibility',title:'亲密关系与性行为：责任与谨慎',question:'为什么说爱情需要承担一辈子？为什么不要轻易发生性行为？',
      summary:'性行为涉及身体健康、可能怀孕、情感责任和法律后果。本页用简化示意帮助理解，并强调谨慎与终身责任。',
      illustration:{url:'assets/anatomy/responsibility-infographic.jpg',alt:'爱情需要承担一辈子、不要轻易发生性行为的教育图',author:'本站教育示意图',sourceUrl:'',license:'教育用AI生成',licenseUrl:'',changes:'未修改'},
      extraIllustrations:[
        {src:'assets/anatomy/responsibility-couple.jpg',alt:'亲密接触需要责任的简化示意',caption:'亲密接触不是游戏。发生性行为前应充分沟通、双方自愿、并认真考虑后果。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/intercourse-schematic.jpg',alt:'性交解剖关系简化示意图',caption:'简化解剖示意（仅供成人理解身体结构）。图为抽象教育图，非真实比例，不代表任何具体姿势推荐。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/intercourse-line.jpg',alt:'性交解剖关系线条示意图',caption:'线条示意版本，帮助理解交合时的大致解剖关系。同样仅供成人教育参考。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-side.jpg',alt:'侧卧位手绘简化示意',caption:'侧卧位手绘简化示意。仅供成人理解，不鼓励模仿，重点是自愿与责任。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-standing.jpg',alt:'站着做手绘简化示意',caption:'站着做简化示意。仅供成人教育参考，不鼓励模仿。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-face-to-face.jpg',alt:'面对面站立简化示意',caption:'面对面站立简化示意。强调双方自愿与沟通。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-kneeling.jpg',alt:'跪姿简化示意',caption:'跪姿简化示意。仅供理解，不代表推荐。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-grid.jpg',alt:'多种姿势简化图标示意',caption:'多种简化图标示意。图为教育抽象，不鼓励模仿任何具体姿势。重点始终是自愿、安全与责任。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-grid-yellow.jpg',alt:'黄色图标姿势示意网格',caption:'黄色图标风格多种姿势简化示意。仅供成人参考，不鼓励模仿。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-side-2.jpg',alt:'侧卧位手绘示意二',caption:'侧卧位另一种手绘简化示意。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-standing-2.jpg',alt:'站立位手绘示意二',caption:'站立位另一种手绘简化示意。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-kneeling-2.jpg',alt:'跪姿手绘示意二',caption:'跪姿另一种手绘简化示意。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-sitting-face.jpg',alt:'面对面坐姿示意',caption:'面对面坐姿简化示意。强调沟通与自愿。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-sitting-beside.jpg',alt:'坐姿陪伴示意',caption:'坐姿陪伴简化示意。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-face-lying.jpg',alt:'面对面躺卧示意',caption:'面对面躺卧简化示意。仅供成人参考，强调自愿与责任。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-lap.jpg',alt:'坐姿怀抱示意',caption:'坐姿怀抱简化示意。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-beside-lying.jpg',alt:'陪伴躺卧示意',caption:'陪伴躺卧简化示意。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-embrace.jpg',alt:'拥抱示意',caption:'拥抱简化示意。亲密接触需要双方自愿与责任。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-side-3.jpg',alt:'侧边体位示意',caption:'侧边体位简化示意。仅供成人参考，强调自愿与责任。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-kneeling-sit.jpg',alt:'跪坐示意',caption:'跪坐简化示意。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/position-leg-up.jpg',alt:'抬腿站立示意',caption:'抬腿站立简化示意。',credit:'本站教育示意图（AI 生成）',sourceName:'知性教育示意图',sourceUrl:''},
        {src:'assets/anatomy/ref/image-10.png',alt:'科普姿势示意 image-10.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-11.png',alt:'科普姿势示意 image-11.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-12.png',alt:'科普姿势示意 image-12.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-13.png',alt:'科普姿势示意 image-13.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-14.png',alt:'科普姿势示意 image-14.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-15.png',alt:'科普姿势示意 image-15.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-16.png',alt:'科普姿势示意 image-16.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-17.png',alt:'科普姿势示意 image-17.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-18.png',alt:'科普姿势示意 image-18.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-19.png',alt:'科普姿势示意 image-19.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-2.png',alt:'科普姿势示意 image-2.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-20.png',alt:'科普姿势示意 image-20.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-21.png',alt:'科普姿势示意 image-21.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-22.png',alt:'科普姿势示意 image-22.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-23.png',alt:'科普姿势示意 image-23.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-24.png',alt:'科普姿势示意 image-24.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-25.png',alt:'科普姿势示意 image-25.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-26.png',alt:'科普姿势示意 image-26.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-27.png',alt:'科普姿势示意 image-27.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-28.png',alt:'科普姿势示意 image-28.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-29.png',alt:'科普姿势示意 image-29.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-3.png',alt:'科普姿势示意 image-3.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-30.png',alt:'科普姿势示意 image-30.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-31.png',alt:'科普姿势示意 image-31.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-32.png',alt:'科普姿势示意 image-32.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-33.png',alt:'科普姿势示意 image-33.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-34.png',alt:'科普姿势示意 image-34.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-35.png',alt:'科普姿势示意 image-35.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-36.png',alt:'科普姿势示意 image-36.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-37.png',alt:'科普姿势示意 image-37.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-38.png',alt:'科普姿势示意 image-38.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-39.png',alt:'科普姿势示意 image-39.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-4.png',alt:'科普姿势示意 image-4.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-40.png',alt:'科普姿势示意 image-40.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-41.png',alt:'科普姿势示意 image-41.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-42.png',alt:'科普姿势示意 image-42.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-43.png',alt:'科普姿势示意 image-43.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-44.png',alt:'科普姿势示意 image-44.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-45.png',alt:'科普姿势示意 image-45.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-46.png',alt:'科普姿势示意 image-46.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-47.png',alt:'科普姿势示意 image-47.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-48.png',alt:'科普姿势示意 image-48.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-49.png',alt:'科普姿势示意 image-49.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-5.png',alt:'科普姿势示意 image-5.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-50.png',alt:'科普姿势示意 image-50.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-51.png',alt:'科普姿势示意 image-51.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-52.png',alt:'科普姿势示意 image-52.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-53.png',alt:'科普姿势示意 image-53.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-6.png',alt:'科普姿势示意 image-6.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-7.png',alt:'科普姿势示意 image-7.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-8.png',alt:'科普姿势示意 image-8.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-9.png',alt:'科普姿势示意 image-9.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-54.png',alt:'科普姿势示意 image-54.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-55.png',alt:'科普姿势示意 image-55.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-56.png',alt:'科普姿势示意 image-56.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-57.png',alt:'科普姿势示意 image-57.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-58.png',alt:'科普姿势示意 image-58.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-59.png',alt:'科普姿势示意 image-59.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-60.png',alt:'科普姿势示意 image-60.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-61.png',alt:'科普姿势示意 image-61.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-62.png',alt:'科普姿势示意 image-62.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-63.png',alt:'科普姿势示意 image-63.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-64.png',alt:'科普姿势示意 image-64.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-65.png',alt:'科普姿势示意 image-65.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-66.png',alt:'科普姿势示意 image-66.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-67.png',alt:'科普姿势示意 image-67.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-68.png',alt:'科普姿势示意 image-68.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-69.png',alt:'科普姿势示意 image-69.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-70.png',alt:'科普姿势示意 image-70.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-71.png',alt:'科普姿势示意 image-71.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-72.png',alt:'科普姿势示意 image-72.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''},
        {src:'assets/anatomy/ref/image-73.png',alt:'科普姿势示意 image-73.png',caption:'用户提供的科普示意。仅供成人参考，强调自愿、安全与责任，不鼓励模仿。',credit:'用户提供参考图',sourceName:'科普参考',sourceUrl:''}
      ],
      sections:[
        {heading:'爱情需要承担一辈子',body:'性行为不是一时冲动。它可能带来怀孕、性传播感染、情感依赖或伤害。选择与谁发生性行为，意味着愿意为对方的健康、情感和可能的共同未来负责。真正的爱包括尊重、沟通和长期责任，而不是只追求当下感觉。'},
        {heading:'不要轻易做这件事',body:'在决定发生性行为之前，双方都应确认：彼此自愿、年龄合法、充分了解避孕与防护方法、愿意承担可能的后果。如果任何一方感到压力、不确定或不安全，就应该停止。没有准备好承担后果时，最好不要发生。'},
        {heading:'健康与法律',body:'使用可靠的避孕方法可以降低怀孕风险，但没有100%有效的方法。性传播感染也可能在无症状时传播。未成年人发生性行为在法律上有严格限制，可能构成犯罪。有疑问应咨询正规医疗机构或法律专业人士。'},
        {heading:'关于姿势图的说明',body:'本页提供的示意图仅为简化教育用途，帮助成人理解身体结构关系，不鼓励模仿任何特定姿势，也不代表任何“正确”或“更好”的方式。不同人的身体和舒适度不同。重点永远是双方自愿、安全、尊重和责任。'}
      ],sources:[sources.female,sources.sperm]
    },
    {
      id:'adult-vaginal-discharge',title:'阴道分泌物：正常变化与何时就医',question:'发现分泌物，是不是一定有感染？',summary:'了解分泌物的常见变化与需要咨询医生的信号。',
      illustration:{url:'assets/anatomy/female-frontal-2.jpg',alt:'adult-vaginal-discharge 教育示意图',author:'本站教育示意图',sourceUrl:'',license:'教育用',licenseUrl:'',changes:'未修改'},
      sections:[
        {heading:'变化可能是正常的',body:'阴道分泌物有助于维持湿润和清洁。没有明显异味的透明或白色分泌物较常见；量和质地可能随月经周期变化。不能仅凭一项表现自行判断是否感染。'},
        {heading:'什么时候咨询医生',body:'如果气味、颜色或质地出现令你担心的变化，或伴随瘙痒、疼痛、排尿痛、盆腔痛或异常出血，可以到正规医疗机构咨询。医生会结合症状和必要检查判断原因。'},
        {heading:'日常清洁',body:'温和清洗外阴即可，避免使用有香味的清洁产品和冲洗阴道内部；如果皮肤敏感或有症状，可向医护咨询适合自己的护理方式。'}
      ],sources:[sources.discharge,sources.vulva]
    },
    {
      id:'adult-period-cycle-products',title:'月经周期与用品：从变化到准备',question:'月经周期和用品应该怎样理解？',summary:'了解周期差异、用品选择与需要帮助的情况。',
      illustration:{url:'assets/anatomy/menstrual-cycle-zh.png',alt:'adult-period-cycle-products 教育示意图',author:'本站教育示意图',sourceUrl:'',license:'教育用',licenseUrl:'',changes:'未修改'},
      sections:[
        {heading:'周期不是固定日历',body:'月经周期从一次月经开始到下一次月经开始计算。周期长短和出血情况因人而异；排卵时间也有变化，不能仅靠日历判断一定不会怀孕。'},
        {heading:'选择适合自己的用品',body:'卫生巾、棉条、月经杯及经期内裤各有使用方法。根据个人舒适度、说明书和使用环境选择，按说明及时更换或清洁；不需要为了证明什么而选择某种产品。'},
        {heading:'需要帮助时',body:'如果疼痛或出血影响日常生活，或出血方式发生令你担忧的变化，可以咨询正规医疗机构；明显大量出血、晕厥或剧烈疼痛时应尽快就医。'}
      ],sources:[sources.periods,sources.firstPeriod,sources.fertility]
    },
    {
      id:'adult-foreskin-care',title:'包皮：了解差异和日常护理',question:'包皮可以后退的程度不同，是不是都需要手术？',summary:'了解包皮的自然差异、避免强行牵拉，以及出现异常时的就医信号。',
      illustration:{url:'assets/anatomy/male-sketch.jpg',alt:'adult-foreskin-care 教育示意图',author:'本站教育示意图',sourceUrl:'',license:'教育用',licenseUrl:'',changes:'未修改'},
      sections:[
        {heading:'发育有时间差异',body:'包皮覆盖阴茎头部。婴幼儿和儿童的包皮常不能完全后退，随着成长可能逐渐松开；不要强行牵拉仍然附着的包皮，以免造成疼痛和损伤。单凭不能后退不等于一定需要手术。'},
        {heading:'成年人的护理',body:'用温水温和清洗；可以无痛后退的包皮，清洗后应轻轻复位。避免香味强的肥皂或除臭产品刺激皮肤。如果出现疼痛、肿胀、排尿困难、分泌物或反复感染，向医生咨询。'},
        {heading:'需要紧急处理的情况',body:'如果后退后的包皮卡住、无法恢复覆盖位置，应立即去急诊评估。不要强行处理或等待肿胀加重。'}
      ],sources:[sources.foreskin]
    },
    {
      id:'adult-breast-development-diversity',title:'乳房、发育差异与常见误解',question:'乳房大小、身体外观能说明什么？',summary:'了解乳房基础结构、发育差异和外观不能证明性经历的原因。',
      illustration:{url:'assets/anatomy/breast-anatomy.jpg',alt:'adult-breast-development-diversity 教育示意图',author:'本站教育示意图',sourceUrl:'',license:'教育用',licenseUrl:'',changes:'未修改'},
      sections:[
        {heading:'乳房的基本结构',body:'乳房含有脂肪、结缔组织和腺体等结构；腺体中的小叶可产生乳汁，乳管将乳汁引向乳头。不同人的大小、形状和左右对称程度存在差异。'},
        {heading:'身体发育的差异',body:'青春期变化开始的时间和过程各不相同。少数人可能有性发育差异，涉及染色体、激素或生殖器官等；具体情况需要专业评估，不能仅凭外观判断。'},
        {heading:'外观不能证明性经历',body:'所谓“处女检查”没有科学依据。世界卫生组织指出，处女膜外观不能可靠地判断一个人是否有过阴道性交；身体外观也不应成为评价他人或施压的理由。'}
      ],sources:[sources.breast,sources.puberty,sources.differences,sources.virginity]
    }
  ];
  const existing=new Set(window.CONTENT_DATA.articles.map(item=>item.id));
  window.CONTENT_DATA.articles.push(...articles.filter(item=>!existing.has(item.id)).map(item=>({...shared,...item})));
})();
