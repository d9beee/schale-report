/*! Schale Report · code © 2026 d9beee · All rights reserved. Game images and icons belong to their owners (NEXON Games / Yostar). */
// ===== BOOT SCREEN: flat theme colour + flipping SCHALE logo while the lobby + its Spine load, then the 0.25s CRT switch-off (css/ui.css "BOOT SCREEN").
// html.booting is already set by the small script in <head> (before first paint), only when the page
// opens on the lobby; a deep link like #tier has no .booting, so the screen is removed at once.
// Ends when the lobby's Spine (room scene with the student) has drawn its first frame AND the screen has been up 0.6 s
// (owner, 03/12: no entering the lobby before the student shows, phone and desktop). js/app.js fires "lobbyready" (also when
// Spine fails and the lobby falls back). 30 s = safety net only, so a lost signal can never lock the page. No tap-to-skip.
(()=>{const b=document.getElementById('boot');if(!b)return;
 const R=document.documentElement;
 if(!R.classList.contains('booting')){b.remove();return;}
 let done=0,ready=false;window.__lobbyMute=1;window.__bgmHold=true;
 // On phones, remove the boot layer without the CRT squeeze: Safari's collapsing bottom toolbar can otherwise reveal the
 // still-colored document canvas for a frame after the lobby is already visible.
 const phone=matchMedia('(max-width:900px)').matches;
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const off=()=>{if(done)return;done=1;window.__lobbyMute=0;if(typeof window.__bgmHold==='function'&&!document.body.classList.contains('tos-lock'))window.__bgmHold(false);R.classList.remove('booting');if(phone){b.remove();return;}b.classList.add('off');setTimeout(()=>b.remove(),260);};
 setTimeout(off,30000);
 // boot1: stage progress bar + the on-shift student's rotating line (viet1: Arona day / Plana night, manual cast wins). The bar is tied to real milestones, not a fake %:
 // shell up -> app parsed -> the long Spine wait (slow crawl toward 85%, never 100 on its own) -> lobbyready = 100%.
 const fill=b.querySelector('.bp i'),msg=b.querySelector('#bootMsg');
 let cast='Arona';try{const st=JSON.parse(localStorage.getItem('ba_settings')||'null'),h=+new Date().toLocaleString('en-US',{timeZone:'Asia/Ho_Chi_Minh',hour:'numeric',hour12:false})%24;
  cast=st&&st.mode==='manual'&&(st.cast==='Arona'||st.cast==='Plana')?st.cast:(h>=6&&h<18?'Arona':'Plana');}catch(e){}
 const pl=cast==='Plana';
 const set=(pct,ms)=>{if(!fill)return;fill.style.transition=calm?'none':`width ${ms}ms cubic-bezier(.22,.61,.36,1)`;fill.style.width=pct+'%';};
 const say=t=>{if(msg)msg.textContent=t;};
 const later=(t,fn)=>setTimeout(()=>{if(!ready)fn();},t);
 set(12,450);say(pl?'Sensei. Plana đang xác thực. Xin chờ một chút.':'Arona đang xác thực Sensei, chờ chút nha!');
 const stage2=()=>{if(ready)return;set(42,500);say(pl?'Đang chuẩn bị phòng học.':'Đang chuẩn bị phòng học cho Sensei…');
  later(520,()=>set(85,8000));
  later(3500,()=>say(pl?'Sắp hoàn tất.':'Chỉ một chút nữa thôi ạ…'));
  later(10000,()=>say(pl?'Kết nối chậm. Xin Sensei chờ Plana thêm một chút.':'Mạng hơi chậm một chút, Sensei đợi Arona thêm tí nữa nha'));};
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',stage2,{once:true});else stage2();
 // shown at least 0.6 s so the screen never just flashes
 const once=new Promise(r=>setTimeout(r,600));
 const spine=new Promise(r=>window.lobbyReady?r():addEventListener('lobbyready',r,{once:true}));
 Promise.all([spine,once]).then(()=>{ready=true;set(100,260);
  // voice1 (owner 12/12/2026): title-screen gate. Logo stops flipping, "Chạm để vào" shows; the tap
  // (which also unlocks audio) plays a random student's "Blue Archive" title line while Arona/Plana stay
  // muted (window.__lobbyMute, honoured by the Audio wrapper in app.js); lobby opens when the line ends.
  b.classList.add('ready');say('Chạm để vào');
  let tapped=0;const go=()=>{if(tapped||done)return;tapped=1;say('');
   const list=window.TITLE_VOICE||[];if(!list.length){off();return;}
   const f=list[Math.floor(Math.random()*list.length)];
   const a=new Audio('Voice/title/'+f);let ended=0;
   const fin=()=>{if(ended)return;ended=1;off();};
   a.addEventListener('ended',fin);a.addEventListener('error',fin);
   setTimeout(fin,6000);
   const pr=a.play();if(pr&&pr.catch)pr.catch(fin);};
  b.addEventListener('pointerdown',go,{once:true});
  b.addEventListener('keydown',go,{once:true});});
})();
// ===== TOUCH SCREENS: no pinch zoom (owner, 04/12/2026: zooming broke the layout, dock + cards slid left). iOS Safari ignores
// user-scalable=no, so its pinch is cancelled here: Safari's own gesture events + any two-finger move. One-finger gestures
// (scroll, lobby pat / poke / pinch-the-cheek drag, edge swipe back) are untouched. Desktop browser zoom (Ctrl +) is not touched.
if(matchMedia('(pointer:coarse)').matches){const no=e=>e.preventDefault();
 ['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,no,{passive:false}));
 // Joint Firing Drill = one full-screen map: the page under it must not scroll at all. iOS Safari ignores overflow:hidden for
 // finger scrolling (bug 04/12: the top bar slid away and bare page showed under the map), so the drag is cancelled here.
 // A drag only goes through when it starts inside something that really scrolls (a long popup / student sheet); a popup that
 // fits on screen, or its dimmed backdrop, used to pass the drag on to the page behind it (bug 05/12). Taps are untouched.
 const jfd=()=>document.querySelector('#s-jfd.screen.on');
 const scrolls=el=>{for(;el&&el!==document.body;el=el.parentElement){const o=getComputedStyle(el).overflowY;
  if((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight+1)return true;}return false;};
 document.addEventListener('touchmove',e=>{if(e.touches.length>1||(jfd()&&!scrolls(e.target)))no(e);},{passive:false});
 // opening the map from a scrolled screen: start at the top, so the top bar shows and the map fills the rest. INSTANT jump:
 // a plain scrollTo follows html{scroll-behavior:smooth}, so the map glided down from above instead of the usual open (bug 05/12)
 addEventListener('hashchange',()=>setTimeout(()=>{if(jfd())scrollTo({top:0,left:0,behavior:'instant'});},0));}
// ===== LITE MODE (owner 05/12): a touch device that can't keep up gets html.lite = no blur, near-solid glass
// (css/ui.css "LITE MODE"). Measured on the real device: two 1-second samples in a row under 45 fps, starting 4 s after
// load (images settled). perf1 (21/12/2026): samples are taken while standing in the lobby too, not only while
// scrolling — the lobby does not scroll on phones, so a weak phone lagging there never triggered lite before. The
// lobby sample waits until the boot screen is gone and the lobby has settled (2.5 s), and measures the page's own
// requestAnimationFrame rate, which the adaptive lobby Spine cap in js/app.js (60 fps, dropping to 30 on a weak
// phone) does not limit: a healthy 60/120 Hz phone stays well above 45, only a device that cannot keep up drops
// under it. Kept for this visit only (sessionStorage), so a one-off slow moment (Low Power Mode, busy phone) is
// forgotten next time. Testing: ?lite=1 forces it on, ?lite=0 keeps it off (and forces the Spine cap to 60).
(()=>{const R=document.documentElement,K='ba_lite',q=new URLSearchParams(location.search).get('lite'),on=()=>R.classList.add('lite');
 let s=null;try{s=sessionStorage.getItem(K);}catch(e){}
 if(q==='1'||(q!=='0'&&s==='1')){on();return;}
 if(q==='0'||!matchMedia('(pointer:coarse)').matches)return;
 const enable=()=>{on();removeEventListener('scroll',sc);removeEventListener('hashchange',lobby);
  try{sessionStorage.setItem(K,'1');}catch(e){}};
 const sample=cb=>{let n=0,t0=0;const f=t=>{if(!t0)t0=t;else n++;
   if(t-t0<1000){requestAnimationFrame(f);return;}cb(n*1000/(t-t0));};requestAnimationFrame(f);};
 let badScroll=0,run=0;
 const sc=()=>{if(run||document.hidden)return;run=1;
  sample(fps=>{run=0;if(fps>=45){badScroll=0;return;}
   if(++badScroll>=2)enable();});};
 const homeOn=()=>{const h=document.getElementById('home');return !!h&&h.classList.contains('on');};
 let badLobby=0,lobbyDone=false,measuring=false;
 const lobby=()=>{if(lobbyDone||measuring||document.hidden||!homeOn())return;
  if(document.getElementById('boot')){setTimeout(lobby,1000);return;} // still at the tap-to-enter gate: retry
  measuring=true;
  setTimeout(()=>{if(document.hidden||!homeOn()||document.getElementById('boot')){measuring=false;return;}
   sample(fps=>{measuring=false;
    if(!homeOn())return; // left the lobby mid-sample: not evidence, retry on return
    if(fps>=45){badLobby=0;lobbyDone=true;return;}
    if(++badLobby>=2){lobbyDone=true;enable();return;}
    lobby();});},badLobby?0:2500);};
 addEventListener('load',()=>setTimeout(()=>{addEventListener('scroll',sc,{passive:true});
  addEventListener('hashchange',lobby);lobby();},4000));})();
