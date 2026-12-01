// ===== BOOT SCREEN: loading video while the lobby + its Spine load, then the 0.25s CRT switch-off (css/ui.css "BOOT SCREEN").
// html.booting is already set by the small script in <head> (before first paint), only when the page
// opens on the lobby; a deep link like #tier has no .booting, so the screen is removed at once.
// Ends when the lobby room is drawn AND the video has been on screen 0.5 s, or on a tap, or at 6 s, whichever comes first.
// lobbyReady(): app.js calls it once the lobby's Spine room has drawn its first frame (or the static fallback is in place).
// Defined before any early return so app.js can always call it.
window.lobbyReady=()=>{if(window.__lobbyOK)return;window.__lobbyOK=1;dispatchEvent(new Event('lobbyready'));};
(()=>{const b=document.getElementById('boot');if(!b)return;
 const R=document.documentElement;
 if(!R.classList.contains('booting')){b.remove();return;}
 let done=0;
 // On phones, remove the boot layer without the CRT squeeze: Safari's collapsing bottom toolbar can otherwise reveal the
 // still-colored document canvas for a frame after the lobby is already visible.
 const phone=matchMedia('(max-width:900px)').matches;
 const off=()=>{if(done)return;done=1;R.classList.remove('booting');if(phone){b.remove();return;}b.classList.add('off');setTimeout(()=>b.remove(),260);};
 b.addEventListener('click',off);
 setTimeout(off,6000);
 // the video shows for 0.5 s counted from its first frame; no file / no autoplay -> 0.6 s so the screen never just flashes
 const v=b.querySelector('video');
 // desktop only: give the video its files (a phone shows the flat colour + logo and never downloads the video)
 if(!phone){
  v.innerHTML='<source src="Videos/loading.webm" type="video/webm"><source src="Videos/loading.mp4" type="video/mp4">';v.load();}
 const once=new Promise(r=>{const t=setTimeout(r,600);
  v.addEventListener('playing',()=>{clearTimeout(t);setTimeout(r,500);},{once:true});});
 // lobby ready = the Spine room has really drawn. The old check ("#lobbyCast has a canvas") passed too early: the student's
 // canvas is created hidden and the room was not waited for, so the CSS sky + frosted tiles showed until the room popped in.
 const ready=new Promise(r=>window.__lobbyOK?r():addEventListener('lobbyready',r,{once:true}));
 Promise.all([ready,once]).then(()=>requestAnimationFrame(off));
})();
