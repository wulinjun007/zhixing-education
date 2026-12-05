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
  if (label && select.value) label.textContent = `阶段 · ${select.selectedOptions[0].textContent}`;
  toggle.addEventListener('click', () => setExpanded(toggle.getAttribute('aria-expanded') !== 'true'));
  select.addEventListener('change', () => {
    if (label) label.textContent = select.value ? `阶段 · ${select.selectedOptions[0].textContent}` : '选择学习阶段';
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
