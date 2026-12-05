/* 仅复制号码；不触发拨号。剪贴板不可用时号码始终可手动选择。 */
(() => {
  'use strict';
  const status = document.querySelector('.help-copy-status');
  document.querySelectorAll('.help-copy[data-copy-number]').forEach(button => {
    const number = button.dataset.copyNumber;
    if (!['110', '120'].includes(number)) return;
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
        await navigator.clipboard.writeText(number);
        if (status) status.textContent = `已复制 ${number}。`;
      } catch (_) {
        if (status) status.textContent = `复制失败，请手动选中并复制号码 ${number}。`;
      }
    });
  });
})();
