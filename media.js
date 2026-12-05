/* 仅成人或教育者阶段加载 B 站官方播放器和封面；退出该阶段立即卸载。 */
document.querySelectorAll('details[data-video-id]').forEach(details => {
  const holder = details.querySelector('.media-player');
  const clear = () => { holder.replaceChildren(); delete details.dataset.loaded; };
  const load = () => {
    if (!details.open || !window.AGE_STAGE?.allowsVideo() || details.dataset.loaded) return;
    const frame = document.createElement('iframe');
    const p = new URLSearchParams({bvid: details.dataset.videoId, p: details.dataset.page, poster: '1', autoplay: '0', danmaku: '0'});
    frame.src = 'https://player.bilibili.com/player.html?' + p.toString();
    frame.title = details.dataset.title;
    frame.loading = 'lazy';
    frame.setAttribute('allowfullscreen', '');
    frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    holder.append(frame);
    details.dataset.loaded = 'true';
  };
  details.addEventListener('toggle', () => { if (details.open) load(); else clear(); });
  window.AGE_STAGE?.onChange(() => {
    clear();
    if (window.AGE_STAGE?.allowsVideo()) { details.open = true; load(); }
    else details.open = false;
  });
});
