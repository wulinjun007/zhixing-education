/* Wikimedia Commons 图片素材：延迟加载，失败时替代文本；素材署名详见 photo-credits.html。 */
(() => {
  'use strict';
  const photos = {
  "hero-1": {
    "id": "classroom-puberty",
    "subject": "乌干达学校的一节青春期教育课",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/An_ICS_volunteer_delivers_a_sexual_health_lesson.jpg/960px-An_ICS_volunteer_delivers_a_sexual_health_lesson.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:An_ICS_volunteer_delivers_a_sexual_health_lesson.jpg",
    "author": "International Citizen Service / Remi Bumstead",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "note": "原文件网页标注小学青春期教育；场景为乌干达，勿暗示中国场景。网页图片尺寸为缩略图；不改变图片权利"
  },
  "hero-2": {
    "id": "sanitary-towel",
    "subject": "卫生巾用品",
    "url": "https://upload.wikimedia.org/wikipedia/commons/e/e1/A_Sanitary_Towel_on_White_Background.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:A_Sanitary_Towel_on_White_Background.jpg",
    "author": "Linn.KnowSex",
    "license": "CC BY 4.0",
    "license_url": "https://creativecommons.org/licenses/by/4.0/",
    "note": "中国性教育项目相关作者白底拍摄，不等于该项目授权本站全部其他内容"
  },
  "hero-3": {
    "id": "puberty-reading",
    "subject": "坦桑尼亚学校学习月经和青春期知识",
    "url": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Hygiene_education_at_school_for_both_girls_and_boys_%28photo_by_Marni_Sommer%29_%285741027150%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Hygiene_education_at_school_for_both_girls_and_boys_(photo_by_Marni_Sommer)_(5741027150).jpg",
    "author": "Marni Sommer / SuSanA Secretariat",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "note": "文件题名注明摄影 Marni Sommer，发布者 SuSanA Secretariat；真实地点坦桑尼亚，避免错标"
  },
  "hero-4": {
    "id": "sanitary-structure",
    "subject": "卫生巾结构",
    "url": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Structure_of_Sanitary_Towels.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Structure_of_Sanitary_Towels.jpg",
    "author": "Linn.KnowSex",
    "license": "CC BY 4.0",
    "license_url": "https://creativecommons.org/licenses/by/4.0/",
    "note": "适合用品知识卡片，应按需要注明图片展示区域裁切"
  },
  "hero-5": {
    "id": "period-supplies",
    "subject": "英国月经用品捐赠箱",
    "url": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Red_Box_Project_donation_box.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Red_Box_Project_donation_box.jpg",
    "author": "Mvolz",
    "license": "CC0 1.0",
    "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "note": "真实地点为英国牛津；不能称本站提供此捐赠服务"
  },
  "story-1": {
    "id": "classroom-puberty",
    "subject": "乌干达学校的一节青春期教育课",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/An_ICS_volunteer_delivers_a_sexual_health_lesson.jpg/960px-An_ICS_volunteer_delivers_a_sexual_health_lesson.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:An_ICS_volunteer_delivers_a_sexual_health_lesson.jpg",
    "author": "International Citizen Service / Remi Bumstead",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "note": "原文件网页标注小学青春期教育；场景为乌干达，勿暗示中国场景。网页图片尺寸为缩略图；不改变图片权利"
  },
  "story-2": {
    "id": "puberty-reading",
    "subject": "坦桑尼亚学校学习月经和青春期知识",
    "url": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Hygiene_education_at_school_for_both_girls_and_boys_%28photo_by_Marni_Sommer%29_%285741027150%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Hygiene_education_at_school_for_both_girls_and_boys_(photo_by_Marni_Sommer)_(5741027150).jpg",
    "author": "Marni Sommer / SuSanA Secretariat",
    "license": "CC BY 2.0",
    "license_url": "https://creativecommons.org/licenses/by/2.0/",
    "note": "文件题名注明摄影 Marni Sommer，发布者 SuSanA Secretariat；真实地点坦桑尼亚，避免错标"
  },
  "story-3": {
    "id": "pexels-3958548",
    "subject": "卫生巾与小花，月经用品示意照片",
    "url": "https://images.pexels.com/photos/3958548/pexels-photo-3958548.jpeg?auto=compress&dpr=1&h=750&w=1260",
    "source": "https://www.pexels.com/photo/close-up-of-sanitary-pad-3958548/",
    "author": "Polina Zimmerman",
    "license": "Pexels License",
    "license_url": "https://www.pexels.com/license/",
    "note": "卫生巾实物照片，仅作月经用品示意，不代表医疗建议或产品推荐。"
  },
  "story-4": {
    "id": "pexels-6129681",
    "subject": "医疗人员交流，素材示意",
    "url": "https://images.pexels.com/photos/6129681/pexels-photo-6129681.jpeg?auto=compress&dpr=1&h=750&w=1260",
    "source": "https://www.pexels.com/photo/doctor-talking-to-a-patient-6129681/",
    "author": "RDNE Stock project",
    "license": "Pexels License",
    "license_url": "https://www.pexels.com/license/",
    "note": "通用医疗交流场景；不代表图中人物的个人健康状况、关系或对本站的认可。"
  },
  "story-5": {
    "id": "pregnancy-test",
    "subject": "验孕测试示例",
    "url": "https://upload.wikimedia.org/wikipedia/commons/2/26/Urine_Pregnancy_test_positive_and_negative_devices.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Urine_Pregnancy_test_positive_and_negative_devices.jpg",
    "author": "Ajay Kumar Chaurasiya",
    "license": "CC BY-SA 4.0",
    "license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "note": "阳性阴性示例不能代替产品说明或个体医疗判断；若裁切或改编，遵循相同方式共享要求"
  },
  "story-6": {
    "id": "period-supplies",
    "subject": "英国月经用品捐赠箱",
    "url": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Red_Box_Project_donation_box.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Red_Box_Project_donation_box.jpg",
    "author": "Mvolz",
    "license": "CC0 1.0",
    "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "note": "真实地点为英国牛津；不能称本站提供此捐赠服务"
  }
};
  photos["adult-talk"] = {"subject": "两位成年人在公共场所交谈", "url": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Couple_talking_%2832183069547%29.jpg", "source": "https://commons.wikimedia.org/wiki/File:Couple_talking_(32183069547).jpg", "author": "Pedro Ribeiro Simões", "license": "CC BY 2.0", "license_url": "https://creativecommons.org/licenses/by/2.0/", "note": "示意普通沟通，拍摄于葡萄牙；不代表图片人物的健康、关系或经历。"};
  photos["women-talk"] = {"subject": "两人在桌边交谈", "url": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Pexels-photo-1181717.jpg", "source": "https://commons.wikimedia.org/wiki/File:Pexels-photo-1181717.jpg", "author": "Christina Morillo", "license": "CC0 1.0", "license_url": "https://creativecommons.org/publicdomain/zero/1.0/", "note": "示意普通沟通，不代表图片人物的健康、职业或经历。"};
  function applyImage(img) {
    const item = photos[img.dataset.photo];
    if (!item) return;
    img.alt = item.subject;
    img.title = item.subject;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    const fallback = document.createElement('div');
    fallback.className = 'photo-fallback';
    fallback.textContent = `图片暂时无法加载：${item.subject}`;
    fallback.setAttribute('role', 'img');
    fallback.setAttribute('aria-label', fallback.textContent);
    fallback.hidden = true;
    img.insertAdjacentElement('afterend', fallback);
    img.addEventListener('error', () => {
      img.hidden = true;
      fallback.hidden = false;
    }, { once: true });
    img.src = item.url;
  }
  document.querySelectorAll('img[data-photo]').forEach(applyImage);
  const footer = document.querySelector('footer');
  if (footer && !footer.querySelector('[data-photo-credits]')) {
    const block = document.createElement('p');
    block.className = 'photo-credits-footer';
    const link = document.createElement('a');
    link.href = 'photo-credits.html';
    link.dataset.photoCredits = '';
    link.textContent = '查看图片来源、作者与许可';
    block.append(link);
    footer.append(block);
  }
})();
