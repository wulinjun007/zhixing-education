/* Illustrated guides for the body, puberty and menstrual-cycle topics.
   Text is a plain-language summary of the linked references; each image keeps its own credit. */
(() => {
  'use strict';
  const commons = 'https://commons.wikimedia.org/wiki/File:';
  const knowsex = 'https://knowsex.net/main/';
  const cc = 'https://creativecommons.org/licenses/';
  const guides = {
    body: {
      intro: '生殖系统是与生殖相关的器官的统称。大部分生殖器官位于体内，外生殖器位于体外；它们负责产生生殖细胞与性激素，女性还负责孕育胎儿。下列图解标注常见的结构，实际外观存在很大的个体差异。',
      figures: [
        {
          src: 'assets/anatomy/vulva-anatomy-labeled.jpg',
          alt: '外阴各部位的中文标注图：阴蒂包皮、阴蒂、大阴唇、小阴唇、尿道口、阴道口、会阴与肛门',
          caption: '外阴的外部结构。大阴唇与小阴唇位于两侧，保护阴蒂、尿道口和阴道口；尿道口与阴道口是两个分开的开口，肛门位于会阴之后。',
          credit: 'Jmarchn 原图、GnolizX 中文标注，中文标注版经 KnowSex 引用',
          sourceUrl: commons + 'Vaginal_opening_description-zh.svg',
          license: 'CC BY-SA 3.0',
          licenseUrl: cc + 'by-sa/3.0/'
        },
        {
          src: 'assets/anatomy/female-reproductive-blausen-zh.png',
          alt: '女性生殖系统示意图：标注卵巢、输卵管、子宫、子宫颈与阴道',
          caption: '女性生殖系统。卵巢产生卵子并分泌雌激素与孕激素；输卵管接纳卵子；子宫是胚胎着床和发育的场所；子宫颈连接子宫与阴道，阴道也是产道。',
          credit: 'BruceBlaus 原作，Witcater 简体中文改编',
          sourceUrl: commons + 'Blausen_0399_FemaleReproSystem_01_CHS_%E5%A5%B3%E6%80%A7%E7%94%9F%E6%AE%96%E7%B3%BB%E7%BB%9F_%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87.png',
          license: 'CC BY-SA 3.0',
          licenseUrl: cc + 'by-sa/3.0/'
        },
        {
          src: 'assets/anatomy/Human_male_reproductive_system_zh.svg',
          alt: '男性生殖系统中文示意图：标注睾丸、附睾、输精管、精囊、前列腺与尿道',
          caption: '男性生殖系统。睾丸产生精子与雄激素；附睾储存精子并让其成熟；输精管、精囊、前列腺与尿道共同完成精液的输送和排出。',
          credit: 'Wumingbai',
          sourceUrl: commons + 'Human_male_reproductive_system_zh.svg',
          license: 'CC BY-SA 4.0',
          licenseUrl: cc + 'by-sa/4.0/'
        },
        {
          src: 'assets/anatomy/vulva-variation.jpg',
          alt: '六种不同外形的女阴照片拼图，阴唇大小、形状、颜色与阴毛多少各不相同',
          caption: '外阴外观的个体差异。阴唇的大小、长短、颜色、是否突出于大阴唇之外，以及阴毛的多少和分布，都属于正常范围，并不存在“标准”外观。',
          credit: 'Coupleabc 改自多张 Wikimedia Commons 图片',
          sourceUrl: commons + 'Genital_Diversity_Expanded.jpg',
          license: 'CC BY-SA 4.0',
          licenseUrl: cc + 'by-sa/4.0/'
        },
        {
          src: 'assets/anatomy/breast-anatomy.jpg',
          alt: '乳房外部的标注图：乳房、乳晕与乳头',
          caption: '乳房、乳晕与乳头。乳房在生物学上不属于生殖系统，但与哺乳和性发育密切相关；乳房的大小和形状不影响哺乳能力，两侧轻微不对称也很常见。',
          credit: 'Wikimedia Commons（GFDL，需署名）',
          sourceUrl: commons + 'Weibliche_brust_en.jpg',
          license: 'GFDL',
          licenseUrl: 'https://www.gnu.org/copyleft/fdl.html'
        },
        {
          src: 'assets/anatomy/hymen-shapes.jpg',
          alt: '四种处女膜形态的医学图示：环形、新月形、中隔分离形与不规则形',
          caption: '处女膜的可能形态。处女膜是阴道口周围的一圈黏膜皱襞，中间有孔，形状因人而异。运动、使用卫生棉条、自慰或性行为都可能使它变化，也可能完全没有变化，因此不能用来判断是否有过性行为。',
          credit: '摘自 Evaluation of the Sexually Abused Child（第 2 版），Oxford University Press，2000；经 KnowSex 以教学目的引用',
          sourceUrl: knowsex + 'human-reproductive-system/',
          license: '合理使用（教学引用）',
          licenseUrl: 'https://knowsex.net/general/copyright/'
        },
        {
          src: 'assets/anatomy/ovulation-ovary.png',
          alt: '卵巢排卵示意图：标注输卵管、黄体、卵巢、发育中的卵子、刚排出的卵子、子宫、子宫颈与阴道',
          caption: '排卵与卵巢。卵泡发育成熟后排出卵子，由输卵管伞端接纳；排卵后卵泡变成黄体，分泌黄体素（孕激素）。',
          credit: '改自 zealthy.in，经 KnowSex 引用',
          sourceUrl: knowsex + 'human-reproductive-system/',
          license: '来源待核',
          licenseUrl: 'https://knowsex.net/general/copyright/'
        },
        {
          src: 'assets/anatomy/menstrual-cycle-zh.png',
          alt: '以 28 天为例的月经周期示意图：卵泡发育、激素水平与子宫内膜的变化',
          caption: '月经周期示意。28 天只是一个平均值，周期长短与排卵时间因人而异，不能据此推算“安全期”或判断是否怀孕。',
          credit: 'Chris 73 原作，KaurJmeb 中文改编，Dingar 简体中文改编',
          sourceUrl: commons + 'MenstrualCycle_zh_hans.png',
          license: 'CC BY-SA 3.0',
          licenseUrl: cc + 'by-sa/3.0/'
        }
      ],
      note: '图片用于说明解剖位置与常见结构，不用于自我诊断。如有疼痛、肿块、异常出血或分泌物改变，请就医。'
    },

    puberty: {
      intro: '青春期是生殖与生理功能逐渐成熟、从儿童过渡到成人的阶段。开始的时间与速度因人而异：女孩大约 8–13 岁开始，男孩大约 9–14 岁；女孩通常比男孩更早开始，也更早结束。',
      timeline: [
        ['女孩', '8–13 岁', '乳房开始发育，常是最早的迹象'],
        ['女孩', '11–14 岁', '身高增长高峰，平均每年可超过 8 厘米'],
        ['女孩', '12–15 岁', '月经初潮；从乳房发育到初潮平均约 2.3 年'],
        ['男孩', '9–14 岁', '睾丸与阴囊增大，常是最早的迹象'],
        ['男孩', '12–16 岁', '声音变低、胡须生长、出现遗精'],
        ['男孩', '13–15 岁', '身高增长高峰，平均每年可超过 9.5 厘米']
      ],
      sections: [
        ['女孩常见的变化顺序', '乳房发育 → 阴毛、腋毛 → 身高快速增长 → 月经初潮。外阴与阴道也会变化：阴道变长，大小阴唇变厚、褶皱增多、颜色变深；阴毛从阴唇向阴阜和大腿根部扩展，最终大致呈倒三角。'],
        ['男孩常见的变化顺序', '睾丸增大 → 阴茎变长变粗、阴毛 → 身高快速增长 → 声音变低、喉结明显、胡须 → 遗精。包皮开口随发育变大，多数人成年后可以完全露出龟头。勃起会变得更频繁，包括睡眠中或没有性刺激的时候，都属正常。'],
        ['身高、体型与声音', '女孩骨盆变宽，体脂更多分布在臀部与下肢，面部线条趋于柔和；男孩肌肉与力量增长更明显，肩部变宽。变声期可能出现嘶哑或“破音”，大约 15 岁接近成年声音。'],
        ['月经与射精的开始', '初潮说明开始有生育可能，但最初一两年常常没有排卵、周期不规律，通常需要几年才逐渐稳定。男孩首次射精可能发生在睡眠中（遗精），也可能在自慰时；初期精子的数量与质量仍在成熟。'],
        ['心理与情绪', '身体发育往往快于心理成熟，出现“想独立又需要支持”、情绪起伏、格外在意身体和他人评价，都很常见。这些不是“有问题”，而是这个阶段的常态；和可信赖的成年人聊聊会有帮助。'],
        ['性别认同与个体差异', '多数人的性别认同与出生时被指定的性别一致；也有人不一致（跨性别），或身体的性征不符合典型男女二元（双性）。这些孩子在青春期可能更需要理解与专业支持。发育明显过早（性早熟）或过晚时，建议咨询儿科或内分泌科医生。']
      ],
      figures: [
        {
          src: 'assets/anatomy/genital-development.png',
          alt: '人类外生殖结构从共同早期组织分化形成不同结构的医学示意图',
          caption: '外生殖器的分化。胚胎早期男女外生殖器外观相同，在性激素作用下分化：阴蒂与阴茎、小阴唇与阴囊、大阴唇与阴囊中缝来自相同的胚胎结构，青春期后进一步发育成熟。',
          credit: 'Sciencia58；本站未修改原图',
          sourceUrl: commons + 'Human_genitalia_-_development_1.png',
          license: 'CC0 1.0',
          licenseUrl: cc + 'publicdomain/zero/1.0/'
        }
      ],
      note: '以上是一般规律，不是发育时间表。早一点或晚一点多数仍在正常范围；如对发育时间、身高或身体变化担心，可咨询医生。'
    },

    period: {
      intro: '月经是子宫内膜周期性脱落、经阴道出血的现象。出血的第 1 天是一个周期的开始，到下一次出血的第 1 天为一个完整周期。',
      sections: [
        ['周期长度', '一般 21–35 天（常写作 28±7 天），只有约 10%–15% 的人正好 28 天。偶尔提前或推迟一周左右通常不必担心；如果经常短于 24 天或长于 38 天，建议就诊。'],
        ['经期与经量', '经期一般 2–8 天；一次月经的总失血量约 20–60 毫升，超过 80 毫升属于月经过多。经血多为暗红色，久坐后排出黑色血块很常见，与“排毒”无关，也不直接说明有妇科疾病。'],
        ['周期里发生了什么', '卵泡期：卵泡发育、雌激素升高，子宫内膜增厚。排卵：约在周期中点附近，具体时间因人而异。黄体期：黄体分泌孕激素，内膜继续为着床做准备。若未怀孕，黄体退化、激素下降，内膜脱落出血，即月经。'],
        ['经前综合征', '经前一两周可能出现烦躁、易怒、情绪低落、乳房胀痛、爆痘、头痛、腹胀或食欲变化，来经后缓解。规律作息、适度运动、减少咖啡因和压力有帮助；症状严重影响生活时应就诊。'],
        ['痛经', '经期下腹疼痛，多在来经 24 小时内最明显，随后两三天减轻。原发性痛经与前列腺素引起的子宫收缩有关；休息、热敷、规律运动有帮助，非甾体抗炎药（如布洛芬）是常用的一线选择，可按说明书在预计来经前 1–2 天开始服用。疼痛逐年加重、药物无效或伴异常出血时，应排查子宫内膜异位症等继发性原因。'],
        ['绝经', '连续 12 个月没有月经即进入绝经，平均约 51 岁，40–55 岁之间都属正常；40 岁前绝经属于早发性卵巢功能不全，需要就医。绝经前后周期不规律很常见。'],
        ['什么时候该就医', '15–16 岁仍未来月经，或乳房发育 3 年后仍无月经；周期长期短于 24 天或长于 38 天；经期超过 8 天或经量突然明显增多；非经期出血；疼痛剧烈或逐年加重。']
      ],
      figures: [
        {
          src: 'assets/anatomy/menstrual-cycle-zh.png',
          alt: '以 28 天为例的月经周期示意图：卵泡发育、体温、激素水平与子宫内膜的变化',
          caption: '以 28 天为例的周期：卵泡期与黄体期、雌激素与孕激素的变化、子宫内膜增厚与脱落。实际周期长短和排卵时间因人而异。',
          credit: 'Chris 73 原作，KaurJmeb 中文改编，Dingar 简体中文改编',
          sourceUrl: commons + 'MenstrualCycle_zh_hans.png',
          license: 'CC BY-SA 3.0',
          licenseUrl: cc + 'by-sa/3.0/'
        },
        {
          src: 'assets/anatomy/ovulation-ovary.png',
          alt: '卵巢排卵示意图：标注输卵管、黄体、卵巢、发育中的卵子、刚排出的卵子、子宫与阴道',
          caption: '排卵前后卵巢里的变化。成熟卵泡排出卵子后形成黄体；黄体分泌的孕激素让子宫内膜继续为着床做准备。',
          credit: '改自 zealthy.in，经 KnowSex 引用',
          sourceUrl: knowsex + 'menstrual-cycle/',
          license: '来源待核',
          licenseUrl: 'https://knowsex.net/general/copyright/'
        }
      ],
      note: '本页为科普整理，不能代替诊疗。周期、经量或疼痛出现明显变化时，请咨询医生。'
    }
  };

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  };
  const link = (text, url) => {
    const a = make('a', '', text);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  };

  function figure(entry) {
    const box = make('figure', 'topic-figure');
    const image = make('img');
    image.src = entry.src;
    image.alt = entry.alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('error', () => { image.hidden = true; }, { once: true });
    const caption = make('figcaption');
    caption.append(make('span', 'topic-figure-caption', entry.caption));
    if (entry.credit) {
      const credit = make('span', 'topic-figure-credit', `${entry.credit} · `);
      if (entry.sourceUrl) credit.append(link('原图', entry.sourceUrl));
      if (entry.license) {
        if (entry.sourceUrl) credit.append(document.createTextNode(' · '));
        credit.append(link(entry.license, entry.licenseUrl || entry.sourceUrl));
      }
      caption.append(credit);
    }
    box.append(image, caption);
    return box;
  }

  window.renderTopicGuide = (container, id) => {
    const guide = guides[id];
    if (!guide) return;
    const block = make('section', 'topic-guide');
    if (guide.intro) block.append(make('p', 'topic-guide-intro', guide.intro));
    if (guide.timeline) {
      const list = make('ul', 'topic-timeline');
      guide.timeline.forEach(([who, age, text]) => {
        const item = make('li');
        item.append(make('span', 'topic-timeline-age', age), make('span', 'topic-timeline-who', who), make('span', 'topic-timeline-text', text));
        list.append(item);
      });
      block.append(make('h2', 'topic-guide-title', '大致的时间范围'), list);
    }
    if (guide.sections) {
      const list = make('div', 'topic-guide-list');
      guide.sections.forEach(([term, text]) => {
        const item = make('div', 'topic-guide-item');
        item.append(make('h3', 'topic-guide-term', term), make('p', 'topic-guide-text', text));
        list.append(item);
      });
      block.append(make('h2', 'topic-guide-title', '需要知道的要点'), list);
    }
    if (guide.figures && guide.figures.length) {
      const figures = make('div', 'topic-figures');
      guide.figures.forEach(entry => figures.append(figure(entry)));
      block.append(make('h2', 'topic-guide-title', '图解'), figures);
    }
    if (guide.note) block.append(make('p', 'topic-guide-note', guide.note));
    container.append(block);
  };
})();
