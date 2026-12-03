/*! Schale Report · © 2026 d9beee · All rights reserved. */
// ===== BOOT SCREEN: the flipping SCHALE logo on the shift colour (Arona light / Plana dark), the same on every device, covers the
// lobby while its Spine loads; desktop then plays the 0.25s CRT switch-off (css/ui.css "BOOT SCREEN"), a phone just removes it.
// html.booting is already set by the small script in <head> (before first paint), only when the page opens on the lobby;
// a deep link like #tier has no .booting, so the screen is removed at once.
// Ends when the page has loaded AND the lobby is really drawn ("lobbyready" from js/app.js: room scene on screen, or the student,
// or the static fallback), or on a tap, or at 12 s (slow network / Spine failed), whichever comes first.
(()=>{const b=document.getElementById('boot');if(!b)return;
 const R=document.documentElement;
 if(!R.classList.contains('booting')){b.remove();return;}
 let done=0;
 // On phones, remove the boot layer without the CRT squeeze: Safari's collapsing bottom toolbar can otherwise reveal the
 // still-colored document canvas for a frame after the lobby is already visible.
 const phone=matchMedia('(max-width:900px)').matches;
 const off=()=>{if(done)return;done=1;R.classList.remove('booting');if(phone){b.remove();return;}b.classList.add('off');setTimeout(()=>b.remove(),260);};
 b.addEventListener('click',off);
 setTimeout(off,12000);
 const loaded=new Promise(r=>document.readyState==='complete'?r():addEventListener('load',r,{once:true}));
 const lobby=new Promise(r=>window.__lobbyOK?r():addEventListener('lobbyready',r,{once:true}));
 Promise.all([loaded,lobby]).then(()=>requestAnimationFrame(off));
})();
