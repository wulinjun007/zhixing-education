/* 分龄教学框架：只展示当前所选阶段；不存储年龄或身份。 */
(() => {
  'use strict';
  const select = document.getElementById('stage-select');
  const container = document.getElementById('age-framework-content');
  const items = window.AGE_FRAMEWORK;
  if (!select || !container || !Array.isArray(items)) return;
  const make = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = String(text); return n; };
  function block(heading, entries) {
    const box=make('section','age-framework-block');box.append(make('h4','',heading));const list=make('ul');
    (Array.isArray(entries)?entries:[]).forEach(v=>list.append(make('li','',v)));box.append(list);return box;
  }
  function render() {
    const item=items.find(v=>v.id===select.value);
    if (!item) {container.replaceChildren(make('p','age-framework-empty','选择学习阶段后，这里会显示相应的学习目标与活动。'));return;}
    const article=make('article','age-framework-card');
    article.append(make('p','age-framework-label',item.ageRange || ''),make('h3','',item.label),make('p','age-framework-description',item.description),make('p','age-framework-official',item.officialStage));
    article.append(block('学习目标',item.goals),block('学习主题',item.topics),block('活动示例',item.activities),block('【产品建议】',item.productGuidance),block('【待验证假设】',item.hypotheses));
    if (item.id === 'adult') {
      const pathways = [
        ['认识身体', [['女性生殖解剖','prior-body-vulva'],['男性生殖解剖','prior-body-penis'],['生理反应与差异','age-adult-arousal-variations']]],
        ['同意与沟通', [['怎样确认双方愿意','prior-consent'],['亲密愿望不同如何沟通','extra-desire-communication']]],
        ['亲密行为基础', [['亲密行为基础与舒适','age-adult-intimacy-basics'],['疼痛与何时就医','prior-pain']]],
        ['避孕与性健康', [['安全套的正确使用','prior-condom'],['感染与检测','prior-sti']]],
        ['常见误区', [['第一次、出血和身体反应','age-adult-myths-evidence'],['受孕与“安全期”','knowledge-fertility-window']]],
        ['不同人群的需要', [['残障人士的就医沟通','extra-accessible-health'],['更年期与亲密舒适','extra-menopause-comfort']]]
      ];
      const nav=make('section','adult-pathways');nav.append(make('h4','','成人六大学习主题'));
      pathways.forEach(([title,links])=>{const group=make('div','adult-pathway');group.append(make('strong','',title));links.forEach(([label,id])=>{const link=make('a','',label);link.href=`#read/${id}`;group.append(link);});nav.append(group);});
      article.append(nav);
    }
    const refs=make('section','age-framework-sources');refs.append(make('h4','','参考来源'));const list=make('ul');
    (item.sources||[]).forEach(src=>{try{const url=new URL(src.url);if(url.protocol!=='https:'&&url.protocol!=='http:')return;const li=make('li');const a=make('a','',src.name);a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';li.append(a);list.append(li);}catch(_){}});refs.append(list);article.append(refs,make('p','age-framework-review',`${item.reviewStatus || '独立专业审核：待完成'}；内容更新时间：${item.lastUpdated || '未记录'}`));
    container.replaceChildren(article);
  }
  select.addEventListener('change',render);render();
})();
