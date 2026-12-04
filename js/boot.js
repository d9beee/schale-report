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
 let done=0;
 // On phones, remove the boot layer without the CRT squeeze: Safari's collapsing bottom toolbar can otherwise reveal the
 // still-colored document canvas for a frame after the lobby is already visible.
 const phone=matchMedia('(max-width:900px)').matches;
 const off=()=>{if(done)return;done=1;R.classList.remove('booting');if(phone){b.remove();return;}b.classList.add('off');setTimeout(()=>b.remove(),260);};
 setTimeout(off,30000);
 // shown at least 0.6 s so the screen never just flashes
 const once=new Promise(r=>setTimeout(r,600));
 const spine=new Promise(r=>window.lobbyReady?r():addEventListener('lobbyready',r,{once:true}));
 Promise.all([spine,once]).then(()=>requestAnimationFrame(off));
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
// ===== TEMP perf test (05/12, Android lag while scrolling): ?t=1234 in the link switches off 1 blur · 2 fixed backgrounds ·
// 3 Dock shrink · 4 Spine (css/ui.css "TEMP perf test"). REMOVE after the test.
{const t=new URLSearchParams(location.search).get('t')||'';[...t].forEach(d=>'1234'.includes(d)&&document.documentElement.classList.add('t-'+d));}
