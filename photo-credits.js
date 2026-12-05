document.querySelectorAll('.item img').forEach(img => img.addEventListener('error', () => {img.hidden = true; img.nextElementSibling.hidden = false;}, {once:true}));
