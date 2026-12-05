/* 移动端展开侧栏；桌面端始终可见。阶段筛选仍由 stage-control.js 管理。 */
(() => {
  'use strict';
  const sidebar = document.querySelector('.stage-bar');
  const toggle = document.getElementById('stage-toggle');
  const label = document.getElementById('stage-toggle-text');
  const select = document.getElementById('stage-select');
  if (!sidebar || !toggle || !select) return;
  const setExpanded = expanded => {
    sidebar.dataset.expanded = String(expanded);
    toggle.setAttribute('aria-expanded', String(expanded));
  };
  const shortLabels = {preschool:'学前', primary:'小学', middle:'初中', high:'高中', adult:'成人', educator:'教育者'};
  const updateLabel = () => {
    const short = shortLabels[select.value];
    const full = select.selectedOptions[0]?.textContent || '尚未选择';
    if (label) label.textContent = short ? `阶段 · ${short}` : '选择阶段';
    toggle.setAttribute('aria-label', `学习阶段：${full}。点击切换学习阶段`);
  };
  updateLabel();
  toggle.addEventListener('click', () => setExpanded(toggle.getAttribute('aria-expanded') !== 'true'));
  select.addEventListener('change', () => {
    updateLabel();
    setExpanded(false);
  });
  sidebar.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setExpanded(false);
      toggle.focus();
    }
  });
  sidebar.querySelectorAll('.stage-navigation a, .stage-help').forEach(link => link.addEventListener('click', () => setExpanded(false)));
})();
