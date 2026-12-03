'use strict';
(()=>{
  const $=s=>document.querySelector(s),panel=$('#index-panel'),indexButton=$('#index-button');
  indexButton.addEventListener('click',()=>{panel.showModal();indexButton.setAttribute('aria-expanded','true');});
  $('#close-index').addEventListener('click',()=>panel.close());
  panel.addEventListener('close',()=>indexButton.setAttribute('aria-expanded','false'));
  panel.addEventListener('click',event=>{
    const item=event.target.closest('[data-page]');
    if(item){location.href='./#pagina-'+(Number(item.dataset.page)+1);return;}
    if(event.target===panel){const r=panel.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)panel.close();}
  });
  $('#zoom-button').addEventListener('click',()=>document.body.classList.toggle('about-zoom'));
  $('#fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen?.();}catch{}});
})();