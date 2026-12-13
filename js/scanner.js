/*! Schale Report (c) d9beee — roster scanner, split from js/app.js (opt2b, 13/12/2026).
   Loaded BEFORE js/app.js: this file only declares initScanner; app.js calls it inside the
   Roster block with the working copy D and the commit/fix helpers, so load order and behaviour
   are unchanged. AI beta model by j7x6, AGPL-3.0 (see NOTICE-AI-SCANNER.md) — keep the credit. */
function initScanner(D,commit,fix){
 // ===== scan1 (10/12/2026): fill the roster from a screen recording. The player swipes through student
 // detail screens (~1s each); frames are sampled in the browser, the name is OCR'd to spot each student,
 // then level / stars / skills / UE / gear tiers are read from the same frame. Nothing is uploaded:
 // Tesseract.js (open source) is lazy-loaded from CDN only when the scanner opens, and every value lands
 // in an editable review table before anything is applied. Crop boxes are relative to the frame, tuned on
 // a 2560x1440 recording of the Global client (English UI).
 const SCAN={busy:false,stop:false};
 // scan51: one Tesseract worker per page (created on first scan, reused after) and badge samples
 // loaded once from IndexedDB. Rebuilding both per scan was the main mobile timeout.
 let OCR_WORKER=null;
 const badgeLearn={};
 const workerGet=async()=>{if(OCR_WORKER)return OCR_WORKER;
  await scanLoad();
  OCR_WORKER=await Tesseract.createWorker('eng',1,{langPath:'https://tessdata.projectnaptha.com/4.0.0'});
  return OCR_WORKER;};
 // pull 2-D arrays of learned patches; migrate the old localStorage blob once, then drop it.
 const loadBadgeLearn=async()=>{
  let migrated=false;
  try{const old=LS.get('ba_badgelearn',null);
   if(old&&typeof old==='object'){for(const t in old)if(Array.isArray(old[t]))
    await IDB.set(+t,old[t].map(a=>[...a]));migrated=true;}}catch(e){}
  for(let t=1;t<=10;t++){const a=await IDB.get(t);badgeLearn[t]=Array.isArray(a)?a:[];}
  if(migrated)try{localStorage.removeItem('ba_badgelearn');}catch(e){}};
 const scanBtn=document.getElementById('rscan');
 if(scanBtn)scanBtn.addEventListener('click',()=>{
  apOpen(`<div class="scnpop">
   <div class="aph" style="--c:var(--sky)"><div><small>Roster của tôi</small><h4 id="apT">Quét video quay màn hình</h4></div></div>
   <p class="scn-note">Quay màn hình game ở chế độ ngang, mở màn hình chi tiết một học sinh rồi vuốt qua từng em, <b>dừng khoảng 1 giây ở mỗi em</b>. Trang tự đọc tên, level, sao, cấp kỹ năng, UE và bậc gear ngay trên máy của bạn — video không tải lên đâu cả. Đọc xong bạn rà soát, sửa chỗ sai rồi mới áp dụng.</p>
   <label class="scn-file"><input type="file" id="scnFile" accept="video/*" hidden><span>Chọn video…</span></label>
   <div class="scn-prog" id="scnProg" hidden><div class="scn-bar"><i id="scnBar"></i></div><p id="scnMsg" role="status"></p>
   <canvas id="scnZoom" width="720" height="180" style="width:100%;border-radius:8px;display:block;margin-top:8px" aria-label="Vùng gear phóng to đang đọc"></canvas></div>
   <div id="scnOut"></div>
  </div>`,scanBtn);
  document.getElementById('scnFile').addEventListener('change',e=>{const f=e.target.files[0];if(f)scanCalGear(f);});
 });
 const scanLoad=()=>window.Tesseract?Promise.resolve():new Promise((res,rej)=>{
  const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
  s.onload=res;s.onerror=()=>rej(new Error('cdn'));document.head.append(s);});
 // fuzzy name match against the roster list (OCR truncates long names, e.g. "Shun (Sma")
 const scanMatch=raw=>{
  const t=raw.replace(/[^A-Za-z()* ]/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
  if(t.length<3)return null;
  let best=null,bs=0;
  for(const [n] of RALL){const m=n.toLowerCase();
   let sc=0;if(m===t)sc=100;else if(m.startsWith(t))sc=80+t.length;else if(t.startsWith(m))sc=70+m.length;
   else{const a=t.split(' ')[0];if(a.length>=3&&m.split(' ')[0]===a)sc=40+a.length;}
   if(sc>bs){bs=sc;best=n;}}
  return bs>=43?best:null;};

 // scan5: gear tier from three independent signals - equipment icon, T badge, gear level cap.
 // Each student wears three fixed equipment categories, so a slot only matches 10 icons of its
 // category (Icons/gear/<cat>_<tier>.webp, lazy-loaded when the scanner opens).
 const gearIcons={};
 const gearIconLoad=async()=>{
  const cats=['hat','gloves','shoes','bag','badge','hairpin','charm','watch','necklace'];
  await Promise.all(cats.flatMap(c=>Array.from({length:10},(_,i)=>i+1).map(t=>new Promise(res=>{
   const im=new Image();im.onload=()=>{gearIcons[c+'_'+t]=im;res();};im.onerror=res;
   im.src=`Icons/gear/${c}_${t}.webp`;}))));};
 const gearCatOf=n=>{const m=window.GEARCAT||{};
  return m[n]||m[n.replace(/ \(.*\)$/,'')]||null;};
 // alpha-masked NCC of the slot crop against the 10 icons of one category; returns {tier:score}
 const gearIconMatch=(vid,W,H,slot,cat,cv,cx)=>{
  const cw=70;
  const IB=ICONBOX&&ICONBOX[slot];
  const gx=IB?IB.x:.515+slot*.073;
  const gy=IB?IB.y:.750,gw=IB?IB.w:.078,gh=IB?IB.h:.170;
  cv.width=cw;cv.height=cw;cx.drawImage(vid,gx*W,gy*H,gw*W,gh*H,0,0,cw,cw);
  const cell=cx.getImageData(0,0,cw,cw).data,scores={};
  const tc=document.createElement('canvas'),tx=tc.getContext('2d',{willReadFrequently:true});
  for(let tier=1;tier<=10;tier++){
   const im=gearIcons[cat+'_'+tier];if(!im){scores[tier]=-2;continue;}
   let bs=-2;
   for(const tw of [32,42,52,62]){
    const th=Math.round(tw*im.height/im.width);if(th>=cw)continue;
    tc.width=tw;tc.height=th;tx.clearRect(0,0,tw,th);tx.drawImage(im,0,0,tw,th);
    const tp=tx.getImageData(0,0,tw,th).data,ink=[];
    let mr=0,mg=0,mb=0;
    for(let j=0;j<th;j++)for(let i=0;i<tw;i++){const o=(j*tw+i)*4;
     if(tp[o+3]>40){ink.push([i,j,tp[o],tp[o+1],tp[o+2]]);mr+=tp[o];mg+=tp[o+1];mb+=tp[o+2];}}
    if(ink.length<40)continue;
    mr/=ink.length;mg/=ink.length;mb/=ink.length;
    let tn=0;for(const p of ink){p[2]-=mr;p[3]-=mg;p[4]-=mb;tn+=p[2]*p[2]+p[3]*p[3]+p[4]*p[4];}
    tn=Math.sqrt(tn);if(!tn)continue;
    for(let dy=0;dy+th<cw;dy+=2)for(let dx=0;dx+tw<cw;dx+=2){
     let pr=0,pg=0,pb=0;
     for(const p of ink){const o=((dy+p[1])*cw+dx+p[0])*4;pr+=cell[o];pg+=cell[o+1];pb+=cell[o+2];}
     pr/=ink.length;pg/=ink.length;pb/=ink.length;
     let num=0,pn=0;
     for(const p of ink){const o=((dy+p[1])*cw+dx+p[0])*4;
      const dr=cell[o]-pr,dg=cell[o+1]-pg,db=cell[o+2]-pb;
      num+=dr*p[2]+dg*p[3]+db*p[4];pn+=dr*dr+dg*dg+db*db;}
     if(pn>0){const sc=num/(Math.sqrt(pn)*tn);if(sc>bs)bs=sc;}}}
   scores[tier]=bs;}
  return scores;};

 // scan10: one draggable frame over the three gear slots only. The user anchors the gear
 // row once, icon matching then runs inside that exact region instead of guessed ratios.
 let GEARBOX=null,BADGEBOX=null,LVBOX=null,ICONBOX=null,CROPBOX=null,MASKBOX=null,NAMEBOX=null,SKILLBOX=null,UEBOX=null,STULVBOX=null,YSTARBOX=null,BSTARBOX=null;
 function scanCalGear(file){
  const out=document.getElementById('scnOut');if(!out){scanRun(file);return;}
  const url=URL.createObjectURL(file);
  out.innerHTML=`<p class="scn-hint">Bấm <b>Tự dò khung</b> để trang tự tìm vị trí ô gear trên mọi tỉ lệ màn hình (máy tính, iPhone, Android); chỉ khi tự dò lệch mới kéo khung thủ công: Tên, Lv HS, Skill, UE; 3 khung T ôm huy hiệu tier, 3 khung Lv ôm chữ Lv. và 3 khung G ôm hình món gear, kéo góc dưới-phải để đổi cỡ. Ba tín hiệu đối chiếu lẫn nhau nên khung ôm càng sát, đọc càng chuẩn.</p>
   <div class="scn-cal"><video id="scnVid" src="${url}" muted playsinline></video>
   ${[0,1,2].map(i=>`<div class="scn-box" data-bb="${i}"><span>T${i+1}</span><i></i></div>`).join('')}
   ${[0,1,2].map(i=>`<div class="scn-box" data-lb="${i}"><span>Lv${i+1}</span><i></i></div>`).join('')}
   ${[0,1,2].map(i=>`<div class="scn-box" data-gb="${i}"><span>G${i+1}</span><i></i></div>`).join('')}
   <div class="scn-box" data-cb="0" style="border:3px dashed #ff5a8a;background:rgba(255,90,138,.06);z-index:1"><span style="top:2px;left:6px;color:#ff5a8a">Crop gear</span><i style="background:#ff5a8a"></i></div>
   <div class="scn-box" data-nb="0" style="border-color:#7c5cff"><span style="color:#7c5cff">Tên</span><i></i></div>
   <div class="scn-box" data-vb="0" style="border-color:#7c5cff"><span style="color:#7c5cff">Lv HS</span><i></i></div>
   <div class="scn-box" data-sb="0" style="border-color:#00a3a3"><span style="color:#00a3a3">Skill</span><i></i></div>
   <div class="scn-box" data-ub="0" style="border-color:#00a3a3"><span style="color:#00a3a3">UE</span><i></i></div>
   <div class="scn-box" data-yb="0" style="border-color:#e6a700"><span style="color:#e6a700">Sao vàng</span><i></i></div>
   <div class="scn-box" data-xb="0" style="border-color:#2d69f6"><span style="color:#2d69f6">Sao xanh</span><i></i></div>
   <div class="scn-box" data-mb="0" style="border:3px solid #222;background:rgba(0,0,0,.45);z-index:2"><span style="top:2px;left:6px;color:#fff">Che bond gear</span><i style="background:#222"></i></div></div>
   <input type="range" id="scnTime" min="0" max="100" value="5" aria-label="Chọn khung hình">
   <div class="scn-calbtns"><button type="button" id="scnAutoBtn">Tự dò khung</button>
   <button type="button" id="scnZoomBtn">Phóng to đặt khung</button>
   <button type="button" id="scnGo" class="go">Bắt đầu quét</button>
   <button type="button" id="scnSkip">Bỏ qua khung, quét tự động</button></div>`;
  const vid=document.getElementById('scnVid');
  let BB=LS.get('ba_badgebox')||[0,1,2].map(i=>({x:.533+i*.073,y:.845,w:.050,h:.058}));
  let LB=LS.get('ba_lvbox')||[0,1,2].map(i=>({x:.523+i*.073,y:.770,w:.048,h:.030}));
  let GB=LS.get('ba_iconbox')||[0,1,2].map(i=>({x:.515+i*.073,y:.750,w:.078,h:.170}));
  let CB=[LS.get('ba_cropbox')||{x:.500,y:.740,w:.300,h:.190}];
  let MB=[LS.get('ba_maskbox')||{x:.755,y:.750,w:.078,h:.170}];
  let NB=[LS.get('ba_namebox')||{x:.055,y:.782,w:.305,h:.040}];
  let VB=[LS.get('ba_stulvbox')||{x:.025,y:.825,w:.055,h:.030}];
  let SB=[LS.get('ba_skillbox')||{x:.540,y:.560,w:.325,h:.040}];
  let UB=[LS.get('ba_uebox')||{x:.605,y:.628,w:.055,h:.032}];
  let YB=[LS.get('ba_ystarbox')||{x:.200,y:.785,w:.078,h:.030}];
  let XB=[LS.get('ba_bstarbox')||{x:.826,y:.704,w:.034,h:.032}];
  const boxes=[...out.querySelectorAll('[data-bb]')];
  const lboxes=[...out.querySelectorAll('[data-lb]')];
  const gboxes=[...out.querySelectorAll('[data-gb]')];
  const cboxes=[...out.querySelectorAll('[data-cb]')];
  const mboxes=[...out.querySelectorAll('[data-mb]')];
  const nboxes=[...out.querySelectorAll('[data-nb]')];
  const vboxes=[...out.querySelectorAll('[data-vb]')];
  const sboxes=[...out.querySelectorAll('[data-sb]')];
  const uboxes=[...out.querySelectorAll('[data-ub]')];
  const yboxes=[...out.querySelectorAll('[data-yb]')];
  const xboxes=[...out.querySelectorAll('[data-xb]')];
  const draw=()=>{boxes.forEach((box,i)=>{const B=BB[i];
   box.style.left=B.x*100+'%';box.style.top=B.y*100+'%';
   box.style.width=B.w*100+'%';box.style.height=B.h*100+'%';});
   lboxes.forEach((box,i)=>{const B=LB[i];
   box.style.left=B.x*100+'%';box.style.top=B.y*100+'%';
   box.style.width=B.w*100+'%';box.style.height=B.h*100+'%';});
   gboxes.forEach((box,i)=>{const B=GB[i];
   box.style.left=B.x*100+'%';box.style.top=B.y*100+'%';
   box.style.width=B.w*100+'%';box.style.height=B.h*100+'%';});
   cboxes.forEach((box,i)=>{const B=CB[i];
   box.style.left=B.x*100+'%';box.style.top=B.y*100+'%';
   box.style.width=B.w*100+'%';box.style.height=B.h*100+'%';});
   mboxes.forEach((box,i)=>{const B=MB[i];
   box.style.left=B.x*100+'%';box.style.top=B.y*100+'%';
   box.style.width=B.w*100+'%';box.style.height=B.h*100+'%';});};
  const draw2=(els,arr)=>els.forEach((box,i)=>{const B=arr[i];
   box.style.left=B.x*100+'%';box.style.top=B.y*100+'%';
   box.style.width=B.w*100+'%';box.style.height=B.h*100+'%';});
  const drawAll=()=>{draw();draw2(nboxes,NB);draw2(vboxes,VB);draw2(sboxes,SB);draw2(uboxes,UB);draw2(yboxes,YB);draw2(xboxes,XB);};
  drawAll();
  // scan51: manual boxes are remembered per aspect ratio, so a 16:9 desktop recording and a
  // 19.5:9 phone recording each keep their own fine-tuned frame instead of fighting over one.
  const boxesKey=()=>vid.videoWidth&&vid.videoHeight?(vid.videoWidth/vid.videoHeight).toFixed(2):'';
  const savedBoxes=LS.get('ba_boxes51',{});
  vid.addEventListener('loadedmetadata',()=>{
   const S=savedBoxes[boxesKey()];
   if(S){const put=(arr,src)=>{if(!Array.isArray(src))return;
    src.forEach((b,i)=>{if(arr[i]&&b)Object.assign(arr[i],b);});};
    put(BB,S.badge);put(LB,S.lv);put(GB,S.icon);put(CB,S.crop);put(MB,S.mask);
    put(NB,S.name);put(VB,S.stulv);put(SB,S.skill);put(UB,S.ue);put(YB,S.ystar);put(XB,S.bstar);
    drawAll();}
   vid.currentTime=Math.min(1,vid.duration*.05);});
  document.getElementById('scnTime').addEventListener('input',e=>{
   if(vid.duration)vid.currentTime=vid.duration*e.target.value/100;});
  const drag=(box,arr,i)=>box.addEventListener('pointerdown',e=>{
   e.preventDefault();const resize=e.target.tagName==='I';
   const r=box.parentElement.getBoundingClientRect();
   const sx=e.clientX,sy=e.clientY,B0={...arr[i]};
   const mv=ev=>{const dx=(ev.clientX-sx)/r.width,dy=(ev.clientY-sy)/r.height;
    if(resize){arr[i].w=Math.max(.015,B0.w+dx);arr[i].h=Math.max(.015,B0.h+dy);}
    else{arr[i].x=Math.min(.97,B0.x+dx);arr[i].y=Math.min(.97,B0.y+dy);}
    drawAll();};
   const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);};
   addEventListener('pointermove',mv);addEventListener('pointerup',up);});
  boxes.forEach((box,i)=>drag(box,BB,i));
  lboxes.forEach((box,i)=>drag(box,LB,i));
  gboxes.forEach((box,i)=>drag(box,GB,i));
  cboxes.forEach((box,i)=>drag(box,CB,i));
  mboxes.forEach((box,i)=>drag(box,MB,i));
  nboxes.forEach((box,i)=>drag(box,NB,i));
  vboxes.forEach((box,i)=>drag(box,VB,i));
  sboxes.forEach((box,i)=>drag(box,SB,i));
  uboxes.forEach((box,i)=>drag(box,UB,i));
  yboxes.forEach((box,i)=>drag(box,YB,i));
  xboxes.forEach((box,i)=>drag(box,XB,i));
  const calEl=out.querySelector('.scn-cal');
  let zoomOrigin={x:65,y:80};
  const applyZoom=()=>{calEl.style.transformOrigin=zoomOrigin.x+'% '+zoomOrigin.y+'%';};
  applyZoom();
  // scan51: zero-config anchoring. Run landmark detection on the current frame and move every
  // box onto the detected equipment row; manual dragging stays available as fine-tuning.
  document.getElementById('scnAutoBtn').addEventListener('click',async e=>{
   const btn=e.currentTarget;btn.disabled=true;
   const old=out.querySelector('.scn-hint').textContent;
   out.querySelector('.scn-hint').textContent='Đang dò vị trí ô gear trên khung hình…';
   await new Promise(res=>{if(vid.readyState>=2)res();
    else vid.addEventListener('loadeddata',res,{once:true});});
   const A=detectAnchor(vid);
   if(A){BB=A.badge;LB=A.lv;GB=A.icon;CB=A.crop;NB=A.name;VB=A.stulv;SB=A.skill;UB=A.ue;
    YB=A.ystar;XB=A.bstar;drawAll();
    out.querySelector('.scn-hint').textContent=
     `Đã dò khung: nhịp ô gear ${Math.round(A.conf.pitch*1000)/10}% bề ngang, lệch chuẩn ${Math.round(A.conf.pen*100)}%. Kiểm tra khung rồi bấm Bắt đầu quét, hoặc kéo chỉnh nếu cần.`;}
   else out.querySelector('.scn-hint').textContent=old+' (Không dò được khung: '+(anchorWhy||'không rõ lý do')+'. Hãy kéo chọn khung thủ công.)';
   btn.disabled=false;});
  document.getElementById('scnZoomBtn').addEventListener('click',e=>{
   calEl.classList.toggle('zoom');
   e.target.textContent=calEl.classList.contains('zoom')?'Thu nhỏ lại':'Phóng to đặt khung';});
  // pan the zoomed view: left-drag on empty frame area moves the zoom center anywhere
  calEl.addEventListener('pointerdown',e=>{
   if(!calEl.classList.contains('zoom')||e.target.closest('.scn-box'))return;
   e.preventDefault();const r=calEl.getBoundingClientRect();
   const sx=e.clientX,sy=e.clientY,o0={...zoomOrigin};
   const mv=ev=>{zoomOrigin.x=Math.max(0,Math.min(100,o0.x-(ev.clientX-sx)/r.width*100));
    zoomOrigin.y=Math.max(0,Math.min(100,o0.y-(ev.clientY-sy)/r.height*100));applyZoom();};
   const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);};
   addEventListener('pointermove',mv);addEventListener('pointerup',up);});
  // wheel zoom 1x-3x around cursor
  let zoomScale=1.8;
  calEl.addEventListener('wheel',e=>{
   if(!calEl.classList.contains('zoom'))return;e.preventDefault();
   zoomScale=Math.max(1.2,Math.min(3,zoomScale+(e.deltaY<0?.2:-.2)));
   calEl.style.transform='scale('+zoomScale+')';},{passive:false});
  document.getElementById('scnGo').addEventListener('click',()=>{
   BADGEBOX=BB;LVBOX=LB;ICONBOX=GB;CROPBOX=CB[0];MASKBOX=MB[0];NAMEBOX=NB[0];STULVBOX=VB[0];SKILLBOX=SB[0];UEBOX=UB[0];YSTARBOX=YB[0];BSTARBOX=XB[0];GEARBOX=null;
   // remember these boxes for this aspect ratio (scan51)
   const k=boxesKey();if(k){savedBoxes[k]={badge:BB,lv:LB,icon:GB,crop:CB,mask:MB,name:NB,
    stulv:VB,skill:SB,ue:UB,ystar:YB,bstar:XB};LS.set('ba_boxes51',savedBoxes);}
   LS.set('ba_badgebox',BB);LS.set('ba_lvbox',LB);LS.set('ba_iconbox',GB);LS.set('ba_cropbox',CB[0]);LS.set('ba_maskbox',MB[0]);LS.set('ba_namebox',NB[0]);LS.set('ba_stulvbox',VB[0]);LS.set('ba_skillbox',SB[0]);LS.set('ba_uebox',UB[0]);LS.set('ba_ystarbox',YB[0]);LS.set('ba_bstarbox',XB[0]);URL.revokeObjectURL(url);scanRun(file);});
  document.getElementById('scnSkip').addEventListener('click',()=>{
   BADGEBOX=null;LVBOX=null;ICONBOX=null;CROPBOX=null;MASKBOX=null;NAMEBOX=null;STULVBOX=null;SKILLBOX=null;UEBOX=null;YSTARBOX=null;BSTARBOX=null;GEARBOX=null;URL.revokeObjectURL(url);scanRun(file);});}

 // scan14: whole-badge ZNCC on luma+red feature map. Templates keep natural aspect at
 // height 24 (T10 is wider), patch from video is downscaled to the same height, never upscaled.
 // scan51: white-template vs dark-pill mismatch fixed by ink normalisation. Each feature map is
 // contrast-stretched before ZNCC, and the badge's ink-run width is measured to separate T10 from T8/T9.
 const badgeTpl={};
 const featMap=(p,inkDark)=>{const m=new Float32Array(p.length/4);let mn=1e9,mx=-1e9;
  for(let i=0,j=0;i<p.length;i+=4,j++){
   const y=.299*p[i]+.587*p[i+1]+.114*p[i+2];
   m[j]=.65*y+.35*p[i];
   if(m[j]<mn)mn=m[j];if(m[j]>mx)mx=m[j];}
  const sp=mx-mn||1;
  for(let j=0;j<m.length;j++)m[j]=inkDark?255-(m[j]-mn)/sp*255:(m[j]-mn)/sp*255;
  return m;};
 const badgeLoad=async()=>{
  const tc=document.createElement('canvas'),tx=tc.getContext('2d',{willReadFrequently:true});
  await Promise.all(Array.from({length:10},(_,i)=>i+1).map(t=>new Promise(res=>{
   const im=new Image();
   im.onload=()=>{const w=Math.max(12,Math.round(24*im.width/im.height))+6;
    tc.width=w;tc.height=30;tx.fillStyle='#fff';tx.fillRect(0,0,w,30);
    tx.drawImage(im,3,3,w-6,24);
    badgeTpl[t]={w,h:30,ar:(w-6)/24,map:featMap(tx.getImageData(0,0,w,30).data,true)};res();};
   im.onerror=res;im.src=`Icons/badge-tier/t${t}.webp`;})));};
 let lastBadgePatch=null,lastBadgeWide=0,lastBadgeGlyph=0;
 const badgeWhole=(vid,W,H,slot,cv,cx)=>{
  const BB=BADGEBOX&&BADGEBOX[slot];
  const bx=Math.round((BB?BB.x:.540+slot*.073)*W),by=Math.round((BB?BB.y:.852)*H);
  const bw=Math.round((BB?BB.w*1.25:.042)*W),bh=Math.round((BB?BB.h:.040)*H);
  cv.width=48;cv.height=24;cx.drawImage(vid,bx,by,bw,bh,0,0,48,24);
  const patch=featMap(cx.getImageData(0,0,48,24).data,false); // video pill = bright ink on dark
  lastBadgePatch=patch;
  // scan52: T10 geometry. "T10" leaves three separate ink groups in the crop while "T8"/"T9"
  // leave two, so the group count separates 8/9/10 without trusting ZNCC (which was wrong on
  // 150/150 desktop slots). The widest ink run stays as a secondary hint.
  {let run=0,mx=0;const col=[];
   for(let j=6;j<18;j++){let a=-1,b2=-1;
    for(let i=0;i<48;i++){const v=patch[j*48+i];if(v>150){if(a<0)a=i;b2=i;col[i]=(col[i]||0)+1;}}
    if(a>=0){run=b2-a+1;if(run>mx)mx=run;}}
   let groups=0,blank=99;
   for(let i=0;i<48;i++){if(col[i]){if(blank>=2)groups++;blank=0;}else blank++;}
   lastBadgeWide=mx/48;lastBadgeGlyph=Math.min(4,groups);}
  const scores={};
  for(let t=1;t<=10;t++){const tp=badgeTpl[t];if(!tp){scores[t]=-1;continue;}
   let bs=-1;
   for(let oy=-1;oy<=1;oy++)for(let ox=-2;ox<=6;ox++){
    let sp=0,st=0,cnt=0;
    for(let j=0;j<tp.h;j++){const py=j+oy;if(py<0||py>=24)continue;
     for(let i=0;i<tp.w;i++){const px=i+ox;if(px<0||px>=48)continue;
      sp+=patch[py*48+px];st+=tp.map[j*tp.w+i];cnt++;}}
    if(cnt<tp.w*tp.h*.7)continue;
    const mp=sp/cnt,mt=st/cnt;let num=0,dp2=0,dt2=0;
    for(let j=0;j<tp.h;j++){const py=j+oy;if(py<0||py>=24)continue;
     for(let i=0;i<tp.w;i++){const px=i+ox;if(px<0||px>=48)continue;
      const dp=patch[py*48+px]-mp,dt=tp.map[j*tp.w+i]-mt;
      num+=dp*dt;dp2+=dp*dp;dt2+=dt*dt;}}
    const den=Math.sqrt(dp2*dt2),sc=den?num/den:0;
    if(sc>bs)bs=sc;}
   scores[t]=bs;}
  // learned dark-pill patches (IndexedDB, loaded once per scan into badgeLearn)
  for(let t=1;t<=10;t++)for(const m of badgeLearn[t]||[]){
   let sp=0,st=0;const n=Math.min(patch.length,m.length);
   for(let j=0;j<n;j++){sp+=patch[j];st+=m[j];}
   const mp=sp/n,mt=st/n;let num=0,dp2=0,dt2=0;
   for(let j=0;j<n;j++){const dp=patch[j]-mp,dt=m[j]-mt;
    num+=dp*dt;dp2+=dp*dp;dt2+=dt*dt;}
   const den=Math.sqrt(dp2*dt2),sc=den?num/den:0;
   if(sc>scores[t])scores[t]=sc;}
  return scores;};

 // scan19: deskewed digit signal. Blue-ink mask, cut the T (45% left), shear-correct
 // the ~13.5 degree slant, normalize the digit alone to 24x28, ZNCC vs templates
 // built the same way from Icons/badge-tier/.
 const digitTpl={};
 const blueDigit=(data,w,h)=>{
  const blue=new Float32Array(w*h);let mx=0;
  for(let j=0;j<w*h;j++){const r=data[j*4],g=data[j*4+1],b=data[j*4+2];
   const s=Math.max(0,b-.55*r-.45*g);blue[j]=s;if(s>mx)mx=s;}
  if(mx<35)return null;
  const th=mx*.38;let minX=w,maxX=0,minY=h,maxY=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(blue[y*w+x]>=th){
   if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;}
  const pw=maxX-minX+1,ph=maxY-minY+1;
  if(pw<12||ph<8)return null;
  const dx0=minX+pw*.45,dx1=maxX-pw*.11,dy0=minY+ph*.15,dy1=maxY-ph*.15;
  const dw=dx1-dx0,dh=dy1-dy0;if(dw<4||dh<5)return null;
  const out=new Float32Array(24*28),cxS=(dx0+dx1)/2,cyS=(dy0+dy1)/2;
  const sxS=dw/24,syS=dh/28;
  for(let dy=0;dy<28;dy++){
   const sy=cyS+(dy-13.5)*syS,skew=-.24*(dy-13.5)*syS;
   for(let dx=0;dx<24;dx++){
    const sx=cxS+(dx-11.5)*sxS+skew;
    const x0=Math.floor(sx),y0=Math.floor(sy);
    if(x0<0||y0<0||x0>=w-1||y0>=h-1){out[dy*24+dx]=0;continue;}
    const fx=sx-x0,fy=sy-y0,i=y0*w+x0;
    out[dy*24+dx]=(blue[i]*(1-fx)+blue[i+1]*fx)*(1-fy)+
     (blue[i+w]*(1-fx)+blue[i+w+1]*fx)*fy;}}
  return out;};
 const digitLoad=async()=>{
  const tc=document.createElement('canvas'),tx=tc.getContext('2d',{willReadFrequently:true});
  await Promise.all(Array.from({length:10},(_,i)=>i+1).map(t=>new Promise(res=>{
   const im=new Image();
   im.onload=()=>{tc.width=im.width*3;tc.height=im.height*3;
    tx.fillStyle='#fff';tx.fillRect(0,0,tc.width,tc.height);
    tx.drawImage(im,0,0,tc.width,tc.height);
    digitTpl[t]=blueDigit(tx.getImageData(0,0,tc.width,tc.height).data,tc.width,tc.height);
    res();};
   im.onerror=res;im.src=`Icons/badge-tier/t${t}.webp`;})));};
 const digitScore=(vid,W,H,slot,cv,cx)=>{
  const BB=BADGEBOX&&BADGEBOX[slot];
  const bx=Math.round((BB?BB.x:.533+slot*.073)*W),by=Math.round((BB?BB.y:.845)*H);
  const bw=Math.round((BB?BB.w:.050)*W),bh=Math.round((BB?BB.h:.058)*H);
  cv.width=bw;cv.height=bh;cx.drawImage(vid,bx,by,bw,bh,0,0,bw,bh);
  const vec=blueDigit(cx.getImageData(0,0,bw,bh).data,bw,bh);
  if(!vec)return null;
  const scores={};
  for(let t=1;t<=10;t++){const tp=digitTpl[t];if(!tp){scores[t]=-1;continue;}
   let sp=0,st=0;for(let j=0;j<vec.length;j++){sp+=vec[j];st+=tp[j];}
   const mp=sp/vec.length,mt=st/vec.length;let num=0,dp2=0,dt2=0;
   for(let j=0;j<vec.length;j++){const dp=vec[j]-mp,dt=tp[j]-mt;
    num+=dp*dt;dp2+=dp*dp;dt2+=dt*dt;}
   const den=Math.sqrt(dp2*dt2);scores[t]=den?num/den:-1;}
  return scores;};
 // ===== scan51: cross-platform auto-anchor ==========================================
 // Detect the equipment row on one calibration frame by clustering cyan tier-badge ink
 // (the T1-T10 pill text is cyan on every device), then map the desktop-tuned boxes through
 // the detected translation + uniform scale. Returns null when confidence is low; callers
 // then fall back to the proportional desktop ratios. Manual boxes always win.
 let anchorWhy='';
  const anchorFail=r=>{anchorWhy=r;if(window.console)try{console.info('[anchor] '+r);}catch(_){}return null;};
  const detectAnchor=vid=>{
  anchorWhy='';
  const sw=400,sh=Math.max(120,Math.round(sw*vid.videoHeight/vid.videoWidth));
  const cA=document.createElement('canvas');cA.width=sw;cA.height=sh;
  const xA=cA.getContext('2d',{willReadFrequently:true});xA.drawImage(vid,0,0,sw,sh);
  const p=xA.getImageData(0,0,sw,sh).data;
  const cyan=o=>{const r=p[o],g=p[o+1],b=p[o+2];return b>125&&b-r>45&&g>90&&b+g>r+120;};
  const x0=Math.floor(sw*.38),x1=Math.floor(sw*.88),y0=Math.floor(sh*.58),y1=Math.floor(sh*.97);
  let bestRow=-1,bestC=0;
  for(let y=y0;y<y1;y++){let c=0;for(let x=x0;x<x1;x++)if(cyan((y*sw+x)*4))c++;if(c>bestC){bestC=c;bestRow=y;}}
  const by0=Math.max(y0,bestRow-Math.round(sh*.02)),by1=Math.min(y1,bestRow+Math.round(sh*.03));
  const col=new Array(sw).fill(0);
  for(let y=by0;y<by1;y++)for(let x=x0;x<x1;x++)if(cyan((y*sw+x)*4))col[x]++;
  const clusters=[];let s=-1;
  for(let x=x0;x<x1;x++){const on=col[x]>1;
   if(on&&s<0)s=x;else if(!on&&s>=0){if(x-s>=Math.round(sw*.015))clusters.push([s,x-1]);s=-1;}}
  if(s>=0&&s<x1)clusters.push([s,x1-1]);
  if(clusters.length<3)return anchorFail('chỉ thấy '+clusters.length+' cụm cyan trên khung dò');
  let best=null;
  for(let a=0;a+2<clusters.length;a++){
   const C=[clusters[a],clusters[a+1],clusters[a+2]],cs=C.map(c=>(c[0]+c[1])/2);
   const g1=cs[1]-cs[0],g2=cs[2]-cs[1];
   if(g1<sw*.03||g2<sw*.03)continue;
   const pen=Math.abs(g1-g2)/((g1+g2)/2);
   if(!best||pen<best.pen)best={C,pen,cs};
  }
  if(!best)return anchorFail('không tìm được 3 cụm cyan cách đều');
  if(best.pen>.35)return anchorFail('ba cụm cyan lệch nhau '+Math.round(best.pen*100)+'% - khung hình có thể đang che ô gear');
  let top=bestRow,bot=bestRow;
  for(let y=bestRow;y>=y0;y--){let c=0;for(let x=best.C[1][0];x<=best.C[1][1];x++)if(cyan((y*sw+x)*4))c++;if(!c)break;top=y;}
  for(let y=bestRow;y<y1;y++){let c=0;for(let x=best.C[1][0];x<=best.C[1][1];x++)if(cyan((y*sw+x)*4))c++;if(!c)break;bot=y;}
  const badgeH=Math.max(.012,(bot-top+1)/sh);
  const badgeY=(top+bot)/2/sh;
  const rowCenter=best.cs[1]/sw;
  // one pitch of the badge row, measured in normalised X. A phone widens the frame (19.5:9,
  // 20:9) while the game keeps UI size tied to height, so X compresses and Y does not: the
  // Y factor is the X factor corrected by the aspect ratio against the 16:9 reference.
  const ar=(vid.videoWidth||16)/(vid.videoHeight||9);
  const pitch=((best.cs[2]-best.cs[0])/2)/sw;
  const sx=Math.max(.4,Math.min(2.5,pitch/.073)),sy=sx*ar/(16/9);
  const mapX=dx=>rowCenter+(dx-.558)*sx,mapY=dy=>badgeY+(dy-.874)*sy;
  const M=(dx,dy,dw,dh)=>({x:mapX(dx),y:mapY(dy),w:dw*sx,h:dh*sy});
  const badge=best.C.map(([a,b2])=>{const c=(a+b2)/2/sw,bw=Math.max(.035,(b2-a)/sw*1.2);
   return {x:c-bw/2,y:badgeY-badgeH*.65,w:bw,h:badgeH*1.3};});
  if(window.console)try{console.info('[anchor] ok',{clusters:clusters.length,pitch:+pitch.toFixed(4),
    sx:+sx.toFixed(3),sy:+sy.toFixed(3),pen:+best.pen.toFixed(3),ar:+ar.toFixed(3),
    badgeY:+badgeY.toFixed(3),rowCenter:+rowCenter.toFixed(3)});}catch(_){}
  return {badge,icon:[0,1,2].map(i=>M(.515+i*.073,.750,.078,.170)),
   lv:[0,1,2].map(i=>M(.523+i*.073,.770,.048,.030)),
   crop:[M(.500,.740,.300,.190)],name:[M(.055,.782,.305,.040)],
   stulv:[M(.025,.825,.055,.030)],skill:[M(.540,.560,.325,.040)],
   ue:[M(.605,.628,.055,.032)],ystar:[M(.200,.785,.078,.030)],bstar:[M(.826,.704,.034,.032)],
   conf:{pitch,sx,sy,rowCenter,badgeY,ar,pen:best.pen}};
 };
 // gear-level digit templates: render 0-9 bold-italic (the in-game gear font is ~13.5° italic),
 // deskew and normalise to 20x28. Reading "60"/"65"/"70" directly kills the false "70" OCR reads.
 const pixDigit=[];
 const pixNorm=(mask,w,h,x0,y0,x1,y1)=>{
  const OW=20,OH=28,out=new Float32Array(OW*OH),dw=x1-x0+1,dh=y1-y0+1;
  for(let oy=0;oy<OH;oy++)for(let ox=0;ox<OW;ox++){
   const gx=Math.min(x1,Math.floor(x0+ox/OW*dw)),gy=Math.min(y1,Math.floor(y0+oy/OH*dh));
   out[oy*OW+ox]=mask[gy*w+gx];}
  return out;};
 const pixBuild=()=>{
  if(pixDigit.length)return;pixBuild._=1;
  const c=document.createElement('canvas');c.width=24;c.height=34;
  const x=c.getContext('2d',{willReadFrequently:true});
  for(let d=0;d<10;d++){
   x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,24,34);
   x.fillStyle='#fff';x.font='italic 900 30px Arial, Helvetica, sans-serif';
   x.textAlign='center';x.textBaseline='middle';
   x.setTransform(1,0,-.24,1,0,0);x.fillText(String(d),13,18);x.setTransform(1,0,0,1,0,0);
   const data=x.getImageData(0,0,24,34).data,w=24,h=34,m=new Uint8Array(w*h);
   let x0=w,x1=-1,y0=h,y1=-1;
   for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const v=data[(y*w+xx)*4];m[y*w+xx]=v>110?1:0;
    if(m[y*w+xx]){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y;}}
   pixDigit[d]=x1<0?null:pixNorm(m,w,h,x0,y0,x1,y1);
  }};
 // read the gear level straight from the crop: minority-polarity text mask, split glyphs by
 // column gaps, take the last 1-2 glyphs (the number after "Lv."), ZNCC against pixDigit.
 const pixLevel=cv2=>{
  pixBuild();
  const w=cv2.width,h=cv2.height;if(w<10||h<6)return null;
  const d=cv2.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;
  const g=new Float32Array(w*h);let lo=255,hi=0;
  for(let i=0;i<g.length;i++){const y=.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2];g[i]=y;if(y<lo)lo=y;if(y>hi)hi=y;}
  const th=(lo+hi)/2||1;let hiN=0;for(let i=0;i<g.length;i++)if(g[i]>th)hiN++;
  const brightIsText=hiN<=g.length/2,m=new Uint8Array(w*h);
  for(let i=0;i<g.length;i++)m[i]=(brightIsText?g[i]>th:g[i]<th)?1:0;
  const col=new Array(w).fill(0);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(m[y*w+x])col[x]++;
  const thr=Math.max(1,Math.round(h*.08)),runs=[];let s=-1,gap=0;
  for(let x=0;x<w;x++){
   if(col[x]>thr){if(s<0)s=x;gap=0;}
   else if(s>=0){if(++gap>=2){runs.push([s,x-gap]);s=-1;}}}
  if(s>=0)runs.push([s,w-1]);
  const dig=runs.filter(r=>r[1]-r[0]+1>=Math.max(3,Math.round(w*.05)));
  if(!dig.length)return null;
  let str='';
  for(const [rx0,rx1] of dig.slice(-2)){
   let gx0=w,gx1=-1,gy0=h,gy1=-1;
   for(let y=0;y<h;y++)for(let x=rx0;x<=rx1;x++)if(m[y*w+x]){
    if(x<gx0)gx0=x;if(x>gx1)gx1=x;if(y<gy0)gy0=y;if(y>gy1)gy1=y;}
   if(gx1<gx0)continue;
   const vec=pixNorm(m,w,h,gx0,gy0,gx1,gy1);
   let bestD=-1,bestS=-2;
   for(let k=0;k<10;k++){const tp=pixDigit[k];if(!tp)continue;
    let sp=0,st=0;for(let j=0;j<vec.length;j++){sp+=vec[j];st+=tp[j];}
    const mp=sp/vec.length,mt=st/vec.length;let num=0,dp2=0,dt2=0;
    for(let j=0;j<vec.length;j++){const dp=vec[j]-mp,dt=tp[j]-mt;num+=dp*dt;dp2+=dp*dp;dt2+=dt*dt;}
    const den=Math.sqrt(dp2*dt2),sc=den?num/den:-2;
    if(sc>bestS){bestS=sc;bestD=k;}}
   if(bestD>=0&&bestS>.35)str+=bestD;
  }
  const n=+str;
  return str&&Number.isFinite(n)&&n>=25&&n<=70?n:null;
 };
 // slot-3 bond-gear isolation: the 4th (bond) slot's T2 badge sits just past slot 3's right
 // edge. Paint that overlap grey so it cannot pollute slot 3, without disabling slot-3 icon match.
 const bondMaskRect=()=>{
  // slot 4's column sits one pitch to the right of slot 3; its T2 pill overlaps slot 3's
  // lower-right corner. Mask exactly that column, leaving slot 3's own crop intact.
  const IB=(ICONBOX&&ICONBOX[2])||{x:.661,y:.750,w:.078,h:.170};
  return {x:IB.x+IB.w*1.15,y:IB.y,w:IB.w*.95,h:IB.h};
 };
 async function scanRun(file){
  if(SCAN.busy)return;SCAN.busy=true;SCAN.stop=false;
  const prog=document.getElementById('scnProg'),bar=document.getElementById('scnBar'),
        msg=document.getElementById('scnMsg'),out=document.getElementById('scnOut');
  prog.hidden=false;out.innerHTML='';
  const say=(p,t)=>{bar.style.width=Math.round(p*100)+'%';msg.textContent=t;};
  try{
   say(0,'Đang tải bộ đọc chữ…');await Promise.all([scanLoad(),gearIconLoad(),badgeLoad(),digitLoad()]);
   await loadBadgeLearn();
   const worker=await workerGet();
   const vid=document.createElement('video');vid.muted=true;vid.playsInline=true;
   vid.src=URL.createObjectURL(file);
   await new Promise((res,rej)=>{vid.onloadedmetadata=res;vid.onerror=rej;});
   const dur=vid.duration;
   // read in the video's own coordinates: user-dragged boxes are ratios of the raw
   // frame, so any aspect (desktop, iPhone) works once boxes are placed on it.
   const W=vid.videoWidth,H=vid.videoHeight,norm=vid;
   const refreshNorm=()=>{};
   if(!W||!dur||dur>3600)throw new Error('video');
   const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
   // scan51: zero-config auto-anchor. With no manual boxes, read one calibration frame and
   // derive every ROI from the detected equipment row (see detectAnchor). Manual boxes win.
   if(!BADGEBOX&&!ICONBOX){
    say(.02,'Đang tự dò vị trí ô gear…');
    const seek=t=>new Promise(res=>{const h=()=>{vid.removeEventListener('seeked',h);res();};
     vid.addEventListener('seeked',h);setTimeout(res,400);vid.currentTime=t;});
    await seek(Math.min(1,Math.max(.1,dur*.06)));
    const A=detectAnchor(vid);
    if(A){BADGEBOX=A.badge;LVBOX=A.lv;ICONBOX=A.icon;CROPBOX=A.crop[0];NAMEBOX=A.name[0];
     STULVBOX=A.stulv[0];SKILLBOX=A.skill[0];UEBOX=A.ue[0];YSTARBOX=A.ystar[0];BSTARBOX=A.bstar[0];}
     else say(.02,'Không tự dò được khung ('+(anchorWhy||'lý do không rõ')+'). Đang dùng tỉ lệ mặc định của bản desktop.');
   }
   // masks painted on the read canvas before any crop: manual bond mask + auto slot-3 bond overlap
   let ACTIVE_MASKS=[];
   const setMasks=name=>{
    ACTIVE_MASKS=[];
    const bond=(window.BONDGEAR||[]).includes(name.replace(/ \(.*\)$/,''));
    if(bond)ACTIVE_MASKS.push(bondMaskRect());
    if(MASKBOX)ACTIVE_MASKS.push(MASKBOX);
   };
   // crop a relative box, upscale, optional grayscale+threshold (mode: 'inv' white-on-dark, 'bin' dark-on-light, '' plain)
   const crop=(x,y,x2,y2,mode)=>{
    const w=Math.max(8,Math.round((x2-x)*W)),h=Math.max(8,Math.round((y2-y)*H)),k=Math.max(2,Math.round(380/w)),pad=14;
    cv.width=w*k+pad*2;cv.height=h*k+pad*2;cx.imageSmoothingEnabled=true;
    cx.fillStyle=mode==='inv'?'#000':'#fff';cx.fillRect(0,0,cv.width,cv.height);
    cx.drawImage(norm,x*W,y*H,w,h,pad,pad,w*k,h*k);
    for(const Mk of ACTIVE_MASKS){cx.fillStyle='#9ea4ab';
     cx.fillRect(pad+(Mk.x-x)*W*k,pad+(Mk.y-y)*H*k,Mk.w*W*k,Mk.h*H*k);}
    if(mode){const d=cx.getImageData(0,0,cv.width,cv.height),p=d.data;
     for(let i=0;i<p.length;i+=4){let g=.3*p[i]+.59*p[i+1]+.11*p[i+2];if(mode==='inv')g=255-g;
      const v=g>140?255:0;p[i]=p[i+1]=p[i+2]=v;}
     cx.putImageData(d,0,0);}
    return cv;};
   const ocr=async(c,wl)=>{await worker.setParameters({tessedit_char_whitelist:wl,tessedit_pageseg_mode:'7'});
    const {data}=await worker.recognize(c);return data.text.trim();};
   const digits=s=>{const m=String(s).replace(/\D/g,'');return m?+m:null;};
   // count star icons by colour clusters in a relative box (yellow = grade stars, blue = UE stars)
   const stars=(x,y,x2,y2,blue)=>{
    const w=Math.round((x2-x)*W),h=Math.round((y2-y)*H);
    cv.width=w;cv.height=h;cx.drawImage(norm,x*W,y*H,w,h,0,0,w,h);
    const p=cx.getImageData(0,0,w,h).data,col=new Array(w).fill(0);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=(j*w+i)*4,r=p[o],g=p[o+1],b=p[o+2];
     if(blue?(b>170&&g>140&&r<140):(r>200&&g>160&&b<120))col[i]++;}
    let n=0,inRun=false;for(let i=0;i<w;i++){const on=col[i]>h*.18;
     if(on&&!inRun){n++;inRun=true;}else if(!on)inRun=false;}
    return n;};
   // scan2: gear badges OCR poorly (small italic blue text), so each student is read on up to 3 stable
   // frames and every field votes. Gear tier also cross-checks the gear level: a maxed piece sits at its tier cap
   // (T3=30, T4=40, T5=45, T7=55, T9=65, T10=70), and level text votes far more reliably than the T badge.
   // Slot pitch measured on the 2560x1440 recording: badges at x .537/.610/.682 (scan1 used .08 steps
   // and drifted off the badge from slot 2 on - that was the messy gear).

   // gear tier by template matching the badge digit (blue mask, 36x48). Templates for 2/5/7/8/9 are
   // harvested from a real recording; gear-level inference below backs up any weak template match. Badge OCR alone was patternless (8->3, 9->0, 9->7).
   const SCAN_TPL={2:'00000000e00000000f000000007000000003000000001000000000ff01fe000ff83fe000ff9fff800ffffffe00ffffffe00ffffffe00ffffffe00ffffffe00007c3fe0000381fe0000103fe0000003fe0000001fe0000003f80000007f80000007f8000000ff0000001fc0000003f80000007f8000001ff8000001ff0000001fe000000ffc000100ff0000301ff0000303ff0000307f8000030ff8000031ffffc0033ffffe0067ffffe00e7ffffe00c7ffffe00c7ffffc01c7ffff80380000000700000000e00000000e0000000700000000f00000000e00',5:'00000000e00000000f000000007000000003000000003000000003ff1fffe00ffbfffe00ffffffe00ffffffe00ffffffe00ffffffe00ffffffc00ffffff80000fe0000000fe0000000fe0000001fe0000003ff8000001ffc000001fff800003fffc00007fffe00007ffff00007ffff00007ffff00002ffff0000000ff0000000ff0000000ff0000000ff0000000ff0030000ff0030000fe0031807fe0031ffffe0033ffff80067ffff800e7ffff800c7fffe000c3fffc001c1fff8003800e0000700040000e00000000e00000007c0000000f80000000e00',7:'0000c0000000000000000000004fffffffc6ffffffff000000007c00000007e00000000e000000007000000003000000003000000003fffffff80fffffffc0fffffffc0fffffff80fffffff00fffffff00fffffff0000001fe0000001fe0000007fc0000007f8000000ff0000000ff0000000fe0000001fe0000007f80000007f8000000ff8000001ff0000001fe0000001fc0000007f80001007f8000300ff0000300ff0000301fe0000603fe0000607f80000e07f80000c07f80001c07f0000380000000700000000e00000003c0000000f00000000e00',8:'00000000e00000000f000000007000000003000000003000000003ff01fe000ff83fe000ffcfff800ffffffe00ffffffe00ffffffe00ffffffe00ffffffe0000fe0fe0000fe1fe0000fe3fe0000fe1fc0000ff3f80000ff7f80000ffff00000ffff000007ffe000007ffc000007ff800000fff800007ffff00007ffff00007fcff0000ff8ff0000fe0ff0001fe07f0033fe07f0031f80ff0033f80ff0031fffff0033ffffe0063ffffc00e1ffff800c0ffff000c07ffe001c07ffe0038007c000700038000e00000000e00000007c0000000f80000000e00',9:'00000000e00000000f000000007000000003000000003000000003ff00f8000ff81fc000ffcfff000ffffff800ffffffc00ffffffe00ffffffe00ffffffe0003fe3fe0001fc1fe0003f83fe0007f81fe0007fc3fe0007f81fe0007fc1fe0007f83fe0007fc7fe0007ffffc0007ffff80007ffff80003ffffc0001ffff80001ffff00001ff7f00000007f0000000fe0030001fe0030003fe0030007fc0030ffff80030ffff00060fffe000e1fffe000e3fff8000e3ffe0001c1ffe000380700000700200000e00000000e00000007c0000000f80000000f00',6:'00000000e00000000f000000007000000003000000003000000003ff801fe00ffc03fe00ff81ffe00ff8fffe00ff0fffe00ff1fffe00ff3fffc00ff7fff80000ff0000000ff0000000fe0000001fc0000001f9f800003f9fc00007fffe00007fffe00007ffff00007ffff80007ffffc000ffeff8000ffc7f8000ff07fc000ff07fc000ff07f8000fe07f0000fe07f0030fe0ff0030fe0ff0030ff1fe0070ffffe0070ffffe0070ffffc00e0ffff800c07fff000c03ffc001c01ff80038007c000700038000e00000000e00000007c0000001f80000003e00',4:'00000000e00000000f000000007000000003000000001000000001ffc007c00ffc00fe00ffc01fe00ffc03fe00ffc03fc00ff807fc00ff80ffc00ff81ffc00c003ffc008007ff8008007ff800000fff800001fff800003fff800007fff800007fff000007e7e00000fe7e00001fcfe00003f9fe00007f1fe00007f1ff0000fffffc001fffffc003fffffc003fffffc013fffffc033fffff8013fffff8011fffff0030003f80070007f800e0007f800c0007f800c0007f001c0007e00380000000700000000700000000e00000003c0000001f80000001e00',1:'00000000e00000000f000000007000000003000000001000000001ffc01f000ffc01f800ffc07f800ffc0ff800ffc1ff800ff87ff800ff8fff000ff9ffe000c07ffe00080fffe00080fffe000007ffe000007ffe0000079fe0000001fc0000001fc0000003fc0000003fc0000003fc0000003f80000003f80000003f80000007f80000007f80000007f80000007f00010007e00030007e0001000fe0001001fe0003001fe0007001fc000e001fc000c001fc000c003fc001c003fc00380000000700000000700000000e00000003c0000001f80000001e00',10:'00000000700000000700000000300000000100000000100000000000f007c0000f007c0083f01ff008ff07ff808ff07ff801ff0fff803ff0fff803fe0fff80ffe1f8fc0ffe1f8fc0ffe1f0fc0ffe3f0fc0ffe3f0fc0e7c3e0f8007c3e0f800fc7e0f800fc7e0f800fc7c1f800fc7c1f800fc7c1f800fcfc1f800f8fc1f801f8fc1f001f8fc3f001f8fc3f001f0fc3e001f0fc7e001f0fc7e003f0fcfc013f0fffc013f0fffc013f07ff8033f07ff8033e07ff0063e03fe0043e03fe0040000600080000600380000000300000000600000001e00000001c0',3:'00000000e00000000f000000007000000003000000001000000001ffc3fe000ffe3ff000ffffffc00ffffffe00ffffffe00ffffffe00ffffffe00ffffffe00c0381fe0080181fe0080001fe0000001fc0000003fc0000003fc00000fff800001fff000003ffc000003ffc000003ffc000003ffe000003fff000003fff80000007f80000007f80000007f80000007f80100007f8030000ff8013c01fe0013ffffe0033ffffe0073ffffc00e3ffffc00c3ffff800c3fffe001c1fffc003800f80007000f0000700000000e00000003c0000001f80000001e00'};
   const tplInk={};for(const d in SCAN_TPL){const h=SCAN_TPL[d],ink=[];
    for(let i=0;i<36*48;i++)if((parseInt(h[i>>2],16)>>(3-(i&3)))&1)ink.push(i);
    tplInk[d]=ink;}
   const gearDigit=i=>{
    const BB=BADGEBOX&&BADGEBOX[i];
    const bx=Math.round((BB?BB.x:.533+i*.073)*W),by=Math.round((BB?BB.y:.848)*H),
     bw=Math.round((BB?BB.w:.046)*W),bh=Math.round((BB?BB.h:.054)*H);
    cv.width=bw;cv.height=bh;cx.drawImage(vid,bx,by,bw,bh,0,0,bw,bh);
    const p=cx.getImageData(0,0,bw,bh).data,m=new Uint8Array(bw*bh);
    for(let i=0;i<m.length;i++){const r=p[i*4],g=p[i*4+1],bl=p[i*4+2];
     m[i]=bl>125&&r<115&&g>75&&g<205?1:0;}
    const col=new Array(bw).fill(0),row=new Array(bh).fill(0);
    for(let j=0;j<bh;j++)for(let i=0;i<bw;i++)if(m[j*bw+i]){col[i]++;row[j]++;}
    let x0=0,x1=bw-1,y0=0,y1=bh-1;
    while(x0<bw&&col[x0]<=4)x0++;while(x1>0&&col[x1]<=4)x1--;
    while(y0<bh&&row[y0]<=4)y0++;while(y1>0&&row[y1]<=4)y1--;
    if(x1-x0<10||y1-y0<10)return null;
    const iw=x1-x0-5,ih=y1-y0-4,dx0=x0+3+Math.floor(iw*.42);
    // digit bbox inside the right part of the badge interior
    let dMinX=1e9,dMaxX=-1,dMinY=1e9,dMaxY=-1;
    for(let j=y0+3;j<y1-2;j++)for(let i=dx0;i<x1-2;i++)if(m[j*bw+i]){
     if(i<dMinX)dMinX=i;if(i>dMaxX)dMaxX=i;if(j<dMinY)dMinY=j;if(j>dMaxY)dMaxY=j;}
    if(dMaxX<0)return null;
    const dw=dMaxX-dMinX+1,dh=dMaxY-dMinY+1,dm=new Uint8Array(36*48);
    for(let j=0;j<48;j++)for(let i=0;i<36;i++){
     const ax=dMinX+i*dw/36,bx2=dMinX+(i+1)*dw/36,ay=dMinY+j*dh/48,by2=dMinY+(j+1)*dh/48;
     let sum=0,cnt=0;
     for(let sy=Math.floor(ay);sy<Math.ceil(by2);sy++)for(let sx=Math.floor(ax);sx<Math.ceil(bx2);sx++){
      if(sx>=0&&sx<bw&&sy>=0&&sy<bh){sum+=m[sy*bw+sx];cnt++;}}
     dm[j*36+i]=cnt&&sum/cnt>.35?1:0;}
    const inkSet=new Set();for(let i=0;i<dm.length;i++)if(dm[i])inkSet.add(i);
    const scores={};
    for(const d in tplInk){const ink=tplInk[d];let bs=0;
     for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){let inter=0;
      for(const p of ink){const j=(p/36|0)+dy,i=p%36+dx;
       if(j>=0&&j<48&&i>=0&&i<36&&inkSet.has(j*36+i))inter++;}
      const sc=inter/Math.max(inkSet.size+ink.length-inter,1);if(sc>bs)bs=sc;}
     scores[d]=bs;}
    if(dw/dh<.95)scores[10]=0;
    return scores;};
   const found=new Map();let lastName=null,seenRun=0,cur=null;
   const vote=(bag,v)=>{if(v!=null&&v!==0)bag[v]=(bag[v]||0)+1;};
   const win=bag=>{const e=Object.entries(bag).sort((a,b)=>b[1]-a[1])[0];return e?+e[0]:null;};
   // scan52: edge energy of a crop. Used to keep only crisp per-frame gear-level reads:
   // motion blur is what turns "65" into the false "70" that pushed T9 gear up to T10.
   const sharpOf=cv2=>{
    const w=cv2.width,h=cv2.height;if(w<8||h<6)return 0;
    const d=cv2.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;
    let s=0,n=0;
    for(let y=0;y<h;y++)for(let x=0;x<w-1;x++){
     const i=(y*w+x)*4,j=i+4;
     s+=Math.abs(.299*d[i]+.587*d[i+1]+.114*d[i+2]-(.299*d[j]+.587*d[j+1]+.114*d[j+2]));n++;}
    return n?s/n:0;};
   // scan52: gear level per sharp frame, median over time. A single blurred read (the usual
   // false "70") cannot own the tier any more: it is an outlier unless the median agrees with it.
   const glMedian=(a,q)=>{
    if(!a||!a.length)return null;
    let v=a;
    if(q&&q.length===a.length){
     const mx=Math.max(...q);
     // keep only reads from frames at least 70% as crisp as the crispest seen for this slot
     if(mx>0){const top=a.filter((_,i)=>q[i]>=mx*.7);if(top.length)v=top;}
    }
    const s=v.slice().sort((x,y)=>x-y),n=s.length,med=s[n>>1];
    const near=s.filter(x=>Math.abs(x-med)<=5).length;
    if(n>=3&&near*2<n)return null; // reads contradict each other, no majority value
    if(n>=2&&near<2)return null;   // two frames, two different numbers: nothing learned
    return med;};
   const finish=()=>{if(!cur||found.has(cur.n))return;
    const k=cur.k.map((b,i)=>win(b)??(i?10:5));
    const g=[0,1,2].map(i=>{
     // badge OCR errors are patternless (8->3, 9->0, 9->7), so a badge value needs 2+ votes to count;
     // gear level votes are steadier, and a maxed piece sits at a multiple of 5
     const bEnt=Object.entries(cur.g[i]).sort((a,b)=>b[1]-a[1]);
     let badge=bEnt.length&&bEnt[0][1]>=.5&&(!bEnt[1]||bEnt[0][1]>bEnt[1][1]*1.15)?+bEnt[0][0]:null;
     // scan52: modal number of ink groups in the badge crop - 2 for "T8"/"T9", 3 for "T10".
     const bgEnt=Object.entries(cur.bg[i]).filter(e=>+e[0]>=2).sort((a,b)=>b[1]-a[1]);
     const glyphs=bgEnt.length&&(!bgEnt[1]||bgEnt[0][1]>=bgEnt[1][1])?+bgEnt[0][0]:0;
     // scan51: a T10 badge must be physically wider than a single digit; a narrow ink run in
     // the pill crop is a mis-read of T8/T9 and is dropped rather than trusted.
     if(badge===10&&(cur.bw[i]||0)<.5&&glyphs<3)badge=null;
     // scan52: gear level comes from the median of the per-frame readings, not from the vote bag.
     // One blurred frame reading "70" is an outlier and cannot own the tier on its own.
     const glMed=glMedian(cur.gls[i],cur.glq[i]);
     const lvBag={};Object.entries(cur.gl[i]).forEach(([v,c])=>{if(+v%5===0)lvBag[v]=c;});
     const lv=glMed??win(lvBag)??win(cur.gl[i]);
     const CAP={10:1,20:2,30:3,40:4,45:5,50:6,55:7,60:8,65:9,70:10};
     const MAXL={1:10,2:20,3:30,4:40,5:45,6:50,7:55,8:60,9:65,10:70};
     const lvVotes=lv?cur.gl[i][lv]||0:0;
     const stuLv=win(cur.lv);
     const tot={},allowed={};
     for(let t=1;t<=10;t++){
      // scan51: hard-prune impossible tiers before scoring badges/icons. A tier whose level
      // cap is below the read gear level, or above the student level (T8+), cannot exist.
      if((lv&&lvVotes>=2&&MAXL[t]<lv)||(stuLv&&MAXL[t]>stuLv&&t>=8)){tot[t]=-9;continue;}
      allowed[t]=1;
      let sc=0;
      if(CAP[lv]===t)sc+=2.2;
      if(badge===t)sc+=1.2;
      // scan52: the badge ZNCC argmax was wrong on 150/150 desktop slots, so it no longer votes.
      // What survives on the pill is geometry: "T10" splits into three ink groups where "T8"
      // and "T9" give two, so the group count is what separates 8/9/10 now.
      if(glyphs>=3)sc+=t===10?.9:(t>=8?-.25:0);
      else if(glyphs===2&&t===10)sc-=.6;
      sc+=(cur.dg[i][t]||0)/Math.max(1,cur.caps)*1.1;
      if(cur.gi[i])sc+=Math.max(0,cur.gi[i][t]/Math.min(3,Math.max(1,cur.caps)))*(BADGEBOX?.8:2.4);
      tot[t]=sc;}
     const rank=Object.entries(tot).sort((x,y)=>y[1]-x[1]);
     cur.gu=cur.gu||[];
     // scan20: a consistent gear level sitting exactly at a tier cap decides the tier.
     // Most worn gear is maxed, and level text votes far more reliably than the badge.
     // Only overridden when badge digit and gear icon both point at another tier.
     // scan22: three signals vote together - gear level at cap, badge digit, gear icon.
     // Any tier named by at least two of the three is decided outright.
     const giTop=cur.gi[i]?+Object.entries(cur.gi[i]).sort((x,y)=>y[1]-x[1])[0][0]:null;
     const votes={};
     if(lv&&lvVotes>=2&&CAP[lv]&&allowed[CAP[lv]])votes[CAP[lv]]=(votes[CAP[lv]]||0)+1;
     if(badge&&allowed[badge])votes[badge]=(votes[badge]||0)+1;
     if(giTop&&allowed[giTop])votes[giTop]=(votes[giTop]||0)+1;
     const agreed=Object.entries(votes).find(([t,c])=>c>=2&&allowed[+t]);
     if(agreed){cur.gu[i]=null;return +agreed[0];}
     if(lv&&lvVotes>=2&&CAP[lv]&&CAP[lv]<=7){cur.gu[i]=null;return CAP[lv];}
     if(rank[0][1]-rank[1][1]<.5){
      const cand=new Set(rank.slice(0,3).map(r=>+r[0]));
      // scan52: the ZNCC argmax no longer contributes a candidate - it never matched on desktop.
      // Geometry can still add 10, because three ink groups only happens on a two-digit tier.
      if(glyphs>=3)cand.add(10);
      if(badge)cand.add(badge);
      if(cur.gi[i]){const giTop=Object.entries(cur.gi[i]).sort((x,y)=>y[1]-x[1])[0];
       if(giTop)cand.add(+giTop[0]);}
      cur.gu[i]=[...cand].sort((x,y)=>x-y);
     }else cur.gu[i]=null;
     // scan51: T10 is never locked from gear level alone - the 70 cap alone scores 10, so an
     // unconfirmed 10 stays a review candidate until badge or icon also says T10.
     const topX=rank[0][1]>0?+rank[0][0]:0;
     if(topX===10&&badge!==10&&giTop!==10&&glyphs<3){const u0=cur.gu[i]||[];cur.gu[i]=u0.length?u0:[9,10];}
     return topX;});
    const wl=win(cur.wl);
    const u=wl&&wl>=30?Math.min(4,Math.floor(wl/10)-2):cur.u;
    found.set(cur.n,{o:1,s:cur.s,u,l:win(cur.lv)??90,k,g,gu:cur.gu,bp:cur.bp,bz:cur.bz,caps:cur.caps});};
   const step=.1; // slower pass: twice the frames, name settles before gear voting
   // scan51: cheap sharpness gate on the name strip. Swipe/blur frames score low and are
   // skipped before any Tesseract call, which keeps a 30-60s phone video from timing out.
   const gateC=document.createElement('canvas');gateC.width=64;gateC.height=20;
   const gateX=gateC.getContext('2d',{willReadFrequently:true});
   const sharpness=()=>{
    const nb=NAMEBOX||{x:.055,y:.782,w:.305,h:.040};
    gateX.drawImage(norm,Math.max(0,nb.x)*W,Math.max(0,nb.y)*H,nb.w*W,nb.h*H,0,0,64,20);
    const p=gateX.getImageData(0,0,64,20).data,g=new Float32Array(64*20);
    for(let i=0;i<g.length;i++)g[i]=.3*p[i*4]+.59*p[i*4+1]+.11*p[i*4+2];
    let e=0;for(let y=0;y<20;y++)for(let x=1;x<64;x++)e+=Math.abs(g[y*64+x]-g[y*64+x-1]);
    return e/(64*20);};
   for(let t=0;t<dur&&!SCAN.stop;t+=step){
    vid.currentTime=t;
    await new Promise(res=>{const h=()=>{vid.removeEventListener('seeked',h);res();};
     vid.addEventListener('seeked',h);setTimeout(res,400);});
    refreshNorm();
    if(sharpness()<1.6)continue; // blurred swipe frame, no usable text
    say(t/dur,`Đang quét… ${found.size} học sinh đã nhận diện`);
    const name=scanMatch(await ocr(NAMEBOX?crop(NAMEBOX.x,NAMEBOX.y,NAMEBOX.x+NAMEBOX.w,NAMEBOX.y+NAMEBOX.h,'inv'):crop(.055,.782,.36,.822,'inv'),
     'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz()* '));
    if(name&&name!==lastName){finish();cur=null;lastName=name;seenRun=1;continue;}
    if(!name)continue; // OCR missed a frame: keep current student, do not reset
    setMasks(name);
    if(++seenRun<2||found.has(name))continue; // same student twice = stable frame
    if(!cur)cur={n:name,caps:0,lv:{},wl:{},k:[{},{},{},{}],g:[{},{},{}],gl:[{},{},{}],gls:[[],[],[]],glq:[[],[],[]],gi:[null,null,null],bz:[{},{},{}],bp:[null,null,null],dg:[{},{},{}],bw:[0,0,0],bg:[{},{},{}],
     s:Math.min(5,Math.max(1,(YSTARBOX?stars(YSTARBOX.x,YSTARBOX.y,YSTARBOX.x+YSTARBOX.w,YSTARBOX.y+YSTARBOX.h,false):stars(.200,.785,.278,.815,false))||5)),
     u:Math.min(4,BSTARBOX?stars(BSTARBOX.x,BSTARBOX.y,BSTARBOX.x+BSTARBOX.w,BSTARBOX.y+BSTARBOX.h,true):stars(.826,.704,.860,.736,true))};
    // scan51: consensus cutoff - stop re-reading this stationary student as soon as every
    // gear slot has two agreeing level votes; the swipe frames that follow add nothing.
    {let done=true;
     for(let i=0;i<3;i++){const top=Object.entries(cur.gl[i]).sort((x,y)=>y[1]-x[1])[0];
      if(!top||top[1]<2){done=false;break;}}
     if(done&&cur.caps>=2)continue;}
    if(cur.caps>=4)continue;
    if(cur.caps<4){const cats=gearCatOf(name);
     // gear-icon matching runs for all three slots, INCLUDING slot 3 for bond-gear students;
     // the 4th-slot overlap is neutralised by the grey mask (setMasks) before the crop instead.
     if(cats)for(let i=0;i<3;i++){
      const sc=gearIconMatch(norm,W,H,i,cats[i],cv,cx);
      if(!cur.gi[i])cur.gi[i]=sc;
      else for(let t=1;t<=10;t++)cur.gi[i][t]+=sc[t];}}
    cur.caps++;
    const skX=[.540,.625,.708,.790],gX=[.537,.610,.682];
    for(let i=0;i<4;i++){const sx=SKILLBOX?SKILLBOX.x+SKILLBOX.w*i/4:skX[i],
     sw=SKILLBOX?SKILLBOX.w/4*.92:.075,sy=SKILLBOX?SKILLBOX.y:.560,sh=SKILLBOX?SKILLBOX.h:.040;
     const s=await ocr(crop(sx,sy,sx+sw,sy+sh,'bin'),'MAXLv.0123456789');
     vote(cur.k[i],/MAX/i.test(s)?(i?10:5):digits(s));}
    const lv=digits(await ocr(STULVBOX?crop(STULVBOX.x,STULVBOX.y,STULVBOX.x+STULVBOX.w,STULVBOX.y+STULVBOX.h,'inv'):crop(.025,.825,.080,.855,'inv'),'Lv.0123456789'));
    vote(cur.lv,lv&&lv>=1&&lv<=90?lv:null);
    const wl=digits(await ocr(UEBOX?crop(UEBOX.x,UEBOX.y,UEBOX.x+UEBOX.w,UEBOX.y+UEBOX.h,''):crop(.605,.628,.660,.660,''),'Lv.0123456789'));
    vote(cur.wl,wl&&wl>=1&&wl<=60?wl:null);
    for(let i=0;i<3;i++){
     // a slot whose badge/level/icon box sits mostly under a grey mask is skipped entirely
     // (scan33) - this is what keeps the bond-gear T2 out when the user masks manually.
     const inMask=B=>{if(!B||!ACTIVE_MASKS.length)return false;
      return ACTIVE_MASKS.some(Mk=>{
       const ox=Math.max(0,Math.min(B.x+B.w,Mk.x+Mk.w)-Math.max(B.x,Mk.x));
       const oy=Math.max(0,Math.min(B.y+B.h,Mk.y+Mk.h)-Math.max(B.y,Mk.y));
       return ox*oy>B.w*B.h*.25;});};
     const masked=inMask(BADGEBOX&&BADGEBOX[i])||inMask(LVBOX&&LVBOX[i])||inMask(ICONBOX&&ICONBOX[i]);
     if(masked)continue;
     const gs=gearDigit(i);if(gs)for(const d in gs)cur.g[i][d]=(cur.g[i][d]||0)+gs[d]*.6;
     const ds=digitScore(norm,W,H,i,cv,cx);if(ds)for(const d in ds)cur.dg[i][d]=(cur.dg[i][d]||0)+Math.max(0,ds[d]);
     const bs=badgeWhole(norm,W,H,i,cv,cx);if(bs){for(const d in bs)cur.bz[i][d]=(cur.bz[i][d]||0)+Math.max(0,bs[d]);cur.bp[i]=lastBadgePatch;cur.bw[i]=Math.max(cur.bw[i]||0,lastBadgeWide);
      if(lastBadgeGlyph)cur.bg[i][lastBadgeGlyph]=(cur.bg[i][lastBadgeGlyph]||0)+1;}
     const LB=LVBOX&&LVBOX[i];
     const gl=digits(await ocr(LB?crop(LB.x,LB.y,LB.x+LB.w,LB.y+LB.h,''):
      crop(gX[i]-.014,.770,gX[i]+.034,.800,''),'Lv.0123456789'));
     vote(cur.gl[i],gl&&gl>=25&&gl<=70?gl%100:null);
     // scan27: second view - gear strip cropped and upscaled 3x, read again and vote.
     // Same video, same moment; the zoomed strip gives OCR a larger, cleaner target.
     const zx=LB?LB.x:gX[i]-.014,zy=LB?LB.y:.770,zw=LB?LB.w:.048,zh=LB?LB.h:.030;
     const zc=document.createElement('canvas'),zx2=zc.getContext('2d',{willReadFrequently:true});
     const pv=document.getElementById('scnZoom');
     if(pv&&i===0){const px=pv.getContext('2d');
      const C=CROPBOX||{x:.500,y:.740,w:.300,h:.190};px.drawImage(norm,C.x*W,C.y*H,C.w*W,C.h*H,0,0,pv.width,pv.height);}
     zc.width=Math.round(zw*W*3);zc.height=Math.round(zh*H*3);
     zx2.imageSmoothingEnabled=true;
     zx2.drawImage(norm,zx*W,zy*H,zw*W,zh*H,0,0,zc.width,zc.height);
     const gl2=digits(await ocr(zc,'0123456789'));
     vote(cur.gl[i],gl2&&gl2>=25&&gl2<=70?gl2%100:null);
     // scan51: deskewed digit-template read of the same strip. Directly separates 60/65/70,
     // which is where Tesseract kept returning a false 70.
     const pl=pixLevel(zc);if(pl){
      // scan52: keep the raw pixel read with the sharpness of the frame it came from; the
      // per-slot median is taken over the crisp frames only.
      const pv5=Math.round(pl/5)*5;
      vote(cur.gl[i],pl);
      if(pv5>=25&&pv5<=70&&cur.gls[i].length<12){cur.gls[i].push(pv5);cur.glq[i].push(sharpOf(zc));}}}
   }
   finish();

   // intra-video calibration: slots read with high confidence become badge templates
   // from this very video, then uncertain slots are re-scored against them
   const calib={};
   for(const [,r] of found)for(let i=0;i<3;i++){
    if(!r.bp||!r.bp[i]||r.gu&&r.gu[i])continue;
    const ent=Object.entries(r.bz[i]).sort((x,y)=>y[1]-x[1]);
    if(ent.length>1&&ent[0][1]/Math.max(1,r.caps)>.75&&
       (ent[0][1]-ent[1][1])/Math.max(1,r.caps)>.12){
     const t=r.g[i];if(t>=1&&t<=10){calib[t]=calib[t]||[];calib[t].push(r.bp[i]);}}}
   for(const [,r] of found)for(let i=0;i<3;i++){
    if(!r.bp||!r.bp[i]||!(r.gu&&r.gu[i]))continue;
    let bestT=r.g[i],bestS=-1;
    for(let t=1;t<=10;t++)for(const m of calib[t]||[]){
     const p=r.bp[i],n=Math.min(p.length,m.length);
     let sp=0,st=0;for(let j=0;j<n;j++){sp+=p[j];st+=m[j];}
     const mp=sp/n,mt=st/n;let num=0,dp2=0,dt2=0;
     for(let j=0;j<n;j++){const dp=p[j]-mp,dt=m[j]-mt;
      num+=dp*dt;dp2+=dp*dp;dt2+=dt*dt;}
     const den=Math.sqrt(dp2*dt2),sc=den?num/den:0;
     if(sc>bestS){bestS=sc;bestT=t;}}
    if(bestS>.82&&(!Array.isArray(r.gu[i])||r.gu[i].includes(bestT))){r.g[i]=bestT;r.gu[i]=null;}}
   URL.revokeObjectURL(vid.src); // Tesseract worker is kept warm for the next scan (scan51)
   say(1,`Quét xong: nhận diện ${found.size} học sinh. Rà soát rồi bấm Áp dụng.`);
   if(!found.size){out.innerHTML='<p class="scn-note">Không nhận diện được học sinh nào. Hãy quay ngang màn hình, dừng khoảng 1 giây ở mỗi em, và để giao diện game tiếng Anh.</p>';return;}
   const num=(v,max,lab)=>`<label>${lab}<input type="number" inputmode="numeric" min="0" max="${max}" value="${v}"></label>`;
   out.innerHTML=`<div class="scn-rows">${[...found].map(([n,r])=>`<div class="scn-row" data-n="${n}">
     <span class="rn">${avImg(n,'av-s')}<b>${n}</b></span>
     ${num(r.l,90,'Lv')}${num(r.s,5,'Sao')}${num(r.u,4,'UE')}
     <span class="rsk"><span class="rgp rg-sk"><i class="rgl">Skill</i>${num(r.k[0],5,'EX')}${num(r.k[1],10,'N')}${num(r.k[2],10,'P')}${num(r.k[3],10,'S')}</span>
     <span class="rgp rg-gr"><i class="rgl">Gear</i>${r.g.map((v,i)=>num(v,10,'T'+(i+1))).join('')}
     ${r.gu&&r.gu.some(Boolean)?`<span class="scn-gu">${r.gu.map((c,i)=>c?`<span>Ô ${i+1} chưa chắc: ${c.map(t=>`<button type="button" data-gu="${i}:${t}">T${t}</button>`).join('')}</span>`:'').join('')}</span>`:''}</span></span>
    </div>`).join('')}</div>
    <p class="scn-note">Chỉ các em trong video được cập nhật, phần còn lại của roster giữ nguyên. Bậc gear đọc từ huy hiệu T nên dễ sai nhất — kiểm tra kỹ cột Gear.</p>
    <button type="button" class="go" id="scnApply">Áp dụng vào roster</button>
    <button type="button" id="scnExport">Xuất dữ liệu kiểm</button>`;
   out.querySelectorAll('[data-gu]').forEach(b=>b.addEventListener('click',()=>{
    const [i,t]=b.dataset.gu.split(':').map(Number);
    const inputs=b.closest('.scn-row').querySelectorAll('input');inputs[7+i].value=t;}));
   document.getElementById('scnExport').addEventListener('click',()=>{
    const rows=[...out.querySelectorAll('.scn-row')].map(el=>{
     const n=el.dataset.n,r=found.get(n);
     const v=[...el.querySelectorAll('input')].map(i=>Math.round(+i.value)||0);
     return {name:n,answer:{l:v[0],s:v[1],u:v[2],k:v.slice(3,7),g:v.slice(7,10)},
      scanner:{l:r.l,s:r.s,u:r.u,k:r.k,g:r.g,gu:r.gu},
      signals:{bz:r.bz,caps:r.caps}};});
    const blob=new Blob([JSON.stringify({video:{w:W,h:H,dur},rows},null,1)],
     {type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);
    a.download='scan-test-data.json';a.click();URL.revokeObjectURL(a.href);});
   document.getElementById('scnApply').addEventListener('click',async()=>{
    const M={};RALL.forEach(([n])=>{M[n]={...D[n],k:[...D[n].k],g:[...D[n].g]};});
    out.querySelectorAll('.scn-row').forEach(el=>{const n=el.dataset.n,v=[...el.querySelectorAll('input')].map(i=>Math.round(+i.value)||0);
     const cl=(x,a,b)=>Math.min(b,Math.max(a,x));
     M[n]={o:1,l:cl(v[0],1,90),s:cl(v[1],1,5),u:cl(v[2],0,4),
      k:[cl(v[3],1,5),cl(v[4],1,10),cl(v[5],1,10),cl(v[6],1,10)],
      g:[cl(v[7],0,10),cl(v[8],0,10),cl(v[9],0,10)]};fix(M[n],'u');});
    // scan51: corrections feed badge learning in IndexedDB (capped 12-16/tier). A slot the user
    // changed becomes a dark-pill sample from this very video, used by ZNCC on later scans.
    const add={};
    out.querySelectorAll('.scn-row').forEach(el=>{const n=el.dataset.n,r=found.get(n);
     const v=[...el.querySelectorAll('input')].map(i=>Math.round(+i.value)||0);
     for(let i=0;i<3;i++)if(r&&r.bp&&r.bp[i]&&v[7+i]>=1&&v[7+i]<=10&&v[7+i]!==r.g[i]){
      const t=v[7+i];(add[t]=add[t]||[]).push([...r.bp[i]].map(x=>Math.round(x)));}});
    for(const t in add){const cur=Array.isArray(badgeLearn[t])?badgeLearn[t].slice():[];
     cur.push(...add[t]);while(cur.length>16)cur.shift();badgeLearn[t]=cur;await IDB.set(+t,cur);}
    if(confirm(`Áp dụng dữ liệu quét cho ${found.size} học sinh vào roster trên máy này?`))commit(M);});
  }catch(e){
   say(0,'Không quét được video này. Hãy thử video quay ngang màn hình, định dạng MP4/MOV thông thường.');
  }finally{SCAN.busy=false;}
 }
 // ===== ai1 (13/12/2026): AI roster scanner beta (ba-scanner-kit by j7x6, AGPL-3.0) =====
 // YOLO11n finds the Basic Info panel + nameplate once, the video is then sampled with that locked
 // ROI, consecutive frames of one student are grouped by the nameplate strip, and the sharpest frame
 // of each group goes through the skill/gear CNN + Tesseract name/level OCR. Everything runs in the
 // browser: the video/image never leaves the device, and results land in the same editable review
 // table pattern as scan1 before anything is applied. Models: models/ai-scanner/*.onnx (see
 // NOTICE-AI-SCANNER.md). The old scanner stays available next to this beta.
 const AI_SCAN={busy:false,stop:false,sessions:null};
 const aiBtn=document.getElementById('rscanai');
 if(aiBtn)aiBtn.addEventListener('click',()=>{
  apOpen(`<div class="scnpop aiscnpop">
   <div class="aph" style="--c:var(--sky)"><div><small>Roster của tôi · Beta</small><h4 id="apT">Quét học sinh bằng AI</h4></div></div>
   <p class="scn-note">Chọn <b>video quay màn hình chi tiết học sinh</b> (Basic Info) — lướt chậm, mỗi học sinh dừng khoảng 1 giây — hoặc một ảnh chụp màn hình đó. AI tự tìm bảng thông tin, đọc tên, level, sao/UE, kỹ năng và bậc gear ngay trên máy của bạn — video không tải lên đâu cả. Lần đầu trang tải thêm khoảng <b>11 MB model</b>. Đọc xong bạn rà soát, sửa ô chưa chắc rồi mới áp dụng.</p>
   <label class="scn-file"><input type="file" id="aiFile" accept="video/*,image/*" hidden><span>Chọn video hoặc ảnh…</span></label>
   <div class="scn-prog" id="aiProg" hidden><div class="scn-bar"><i id="aiBar"></i></div><p id="aiMsg" role="status"></p>
   <button type="button" id="aiStop" class="scn-stop">Dừng quét</button></div>
   <div id="aiOut"></div>
   <p class="scn-credit">Model và phương pháp quét AI: <a href="https://github.com/j7x69/" target="_blank" rel="noopener"><b>j7x6</b></a> · AGPL-3.0 · Bản beta, hãy kiểm tra lại các ô được đánh dấu chưa chắc.</p>
  </div>`,aiBtn);
  document.getElementById('aiFile').addEventListener('change',e=>{const f=e.target.files[0];if(f)aiScanRun(f);});
  document.getElementById('aiStop').addEventListener('click',()=>{AI_SCAN.stop=true;});
 });
 const aiLoadOrt=()=>window.ort?Promise.resolve():new Promise((res,rej)=>{
  const s=document.createElement('script');
  s.src='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.23.2/dist/ort.min.js';
  s.onload=res;s.onerror=()=>rej(new Error('ort-cdn'));document.head.append(s);});
 const aiSessions=async say=>{
  if(AI_SCAN.sessions)return AI_SCAN.sessions;
  say(.02,'Đang tải bộ chạy AI…');await aiLoadOrt();
  ort.env.wasm.wasmPaths='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.23.2/dist/';
  ort.env.wasm.numThreads=Math.min(4,navigator.hardwareConcurrency||1);
  say(.05,'Đang tải model AI (khoảng 11 MB, chỉ lần đầu)…');
  const opt={executionProviders:['wasm'],graphOptimizationLevel:'all'};
  const [det,sg]=await Promise.all([
   ort.InferenceSession.create('models/ai-scanner/roster_detector.onnx',opt),
   ort.InferenceSession.create('models/ai-scanner/skill_gear_cnn.onnx',opt)]);
  return AI_SCAN.sessions={det,sg};};
 // exact Ultralytics letterbox to 640x640 (kit MODEL_SPEC §1); source is a video/image/canvas
 const aiLetterbox=(src,W,H)=>{
  const S=640,scale=Math.min(S/W,S/H),nw=Math.max(1,Math.round(W*scale)),nh=Math.max(1,Math.round(H*scale));
  const padX=Math.floor((S-nw)/2),padY=Math.floor((S-nh)/2);
  const cv=document.createElement('canvas');cv.width=S;cv.height=S;
  const cx=cv.getContext('2d',{willReadFrequently:true});
  cx.fillStyle='rgb(114,114,114)';cx.fillRect(0,0,S,S);
  cx.drawImage(src,0,0,W,H,padX,padY,nw,nh);
  const rgba=cx.getImageData(0,0,S,S).data,plane=S*S,data=new Float32Array(3*plane);
  for(let i=0;i<plane;i++){const p=i*4;data[i]=rgba[p]/255;data[plane+i]=rgba[p+1]/255;data[2*plane+i]=rgba[p+2]/255;}
  return {data,scale,padX,padY};};
 const aiDetect=async(sess,src,W,H)=>{
  const {data,scale,padX,padY}=aiLetterbox(src,W,H);
  const out=await sess.det.run({images:new ort.Tensor('float32',data,[1,3,640,640])});
  const raw=out[Object.keys(out)[0]].data,A=8400;
  let panel=null,nameplate=null,cards=0;
  for(let i=0;i<A;i++){
   let cls=0,conf=-1;
   for(let c=0;c<12;c++){const v=raw[(4+c)*A+i];if(v>conf){conf=v;cls=c;}}
   if(conf<.36)continue;
   const xc=(raw[i]-padX)/scale,yc=(raw[A+i]-padY)/scale,bw=raw[2*A+i]/scale,bh=raw[3*A+i]/scale;
   const box={cls,conf,x0:Math.max(0,xc-bw/2),y0:Math.max(0,yc-bh/2),x1:Math.min(W,xc+bw/2),y1:Math.min(H,yc+bh/2)};
   if(cls<=9){if(bw>=24&&bh>=28)cards++;}
   else if(conf>=.42&&cls===10){if(!panel||conf>panel.conf)panel=box;}
   else if(conf>=.42&&cls===11){if(!nameplate||conf>nameplate.conf)nameplate=box;}
  }
  return {panel,nameplate,cards};};
 const aiCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;};
 const aiScratch={};const aiTmp=(k,w,h)=>{let c=aiScratch[k];if(!c){c=aiCanvas(w,h);aiScratch[k]=c;}return c;};
 const aiCropData=(src,x0,y0,x1,y1)=>{
  const w=Math.max(1,Math.round(x1-x0)),h=Math.max(1,Math.round(y1-y0)),cv=aiCanvas(w,h);
  const cx=cv.getContext('2d',{willReadFrequently:true});
  cx.drawImage(src,x0,y0,w,h,0,0,w,h);
  return {cv,cx,w,h,data:cx.getImageData(0,0,w,h).data};};
 // white-on-dark text crop -> black-on-white, 2x, padded (kit _prep_white_on_dark)
 const aiPrepText=(src,x0,y0,x1,y1)=>{
  const w=Math.max(4,Math.round(x1-x0)),h=Math.max(4,Math.round(y1-y0));
  const cv=aiCanvas(w*2+24,h*2+24),cx=cv.getContext('2d',{willReadFrequently:true});
  cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);
  cx.imageSmoothingEnabled=true;cx.drawImage(src,x0,y0,w,h,12,12,w*2,h*2);
  const im=cx.getImageData(0,0,cv.width,cv.height),p=im.data;
  for(let i=0;i<p.length;i+=4){const g=.299*p[i]+.587*p[i+1]+.114*p[i+2],v=g>175?0:255;p[i]=p[i+1]=p[i+2]=v;p[i+3]=255;}
  cx.putImageData(im,0,0);cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,4);cx.fillRect(0,cv.height-4,cv.width,4);cx.fillRect(0,0,4,cv.height);cx.fillRect(cv.width-4,0,4,cv.height);return cv;};
 const aiIsGold=(r,g,b)=>r>=215&&g>=175&&b<=130&&(r-b)>=85;
 // Basic Info features from one snapshot (kit _extract_detail_features + level strip under the name)
 const aiExtract=(snap,panel,nameplate,stripCv)=>{
  const W=snap.width,H=snap.height;
  const nx0=Math.max(0,Math.round(nameplate.x0)),ny0=Math.max(0,Math.round(nameplate.y0));
  const nx1=Math.min(W,Math.round(nameplate.x1)),ny1=Math.min(H,Math.round(nameplate.y1));
  const nw=nx1-nx0,nh=ny1-ny0;if(nw<80||nh<20)return null;
  const stripY0=ny0+Math.max(1,Math.round(nw*.010)),stripY1=Math.min(ny1,ny0+Math.max(14,Math.round(nw*.118)));
  const strip=aiCropData(snap,nx0,stripY0,nx1,stripY1),sp=strip.data,sh=strip.h;
  const colCount=(x,test)=>{let n=0;for(let y=0;y<sh;y++){const o=(y*strip.w+x)*4;if(test(sp[o],sp[o+1],sp[o+2]))n++;}return n;};
  let heartX1=-1,inHeart=false,gap=0;
  for(let x=0;x<Math.round(nw*.24);x++){
   if(colCount(x,(r,g,b)=>r>165&&b>120&&(r-g)>18)>=3){inHeart=true;gap=0;heartX1=x;}
   else if(inHeart&&++gap>=6)break;}
  heartX1=heartX1<0?nx0+Math.round(nw*.11):nx0+heartX1;
  let goldX0=-1;
  for(let x=Math.round(nw*.24);x<Math.min(nw,Math.round(nw*.85));x++)
   if(colCount(x,aiIsGold)>=3){goldX0=nx0+x;break;}
  if(goldX0<0||goldX0<=heartX1+12)goldX0=nx0+Math.round(nw*.56);
  // hug the white name glyphs: a wide blank crop makes Tesseract return empty for short names
  let tx0=-1,tx1=-1;
  for(let x=heartX1-nx0+2;x<goldX0-nx0-2;x++){
   if(colCount(x,(r,g,b)=>r>190&&g>190&&b>190)>=2){if(tx0<0)tx0=x;tx1=x;}}
  const nameCv=(tx0>=0&&tx1-tx0>=12)
   ?aiPrepText(snap,nx0+Math.max(0,tx0-4),stripY0,nx0+tx1+5,stripY1)
   :aiPrepText(snap,heartX1+3,stripY0,Math.max(heartX1+10,goldX0-3),stripY1);
  // level sits under the name at the left edge of the nameplate ("Lv.90" + XP bar)
  const lvCv=aiPrepText(snap,nx0+Math.round(nw*.008),ny0+Math.round(nw*.124),nx0+Math.round(nw*.145),Math.min(ny1,ny0+Math.round(nw*.188)));
  const px0=Math.max(0,Math.round(panel.x0)),py0=Math.max(0,Math.round(panel.y0));
  const px1=Math.min(W,Math.round(panel.x1)),py1=Math.min(H,Math.round(panel.y1));
  const cw=px1-px0,ch=py1-py0;if(cw<150||ch<120)return null;
  // span-based cyan UE ruler (kit MODEL_SPEC §4): never count separated cyan runs
  const wx0=px0+Math.round(cw*.61),wy0=py0+Math.round(ch*.680);
  const wbox=aiCropData(snap,wx0,wy0,px0+Math.round(cw*.798),py0+Math.round(ch*.752)),wp=wbox.data;
  const cyan=[];for(let x=0;x<wbox.w;x++){let n=0;
   for(let y=0;y<wbox.h;y++){const o=(y*wbox.w+x)*4;
    if(wp[o+2]>=185&&wp[o+1]>=165&&(wp[o+2]-wp[o])>=35)n++;}
   cyan.push(n>=2);}
  let last=-1;for(let x=cyan.length-1;x>=0;x--)if(cyan[x]){last=x;break;}
  let grade='';
  if(last>=0){let first=last,g=0;const maxGap=Math.max(5,Math.floor(cw*.016));
   for(let x=last-1;x>=0;x--){if(cyan[x]){first=x;g=0;}else if(++g>maxGap)break;}
   const span=(last-first+1)/cw;
   if(span>=.015)grade=span<.048?'UE30':span<.080?'UE40':span<.111?'UE50':'UE60';}
  if(!grade){
   const gx1=Math.min(nx1,goldX0+Math.round(nw*.34)),flags=[];
   for(let x=goldX0-nx0;x<gx1-nx0;x++)flags.push(colCount(x,aiIsGold)>=2);
   let runs=0,i=0;const minW=Math.max(3,Math.round(nw*.012));
   while(i<flags.length){if(!flags[i]){i++;continue;}let j=i;while(j<flags.length&&flags[j])j++;
    if(j-i>=minW)runs++;i=j;}
   if(runs>=1&&runs<=5)grade=runs+'★';}
  // 4 skill strips + 3 gear pills -> [7,3,40,80] CNN tensor (kit MODEL_SPEC §3)
  const boxes=[
   ...[.032,.223,.413,.603].map(o=>[px0+cw*o,py0+ch*.468,px0+cw*(o+.165),py0+ch*.540]),
   ...[.015,.186,.357].map(o=>[px0+cw*o,py0+ch*.892,px0+cw*(o+.102),py0+ch*.976])];
  const tensor=new Float32Array(7*3*40*80),cell=aiCanvas(80,40),ccx=cell.getContext('2d',{willReadFrequently:true});
  boxes.forEach(([x0,y0,x1,y1],bi)=>{
   ccx.drawImage(snap,x0,y0,x1-x0,y1-y0,0,0,80,40);
   const p=ccx.getImageData(0,0,80,40).data,plane=40*80,base=bi*3*plane;
   for(let i=0;i<plane;i++){tensor[base+i]=p[i*4]/255;tensor[base+plane+i]=p[i*4+1]/255;tensor[base+2*plane+i]=p[i*4+2]/255;}});
  const nameCv2=aiPrepText(snap,nx0+Math.round(nw*.10),stripY0,nx0+Math.round(nw*.62),stripY1);
  let nameCv3=null;
  if(stripCv){const sw=stripCv.width;
   nameCv3=aiPrepText(stripCv,Math.round(sw*.10),Math.round(sw*.010),Math.round(sw*.62),Math.round(sw*.118));}
  return {nameCv,nameCv2,nameCv3,lvCv,grade,tensor};};
 const aiSoftmax=(logits,off,len)=>{
  let mx=-Infinity;for(let i=0;i<len;i++)mx=Math.max(mx,logits[off+i]);
  let sum=0,best=0,bestE=-1;
  for(let i=0;i<len;i++){const e=Math.exp(logits[off+i]-mx);sum+=e;if(e>bestE){bestE=e;best=i;}}
  return {idx:best,conf:bestE/sum};};
 const aiDecodeSG=logits=>{
  const k=[],kc=[],g=[],gc=[];
  for(let i=0;i<4;i++){const {idx,conf}=aiSoftmax(logits,i*21,10);
   k.push(i===0?Math.min(5,idx+1):idx===9?10:idx+1);kc.push(conf);}
  for(let i=0;i<3;i++){const {idx,conf}=aiSoftmax(logits,(4+i)*21+10,11);
   g.push(idx);gc.push(conf);}
  return {k,kc,g,gc};};
 // fuzzy OCR name -> roster name; exact/variant-aware, ambiguous first names stay unmatched
 const aiNorm=s=>{let t=String(s||'').toLowerCase().replace(/[^a-z0-9*() ]+/g,' ').replace(/\s+/g,' ').trim().split(' ').filter(Boolean);while(t.length>1&&t[0].length===1)t.shift();while(t.length>1&&t[t.length-1].length===1)t.pop();return t.join(' ');};
 const aiLev=(a,b)=>{const m=a.length,n=b.length;if(!m)return n;if(!n)return m;
  let prev=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const cur=[i];
   for(let j=1;j<=n;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
   prev=cur;}
  return prev[n];};
 const aiMatchName=raw=>{
  const t=aiNorm(raw);if(t.length<3)return null;
  const scored=RALL.map(([n])=>{const m=aiNorm(n);
   let sc=1-aiLev(t,m)/Math.max(t.length,m.length);
   if(m===t)sc=1;
   return [n,sc];}).sort((a,b)=>b[1]-a[1]);
  if(!scored.length||scored[0][1]<.62)return null;
  if(scored[1]&&scored[0][1]-scored[1][1]<.025&&scored[0][1]<.97)return null;
  return {name:scored[0][0],score:scored[0][1]};};
 const aiSnapshot=(src,W,H)=>{
  const scale=Math.min(1,1280/W),cv=aiCanvas(W*scale,H*scale);
  cv.getContext('2d').drawImage(src,0,0,W,H,0,0,cv.width,cv.height);
  return {cv,scale};};
 const aiScaleBox=(b,s)=>({cls:b.cls,conf:b.conf,x0:b.x0*s,y0:b.y0*s,x1:b.x1*s,y1:b.y1*s});
 // nameplate-strip signature + sharpness for grouping consecutive frames of one student
 const aiFrameSig=(src,W,H,nameplate,panel)=>{
  const nw=nameplate.x1-nameplate.x0;
  const sy0=nameplate.y0+Math.max(1,nw*.010),sy1=Math.min(nameplate.y1,nameplate.y0+Math.max(14,nw*.118));
  const cv=aiTmp('sig',120,20),cx=cv.getContext('2d',{willReadFrequently:true});
  cx.drawImage(src,nameplate.x0+nw*.10,sy0,nw*.52,sy1-sy0,0,0,120,20);
  const p=cx.getImageData(0,0,120,20).data,sig=new Float32Array(120*20);
  for(let i=0;i<sig.length;i++)sig[i]=.299*p[i*4]+.587*p[i*4+1]+.114*p[i*4+2];
  const cw=panel.x1-panel.x0,ch=panel.y1-panel.y0;
  const sc=aiTmp('sharp',160,40),sx=sc.getContext('2d',{willReadFrequently:true});
  sx.drawImage(src,panel.x0+cw*.03,panel.y0+ch*.46,cw*.75,ch*.10,0,0,160,40);
  const sp=sx.getImageData(0,0,160,40).data;let sharp=0;
  for(let y=0;y<40;y++)for(let x=1;x<160;x++){const o=(y*160+x)*4;
   sharp+=Math.abs((.299*sp[o]+.587*sp[o+1]+.114*sp[o+2])-(.299*sp[o-4]+.587*sp[o-3]+.114*sp[o-2]));}
  // ROI sanity: white panel, dark nameplate (kit _is_valid_basic_info_roi)
  const mean=(x0,y0,x1,y1)=>{const c=aiTmp('mean',24,12),g=c.getContext('2d',{willReadFrequently:true});
   g.drawImage(src,x0,y0,x1-x0,y1-y0,0,0,24,12);const d=g.getImageData(0,0,24,12).data;let s=0;
   for(let i=0;i<d.length;i+=4)s+=.299*d[i]+.587*d[i+1]+.114*d[i+2];return s/(d.length/4);};
  const ok=mean(panel.x0,panel.y0,panel.x1,panel.y1)>=150&&mean(nameplate.x0,sy0,nameplate.x1,sy1)<=170;
  return {sig,sharp,ok};};
 async function aiScanRun(file){
  if(AI_SCAN.busy||SCAN.busy)return;AI_SCAN.busy=true;AI_SCAN.stop=false;
  const prog=document.getElementById('aiProg'),bar=document.getElementById('aiBar'),
        msg=document.getElementById('aiMsg'),out=document.getElementById('aiOut');
  prog.hidden=false;out.innerHTML='';
  const say=(p,t)=>{bar.style.width=Math.round(Math.min(1,Math.max(0,p))*100)+'%';msg.textContent=t;};
  const isImage=/^image\//.test(file.type);
  let url=null;
  try{
   const [sess,worker]=await Promise.all([aiSessions(say),workerGet()]);
   url=URL.createObjectURL(file);
   let src,W,H,dur=0,vid=null;
   if(isImage){
    src=await new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=url;});
    W=src.naturalWidth;H=src.naturalHeight;
   }else{
    vid=document.createElement('video');vid.muted=true;vid.playsInline=true;vid.preload='auto';vid.src=url;
    await new Promise((res,rej)=>{vid.onloadedmetadata=res;vid.onerror=rej;});
    src=vid;W=vid.videoWidth;H=vid.videoHeight;dur=vid.duration;
   }
   if(!W||!H||(!isImage&&(!dur||dur>3600)))throw new Error('media');
   const seek=t=>new Promise(res=>{const h=()=>{vid.removeEventListener('seeked',h);res();};
    vid.addEventListener('seeked',h);setTimeout(()=>{vid.removeEventListener('seeked',h);res();},1500);vid.currentTime=Math.min(t,Math.max(0,dur-.05));});
   // probe a few timestamps for the Basic Info panel + nameplate, keep the most confident pair
   say(.08,'AI đang tìm bảng thông tin học sinh…');
   const probes=isImage?[0]:[...new Set([.4,dur*.12,dur*.3,dur*.55,dur*.8].map(t=>Math.min(t,Math.max(0,dur-.1))))];
   let best=null;
   for(const t of probes){
    if(AI_SCAN.stop)throw new Error('stop');
    if(vid)await seek(t);
    const det=await aiDetect(sess,src,W,H);
    if(det.panel&&det.nameplate){
     const sc=det.panel.conf+det.nameplate.conf;
     if(!best||sc>best.sc)best={...det,sc};}
   }
   if(!best)throw new Error('not-basic-info');
   const {panel,nameplate}=best;
   // group consecutive frames of one student; keep the sharpest snapshot per group
   let groups=[];
   if(isImage){
    const {cv,scale}=aiSnapshot(src,W,H);
    groups.push({snap:cv,panel:aiScaleBox(panel,scale),nameplate:aiScaleBox(nameplate,scale)});
   }else{
    const eff=Math.min(dur,300),fps=eff<=60?4:eff<=120?3:eff<=200?2.2:1.8;
    // play through at 1x and sample presented frames (seek sampling was slower and missed more)
    let cur=null,lastT=-1;
    const takeFrame=t=>{
     if(t>eff||t-lastT<1/fps)return;lastT=t;
     say(.1+.55*(t/eff),`Đang xem video… ${groups.length+(cur?1:0)} học sinh`);
     const {sig,sharp,ok}=aiFrameSig(src,W,H,nameplate,panel);
     if(!ok)return;
     if(cur){
      let mad=0;for(let j=0;j<sig.length;j++)mad+=Math.abs(sig[j]-cur.sig[j]);mad/=sig.length;
      if(mad<3.5){cur.count++;
       if(cur.count===2){const nw2=nameplate.x1-nameplate.x0,nh2=nameplate.y1-nameplate.y0;
        cur.strip=aiCanvas(640,Math.max(40,640*nh2/nw2));
        cur.strip.getContext('2d').drawImage(src,nameplate.x0,nameplate.y0,nw2,nh2,0,0,cur.strip.width,cur.strip.height);}
       if(cur.count===3||(mad<2&&cur.count>3&&sharp>cur.sharp)){const s=aiSnapshot(src,W,H);
        cur.snap=s.cv;cur.scale=s.scale;cur.sharp=sharp;}return;}
      groups.push(cur);cur=null;
     }
     const s=aiSnapshot(src,W,H);
     cur={sig,sharp,snap:s.cv,scale:s.scale,count:1};};
    await seek(0);
    await new Promise((res,rej)=>{
     let done=false;const finish=err=>{if(done)return;done=true;vid.pause();
      clearInterval(timer);err?rej(err):res();};
     const timer=setInterval(()=>{if(AI_SCAN.stop)finish(new Error('stop'));
      else if(vid.ended||vid.currentTime>=eff)finish();},250);
     vid.onended=()=>finish();
     const step=(now,meta)=>{if(done)return;
      try{takeFrame(meta&&meta.mediaTime!=null?meta.mediaTime:vid.currentTime);}catch(e){finish(e);return;}
      if(groups.length>=320){finish();return;}
      if(vid.requestVideoFrameCallback)vid.requestVideoFrameCallback(step);};
     if(vid.requestVideoFrameCallback)vid.requestVideoFrameCallback(step);
     else vid.ontimeupdate=()=>{try{takeFrame(vid.currentTime);}catch(e){finish(e);}};
     vid.playbackRate=1;
     vid.play().catch(()=>finish(new Error('play')));
    });
    if(cur)groups.push(cur);
    // drop 1-frame transition groups: nameplate and panel can belong to different students there
    const stable=groups.filter(g=>g.count>=2);
    if(stable.length)groups=stable;
    groups.forEach(g=>{g.panel=aiScaleBox(panel,g.scale);g.nameplate=aiScaleBox(nameplate,g.scale);});
   }
   if(!groups.length)throw new Error('no-frames');
   // read each group: CNN skill/gear + OCR name/level; merge duplicates by matched name
   const found=new Map();let unknown=0;
   const ocr=async(cv,wl,psm='7')=>{await worker.setParameters({tessedit_char_whitelist:wl,tessedit_pageseg_mode:psm});
    const {data}=await worker.recognize(cv);return data.text.trim();};
   for(let i=0;i<groups.length;i++){
    if(AI_SCAN.stop)throw new Error('stop');
    say(.68+.3*(i/groups.length),`AI đang đọc học sinh ${i+1}/${groups.length}…`);
    const g=groups[i],feats=aiExtract(g.snap,g.panel,g.nameplate,g.strip);
    g.snap.width=g.snap.height=1; // release the snapshot bitmap promptly
    if(!feats){unknown++;continue;}
    // one Tesseract worker: name and level OCR must run sequentially, never in parallel
    const sgOut=await sess.sg.run({images:new ort.Tensor('float32',feats.tensor,[7,3,40,80])});
    const nameWl='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz()* ';
    let rawName=await ocr(feats.nameCv,nameWl);
    // short single-word names often return empty under PSM 7; PSM 8 (single word) rescues them
    for(const [cv,psm] of [[feats.nameCv,'8'],[feats.nameCv2,'7'],[feats.nameCv2,'8'],[feats.nameCv3,'7'],[feats.nameCv3,'8']]){if(!cv)continue;
     if(aiMatchName(rawName))break;
     const alt=await ocr(cv,nameWl,psm);
     if(aiMatchName(alt))rawName=alt;}
    const rawLv=await ocr(feats.lvCv,'Lv.0123456789');
    const logits=sgOut[Object.keys(sgOut)[0]].data,{k,kc,g:gear,gc}=aiDecodeSG(logits);
    const match=aiMatchName(rawName);
    if(!match){unknown++;continue;}
    const lvNum=parseInt(String(rawLv).replace(/\D/g,''),10);
    const ue=feats.grade.startsWith('UE')?Math.min(4,Math.floor(parseInt(feats.grade.slice(2),10)/10)-2):0;
    const stars=ue?5:(feats.grade.endsWith('★')?parseInt(feats.grade,10):D[match.name].s);
    const rec={o:1,l:lvNum>=1&&lvNum<=90?lvNum:D[match.name].l,s:stars,u:ue,k,g:gear,
     kc,gc,nameScore:match.score,rawName,grade:feats.grade,
     conf:Math.min(match.score,...kc,...gc)};
    const old=found.get(match.name);
    if(!old||rec.conf>old.conf)found.set(match.name,rec);
   }
   say(1,`Quét xong: nhận diện ${found.size} học sinh${unknown?`, bỏ qua ${unknown} khung không rõ tên`:''}. Rà soát rồi bấm Áp dụng.`);
   if(!found.size){out.innerHTML='<p class="scn-note">AI chưa nhận diện được học sinh nào. Hãy dùng video/ảnh màn hình chi tiết học sinh (Basic Info), quay ngang và dừng khoảng 1 giây ở mỗi em.</p>';return;}
   const num=(v,max,lab,low)=>`<label class="${low?'scn-low':''}">${lab}<input type="number" inputmode="numeric" min="0" max="${max}" value="${v}"${low?' aria-label="'+lab+' chưa chắc, kiểm tra lại"':''}></label>`;
   out.innerHTML=`<div class="scn-rows">${[...found].map(([n,r])=>`<div class="scn-row" data-n="${n}">
     <span class="rn">${avImg(n,'av-s')}<b>${n}</b>${r.conf<.72?'<span class="scn-warn">chưa chắc</span>':''}</span>
     ${num(r.l,90,'Lv')}${num(r.s,5,'Sao')}${num(r.u,4,'UE')}
     <span class="rsk"><span class="rgp rg-sk"><i class="rgl">Skill</i>${r.k.map((v,i)=>num(v,i?10:5,['EX','N','P','S'][i],r.kc[i]<.55)).join('')}</span>
     <span class="rgp rg-gr"><i class="rgl">Gear</i>${r.g.map((v,i)=>num(v,10,'T'+(i+1),v>0&&r.gc[i]<.5)).join('')}</span></span>
    </div>`).join('')}</div>
    <p class="scn-note">Chỉ các em trong video/ảnh được cập nhật, phần còn lại của roster giữ nguyên. Ô viền vàng là AI chưa chắc — kiểm tra kỹ trước khi áp dụng.</p>
    <button type="button" class="go" id="aiApply">Áp dụng vào roster</button>
    <button type="button" id="aiExport">Xuất dữ liệu kiểm</button>`;
   document.getElementById('aiExport').addEventListener('click',()=>{
    const rows=[...out.querySelectorAll('.scn-row')].map(el=>{
     const n=el.dataset.n,r=found.get(n);
     const v=[...el.querySelectorAll('input')].map(i=>Math.round(+i.value)||0);
     return {name:n,answer:{l:v[0],s:v[1],u:v[2],k:v.slice(3,7),g:v.slice(7,10)},
      scanner:{engine:'ai-beta',l:r.l,s:r.s,u:r.u,k:r.k,g:r.g,grade:r.grade,rawName:r.rawName,
       nameScore:r.nameScore,skillConf:r.kc,gearConf:r.gc}};});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify({media:{w:W,h:H,dur,image:isImage},rows},null,1)],{type:'application/json'}));
    a.download='ai-scan-test-data.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);});
   document.getElementById('aiApply').addEventListener('click',()=>{
    const M={};RALL.forEach(([n])=>{M[n]={...D[n],k:[...D[n].k],g:[...D[n].g]};});
    out.querySelectorAll('.scn-row').forEach(el=>{const n=el.dataset.n,v=[...el.querySelectorAll('input')].map(i=>Math.round(+i.value)||0);
     const cl=(x,a,b)=>Math.min(b,Math.max(a,x));
     M[n]={o:1,l:cl(v[0],1,90),s:cl(v[1],1,5),u:cl(v[2],0,4),
      k:[cl(v[3],1,5),cl(v[4],1,10),cl(v[5],1,10),cl(v[6],1,10)],
      g:[cl(v[7],0,10),cl(v[8],0,10),cl(v[9],0,10)]};fix(M[n],'u');});
    if(confirm(`Áp dụng dữ liệu quét AI cho ${found.size} học sinh vào roster trên máy này?`))commit(M);});
  }catch(e){
   const m=e&&e.message;
   say(0,m==='stop'?'Đã dừng quét.':
    m==='not-basic-info'?'AI không tìm thấy màn hình chi tiết học sinh (Basic Info) trong file này. Hãy quay ngang, mở chi tiết một học sinh rồi vuốt qua từng em.':
    'Không quét được file này. Kiểm tra mạng để tải model lần đầu, hoặc thử video MP4/MOV quay ngang màn hình chi tiết học sinh.');
  }finally{
   AI_SCAN.busy=false;if(url)URL.revokeObjectURL(url);
   const stop=document.getElementById('aiStop');if(stop)stop.hidden=true;}
 }
}
