'use strict';
// Aviso discreto de idioma: sugere a outra versão quando o navegador está em outro idioma.
(()=>{
  const EN=document.documentElement.lang.startsWith('en');
  const langs=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'']).map(l=>String(l).toLowerCase());
  const wantsPT=langs.some(l=>l.startsWith('pt'));
  if(EN===!wantsPT)return; // já está no idioma do navegador
  const KEY='muru-lang-hint-closed';
  try{if(localStorage.getItem(KEY)==='1')return;}catch{}
  const target=document.querySelector('.lang-switch a');
  if(!target)return;
  const css=document.createElement('style');
  css.textContent='.lang-hint{position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:40;display:flex;align-items:baseline;gap:14px;max-width:calc(100vw - 260px);box-sizing:border-box;padding:0 4px;background:var(--color-background,#fff);font:var(--font-secondary-weight,400) 11px/1.4 var(--font-secondary,"DM Sans Portfolio",sans-serif);color:var(--color-navigation,#595955);animation:lang-hint-in .5s ease both}'+
    '.lang-hint a{color:var(--color-controls,#171716);text-decoration:none;white-space:nowrap;margin-left:6px}.lang-hint a:hover,.lang-hint a:focus-visible{text-decoration:underline;text-underline-offset:4px}'+
    '.lang-hint button{border:0;background:none;color:var(--color-controls,#171716);font:inherit;font-size:13px;line-height:1;padding:0 2px;cursor:pointer;opacity:.55}.lang-hint button:hover,.lang-hint button:focus-visible{opacity:1}'+
    '@keyframes lang-hint-in{from{opacity:0}}@media(prefers-reduced-motion:reduce){.lang-hint{animation:none}}'+
    '@media(max-width:600px){.lang-hint{top:60px;left:24px;right:24px;max-width:none;transform:none;justify-content:space-between;padding:0;font-size:10.5px}}';
  const bar=document.createElement('div');
  bar.className='lang-hint';bar.setAttribute('role','note');
  bar.lang=EN?'pt-BR':'en';
  const text=document.createElement('span');
  text.textContent=EN?'Este portfólio também está em português.':'This portfolio is also available in English.';
  const link=document.createElement('a');
  link.href=target.getAttribute('href');link.hreflang=EN?'pt-BR':'en';
    link.innerHTML=(EN?'Ver em português':'View in English')+' <span aria-hidden="true">→</span>';
  const close=document.createElement('button');
  close.type='button';close.textContent='×';close.setAttribute('aria-label',EN?'Fechar aviso':'Dismiss');
  close.addEventListener('click',()=>{bar.remove();try{localStorage.setItem(KEY,'1');}catch{}});
  link.addEventListener('click',()=>{try{localStorage.setItem(KEY,'1');}catch{}window.goatcounter?.count?.({path:EN?'aviso-idioma-pt':'aviso-idioma-en',title:EN?'Aviso: ver em português':'Aviso: ver em inglês',event:true});});
  const msg=document.createElement('span');msg.append(text,' ',link);
  bar.append(msg,close);
  document.head.append(css);document.body.append(bar);
})();
