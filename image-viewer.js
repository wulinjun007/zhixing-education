/* Standalone, in-page image viewer for instructional images. */
(() => {
  'use strict';
  const dialog=document.createElement('dialog');
  dialog.className='image-viewer';
  dialog.setAttribute('aria-label','图片放大查看');
  dialog.innerHTML='<div class="image-viewer-bar"><strong class="image-viewer-title">图片查看</strong><div class="image-viewer-controls"><button type="button" data-action="minus" aria-label="缩小">−</button><span class="image-viewer-scale" aria-live="polite">100%</span><button type="button" data-action="plus" aria-label="放大">＋</button><button type="button" data-action="close">关闭 ✕</button></div></div><div class="image-viewer-viewport"><img class="image-viewer-image" alt=""></div><p class="image-viewer-description"></p>';
  document.body.append(dialog);
  const image=dialog.querySelector('.image-viewer-image');
  const viewport=dialog.querySelector('.image-viewer-viewport');
  const description=dialog.querySelector('.image-viewer-description');
  const scaleLabel=dialog.querySelector('.image-viewer-scale');
  let scale=1, fitWidth=0, lastFocus=null;
  const english=()=>window.ZHIXING_I18N?.getLocale?.()==='en';
  function translate(){const en=english();dialog.setAttribute('aria-label',en?'Image viewer':'图片放大查看');dialog.querySelector('.image-viewer-title').textContent=en?'Image viewer':'图片查看';dialog.querySelector('[data-action="minus"]').setAttribute('aria-label',en?'Zoom out':'缩小');dialog.querySelector('[data-action="plus"]').setAttribute('aria-label',en?'Zoom in':'放大');dialog.querySelector('[data-action="close"]').textContent=en?'Close ✕':'关闭 ✕';}
  function size(){if(!image.naturalWidth||!image.naturalHeight)return;const w=Math.max(1,viewport.clientWidth-32),h=Math.max(1,viewport.clientHeight-32);fitWidth=Math.min(w,h*image.naturalWidth/image.naturalHeight,image.naturalWidth);image.style.width=`${Math.round(fitWidth*scale)}px`;scaleLabel.textContent=`${Math.round(scale*100)}%`;}
  function eligible(img){return img instanceof HTMLImageElement && img.classList.contains('image-zoomable') && !img.closest('dialog, a, button, [hidden]') && img.currentSrc && img.naturalWidth>0 && !img.classList.contains('image-viewer-image');}
  function addAccess(root){const imgs=[];if(root instanceof HTMLImageElement)imgs.push(root);if(root.querySelectorAll)imgs.push(...root.querySelectorAll('img'));imgs.forEach(img=>{if(img.closest('dialog,a,button')||img.dataset.zoomReady||!img.alt.trim())return;img.dataset.zoomReady='1';img.title=english()?'Select to enlarge':'点击放大查看';img.setAttribute('tabindex','0');img.setAttribute('role','button');img.setAttribute('aria-label',`${img.alt || (english()?'Image':'图片')} · ${english()?'Open image viewer':'点击放大查看'}`);img.classList.add('image-zoomable');});}
  function open(img){if(!eligible(img))return;lastFocus=document.activeElement;scale=1;translate();image.alt=img.alt;description.textContent=img.alt;image.src=img.currentSrc;dialog.showModal();image.onload=size;size();dialog.querySelector('[data-action="close"]').focus();}
  document.addEventListener('click',e=>{if(e.target instanceof HTMLImageElement&&eligible(e.target))open(e.target);});
  document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target instanceof HTMLImageElement&&eligible(e.target)){e.preventDefault();open(e.target);}});
  dialog.addEventListener('click',e=>{const action=e.target.closest('button')?.dataset.action;if(action==='close')dialog.close();if(action==='plus'){scale=Math.min(4,scale*1.25);size();}if(action==='minus'){scale=Math.max(1,scale/1.25);size();}});
  dialog.addEventListener('close',()=>{image.removeAttribute('src');if(lastFocus?.isConnected)lastFocus.focus();});
  window.addEventListener('resize',()=>{if(dialog.open)size();});
  window.addEventListener('zhixing:localechange',()=>{translate();document.querySelectorAll('img.image-zoomable').forEach(img=>{img.setAttribute('aria-label',`${img.alt || (english()?'Image':'图片')} · ${english()?'Open image viewer':'点击放大查看'}`);img.title=english()?'Select to enlarge':'点击放大查看';});});
  addAccess(document.body);
  new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1)addAccess(node);}))).observe(document.body,{childList:true,subtree:true});
})();
