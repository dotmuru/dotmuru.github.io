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
  css.textContent='.lang-hint{position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:40;display:flex;align-items:center;gap:12px;max-width:calc(100vw - 32px);box-sizing:border-box;padding:7px 8px 7px 14px;background:#fff;border:1px solid #e2e0dc;border-radius:999px;box-shadow:0 4px 18px rgba(0,0,0,.06);font:400 12px/1.2 "DM Sans",Arial,sans-serif;color:#4d4d4d;animation:lang-hint-in .4s ease both}'+
    '.lang-hint a{color:#171716;font-weight:700;text-decoration:none;white-space:nowrap}.lang-hint a:hover{text-decoration:underline;text-underline-offset:3px}'+
    '.lang-hint button{border:0;background:none;color:#8c8c8c;font:inherit;font-size:16px;line-height:1;padding:2px 6px;cursor:pointer}.lang-hint button:hover{color:#171716}'+
    '@keyframes lang-hint-in{from{opacity:0;transform:translate(-50%,-6px)}}@media(prefers-reduced-motion:reduce){.lang-hint{animation:none}}'+
    '@media(max-width:600px){.lang-hint{top:58px;left:16px;right:16px;transform:none;justify-content:space-between;border-radius:12px}@keyframes lang-hint-in{from{opacity:0}}}';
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
