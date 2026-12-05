/* English translations of the original adult anatomy articles. Source URLs and image licenses remain in anatomy-learning.js. */
(() => {
  'use strict';
  const common = {
    readingTime:'About 5 minutes',
    ageNote:'Shown only in the adult learning stage. Bodies and health needs vary; consult a qualified healthcare professional about personal concerns.',
    reviewer:'Not yet independently reviewed by a professional',
    reviewStatus:'Editorial draft; independent medical, educational, child-protection and legal review has not yet been completed.'
  };
  const sourceNames = {
    'https://training.seer.cancer.gov/anatomy/reproductive/female/':'US National Cancer Institute: Female reproductive system',
    'https://training.seer.cancer.gov/anatomy/reproductive/female/ovaries.html':'US National Cancer Institute: Ovaries',
    'https://www.kentcht.nhs.uk/leaflet/vulva-care/':'NHS: Vulva care',
    'https://medlineplus.gov/ency/imagepages/19073.htm':'MedlinePlus: Pathway of sperm',
    'https://medlineplus.gov/ency/anatomyvideos/000121.htm':'MedlinePlus: Sperm release pathway',
    'https://www.nhs.uk/conditions/phimosis/':'NHS: Tight foreskin (phimosis)',
    'https://www.nhs.uk/symptoms/testicle-pain/':'NHS: Testicle pain',
    'https://www.nhs.uk/symptoms/vaginal-discharge/':'NHS: Vaginal discharge',
    'https://www.nhs.uk/conditions/periods/':'NHS: Periods',
    'https://www.nhs.uk/conditions/periods/starting-periods/':'NHS: Starting your periods',
    'https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/':'NHS: Periods and fertility in the menstrual cycle',
    'https://training.seer.cancer.gov/breast/anatomy.html':'US National Cancer Institute: Breast anatomy',
    'https://www.who.int/publications-detail-redirect/WHO-RHR-18.15':'WHO: Eliminating virginity testing',
    'https://www.nhs.uk/conditions/early-or-delayed-puberty/':'NHS: Early or delayed puberty',
    'https://www.nhs.uk/conditions/differences-in-sex-development/':'NHS: Differences in sex development'
  };
  const entries = {
    'adult-anatomy-internal-female': {
      title:'Understanding common female reproductive anatomy',
      question:'Where are the ovaries, fallopian tubes, uterus, cervix and vagina?',
      summary:'Use an illustration and a brief guide to understand pelvic structures and their functions.',
      illustration: {
        alt:'Diagram of female reproductive structures, labelled in Chinese, showing the ovaries, fallopian tubes, uterus, vagina and external genitals.',
        legend:[{zh:'卵巢',en:'Ovary'},{zh:'輸卵管',en:'Fallopian tube'},{zh:'子宮',en:'Uterus'},{zh:'陰道',en:'Vagina'},{zh:'外生殖器',en:'External genitals'}]
      },
      sections:[
        {heading:'From the outside inward',body:'The vulva refers to the external structures, including the labia, clitoris and vaginal opening. The vagina is a muscular canal leading to the cervix, the lower part of the uterus. The urethral opening and the vaginal opening are separate. The diagram helps show their positions, but bodies naturally vary.'},
        {heading:'Ovaries, fallopian tubes and uterus',body:'The ovaries help produce hormones and are where egg cells develop. At ovulation, an egg cell may be picked up by a fallopian tube. The tubes carry egg cells, and fertilization usually occurs in a fallopian tube. The uterus is where an embryo may implant and continue to develop during pregnancy.'},
        {heading:'Recognizing differences',body:'Body shapes, organs and fertility vary between people and may also be affected by illness, surgery or differences in development. A person’s worth does not depend on appearance or fertility. Consult a healthcare professional about persistent discomfort.'}
      ]
    },
    'adult-anatomy-internal-male': {
      title:'Understanding common male reproductive anatomy',
      question:'Where are sperm produced, and how do they reach the urethra?',
      summary:'Use a cross-section to learn about the testes, epididymis, vas deferens and related glands, and distinguish sperm from semen.',
      illustration:{
        alt:'Cross-sectional diagram of the male reproductive system, labelled in Chinese, showing structures including the testis, epididymis, vas deferens and urethra.',
        legend:[{zh:'精嚢',en:'Seminal vesicle'},{zh:'射精管',en:'Ejaculatory duct'},{zh:'前列腺',en:'Prostate'},{zh:'輸精管',en:'Vas deferens'},{zh:'副睾',en:'Epididymis'},{zh:'尿道外括約肌',en:'External urethral sphincter'},{zh:'球海綿體肌',en:'Bulbospongiosus muscle'},{zh:'尿道内括約肌',en:'Internal urethral sphincter'},{zh:'睾丸',en:'Testis'},{zh:'尿道海綿體',en:'Corpus spongiosum'},{zh:'陰莖海綿體',en:'Corpus cavernosum'},{zh:'陰莖懸韌帶',en:'Suspensory ligament of the penis'},{zh:'恥骨',en:'Pubic bone'},{zh:'膀胱',en:'Urinary bladder'},{zh:'龜頭',en:'Glans penis'},{zh:'尿道口',en:'Urethral opening'},{zh:'尿道球腺',en:'Bulbourethral gland'},{zh:'肛門',en:'Anus'}]
      },
      sections:[
        {heading:'Structures and pathway',body:'The testes produce sperm and hormones. Sperm continue to mature and are stored in the epididymis, then may travel through the vas deferens. Fluids from the seminal vesicles, prostate and other glands contribute to semen, which exits through the urethra. The urethra also carries urine; bodily mechanisms regulate the two processes.'},
        {heading:'Sperm and semen',body:'Sperm are reproductive cells. Semen is the fluid released during ejaculation; it may contain sperm as well as secretions from several glands. Appearance or volume in a single observation cannot establish fertility. Consult a healthcare professional if you have concerns.'},
        {heading:'Care and pain',body:'The external skin can be washed gently with warm water. If a retracted foreskin cannot be returned to cover the head of the penis, or if sudden severe testicular pain occurs, seek urgent medical care rather than waiting for it to resolve.'}
      ]
    },
    'adult-vaginal-discharge': {
      title:'Vaginal discharge: normal changes and when to seek care',
      question:'Does discharge always mean there is an infection?',
      summary:'Learn about common variations in discharge and signs that warrant a conversation with a clinician.',
      sections:[
        {heading:'Changes can be normal',body:'Vaginal discharge helps keep the vagina moist and clean. Clear or white discharge without a strong or unpleasant smell is common; its amount and texture may change during the menstrual cycle. A single feature alone cannot establish whether an infection is present.'},
        {heading:'When to speak with a clinician',body:'Consult a qualified healthcare professional if changes in smell, color or texture concern you, or if you have itching, pain, pain when urinating, pelvic pain or unusual bleeding. A clinician can assess symptoms and arrange tests if needed.'},
        {heading:'Everyday care',body:'Gently wash the vulva; avoid scented cleaning products and washing inside the vagina, also known as douching. If your skin is sensitive or you have symptoms, ask a healthcare professional about appropriate care.'}
      ]
    },
    'adult-period-cycle-products': {
      title:'The menstrual cycle and period products',
      question:'How can I understand the menstrual cycle and choose period products?',
      summary:'Learn about cycle variation, choices of period products and when to seek help.',
      sections:[
        {heading:'A cycle is not a fixed calendar',body:'The menstrual cycle is measured from the start of one period to the start of the next. Cycle length and bleeding vary, as does the timing of ovulation. A calendar alone cannot guarantee that pregnancy will not occur.'},
        {heading:'Choosing products that work for you',body:'Pads, tampons, menstrual cups and period underwear each have different instructions. Choose according to your comfort, product instructions and circumstances; change or clean them as directed. You do not need to use any particular product to prove anything.'},
        {heading:'When to seek help',body:'Speak with a healthcare professional if pain or bleeding affects daily life, or if a change in bleeding concerns you. Seek prompt medical care for very heavy bleeding, fainting or severe pain.'}
      ]
    },
    'adult-foreskin-care': {
      title:'Foreskin: understanding differences and daily care',
      question:'Does every foreskin that retracts differently need surgery?',
      summary:'Learn about natural differences, why the foreskin should not be forced back, and when to seek medical care.',
      sections:[
        {heading:'Development happens at different times',body:'The foreskin covers the head of the penis. In babies and children it often cannot be fully retracted, and it may loosen as they grow. Do not force back a foreskin that is still attached, as this can cause pain and injury. Difficulty retracting it does not automatically mean surgery is needed.'},
        {heading:'Care for adults',body:'Wash gently with warm water. If the foreskin retracts without pain, gently return it to its usual position after washing. Avoid strongly scented soap and deodorants that can irritate the skin. Consult a clinician about pain, swelling, difficulty urinating, discharge or repeated infections.'},
        {heading:'When urgent care is needed',body:'If a retracted foreskin becomes stuck and cannot be brought back over the head of the penis, seek emergency medical care immediately. Do not force it or wait for swelling to worsen.'}
      ]
    },
    'adult-breast-development-diversity': {
      title:'Breasts, developmental differences and common myths',
      question:'What can breast size or a person’s appearance tell us?',
      summary:'Learn about basic breast anatomy, developmental differences and why appearance cannot prove sexual history.',
      sections:[
        {heading:'Basic breast anatomy',body:'Breasts contain fatty, connective and glandular tissue. Lobules in the glandular tissue can produce milk, and ducts carry it toward the nipple. Size, shape and symmetry vary from person to person.'},
        {heading:'Differences in development',body:'The timing and course of puberty vary. Some people have differences in sex development involving chromosomes, hormones or reproductive organs. An individual situation requires professional assessment and cannot be determined from appearance alone.'},
        {heading:'Appearance cannot prove sexual history',body:'So-called virginity testing has no scientific basis. The World Health Organization states that the appearance of the hymen cannot reliably show whether someone has had vaginal intercourse. Appearance should not be used to judge or pressure another person.'}
      ]
    }
  };
  window.ANATOMY_EN = Object.fromEntries(Object.entries(entries).map(([id,entry]) => [id,{...common,...entry,sourceNames}]));
})();
