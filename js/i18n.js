// ===== LANGUAGE (vi / en) =====
// Vietnamese is the language written in index.html and js/app.js. window.LANG is set before first paint by the small
// script in <head> (saved choice in localStorage "lang", default vi). English is laid on top of the finished page:
// text and a few attributes are swapped for the entry in data/en.js, once at start and again for everything the app
// draws later (a MutationObserver). Text without an entry stays Vietnamese, so the dictionary can grow screen by
// screen. In Vietnamese mode nothing is loaded and nothing observes the page.
// Switching reloads the page: the screen is in the URL hash and all saved progress is in localStorage, so nothing is lost.
(function(){
 const EN=window.LANG==='en';
 const btn=document.getElementById('langBtn');
 if(btn){
  // the button names the language you switch TO
  btn.textContent=EN?'VI':'EN';
  btn.title=EN?'Tiếng Việt':'English';
  btn.setAttribute('aria-label',EN?'Switch to Vietnamese':'Chuyển sang tiếng Anh');
  btn.addEventListener('click',()=>{try{localStorage.setItem('lang',EN?'vi':'en');}catch(e){}location.reload();});
 }
 if(!EN)return;

 const ATTR=['title','aria-label','placeholder','alt','data-tip'];
 const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','NOSCRIPT']);
 let T,P,W,C,SEP=/( · |: |^· )/;

 const norm=s=>s.replace(/\s+/g,' ').trim();
 // one whole string: exact entry, then the patterns for text with numbers / names in it
 const whole=k=>{
  let r=T.get(k);if(r!==undefined)return r;
  for(const [re,f] of P){const m=re.exec(k);if(m)return typeof f==='function'?f(...m.slice(1)):k.replace(re,f);}
  return null;};
 const tr=s=>{
  const k=norm(s);if(!k)return null;
  let r=whole(k);if(r!==null)return r;
  // "A · B", "A: B" (tooltips, joined labels): translate the pieces we know
  if(SEP.test(k)){let hit=0;
   const o=k.split(SEP).map((x,i)=>{if(i%2)return x;const y=whole(x);if(y===null)return x;hit=1;return y;}).join('');
   if(hit)return o;}
  // small words inside otherwise untranslated text (weekdays, "Giờ VN")
  let o=k;for(const [re,f] of W)o=o.replace(re,f);
  return o!==k?o:null;};

 const text=n=>{const v=n.nodeValue;if(!v||!v.trim())return;
  let r=null;const e=n.parentElement;
  if(e)for(const [sel,vi,en] of C)if(norm(v)===vi&&e.closest(sel)){r=en;break;}
  if(r===null)r=tr(v);
  if(r!==null&&r!==norm(v))n.nodeValue=v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];};
 const attrs=e=>{for(const a of ATTR){const v=e.getAttribute(a);if(!v)continue;const r=tr(v);if(r!==null&&r!==v)e.setAttribute(a,r);}};

 const walk=root=>{
  if(root.nodeType===3){text(root);return;}
  if(root.nodeType!==1||SKIP.has(root.tagName))return;
  attrs(root);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,
   {acceptNode:n=>n.nodeType===1&&SKIP.has(n.tagName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  for(let n=w.nextNode();n;n=w.nextNode())n.nodeType===3?text(n):attrs(n);};

 const start=()=>{
  const D=window.I18N_EN;if(!D)return;
  T=new Map(Object.entries(D.t));P=D.p;W=D.w;C=D.c||[];
  walk(document.documentElement);
  // later changes, batched to one pass per frame. deep = a whole new subtree, otherwise just that text node / element's own attributes
  const Q=new Map();let f=0;
  const flush=()=>{f=0;Q.forEach((deep,n)=>{if(!n.isConnected)return;deep?walk(n):n.nodeType===3?text(n):attrs(n);});Q.clear();};
  new MutationObserver(ms=>{
   for(const m of ms){
    if(m.type==='childList')m.addedNodes.forEach(n=>Q.set(n,true));
    else if(!Q.has(m.target))Q.set(m.target,false);}
   if(!f)f=requestAnimationFrame(flush);
  }).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR});
 };

 const s=document.createElement('script');
 s.src='data/en.js?v=20261204-en1';
 s.onload=start;
 document.head.appendChild(s);
})();
