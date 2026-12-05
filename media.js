/* The platform is contacted only after the viewer opens a video. */
document.querySelectorAll('details[data-video-id]').forEach(details => {
  details.addEventListener('toggle', () => {
    const holder = details.querySelector('.media-player');
    if (!details.open) { holder.replaceChildren(); delete details.dataset.loaded; return; }
    if (!window.AGE_STAGE?.allowsVideo() || details.dataset.loaded) return;
    const frame = document.createElement('iframe');
    const p = new URLSearchParams({bvid: details.dataset.videoId, page: details.dataset.page, cid: details.dataset.cid, autoplay: '0', danmaku: '0'});
    frame.src = 'https://player.bilibili.com/player.html?' + p.toString();
    frame.title = details.dataset.title;
    frame.setAttribute('allowfullscreen', '');
    frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    holder.append(frame);
    details.dataset.loaded = 'true';
  });
});

window.AGE_STAGE?.onChange(() => {
  document.querySelectorAll('details[data-video-id]').forEach(details => {
    const holder = details.querySelector('.media-player');
    if (holder) holder.replaceChildren();
    details.open = false;
    delete details.dataset.loaded;
  });
});
