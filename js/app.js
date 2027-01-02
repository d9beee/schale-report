/*! Schale Report · code & Vietnamese text © 2026 d9beee · github.com/d9beee/schale-report · All rights reserved; do not copy or republish this code without permission.
    Game images, icons and game data belong to their owners (NEXON Games / Yostar · Blue Archive) and the sources in the page credits. */
// authorship stamp: shown once in the browser console, and SR_ID stays in any copy of this file
const SR_ID='SR-d9beee-2026-11';console.info('%cSchale Report%c © 2026 d9beee · '+SR_ID,'font-weight:700;color:#2D69F6','');
// ===== sound priority: every voice clip (new Audio) is tagged with the screen it was started on. Opening another screen fades the
// old screen's clips out in 200 ms (in step with the zoom) and pauses them, so only the screen in front talks; hiding the tab /
// locking the phone pauses everything and resumes the clips of the screen still in front when it comes back.
const MEDIA=new Set();
// Phones (Safari on iPhone, Chrome on Android) only let a sound start from a timer if that same <audio> element was started once
// inside a tap. The voices all start from timers (intro after the zoom, lines every 15 s, the next line of a dialogue), so on a
// phone they stayed silent. Fix: on the very first tap / key, 4 audio elements are started with a silent clip (= unlocked), and
// every voice afterwards reuses one of those instead of a brand-new element.
{const N=window.Audio;if(N){window.__NativeAudio=N;
 const SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=',POOL=[];let primed=false;
 const prime=()=>{if(primed)return;primed=true;for(let i=0;i<4;i++){const a=new N();a.src=SIL;a.__pool=1;
   try{const p=a.play();if(p&&p.then)p.then(()=>a.pause(),()=>{});}catch(_){}POOL.push(a);}};
 ['pointerdown','touchend','keydown','click'].forEach(t=>addEventListener(t,prime,{capture:true,passive:true}));
 const duck=()=>{window.__bgmDuck&&window.__bgmDuck();};
 const W=function(src){const now=performance.now();
  let a=POOL.find(x=>(x.paused||x.ended)&&!x.__hid&&!x.__fading&&!(x.__t>now-200));
  if(a){MEDIA.delete(a);a.onended=a.onerror=a.oncanplay=null;try{a.pause();}catch(_){}a.volume=1;a.__fading=0;a.loop=false;if(src)a.src=src;}
  else a=new N(src);
  a.__t=now;a.__own=window.__scr||'home';a.muted=!!(window.__lobbyMute&&src&&String(src).includes('Spine/game/voice/'));MEDIA.add(a);
  if(!a.__l){a.__l=1;a.addEventListener('play',duck);a.addEventListener('pause',duck);a.addEventListener('ended',()=>{MEDIA.delete(a);duck();});}
  return a;};
 W.prototype=N.prototype;window.Audio=W;}}
function mStop(a,ms=200){if(!a||a.paused||a.ended||a.__fading)return;a.__fading=1;const v0=a.volume,t0=performance.now();
 const end=()=>{a.pause();a.volume=v0;a.__fading=0;MEDIA.delete(a);window.__bgmDuck&&window.__bgmDuck();};
 if(document.hidden){end();return;}
 const f=t=>{const k=Math.min(1,(t-t0)/ms);try{a.volume=v0*(1-k);}catch(_){}if(k<1)requestAnimationFrame(f);else end();};requestAnimationFrame(f);}
const mDuck=keep=>MEDIA.forEach(a=>{if(a.__own!==keep)mStop(a);});
{const HID=[];document.addEventListener('visibilitychange',()=>{
 if(document.hidden){MEDIA.forEach(a=>{if(!a.paused&&!a.ended){a.pause();a.__hid=1;HID.push(a);}});}
 else HID.splice(0).forEach(a=>{a.__hid=0;if(a.__own===(window.__scr||'home'))a.play().catch(()=>{});else MEDIA.delete(a);});});}
const TYPE={E:['t-exp','đạn đỏ','var(--exp)'],P:['t-pie','đạn vàng','var(--pie)'],M:['t-mys','đạn xanh','var(--mys)'],S:['t-son','đạn tím','var(--son)'],C:['t-cor','đạn xanh ngọc','var(--cor)']};
const ueChip=u=>u>0?`<span class="ue u${u}">UE${u}</span>`:`<span class="ue u0">Chưa UE</span>`;
// a form-switching student = ONE student (roster, stars, UE, level, skills, teams) but one CARD per form on the Học sinh screen,
// each with its own role (owner's choice 03/12). FORM: card name -> [student name, role code]; fBase = the student behind a card
const FORM={'Hoshino (Armed) · Tank':['Hoshino (Armed)','T'],'Hoshino (Armed) · Dealer':['Hoshino (Armed)','A']};
const fBase=n=>FORM[n]?FORM[n][0]:n;
// avatar from Avatar_Collection; file names are web-safe: "Hina (Dress)" -> "Hina_Dress.webp". Hidden if the file is missing
const avFile=n=>fBase(n).replace(/[^A-Za-z0-9]+/g,'_').replace(/^_+|_+$/g,'');
const avImg=(n,c)=>`<img class="${c}" data-stu="${n}" src="Avatar_Collection/${avFile(n)}.webp" alt="" loading="lazy" onerror="avErr(this)">`;
// avatar file missing (student not downloaded yet): an empty round placeholder of the same size takes its place, so rows stay aligned
function avErr(el){const s=document.createElement('span');s.className=el.className+' noav';s.dataset.stu=el.dataset.stu||'';s.setAttribute('aria-hidden','true');el.replaceWith(s);}
// por1 (owner 07/12/2026): Hoshino (Armed) has one full portrait per form (Portrait_Full/Hoshino_Armed_Dealer.webp / _Tanker.webp).
// The Tank card shows the Tanker art, the Dealer card and the plain student name show the Dealer art. If a form file is missing,
// the shared Hoshino_Armed.webp is tried once, then the image is hidden (as before).
const PORF={'Hoshino (Armed) · Tank':'Hoshino_Armed_Tanker','Hoshino (Armed) · Dealer':'Hoshino_Armed_Dealer','Hoshino (Armed)':'Hoshino_Armed_Dealer'};
const porFile=n=>PORF[n]||avFile(n);
function porErr(el){const f=el.dataset.f;if(f){el.dataset.f='';el.src='Portrait_Full/'+f+'.webp';}else el.remove();}
const porImg=(n,c)=>`<img class="${c}" src="Portrait_Full/${porFile(n)}.webp"${PORF[n]?` data-f="${avFile(n)}"`:''} alt="" loading="lazy" onerror="porErr(this)">`;
// weap1 (owner 08/12/2026): the student's weapon in the sheet header (#gwep), under the name and the grade / UE
// stars. Data: data/weapons.js (window.WEAPONS, from Icons/weapons/weapons.csv). Lookup order: the form card
// first (Hoshino (Armed) Tank / Dealer carry different weapons), then the exact student name, then the base
// student via fBase. No data file, no row or a missing image = the block stays empty, like the portrait fallback.
// im2 (24/12/2026): Ikumi/Mami rows now in weapons.csv from SchaleDB (Id 10156/20065);
// weapon names have no official English yet, so the CSV carries a marked temporary translation.
const wepOf=f=>{const W=window.WEAPONS;const id=W&&(W.byForm[f]||W.byStudent[f]||W.byStudent[fBase(f)]);const w=id&&W.byId[id];
 return w?{id,name:w[0],type:w[1],img:w[2],file:w[3]}:null;};
const wepHTML=f=>{const w=wepOf(f);if(!w)return '';
 return `<img class="gwep-img" src="Icons/weapons/${w.file}" alt="${w.name}" loading="lazy" onerror="this.parentElement.innerHTML=''"><div class="gwep-cap"><b>${w.name}</b><span class="gwep-ty">${w.type}</span></div>`;};
// boss art: BlueArchive_TA_GA_Bosses_HD/Boss_Icon|Boss_Portrait/{key}.png, falls back to .webp, hidden if both are missing.
// Every file is named by the boss key (Fandom wiki banners / icons, 24/11/2026)
function bimgErr(el){if(!el.dataset.f){el.dataset.f=1;el.src=el.src.replace(/\.png$/,'.webp')}else{(el.closest('.bhero,.lbg')||el).remove()}}
const bossImg=(k,kind,c)=>`<img class="${c}" src="BlueArchive_TA_GA_Bosses_HD/Boss_${kind}/${k}.png" alt="" loading="lazy" onerror="bimgErr(this)">`;
// Tiers = Game8 JP 最強ランキング (game8.jp/blue-archive/635287, updated 30/11/2026); JP runs ~6 months ahead of Global.
// SS+ / SS rows: [name, UE, slot, ammo, why]; S / A / B–C rows: [name, UE], their "why" lives in WHY below.
// "why" = Game8's 評価点 bullets in Vietnamese, points split by ' · ' (shown as a list in the student popup)
const SSP=[
 ['Hina (Dress)',3,'Striker','E','EX damage cực cao, chọn được hướng bắn · Hiệu quả đạn đỏ rất lớn, càn quét boss giáp đỏ · Hiếm hoi có chỉ số xuyên DEF'],
 ['Hanako (Swimsuit)',3,'Striker','S','Thanh nước đầy bao nhiêu thì tung EX liên tiếp bấy nhiêu lần · EX chỉ 2 cost mà AoE rộng, damage cao · Vùng giảm DEF của BS rất tốt · Mạnh khắp nơi: raid, map, PvP'],
 ['Neru (School)',3,'Striker','P','DPS đạn vàng đơn mục tiêu thuộc hàng mạnh nhất game · Mỗi lần dùng EX damage lại tăng thêm · Có mặt ở gần như mọi boss giáp vàng'],
 ['Hoshino (Armed)',2,'Striker','M','Dạng Tank: khiên vật cản của EX rất trâu, đòn đánh giảm DEF địch · Dạng Attacker: EX AoE rộng, damage cao, mọi đòn bỏ qua 85% DEF · DPS hợp nhất cho Perorodzilla'],
 ['Hoshino (Swimsuit)',2,'Striker','E','EX buff hiệu quả đạn đỏ + ATK rất mạnh · Trong lúc EX còn hiệu lực, cả đội hồi cost nhanh hơn · Là Support mà vẫn rất trâu'],
 ['Mika (Swimsuit)',2,'Striker','S','EX chọn mục tiêu, damage cực cao · Mọi đòn chắc chắn chí mạng nên damage ổn định · Hiệu quả đạn tím cao, rất mạnh với boss giáp tím'],
 ['Aris (Armed)',2,'Striker','M','Dùng EX lên chính mình để tích năng lượng, damage nhân lên · Mọi damage của Aris đều tính là damage EX (ăn trọn buff EX của Kisaki, Niko…) · Có 2 buff damage vĩnh viễn'],
 ['Kei',2,'Striker','M','EX đặt vùng cho đồng đội 3 buff cùng lúc · EX chỉ 2 cost, xoay vòng dễ · Tích damage của đồng đội rồi bắn ra, tự góp damage'],
 ['Iroha (Swimsuit)',2,'Striker','E','Chọn đồng đội có Crit DMG cao nhất làm Partner · EX gắn "Vali" tích damage của Partner rồi nổ ra · Đi cặp rất hợp với Ibuki (Swimsuit)'],
 ['Shiroko (Swimsuit)',2,'Special','M','EX vừa giảm DEF vừa gây damage hệ số cao · Đầu trận buff tỉ lệ chí mạng cả đội + giảm cost EX đầu · SS tăng hồi cost, cả đội tung EX nhiều hơn hẳn'],
 ['Kisaki',2,'Special','S','EX tăng damage EX cho DPS · SS tăng hồi cost cho cả đội · Dùng được ở gần như mọi nội dung'],
 ['Rio',2,'Special','M','Support duy nhất chép được EX của đồng đội · BS giảm DEF địch rất tốt · Có mặt ở gần như mọi nội dung'],
 ['Nagisa (Swimsuit)',2,'Special','S','Cho đồng đội Cost Over (dùng EX khi chưa đủ cost) · BS giảm kháng Crit DMG của địch · Gần như bắt buộc ở mọi độ khó cao'],
 ['Michiru (Dress)',2,'Special','E','Giảm cost đầu trận mạnh nhất game · SS tăng hồi cost, xoay skill thoải mái · Hồi máu đơn 2 cost, dễ dùng'],
 ['Ibuki (Swimsuit)',0,'Special','E','EX tăng Crit DMG cho 2 đồng đội · Buff thêm theo vai trò từng người (Tank, Attacker, Support, Healer) · Cực hợp với Iroha (Swimsuit)']];
const SS=[
 ['Wakamo',2,'Striker','M','EX đơn mục tiêu thuộc hàng mạnh nhất · BS cũng gây damage cao · Rất mạnh khi đánh boss'],
 ['Mika',3,'Striker','P','EX hệ số cực lớn · Mọi đòn chí mạng nên damage ổn định · Là DPS mà trâu bất ngờ'],
 ['Hare (Camp)',1,'Striker','E','EX 2 cost buff ATK mạnh · BS cũng buff ATK cho cả vùng · Buffer ở slot Striker rất hiếm'],
 ['Shiroko*Terror',2,'Striker','M','EX tự buff cực mạnh (tỉ lệ chí mạng + Crit DMG) · Sau EX đòn thường mạnh lên · SS tăng hiệu quả đạn xanh và giúp trụ lại khi sắp gục'],
 ['Kokona',1,'Striker','P','EX 2 cost hồi máu lớn · Cứ 100 đòn chí mạng của đội lại hồi máu · SS giảm cost EX cho cả đội'],
 ['Kayoko (New Year)',0,'Striker','M','EX cộng thêm hiệu quả đạn xanh rất lớn · BS buff tỉ lệ chí mạng mạnh · SS khó canh nhưng mạnh'],
 ['Aru (Dress)',0,'Striker','P','EX tăng mạnh Crit DMG · BS có hồi máu nhẹ · Dùng được ở nhiều nội dung'],
 ['Mari (Pop Idol)',2,'Striker','E','EX 2 cost hồi máu, hồi dư thành máu ảo · Dùng EX 3 lần thì cả đội giảm cost · BS hồi máu nhiều'],
 ['Seia',0,'Striker','P','EX giảm cost EX cho đồng đội · BS cộng hiệu quả đạn vàng mạnh · Dùng EX 3 lần thì có khiên cho mình và đồng đội'],
 ['Hikari',1,'Striker','S','EX buff hiệu quả đạn tím và giảm cost phụ của EX · BS cũng buff đạn tím · Cực mạnh với boss giáp tím'],
 ['Seia (Swimsuit)',0,'Striker','P','Buff damage EX kéo dài hơn Kisaki · Hồi máu cho mình và 1 đồng đội · Dùng thay phiên với Kisaki tùy trận'],
 ['Suzumi (Magical)',0,'Striker','S','EX đầu tiên buff được vật triệu hồi · BS giảm né tránh của địch · Dùng EX xong hồi cost rất nhanh'],
 ['Satsuki (Swimsuit)',2,'Striker','S','EX hồi máu đồng đội và chính mình · Là healer mà còn giảm DEF địch · Mạnh ở Hieronymus và Geburah'],
 ['Fuuka (New Year)',1,'Special','P','EX 2 cost giảm nửa cost EX kế tiếp, cực mạnh · Kèm buff Crit DMG · BS cấp khiên giúp đội trụ'],
 ['Himari',0,'Special','P','EX tăng mạnh ATK cho DPS · SS tăng hồi cost cho cả đội · Dùng được ở mọi nội dung'],
 ['Ako',0,'Special','M','EX tăng damage DPS (tỉ lệ chí mạng + Crit DMG) · BS hồi máu nhiều · Dùng được ở mọi nội dung'],
 ['Reisa (Magical)',0,'Special','S','EX triệu hồi phân thân để buff và hồi máu · Buff Crit DMG mạnh · Chỉ cần có trong đội là cả đội +ATK'],
 ['Himari (Armed)',2,'Special','P','Gặp boss giáp vàng, EX làm được cả hồi máu, buff lẫn debuff · Còn buff Crit DMG cho 1 người · SS tăng hồi cost']];
const z=s=>s.split('|').map(n=>[n,0]);
const S=[['Tsubaki',3],['Koharu',3],['Iori',3],['Aru',2],['Nozomi',2],['Maki',2],['Rio (Armed)',2],['Shun',1],['Kurumi',1],['Niko',1],['Makoto (Swimsuit)',1],['Hibiki',1],['Kotama',1],
 ...z('Yuuka (Track)|Mine|Midori (Maid)|Cherino|Kanna (Swimsuit)|Ui|Aris (Maid)|Atsuko|Sakurako (Pop Idol)|Yuuka (Pajamas)|Sena (Casual)|Kanoe|Haruka (Dress)|Haruka (New Year)|Tomoe (Qipao)|Shizuko (Swimsuit)|Atsuko (Swimsuit)|Akari (New Year)|Misaki (Swimsuit)')];
const A=[['Yuuka',3],['Momoi',3],['Utaha',3],['Koharu (Swimsuit)',2],['Serina',2],['Eimi',2],['Hanako',2],['Ibuki',2],['Kayoko',2],['Azusa',2],
 ['Iroha',1],['Haruna (New Year)',1],['Toki (Armed)',1],['Mine (Pop Idol)',1],['Konoka',1],['Natsu',1],['Akane',1],['Shigure (Hot Spring)',1],['Hina',1],['Tsukuyo (Dress)',1],
 ...z('Noa|Kaede|Saki|Miyo|Reisa|Neru|Miyako|Miyako (Swimsuit)|Hinata|Tsukuyo|Kazusa|Natsu (Band)|Juri (Part-Timer)|Asuna (School)|Rabu|Ui (Swimsuit)|Saki (Swimsuit)|Eimi (Swimsuit)|Chinatsu (Hot Spring)|Serina (Christmas)|Nodoka (Hot Spring)|Ayane (Swimsuit)|Kirino (Swimsuit)|Karin (School)|Akane (School)|Ichika (Swimsuit)|Erika'
  +'|Takane|Kasumi|Aoba|Saori (Dress)|Saori (Swimsuit)|Chiaki|Reijo|Meru|Nonomi (Swimsuit)|Miyu|Miyu (Swimsuit)|Hiyori (Swimsuit)|Toki (Bunny)|Kotama (Camp)|Sakurako|Yuzu (Maid)|Yuzu|Momoi (Maid)|Mimori (Swimsuit)|Otogi|Yukari (Swimsuit)|Chiaki (Swimsuit)|Tomoe')];
// every other JP student (SchaleDB JP list, 04/12/2026), so anyone can mark their own roster: B–C until Game8 (data/tier.js)
// ranks them, and "not owned" by default (rOwn0) so the owner's 216-student report stays the same
const RNEW=new Set(('Azusa (Swimsuit)|Hina (Swimsuit)|Iori (Swimsuit)|Neru (Bunny)|Karin (Bunny)|Aru (New Year)|Mutsuki (New Year)|Marina|Izuna (Swimsuit)|Chise (Swimsuit)|Mari (Track)|Toki|Misaka Mikoto|Shokuhou Misaki|Kikyou|Ako (Dress)|Kayoko (Dress)|Kazusa (Band)|Yoshimi (Band)|Kirara|Marina (Qipao)|Noa (Pajamas)|Rei'
 +'|Hasumi (Swimsuit)|Eri|Fuyu|Subaru|Eimi (Armed)|Rena|Nagusa (Swimsuit)|Shun (Swimsuit)|Shunling (Swimsuit)|Kisaki (Swimsuit)|Kokoro|Kotone|Anna|Tsumugi|Hifumi (Racing)|Manami|Hibiki (Cheer Squad)|Mashiro (Swimsuit)|Hatsune Miku|Hanae (Christmas)|Nagisa|Minori|Hinata (Swimsuit)'
 +'|Makoto|Fubuki (Swimsuit)|Satsuki|Maki (Camp)|Izumi (New Year)|Sumire (Part-Timer)|Pina (Guide)|Niya|Kikyou (Swimsuit)|Ritsu|Yakumo|Yuzu (Armed)|Koyuki (Pajamas)|Mutsuki (Dress)|Kasumi (Swimsuit)|Erina|Azusa (Racing)|Urara|Saten Ruiko|Rana|Shimiko (Magical)|Ikumi|Mami').split('|'));
const BC=[['Hasumi (Track)',3],['Hifumi',2],['Mutsuki',2],['Midori',2],['Haruka',2],['Junko',2],['Mari',2],['Tsurugi',1],
 ...'Airi|Yoshimi|Momiji|Pina|Chinatsu|Chise|Hasumi|Akari|Fuuka|Ayane|Hanae|Shizuko|Suzumi|Sumire|Serika|Asuna (Bunny)|Kotori|Shimiko|Haruna|Hoshino'.split('|').map(n=>[n,1]),
 ...z('Izuna|Shun (Small)|Kirino|Nonomi|Mimori|Airi (Band)|Shiroko|Asuna|Sena|Juri|Hare|Mashiro|Renge|Kanna|Mina|Rumi|Ichika|Megu|Kotori (Cheer Squad)|Haruna (Track)|Wakamo (Swimsuit)|Akane (Bunny)|Izumi|Junko (New Year)|Kaho|Hifumi (Swimsuit)|Nodoka|Shigure|Serika (New Year)|Hiyori|Saori|Umika|Saya|Karin|Misaki|Moe|Serika (Swimsuit)|Yukari|Tsubaki (Guide)|Shiroko (Cycling)|Aris|Chihiro|Moe (Swimsuit)|Nagusa|Koyuki|Utaha (Cheer Squad)|Izumi (Swimsuit)|Tsurugi (Swimsuit)|Fubuki|Michiru|Renge (Swimsuit)|Cherino (Hot Spring)|Saya (Casual)'),...[...RNEW].map(n=>[n,0])];
// why tier S / A students are strong (Game8 評価点, 30/11/2026)
const WHY={
 'Yuuka (Track)':'EX dời cả đội trên vùng rộng và cấp khiên · BS giúp tự trụ · Rất hợp Goz và Shiro & Kuro',
 'Mine':'EX lao tới gom địch, gắn 2 debuff · BS giảm DEF và né tránh của địch · Mạnh ở nội dung khó',
 'Midori (Maid)':'EX 5 cost nặng nhưng hệ số trên 1700% · SS tự buff chí mạng cùng lúc tung EX · BS tự buff ATK thường xuyên',
 'Maki':'BS giảm DEF rất mạnh · Vừa giảm DEF vừa gây damage · Đổi được bằng xu Total Assault',
 'Tsubaki':'Tank né tránh cao, dùng được rất nhiều nơi · Tự hồi máu khi máu thấp · Học sinh 2★ nên dễ có',
 'Cherino':'SS tăng hồi cost cho đội · EX đánh vùng siêu rộng · BS gắn Focus Fire và giảm kháng chí mạng',
 'Shun':'BS cho 3,8 cost ngay đầu trận, thuộc hàng mạnh nhất · SS tăng damage lên địch cỡ vừa · Rất mạnh ở PvP',
 'Koharu':'EX vừa hồi máu vùng vừa gây damage vùng · BS hồi nhiều, ra nhanh · Healer ở slot Striker rất hiếm',
 'Kanna (Swimsuit)':'EX 2 cost đánh đơn kèm giảm DEF mạnh · Giảm damage nhận và tăng HP nên trụ tốt · Có mặt là mình và slot Special +ATK',
 'Ui':'EX giảm nửa cost, cực mạnh · BS tăng tỉ lệ chí mạng · Hợp với DPS có EX đắt như Mika',
 'Iori':'EX rẻ mà damage rất cao · SS đánh thêm, ăn khớp với EX · Chính xác cao nên đánh tốt cả tank né',
 'Aru':'EX đánh 1 địch và vùng quanh nó rất mạnh · Dùng được từ map tới Total Assault · Tự buff, là DPS chí mạng hoàn chỉnh',
 'Aris (Maid)':'EX đơn mục tiêu damage cao · UE làm BS mạnh hẳn · DPS đạn xanh tốt ở địa hình đô thị',
 'Atsuko':'EX hồi máu vùng quanh mình · BS tăng né tránh cho đồng đội trong vùng · Passive và SS tự tăng né',
 'Sakurako (Pop Idol)':'EX buff chí mạng cho mình và học sinh slot Special · SS buff thêm Crit DMG · Mạnh ở Gregorius và Joint Firing Drill',
 'Yuuka (Pajamas)':'EX giảm DEF rất mạnh lên địch giáp đỏ · BS tự hồi máu · Mỗi lần được hồi lại tăng DEF',
 'Sena (Casual)':'EX hồi máu liên tục trên vùng rộng · BS tăng lượng hồi · Cực mạnh ở Kurokage',
 'Nozomi':'EX tiêu thêm cost để tăng damage · SS: mọi đòn chắc chắn chí mạng · DPS hợp nhất cho Tiphareth (Final Restriction Release)',
 'Kanoe':'EX hồi máu liên tục và giải debuff · SS tăng hồi cost, hợp nhiều đội · Rất mạnh ở Perorodzilla',
 'Rio (Armed)':'Debuff mới: địch nhận thêm damage hiệu quả · EX 4 cost đánh đơn rất mạnh · BS tăng Crit DMG',
 'Niko':'EX và SS tăng mạnh damage EX của đồng đội · EX còn giải 1 debuff · BS đốt cháy 3 địch',
 'Kurumi':'Skill tăng hồi cost rất mạnh · Rất trâu · Làm choáng được 1 địch',
 'Haruka (Dress)':'DPS đạn đỏ tự mất máu để đổi lấy damage · EX bỏ qua phần lớn DEF · DPS hợp nhất cho Drum Crab',
 'Makoto (Swimsuit)':'EX rất mạnh khi trúng từ 3 địch · Giảm DEF địch giáp xanh · Mạnh ở Chesed (Grand Assault) và Perorodzilla',
 'Hibiki':'EX AoE rộng, damage cao · UE làm BS mạnh hẳn · Dùng tốt ở map lẫn PvP',
 'Haruka (New Year)':'SS tăng hồi cost, đây là điểm mạnh nhất · BS giảm kháng chí mạng của địch',
 'Tomoe (Qipao)':'EX kéo 5 mục tiêu lại gần, kèm buff hoặc debuff · BS và SS buff ATK lớn · Mạnh ở nội dung khó',
 'Shizuko (Swimsuit)':'EX dời chỗ và cấp khiên · BS buff DPS chính · SS buff ATK cả đội',
 'Kotama':'EX buff nhiều đồng đội cùng lúc · SS buff ATK cả đội · Dùng được ở nhiều nội dung',
 'Atsuko (Swimsuit)':'EX 2 cost hồi máu đơn mạnh · SS tăng tốc đánh · Hồi nhiều, dễ dùng',
 'Akari (New Year)':'EX buff hiệu quả đạn xanh và tốc đánh · SS cũng buff đạn xanh · Mạnh ở nội dung khó',
 'Misaki (Swimsuit)':'EX vùng tròn, địch càng nhiều debuff damage càng cao · Cả đội +hiệu quả đạn đỏ · DPS hợp nhất cho Gregorius',
 'Reisa':'EX 3 cost đánh vùng và tự giải debuff · BS tự hồi máu liên tục · Dùng EX thì giảm DEF và khiêu khích địch',
 'Yuzu':'EX ra chí mạng là damage rất cao · Mạnh ở Binah và nhiều raid khác · Rất hợp với học sinh buff tỉ lệ chí mạng',
 'Yuuka':'Tank HP và né tránh cao · EX tự cấp khiên · Tự hồi máu, không cần healer slot Special',
 'Momoi (Maid)':'EX tăng sức đòn thường, damage bền · Dùng EX được thêm đạn · Tăng Crit DMG',
 'Momoi':'EX 3 cost dọn lính rất tốt · Đi cùng Midori thì EX mạnh hơn · Nhiều skill tự buff',
 'Meru':'EX 5 cost đánh đơn và gây damage theo thời gian · Tính cả damage cộng thêm thì tổng damage cao · Mạnh ở Binah, Hovercraft',
 'Miyu':'EX tăng damage tức thời lên 1 địch · Passive và SS tăng Crit DMG · BS cũng đánh thêm lên 1 địch',
 'Miyako (Swimsuit)':'Tank đạn đỏ HP và né cao · EX 2 cost giảm kháng Crit DMG của địch · Hợp nhiều raid: Gregorius, Chesed',
 'Miyako':'EX 3 cost đánh đơn kèm làm choáng · Tăng HP, giảm damage nhận nên rất trâu · Hợp với Kayoko',
 'Hiyori (Swimsuit)':'EX 4 cost hệ số trên 1400% · SS cho tung EX 2 lần liền · BS và Passive tự buff chí mạng',
 'Hinata':'EX AoE rộng, damage cao · Mạnh ở nội dung khó · UE gần như bắt buộc',
 'Hina':'EX 7 cost nặng nhưng mạnh và rộng · UE thêm buff ATK · Cực mạnh ở Kurokage (giáp đỏ)',
 'Haruna (New Year)':'EX tốt cả đánh đơn lẫn đánh vùng · Mở ES được thêm hiệu quả đạn đỏ · Mạnh ở Kaiten và PvP; có tỉ lệ giảm DEF',
 'Nonomi (Swimsuit)':'DPS đánh thường, dễ dùng · Tăng tốc đánh cho vùng quanh mình · Mạnh ở Hieronymus (đô thị)',
 'Noa':'Focus Fire kéo dài + giảm DEF hệ số cao · SS kéo dài thời gian EX · Mạnh ở Goz',
 'Neru':'EX 2 cost, dễ xoay skill · EX 60 hit mạnh trong vài tình huống · UE T2 tăng thêm sức đánh',
 'Natsu':'Tank Striker hồi được máu và giải debuff · Hợp nhất với Perorodzilla · BS buff ATK đồng đội',
 'Tomoe':'EX 3 cost buff Crit DMG và tỉ lệ chí mạng · EX còn tăng tốc chạy · Đánh thêm lên địch có khiên',
 'Toki (Bunny)':'EX 2 cost đánh đơn, dễ dùng · BS gây damage và giảm kháng chí mạng · Dùng EX thì có thêm hiệu quả đạn đỏ',
 'Tsukuyo':'EX: mỗi lần bị đánh lại hồi máu · BS giảm DEF địch cỡ vừa · Bị CC thì tự hồi máu',
 'Sakurako':'EX 4 cost đánh đơn kèm Focus Fire · Đòn thường được cộng damage · Có tăng tốc đánh nên sau EX damage rất cao',
 'Saki (Swimsuit)':'EX 4 cost đánh đơn kèm 3 debuff (DEF, ATK, kháng chí mạng) trong 50 giây · Có mặt là mình và slot Special +ATK',
 'Saori (Swimsuit)':'EX gây Chill (damage theo thời gian) trên vùng rộng · Nhiều buff ATK tự có · Rất mạnh ở Chokmah (Final Restriction Release)',
 'Koharu (Swimsuit)':'EX 3 cost đánh vùng, rộng và mạnh · Đánh thêm lên địch cỡ vừa · Học sinh sự kiện, có miễn phí',
 'Kotama (Camp)':'EX 6 cost đánh đơn kèm hỗn loạn · Có UE thì CC kéo rất lâu · Mạnh ở Hod, Hovercraft',
 'Kayoko':'Support gây được trạng thái Sợ hãi · EX damage vùng rộng kèm Sợ hãi · Rất mạnh ở Hovercraft',
 'Kasumi':'EX đánh vùng kèm debuff · SS damage mạnh · Mạnh ở Kurokage (vừa damage vừa debuff)',
 'Kazusa':'EX 4 cost đánh đơn và nạp đạn · Nạp đạn kích hoạt SS · Khi nạp đạn: tăng ATK, đổi lại giảm tốc đánh',
 'Eimi':'EX hồi máu nhiều · UE T2 làm BS mạnh hẳn · Tank chính cho Binah',
 'Ui (Swimsuit)':'EX +70,1% hiệu quả đạn vàng · BS +28,9% hiệu quả đạn vàng · Dùng EX 2 lần thì tăng ATK',
 'Ibuki':'Đi cùng Iroha, EX thành đòn AoE cực rộng · EX tự hồi máu (khi không ngồi xe tăng) · BS giảm ATK địch',
 'Azusa':'EX 5 cost nặng nhưng hệ số trên 2000% · BS giảm DEF, kiêm hỗ trợ · Thuộc nhóm hợp nhất cho Hieronymus',
 'Akane':'EX 2 cost giảm DEF tốt · Chỉ cần nâng EX, dễ nuôi · Mạnh ở Binah',
 'Reijo':'Tăng mạnh damage Chill (lạnh) · Tăng cả damage Poison (trúng độc) · Dùng EX thì tăng hồi cost',
 'Chiaki':'EX hệ số cực lớn (không chí mạng) · SS tự buff damage EX · BS tăng hiệu quả đạn tím',
 'Asuna (School)':'EX buff ATK cho slot Special, rất hiếm · BS hồi máu vùng mạnh · SS buff ATK slot Special vĩnh viễn',
 'Juri (Part-Timer)':'EX gây Chill và CC · Bị CC thì tự hồi máu · Mạnh ở Hovercraft phase 1',
 'Saori (Dress)':'EX vùng rộng, dễ dùng · Vừa tăng hồi cost vừa buff tốc đánh · Rất mạnh ở Tiphareth (Final Restriction Release)',
 'Aoba':'EX vừa di chuyển vừa đánh · BS và SS tăng DEF · Tank hợp nhất cho Tiphareth (Final Restriction Release)',
 'Natsu (Band)':'EX hồi máu liên tục trên vùng rộng · Giảm ATK địch giúp đội trụ · Rất hợp với các thành viên Band khác',
 'Yukari (Swimsuit)':'EX vùng tròn hệ đạn vàng, khá hiếm · BS tăng hiệu quả đạn vàng · Dùng EX nhiều lần thì tăng hồi cost',
 'Miyo':'Buff tốc đánh cho nhiều người, rất hiếm · Tự gây damage khá · Mạnh ở Yesod phase 2',
 'Rabu':'EX gọi tới 3 lính Helmet Gang · Càng nhiều lính càng mạnh · EX đánh kèm làm choáng',
 'Takane':'EX 2 cost, dễ dùng và mạnh · Giảm kháng chí mạng của địch · Khác biệt rõ với các healer khác',
 'Tsukuyo (Dress)':'EX dời chỗ và dựng vật cản · Máu thấp tự bật khiên · Có khiên thì hồi máu liên tục',
 'Toki (Armed)':'EX chọn được: làm choáng hoặc giải debuff · Gặp giáp vàng còn góp damage · Mạnh ở Hovercraft, Hod',
 'Konoka':'Bị đánh thì tự hồi máu · Khiêu khích được 1 địch · Mạnh ở PvP',
 'Otogi':'DPS đạn đỏ chủ yếu bằng đòn thường · Nhiều buff tự có · Mạnh ở Set (giáp đỏ)',
 'Yuzu (Maid)':'EX AoE đạn đỏ rộng và mạnh · DPS hợp với Gregorius · Mạnh ở PvP như DPS vùng',
 'Miyu (Swimsuit)':'EX vùng rộng, chắc chắn chí mạng · Học sinh sự kiện · SS tăng Crit DMG',
 'Mimori (Swimsuit)':'EX dựng vật cản tốt · Hợp với DPS đánh thường · Mạnh ở nội dung khó',
 'Hanako':'Có UE T2 thành healer "đặt đó là xong" · Toàn skill thiên về giúp đội trụ',
 'Nodoka (Hot Spring)':'EX hồi máu liên tục, đơn hay vùng đều được · Mạnh ở nội dung khó cần trụ · SS buff ATK',
 'Serina':'EX dời 1 đồng đội và hồi máu · Học sinh 1★, dễ có · Rất mạnh khi mới chơi',
 'Shigure (Hot Spring)':'EX hồi máu liên tục cả vùng 30 giây · BS hồi 4 người · SS tăng Crit DMG đồng đội',
 'Saki':'EX 5 cost đánh vùng · Damage lớn lên địch cỡ to · Địch càng nhiều debuff damage càng cao',
 'Kirino (Swimsuit)':'Dựng vật cản đỡ đòn · BS buff ATK đồng đội · SS buff ATK cả đội',
 'Kaede':'EX 4 cost cấp khiên · Mỗi 40 giây tăng DEF cho 1 người · UE T2 giảm cost EX',
 'Eimi (Swimsuit)':'EX dời nhiều đồng đội · Chủ yếu dùng để né ở Goz · BS và SS tăng tốc đánh',
 'Utaha':'EX và BS gọi tháp pháo, damage bền · UE T2 gọi được 3 tháp · Mạnh ở PvP và Hovercraft',
 'Iroha':'EX mạnh ở map và Bounty · BS dọn lính tốt · Đi cùng Ibuki thì mạnh hẳn',
 'Ayane (Swimsuit)':'EX gọi tàu bay "Amagumo" bắn địch · SS tăng Crit DMG cả đội · Dùng được ở nhiều nội dung',
 'Karin (School)':'EX đánh đơn, địch càng ít máu damage càng cao · SS buff ATK cả đội · Mạnh ở Geburah',
 'Akane (School)':'EX gây debuff tăng damage hiệu quả địch nhận, khá hiếm · BS hệ số cao · Mạnh ở Geburah',
 'Erika':'Giải tới 3 debuff kèm hồi máu ít · Buff Crit DMG mạnh · Hợp nhất cho Drum Crab phase 2',
 'Chiaki (Swimsuit)':'DPS đạn vàng cho Geburah giáp vàng (Grand Assault) · EX 2 đòn, xuyên khiên · Có thể dùng ở PvP',
 // these four are only in Game8's Total Assault table; points taken from their own Game8 pages (25/11/2026)
 'Mine (Pop Idol)':'EX chỉ 3 cost dời mình + 3 đồng đội tới sân khấu, kèm +tốc đánh · BS giảm ATK địch (ít nhất ~20%, 20 giây) · Gần như bắt buộc ở Geburah từ Insane trở lên; điểm yếu: không tự hồi máu, trụ kém hơn tank thường',
 'Chinatsu (Hot Spring)':'EX chỉ 2 cost: +60% tốc đánh cho 1 đồng đội · BS thêm +35% tốc đánh · Hợp DPS đánh thường; xếp S ở Shiro & Kuro và Set',
 'Serina (Christmas)':'Buffer Crit DMG hiếm ở slot Striker (EX + BS) · Không tăng tỉ lệ chí mạng nên hợp DPS luôn chí mạng (Mika, Saori) · Thay được Aru/Ako (Dress)',
 'Ichika (Swimsuit)':'EX 2 cost giảm kháng Crit DMG + gắn Focus Fire, rất hiếm · BS giảm thêm kháng chí mạng, cộng dồn với EX · Mạnh ở Goz, Yesod và Set'};

// saved progress (this browser only): UE overrides the player marked in the growth popup
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},
 del(k){try{localStorage.removeItem(k)}catch(e){}}};
// pkgG: student search matches word by word, punctuation-free — "Hina Dress"
// finds Hina (Dress), "Shiroko Terror" finds Shiroko*Terror. Declared here,
// before setScope() runs applyFilter() during initial evaluation (TDZ trap).
const stuNorm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
const stuMatch=(name,q)=>{const forms=Object.keys(FORM).filter(f=>FORM[f][0].toLowerCase()===String(name).toLowerCase());
 const n=stuNorm([name,...forms].join(' '));return stuNorm(q).split(' ').filter(Boolean).every(w=>n.includes(w));};
// scan51: badge-learning shifted from localStorage to IndexedDB. Patches are large numeric arrays and
// localStorage re-parsed the whole blob on every read; IndexedDB stores them keyed by tier without
// stringifying the rest. `ba_badgelearn` (scan17) migrates in once, then the old key is dropped.
const IDB=(()=>{let dp=null;
 const open=()=>dp||(dp=new Promise((res,rej)=>{try{const r=indexedDB.open('schale_badge',1);
  r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('learn'))d.createObjectStore('learn');};
  r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);}catch(e){rej(e);}}));
 const run=(mode,fn)=>open().then(db=>new Promise((res,rej)=>{
  let tx;try{tx=db.transaction('learn',mode);}catch(e){rej(e);return;}
  const st=tx.objectStore('learn');const q=fn(st);
  tx.oncomplete=()=>res(q&&q.result);tx.onerror=()=>rej(tx.error);}));
 return {async get(k){try{return await run('readonly',st=>st.get(k));}catch(e){return null;}},
  async set(k,v){try{await run('readwrite',st=>st.put(v,k));return true;}catch(e){return false;}},
  async all(){try{return await run('readonly',st=>st.getAll());}catch(e){return null;}}};
})();
const UEX=LS.get('ba_ue',{});
// roster base, chosen once on the first visit (popup in the ROSTER block): 'demo' = the owner's roster written in this code,
// 'empty' = nobody owned and no UE until the visitor marks them. A browser that already saved roster / UE edits = 'demo', never asked.
const RBASE=LS.get('ba_rbase',null)||(LS.get('ba_roster',null)||LS.get('ba_ue',null)?'demo':null);
document.documentElement.classList.toggle('rempty',RBASE==='empty');
[SSP,SS,S,A,BC].forEach(g=>g.forEach(x=>{x[1]=x[0] in UEX?UEX[x[0]]:RBASE==='empty'?0:x[1];}));
// roster edits from the Roster screen (this browser only). RALL = the full default roster [name, tier index, UE] taken before
// anything is removed; a student marked "not owned" (o:0) then leaves every tier list, so the whole report treats them as
// not owned. Level / stars / skills: only what differs from "maxed" (Lv 90, 5★, skills 5/10/10/10) is stored.
const RST=LS.get('ba_roster',{}),RDEF={o:1,s:5,l:90,k:[5,10,10,10]};
const RSTAR={};('Izuna:4|Shun (Small):4|Seia (Swimsuit):4|Yuuka (Track):4|Suzumi (Magical):4|Aoba:4|Miyo:4|Reisa (Magical):4|Ibuki (Swimsuit):4|Kirino (Swimsuit):4|Nonomi:4|Neru:4|Mimori:4|Airi (Band):4|Shiroko:4|Kirino:5|Noa:4|Asuna:5|Saori (Swimsuit):4|Sena:4|Juri:5|Miyako:4|Hare:4|Karin (School):4|Mashiro:4|Kaede:4|Renge:3|Sakurako (Pop Idol):3|Ako:3|Aru (Dress):3|Kayoko (New Year):3|Himari:3|Ui:3|Kanna (Swimsuit):3|Sena (Casual):3|Mine:3|Kazusa:3|Atsuko:3|Erika:4|Natsu (Band):3|Chiaki:3|Cherino:3|Meru:3|Reijo:3|Ayane (Swimsuit):3|Akari (New Year):3|Miyako (Swimsuit):3|Mina:3|Rumi:3|Nonomi (Swimsuit):3|Ichika:3|Eimi (Swimsuit):3|Ui (Swimsuit):3|Rabu:3|Megu:3|Atsuko (Swimsuit):3|Miyu:3|Asuna (School):3|Kanna:3|Saki (Swimsuit):3|Kotori (Cheer Squad):3|Haruna (Track):3|Wakamo (Swimsuit):4|Miyu (Swimsuit):3|Saya (Casual):3|Akane (Bunny):3|Saki:3|Izumi:3|Junko (New Year):3|Kaho:3|Hiyori (Swimsuit):3|Hifumi (Swimsuit):3|Toki (Bunny):3|Juri (Part-Timer):3|Kotama (Camp):3|Sakurako:3|Nodoka (Hot Spring):3|Shigure:3|Takane:3|Serika (New Year):3|Hiyori:3|Yuzu (Maid):3|Saori:3|Serina (Christmas):3|Mimori (Swimsuit):3|Umika:3|Hinata:3|Yuzu:3|Saya:3|Haruka (New Year):3|Karin:4|Misaki:3|Momoi (Maid):3|Moe:3|Serika (Swimsuit):3|Yuuka (Pajamas):3|Aris (Maid):3|Midori (Maid):3|Yukari:3|Tsubaki (Guide):3|Saori (Dress):3|Kanoe:3|Tsukuyo:3|Misaki (Swimsuit):3|Yukari (Swimsuit):3|Aris:3|Chihiro:3|Moe (Swimsuit):3|Nagusa:3|Shiroko (Cycling):3|Utaha (Cheer Squad):3|Tomoe (Qipao):3|Haruka (Dress):3|Reisa:3|Chinatsu (Hot Spring):4|Kasumi:3|Akane (School):3|Koyuki:3|Cherino (Hot Spring):3|Izumi (Swimsuit):2|Tsurugi (Swimsuit):2|Tomoe:2|Shizuko (Swimsuit):2|Fubuki:2|Michiru:2|Nodoka:2|Renge (Swimsuit):3|Otogi:2|Ichika (Swimsuit):1|Chiaki (Swimsuit):3').split('|').forEach(p=>{const i=p.lastIndexOf(':');RSTAR[p.slice(0,i)]=+p.slice(i+1);});
const rStar0=n=>RBASE==='empty'?5:(RSTAR[n]??5);
const rOwn0=n=>RBASE==='empty'||RNEW.has(n)?0:1;
const RALL=[SSP,SS,S,A,BC].flatMap((g,t)=>g.map(x=>[x[0],t,x[1]]));
const rget=n=>{const r=RST[n]||{};return {o:r.o??rOwn0(n),s:r.s??rStar0(n),l:r.l??90,k:Array.isArray(r.k)?r.k:RDEF.k};};
[SSP,SS,S,A,BC].forEach(g=>{for(let i=g.length;i--;)if(rget(g[i][0]).o===0)g.splice(i,1);});
// role · ammo · armor · slot of every roster student (Blue Archive Wiki "Characters" table, 11/2026)
// code: role T Tank / A Dealer / H Healer / S Support / X Tactical Support · ammo E P M S · armor l h s e c · 1 Striker / 0 Special
const STAT={};('Hina (Dress):AEe1|Hanako (Swimsuit):ASh1|Neru (School):APe1|Hoshino (Armed):TMh1|Hoshino (Swimsuit):SEs1|Mika (Swimsuit):ASs1|Aris (Armed):AMc1|Kei:SMc1|Mari (Pop Idol):HEh1|Kisaki:SSe0|Rio:SMe0|Nagisa (Swimsuit):SSe0|Himari (Armed):XPe0|Shiroko (Swimsuit):AMl0|Michiru (Dress):HEl0|Iroha (Swimsuit):AEs1|Ibuki (Swimsuit):SEs0'
 +'|Mika:APl1|Shiroko*Terror:AMs1|Wakamo:AMl1|Kokona:HPs1|Hikari:SSl1|Satsuki (Swimsuit):HSe1|Fuuka (New Year):SPs0|Hare (Camp):SEl1|Kayoko (New Year):SMs1|Aru (Dress):SPh1|Seia:SPe1|Seia (Swimsuit):SPs1|Suzumi (Magical):SSs1|Himari:SPl0|Ako:SMh0|Reisa (Magical):HSs0'
 +'|Tsubaki:TPs1|Koharu:HEh1|Iori:APh1|Aru:AEl1|Nozomi:ASl1|Maki:APl1|Rio (Armed):AEs1|Shun:AEl1|Kurumi:TEl1|Niko:SEe1|Makoto (Swimsuit):AMh1|Tsukuyo (Dress):TPl1|Yuuka (Track):TMs1|Mine:TEl1|Midori (Maid):ASl1|Cherino:APl1|Kanna (Swimsuit):SEl1|Ui:SEl1|Aris (Maid):AMl1|Atsuko:TEs1|Sakurako (Pop Idol):SEh1|Yuuka (Pajamas):TEh1|Sena (Casual):HSh1|Kanoe:TMh1|Haruka (Dress):AEl1|Haruka (New Year):SEl0|Takane:HMl1|Misaki (Swimsuit):AEs0'
 +'|Yuuka:TEh1|Momoi:APl1|Utaha:APh0|Koharu (Swimsuit):AMh1|Serina:HMl0|Eimi:TEl1|Hanako:HPs0|Mari:SMs0|Ibuki:SMh1|Hibiki:AEh0|Iroha:XMh0|Haruna (New Year):AEl1|Tsurugi:APh1|Toki (Armed):SPl1|Mine (Pop Idol):TEh1|Konoka:TMl1|Natsu:TMh1|Akane:SPl1|Kotama:SEl0|Shigure (Hot Spring):HPs0|Noa:SMs1|Kaede:SEs0|Saki:APs0|Miyo:SSe1|Reisa:TPh1|Neru:APl1|Miyako:TPh1|Miyako (Swimsuit):TEh1|Hinata:AMh1|Tsukuyo:TMl1|Kazusa:APh1|Natsu (Band):HEs1|Juri (Part-Timer):TMl1|Asuna (School):SEh1|Rabu:ASs1|Ui (Swimsuit):SPe1|Saki (Swimsuit):SEh1|Eimi (Swimsuit):SMs0|Chinatsu (Hot Spring):SMl1|Serina (Christmas):SPs1|Nodoka (Hot Spring):HEs0|Shizuko (Swimsuit):SMh0|Atsuko (Swimsuit):HSs0|Ayane (Swimsuit):XPl0|Akari (New Year):XMs0|Kirino (Swimsuit):SMh0|Karin (School):AEh0|Akane (School):AEl0|Ichika (Swimsuit):SSs0|Erika:SSl0|Tomoe (Qipao):SMs0|Saya (Casual):APs0'
 +'|Hasumi (Track):AMs1|Hifumi:SPl1|Mutsuki:AEl1|Midori:APl1|Haruka:TEl1|Kayoko:SEh1|Junko:APl1|Azusa:AEh1|Airi:SEl0|Yoshimi:APh0|Momiji:ASh1|Pina:APl1|Chinatsu:HPl0|Chise:AMh1|Hina:AEh1|Hasumi:APh1|Akari:AEh1|Fuuka:HEh0|Ayane:HPl0|Hanae:HEh0|Shizuko:SMs0|Suzumi:SEh1|Sumire:APs1|Serika:AEl1|Asuna (Bunny):SMl1|Kotori:SPl1|Shimiko:SEl0|Haruna:AMh1|Hoshino:TPh1'
 +'|Izuna:AMl1|Shun (Small):AEl1|Aoba:TSl1|Kirino:SEs1|Nonomi:APl1|Mimori:SMl1|Airi (Band):AEs1|Shiroko:AEl1|Asuna:AMl1|Saori (Swimsuit):AMh1|Sena:XMl0|Juri:SEl0|Hare:SEl0|Mashiro:AEh0|Renge:ASh1|Kanna:APh0|Chiaki:ASs1|Reijo:SMh1|Meru:APl1|Mina:SEh1|Rumi:HEh1|Nonomi (Swimsuit):AEs1|Ichika:ASh1|Megu:AEs1|Miyu:SPl1|Kotori (Cheer Squad):AEs1|Haruna (Track):HSh0|Wakamo (Swimsuit):APh1|Miyu (Swimsuit):AEl0|Akane (Bunny):AMh0|Izumi:AEl1|Junko (New Year):AMh1|Kaho:AMh1|Hiyori (Swimsuit):APh1|Hifumi (Swimsuit):XPh0|Toki (Bunny):AEl1|Kotama (Camp):SPh1|Sakurako:AMs1|Nodoka:SEh0|Shigure:AEh1|Serika (New Year):SPs0|Hiyori:SEl0|Yuzu (Maid):AEe0|Saori:AEs1|Umika:AMs1|Yuzu:APs1|Mimori (Swimsuit):SMs0|Saya:AEl0|Karin:APh0|Misaki:AEs1|Momoi (Maid):ASl1|Moe:APl0|Serika (Swimsuit):AMh0|Yukari:ASh1|Tsubaki (Guide):SPh0|Saori (Dress):ASl1|Shiroko (Cycling):AMh1|Aris:AMs1|Chihiro:APh0|Yukari (Swimsuit):APl1|Moe (Swimsuit):ASs1|Kasumi:ASh1|Nagusa:ASe1|Koyuki:AMh1|Utaha (Cheer Squad):AMs1|Izumi (Swimsuit):SEl1|Tsurugi (Swimsuit):AMs1|Tomoe:SPs1|Fubuki:APh1|Michiru:AMl1|Renge (Swimsuit):ASs1|Chiaki (Swimsuit):APh0|Otogi:AEs1|Cherino (Hot Spring):XEh0'
 // the RNEW students: SchaleDB data (get_students.ps1 -> _src/new_stat.txt, 04/12/2026; its mapping matched 214/216 of the codes above)
 +'|Azusa (Swimsuit):AMl1|Hina (Swimsuit):AEh1|Iori (Swimsuit):AEs1|Neru (Bunny):TEh1|Karin (Bunny):AMh1|Aru (New Year):APs1|Mutsuki (New Year):AMh1|Marina:TPl1|Izuna (Swimsuit):AMs1|Chise (Swimsuit):SMl1|Mari (Track):HMs1|Toki:AEe1|Misaka Mikoto:APh1|Shokuhou Misaki:SEh1|Kikyou:SSh1|Ako (Dress):SEs1|Kayoko (Dress):APl1'
 +'|Kazusa (Band):AEs1|Yoshimi (Band):AEs1|Kirara:ASl1|Marina (Qipao):APh1|Noa (Pajamas):APl1|Rei:ASl1|Hasumi (Swimsuit):APl1|Eri:ASs1|Fuyu:SSs1|Subaru:AMs1|Eimi (Armed):AEl1|Rena:SEl1|Nagusa (Swimsuit):SEh1|Shun (Swimsuit):ASl1|Shunling (Swimsuit):ASl1|Kisaki (Swimsuit):SSe1|Kokoro:SMs1|Kotone:TEs1|Anna:APl1|Tsumugi:TPs1'
 +'|Hifumi (Racing):AEs1|Manami:TSs1|Hibiki (Cheer Squad):AEl1|Mashiro (Swimsuit):AMl0|Hatsune Miku:SEl0|Hanae (Christmas):HMs0|Nagisa:AEh0|Minori:AEs0|Hinata (Swimsuit):AEl0|Makoto:APs0|Fubuki (Swimsuit):AEh0|Satsuki:AEh0|Maki (Camp):AEh0|Izumi (New Year):SEl0|Sumire (Part-Timer):SPl0|Pina (Guide):AEh0'
 +'|Niya:ASh0|Kikyou (Swimsuit):SSh0|Ritsu:SMs0|Yakumo:SEl0|Yuzu (Armed):SMs0|Koyuki (Pajamas):SMl0|Mutsuki (Dress):AMh0|Kasumi (Swimsuit):SPs0|Erina:SSl0|Azusa (Racing):SEs0|Urara:SPs0|Saten Ruiko:APs0|Rana:XEs0|Shimiko (Magical):AEl1|Ikumi:TSs1|Mami:ASh0')
 .split('|').forEach(p=>{const i=p.lastIndexOf(':'),c=p.slice(i+1);STAT[p.slice(0,i)]={r:c[0],a:c[1],m:c[2],k:c[3]==='1'};});
STAT['Hoshino (Armed)'].r2='A'; // switches between Tank and Attacker form
// function tags of every student (SchaleDB skill text, get_skills.ps1 -> _src/skills_tags.txt, 05/12/2026; owner approved the set):
// name:EX-tags.other-tags. a ATK buff · c crit buff · x EX-damage buff · e ammo buff · o cost · d DEF down · r crit-resist down ·
// h heal · s shield · t CC / taunt · m moves allies · p removes debuff · y copies an EX · k knocks back / pulls enemies ·
// 1 / 9 DPS single target / area.
// Only effects on allies / enemies count (self-only buffs say nothing about the team job). Used by the substitute suggestions (altOf)
const STAG={};('Airi (Band):1.r|Akane:d.|Akane (Bunny):1.a|Akane (School):1.c|Akari:9.|Akari (New Year):.e|Ako:c.h|Ako (Dress):c.d|Anna:1.|Aoba:k.|Aris:9.|Aris (Armed):1.|Aris (Maid):1.|Aru:9.|Aru (Dress):c.hr|Aru (New Year):1.|Asuna:1.|Asuna (Bunny):d.|Asuna (School):a.h|Atsuko:h.|Atsuko (Swimsuit):h.|Ayane:h.|Ayane (Swimsuit):.c|Azusa:1.d|Azusa (Racing):h.ce|Azusa (Swimsuit):1.d|Cherino:9.r|Cherino (Hot Spring):.c|Chiaki:1.|Chiaki (Swimsuit):1.re|Chihiro:t1.|Chinatsu:h.|Chise:9.|Chise (Swimsuit):t.|Eimi (Armed):1.|Eimi (Swimsuit):sm.|Eri:1.r|Erika:.c|Erina:s.a|Fubuki:1.ta|Fubuki (Swimsuit):9.e|Fuuka:m.|Fuuka (New Year):co.sa|Fuyu:d.|Hanae:.c|Hanae (Christmas):.c|Hanako:h.|Hanako (Swimsuit):9.d|Hare:t.|Hare (Camp):a.|Haruka (Dress):1.|Haruka (New Year):r.o|Haruna:9.|Haruna (New Year):9.d|Haruna (Track):m.da|Hasumi:1.|Hasumi (Swimsuit):9.|Hasumi (Track):1.|Hatsune Miku:h.c|Hibiki:9.c|Hibiki (Cheer Squad):9.a|Hifumi (Racing):1.c|Hikari:e.|Himari:a.o|Himari (Armed):h.co|Hina:9.|Hina (Dress):1.|Hina (Swimsuit):9.t|Hinata:9.|Hinata (Swimsuit):9.a|Hiyori:d.a|Hiyori (Swimsuit):1.|Hoshino:k.|Hoshino (Armed):9.|Hoshino (Swimsuit):ae.|Ibuki:a.|Ibuki (Swimsuit):.o|Ichika:9.|Ichika (Swimsuit):r.|Iori:9.|Iori (Swimsuit):9.|Iroha:.a|Iroha (Swimsuit):1.|Izumi:1.|Izumi (New Year):h.c|Izumi (Swimsuit):t.|Izuna:1.|Izuna (Swimsuit):1.r|Junko:9.|Junko (New Year):9.|Juri (Part-Timer):t.|Kaede:s.|Kaho:1.|Kanna:1.da|Kanna (Swimsuit):d.a|Kanoe:p.r|Karin:1.ta|Karin (Bunny):9.|Karin (School):1.a|Kasumi:d9.|Kasumi (Swimsuit):.e|Kayoko:t.|Kayoko (Dress):1.|Kayoko (New Year):e.ca|Kazusa:1.|Kazusa (Band):9.e|Kei:ae.c|Kikyou:d.eo|Kikyou (Swimsuit):.c|Kirara:1.|Kirino (Swimsuit):a.|Kisaki:x.so|Kisaki (Swimsuit):o.r|Koharu:h.|Koharu (Swimsuit):9.|Kokona:h.o|Kokoro:x.|Konoka:.t|Kotama:a.|Kotama (Camp):t.a|Kotone:.xd|Kotori:sm.|Kotori (Cheer Squad):k9.ca|Koyuki:9.|Koyuki (Pajamas):cp.|Kurumi:.ra|Maki:1.d|Maki (Camp):1.c|Makoto:9.de|Makoto (Swimsuit):9.d|Mari:sp.d|Mari (Pop Idol):h.o|Mari (Track):h.|Marina:k.|Marina (Qipao):1.|Mashiro:1.|Mashiro (Swimsuit):1.c|Megu:9.|Meru:1.|Michiru:1.|Michiru (Dress):h.ao|Midori:1.h|Midori (Maid):1.|Mika:1.|Mika (Swimsuit):1.|Mimori:m.|Mimori (Swimsuit):.s|Mine:dk.|Mine (Pop Idol):m.|Minori:9.e|Misaka Mikoto:9.|Misaki:9.|Misaki (Swimsuit):9.e|Miyako:t.|Miyako (Swimsuit):r.|Miyu (Swimsuit):9.c|Moe:9.ta|Moe (Swimsuit):9.|Momiji:9.|Momoi:9.|Momoi (Maid):1.|Mutsuki:9.|Mutsuki (Dress):1.ra|Mutsuki (New Year):9.|Nagisa:d9.hc|Nagisa (Swimsuit):c.r|Nagusa:1.|Nagusa (Swimsuit):e.r|Natsu:p.a|Natsu (Band):h.|Neru:1.|Neru (School):1.|Niko:px.|Niya:d9.ro|Noa:d.|Noa (Pajamas):1.|Nodoka (Hot Spring):.a|Nonomi:9.|Nonomi (Swimsuit):1.|Nozomi:9.|Otogi:1.|Pina:1.|Pina (Guide):1.e|Rabu:1.a|Rana:.a|Rei:9.|Reisa:p.dt|Reisa (Magical):.ca|Rena:pac.h|Renge:9.|Renge (Swimsuit):1.|Rio:ay.d|Rio (Armed):1.|Ritsu:.dc|Saki:t9.a|Saki (Swimsuit):dr.a|Sakurako:1.|Sakurako (Pop Idol):c.|Saori:1.|Saori (Dress):9.|Saori (Swimsuit):9.|Saten Ruiko:9.a|Satsuki:1.ra|Satsuki (Swimsuit):h.d|Saya:9.c|Saya (Casual):9.c|Seia:o.e|Seia (Swimsuit):x.h|Sena:.a|Serika:1.|Serika (New Year):.a|Serika (Swimsuit):9.c|Serina:m.h|Serina (Christmas):c.|Shigure:9.a|Shigure (Hot Spring):h.c|Shimiko:.s|Shiroko:1.|Shiroko (Cycling):9.|Shiroko (Swimsuit):d1.co|Shiroko*Terror:1.|Shizuko:.c|Shizuko (Swimsuit):sm.ca|Shokuhou Misaki:t.|Shun:1.|Shun (Small):1.|Shun (Swimsuit):1.|Shunling (Swimsuit):1.|Subaru:1.|Sumire:9.|Sumire (Part-Timer):.c|Suzumi:.t|Suzumi (Magical):a.|Takane:h.r|Toki:1.|Toki (Armed):tp.|Toki (Bunny):1.r|Tomoe:c.|Tomoe (Qipao):smd.a|Tsubaki:t.|Tsubaki (Guide):a.h|Tsukuyo:.d|Tsumugi:t.|Tsurugi:9.k|Tsurugi (Swimsuit):1.|Ui:ao.c|Ui (Swimsuit):em.a|Umika:1.|Urara:a.s|Utaha:1.|Utaha (Cheer Squad):1.|Wakamo:1.|Wakamo (Swimsuit):tk1.|Yakumo:t.ca|Yoshimi:tk9.|Yoshimi (Band):1.|Yukari:9.|Yukari (Swimsuit):9.|Yuuka (Pajamas):d.|Yuuka (Track):sm.|Yuzu:9.|Yuzu (Armed):oa.r|Yuzu (Maid):9.a|Ikumi:.d|Mami:1.ac')
 .split('|').forEach(p=>{const i=p.lastIndexOf(':'),[x,o]=p.slice(i+1).split('.');STAG[p.slice(0,i)]={x,o};});
// Game8 JP tiers kept fresh by GitHub (scripts/watch_tier.mjs -> data/tier.js, live once the owner merges its PR). Every roster
// student whose Game8 tier differs from the hand-written lists above moves to that list; the row keeps its UE and text. A row
// moving up into SS+ / SS gets slot + ammo from STAT and its text from WHY. Not on Game8, or no data/tier.js: hand tier stays.
{const TD=window.TIER&&window.TIER.t;
 if(TD){const G={'SS+':SSP,SS,S,A,B:BC,C:BC},TI={'SS+':0,SS:1,S:2,A:3,B:4,C:4};
  [SSP,SS,S,A,BC].forEach(g=>{for(let i=g.length;i--;){const r=g[i],s=STAT[r[0]],to=G[TD[r[0]]];
   if(!to||to===g||((to===SSP||to===SS)&&!s))continue;
   if(to===SSP||to===SS){r[2]=r[2]||(s.k?'Striker':'Special');r[3]=r[3]||s.a;r[4]=r[4]||WHY[r[0]]||'';}
   to.push(...g.splice(i,1));}});
  RALL.forEach(x=>{if(x[0] in TD&&TD[x[0]] in TI)x[1]=TI[TD[x[0]]];});}}
// battle position (Blue Archive Wiki "Characters" table, 11/2026; wiki JP-style names mapped to the Global ones used here)
{const P={F:'Neru (School)|Hoshino (Armed)|Hoshino (Swimsuit)|Mika (Swimsuit)|Mika|Tsubaki|Kurumi|Niko|Tsukuyo (Dress)|Yuuka (Track)|Mine|Atsuko|Yuuka (Pajamas)|Kanoe|Haruka (Dress)'
  +'|Yuuka|Eimi|Tsurugi|Mine (Pop Idol)|Konoka|Natsu|Reisa|Neru|Miyako|Miyako (Swimsuit)|Tsukuyo|Natsu (Band)|Juri (Part-Timer)|Rabu|Haruka|Sumire|Hoshino|Izuna|Aoba|Airi (Band)|Rumi|Megu|Utaha (Cheer Squad)|Tsurugi (Swimsuit)|Michiru'
  +'|Neru (Bunny)|Marina|Izuna (Swimsuit)|Marina (Qipao)|Kisaki (Swimsuit)|Kotone|Tsumugi|Manami|Ikumi',
 M:'Hanako (Swimsuit)|Aris (Armed)|Mari (Pop Idol)|Iroha (Swimsuit)|Shiroko*Terror|Kokona|Hikari|Satsuki (Swimsuit)|Hare (Camp)|Kayoko (New Year)|Seia|Seia (Swimsuit)|Suzumi (Magical)'
  +'|Nozomi|Rio (Armed)|Cherino|Kanna (Swimsuit)|Sakurako (Pop Idol)|Sena (Casual)|Takane|Momoi|Ibuki|Toki (Armed)|Akane|Noa|Hinata|Asuna (School)|Chinatsu (Hot Spring)|Serina (Christmas)'
  +'|Hifumi|Kayoko|Junko|Azusa|Chise|Akari|Suzumi|Serika|Asuna (Bunny)|Kirino|Mimori|Shiroko|Asuna|Saori (Swimsuit)|Chiaki|Reijo|Meru|Mina|Ichika|Junko (New Year)|Kaho|Toki (Bunny)'
  +'|Kotama (Camp)|Sakurako|Shigure|Saori|Umika|Yuzu|Momoi (Maid)|Saori (Dress)|Shiroko (Cycling)|Moe (Swimsuit)|Kasumi'
  +'|Azusa (Swimsuit)|Chise (Swimsuit)|Mari (Track)|Toki|Shimiko (Magical)|Misaka Mikoto|Shokuhou Misaki|Ako (Dress)|Kayoko (Dress)|Yoshimi (Band)|Kirara|Noa (Pajamas)|Fuyu|Subaru|Rena|Kokoro|Anna|Hifumi (Racing)',
 B:'Cherino (Hot Spring)|Hina (Dress)|Kei|Kisaki|Rio|Nagisa (Swimsuit)|Himari (Armed)|Shiroko (Swimsuit)|Michiru (Dress)|Ibuki (Swimsuit)|Wakamo|Fuuka (New Year)|Aru (Dress)|Himari|Ako|Reisa (Magical)'
  +'|Koharu|Iori|Aru|Maki|Shun|Makoto (Swimsuit)|Midori (Maid)|Ui|Aris (Maid)|Haruka (New Year)|Misaki (Swimsuit)|Utaha|Koharu (Swimsuit)|Serina|Hanako|Mari|Hibiki|Iroha|Haruna (New Year)'
  +'|Kotama|Shigure (Hot Spring)|Kaede|Saki|Miyo|Kazusa|Ui (Swimsuit)|Saki (Swimsuit)|Eimi (Swimsuit)|Nodoka (Hot Spring)|Shizuko (Swimsuit)|Atsuko (Swimsuit)|Ayane (Swimsuit)|Akari (New Year)'
  +'|Kirino (Swimsuit)|Karin (School)|Akane (School)|Ichika (Swimsuit)|Erika|Tomoe (Qipao)|Saya (Casual)|Hasumi (Track)|Mutsuki|Midori|Airi|Yoshimi|Momiji|Pina|Chinatsu|Hina|Hasumi|Fuuka'
  +'|Ayane|Hanae|Shizuko|Kotori|Shimiko|Haruna|Shun (Small)|Nonomi|Sena|Juri|Hare|Mashiro|Renge|Kanna|Nonomi (Swimsuit)|Miyu|Kotori (Cheer Squad)|Haruna (Track)|Wakamo (Swimsuit)|Miyu (Swimsuit)'
  +'|Akane (Bunny)|Izumi|Hiyori (Swimsuit)|Hifumi (Swimsuit)|Nodoka|Serika (New Year)|Hiyori|Yuzu (Maid)|Mimori (Swimsuit)|Saya|Karin|Misaki|Moe|Serika (Swimsuit)|Yukari|Tsubaki (Guide)|Aris'
  +'|Chihiro|Yukari (Swimsuit)|Nagusa|Koyuki|Izumi (Swimsuit)|Tomoe|Fubuki|Renge (Swimsuit)|Chiaki (Swimsuit)|Otogi'
  +'|Hina (Swimsuit)|Iori (Swimsuit)|Karin (Bunny)|Aru (New Year)|Mutsuki (New Year)|Kikyou|Kazusa (Band)|Rei|Hasumi (Swimsuit)|Eri|Eimi (Armed)|Nagusa (Swimsuit)|Shun (Swimsuit)|Shunling (Swimsuit)|Hibiki (Cheer Squad)|Mashiro (Swimsuit)|Hatsune Miku|Hanae (Christmas)|Nagisa|Minori'
  +'|Hinata (Swimsuit)|Makoto|Fubuki (Swimsuit)|Satsuki|Maki (Camp)|Izumi (New Year)|Sumire (Part-Timer)|Pina (Guide)|Niya|Kikyou (Swimsuit)|Ritsu|Yakumo|Yuzu (Armed)|Koyuki (Pajamas)|Mutsuki (Dress)|Kasumi (Swimsuit)|Erina|Azusa (Racing)|Urara|Saten Ruiko|Rana|Mami'};
 for(const k in P)P[k].split('|').forEach(n=>{if(STAT[n])STAT[n].p=k;});}
// each form card: the student's facts with that form's single role
for(const f in FORM){const s={...STAT[FORM[f][0]],r:FORM[f][1]};delete s.r2;STAT[f]=s;}
const PLV={F:'Front',M:'Middle',B:'Back'};
// position badge = the game's FRONT / MIDDLE / BACK plate (Icons/game/pos-*.png), text if the file is missing
const posIc=p=>PLV[p]?`<img class="psic" src="Icons/game/pos-${PLV[p].toLowerCase()}.png" alt="${PLV[p]}" title="Vị trí: ${PLV[p]}" onerror="this.replaceWith('${PLV[p]}')">`:'';
const RLV={T:'Tank',A:'Dealer',H:'Healer',S:'Support',X:'T.S.'},ARMK={l:'light',h:'heavy',s:'special',e:'elastic',c:'composite'};
// role label -> SchaleDB role icon (Icons/game/Role_*.png, white line art tinted by css/base.css); icon only, the name stays in the tooltip / for screen readers. Unknown label = text
const RIC={Tank:'Tanker',Dealer:'DamageDealer',Attacker:'DamageDealer',Healer:'Healer',Support:'Supporter','T.S.':'Vehicle','T.S':'Vehicle','Tactical Support':'Vehicle',DPS:'DamageDealer',Buffer:'Supporter'}; // hl1: banner role labels DPS/Buffer map to the same role icons
const roleIc=l=>RIC[l]?`<img class="rlic" src="Icons/game/Role_${RIC[l]}.png" alt="${l}" title="${l}" onerror="this.replaceWith('${l}')">`:l||'';
// student badges (02/12): role disc in the colour of the student's ARMOR (T.S. = its AMMO colour instead) + ammo disc in the ammo
// colour, the shared 5-colour set of css/base.css. Avatar-only lists put them on the avatar corners (role top-left, ammo
// bottom-right), name chips show them small after the name, the Học sinh grid next to its ammo corner (css .sbd / .scard .rd)
const ARC={l:'var(--exp)',h:'var(--pie)',s:'var(--mys)',e:'var(--son)',c:'var(--cor)'};
const rDisc=n=>{const s=STAT[n];if(!s||!RIC[RLV[s.r]])return '';const l=RLV[s.r];
 return `<i class="rd" title="${l}" style="--icc:${s.r==='X'?TYPE[s.a][2]:ARC[s.m]}"><img src="Icons/game/Role_${RIC[l]}.png" alt="" onerror="this.remove()"></i>`;};
const stuBd=n=>{const s=STAT[n];return s?`<span class="sbd" aria-hidden="true">${rDisc(n)}<i class="ad ${TYPE[s.a][0]}" title="${TYPE[s.a][1]}"></i></span>`:'';};
// student profile (Blue Archive Wiki "Characters trivia list", 11/2026) + short Vietnamese intro from the in-game profile.
// key = base name (costumes share it); [JP name, reading, school, age, birthday d/m, height cm, hobbies, voice, intro]
const BIO={};
Object.assign(BIO,{
 'Airi':['栗村アイリ','Kurimura Airi','Trinity',15,'30/1',160,'Tìm đồ ngọt ngon, tiệc trà','Mizumori Chiko','Thành viên Hội Nghiên cứu Đồ ngọt Trinity. Hiền lành, hay lo, thường là người can ngăn cả nhóm.'],
 'Akane':['室笠アカネ','Murokasa Akane','Millennium',16,'1/4',164,'Dọn dẹp','Hara Yumi','Thành viên C&C, đội đặc vụ hầu gái của Millennium. Lịch sự, nhã nhặn nhưng rất mê chất nổ và "dọn sạch" mục tiêu.'],
 'Akari':['鰐渕アカリ','Wanibuchi Akari','Gehenna',17,'9/12',167,'Ăn thật nhiều','Morishima Yūka','Thành viên Hội Nghiên cứu Ẩm thực Gehenna. Luôn tươi cười, ăn khỏe vô đáy.'],
 'Ako':['天雨アコ','Amau Ako','Gehenna',17,'22/12',165,'Chủ tịch Hina','Kouno Marika','Thư ký của Ban Kỷ luật Gehenna, cánh tay phải của Hina. Giỏi tham mưu nhưng hễ dính tới Hina là mất bình tĩnh.'],
 'Aoba':['内海アオバ','Utsumi Aoba','Highlander',16,'19/7',151,'Mơ mộng, nói mỉa','Tajima Saran','Học sinh Học viện Đường sắt Highlander. Hay buông lời châm chọc nhưng vẫn làm tròn việc.'],
 'Aris':['天童アリス','Tendou Aris','Millennium','??','25/3',152,'Chơi game (nhất là RPG)','Tanaka Minami','Thành viên Câu lạc bộ Phát triển Game. Được tìm thấy trong một phế tích, học cách nói chuyện qua game nên hay nói như nhân vật RPG.'],
 'Aru':['陸八魔アル','Rikuhachima Aru','Gehenna',16,'12/3',160,'Học quản trị kinh doanh','Kondō Reina','Thủ lĩnh tự xưng của Problem Solver 68. Muốn làm "phản diện ngầu" nhưng hay hớ hênh nên lộ ra là người tốt bụng.'],
 'Asuna':['一之瀬アスナ','Ichinose Asuna','Millennium',17,'24/3',167,'Tấn công','Hasegawa Ikumi','Thành viên C&C. Vô tư, hành động theo trực giác, và trực giác ấy hầu như luôn đúng.'],
 'Atsuko':['秤アツコ','Hakari Atsuko','Arius',15,'20/1',158,'Chăm sóc hoa','Hanazawa Kana','Thành viên Arius Squad, luôn đeo mặt nạ. Ít nói, giao tiếp bằng ký hiệu tay, được cả đội che chở.'],
 'Ayane':['奥空アヤネ','Okusora Ayane','Abydos',15,'12/11',153,'Ghi sổ sách, sưu tầm đồ cổ','Harada Sayaka','Thành viên Đội Đối sách Abydos, phụ trách hậu cần và liên lạc. Chu đáo, là người tỉnh táo nhất nhóm.'],
 'Azusa':['白洲アズサ','Shirasu Azusa','Trinity',16,'26/12',149,'Chưa có','Taneda Risa','Học sinh chuyển trường vào Lớp Phụ đạo Trinity. Được huấn luyện như lính, nghiêm túc, đang dần học cách tận hưởng cuộc sống.'],
 'Cherino':['連河チェリノ','Renkawa Cherino','Red Winter','??','27/10',128,'Thanh trừng, ném tuyết','Yano Hinaki','Chủ tịch Hội học sinh Red Winter. Thấp bé nhưng thích ra oai, hay ban hành mệnh lệnh kỳ quặc.'],
 'Chiaki':['元宮チアキ','Motomiya Chiaki','Gehenna',16,'22/9',167,'Ra tạp chí tuần, kết bạn','Kanno Mai','Thành viên Pandemonium Society của Gehenna, phụ trách truyền thông. Hoạt bát, thích kết bạn.'],
 'Chihiro':['各務チヒロ','Kagami Chihiro','Millennium',17,'26/4',160,'Mua đồ điện tử','Yamamura Hibiku','Phó hội trưởng Veritas, câu lạc bộ hacker của Millennium. Điềm tĩnh, là người lý trí của nhóm.'],
 'Chinatsu':['火宮チナツ','Hinomiya Chinatsu','Gehenna',15,'22/8',159,'Đọc sách triết học','Kouzuki Haruka','Thành viên Ban Kỷ luật Gehenna, lo y tế cho đội. Điềm đạm, thích suy ngẫm.'],
 'Chise':['和楽チセ','Waraku Chise','Hyakkiyako',16,'13/7',159,'Làm thơ haiku','Shimamura Yuu','Thành viên Ban Âm Dương Hyakkiyako. Nói năng mơ màng, khó đoán.'],
 'Eimi':['和泉元エイミ','Izumimoto Eimi','Millennium',15,'1/5',167,'Thả hồn, nghe nhạc','Matsunaga Akane','Đặc vụ của Đội Xử lý Hiện tượng Siêu nhiên Millennium. Ít nói, hay nhìn xa xăm nhưng làm nhiệm vụ cực kỳ hiệu quả.'],
 'Erika':['旗見エリカ','Hatami Erika','Gehenna',16,'1/2',166,'Ngắm đồ, sưu tầm catalogue','Nakano Saima','Học sinh Gehenna, thích mua sắm và ngắm đồ.'],
 'Fubuki':['合歓垣フブキ','Nemugaki Fubuki','Valkyrie',15,'21/10',148,'Ô chữ, nghe radio','Hirayama Emi','Cảnh sát Valkyrie, Cục An ninh Công cộng. Lười biếng, chỉ muốn ăn bánh donut và trốn việc.'],
 'Fuuka':['愛清フウカ','Aikiyo Fuuka','Gehenna',16,'30/4',159,'Nấu ăn, làm cơm hộp','Fairouz Ai','Trưởng Bộ phận Bếp ăn Gehenna. Chăm chỉ, hay bị Hội Nghiên cứu Ẩm thực bắt cóc.'],
 'Hanae':['朝顔ハナエ','Asagao Hanae','Trinity',15,'12/5',150,'Nhảy, cổ vũ','Yūki Kana','Thành viên Đội Cứu hộ Trinity. Nhiệt tình quá mức, chữa trị theo kiểu "càng nhiều càng tốt".'],
 'Hanako':['浦和ハナコ','Urawa Hanako','Trinity',16,'3/1',161,'Đi dạo lang thang','Toyota Moe','Thành viên Lớp Phụ đạo Trinity. Thông minh xuất chúng nhưng thích trêu người bằng những câu nói đùa táo bạo.'],
 'Hare':['小鈎ハレ','Omagari Hare','Millennium',16,'19/4',153,'Chơi game, xem phim','Kaihara Reina','Thành viên Veritas, câu lạc bộ hacker Millennium. Trầm lặng, mê nước tăng lực.'],
 'Haruka':['伊草ハルカ','Igusa Haruka','Gehenna',15,'13/5',157,'Trồng cỏ dại','Ishitobi Erika','Thành viên Problem Solver 68. Nhút nhát, hay xin lỗi, nhưng sẵn sàng làm mọi thứ (kể cả nổ tung) vì Aru.'],
 'Haruna':['黒舘ハルナ','Kurodate Haruna','Gehenna',17,'1/3',163,'Tìm món ngon','Tadokoro Azusa','Hội trưởng Hội Nghiên cứu Ẩm thực Gehenna. Thanh lịch nhưng sẵn sàng cho nổ nhà hàng nào làm đồ ăn dở.']});
Object.assign(BIO,{
 'Hasumi':['羽川ハスミ','Hanekawa Hasumi','Trinity',17,'12/12',179,'Đọc sách, quan sát người khác','Seto Asami','Phó đội trưởng Đội Chính nghĩa Thực thi Trinity. Điềm tĩnh, là xạ thủ đáng tin, nhưng rất để ý chuyện cân nặng.'],
 'Hibiki':['猫塚ヒビキ','Nekozuka Hibiki','Millennium',15,'2/4',154,'Mua sắm, cosplay','Nazuka Kaori','Thành viên Câu lạc bộ Kỹ thuật Millennium. Kiệm lời, giỏi chế tạo vũ khí hạng nặng.'],
 'Hifumi':['阿慈谷ヒフミ','Ajitani Hifumi','Trinity',16,'27/11',158,'Sưu tầm đồ Peroro, đồ dễ thương, mua sắm, nghe tâm sự','Hondo Kaede','Trưởng Lớp Phụ đạo Trinity. Học sinh "bình thường", dễ mến, mê linh vật Peroro.'],
 'Hikari':['橘ヒカリ','Tachibana Hikari','Highlander',15,'14/6',147,'Học lái xe (biểu diễn), quan sát kiến','Iwami Manaka','Học sinh Highlander, chị em sinh đôi với Nozomi. Trầm tính hơn, hay bị Nozomi kéo vào rắc rối.'],
 'Himari':['明星ヒマリ','Akeboshi Himari','Millennium',17,'10/12',162,'Bói toán, huyền bí','Yukana','Hội trưởng Veritas, tự xưng "thiên tài thiếu nữ xinh đẹp". Ngồi xe lăn, là hacker hàng đầu Millennium.'],
 'Hina':['空崎ヒナ','Sorasaki Hina','Gehenna',17,'19/2',142,'Ngủ, nghỉ ngơi','Hirohashi Ryō','Trưởng Ban Kỷ luật Gehenna. Hay than "phiền quá" nhưng xử lý vi phạm và chiến đấu cực kỳ dứt khoát, được kẻ thù của Gehenna nể sợ.'],
 'Hinata':['若葉ヒナタ','Wakaba Hinata','Trinity',17,'17/5',166,'Cầu nguyện, dọn dẹp','Hidaka Rina','Thành viên Hội Sứ đồ (Sisterhood) Trinity. Sức mạnh phi thường, hay vô tình làm hỏng đồ.'],
 'Hiyori':['槌永ヒヨリ','Tsuchinaga Hiyori','Arius',16,'8/1',155,'Sưu tầm tạp chí','Nakahara Mai','Xạ thủ của Arius Squad. Bi quan, hay than số khổ.'],
 'Hoshino':['小鳥遊ホシノ','Takanashi Hoshino','Abydos',17,'2/1',145,'Ngủ trưa, lười biếng','Hanamori Yumiri','Phó hội trưởng (sau là hội trưởng) Hội học sinh Abydos, trưởng Đội Đối sách. Ra vẻ "ông già" lười nhác nhưng xông pha tuyến đầu để bảo vệ bạn bè.'],
 'Ibuki':['丹花イブキ','Tanga Ibuki','Gehenna',11,'14/4',128,'Làm bài tập, sưu tầm thú bông','Haruse Natsumi','Thành viên nhỏ tuổi nhất Pandemonium Society. Ngây thơ, được cả Gehenna cưng chiều.'],
 'Ichika':['仲正イチカ','Nakamasa Ichika','Trinity',16,'11/11',163,'Giúp đỡ mọi người, thử nhiều công việc','Sumi Tomomi Jiena','Thành viên Đội Chính nghĩa Thực thi Trinity. Thân thiện, nhưng đáng sợ khi nghiêm túc.'],
 'Iori':['銀鏡イオリ','Shiromi Iori','Gehenna',16,'8/11',157,'Đi tuần, quát mắng','Sakura Ayane','Chuyên gia chiến đấu của Ban Kỷ luật Gehenna. Mạnh và quyết liệt nhưng cứng đầu nên dễ dính bẫy.'],
 'Iroha':['棗イロハ','Natsume Iroha','Gehenna',16,'16/11',151,'Đọc sách, trốn học','Fukuen Misato','Sĩ quan Pandemonium Society, chỉ huy xe tăng Toramaru. Lười biếng nhưng đầu óc nhạy bén.'],
 'Izumi':['獅子堂イズミ','Shishidou Izumi','Gehenna',16,'11/5',161,'Nấu và ăn món kỳ lạ','Kubo Yurika','Thành viên Hội Nghiên cứu Ẩm thực Gehenna. Ăn được mọi thứ, kể cả những món không nên ăn.'],
 'Izuna':['久田イズナ','Kuda Izuna','Hyakkiyako',15,'16/12',155,'Học nhẫn thuật, hộ tống chủ nhân','Asumi Kana','Thành viên Câu lạc bộ Nghiên cứu Nhẫn thuật Hyakkiyako. Năng nổ, gọi Sensei là "chủ nhân".'],
 'Junko':['赤司ジュンコ','Akashi Junko','Gehenna',15,'27/12',149,'Đi ăn khắp nơi','Kanemoto Hisako','Thành viên Hội Nghiên cứu Ẩm thực Gehenna. Lúc nào cũng đói và dễ nổi cáu khi đói.'],
 'Juri':['牛牧ジュリ','Ushimaki Juri','Gehenna',15,'20/10',170,'Tự nghiên cứu nấu ăn','Tanabe Rui','Thành viên Bộ phận Bếp ăn Gehenna. Rất nhiệt tình nhưng món ăn hay biến thành thứ "sống động" khó tả.'],
 'Kaede':['勇美カエデ','Isami Kaede','Hyakkiyako',15,'9/7',142,'Nghịch ngợm (cố kiềm chế), bắt bọ cánh cứng','Kato Emiri','Thành viên nhỏ của Ban Tu luyện Hyakkiyako. Muốn trở thành người lớn đáng tin cậy.'],
 'Kaho':['桑上カホ','Kuwakami Kaho','Hyakkiyako',17,'9/10',173,'Quảng bá văn hóa Hyakkiyako, sưu tầm đồ lưu niệm','Matsui Eriko','Thư ký Hội Âm Dương Hyakkiyako. Lịch thiệp, tận tụy với văn hóa của trường.'],
 'Kanna':['尾刃カンナ','Ogata Kanna','Valkyrie',17,'7/9',166,'Đọc sách, xem phim trinh thám','Matsuoka Misato','Trưởng Cục An ninh Công cộng Valkyrie, biệt danh "Chó săn điên". Nghiêm khắc, cứng rắn nhưng có tinh thần trách nhiệm cao.'],
 'Kanoe':['板垣カノエ','Itagaki Kanoe','Wildhunt',17,'2/11',144,'Mơ mộng','Hyōsei','Học sinh Học viện Nghệ thuật Wildhunt.'],
 'Karin':['角楯カリン','Kakudate Karin','Millennium',16,'2/2',170,'Dọn dẹp','Numakura Manami','Xạ thủ bắn tỉa của C&C. Ít nói, nghiêm túc, hay lúng túng với đồ hầu gái.'],
 'Kasumi':['鬼怒川カスミ','Kinugawa Kasumi','Gehenna',16,'24/5',148,'Đánh bom, khai thác suối nước nóng','Uesaka Sumire','Thủ lĩnh Hội Phát triển Suối nước nóng Gehenna. Tự tin thái quá, đào bới khắp nơi để tìm suối nóng.'],
 'Kayoko':['鬼方カヨコ','Onikata Kayoko','Gehenna',18,'17/3',157,'Sưu tầm CD','Fujī Yukiyo','Trưởng phòng Problem Solver 68. Gương mặt lạnh lùng nhưng là người chín chắn và quan tâm đồng đội nhất nhóm.'],
 'Kazusa':['杏山カズサ','Kyoyama Kazusa','Trinity',15,'5/8',155,'Ăn đồ ngọt "bình thường"','Natsuyoshi Yuuko','Thành viên Hội Nghiên cứu Đồ ngọt Trinity. Từng là "Kyalyl" khét tiếng, giờ muốn sống như học sinh bình thường.'],
 'Kei':['天童ケイ','Tendou Kei','Millennium','??','25/3',152,'Chăm sóc Aris, thời trang, game (dù chối)','Tanaka Minami','Một trí tuệ gắn với Aris, nay có cơ thể riêng ở Millennium. Kiêu kỳ, hay chối nhưng rất quan tâm Aris.']});
Object.assign(BIO,{
 'Kirino':['中務キリノ','Nakatsukasa Kirino','Valkyrie',15,'22/10',161,'Vừa đi vừa ăn','Nakajima Yui','Cảnh sát tuần tra Valkyrie. Đầy chính nghĩa nhưng bắn rất tệ.'],
 'Kisaki':['竜華キサキ','Ryuuge Kisaki','Shanhaijing',17,'19/2',142,'Trà đạo, vi hành','Aisaka Yūka','Hội trưởng Ban Huyền Long (Hội học sinh) Shanhaijing. Uy nghi, thích lén đi dạo phố.'],
 'Koharu':['下江コハル','Shimoe Koharu','Trinity',15,'16/4',148,'Tưởng tượng, mơ mộng, sưu tầm tạp chí "người lớn"','Akao Hikaru','Thành viên Đội Chính nghĩa Thực thi, bị chuyển vào Lớp Phụ đạo Trinity. Hay hét "cấm dâm ô!" nhưng tự mình lại tò mò nhất.'],
 'Kokona':['春原ココナ','Sunohara Kokona','Shanhaijing',11,'1/6',139,'Đọc truyện tranh thiếu nhi','Igarashi Hiromi','Giáo viên nhỏ tuổi của Lớp Mai Hoa Shanhaijing. Rất muốn được đối xử như người lớn.'],
 'Konoka':['志真コノカ','Shima Konoka','Valkyrie',16,'19/8',165,'Ngồi ghế massage, giải ô chữ báo','Sembongi Sayaka','Cảnh sát Valkyrie.'],
 'Kotama':['音瀬コタマ','Otose Kotama','Millennium',17,'5/1',158,'Liên lạc vô tuyến, nghe lén','Takagawa Mina','Thành viên Veritas. Chuyên nghe lén, có thú vui khó nói.'],
 'Kotori':['豊見コトリ','Toyomi Kotori','Millennium',15,'31/12',151,'Nói chuyện','Shinohara Narumi','Thành viên Câu lạc bộ Kỹ thuật Millennium. Nói nhiều, thích giải thích mọi thứ.'],
 'Koyuki':['黒崎コユキ','Kurosaki Koyuki','Millennium',15,'14/2',149,'Cờ bạc, trốn thoát','Inui Natsune','Thành viên Seminar Millennium, giỏi giải mã. Ham chơi, hay bị Yuuka nhốt lại.'],
 'Kurumi':['高倉クルミ','Takakura Kurumi','SRT',17,'30/9',151,'Sưu tầm sticker, dọn dẹp','Tachibana Ichika','Học sinh Học viện Đặc nhiệm SRT.'],
 'Maki':['小塗マキ','Konuri Maki','Millennium',15,'1/8',149,'Vẽ graffiti, chơi game','Mikami Shiori','Thành viên Veritas. Mê vẽ graffiti lên mọi bức tường.'],
 'Makoto':['羽沼マコト','Hanuma Makoto','Gehenna',18,'19/3',169,'Mưu kế, chơi khăm, chơi với Ibuki','Asakawa Yuu','Chủ tịch Pandemonium Society (Hội học sinh) Gehenna. Ngạo mạn, luôn tìm cách hạ bệ Hina nhưng thường tự làm hỏng việc.'],
 'Mari':['伊落マリー','Iochi Mari','Trinity',15,'12/9',151,'Cầu nguyện, suy ngẫm','Ozawa Ari','Nữ tu tập sự của Hội Sứ đồ Trinity. Dịu dàng, tận tụy giúp đỡ mọi người.'],
 'Mashiro':['静山マシロ','Shizuyama Mashiro','Trinity',15,'5/6',155,'Leo lên chỗ cao, viết nhật ký quan sát','Kitō Akari','Xạ thủ của Đội Chính nghĩa Thực thi Trinity. Đầy nhiệt huyết với "chính nghĩa".'],
 'Megu':['下倉メグ','Shimokura Megu','Gehenna',17,'25/4',164,'Phá dỡ','Aihara Arisa','Thành viên Hội Phát triển Suối nước nóng Gehenna. Vui vẻ, cầm súng phun lửa.'],
 'Meru':['姫木メル','Himeki Meru','Red Winter',16,'21/12',137,'Vẽ manga, ghép cặp nhân vật','Arai Satomi','Học sinh Red Winter, thành viên câu lạc bộ vẽ manga.'],
 'Michiru':['千鳥ミチル','Chidori Michiru','Hyakkiyako',17,'22/2',153,'Sáng tạo nhẫn thuật mới, làm video','Mizuhashi Kaori','Hội trưởng Câu lạc bộ Nghiên cứu Nhẫn thuật Hyakkiyako. Mê ninja, thích quay video.'],
 'Midori':['才羽ミドリ','Saiba Midori','Millennium',15,'8/12',143,'Vẽ tranh','Takada Yūki','Thành viên Câu lạc bộ Phát triển Game, phụ trách vẽ minh họa. Chín chắn hơn cô chị song sinh Momoi.'],
 'Mika':['聖園ミカ','Misono Mika','Trinity',17,'8/5',157,'Tán gẫu, sưu tầm phụ kiện','Tōyama Nao','Một trong ba thủ lĩnh Trà Đoàn Trinity (phe Pater). Vô tư, nói thẳng, sức mạnh phi thường.'],
 'Mimori':['水羽ミモリ','Mizuha Mimori','Hyakkiyako',16,'15/3',156,'Truyện shoujo, việc nhà','Tanaka Rie','Thành viên Ban Tu luyện Hyakkiyako. Ra dáng "Yamato Nadeshiko", mơ về chuyện tình lãng mạn.'],
 'Mina':['近衛ミナ','Konoe Mina','Shanhaijing',16,'9/9',166,'Xem phim (hành động hard-boiled)','Sato Rina','Thành viên Ban Huyền Long Shanhaijing, cận vệ của Kisaki. Ít nói, hay bị hiểu lầm là đáng sợ.'],
 'Mine':['蒼森ミネ','Aomori Mine','Trinity',17,'23/11',168,'Sưu tầm dụng cụ y tế','Horie Yui','Đội trưởng Đội Cứu hộ Trinity. Nghiêm túc, cứu người bằng cách lao thẳng vào chiến trường.'],
 'Misaki':['戒野ミサキ','Imashino Misaki','Arius',16,'13/1',163,'Ở một mình','Tsuchiya Rio','Thành viên Arius Squad, dùng bệ phóng tên lửa. Trầm lặng, hay nghĩ tiêu cực.'],
 'Miyako':['月雪ミヤコ','Tsukiyuki Miyako','SRT',15,'7/1',156,'Xem video động vật','Fujita Akane','Đội trưởng Thỏ Đội (RABBIT) của SRT. Kỷ luật, gánh vác cả đội sau khi SRT bị đóng cửa.'],
 'Miyo':['桜井ミヨ','Sakurai Miyo','Wildhunt',16,'24/8',155,'Sưu tầm máy đánh chữ','Hanaiwa Kana','Học sinh Học viện Nghệ thuật Wildhunt.'],
 'Miyu':['霞沢ミユ','Kasumizawa Miyu','SRT',15,'12/7',149,'Suy nghĩ tiêu cực, trốn tránh, nhặt sỏi','Goto Yuko','Xạ thủ Thỏ Đội SRT. Rất nhút nhát, hay bị mọi người quên mất.'],
 'Moe':['風倉モエ','Kazekura Moe','SRT',15,'13/9',163,'Pháo hoa','Izawa Shiori','Thành viên Thỏ Đội SRT, phụ trách pháo binh. Mê những vụ nổ lớn.'],
 'Momiji':['秋泉モミジ','Akiizumi Momiji','Red Winter',15,'7/8',135,'Sưu tầm manga','Ōgame Asuka','Học sinh Red Winter, mê manga.'],
 'Momoi':['才羽モモイ','Saiba Momoi','Millennium',15,'8/12',143,'Chơi game','Tokui Sora','Thành viên Câu lạc bộ Phát triển Game, phụ trách kịch bản. Hiếu động, hay gây chuyện.']});
Object.assign(BIO,{
 'Mutsuki':['浅黄ムツキ','Asagi Mutsuki','Gehenna',16,'29/7',144,'Sưu tầm bom','Ōkubo Rumi','Phó giám đốc Problem Solver 68. Tinh nghịch, thích trêu chọc và ném bom.'],
 'Nagisa':['桐藤ナギサ','Kirifuji Nagisa','Trinity',17,'4/7',160,'Sưu tầm lá trà, làm bánh, chăm vườn','Hayami Saori','Chủ tịch đương nhiệm Trà Đoàn Trinity (phe Philius). Thanh lịch, gánh trọng trách nên hay đa nghi.'],
 'Nagusa':['御稜ナグサ','Goryou Nagusa','Hyakkiyako',17,'7/12',161,'Thiền, đọc sách','Sakura Kaoru','Học sinh Hyakkiyako, điềm tĩnh, thích thiền định.'],
 'Natsu':['柚鳥ナツ','Yutori Natsu','Trinity',15,'4/12',152,'Lãng mạn hóa suy nghĩ, chiêm nghiệm','Naganawa Maria','Thành viên Hội Nghiên cứu Đồ ngọt Trinity. Thích nói những câu triết lý về đồ ngọt.'],
 'Neru':['美甘ネル','Mikamo Neru','Millennium',17,'17/8',146,'Chiến thắng','Koshimizu Ami','Đội trưởng C&C, mật danh "Double 0". Nóng tính, thô lỗ, nhưng là chiến binh mạnh nhất Millennium.'],
 'Niko':['吉野ニコ','Yoshino Niko','SRT',17,'11/2',160,'Nấu ăn (nhất là inarizushi)','Asami Kazuki','Học sinh Học viện Đặc nhiệm SRT.'],
 'Noa':['生塩ノア','Ushio Noa','Millennium',16,'13/4',161,'Đọc sách, ngâm thơ','Suzushiro Sayumi','Thư ký Seminar Millennium. Trí nhớ siêu phàm, nụ cười bí ẩn, hay trêu Yuuka.'],
 'Nodoka':['天見ノドカ','Amami Nodoka','Red Winter',16,'20/2',147,'Thiên văn học','Satou Satomi','Học sinh Red Winter, sống ở khu tập thể và mê ngắm sao.'],
 'Nonomi':['十六夜ノノミ','Izayoi Nonomi','Abydos',16,'1/9',160,'Mua sắm','Miura Chiyuki','Thành viên Đội Đối sách Abydos. Dịu dàng, giàu có, luôn dùng súng máy.'],
 'Nozomi':['橘ノゾミ','Tachibana Nozomi','Highlander',15,'14/6',147,'Phá kỷ lục tốc độ','Hoshitani Mio','Học sinh Highlander, chị em sinh đôi với Hikari. Hiếu động, mê tốc độ.'],
 'Otogi':['天神山オトギ','Tenjinyama Otogi','SRT',17,'20/5',150,'Giải đố, mơ mộng','Sasaki Hitomi','Học sinh Học viện Đặc nhiệm SRT.'],
 'Pina':['朝比奈フィーナ','Asahina Pina','Hyakkiyako',17,'3/11',165,'Xem phim yakuza','Kido Ibuki','Học sinh Hyakkiyako, thích phim yakuza.'],
 'Rabu':['河駒風ラブ','Komakaze Rabu','Trinity',16,'6/5',161,'Đánh bóng mũ bảo hiểm, mò dưới máy bán hàng','Suzuki Hina','Học sinh Trinity.'],
 'Reijo':['鹿山レイジョ','Kayama Reijo','Shanhaijing',17,'3/3',169,'Luyện kung fu, ẩm thực','Suganuma Chisa','Học sinh Shanhaijing, võ sĩ kung fu.'],
 'Reisa':['宇沢レイサ','Uzawa Reisa','Trinity',15,'31/5',153,'Thách đấu, tự giới thiệu','Nemoto Miyari','Thành viên tự xưng của Đội Tự vệ Trinity. Rất nhiệt tình, luôn muốn thách đấu Kazusa.'],
 'Renge':['不破レンゲ','Fuwa Renge','Hyakkiyako',16,'23/7',157,'Đọc light novel, luyện tập','Koichi Makoto','Thành viên Ban Tu luyện Hyakkiyako. Nhiệt huyết, nói năng như nhân vật chính anime.'],
 'Rio':['調月リオ','Tsukatsuki Rio','Millennium',17,'6/6',171,'Thiết kế','Lynn','Hội trưởng Seminar Millennium. Lý trí đến lạnh lùng, sẵn sàng đưa ra quyết định khó vì lợi ích lớn.'],
 'Rumi':['朱城ルミ','Akeshiro Rumi','Shanhaijing',17,'5/3',168,'Nấu ăn, phát triển món mới','Aoyama Yoshino','Học sinh Shanhaijing, đam mê nấu ăn và phát triển món mới.'],
 'Saki':['空井サキ','Sorai Saki','SRT',15,'9/4',161,'Bảo dưỡng súng, hái cây cỏ…','Tomonaga Akane','Thành viên Thỏ Đội SRT. Kỷ luật kiểu quân đội, dễ nổi nóng.'],
 'Sakurako':['歌住サクラコ','Utazumi Sakurako','Trinity',17,'4/10',160,'Cầu nguyện','Kakuma Ai','Trưởng Hội Sứ đồ Trinity. Trang nghiêm, hay bị đồn đại vô căn cứ.'],
 'Saori':['錠前サオリ','Joumae Saori','Arius',17,'3/9',167,'Chưa có','Ishigami Shizuka','Đội trưởng Arius Squad. Lạnh lùng, được huấn luyện để chiến đấu, đang học cách sống bình thường.'],
 'Satsuki':['京極サツキ','Kyougoku Satsuki','Gehenna',17,'10/4',172,'Nghiên cứu thôi miên, mua sắm','Sakurai Harumi','Thành viên Pandemonium Society của Gehenna.'],
 'Saya':['薬子サヤ','Yakushi Saya','Shanhaijing',16,'3/1',149,'Nghiên cứu','Tamura Yukari','Thành viên Hội Luyện đan Shanhaijing. Tự xưng thiên tài, hay thử thuốc lạ.'],
 'Seia':['百合園セイア','Yurizono Seia','Trinity',17,'29/9',149,'Giải đố, đọc sách','Tanezaki Atsumi','Một trong ba thủ lĩnh Trà Đoàn Trinity (phe Sanctus). Có khả năng nhìn thấy tương lai, nói năng triết lý.'],
 'Sena':['氷室セナ','Himuro Sena','Gehenna',17,'7/4',155,'Túc trực, pha thuốc','Ōnishi Saori','Trưởng Bộ phận Y tế Khẩn cấp Gehenna. Lạnh lùng, hay gọi người bị thương là "thi thể".'],
 'Serika':['黒見セリカ','Kuromi Serika','Abydos',15,'25/6',153,'Tiết kiệm tiền, làm thêm','Ōhashi Ayaka','Thành viên Đội Đối sách Abydos. Hay cáu gắt (tsundere), làm thêm khắp nơi để trả nợ cho trường.'],
 'Serina':['鷲見セリナ','Sumi Serina','Trinity',16,'6/1',156,'Tình nguyện ở bệnh viện','Suzumoto Akiho','Thành viên Đội Cứu hộ Trinity. Dịu dàng, luôn xuất hiện đúng lúc có người bị thương.'],
 'Shigure':['間宵シグレ','Mayoi Shigure','Red Winter',16,'22/1',156,'Tự làm đồ uống','Kawase Maki','Học sinh Red Winter, mê nấu đồ uống tự chế.'],
 'Shimiko':['円堂シミコ','Endou Shimiko','Trinity',15,'30/11',157,'Đọc sách, làm bookmark','Tomita Miyu','Thành viên Ủy ban Thư viện Trinity. Mê sách, nói nhiều khi nhắc tới sách.'],
 'Ikumi':['肥田イクミ','Hida Ikumi','Trinity',17,'4/5',186,'Chăm sóc cây, đi ăn thịt nướng','Yamane Aya','Hội trưởng Câu lạc bộ Làm vườn Trinity, phụ trách cảnh quan toàn trường. Hiểu biết sâu về làm vườn, trách nhiệm, hiền lành và chăm chỉ, nhưng dường như đang ôm một điều không ai tưởng tượng nổi.'],
 'Mami':['真壁マミ','Makabe Mami','Trinity',16,'28/10',157,'Tiết kiệm, hay nghi ngờ','Miyamatsu Meika','Thành viên mới Câu lạc bộ Làm vườn Trinity. Tính cộc cằn nên gần như không có bạn, nhưng đã thân thì nói thật lòng và rất tận tâm. Ám ảnh chuyện tiền bạc, khó tin người, đang dần cố thoát khỏi điều đó.']});
Object.assign(BIO,{
 'Shiroko':['砂狼シロコ','Sunaookami Shiroko','Abydos',16,'16/5',156,'Chạy bộ, tập thể lực, đạp xe','Ogura Yui','Thành viên Đội Đối sách Abydos. Ít biểu cảm, thể lực dồi dào, hay đề xuất… cướp ngân hàng để trả nợ cho trường.'],
 'Shiroko*Terror':['砂狼シロコ＊テラー','Sunaookami Shiroko＊Terror','Abydos',17,'16/5',165,'Chạy bộ, tập thể lực, đạp xe','Ogura Yui','Một Shiroko đến từ tương lai khác, nơi mọi thứ đã mất. Trầm mặc, mang sức mạnh của "Terror".'],
 'Shizuko':['河和シズコ','Kawawa Shizuko','Hyakkiyako',16,'7/7',153,'Tiếp khách bằng sự đáng yêu, kéo khách vào quán','Morinaga Chitose','Chủ tịch Hội Lễ hội Hyakkiyako, chủ quán trà. Trước khách thì ngọt ngào, sau lưng thì tính toán.'],
 'Shun':['春原シュン','Sunohara Shun','Shanhaijing','Bí mật','5/2',174,'Chơi với trẻ con','Itou Shizuka','Giáo viên Lớp Mai Hoa Shanhaijing, chị của Kokona. Hiền hậu, một lần uống thuốc lạ của Saya thì bị teo nhỏ.'],
 'Sumire':['乙花スミレ','Otohana Sumire','Millennium',16,'20/8',167,'Tập luyện, làm vườn','Imai Asami','Thành viên Câu lạc bộ Thể dục Millennium. Mê vận động, hay khiến người khác tập theo.'],
 'Suzumi':['守月スズミ','Morizuki Suzumi','Trinity',16,'31/8',162,'Đi tuần, dạo phố','Shamoto Haruka','Thành viên Đội Tự vệ Trinity. Nghiêm túc giữ trật tự đường phố.'],
 'Takane':['三善タカネ','Miyoshi Takane','Red Winter',16,'18/6',148,'Đọc sách, chụp ảnh, xem khúc côn cầu','Harumi Momo','Học sinh Red Winter.'],
 'Toki':['飛鳥馬トキ','Asuma Toki','Millennium',16,'16/8',165,'Đang tìm','Ishikawa Yui','Hầu gái riêng của Rio, thành viên C&C. Mặt không cảm xúc nhưng hay nói đùa tỉnh bơ.'],
 'Tomoe':['佐城トモエ','Sashiro Tomoe','Red Winter',17,'10/11',165,'Kích động quần chúng','Atsugi Nanami','Thư ký Hội học sinh Red Winter, người thực sự điều hành mọi việc sau lưng Cherino.'],
 'Tsubaki':['春日ツバキ','Kasuga Tsubaki','Hyakkiyako',16,'3/2',162,'Ngủ trưa','Shirasu Saho','Thành viên Ban Tu luyện Hyakkiyako. Cực kỳ dễ buồn ngủ, nhưng khi tỉnh thì là lá chắn vững chắc.'],
 'Tsukuyo':['大野ツクヨ','Ono Tsukuyo','Hyakkiyako',15,'5/4',180,'Thế thân thuật, trốn','Goto Ayasa','Thành viên Câu lạc bộ Nghiên cứu Nhẫn thuật. Cao lớn nhưng rất nhút nhát, giỏi ẩn mình.'],
 'Tsurugi':['剣先ツルギ','Kenzaki Tsurugi','Trinity',17,'24/6',162,'Xem phim, đọc tiểu thuyết lãng mạn','Kobayashi Yū','Đội trưởng Đội Chính nghĩa Thực thi Trinity. Chiến đấu như quái vật, nhưng bên trong là cô gái mơ mộng chuyện tình yêu.'],
 'Ui':['古関ウイ','Kozeki Ui','Trinity',17,'23/4',165,'Đọc sách, quản lý và nghiên cứu sách cổ','Goto Saori','Trưởng Hội Lưu trữ Sách cổ Trinity. Sống khép kín trong thư viện, rất quý sách.'],
 'Umika':['里浜ウミカ','Satohama Umika','Hyakkiyako',15,'1/7',165,'Đi lễ hội, sưu tầm tờ rơi lễ hội','Nitta Hiyori','Thành viên Hội Lễ hội Hyakkiyako.'],
 'Utaha':['白石ウタハ','Shiraishi Utaha','Millennium',17,'13/11',162,'Phát minh và sửa chữa','Aochi Nozomi','Hội trưởng Câu lạc bộ Kỹ thuật Millennium. Tự tin vào phát minh của mình, dù chúng hay nổ.'],
 'Wakamo':['狐坂ワカモ','Kosaka Wakamo','Hyakkiyako',18,'3/4',161,'Phá hoại, cướp bóc','Saito Chiwa','"Tai họa Thất Tù" bị truy nã, đã vượt ngục. Nguy hiểm và thích phá hoại, nhưng lại si mê Sensei.'],
 'Yoshimi':['伊原木ヨシミ','Ibaragi Yoshimi','Trinity',15,'29/8',146,'Đủ loại sự kiện, đi quán cà phê săn bánh giới hạn','Mano Ayumi','Thành viên Hội Nghiên cứu Đồ ngọt Trinity. Tự tin, hay bày trò.'],
 'Yukari':['勘解由小路ユカリ','Kadenokouji Yukari','Hyakkiyako',15,'16/6',155,'Cầu nguyện, ghé tiệm kẹo','Murakami Manatsu','Thành viên Ban Tu luyện Hyakkiyako, xuất thân gia đình danh giá. Ngây thơ, cách nói chuyện cổ kính.'],
 'Yuuka':['早瀬ユウカ','Hayase Yuuka','Millennium',16,'14/3',156,'Tính toán','Haruka Ran','Kế toán của Seminar Millennium. Giỏi toán, hay càu nhàu chuyện chi tiêu của Sensei.'],
 'Yuzu':['花岡ユズ','Hanaoka Yuzu','Millennium',16,'12/8',150,'Làm game','Terasawa Momoka','Hội trưởng Câu lạc bộ Phát triển Game. Cực kỳ nhút nhát, hay trốn trong tủ đồ, nhưng là thiên tài làm game.']});
//BIO-END
const bioOf=n=>BIO[n]||BIO[n.replace(/\s*\(.*\)$/,'')];
function bioHTML(n){const b=bioOf(n);if(!b)return '';const [jp,rd,sc,age,bd,h,hob,cv,txt]=b;
 return `<div class="gbio"><h5>Hồ sơ học sinh</h5><div class="bgrid"><span><i>Họ tên</i>${rd} <small>${jp}</small></span><span><i>Trường</i>${sc}</span>
  <span><i>Tuổi</i>${typeof age==='number'?age+' tuổi':age}</span><span><i>Sinh nhật</i>${bd}</span><span><i>Chiều cao</i>${typeof h==='number'?h+' cm':h}</span>
  <span><i>Lồng tiếng</i>${cv}</span><span class="w"><i>Sở thích</i>${hob}</span></div>${txt?`<p class="btxt">${txt}</p>`:''}
  <p class="bsrc">Đoạn giới thiệu tóm lược hồ sơ học sinh trong game.</p></div>`;}
// armor each student wears (Blue Archive Wiki); the card text describes what they hit
const ARMC={light:['ar-light','Giáp đỏ'],heavy:['ar-heavy','Giáp vàng'],special:['ar-special','Giáp xanh'],elastic:['ar-elastic','Giáp tím'],composite:['ar-comp','Giáp xanh ngọc']};
const ARM={'Hina (Dress)':'elastic','Hanako (Swimsuit)':'heavy','Neru (School)':'elastic','Hoshino (Armed)':'heavy','Hoshino (Swimsuit)':'special',
 'Mika (Swimsuit)':'special','Aris (Armed)':'composite','Kei':'composite','Mari (Pop Idol)':'heavy','Kisaki':'elastic','Rio':'elastic',
 'Nagisa (Swimsuit)':'elastic','Himari (Armed)':'elastic','Shiroko (Swimsuit)':'light','Michiru (Dress)':'light','Iroha (Swimsuit)':'special',
 'Ibuki (Swimsuit)':'special','Mika':'light','Shiroko*Terror':'special','Wakamo':'light','Kokona':'special','Hikari':'light',
 'Satsuki (Swimsuit)':'elastic','Fuuka (New Year)':'special','Hare (Camp)':'light','Kayoko (New Year)':'special','Aru (Dress)':'heavy',
 'Seia':'elastic','Seia (Swimsuit)':'special','Suzumi (Magical)':'special','Himari':'light','Ako':'heavy','Reisa (Magical)':'special'};
const armOf=n=>ARM[n]||(STAT[n]&&ARMK[STAT[n].m]);
const armChip=n=>armOf(n)?`<span class="own">Mặc</span><span class="ar ${ARMC[armOf(n)][0]}">${ARMC[armOf(n)][1]}</span>`:'';

// boss each student is especially good at
const BK={
 'Hina (Dress)':'Kaiten · Hieronymus · Gregorius · Nightmare Express','Hanako (Swimsuit)':'Yesod (phá đèn) · Kurokage',
 'Neru (School)':'Binah · Hod · Hovercraft','Mika':'Binah · Hod · Chesed',
 'Hoshino (Armed)':'Perorodzilla ngoài trời · Gregorius (tank) · Kurokage · Shiro & Kuro (vật cản)','Hoshino (Swimsuit)':'Kaiten · Hieronymus · Gregorius · Yesod',
 'Mika (Swimsuit)':'Yesod (phá đèn)','Aris (Armed)':'Goz · Drum Crab · Shiro & Kuro','Kei':'Goz · Drum Crab · Perorodzilla',
 'Mari (Pop Idol)':'Hieronymus (thánh vật) · Geburah (máy sưởi) · Kurokage (overheal) · Perorodzilla (giải debuff)','Kokona':'Hieronymus · Kurokage','Satsuki (Swimsuit)':'Hieronymus',
 'Kisaki':'Mọi raid','Rio':'Mọi raid','Nagisa (Swimsuit)':'Goz · Drum Crab · Yesod · Perorodzilla',
 'Shiroko (Swimsuit)':'Geburah (DPS Special) · Shiro & Kuro · Goz','Michiru (Dress)':'Shiro & Kuro · Goz','Iroha (Swimsuit)':'Hieronymus',
 'Wakamo':'Shiro & Kuro (DPS chính)','Shiroko*Terror':'Shiro & Kuro · Goz','Fuuka (New Year)':'Gregorius · Hieronymus',
 'Kayoko (New Year)':'Goz · Shiro & Kuro · Perorodzilla','Hare (Camp)':'Kaiten · Hieronymus · Hod','Seia (Swimsuit)':'Drum Crab · Goz · Perorodzilla',
 'Seia':'Binah · Chesed · Hod','Suzumi (Magical)':'Yesod phase 2 · Goz',
 'Aru (Dress)':'Chesed · Shiro & Kuro · Perorodzilla','Ako':'Kaiten · Hod · Perorodzilla','Himari':'Shiro & Kuro',
 'Yuuka (Track)':'Goz (né tàu) · Geburah (di chuyển) · Shiro & Kuro (né Kuro)','Makoto (Swimsuit)':'Perorodzilla trong nhà',
 'Kanoe':'Perorodzilla (giải debuff)','Natsu':'Perorodzilla (giải debuff)','Sakurako (Pop Idol)':'Geburah · Gregorius',
 'Sena (Casual)':'Kurokage (overheal)','Atsuko':'Kurokage (overheal)','Koharu':'Kurokage (overheal)','Haruka (Dress)':'Drum Crab',
 'Tsubaki':'Hod (CC) · Yesod (CC)','Kayoko':'Yesod (CC)','Noa':'Yesod (tập hỏa)','Miyo':'Yesod','Nozomi':'Tiphareth',
 'Eimi (Swimsuit)':'Shiro (né Kuro)','Eimi':'Drum Crab (tank)','Mimori':'Geburah (di chuyển)','Kirino (Swimsuit)':'Shiro (vật cản)',
 'Mine':'Gregorius (tank)','Mine (Pop Idol)':'Geburah (di chuyển)','Asuna (School)':'Geburah','Niko':'Drum Crab (giải debuff)',
 'Erika':'Drum Crab (giải debuff)','Mari':'Drum Crab (giải debuff)','Cherino':'Chesed','Kotama (Camp)':'Hod','Kanna (Swimsuit)':'Binah',
 'Hina':'Kurokage (AoE giáp đỏ)','Shun':'Binah','Saori (Swimsuit)':'Chokmah (DoT Chill)','Reijo':'Chokmah (buff DoT)','Aoba':'Tiphareth (tank di chuyển)'};
const BOSS_KEYS=['Binah','Chesed','Hod','Hovercraft','Kaiten','Hieronymus','Gregorius','Geburah','Nightmare','Shiro','Perorodzilla','Goz','Kurokage','Yesod','Drum','Set','Chokmah','Tiphareth'];
const bkLinks=s=>s.split(' · ').map(p=>{const k=p.trim().split(' ')[0];
 return BOSS_KEYS.includes(k)?`<a class="bl" data-k="${k}" title="Xem boss ${k}">${p}</a>`:p}).join(' · ');
const bkLine=n=>BK[n]?`<div class="bk">🎯 ${bkLinks(BK[n])}</div>`:'';
function cards(id,arr){document.getElementById(id).innerHTML=arr.map(([n,u,slot,t,d])=>{const T=TYPE[t];
 return `<div class="sc" data-n="${n.toLowerCase()}" style="--c:${T[2]}">${porImg(n,'pbg')}<div class="n">${avImg(n,'av-c')}<span>${n}</span></div><div class="row">${ueChip(u)}<span class="tag ${T[0]}">${T[1]}</span><span class="slot">${slot}</span>${armChip(n)}</div><div class="d">${d}</div>${bkLine(n)}</div>`}).join('');}
function chips(id,arr){document.getElementById(id).innerHTML=arr.map(([n,u])=>`<span class="chip" data-n="${n.toLowerCase()}">${avImg(n,'av-s')}${n}${stuBd(n)}${ueChip(u)}${BK[n]?`<span class="bk2">🎯 ${bkLinks(BK[n])}</span>`:''}</span>`).join('');}
// student list as a grid of cards (like the in-game Student List): avatar, UE stars, ammo corner, Striker/Special badge
const TIERROW={};[SSP,SS].forEach(g=>g.forEach(x=>TIERROW[x[0]]=x));
function gridCards(id,arr){const el=document.getElementById(id);el.className='sgrid';
 el.innerHTML=arr.map(([n,u,slot,t])=>{const st=STAT[n];if(st){t=t||st.a;slot=slot||(st.k?'Striker':'Special');}const T=t?TYPE[t]:null,own=rget(fBase(n)).o;
  return `<div class="scard" data-n="${n.toLowerCase()}" data-own="${own}"${st?` data-r="${st.r}${st.r2||''}" data-a="${st.a}" data-m="${st.m}" data-k="${st.k?1:0}" data-p="${st.p||''}"`:''}${T?` style="--c:${T[2]}"`:''}><div class="ph">${avImg(n,'')}${slot?`<span class="sl${slot==='Special'?' sp':''}">${slot==='Special'?'SPECIAL':'STRIKER'}</span>`:''}<span class="us">${own?(u?'★'.repeat(u):'<span class="no">Chưa UE</span>'):'<span class="no">Chưa có</span>'}</span>${T?`<span class="am ai ${T[0]}" title="${T[1]}"></span>`:''}${st?rDisc(n):''}</div><b>${n}</b></div>`}).join('');}
// allstu1: cards per tier for EVERY student in RALL (taken before not-owned students leave the tier lists);
// Roster scope only hides the not-owned cards (class on #tier), so search / filters / focus survive the switch.
// A form-switching student becomes one card per form, in place; a form Game8 ranks in another tier
// (data/tier.js key "Name · Form") goes to the end of that tier
const VIEW=[[],[],[],[],[]];
{const TF=(window.TIER&&window.TIER.t)||{},GI={'SS+':0,SS:1,S:2,A:3,B:4,C:4};
 RALL.forEach(([n,t,u])=>{const fs=Object.keys(FORM).filter(f=>FORM[f][0]===n);
  if(!fs.length)return VIEW[t].push([n,u]);
  fs.forEach(f=>VIEW[GI[TF[f]]??t].push([f,u]));});}
['ssp','ss','s','a','bc'].forEach((id,i)=>gridCards(id,VIEW[i]));
document.getElementById('tier').classList.toggle('ownonly',LS.get('ba_stuscope','own')!=='all');
// tier headers count students (not form cards) in each scope: own = the spliced tier lists, all = RALL
document.querySelectorAll('#tier .tier-badge small').forEach((s,i)=>{s.dataset.own=[SSP,SS,S,A,BC][i].length;
 s.dataset.all=RALL.filter(x=>x[1]===i).length;
 s.textContent=(LS.get('ba_stuscope','own')==='all'?s.dataset.all:s.dataset.own)+' em';});
document.querySelector('footer').insertAdjacentHTML('afterbegin',`<div class="fcast">${SSP.map(x=>avImg(x[0],'')).join('')}</div>`);
// ===== use1: Students "raid usage" view — a second, additive mode next to the power tiers.
// Data: data/usage.js (window.USAGE), built weekly by scripts/extract_usage.py from the YuzuTrends
// feeds (Plana Stats): share of sampled JP top-ranked players fielding each student, own + borrowed.
const UST=window.USAGE&&window.USAGE.st,UBS=window.USAGE&&window.USAGE.bs;
const UROW={};VIEW.flat().forEach(x=>UROW[x[0]]=x);
const UBASE={};Object.keys(UROW).forEach(f=>{(UBASE[fBase(f)]=UBASE[fBase(f)]||[]).push(f);});
const UBANDS=[[2.5,'Dùng rất nhiều','tb-u1','Được top rank JP mang vào raid gần như mỗi kỳ trong ~6 tháng qua.'],
 [1,'Dùng thường','tb-u2','Xuất hiện đều đặn ở các kỳ raid gần đây.'],
 [0.25,'Ít dùng','tb-u3','Thỉnh thoảng mới được dùng, thường theo boss hoặc hệ giáp cụ thể.'],
 [0,'Hầu như không dùng','tb-u4','~6 tháng qua gần như không xuất hiện trong raid ở top rank JP.']];
const UBOSSG=[[60,'Trụ cột','tb-u1'],[25,'Thường dùng','tb-u2'],[5,'Ngách','tb-u3']];
const UARM_L={all:'Gộp cả 3 giáp',light:'Giáp đỏ',heavy:'Giáp vàng',special:'Giáp xanh',elastic:'Giáp tím',composite:'Giáp xanh ngọc',base:'Giáp gốc'};
const UM={m:LS.get('ba_stumode','p')==='u'?'u':'p',boss:'all',arm:'all',all:LS.get('ba_stuscope','own')==='all'}; /* allstu1c: a strange saved mode/scope falls back to Sức mạnh/Roster, never a blank segment */
let UREST=[]; /* allstu1c: form names in the count-only "Dưới 5%" group of the current boss/armor, for truthful empty-state wording */
const fmtP=x=>{const v=Math.round(x*10)/10;return (v%1?(''+v).replace('.',','):v)+'%';};
const uStarImg=(file,k)=>Array.from({length:k},()=>`<img class="sti" src="Icons/badge/${file}.png" alt="" draggable="false" onerror="this.replaceWith('★')">`).join('');
// use3: usage cards draw their stars exactly like sti1 does for the power cards (UE open = blue
// rp-star-ue icons, otherwise yellow rp-star grade icons), at render time — sti1 itself only runs
// once at load, so re-rendered usage cards used to fall back to yellow ★ characters for UE stars.
function uStars(f,u){const s=rget(fBase(f)).s;
 return u?`<span class="sti-u" title="UE ${u}★" aria-label="UE ${u} sao">${uStarImg('rp-star-ue',u)}</span>`:`<span class="sti-g" title="Học sinh ${s}★" aria-label="${s} sao">${uStarImg('rp-star',s)}</span>`;}
function ugCards(el,items){el.className='sgrid';
 el.innerHTML=items.map(({f})=>{const x=UROW[f];if(!x)return '';let[,u,slot,t]=x;const st=STAT[f],own=rget(fBase(f)).o;
  if(st){t=t||st.a;slot=slot||(st.k?'Striker':'Special');}const T=t?TYPE[t]:null;
  return `<div class="scard" data-n="${f.toLowerCase()}" data-own="${own}"${st?` data-r="${st.r}${st.r2||''}" data-a="${st.a}" data-m="${st.m}" data-k="${st.k?1:0}" data-p="${st.p||''}"`:''}${T?` style="--c:${T[2]}"`:''}><div class="ph">${avImg(f,'')}${slot?`<span class="sl${slot==='Special'?' sp':''}">${slot==='Special'?'SPECIAL':'STRIKER'}</span>`:''}<span class="us${own?' usi':''}">${own?uStars(f,u):'<span class="no">Chưa có</span>'}</span>${T?`<span class="am ai ${T[0]}" title="${T[1]}"></span>`:''}${st?rDisc(f):''}</div><b>${f}</b></div>`;}).join('');}
const uGroup=(label,cls,desc,items,cnt)=>`<div class="utier${cnt===undefined?'':' ucount'}"><div class="tier-badge ${cls}">${label}<small>${cnt===undefined?items.length:cnt} thẻ</small></div><div class="tier-body"><p class="desc">${desc}</p><div class="ucards"></div></div></div>`;
function uRender(){UREST=[];const uv=document.getElementById('uview');
 if(!UST){uv.innerHTML='<p class="note">Chưa có dữ liệu mức sử dụng (thiếu data/usage.js).</p>';return;}
 const ub=document.getElementById('uboss'),ua=document.getElementById('uarm');
 const bosses=Object.keys(UBS).sort((a,b)=>UBS[b].d<UBS[a].d?-1:1);
 ub.innerHTML=['all',...bosses].map(k=>`<button type="button" data-b="${k}" aria-pressed="${UM.boss===k}" class="${UM.boss===k?'on':''}"><span class="tlab">${k==='all'?'Tất cả các boss':k}</span></button>`).join('');
 /* mob2: phone row label + boss sheet grid mirror the same choice */
 document.getElementById('ubossCur').textContent=UM.boss==='all'?'Tất cả các boss':UM.boss;
 document.getElementById('ubgrid').innerHTML=['all',...bosses].map(k=>{const B=k==='all'?null:BOSSES3.find(x=>keyOf(x)===k||x.n===k);
  /* pkgG: sheet discs/labels mirror the armor row the user can really pick
     (USAGE arms incl. GA variants), not the boss's base armor; KAITEN only
     exists in usage, so keying off BOSSES3 dropped its discs entirely.
     "base" (giáp gốc) has no disc colour of its own: borrow the boss's base
     armor disc when the boss record matches, else label-only. */
  const arms=k==='all'?[]:Object.keys(UBS[k].arms).filter(a=>a!=='all');
  /* pkgG7 (Sensei): TA bosses have no armor variants in usage, so they got
     no discs while GA bosses got 2-3; fall back to the base armor so every
     boss shows its armor, in a fixed-width slot so rows line up. */
  const discA=arms.length?arms:(B?B.a:[]);
  const arm=discA.map(a=>{const d=AR[a]||(a==='base'&&B?AR[B.a[0]]:null);
   return d?`<span class="ar ${d[0]} ubar" aria-hidden="true"></span>`:'';}).join('');
  const lab=k==='all'?'Tất cả các boss':k+(discA.length?', '+discA.map(a=>UARM_L[a]||a).join(' + '):'');
  return `<button type="button" data-b="${k}" aria-pressed="${UM.boss===k}" aria-label="${lab}" class="${UM.boss===k?'on':''}"><span class="ubars" aria-hidden="true">${arm}</span><span class="ubname">${k==='all'?'Tất cả các boss':k}</span></button>`;}).join('');
 let groups=[];
 if(UM.boss==='all'){ua.hidden=true;
  const by=UBANDS.map(()=>[]);
  Object.keys(UROW).forEach(f=>{const e=UST[fBase(f)],sc=e?e[0]:0,i=UBANDS.findIndex(b=>sc>=b[0]);
   by[i].push({f,sc});});
  groups=UBANDS.map((b,i)=>({label:b[1],cls:b[2],desc:b[3],items:by[i].sort((a,c)=>c.sc-a.sc)})).filter(g=>g.items.length);
 }else{const B=UBS[UM.boss],arms=Object.keys(B.arms).filter(a=>a!=='all');
  if(B.t==='E'&&arms.length){ua.hidden=false;ua.innerHTML=['all',...arms].map(a=>`<button type="button" data-a="${a}" aria-pressed="${UM.arm===a}" class="${UM.arm===a?'on':''}"><span class="tlab">${UARM_L[a]}</span></button>`).join('');}
  else{ua.hidden=true;UM.arm='all';}
  const list=B.arms[UM.arm]||B.arms.all,seen=new Set(),by=UBOSSG.map(()=>[]);let rest=0,restOwn=0;
  list.forEach(([n,o,bo])=>{const fs=UBASE[n];if(!fs)return;const tot=o+bo,gi=UBOSSG.findIndex(b=>tot>=b[0]);
   fs.forEach(f=>{if(seen.has(f))return;seen.add(f);if(gi<0){rest++;UREST.push(f);if(rget(fBase(f)).o)restOwn++;return;}
    by[gi].push({f});});});
  groups=UBOSSG.map((b,i)=>({label:b[1],cls:b[2],desc:`${b[0]}% trở lên trong số top rank JP ở ${UM.boss}${UM.arm!=='all'?' · '+UARM_L[UM.arm]:''} (kỳ gần nhất ${B.d}).`,items:by[i]})).filter(g=>g.items.length);
  if(rest)groups.push({label:'Dưới 5%',cls:'tb-u4',desc:'Các em dưới 5% ở kỳ này — mở popup của từng em để xem số chi tiết.',items:[],cnt:rest,own:restOwn});}
 uv.innerHTML=groups.map(g=>uGroup(g.label,g.cls,g.desc,g.items,g.cnt)).join('');
 uv.querySelectorAll('.utier').forEach((t,i)=>{if(groups[i].items.length)ugCards(t.querySelector('.ucards'),groups[i].items);
  const sm=t.querySelector('.tier-badge small');
  if(sm){sm.dataset.all=groups[i].cnt??groups[i].items.length;
   sm.dataset.own=groups[i].own??groups[i].items.filter(({f})=>rget(fBase(f)).o).length;}});
 document.getElementById('unote').innerHTML=`Chỉ tính raid TA/GA · số liệu top rank JP (${freshLine(window.USAGE.u,'số liệu JP')}) · không phải xếp hạng sức mạnh. % = tỉ lệ người chơi trong mẫu dùng học sinh (tự có + đi mượn; tính gộp nhiều đội nên có thể hơn 100%).`;}
// ===== maint2 (23/12/2026): data freshness (DESIGN §15) — one place formats the
// update date of tier/usage/live and adds the stale chip past 14 days.
const dmy=d=>{const m=String(d||'').match(/(\d{4})[-.](\d{2})[-.](\d{2})/);return m?`${m[3]}/${m[2]}/${m[1]}`:'';};
const staleChip=d=>{const m=String(d||'').match(/(\d{4})[-.](\d{2})[-.](\d{2})/);if(!m)return '';
 return (Date.now()-Date.UTC(+m[1],+m[2]-1,+m[3]))>14*864e5?' <span class="st off stale-chip">Dữ liệu có thể cũ</span>':'';};
const freshLine=(d,src)=>dmy(d)?`Cập nhật ${dmy(d)} · ${src}${staleChip(d)}`:'';
const tierDate=()=>dmy(window.TIER&&window.TIER.u);
function uInfo(n){if(!UST)return '';const e=UST[n];if(!e||!e[2].length||e[2][0][1]+e[2][0][2]<=0)return '';
 const rows=e[2].slice(0,6).map(r=>`<div class="urow"><span>${r[0]}</span><b>${fmtP(r[1]+r[2])}</b><small>tự có ${fmtP(r[1])} · mượn ${fmtP(r[2])}</small></div>`).join('');
 return `<div class="why uinfo"><b>Mức sử dụng raid gần đây · top rank JP</b><div class="uagg">Được dùng tương đương ≈ ${(''+e[0]).replace('.',',')} kỳ raid trong ~6 tháng (hạng ${e[1]} toàn bộ học sinh).</div>${rows}<div class="unote2">Chỉ tính TA/GA · số liệu JP · cập nhật ${window.USAGE.u}</div></div>`;}
function metaInfo(f){const n=fBase(f),g=TIERG.find(([a])=>a.some(x=>x[0]===n)),row=g&&g[0].find(x=>x[0]===n);
 const bn=BANOF[n]||[],bs=bn[0]&&bn[0][0];
 // tier "why" as a bullet list under a heading; students outside the tiers fall back to the banner reason
 const why=(row&&row[4])||WHY[n];
 const d=why?`<b>Vì sao mạnh · tier JP ${tierDate()}</b>${why.split(' · ').map(x=>`<br>• ${x}`).join('')}`:bs?bs[8]:'';
 const u=uInfo(n),bk=bkLine(n);
 if(!d&&!u&&!bk)return '';
 return `<div class="bs ginfo">${d?`<div class="why${why?' wy':''}">${d}</div>`:''}${u}${bk}</div>`;}
/* allstu1b: filter state lives here, before setStuMode/applyFilter first run during
   initial evaluation — declared later it was a TDZ trap that forced the saved
   scope/mode restore onto DOMContentLoaded, painting cards before the toggle/title. */
const FSEL={r:new Set(),a:new Set(),m:new Set(),k:new Set(),p:new Set()};
const FLAB={};document.querySelectorAll('#sfil .fb').forEach(b=>FLAB[b.dataset.g+b.dataset.v]=b.textContent.trim());
const TIER_SUB0=document.getElementById('tierSub').innerHTML;
{const td=tierDate();if(td){document.querySelectorAll('[data-tier-date]').forEach(e=>e.textContent=td);
 const ts=document.getElementById('tierSub');ts.innerHTML=ts.innerHTML.replace('30/11/2026',td)+staleChip(window.TIER.u);ts.dataset.sub0=ts.innerHTML;}}
function setStuMode(m){UM.m=m;LS.set('ba_stumode',m);const u=m==='u';
 document.getElementById('tier').classList.toggle('umode',u);
 document.querySelectorAll('#stumode button').forEach(b=>{b.classList.toggle('on',b.dataset.m===m);b.setAttribute('aria-pressed',b.dataset.m===m);});
 document.getElementById('uview').hidden=!u;
 document.getElementById('uboss').hidden=!u;
 document.getElementById('ubossRow').hidden=!u;
 document.getElementById('unote').hidden=!u;
 if(!u)document.getElementById('uarm').hidden=true;
 document.getElementById('tierH').textContent=u?(UM.all?'Tất cả học sinh theo mức sử dụng raid':'Roster của bạn theo mức sử dụng raid'):(UM.all?'Tier list tất cả học sinh':'Tier list roster của bạn');
 const sub0=document.getElementById('tierSub').dataset.sub0||TIER_SUB0;
 document.getElementById('tierSub').innerHTML=u?'Xếp theo mức sử dụng thật ở raid TA/GA của top rank JP trong ~6 tháng gần nhất. Chọn một boss để xem học sinh trụ cột của boss đó. Bấm vào một học sinh để xem số chi tiết.':UM.all?sub0.replace(/^\d+ học sinh, kèm mốc UE hiện tại\./,`${RALL.length} học sinh, em chưa sở hữu ghi “Chưa có”.`):sub0.replace(/^\d+ học sinh/,`${Object.keys(OWN).length} học sinh`);
 if(u)uRender();
 applyFilter();}
document.getElementById('stumode').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setStuMode(b.dataset.m);});
/* allstu1: Tất cả / Roster scope next to the Lọc button. Default Roster, choice remembered (ba_stuscope);
   only the not-owned cards hide, search text + active filters stay as they are. */
function setScope(all){UM.all=all;LS.set('ba_stuscope',all?'all':'own');
 document.getElementById('tier').classList.toggle('ownonly',!all);
 document.querySelectorAll('#stuall button').forEach(b=>{const on=(b.dataset.a==='all')===all;
  b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
 setStuMode(UM.m);}
document.getElementById('stuall').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setScope(b.dataset.a==='all');});
const uPickBoss=k=>{UM.boss=k;UM.arm='all';uRender();applyFilter();};
document.getElementById('uboss').addEventListener('click',e=>{const b=e.target.closest('button');if(b)uPickBoss(b.dataset.b);});
/* mob2: phone boss sheet, same open/close pattern as the fil14 filter popup */
{const pop=document.getElementById('ubpop'),btn=document.getElementById('ubossBtn');let ubT=0;
 const openUb=o=>{btn.setAttribute('aria-expanded',o);clearTimeout(ubT);
  if(o){pop.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>{pop.classList.add('in');
   document.getElementById('ubpopX').focus({preventScroll:true});}));}
  else{pop.classList.remove('in');btn.focus({preventScroll:true});
   ubT=setTimeout(()=>{pop.hidden=true},matchMedia('(prefers-reduced-motion: reduce)').matches?0:240);}};
 btn.addEventListener('click',()=>openUb(!pop.classList.contains('in')));
 document.getElementById('ubpopX').addEventListener('click',()=>openUb(false));
 pop.addEventListener('click',e=>{if(e.target===pop)openUb(false);});
 document.getElementById('ubgrid').addEventListener('click',e=>{const b=e.target.closest('button');
  if(b){uPickBoss(b.dataset.b);openUb(false);}});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden)openUb(false);});}
document.getElementById('uarm').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;UM.arm=b.dataset.a;uRender();applyFilter();});
/* use5/allstu1b: the saved mode + scope restore runs after BOSSES3/keyOf are built (below),
   still during initial evaluation, so toggle/title/cards paint in sync. */


// bosses
const AR={light:['ar-light','Giáp đỏ','t-exp','đạn đỏ','var(--exp)'],heavy:['ar-heavy','Giáp vàng','t-pie','đạn vàng','var(--pie)'],
 special:['ar-special','Giáp xanh','t-mys','đạn xanh','var(--mys)'],elastic:['ar-elastic','Giáp tím','t-son','đạn tím','var(--son)']};
AR.composite=['ar-comp','Giáp xanh ngọc','t-cor','đạn xanh ngọc','var(--cor)'];
const ATK={E:['t-exp','đạn đỏ'],P:['t-pie','đạn vàng'],M:['t-mys','đạn xanh']};
// armor that takes only 50% from each boss attack type
const RES={E:['special','elastic'],P:['light'],M:['heavy','composite']};
const DIFF=['','Dễ','Hơi dễ','Trung bình','Hơi khó','Khó','Rất khó','Cực khó'];
const OWN={};[SSP,SS,S,A,BC].forEach(g=>g.forEach(x=>OWN[x[0]]=x[1]));
/* pkgB: students whose Global banner is still in the future (date = predicted
   banner start). They may sit in the demo roster data, but no screen may
   present them as owned/usable before that date. */
const FUTST={'Suzumi (Magical)':'2027-03-23','Reisa (Magical)':'2027-03-23'};
const futOf=n=>FUTST[n]&&new Date(FUTST[n]+'T02:00:00Z')>new Date()?FUTST[n]:null;
const futLab=n=>{const d=futOf(n);return d?`Chưa ra Global · banner dự kiến ${d.slice(8,10)}/${d.slice(5,7)}/${d.slice(0,4)}`:'';};
// student chip; data-stu = the exact name, so a click anywhere on it opens the right profile (reading the chip's text failed:
// the UE badge right after the name, "KokonaUE2", broke the name match)
const nm=n=>futOf(n)?`<span class="chip no" data-stu="${n}"><span class="avw">${avImg(n,'av-s')}</span>${n}${stuBd(n)}<span class="ue u0">${futLab(n)}</span></span>`
 :n in OWN?`<span class="chip" data-stu="${n}"><span class="avw">${avImg(n,'av-s')}</span>${n}${stuBd(n)}${ueChip(OWN[n])}</span>`:`<span class="chip no" data-stu="${n}"><span class="avw">${avImg(n,'av-s')}</span>${n}${stuBd(n)}<span class="ue u0">chưa có · mượn</span></span>`;
const MX={must:'Bắt buộc',warn:'Cẩn thận',tip:'Mẹo'};
// "Cách xử lý" + checklist: the sentence stays plain text with NO name links (.nostu, skipped by wrapStu), and the students it names
// follow as ONE row of the normal chips (avatar, role, ammo, armor, UE) below it. Longest names first so "Shun (Swimsuit)" wins over "Shun".
const STUN=[...new Set([...Object.keys(OWN),...Object.keys(STAT).filter(n=>!FORM[n])])].sort((a,b)=>b.length-a.length);
const STURX=new RegExp(`(?<![A-Za-z])(${STUN.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')})(?![A-Za-z])`,'g');
// (a div in the boss box: the box styles its <span> label)
const noLink=t=>`<span class="nostu">${t}</span>`;
const noteKeys=t=>{let x=t.replace(/<[^>]+>/g,' ').replace(/Hoshino \(Battle\)/g,'Hoshino (Armed)')
  .replace(/\bArmed (Aris|Hoshino)\b/g,'$1 (Armed)').replace(/\bDress (Hina|Aru)\b/g,'$1 (Dress)')
  .replace(/\bU\.Neru\b/g,'Neru (School)')
  .replace(/\bS\.([A-Z][a-z]+)\b/g,(m,n)=>STUN.includes(n+' (Swimsuit)')?n+' (Swimsuit)':m);
 let L=[...new Set(x.match(STURX)||[])];
 L=L.filter(n=>n.includes('(')||!L.some(m=>m.startsWith(n+' (')));
 return L.length?`<div class="keys sk-k">${L.map(nm).join('')}</div>`:'';};
const BOSSES3=[
 {n:'Binah',a:['heavy'],atk:'P',t:'Đô thị · Ngoài trời',d:1,time:'3:00',
  ph:'3 phase. Dưới ~60% HP Binah chui xuống đất, cả đội phải đổi chỗ đuổi theo; dưới ~20% HP vào phase cuối.',
  sk:[['must','Fires of Severity · 大道の劫火','Đánh cả đội, rồi dồn đòn rất nặng lên <b>4 Striker đứng gần Binah nhất</b> (Insane+: <b>750% / 300% / 300% / 150% ATK</b>, gần nhất nhận nặng nhất). Summon và Tactical Support <b>không đỡ hộ được</b>.','Canh thanh choáng (groggy) để <b>làm boss choáng đúng lúc và ngắt skill</b>. Torment nên mang tank hoặc healer.'],
      ['must','Purifying Storm · 浄化の嵐','Chỉ dùng ở phase 3 khi đầy ATG: <b>300% ATK cả đội và −50% DEF trong 30 giây</b>. Torment+ ATG tăng chậm từ phase 1–2 (reset khi sang phase 3).','Không chặn được; <b>chỉ ngắt bằng cách làm đầy thanh choáng</b> trước khi ATG đầy.'],
      ['warn','Atsilut’s Light · アツィルトの光','Laser đường thẳng 120% ATK. Torment: 160% và để lại <b>vùng cháy 15 giây</b>.','Cho tank đứng đầu để hứng; <b>từ Torment bắt buộc mang tank</b> (Eimi, Haruka, Mine).'],
      ['tip','Heavy Sandstorm · 吹き荒れる砂塵 (Insane+)','Học sinh nấp sau vật cản chỉ nhận 50% damage nhưng <b>không né được</b>. Torment+: boss <b>miễn giảm tốc đánh</b>.','Đừng mang debuff giảm tốc đánh; dồn vào giảm DEF.'],
      ['must','DEF rất cao (5.000–7.200)','Đánh không giảm DEF thì damage rất thấp.','<b>Bắt buộc có giảm DEF</b>: Kanna (Swimsuit) tới 47,8%, Noa 40,5%, Shiroko (Swimsuit) 34,2%.']],
  k:['Neru (School)','Mika','Seia','Kanna (Swimsuit)'],
  team:['Đội mẫu, ngoài trời',['Mika','Kanna (Swimsuit)','Shun','Seia'],['Kisaki','Rio']],op:['Kanna (Swimsuit)','Kisaki','Mika','Rio']},
 {n:'Chesed',a:['heavy'],atk:'E',t:'Ngoài trời · Trong nhà',d:3,time:'4:00',
  ph:'Phase 1 đánh qua các đợt lính giáp vàng để tới phòng boss; phase 2 đánh lính bảo vệ lõi của Chesed.',
  sk:[['must','Exposed Throne · 剥き出し玉座','Lõi đóng: boss giảm damage nhận rất mạnh và <b>miễn mọi hiệu ứng tăng damage nhận</b>. Diệt đủ <b>4 đợt lính → lõi mở 20 giây, nhận thêm 900% damage</b>.','Giữ EX của DPS đơn mục tiêu cho 20 giây lõi mở. <b>Tiến độ mở lõi giữ nguyên khi đổi đội</b>: đội 1 dọn lính tới ~90%, đội 2 vào mở lõi rồi xả.'],
      ['warn','Call of the Throne · 玉座への喚び声は此処にありて','Gọi lính máy; lính sống quá 20 giây là <b>tự nổ 3.000% ATK</b>. ATG boss tăng khi còn lính, reset khi dọn hết. Insane+: mỗi lính chết sinh thêm 1 sweeper.','Dọn bằng AoE thật nhanh (Hanako (Swimsuit) rất hợp).'],
      ['warn','Witness My Supreme Powers · 至高の権能を目撃せよ','ATG đầy một nửa: lính còn sống <b>+50% ATK và tốc chạy trong 60 giây</b>.','<b>Ngắt được bằng CC</b> (taunt của Tsubaki).'],
      ['must','Majesty’s Mercy · 王は慈悲を施すものなり','ATG đầy: <b>2.000% ATK cả đội</b>.','Dọn sạch lính để reset ATG trước khi đầy.'],
      ['tip','Tháp súng cố định & Goliath','Tháp súng <b>bỏ qua tank, bắn thẳng hàng sau</b>; Goliath gồng AoE mạnh nếu để sống lâu.','Taunt của Tsubaki ngắt được đòn Goliath (lính nhỏ tự nổ thì không ngắt được).']],
  k:['Mika','Neru (School)','Cherino'],
  team:['Đội mẫu, cả 2 địa hình',['Seia','Mika','Aru (Dress)','Cherino'],['Kisaki','Rio']],op:['Kisaki','Aru (Dress)','Mika','Rio']},
 {n:'Hod',a:['heavy'],atk:'M',t:'Đô thị · Trong nhà',d:4,time:'4:00',
  ph:'Phase 1 phá Invader Pillar 2 lần để tới boss; phase 2 đánh Hod cùng 1 cột mới. Boss và cột giảm damage nhận rất cao.',
  sk:[['must','Thanh CC (vòng tròn cạnh thanh máu)','Mọi CC (taunt, choáng, sợ hãi) <b>cộng dồn thời gian</b> vào thanh. Đầy → boss nhận thêm damage 30 giây, <b>+25% thanh choáng và giảm ATG</b>. Cần 10 giây CC ở Extreme, <b>15 giây ở Insane</b>, 20 giây ở Lunatic. Từ Insane, chỉ số CC Power cũng được tính.','Mang CC mạnh: <b>Kotama (Camp)</b> (11,5 giây; UE40 lên 20 giây), Kayoko (EX 10 giây), Tsubaki.'],
      ['must','Radiance of Glory (ATG)','Đầy 3 ô ATG: đánh cả đội rồi <b>boss +50% ATK vĩnh viễn</b> tới hết trận.','Liên tục làm đầy thanh CC để kéo ATG xuống. Đầy CC 4 lần → <b>boss choáng 20 giây</b>.'],
      ['warn','Invader Pillar · vùng xâm thực','Đứng trong vùng xanh bị <b>giảm hồi cost</b>; vùng lan dần và <b>chiếm luôn tháp súng của bạn để bắn lại</b>.','CC lên cột để thu nhỏ vùng; phá cột cũng nạp thanh choáng.'],
      ['tip','Chặn triệu hồi cột','Hod triệu cột mới khoảng 1 phút sau khi cột cũ vỡ.','Làm đầy thanh choáng <b>đúng lúc boss đang triệu cột</b> → cả trận không còn cột.'],
      ['tip','Crit RES cao, HP thấp','DPS thường rất khó chí mạng.','Mika (luôn chí mạng) và Neru (School) là DPS chính.']],
  k:['Neru (School)','Mika','Kotama (Camp)','Tsubaki'],
  team:['Đội mẫu, đô thị',['Seia','Neru (School)','Hare (Camp)','Kotama (Camp)'],['Kisaki','Ako']],op:['Kotama (Camp)','Hare (Camp)','Kisaki','Neru (School)','Ako']},
 {n:'Hovercraft',a:['heavy'],atk:'P',t:'Ngoài trời',d:3,time:'4:00',
  ph:'Phase 1 đánh Wakamo (Swimsuit), phase 2 đánh tàu đệm khí. Cả 2 phase boss giảm 75% damage nhận.',
  sk:[['must','Dấu của Wakamo · Eliminate Disturbers','Mỗi EX của Wakamo khắc <b>2 dấu</b> lên người trúng; <b>đủ 5 dấu là rút lui ngay</b>, xuyên cả khiên và bất tử.','Làm boss choáng để xóa toàn bộ dấu; xoay vị trí để dấu không dồn vào 1 người.'],
      ['must','Just for You','Wakamo miễn CC nhưng <b>tích thời gian CC</b> (Insane: 10 / 14 / 18 giây). Đầy → choáng (tối đa 3 lần), xóa dấu, boss +25/50/75% ATK nhưng <b>nhận thêm 100/200/300% damage</b>.','Mang CC (nhân theo CC Power); canh choáng vừa để sống vừa để xả.'],
      ['tip','Howitzer','Tên lửa nhắm <b>người đứng xa nhất</b>, bị chặn bởi học sinh, summon hoặc vật cản.','Đặt summon hoặc vật cản trước hàng sau.'],
      ['must','If It Comes to This...! (phase 2)','Tàu vào chế độ tên lửa nhắm khu nghỉ dưỡng: còn <b>5 máu (Insane) / 4 (Torment)</b>, mất hết là <b>thua ngay</b>. Tên lửa chỉ trúng bằng EX hoặc AoE.','Phá Missile Guidance System (damage truyền 100% sang tàu, <b>+50% thanh choáng</b>). Từ Insane, hệ thống đánh chặn bắt đầu ở 0 HP: <b>phải hồi máu cho nó</b> thì nó mới tự bắn tên lửa.'],
      ['tip','Surprise Landing Operation','Cứ 15 hit trúng tàu: <b>+10% damage nhận</b> (10 giây, tối đa 30 lần).','Ưu tiên DPS bắn nhiều hit.']],
  k:['Neru (School)','Mika']},
 {n:'Kaiten FX Mk.0',a:['light'],atk:'P',t:'Đô thị · Ngoài trời',d:3,time:'3:00',
  ph:'Phase 1: 5 Kaitenger dùng chung 1 thanh máu (cần AoE). Phase 2: robot KAITEN FX Mk.0 (cần đơn mục tiêu).',
  sk:[['must','Kaitenger Đỏ','Cứ 20 giây <b>khiêu khích (taunt) mọi Striker 10 giây</b>: không dùng được EX, đang ra chiêu thì bị hủy.','Taunt của Tsubaki ngắt được; canh EX ngoài nhịp 20 giây.'],
      ['tip','Kaitenger Đen / Xanh lá / Vàng / Hồng','Đen: 300% + người trúng <b>nhận thêm 50% damage 5 giây</b>. Xanh lá: quét hình quạt 400%. Vàng: bắn tỉa 500%. Hồng: buff ATK cả nhóm 15 giây.','Marina hoặc Yakumo đẩy gom Kaitenger để EX AoE trúng nhiều con.'],
      ['must','Ultra Cap Shield (phase 2)','Khiên giảm mạnh damage nhận; <b>chỉ vỡ khi trúng EX đủ nhiều hit</b> (≥10 hit; Torment+ ≥15).','Neru (60 hit, 2 cost), Shiroko (10 hit), Marina (20 hit), Nagisa (20 hit).'],
      ['warn','Aura & Hyper Sardine Missiles','Aura đổi màu mỗi 20 giây (vòng dưới chân robot). Bắn tên lửa khi <b>aura đỏ là choáng cả đội</b>.','Nhìn màu aura để canh EX.'],
      ['must','Final Mackerel Slash (ATG)','ATG đầy <b>đúng sau 1 phút</b> và luôn dùng chiêu này. Lunatic bỏ qua khiên.','Chuẩn bị khiên, hồi máu trước mốc 1 phút.'],
      ['tip','Phá bộ phận để làm choáng','Robot chỉ choáng khi <b>phá bộ phận đang phát sáng</b> (Insane 3,5 triệu, Torment 11 triệu damage): choáng 10 giây và <b>mất luôn skill của bộ phận đó</b> tới hết trận.','Dồn damage vào bộ phận đang active.']],
  k:['Hina (Dress)','Hoshino (Swimsuit)','Hare (Camp)'],
  team:['Đội mẫu',['Hina (Dress)','Hoshino (Swimsuit)','Hare (Camp)','Marina'],['Kisaki','Ako']],op:['Marina','Hoshino (Swimsuit)','Kisaki','Hina (Dress)']},
 {n:'Hieronymus',a:['light'],atk:'E',t:'Đô thị · Trong nhà',d:4,time:'4:00',
  ph:'Phase 1 (trên 50% HP) boss không tăng ATG; phase 2 ATG tăng đều. DEF cao và giảm damage nhận tự nhiên.',
  sk:[['must','Thánh vật xanh · 聖なる光','Thánh vật bắt đầu ở 5% máu và bị đòn boss đánh trúng. Hồi đầy 100% → <b>Hieronymus nhận thêm 55% damage tới hết trận</b> (cộng dồn tối đa 5 lần). Sau mỗi lần bật, lượng hồi lên thánh vật giảm 50% trong 20 giây.','Mang healer đơn mục tiêu mạnh: Kokona, Mari (Pop Idol), Koharu. <b>Đổi đội là mất hết stack.</b>'],
      ['warn','Vulgata · ウルガータ','Nguyền 1 người: mất máu liên tục, <b>10 giây sau nổ 325% ATK</b> vùng tròn.','<b>Hồi người đó lên 100% máu</b> là giải nguyền.'],
      ['must','Desert Penance · 砂漠の苦痛','40% ATK cả đội mỗi 10 giây. ATG đầy (khoảng <b>110 giây sau khi vào phase 2</b>) → damage bằng <b>1.000% max HP mỗi người = xóa đội</b>.','Dưới Insane: thánh vật đỏ hủy được đòn này. <b>Từ Insane không còn thánh vật đỏ</b>, đây là đồng hồ đếm ngược: phải giết kịp.'],
      ['must','Thánh vật tím · Ominous Light (Insane+)','Chỉ EX đánh được; 40.000 HP (Torment 60.000). Phá xong: <b>cả đội +25% ATK</b> (Torment thêm +25% damage), <b>boss −1.500 DEF</b>, đổi lại Striker bị −7.000 lượng hồi. Người bị nguyền được bù hồi nên vẫn giải nguyền được.','<b>Phá sớm bằng EX.</b> Torment vẫn cần thêm giảm DEF, vì boss chỉ mất khoảng 20% DEF.'],
      ['tip','Thánh vật đỏ (dưới Insane)','Hồi đầy ở phase 2: <b>ngắt skill boss đang dùng</b>, boss choáng, 4 học sinh được bơm cost.','']],
  k:['Mari (Pop Idol)','Kokona','Satsuki (Swimsuit)','Hina (Dress)'],
  team:['Đội mẫu, Grand Assault Insane',['Mari (Pop Idol)','Hoshino (Swimsuit)','Hina (Dress)','Hare (Camp)'],['Fuuka (New Year)','Kisaki']],op:['Hoshino (Swimsuit)','Fuuka (New Year)','Kisaki','Hina (Dress)','Hare (Camp)']},
 {n:'Gregorius',a:['light'],atk:'M',t:'Trong nhà',d:5,time:'4:00',
  ph:'Cả trận chạy theo kịch bản cố định. Mấu chốt là giữ đúng số debuff trên boss.',
  sk:[['must','Bộ đếm debuff · 聖者のしもべのしもべ','Số debuff trên boss quyết định trạng thái (Insane): <b>5–6 debuff = An toàn, boss nhận +200% damage</b>; 3–4 hoặc 7–8 = Cảnh báo (+100% damage nhận, boss +20% ATK); <b>0–2 hoặc từ 9 trở lên = Nguy hiểm (boss +40% ATK)</b>. Extreme trở xuống: an toàn ở 4–5.','<b>Không phải càng nhiều debuff càng tốt</b>: giữ đúng 5–6. Mine (4 debuff), Saki (Swimsuit) (3), Mina (3).'],
      ['warn','Solemn Repentance · 厳粛なる悔悟','Boss đang ≤5 debuff: <b>xóa 1 debuff khỏi boss và cả dàn hợp xướng</b>. Từ 6 debuff trở lên: cả đội bạn −10% ATK 120 giây.','Bù debuff ngay sau đòn này (ví dụ tung EX của Reisa ngay trước lúc đòn đánh trúng).'],
      ['must','Whispers of the Saint · 聖者の囁き','<b>500% ATK cả đội, luôn chí mạng</b>, và −40% ATK 120 giây.','Đây là lý do DPS slot Special mạnh hơn. <b>Mari (Pop Idol) hồi vượt máu</b> giúp sống qua đòn này.'],
      ['tip','Organ trung tâm & Gregorius Chant','Organ chỉ nhận damage từ EX; tụt dưới 1% máu thì <b>xoay 180°</b> rồi bất tử 30 giây. Bài thánh ca luân phiên theo hướng ống đen/trắng: phe bị chiếu nhận +50% damage 60 giây, hoặc được xóa 1 debuff.','Xoay organ sao cho phe boss nhận +50% damage còn đội bạn được xóa debuff.'],
      ['tip','Dàn hợp xướng · Sanctus','Hợp xướng nhận chung debuff với boss và <b>truyền 100% damage sang boss</b>. Hạ 1 thành viên: +5% thanh choáng. Hợp xướng hai bên +100% ATK sau 40 giây; nửa sau trận chúng đứng cạnh boss, tốc đánh tăng 10% mỗi 10 giây.','AoE quét cả cụm. <b>không lấy được choáng thì nên chơi lại</b>.'],
      ['warn','Salvation for Everyone · 万人の救恤','<b>999.999 damage cả đội</b>, xuyên bất tử.','Đồng hồ cuối trận: phải giết trước.']],
  k:['Hina (Dress)','Hoshino (Armed)','Mine','Fuuka (New Year)'],
  team:['Đội mẫu, Torment',['Hoshino (Swimsuit)','Hoshino (Armed)','Hina (Dress)','Mine'],['Fuuka (New Year)','Kisaki']],op:['Mine','Hoshino (Swimsuit)','Fuuka (New Year)','Kisaki','Hina (Dress)'],
  s:'Đội mẫu chạy Hina (Dress) và Hoshino (Armed) ở UE 4★; Mine chỉ cần 4★.'},
 {n:'Geburah',a:['light'],atk:'M',t:'Ngoài trời',d:6,time:'4:00',
  ph:'Dưới 60% HP đổi địa hình (cột băng vỡ). Cả trận chỉ choáng được 1 lần.',
  sk:[['must','Source of Intelligence · 知性の根源','Học sinh Special <b>+80% damage</b>; Striker, Tactical Support và summon <b>−75% damage</b>; cả đội +25% hồi cost.','<b>DPS đặt ở slot Special</b>; Striker chỉ để tank, heal, buff.'],
      ['must','Máy sưởi · ラジエーター稼動','Công suất bằng máu máy sưởi, tụt dần theo thời gian. <b>Từ 30% trở lên</b>: hồi máu cả đội mỗi 6 giây (trên 70% hồi nhiều hơn) và cả đội giảm 25% damage nhận. <b>Chỉ hồi được bằng EX</b>, không nhận khiên.','Giữ trên 30% bằng EX hồi máu: <b>Mari (Pop Idol) hồi vượt</b> giữ được 100% lâu hơn; Kokona, Koharu.'],
      ['tip','Quá tải · ラジエーター過負荷','Đạt 100%: cả đội <b>+500 hồi cost, +30% ATK, +60% Crit DMG</b>; đổi lại công suất tụt càng lúc càng nhanh, dưới 30% là mất trạng thái.','Canh xả EX của DPS lúc quá tải.'],
      ['warn','Cột băng · 審判の柱','Mọc ra sau Hell and High Water: khiên bằng 400% máu trong 20 giây, chỉ EX đánh được. Còn tồn tại thì <b>cả đội −45% DEF và gần như không được hồi máu</b>. Phá được: máy sưởi nhận hồi +100%, cả đội +200% hồi máu 20 giây.','Phá ngay khi hết khiên: Shiroko (Swimsuit); Fubuki (Swimsuit) và Maki (Camp) bỏ qua được khiên.'],
      ['must','Hạ thân nhiệt (Insane+)','Đứng yên thì thanh tăng 1 mỗi 5 giây, <b>đầy 10 là bị đóng băng</b>. Di chuyển là reset.','EX dời cả đội: <b>Mine (Pop Idol)</b>, Mimori, Yuuka (Track).'],
      ['tip','Holy Arbiter (ATG)','Thả núi băng 320% ATK cả đội; trong lúc dùng, thanh choáng không tăng.','']],
  k:['Mari (Pop Idol)','Mine (Pop Idol)','Shiroko (Swimsuit)','Sakurako (Pop Idol)'],
  team:['Đội mẫu, Insane',['Mari (Pop Idol)','Asuna (School)','Sakurako (Pop Idol)','Mine (Pop Idol)'],['Shiroko (Swimsuit)','Satsuki']],op:['Mari (Pop Idol)','Mine (Pop Idol)','Shiroko (Swimsuit)']},
 {n:'Nightmare Train',a:['light'],atk:'E',t:'Trong nhà → Đô thị',d:4,time:'4:00',
  ph:'Phase 1 đánh 2 con khỉ Monkey Crew, phase 2 đánh Nightmare Core. Đổi địa hình giữa trận: nên dùng 2 đội riêng.',
  sk:[['must','Express Ekiben Delivery · 駅弁速達サービス','Trên tàu <b>học sinh không hồi máu được cho nhau</b>. Drone bento chỉ EX đánh được; <b>phá nó là cả đội hồi máu</b>, 30 giây sau có drone mới.','Đừng mang healer; dành 1 EX phá drone mỗi khi cần hồi.'],
      ['warn','Endless Dream · 醒めぬ夢','50% ATK cả đội mỗi 5 giây; ai dưới 50% máu bị <b>−3.000 hồi cost</b> (không giải được). <b>Không né được đòn nào</b>, chỉ giảm damage theo chỉ số né.','Giữ máu trên 50% bằng drone bento.'],
      ['must','Boarding Area Control (phase 1)','Striker bị chia vào <b>2 toa theo vị trí trong đội hình</b>; mỗi toa có 1 con khỉ. Khỉ chỉ nhận đủ damage từ <b>người ở toa bên kia</b> (học sinh Special đánh vào bị giảm).','Xếp đội để mỗi toa có DPS bắn sang con khỉ toa đối diện.'],
      ['must','Boarding Denied · ご乗車いただけません','Hút hồn và <b>choáng người trong cùng toa 14 giây</b>, sau đó 400% ATK và choáng thêm 20 giây. Lúc này khỉ miễn mọi damage trừ damage từ toa bên kia.','Toa còn lại dồn <b>1.000 damage là ngắt được</b>: khỉ choáng và nhận +80% damage 16 giây.'],
      ['tip','Handling Unruly Passengers · 迷惑客対応','800% ATK 1 người và −25% né (tối đa 3 lần, không giải được). Người đó dùng EX là xóa; đủ 3 lần thì EX của họ giảm 3 cost.',''],
      ['must','Plush Bomb · ぬいぐるみ爆弾 (phase 2)','Gọi 5 bom thú bông, chỉ EX đánh được; nổ thì 300% ATK và <b>−80% ATK tới hết trận</b> (không giải được).','<b>Bắt buộc phá bom</b> bằng EX AoE nhiều hit.'],
      ['tip','Dead Man’s Switch · デッドマンスイッチ','Tàu đạt tốc tối đa: lõi <b>miễn damage và +50% ATK</b>; lúc đó chỉ đánh được cần phanh (damage truyền sang lõi). Kích hoạt phanh 3 lần → <b>lõi choáng</b> và cả đội +125% hồi cost 16 giây.','Dồn đánh cần phanh mỗi khi tàu chạy nhanh nhất.']],
  k:['Hina (Dress)','Iroha (Swimsuit)'],s:'JP ra 4/11/2026; có thể chưa có ở server của bạn.'},
 {n:'Shiro & Kuro',a:['special'],atk:'P',t:'Đô thị · Trong nhà',d:2,time:'4:00',
  ph:'2 phase nối tiếp: Phase 1 Shiro (đường phố) → Phase 2 Kuro (nhà thi đấu). Insane nổi tiếng ức chế hơn Torment vì bom rơi ngẫu nhiên; Torment cố định tọa độ bom. Lunatic chưa ra mắt.',
  st:'DEF 700 · Crit RES 100 · Crit DMG RES 5.000 — cố định từ Normal tới Extreme',
  stbm:[['Normal','280.000','600','320.000','600'],['Hard','550.000','950','600.000','950'],['Very Hard','675.000','1.400','735.000','1.400'],['Hardcore','1.200.000','1.600','1.330.000','1.600'],['Extreme','4.500.000','3.700','6.000.000','3.700']],
  sk:[['must','Dokkaan! · ドッカァーン！！ (Shiro)','Shiro đặt <b>2–4 quả bom nổ chậm</b>: <b>400–700% ATK</b> (Insane <b>900–1.100%</b>). Số bom và sát thương tăng theo thanh ATG: bắt đầu <b>2 quả, ×1 sát thương</b>; sau 1 phút thành <b>3 quả, ×1,5</b>; sau 2 phút là <b>4 quả, ×2</b> — nhìn thanh ATG là biết (0–1 vạch: 2 quả; 1–2 vạch: 3 quả; 3 vạch: 4 quả). Rải bom nạp <b>+20% ATG</b> cho Shiro; <b>choáng Shiro là ATG reset về 0</b>, chu kỳ bom quay lại từ 2 quả ×1. Chu kỳ chiêu cố định: cứ <b>2 lần rải bom → 1 lần lăn bóng</b>. <b>Bom trắng</b> (Torment: <b>1.800–3.000% ATK</b>) đẩy lùi học sinh theo đường thẳng từ tâm vòng AoE; bom có thể <b>rơi chồng lên nhau</b> nên dính 2 quả cùng lúc là ăn trọn cả 2 lần sát thương + hất văng. Từ Insane trở xuống vị trí rơi <b>ngẫu nhiên</b> (ít nhất 1 quả nhắm vào học sinh), dính 2 quả chồng nhau gần như chắc chắn hạ DPS. <b>Cơ chế ẩn:</b> bom đã thả xuống sân <b>vẫn nổ bình thường dù Shiro bị choáng</b>. Đòn thường của Shiro cũng ném bom đơn vào mục tiêu ngẫu nhiên.','Công cụ né bom chủ lực là <b>Yuuka (Track)</b>: EX của cô <b>kéo cả đội trong vùng chọn tới vị trí chỉ định kèm khiên</b> — vừa thoát điểm nổ vừa có khiên đỡ đòn, dùng được ở cả 2 phase (Phase 2 khiên còn chống đàn quạ). Thiếu Yuuka (Track) thì dùng EX tự dịch chuyển, hoặc <b>Serina</b> kéo từng người ra (phương án rẻ, cứu 1 mục tiêu — và hồi máu của cô bị cắt 80% ở boss này nên giá trị chính là cú kéo). Insane: chấp nhận RNG — ưu tiên đội tốc độ cao, né thay vì dựng vật cản. Torment: tọa độ bom <b>cố định</b>, học thuộc vị trí là né được hết. Xếp đội giãn vừa phải để tránh ăn AoE chồng nhau nhưng vẫn nằm trong vòng buff.',['video/boss/ShiroKuro/p1-bombs.webp','video/boss/ShiroKuro/p1-bombs-targeting.webp'],
   'Đặt <b>2–4 bom nổ chậm 400–700% ATK</b> (Insane 900–1.100%), tăng theo ATG: <b>2 quả ×1 → 3 quả ×1,5 (sau 1 phút) → 4 quả ×2 (sau 2 phút)</b>. Chu kỳ <b>2 lần rải bom → 1 lần lăn bóng</b>. Bom đã thả vẫn nổ dù boss choáng; <b>choáng là ATG reset</b>, bom quay về 2 quả ×1.','<b>Yuuka (Track)</b> kéo cả đội + khiên là cách né chính; không có thì Serina kéo từng người hoặc EX tự dịch chuyển. Torment học thuộc tọa độ bom là né sạch.'],
      ['must','Roll and Roll! · 転がれ転がれー！ (Shiro)','Shiro lăn bóng lớn gây <b>600% ATK</b> (Insane <b>1.500%</b>, Torment <b>5.000%</b>) theo đường thẳng: Extreme trở xuống lăn <b>1 làn</b>, Insane/Torment lăn <b>2 làn cùng lúc</b>. Bóng gây <b>300% ATK lên vật cản</b> (Torment chỉ <b>200%</b>); vật cản còn nguyên thì bóng <b>dội ngược về Shiro</b>, nạp mạnh thanh Groggy và từ Insane, Shiro <b>nhận thêm 50% sát thương trong 40 giây</b>. Mục tiêu đang bị giảm tốc trúng bóng nhận thêm <b>600.000</b> (Torment <b>1.000.000</b>) sát thương chuẩn. Đang gồng lăn bóng mà bị làm đầy Groggy thì chiêu bị <b>hủy</b>. Vẫn có 2 điểm an toàn ngay trong vùng cảnh báo: <b>mép ngoài cùng của bản đồ</b> (phần thừa ngoài làn) và <b>sát mép trên của làn</b> — bóng bắt đầu lăn từ giữa làn nên không chạm tới.','Ở Torment, bật bóng là nguồn sát thương + Groggy chính — xem thẻ Vật cản & ngưỡng bật bóng. Ở Insane trở xuống, bài đánh nhanh thường <b>né bóng thay vì bật</b> để dành ô cho buff sát thương.',['video/boss/ShiroKuro/p1-roll-balls.webp','video/boss/ShiroKuro/p1-roll-safe-edge.webp','video/boss/ShiroKuro/p1-roll-safe-top.webp'],
   'Bóng <b>600% / 1.500% / 5.000% ATK</b>, Insane+ lăn 2 làn. Gặp vật cản thì <b>dội ngược</b>: nạp Groggy, Shiro +50% sát thương nhận vào 40 giây. Có 2 điểm an toàn trong vùng cảnh báo: <b>mép ngoài bản đồ</b> và <b>sát mép trên làn</b>.','Torment: dựng vật cản bật bóng. Insane trở xuống: né bóng, ưu tiên tốc độ.'],
      ['must','Vật cản & ngưỡng bật bóng','Chỉ vật thể nhóm <b>Cover</b> mới bật được bóng — <b>xe tăng của Iroha không bật được</b>. Chênh lệch quyết định nằm ở sát thương bóng đánh vật cản: <b>Insane 300% ATK</b> (quá cao, không vật cản nào bật kép cả 2 bóng được) nhưng <b>Torment chỉ 200% ATK</b>. Bật kép cả 2 bóng ở Torment cần vật cản <b>≥ khoảng 96.000 HP</b>: Armed Hoshino Lv90 UE40 full đầu tư mới đạt <b>93.479 HP</b> vật cản, phải ghép thêm 1–2 Special đầu tư tốt truyền HP mới qua ngưỡng (khả thi từ UE30–UE40 tùy dàn Special).','Đặt vật cản <b>lùi về sau một chút</b> so với điểm bóng rơi (đặt ngay điểm rơi bóng dễ đi xuyên qua không nảy), và làm mới vật cản trước đợt bóng kế nếu đã hư. Dùng <b>Shizuko/Shimiko</b>: chỉ đặt <b>sát trước mặt Shiro ngay khi vòng cảnh báo lăn bóng hiện lên</b> — đặt sớm là Striker tự chạy tới núp sau vật cản rồi chết chung, hoặc hút nhầm Bom Vàng. Shizuko cần tối thiểu <b>2★, Lv.40, EX1</b> (Extreme) mới bật nổi 1 quả bóng.','video/boss/ShiroKuro/p1-cover-groggy-gauge.webp',
   'Chỉ vật cản nhóm Cover mới bật bóng (xe tăng Iroha thì không). Torment bật kép cần vật cản <b>≥ 96.000 HP</b>; Insane 300% ATK lên vật cản nên <b>không bật kép được</b>. Shizuko bật được bóng từ <b>2★, Lv.40, EX1</b> (Extreme).','Đặt vật cản lùi sau điểm bóng rơi; Shizuko/Shimiko đặt sát mặt Shiro đúng lúc vòng cảnh báo hiện.'],
      ['warn','Bom băng & phạt làm chậm','Từ <b>Insane</b>, Shiro thả thêm <b>bom băng</b>: <b>1.000–1.800% ATK</b>, <b>giảm 80% tốc độ di chuyển và 40% ATK trong 40 giây</b>. Mục tiêu đang bị giảm tốc mà trúng <b>bóng lăn hoặc đoàn xe</b> sẽ nhận thêm <b>600.000 sát thương chuẩn</b> (Torment: <b>1.000.000</b>) — gần như chết ngay. Tọa độ bom băng ngẫu nhiên ở Insane, <b>cố định ở Torment</b>.','<b>Giải debuff làm chậm ngay lập tức</b> cho người bị dính, hoặc dùng EX dịch chuyển né khỏi đường bóng/xe cho tới khi hết 40 giây. Đừng để DPS chủ lực đứng yên trong làn bóng khi đang bị làm chậm.','',
   'Bom băng (Insane+): <b>−80% tốc chạy, −40% ATK, 40 giây</b>. Đang bị làm chậm mà trúng bóng/xe: thêm <b>600.000 / 1.000.000</b> sát thương chuẩn.','<b>Giải làm chậm ngay</b>; chưa giải được thì né khỏi làn bóng và đoàn xe.'],
      ['warn','Bom vàng dính (Torment)','Chỉ có ở <b>Torment</b>: bom vàng gây <b>700% ATK</b>, <b>choáng 4 giây</b>, bán kính cực hẹp, không đẩy lùi. Bom <b>tự động gắn vào đơn vị hoặc vật thể đứng gần Shiro nhất</b> và <b>không né được bằng kỹ năng tự dịch chuyển</b> (kể cả EX của Izuna).','Dụ bom bằng vật đặt gần Shiro hơn toàn bộ Striker: <b>ụ súng của Utaha</b>, <b>Peroro của Hifumi</b>, hoặc vật cản Shimiko/Shizuko đặt làm mồi — choáng trúng vật triệu hồi thì đội không mất người.','',
   'Torment: bom vàng <b>700% ATK + choáng 4 giây</b>, tự dính vào đơn vị <b>gần Shiro nhất</b>, không né bằng dịch chuyển được.','Đặt ụ súng Utaha hoặc Peroro của Hifumi gần Shiro hơn Striker để <b>hút bom</b>.'],
      ['tip','Dòng thời gian Phase 1','Shiro bắt đầu ở <b>làn giữa</b>, mỗi phút đổi sang làn kế tiếp (giữa → trái → phải); <b>choáng Shiro lúc nào là đổi làn ngay lúc đó</b>, các mốc giờ dưới đây sẽ lệch. Mốc giờ theo đồng hồ đếm ngược 4:00 — làn giữa: <b>3:40</b> rải 2 bom đầu (nhẹ, ít nguy hiểm), <b>3:23</b> rải tiếp 2 bom, <b>3:06 lăn bóng lần 1</b> (thả vật cản trong khoảng 3:10 → 3:06). Làn trái: <b>2:35</b> rải 3 bom ×1,5 (dễ phủ kín cả đội nếu đứng tụm), <b>2:15</b> rải tiếp 3 bom, <b>1:59 lăn bóng lần 2</b> (thả vật cản sau 2:05). Làn phải: <b>1:30</b> rải 4 bom ×2, <b>1:12</b> rải tiếp 4 bom, <b>0:55 lăn bóng lần 3</b> (thả vật cản sau 1:00). Phút cuối (1:00 → 0:00): đội đúng cấp thường đã choáng Shiro trong phút trước nên chu kỳ bom quay về đầu — dồn hết DPS; chưa choáng thì ưu tiên sống sót, bào máu cho đội sau.','Chuẩn bị sẵn ít nhất 1 chiêu dời đội ngay từ đầu trận. Chưa mang vật cản thì từ mốc 3:23 phải bắt đầu dời học sinh khỏi làn giữa; mang vật cản thì canh đúng khoảng thả (sau 3:10 / 2:05 / 1:00) để bóng dội ngược thay vì đè chết đội.','video/boss/ShiroKuro/p1-timeline-first-bombs.webp',
   'Shiro đổi làn mỗi phút (giữa → trái → phải); choáng là đổi làn ngay. Bom <b>3:40, 3:23</b> → bóng <b>3:06</b>; bom <b>2:35, 2:15</b> → bóng <b>1:59</b>; bom <b>1:30, 1:12</b> → bóng <b>0:55</b>.','Thả vật cản ngay trước mỗi lần lăn bóng (sau 3:10 / 2:05 / 1:00); không có vật cản thì dời đội khỏi làn từ mốc 3:23.'],
      ['must','It’s a Rush! · 突進だぁ！！！ (Kuro)','Kuro gọi các <b>đoàn xe/trò chơi công viên</b> lao theo đường thẳng: <b>400–700% ATK</b> (Insane/Torment <b>500–850%</b>), tăng theo thanh ATG — <b>gấp đôi khi ATG đầy</b>. Mở trận Kuro luôn đi đúng <b>6 mẫu xe cố định theo thứ tự</b> (xem ảnh 3 — 6 ô đọc trái → phải, trên → dưới): <b>①</b> 2 bánh kem trước mặt Kuro, lao chéo xuống góc dưới-trái; <b>②</b> 2 bánh kem lệch hẳn sang phải, lao chéo xuống dưới-trái, đường lao thấp hơn mẫu ①; <b>③</b> 2 bánh kem ở phía nam, hai đường lao cắt nhau thành chữ X giữa sân; <b>④</b> 1 ngựa gỗ + 1 bánh kem phía nam, nhiều đường lao song song quét chéo từ góc trên-trái xuống; <b>⑤</b> 1 ngựa gỗ phía tây + 1 bánh kem góc dưới-trái, đường lao đan thành lưới quanh tâm sân; <b>⑥</b> 2 ngựa gỗ phía nam + 1 bánh kem phía tây, hai đường lao dọc từ phía bắc xuống cắt một dải ngang qua tâm. ATG đầy thì lặp vô hạn <b>3 mẫu</b> tới khi choáng đầy và ATG reset. Nhiều xe trúng cùng người thì sát thương + đẩy lùi <b>cộng dồn</b>. Quỹ đạo xe <b>hoàn toàn cố định, không ngẫu nhiên</b>. Hai tương tác ngược rất mạnh: (1) ép <b>Groggy đầy đúng lúc xe vừa được gọi mà chưa lao</b> thì <b>toàn bộ xe biến mất</b> — ngược hẳn bom của Shiro; (2) Kuro <b>tự va phải xe của mình</b> sẽ nạp mạnh Groggy, chịu <b>+50% sát thương nhận vào 40 giây</b> (Insane+), và nếu đang bị giảm tốc còn tự ăn thêm <b>600.000 / 1.000.000</b> sát thương chuẩn (xem thẻ Mẹo Airi).','Học thuộc quỹ đạo cố định và xếp đội vào <b>vùng an toàn</b> (thẻ Vùng an toàn & xếp vị trí). Canh nhịp Groggy để <b>xóa đoàn xe nguy hiểm nhất</b> thay vì choáng bừa. Chặn xe bằng vật triệu hồi: <b>Peroro của Hifumi, xe đẩy của Shizuko, ụ súng của Utaha</b> — đỡ được đòn nhưng tốn ô DPS.',['video/boss/ShiroKuro/p2-charge-prop.webp','video/boss/ShiroKuro/p2-charge-atg-patterns.webp','video/boss/ShiroKuro/p2-charge-opening-patterns.webp'],
   'Xe lao theo <b>quỹ đạo cố định</b>, 500–850% ATK ở Insane+, <b>gấp đôi khi ATG đầy</b>. Mở trận 6 mẫu cố định; ATG đầy thì lặp 3 mẫu tới khi choáng. Ép choáng đúng lúc xe vừa gọi → <b>xe biến mất</b>. Kuro tự đâm xe: +Groggy, +50% sát thương nhận vào.','Đứng vào vùng an toàn; giữ nhịp Groggy để xóa đợt xe khó nhất. Vật triệu hồi (Peroro Hifumi, xe Shizuko, ụ Utaha) chặn được xe.'],
      ['warn','Lethargy & đàn quạ (Kuro)','<b>Lethargy:</b> gây 100% ATK và <b>giảm 80% tốc chạy trong 40 giây</b> lên 1 mục tiêu; <b>Torment đánh 2 mục tiêu cùng lúc</b>, thứ tự dính đòn phụ thuộc khoảng cách đứng gần boss (dịch chuyển đội hình liên tục có thể làm đảo thứ tự). Nhưng sát thương giết người chính ở Phase 2 lại là <b>đòn thường đàn quạ</b> từ trượng Kuro nhắm mục tiêu ngẫu nhiên: ATK của Kuro nhảy từ 3.500 (Extreme) lên <b>13.000 (Insane)</b> và <b>18.000 (Torment)</b>, quạ <b>xuyên cả vùng an toàn</b> — Kuroko có thể gục chỉ sau khoảng 5 phát đánh thường.','Trụ bằng <b>khiên</b> (khiên của Yuuka (Track) rất dày, chống quạ tốt) và né chiêu diện rộng, đừng trông cậy vào hồi máu (bị giảm 80% — xem thẻ Horror of Slumpia). Chủ lực mỏng như Kuroko cần <b>Ako hồi máu đúng nhịp</b> và né sạch sát thương xe (0 hit) mới sống nổi qua đàn quạ.','',
   '<b>Lethargy:</b> −80% tốc chạy 40 giây, Torment đánh <b>2 mục tiêu</b>. Đàn quạ đánh thường ATK <b>13.000 / 18.000</b>, xuyên vùng an toàn.','Trụ bằng <b>khiên và né</b>; chủ lực mỏng cần Ako hồi đúng nhịp.'],
      ['tip','Mẹo Airi · Kuro tự hủy','Hiệu ứng phạt làm chậm áp dụng cho <b>chính Kuro</b>: khi Kuro đang dính làm chậm mà tự va phải đoàn xe, boss tự nhận thêm <b>600.000 (Insane) / 1.000.000 (Torment)</b> sát thương chuẩn mỗi lần, cộng thêm Groggy và debuff +50% sát thương nhận vào. <b>Airi bản gốc ngay cả ở Lv1</b> cũng làm chậm được — một đội dọn cuối trận gồm Airi + 1 tank hoặc phần dư đội hình tự gây <b>4–6 triệu sát thương</b>, có trường hợp gánh tới ~10 triệu HP còn lại.','Giữ Airi cho <b>đội dứt điểm cuối</b> khi Kuro còn dưới ~4–6 triệu máu. Canh EX của Airi <b>ngay trước khi xe lao trúng Kuro</b>; đừng tiêu Airi ở các đội trước.','',
   'Kuro bị làm chậm mà tự đâm xe: tự ăn <b>600.000 / 1.000.000</b> sát thương chuẩn mỗi lần. <b>Airi Lv1</b> cũng kích được, dọn 4–6 triệu máu cuối.','Để dành Airi cho đội cuối; canh EX ngay trước lúc xe đâm trúng Kuro.'],
      ['warn','Horror of Slumpia & thông số nền','<b>Horror of Slumpia</b> (nội tại, Insane+): giảm <b>80% lượng hồi máu (REC)</b> của toàn đội, <b>không giải được</b> — healer thuần gần như mất tác dụng. <b>Thông số nền:</b> DEF chỉ <b>700</b>, Accuracy 1.300, Evasion 100, Crit RES 100; nhưng Insane+ có <b>Crit DMG RES 8.000</b> nên rào cản sát thương nằm ở chí mạng, không phải giáp. HP tách pha: Insane <b>10.000.000 + 10.000.000</b>, Torment <b>35.000.000 + 45.000.000</b>. <b>Lunatic chưa ra mắt</b> — chưa có bảng số liệu chính thức tính đến 12/2026.','Ưu tiên <b>buff Crit/Crit DMG và Guaranteed Crit</b> (Mika là ví dụ điển hình) hơn giảm DEF; trụ bằng khiên + né thay vì hồi máu. Theo giáp × địa hình: giáp xanh — <b>Armed Aris + Kei</b> (Đô thị, 1 đội Torment), Wakamo + Kuroko (Trong nhà); giáp đỏ — S.Iroha / Dress Hina; giáp vàng — U.Neru / Mika; giáp tím — S.Mika / Nozomi + Hikari. Khung giáp xanh đội 1: <b>Kisaki + Rio</b>; buff Crit ưu tiên S.Nagisa, Dress Aru, S.Ibuki trước Ako.','',
   'Nội tại Insane+: <b>hồi máu −80%, không giải được</b>. DEF chỉ 700 nhưng <b>Crit DMG RES 8.000</b> — ưu tiên Crit hơn giảm DEF. <b>Lunatic chưa ra mắt</b>.','Special: Armed Aris + Kei / Wakamo + Kuroko; khung hỗ trợ <b>Kisaki + Rio</b>. Trụ bằng khiên, đừng dựa vào healer.'],
      ['tip','Vùng an toàn & xếp vị trí','<b>Slot 1 và Slot 4</b> là vùng an toàn tự nhiên: xếp học sinh tầm bắn <b>650/750</b> vào hai slot này sẽ tránh được bom ở Phase 1 và đứng vào điểm mù của đoàn xe ở Phase 2 — đơn vị tầm 650+ ở Slot 4 gần như <b>không cần di chuyển suốt Phase 2</b> (Aris bản gốc luôn xếp Slot 4). Điểm mù kinh điển thứ hai nằm <b>ngay sau Slot 2</b> (tâm hình ngôi sao trên sàn): miễn nhiễm toàn bộ đoàn xe của Kuro. Phase 2 còn một điểm an toàn nữa ở <b>góc trên-phải bản đồ</b>: kéo cả đội lên đó (bằng EX dời đội như nồi cà ri của Fuuka) là né được gần như mọi tổ hợp xe; Asuna và Izuna tự lên đó được một mình. Aris ở Slot 4 phải dùng EX ít nhất 1 lần để lùi hẳn vào góc mới hoàn toàn an toàn. AI của game có cơ chế <b>dây thun</b>: học sinh bị kéo đi sẽ tự chạy về đúng tầm bắn mặc định và tự tản ra nếu đứng quá khít.','Canh kích hoạt Yuuka (Track), S.Shizuko hoặc Mimori sao cho học sinh <b>vừa gom vào ô an toàn — hoặc còn đang trên đường chạy</b> — đúng khoảnh khắc bom nổ/xe qua (kỹ thuật đón điểm nổ). <b>Michiru</b> chỉ cần EX 1 lần là thoát vùng sát thương tới hết trận; <b>Izuna</b> cần tọa độ chính xác từng pixel. <b>Asuna</b> cũng tự dịch chuyển rẻ, vừa né bom vừa giữ DPS — EX của Asuna và Izuna còn “đẩy” được DPS bất động ra khỏi vùng bom. S.Nonomi hay bước lên khi nạp đạn quanh mốc 2:40–2:50 — canh EX của chính cô để ngắt bước đi vào vùng bom. Lưu ý: giáo án Shizuko/Shimiko <b>không tương thích</b> với S.Mimori (buff tốc đánh làm lệch nhịp di chuyển). <b>Đội mồi Groggy:</b> đội phụ bật bóng nạp Groggy 75–90% ở Phase 1 rồi rút lui (đừng choáng sớm) để đội chính vào choáng ngay. Thanh Groggy <b>giữ nguyên khi đổi đội</b>; có thể nhét thêm 1 DPS không phải đạn xanh (vd Iori) để bào máu mà không nạp đầy thanh choáng quá sớm. GA: qua một màu ở độ khó cao nhất, rồi vào lại độ khó thấp của màu đó và <b>rút lui để bảo lưu điểm</b>.',['video/boss/ShiroKuro/p2-safe-spot-top-right.webp','video/boss/ShiroKuro/p2-arisu-corner.webp'],
   'Tầm <b>650/750 → Slot 1 và Slot 4</b>; điểm mù sau Slot 2 miễn nhiễm đoàn xe. Phase 2: <b>góc trên-phải</b> né gần hết xe; Aris ở Slot 4 dùng EX 1 lần để lùi hẳn vào góc. Đội phụ <b>bơm Groggy 75–90%</b> rồi rút cho đội chính.','Canh EX kéo đội để học sinh <b>đang chạy qua ô an toàn đúng lúc</b> bom nổ/xe qua; Asuna/Izuna tự dịch chuyển rẻ, còn đẩy được DPS bất động khỏi vùng bom. Shizuko/Shimiko kỵ đi cùng S.Mimori.']],
  k:['Aris (Armed)','Kei','Yuuka (Track)'],
  s:'GA 3 giáp: đỏ + xanh tới Torment, tím chỉ Insane. Bấm Đội theo giáp; dọn cuối: Airi.'},
 {n:'Perorodzilla',a:['special'],atk:'M',t:'Ngoài trời · Trong nhà',d:4,time:'4:00',
  st:'DEF 4.000 · Crit RES 100 · Crit DMG RES 5.000 — cố định từ Normal tới Extreme',
  stb:[['Normal','380.000','400'],['Hard','1.100.000','650'],['Very Hard','1.600.000','900'],['Hardcore','2.500.000','1.400'],['Extreme','8.000.000','6.000']],
  ph:'Không chia phase: vòng lặp cố định Gọi Peroro → Laser → Aqua Ball → Hút Peroro (2 đợt) → Tia nhiệt. Đổi đội: vòng lặp và ATG reset, Groggy đã tích giữ nguyên.',
  sk:[['must','Incandescent Eye Laser · 白熱眼光','Laser bắn vào <b>người gần nhất</b> ngay sau khi Peroro mới xuất hiện (tối đa ~3 lần/trận): <b>DoT 90% ATK trong 10 giây + giảm 9.999 DEF trong 60 giây</b>. <b>Insane+:</b> hết 10 giây mà debuff chưa được giải, boss quét thêm <b>hình nón 250% ATK</b> phía sau mục tiêu. <b>Torment:</b> mục tiêu đầu chịu <b>100% ATK DoT</b>, tia lan sang <b>2 người gần nhất</b> (20% / 10% ATK DoT, không dính trừ DEF) và đòn quét kèm <b>−50% ATK trong 40 giây</b>. <b>Lunatic:</b> laser đánh <b>toàn bộ học sinh và vật triệu hồi</b> (40% ATK DoT; mục tiêu chính vẫn 100% + trừ 9.999 DEF). <b>Cơ chế ẩn:</b> mục tiêu chính gục hoặc biến mất trước khi hết 10 giây thì debuff mất theo, boss <b>không quét</b> nữa.','<b>Giải debuff là bắt buộc</b>, 3 lớp: Tank tự giải bằng EX — <b>Kanoe, Natsu, Reisa</b>; Tank thường (Yuuka, Hoshino, Mine, Eimi, Marina) phải đi cùng người giải hộ — <b>Mari</b> (giải 1 debuff + khiên), <b>Chinatsu</b> (EX từ Lv3), <b>Rumi</b> (EX Lv5). Hoặc dùng <b>vật triệu hồi làm mồi</b>: Peroro của <b>Hifumi</b>, vật triệu hồi của Akari, Kikyou hứng laser rồi biến mất là triệt tiêu cả trừ DEF lẫn đòn quét. Torment: đẩy hỗ trợ giáp xanh (Kayoko (New Year)) ra <b>xa nhất hàng sau</b> để né lan sét — Lunatic thì không né được. Laser luôn bắn theo <b>mốc cố định</b> sau khi Peroro xuất hiện — đặt mồi triệu hồi <b>trước</b> mốc đó là hứng trọn đòn.','video/boss/Perorodzilla/skill1-eye-laser.webp',
   'Laser vào người gần nhất: <b>DoT + giảm 9.999 DEF 60 giây</b>. Insane+ chưa giải kịp → <b>quét nón 250%</b>. Torment lan 3 người, Lunatic đánh toàn sân.','<b>Bắt buộc giải debuff:</b> Kanoe, Natsu, Reisa (tự giải) hoặc Mari, Chinatsu, Rumi giải hộ; Peroro của Hifumi làm mồi cũng triệt được đòn quét. Laser bắn theo mốc cố định, đặt mồi trước là kịp.'],
      ['must','Summon & Absorb Perorominions · ペロロミニオン','Mỗi vòng lặp có <b>2 đợt gọi Peroro</b>: Extreme trở xuống <b>7 con</b> (4 + 3), Insane <b>10 con</b>, Torment/Lunatic <b>12 con</b>. Big Peroro có <b>DEF bằng boss</b> (4.000; Insane+ 6.000–7.000) và kháng Crit DMG 50–80%. Sau Aqua Ball mỗi đợt, boss <b>hút toàn bộ Peroro</b> trên sân: <b>+50% ATG</b> mỗi đợt, và mỗi con <b>đã gục</b> cộng <b>1/7 (Extreme trở xuống) · 1/10 (Insane) · 1/12 (Torment+)</b> thanh Groggy. Vòng lặp cố định theo đồng hồ: Gọi Peroro → Laser → Aqua Ball → Hút (Đợt 1) → Gọi Peroro → Laser → Aqua Ball → Hút (Đợt 2) → Tia nhiệt → lặp lại.','<b>Bơm Groggy rồi rút lui:</b> đội phụ đánh hết Đợt 1 và đầu Đợt 2 để đẩy Groggy lên 50%–gần đầy cho đội chủ lực vào ăn 2 lần choáng. <b>Sống còn:</b> phải chờ boss <b>hút xong</b> mới được Forfeit — rút trước khi hút là <b>mất Groggy của đợt đó</b>. Đổi đội thì vòng lặp reset về Đợt 1, ATG về 0%, <b>Groggy đã tích giữ nguyên</b>.',['video/boss/Perorodzilla/strat1-pos1-arisu-wave1.webp','video/boss/Perorodzilla/strat1-next-set-angle.webp'],
   '2 đợt gọi Peroro mỗi vòng: <b>7 / 10 / 12 con</b> theo độ khó. Hút Peroro: <b>+50% ATG</b>/đợt; mỗi con đã gục nạp <b>1/7 · 1/10 · 1/12</b> thanh choáng.','Đội phụ <b>bơm Groggy trước</b> cho đội chính. Chỉ Forfeit <b>sau khi boss hút xong</b>, rút sớm là mất Groggy.'],
      ['must','Truyền sát thương & Minion bất tử','Toàn bộ Big Peroro và Small Peroro đều <b>bất tử, miễn nhiễm khống chế</b> và <b>truyền 100% sát thương nhận vào sang boss</b> — đánh Peroro là đánh boss. Dưới 50% HP, Big Peroro <b>gục</b> nhưng không biến mất: về 0% HP vẫn truyền tiếp sát thương nếu trúng EX diện rộng hoặc đòn đa nhịp. <b>Concentrated Attack ẩn:</b> con nào gục, đòn thường của học sinh <b>tự chuyển sang con chưa gục</b>; muốn dồn vào con đã gục phải chủ động gắn Concentrated Attack lên nó. Quét sạch sân thì tuyến đầu <b>tự lao lên áp sát boss</b>, dễ lệch tầm DPS tầm xa và chiêu hình nón. Boss nhổ bóng gọi Peroro và Peroro di chuyển ngang đều <b>đẩy lùi</b> học sinh đứng gần (không gây sát thương). <b>Thông số boss:</b> DEF 4.000 (Extreme trở xuống) → 6.000–7.000 (Insane+), kháng Crit DMG 50% → 80%; HP Torment <b>44.000.000</b>, Lunatic <b>176.000.000</b>.','Mang <b>AoE kèm giảm DEF hoặc xuyên DEF</b> để tận dụng truyền sát thương: Kasumi, Kikyou giảm DEF diện rộng; Hoshino (Armed) xuyên 85% DEF. Đừng phí khống chế lên Peroro. Canh vị trí DPS hình nón (Hanako (Swimsuit), Karin (Bunny)) vì đội hình bị đẩy lùi và tự lao lên làm lệch góc bắn. <b>Khóa vị trí:</b> chủ động hạ Peroro ở đúng vị trí mong muốn — con đã gục nằm yên tại chỗ, các đợt sau canh góc bắn ổn định hơn hẳn.',['video/boss/Perorodzilla/skill2-reflect-damage.webp','video/boss/Perorodzilla/strat1-bkarin-narrow-cone.webp','video/boss/Perorodzilla/strat1-max-hits.webp','video/boss/Perorodzilla/strat1-bad-angle.webp'],
   'Peroro <b>bất tử, truyền 100% sát thương sang boss</b> — kể cả khi đã gục. Đòn thường tự tránh con đã gục; boss DEF <b>6.000–7.000</b>, kháng Crit DMG <b>80%</b> ở Insane+.','Đánh Peroro = đánh boss: dùng <b>AoE + giảm/xuyên DEF</b> (Kasumi, Kikyou, Hoshino (Armed)). Hạ Peroro ở vị trí đẹp để khóa góc cho DPS nón hẹp.'],
      ['warn','Shiny Perorominion · Peroro phát sáng','Từ <b>Insane</b> trở lên, mỗi đợt gọi Peroro có <b>Shiny Big Peroro</b> phát sáng, liên tục <b>di chuyển ngang</b> qua lại giữa các hàng. Khi bị đánh gục (dưới 50% HP), nó <b>phát nổ hình tròn</b> gây <b>sát thương chuẩn bỏ qua giáp</b> lên các Peroro xung quanh: <b>200.000</b> (Insane) · <b>250.000</b> (Torment) · <b>350.000</b> (Lunatic). Mỗi con trúng nổ lại <b>truyền 100% lượng nổ đó lên boss</b> — nổ trúng càng nhiều con, boss mất máu càng nhiều.','<b>Săn Shiny (Shiny Hunting):</b> dồn sát thương hạ Shiny <b>đúng lúc nó lướt vào tâm cụm Peroro</b> để vụ nổ lan tối đa — bào khoảng <b>10 triệu HP</b> mỗi lần, kể cả bằng đội phụ lệch hệ hoặc DPS đơn mục tiêu. Canh khung hình rất quan trọng: với Hoshino (Armed) ở Đợt 2, mốc chuẩn là <b>39,6 giây</b>; nếu đòn đơn mục tiêu trước đó chí mạng quá nhiều làm Shiny gục sớm thì phải đánh lại.','',
   'Shiny (Insane+) đi ngang liên tục; bị hạ là <b>nổ sát thương chuẩn 200.000–350.000</b> lên Peroro xung quanh, và phần nổ đó <b>truyền hết lên boss</b>.','<b>Hạ Shiny ngay khi nó vào giữa cụm Peroro</b> để nổ lan nhiều con nhất.'],
      ['warn','Aqua Ball · 泡沫','Boss bắn <b>thủy cầu 400% ATK</b> vào người gần nhất. Ghi là đơn mục tiêu nhưng thực tế có <b>bán kính nổ AoE nhỏ tại điểm rơi</b> — học sinh đứng tụm quanh Tank cũng dính. <b>Lunatic:</b> Aqua Ball kèm thêm <b>giảm 9.999 DEF trong 60 giây</b> như laser. Phân biệt với đòn thường (phun búp bê Peroro ngẫu nhiên vào người gần nhất): Aqua Ball có động tác <b>rướn người ngửa ra sau lâu hơn</b> và viên đạn <b>lớn hơn rõ rệt</b>.','Đừng để cả đội đứng tụm sát Tank. Ở Lunatic, người trúng Aqua Ball cũng cần được <b>giải debuff trừ DEF</b> như trúng laser.','',
   '<b>400% ATK</b> vào người gần nhất, có <b>AoE nhỏ tại điểm rơi</b>. Lunatic: kèm <b>giảm 9.999 DEF 60 giây</b>.','Tách đội hình khỏi Tank; Lunatic thì giải trừ DEF cho người trúng như trúng laser.'],
      ['must','Groggy & Small Peroro · Trạng thái choáng','Groggy đầy 100%: boss <b>choáng 20 giây</b> và gọi <b>5 Small Peroro</b> đứng cụm dày trước mặt, <b>DEF chỉ 2.000</b> và vẫn truyền 100% sát thương lên boss — đây là <b>cửa sổ dồn sát thương lớn nhất trận</b>. <b>Lunatic:</b> khi vào choáng, boss <b>đẩy lùi toàn bộ học sinh về vị trí đội hình chuẩn</b>, giúp các chiêu hình nón quét trọn cả 5 Small Peroro. <b>Khung chuyển giao:</b> ngay khoảnh khắc Groggy đầy, Big Peroro đã gục và 5 Small Peroro vừa xuất hiện <b>cùng tồn tại trong tích tắc</b> — AoE tung đúng khoảnh khắc này trúng cả hai lớp (Arisu tối đa <b>7 hit</b>).','Trong 20 giây choáng, <b>tung ít nhất 2 EX diện rộng</b> vào cụm Small Peroro. Chuẩn bị sẵn Cost và buff giảm DEF trước khi Groggy đầy; kết hợp đội phụ bơm Groggy (thẻ Triệu hồi & Hút Peroro) để đội chủ lực ăn <b>2 lần choáng trong 1 lượt</b>.',['video/boss/Perorodzilla/skill3-stunned-mini-peros.webp','video/boss/Perorodzilla/strat2-frame-perfect-hitbox.webp'],
   'Choáng đầy: boss <b>choáng 20 giây</b> + gọi <b>5 Small Peroro DEF 2.000</b> truyền 100% sát thương — cửa sổ dồn damage chính. Đúng khoảnh khắc choáng, AoE còn trúng thêm cả Big Peroro đã gục.','Giữ Cost để <b>tung ít nhất 2 EX AoE</b> trong lúc choáng.'],
      ['warn','Hyper Spiral Glare Beam · ハイパースパイラル熱視線','ATG đạt 100% (sau pha hút Peroro Đợt 2), boss bắn <b>tia nhiệt 300% ATK lên toàn đội</b> kèm đoạn cắt cảnh, học sinh bị choáng trong lúc đòn diễn ra. Tia có <b>giới hạn tầm</b>: học sinh được kéo xuống <b>cực nam bản đồ</b> sẽ nằm ngoài tầm bắn. Đòn chia <b>2 hit</b>. Từ Extreme trở xuống đòn này <b>không one-shot</b>, nhưng phải giữ đội đầy máu khi thanh ATG gần đầy. Học sinh <b>giáp xanh máu giấy</b> (Kayoko (New Year) là ví dụ điển hình) thường <b>không sống nổi ở Torment+</b>. Sau đòn này vòng lặp quay lại từ đầu.','<b>Kéo học sinh nguy hiểm xuống cực nam bản đồ</b> để ra khỏi tầm tia — không kịp kéo tay từng người thì dùng chiêu dời đội: <b>Yuuka (Track)</b> cắm cờ kéo 3 đồng minh về điểm chỉ định kèm khiên, <b>Mine (Pop Idol)</b> dựng Stage Set kéo 3 đồng minh theo. Canh <b>heal chen giữa 2 hit</b> để cứu người sắp gục. Không né kịp thì <b>cấp khiên cho cả đội trước khi ATG đầy</b> và giữ healer diện rộng để hồi sau đòn.',['video/boss/Perorodzilla/skill4-cutscene.webp','video/boss/Perorodzilla/skill4-range-limit.webp'],
   'ATG 100%: <b>300% ATK toàn đội</b>, chia 2 hit. Kéo học sinh xuống <b>cực nam bản đồ</b> là ra khỏi tầm tia.','<b>Né xuống cực nam</b> (kéo tay, hoặc <b>Yuuka (Track)</b> / <b>Mine (Pop Idol)</b> dời cả đội), heal chen giữa 2 hit; không kịp thì khiên cả đội trước đòn.'],
      ['warn','Burning Perorodzilla · Nội tại bùng cháy','Nội tại chỉ có ở <b>Torment và Lunatic</b>: tăng vĩnh viễn <b>hiệu quả sát thương đạn xanh</b> cho cả boss và Peroro — <b>+50%</b> ở Torment, <b>+200%</b> ở Lunatic. Vì mọi chiêu của boss từ Insane đều là đạn xanh, học sinh mặc <b>giáp xanh nhận sát thương gấp 2–3 lần</b> ở Lunatic — hỗ trợ giáp xanh như <b>Kayoko (New Year)</b> là nhóm dễ gục nhất.','Hạn chế mang hỗ trợ <b>giáp xanh</b> vào đội đánh dài hơi ở Lunatic. Bù lại, TA mặc định boss giáp xanh nên <b>DPS đạn xanh</b> vẫn là sát thương chính đánh boss; GA thì boss xoay giáp đỏ / vàng / xanh / tím theo mùa, chọn DPS theo giáp của mùa.','',
   'Torment+: boss và Peroro <b>+50% (Torment) / +200% (Lunatic) hiệu quả đạn xanh</b> — giáp xanh ăn đòn gấp 2–3 lần ở Lunatic.','Né hỗ trợ giáp xanh ở Lunatic; DPS đánh boss vẫn ưu tiên theo giáp mùa GA / Special ở TA.'],
      ['tip','Địa hình & hướng đội hình','Hai địa hình chơi khác nhau: <b>Ngoài trời</b> — Hoshino (Armed) dạng Attack là DPS chủ lực (xuyên 85% DEF, tầm chiêu khớp bố cục Peroro). <b>Trong nhà</b> — Hoshino (Armed) chỉ có thích ứng địa hình <b>D</b>; chủ lực là Makoto (Swimsuit) hoặc trục Iroha + Ibuki. Khung đội chuẩn mọi độ khó: <b>1 Tank giải debuff + 1 giảm DEF diện rộng/xuyên DEF + 1–2 AoE DPS</b>; hỗ trợ hồi Cost kiểu Rio + Seia giúp các EX giá cao (Hoshino (Armed), Hasumi (Swimsuit)) xoay vòng.','Theo độ khó: <b>Extreme trở xuống</b> 1 đội cơ bản là đủ, chưa cần Cleanser. <b>Insane</b> bắt buộc Tank tự giải debuff hoặc cặp Cleanser. <b>Torment</b> hoặc 1 đội tối ưu điểm (Kanoe + DPS chủ lực + Rio, Seia, Kisaki, Kayoko (New Year) đứng cuối hàng), hoặc chia 2–3 đội bơm Groggy. <b>Lunatic</b> cần ít nhất <b>4 đội đầu tư</b> luân phiên Tank (Kanoe, Natsu, Reisa, Yuuka (Track)/Marina + Cleanser); đừng nâng quá tay HP của Marina kẻo nội tại bất tử không kịp kích hoạt.','',
   'Ngoài trời: <b>Hoshino (Armed)</b>. Trong nhà: <b>Makoto (Swimsuit)</b> hoặc Iroha (Swimsuit) + Ibuki (Swimsuit). Khung chuẩn: Tank giải debuff + giảm DEF + AoE DPS.','Insane+ bắt buộc có cách giải debuff; Lunatic chuẩn bị <b>ít nhất 4 đội</b> luân phiên.']],
  k:['Makoto (Swimsuit)','Hoshino (Armed)','Kanoe','Natsu']},
 {n:'Goz',a:['special'],atk:'E',t:'Ngoài trời · Trong nhà',d:3,time:'4:00',
  ph:'Phase 1 đoàn tàu + lính Slumpia; phase 2 Goz tách phân thân. Grand Assault Goz mở ở JP từ 18/11/2026.',
  sk:[['must','Scream Rider · スクリームライダー','Đoàn tàu định kỳ lao qua: <b>1.200% ATK</b> lên người trên đường đi và thả lính; Insane+ đứng gần cũng dính 600%. Từ JP mùa 87 có đèn đỏ báo trước chuyến tàu đầu.','<b>Né bằng EX dời cả đội</b>: Yuuka (Track) (vừa dời vừa cấp khiên), Eimi (Swimsuit).'],
      ['must','Prank or Protect','Học sinh có khiên chỉ nhận <b>25% damage (Insane+: 50%)</b> từ Goz. Cả đội <b>giảm hồi máu 50% (Insane+: 90%)</b>, không giải được.','<b>Khiên là cách trụ chính</b>; healer gần như vô dụng.'],
      ['must','Now You See Us & Three Light Monte · スリーライトモンテ','Goz biến mất, xóa debuff trên người, tạo <b>2 phân thân</b> (Insane+: 50% ATK). Mỗi con chiếu đèn trước mặt; vùng đèn của phân thân <b>nổ 1.500% ATK</b>.','Đứng trong vùng đèn của Goz thật. Giữ EX để soi: <b>phân thân có lá bài màu đỏ</b>. Focus Fire (Noa, Cherino) để đánh đúng con thật.'],
      ['warn','Magical Coin Hats · マジカルコインハット','Xáo 3 mũ; ai đứng thẳng hàng mũ không có xu dính <b>800%, bị đẩy lùi và choáng 5 giây</b> (Torment: thêm −50% tốc đánh 30 giây).','Dời đội vào hàng mũ có xu. Từ JP mùa 79, mũ gần Goz thật luôn có xu (Torment trở xuống).'],
      ['tip','Surprise Present · サプライズプレゼント','Bom 900% ATK vào 1 mục tiêu ngẫu nhiên, kể cả Tactical Support.','Khiên cho người yếu máu.'],
      ['tip','Crit RES cao','DPS sống nhờ chí mạng bị thiệt.','Dùng DPS không phụ thuộc chí mạng hoặc mang giảm Crit RES.']],
  k:['Yuuka (Track)','Aris (Armed)','Kei'],
  team:['Đội mẫu, Torment',['Aris (Armed)','Kei','Yuuka (Track)','Kayoko (New Year)'],['Kisaki','Nagisa (Swimsuit)']],op:['Kayoko (New Year)','Kisaki','Nagisa (Swimsuit)','Aris (Armed)','Yuuka (Track)']},
 {n:'Kurokage',a:['elastic'],atk:'M',t:'Đô thị',d:4,time:'4:00',
  ph:'Chuyển phase ở 75% và 10% HP. Từ Insane, mỗi lần có người rút lui boss mạnh lên nhiều (dữ liệu JP).',
  sk:[['must','Uy áp · 猫鬼の威圧','Dính khi đứng trên <b>dấu con mắt dưới sàn</b> hoặc trong lãnh địa boss: máu bị bào dần và <b>không hồi lên tối đa được</b>. Bào từ 50% trở lên → <b>hỗn loạn, bắn đồng đội</b> tới khi uy áp về 0.','<b>Hồi vượt máu (overheal)</b>: phần hồi dư trừ vào uy áp; độ khó càng cao phần trừ càng ít (tới 1/4). Ưu tiên healer hồi liên tục cả đội: Sena (Casual), Atsuko, Koharu, Mari (Pop Idol).'],
      ['warn','The Urban Legend’s Final Act','Mọi đòn của Kurokage <b>xuyên khiên</b>.','Khiên vô dụng; trụ bằng hồi máu.'],
      ['must','Piece of Myouki · 猫鬼の片鱗','Các mảnh quanh boss <b>chỉ hiện khi đang nhắm EX</b>; nhận damage thì truyền 100% sang boss và nạp thanh choáng (chỉ choáng được khi boss đã vào lãnh địa). Boss choáng: tách thêm 4 mảnh và <b>cả đội đạt tỉ lệ chí mạng tối đa</b>.','EX AoE nhắm trúng nhiều mảnh; dồn EX lúc boss choáng.'],
      ['warn','Shriek of Summoning · 化身を呼ぶ鬼哭','Gọi hóa thân màu hồng <b>lao vào người gần nhất rồi tự nổ</b> 200%.','Hanako (Swimsuit) EX rẻ, nhiều lượt nên dễ diệt trước khi nổ.'],
      ['tip','Whispered Legends · 広がる街談巷説','Đốt sân, hút vào rồi đẩy ra (2 lần 250%). Ai còn uy áp: uy áp giảm 300/giây nhưng nhận damage bằng 20% uy áp còn lại.',''],
      ['tip','Procession / Wail / Aftershock','Lao tới đẩy lùi 300%; các vùng tròn 200–250%.','']],
  k:['Hanako (Swimsuit)','Sena (Casual)','Atsuko','Koharu'],
  s:'Healer gợi ý: Sena (Casual), Atsuko, Koharu, Mari (Pop Idol), Kokona.'},
 {n:'Yesod',a:['elastic'],atk:'E',t:'Đô thị',d:7,time:'4:30',
  ph:'Phase 1 phá đèn để mở buff; phase 2 chạy trốn, bị tay phải Yesod chặn 2 lần. Yesod không bao giờ choáng.',
  sk:[['must','Unshakeable Bedrock · 不動の地盤','Boss <b>giảm 99% damage nhận</b>. Mỗi lần dùng EX, gọi 3 đèn xanh + 3 đèn đỏ. <b>Một học sinh phá 2 đèn trong vòng 2 giây</b> → 10 giây sau cả đội choáng và nhận 999.999 damage (xóa đội).','Phá <b>từng đèn một</b> bằng đòn đơn mục tiêu; <b>không dùng AoE ở phase 1</b>.'],
      ['must','Purification by Force (Đỏ / Xanh) & Rebuilt Foundation','Đấm 1.500% ATK cả đội (Insane 3.000%). Chặn được nếu sàn đang đúng màu. <b>Tay phải giơ (đỏ)</b>: chừa lại 1 đèn đỏ, sàn xanh, phá theo thứ tự Xanh > Đỏ > Xanh > Đỏ > Xanh. <b>Tay trái giơ (xanh)</b>: ngược lại. <b>Ngực mở</b>: không chừa đèn, sàn trung tính. Thứ tự skill cố định: Đỏ > Xanh > Rebuilt > Đỏ.','Chặn thành công thì chỉ nhận damage nhỏ và Striker <b>+100% hồi cost</b> tới skill kế tiếp.'],
      ['must','Revelation · 啓示','Mỗi đèn phá <b>+1 Analysis Level</b> (tối đa 5): mỗi cấp +20% ATK, +20% chí mạng, +25% damage EX, +25% Crit DMG; Striker +200% hiệu quả đạn tím. Không chặn được đòn → reset về 0.','Xả EX của DPS đạn tím khi đủ cấp 5 và vừa chặn đòn.'],
      ['warn','Mark of Prophecy / Eschaton (Insane+)','Đèn có <b>dấu X</b>: phá cuối cùng. Đèn có <b>dấu reset</b>: phá đầu tiên.',''],
      ['tip','Phá đèn giảm cost','Người phá đèn được <b>giảm 50% cost cho EX kế tiếp</b>; cả đội nhận thêm 0,6 cost cho mỗi học sinh còn sống.','Xoay vòng EX rẻ: Hanako (Swimsuit), Neru (School).'],
      ['must','Phase 2 · Tay phải Yesod','Drone hỗ trợ đi theo mỗi Striker, <b>sao chép buff từ EX và Basic Skill</b> (+100% ATK, không chí mạng, +100% damage lên mục tiêu bị Focus Fire). <b>Cột trái</b> tự hồi máu, cần CC 3 giây (Insane+: 5 giây) để tự gây damage. <b>Cột phải</b> phá được → tay phải nhận <b>+1.000% damage</b>.','Mang Focus Fire (Noa), buff (Suzumi (Magical), Miyo), CC (Tsubaki, Kayoko) và giảm DEF cho cột phải.']],
  k:['Mika (Swimsuit)','Hanako (Swimsuit)','Suzumi (Magical)'],
  s:'Phase 2: Noa (tập hỏa), Tsubaki / Kayoko (CC), Hoshino (Swimsuit) (buff), Miyo.'},
 {n:'Drum Crab',a:['special','light'],atk:'P',t:'Đô thị',d:6,time:'4:30',
  ph:'2 phase, giáp theo bộ phận: P1 thân + Càng giáp xanh, Vỏ tàu giáp đỏ; P2 thân giáp xanh, chỉ Càng phải giáp đỏ. Global dự đoán 12–19/01/2027.',
  st:'DEF nền 1.200 (P1) / 2.000 (P2) · Crit RES 100 · Crit DMG RES 5.000 Extreme, 8.000 Insane+ · bảng Extreme→Lunatic, Normal–Hardcore chưa rà soát',
  stbh:['Phase 1','Phase 2'],
  stbm:[['Extreme','4.000.000','1.300','4.000.000','900'],['Insane','55.000.000','3.000','45.000.000','2.200'],['Torment','130.000.000','5.000','110.000.000','3.400'],['Lunatic','280.000.000','6.500','200.000.000','4.500']],
  sk:[['must','Giáp theo bộ phận & giảm damage','Phase 1: <b>thân + hai Càng giáp xanh, Vỏ tàu giáp đỏ</b>. Phase 2: <b>thân giáp xanh, chỉ Càng phải giáp đỏ</b>, Vỏ tàu biến mất — không phải hai càng thép cùng giáp đỏ. Phá đủ hai Càng + Vỏ tàu ở Phase 1: boss nhận thêm <b>50% damage</b> ở bậc thấp, <b>300% từ Insane</b>. Giảm damage nhận: Normal–Extreme Càng/Vỏ tàu −10%; Insane Phase 1 Vỏ tàu −30% mọi damage, −40% EX thêm, Weak ×2, Càng −30%; Torment/Lunatic Phase 1 thân −50%, Vỏ tàu −30% mọi / −80% EX, Weak ×2, Càng −30%. Phase 2: Insane thân −40% EX; Torment/Lunatic thân −80% EX, <b>Càng phải DEF +400% từ 2.000 lên 10.000</b>, Weak ×4. DEF 10.000 là của Càng phải sau buff, không phải DEF nền Phase 2.','Hai hệ đạn cùng lúc: <b>đạn đỏ phá Vỏ tàu/Càng phải, đạn xanh đánh Càng/thân</b>. Trụ cột: Aris (Armed), Otogi, Haruka (Dress). Đừng dồn EX vào thân Torment/Lunatic Phase 2 khi EX bị giảm 80%.',['video/boss/DrumCrab/armor-p1.webp','video/boss/DrumCrab/armor-p2.webp','video/boss/DrumCrab/autotomy.webp'],
   'P1: thân + Càng <b>giáp xanh</b>, Vỏ tàu <b>giáp đỏ</b>. P2: thân <b>giáp xanh</b>, chỉ <b>Càng phải giáp đỏ</b>. Phá đủ 3 bộ phận P1: boss +50% damage nhận, Insane+ <b>+300%</b>. Càng phải Torment/Lunatic DEF <b>10.000</b> sau buff +400% (nền 2.000).','<b>Đạn đỏ</b> phá Vỏ tàu/Càng phải, <b>Đạn xanh</b> đánh Càng/thân: Aris (Armed), Otogi, Haruka (Dress).'],
      ['must','Phase 1 phá Vỏ tàu & Càng','Vỏ tàu giáp đỏ giảm EX rất mạnh ở Torment/Lunatic (−80%) nên phá bằng <b>đánh thường và Normal Skill đạn đỏ</b>; hai Càng giáp xanh đánh bằng <b>EX đạn xanh trong cửa sổ sau khi né đòn Càng</b> (thẻ Bảng điều khiển). Phá đủ cả 3 bộ phận mới mở mốc boss nhận thêm damage — xả EX chủ lực trước mốc này là phí. Đội Torment meta bào Phase 1 xuống khoảng <b>110 triệu HP</b> rồi rút cho đội Phase 2; không đua điểm thì đánh tiếp cùng lượt vẫn qua.','Otogi phá Vỏ tàu bằng đánh thường/NS, Aris (Armed) giữ EX xả Càng sau khi phá đủ bộ phận. Tank Kurumi chắn Crab Bubbles.',['video/boss/DrumCrab/segmented-exoskeleton.webp','video/boss/DrumCrab/crab-bubbles.webp'],
   'Vỏ tàu phá bằng <b>đánh thường/NS đạn đỏ</b> (EX bị giảm mạnh), Càng bằng <b>EX đạn xanh</b> sau khi né đòn. Phá đủ 3 bộ phận rồi mới xả EX chủ lực.','Otogi phá Vỏ tàu, Aris (Armed) xả Càng, Kurumi tank.'],
      ['must','Bảng điều khiển & Adhesive Fluid','Cua gắn <b>Adhesive Fluid lên bảng điều khiển</b> phía đội đang đứng. Giải debuff trên bảng để dời bệ né đòn Càng: <b>trúng đòn là choáng 20 giây</b>, <b>né thành công mở cửa sổ đánh Càng 20 giây</b>. Đây là nhịp chính của Phase 1 — EX đạn xanh dồn vào cửa sổ này.','Niko là người giải Phase 1 chuẩn (kèm buff EX damage). Thay thế giải debuff: Marie, Koyuki (Pajamas), Rena, Toki (Armed) — không ngang hàng Niko.',['video/boss/DrumCrab/control-panel.webp','video/boss/DrumCrab/control-panel-dispel.webp','video/boss/DrumCrab/claw-sweep.webp'],
   'Giải <b>Adhesive Fluid</b> trên bảng để né đòn Càng: trúng = choáng 20 giây, né = <b>cửa sổ đánh Càng 20 giây</b>.','Niko giải Phase 1; thay thế Marie, Koyuki (Pajamas), Rena, Toki (Armed).'],
      ['warn','Từ Insane: phạt giáp vàng','Từ Insane, boss có attack type <b>Penetration, +300% Piercing Effectiveness</b>, và ở Phase 1 đòn Spit gây thêm <b>500% damage lên học sinh giáp vàng, giáp vàng ăn một đòn là gục</b>. Qua Phase 2 phần phạt thêm 500% này không còn, chỉ còn +300% Piercing Effectiveness, nên <b>Hoshino (Battle)</b> đủ trâu để đứng Phase 2 làm DPS tích cần cẩu.','Phase 1 tránh Striker giáp vàng từ Insane; tank dùng Kurumi, thay thế rẻ Konoka hoặc Eimi. Phase 2 Hoshino (Battle) đứng được làm DPS tích cần cẩu.',['video/boss/DrumCrab/piercing-effectiveness.webp','video/boss/DrumCrab/bile-spray-p2.webp'],
   'Insane+: boss Penetration <b>+300% Piercing Effectiveness</b>; Phase 1 Spit <b>+500%</b> lên giáp vàng, giáp vàng ăn một đòn là gục. Phase 2 hết phần phạt 500%, chỉ còn +300%.','Phase 1 không xếp Striker giáp vàng; tank Kurumi, thay thế Konoka, Eimi. Phase 2 Hoshino (Battle) đứng được.'],
      ['must','Phase 2 thùng phuy rỉ sét','Thùng phuy mỗi <b>10 giây thêm 1 stack</b>, gây damage mỗi 4 giây; trần stack <b>1 ở Normal–Extreme, 3 Insane, 5 Torment/Lunatic</b>. Mỗi lần giải debuff thùng phuy, đội nhận <b>+25% ATK và +75% tốc đánh trong 35 giây</b>. Mỗi stack đã giải cộng dồn thêm <b>5% damage cua nhận vào</b>, giữ tới hết lượt. Giải sớm từng stack là phí buff.','Erika chờ đủ <b>3 stack</b> rồi giải một lúc — không có thay thế ngang hàng cho việc giải 3 stack. Đây là lý do Erika nằm trong nhóm nên mượn.',['video/boss/DrumCrab/rusted-oil-drum.webp','video/boss/DrumCrab/oil-drum-stacks.webp'],
   'Thùng phuy +1 stack/10 giây, trần <b>1/3/5</b> theo độ khó. Mỗi lần giải: đội <b>+25% ATK, +75% tốc đánh 35 giây</b>; mỗi stack đã giải cộng dồn <b>+5% damage cua nhận vào</b>.','Erika chờ đủ <b>3 stack</b> mới giải; nên mượn nếu thiếu.'],
      ['must','Counter Claw · Thế thủ tích lũy','Khi cua vào thế thủ Counter Claw, damage gây vào thế thủ được <b>tích lũy gấp 6 lần</b> (thanh đỏ). Trần tích lũy ban đầu: <b>900.000 Extreme · 3.000.000 Insane · 6.000.000 Torment · 10.000.000 Lunatic</b> (90.000 chỉ là Normal). Kích hoạt cần cẩu đúng lúc biến tích lũy thành <b>True damage lên boss</b>; không ngắt kịp thì tích lũy <b>dội vào đội, học sinh còn tối thiểu 2 HP</b>, kèm debuff Cost Recovery từ Insane.','Dồn EX đạn đỏ lên Càng phải để tích nhanh: Haruka (Dress) là DPS chính, Rio chép EX của Haruka (Dress). Canh cần cẩu sẵn sàng trước khi tích lũy chạm trần.',['video/boss/DrumCrab/counter-claw.webp','video/boss/DrumCrab/counter-claw-bar.webp'],
   'Counter Claw tích lũy <b>6 lần</b> damage vào thế thủ, trần <b>0,9 / 3 / 6 / 10 triệu</b> theo độ khó. Kích cần cẩu = <b>True damage lên boss</b>; trễ = dội vào đội còn <b>tối thiểu 2 HP</b>.','Haruka (Dress) dồn EX lên Càng phải, Rio chép EX.'],
      ['must','Cần cẩu & Groggy','Đánh thường nạp thanh cần cẩu; cần cẩu đầy kích hoạt gây <b>Groggy 20 giây, đội +100% Cost Recovery</b>, Càng phải lộ ra. Lượng damage cần nạp <b>tăng gấp đôi sau mỗi lần dùng</b> nên các lần kích sau khó hơn hẳn. Công thức nạp và HP từng bộ phận <b>chưa kiểm chứng</b> — trang không ghi số đoán.','Izuna và Izuna (Swimsuit) đánh thường nạp cần cẩu; thay thế Subaru, Shiroko*Terror. Giữ kích hoạt cho đúng Counter Claw thay vì kích ngay khi đầy.','video/boss/DrumCrab/cargo-crane.webp',
   'Cần cẩu đầy: <b>Groggy 20 giây +100% Cost Recovery</b>, Càng phải lộ ra; lần sau cần nạp gấp đôi.','Izuna, Izuna (Swimsuit) nạp bằng đánh thường; thay thế Subaru, Shiroko*Terror.'],
      ['tip','Đội theo độ khó & người mượn','JP mùa 93: <b>Torment meta 2 lượt</b> tách riêng khỏi <b>đội clear phổ thông Himari + Nagisa (Swimsuit)</b> (Himari chỉ 6,65% usage, không gọi meta). Tier Phase 1 Insane+ gồm 4 core (DPS đạn đỏ phá Vỏ tàu, DPS đạn xanh phá Càng, giải debuff, tank) cộng 1–2 filler Additional Support; <b>Ibuki (Swimsuit)</b> là filler SPECIAL buffer nuôi hai DPS, khoảng <b>97% usage</b>, trụ cột không bỏ sót — bổ sung sau bảng đội gốc vì bảng làm trước khi em ra mắt, hai ảnh bảng đội kèm theo chưa có em. Người mượn theo dữ liệu: <b>Haruka (Dress) UE4</b>, tự có Haruka (Dress) thì mượn <b>Erika</b>. Mốc UE trong đội mẫu là mốc đội mẫu/khuyến nghị giảm restart, không phải ngưỡng tối thiểu phổ quát. Lunatic chỉ có clear JP 5 đội đầu tư rất cao để tham khảo. Bấm nút <b>Đội độ khó</b> dưới cột trái để xem đủ Extreme → Lunatic.','Thay thế: tank Kurumi → Konoka, Eimi; phá Vỏ tàu Otogi → Eimi (Armed); DPS đạn xanh Aris (Armed) → Aris (Maid), Wakamo, Mutsuki (Dress); DPS Phase 2 Haruka (Dress) → Hina (Dress), Toki, Iroha (Swimsuit).',['video/boss/DrumCrab/team-building-p1.webp','video/boss/DrumCrab/team-building-p2.webp'],
   'Tier Phase 1: 4 core + 1–2 filler; Ibuki (Swimsuit) là filler SPECIAL buffer nuôi hai DPS, ~<b>97% usage</b> (bổ sung sau bảng đội mẫu gốc). Torment meta 2 lượt ≠ đội phổ thông Himari/Nagisa (Swimsuit). Mượn <b>Haruka (Dress) UE4</b> hoặc Erika.','Xem đủ đội ở nút <b>Đội độ khó</b>; thay thế tank Konoka, Eimi.']],
  k:['Otogi','Haruka (Dress)','Erika','Izuna (Swimsuit)'],
  s:'Mượn Haruka (Dress) UE4 hoặc Erika. HP bộ phận/công thức cần cẩu chưa kiểm chứng.',
  team:['Đội mẫu, Insane 1 lượt',['Niko','Aris (Armed)','Kurumi','Iroha (Swimsuit)'],['Rio','Ibuki (Swimsuit)']],
  teams:[
   ['Extreme · 1 đội mẫu',['Aris (Armed)','Niko','Kurumi','Kei'],['Nagisa (Swimsuit)','Michiru (Dress)'],'Extreme không có đội chuẩn duy nhất; Aris đủ mạnh có thể gần như bỏ qua cơ chế, thiếu damage thì giữ người giải debuff như Niko. Slot thứ tư của đội mẫu nằm trong ảnh chưa đọc được nên không tự điền đội đó.'],
   ['Insane · 1 lượt đội mẫu (đội ở cột trái)',['Niko','Aris (Armed)','Kurumi','Iroha (Swimsuit)'],['Rio','Ibuki (Swimsuit)'],'Đội daily đánh xuyên hai phase một lượt, không nhắm Platinum. Mốc đội mẫu: Niko 4★, Aris UE4, Kurumi UE1 (3★ cũng được), Iroha UE4, Rio UE3, Ibuki UE2. Lệch damage vẫn cứu bằng một lần charge của Aris.'],
   ['Insane/Torment phổ thông · Đội 1 Phase 1',['Aris (Armed)','Otogi','Niko','Kurumi'],['Himari','Nagisa (Swimsuit)'],'Khung clear phổ thông, không phải meta điểm cao mùa 93 (Himari 6,65% usage). Mốc đội mẫu: Aris UE4, Otogi UE1, Niko 4★, Kurumi UE1, Himari 4★, Nagisa UE4. Filler Additional Support Phase 1 bổ sung sau bảng đội mẫu gốc: Ibuki (Swimsuit), SPECIAL buffer nuôi hai DPS (~97% usage), thay một slot Special khi roster cho phép.'],
   ['Insane/Torment phổ thông · Đội 2 Phase 2',['Izuna','Hoshino (Swimsuit)','Haruka (Dress)','Seia (Swimsuit)'],['Rio','Erika'],'Haruka DPS chính Càng phải, Rio chép EX, Erika giải ở 3 stack, Izuna nạp cần cẩu. Mượn Haruka (Dress) hoặc Erika tùy sở hữu.'],
   ['Torment meta mùa 93 · Đội 1 Phase 1',['Aris (Armed)','Niko','Otogi','Kurumi'],['Yuzu (Armed)','Ibuki (Swimsuit)'],'Điểm tham khảo 40.068.400 pt cả hai đội. Mở đầu: Kurumi → Ibuki (Swimsuit) → Yuzu (Armed) → Otogi → Niko. Aris UE4 bắt buộc trong đội mẫu, Otogi UE3 khuyến nghị (UE2 restart tăng mạnh), Ibuki UE2 khuyến nghị. Bào xuống mốc 110 triệu HP rồi rút.'],
   ['Torment meta mùa 93 · Đội 2 Phase 2',['Izuna (Swimsuit)','Hoshino (Swimsuit)','Seia (Swimsuit)','Haruka (Dress)'],['Erika','Rio'],'Mở đầu: Erika → Hoshino (Swimsuit) → Rio → Haruka (Dress) → Seia (Swimsuit). Haruka UE4 là slot mượn; tự có Haruka (Dress) thì mượn Erika, không mượn cả hai trong một đội. Izuna (Swimsuit) UE2+ khuyến nghị, Erika chỉ giải từ 3 stack.'],
   ['Torment 3 lượt · thiếu trụ cột (1/3 Phase 1)',['Aris (Armed)','Otogi','Niko','Kurumi'],['Himari','Nagisa (Swimsuit)'],'Điểm tham khảo 39.366.720 pt. Mốc: Aris UE4, Otogi UE2+, Niko 4★, Kurumi UE1, Himari UE2, Nagisa UE3. Filler Additional Support Phase 1 bổ sung sau bảng đội mẫu gốc: Ibuki (Swimsuit), SPECIAL buffer nuôi hai DPS (~97% usage), thay một slot Special khi roster cho phép.'],
   ['Torment 3 lượt · thiếu trụ cột (2/3 bào Phase 2)',['Hoshino (Swimsuit)','Toki (Armed)','Haruka (Dress)','Izuna'],['Rio','Kisaki'],'Bào xuống khoảng 30 triệu HP, giả định thiếu cả Haruka lẫn Erika nên mượn Haruka UE4. Mốc: Hoshino UE3, Toki (Armed) UE2, Izuna UE4, Rio UE3, Kisaki UE4.'],
   ['Torment 3 lượt · thiếu trụ cột (3/3 kết thúc)',['Kei','Shiroko*Terror','Rena','Hoshino (Armed)'],['Michiru (Dress)','Marie'],'Kết thúc khoảng 30 triệu HP; cần cẩu kích hoạt cố định khoảng 2:55 và 1:05 theo đội mẫu. Mốc: Kei UE3, Shiroko*Terror UE4, Rena 3★, Hoshino (Armed) UE4, Michiru UE2, Marie UE3.'],
   ['Lunatic · chỉ tham khảo JP 5 đội (1/5)',['Kurumi','Aris (Armed)','Otogi','Niko'],['Yuzu (Armed)','Ibuki (Swimsuit)'],'Một clear JP mùa 93 thật, 51.647.426 pt, đầu tư rất cao — tham khảo, không gọi đội chuẩn. Kurumi UE4 là slot mượn của đội này.'],
   ['Lunatic · tham khảo (2/5)',['Eimi (Armed)','Kokoro','Kurumi','Aris (Maid)'],['Koyuki (Pajamas)','Ritsu'],'Mốc đội mẫu: Eimi (Armed) UE2, Kokoro UE2, Kurumi UE2, Aris (Maid) UE3, Koyuki (Pajamas) UE1, Ritsu UE2.'],
   ['Lunatic · tham khảo (3/5)',['Iroha (Swimsuit)','Hoshino (Swimsuit)','Seia (Swimsuit)','Izuna'],['Fuuka (New Year)','Erika'],'Mốc đội mẫu: Iroha UE4, Hoshino UE3, Seia UE2, Izuna UE4, Fuuka (New Year) UE2, Erika UE1.'],
   ['Lunatic · tham khảo (4/5)',['Kokona','Toki','Shiroko*Terror','Toki (Armed)'],['Kisaki','Rio'],'Mốc đội mẫu: Kokona UE1, Toki UE4, Shiroko*Terror UE4, Toki (Armed) UE2, Kisaki UE4, Rio UE4.'],
   ['Lunatic · tham khảo (5/5)',['Suzumi (Magical)','Kei','Rio (Armed)','Hoshino (Armed)'],['Marie','Reisa (Magical)'],'Mốc đội mẫu: Suzumi (Magical) UE2, Kei UE2, Rio (Armed) UE4, Hoshino (Armed) UE4, Marie UE4, Reisa (Magical) UE2. Đội tham khảo JP: Suzumi (Magical) và Reisa (Magical) chưa ra Global ở mốc Drum dự kiến 12/01/2027 (banner dự kiến 23/03/2027), Marie chưa có dữ liệu học sinh trên trang.']]},
 // Final Restriction Release (not TA/GA): floors 1→124, the armor alternates by season (v:1 = "one armor per season", not per body part).
 // Skills = floor 50+ (đạn đỏ attacks); Blue Archive Wiki / Fandom "The Fury of Set" guide, 11/2026
 {n:'Set (The Fury of Set)',a:['light','special'],v:1,atk:'E',t:'Ngoài trời',d:5,time:'4:30',
  ph:'Final Restriction Release (chế độ riêng, không thuộc TA/GA): leo tầng 1 → 124, giáp đổi giữa giáp đỏ và giáp xanh theo mùa. Không chia phase: cả trận chạy theo kịch bản cố định và boss mạnh dần. Từ tầng 50 boss bắn đạn đỏ.',
  sk:[['must','Dawn-Devouring Storm · Bão nuốt bình minh','Boss nằm trong bão: <b>nhận ít hơn 80% damage từ EX</b>. ATG dưới 33%: boss gây ít hơn 70% damage; <b>ATG từ 66%: boss gây thêm 80%</b>.','DPS chính phải gây damage bằng <b>đánh thường và Normal Skill</b>, không phải EX. Suzumi (Magical) buff đúng loại damage này.'],
      ['must','Flash of Light Through A Hawk · 2 cột obelisk','Sét đánh định kỳ vào <b>cột còn nhiều máu nhất</b> và học sinh đứng quanh nó: 35% ATK và <b>−70% damage gây ra trong 40 giây</b>. Cột bị đánh nhiễm điện tới khi được hồi đầy máu; <b>cột chỉ hồi được bằng EX</b>. Cả 2 cột nhiễm điện thì sét chuyển sang học sinh nhiều máu nhất.','Dồn DPS về một phía, <b>dùng EX hồi đầy cột phía bên kia</b>. Kokona hồi đầy cột chỉ bằng 1 EX.'],
      ['warn','Arrow Through a Moment · quả cầu đỏ (tầng 25+)','475% ATK cả đội và gọi quả cầu đỏ. Cầu <b>chỉ EX đánh được</b>, gây 45% ATK quanh nó. Phá được: học sinh trong vùng +30% damage 35 giây. <b>Cầu chạm tới Set: thanh sét tăng vọt</b>.','Mang 1 người phá cầu bằng EX (Shiroko (Swimsuit) phá được cầu đỏ).'],
      ['tip','Power to Eternity · thanh sét','Thanh sét tự tăng, giảm khi boss nhận damage. Về 0%: gọi quả cầu xanh, <b>cả đội +30% damage 30 giây</b>.','Đủ hỏa lực để kéo thanh sét về 0 càng sớm càng tốt.'],
      ['must','Thunder Spear of Rage · cú choáng duy nhất','ATG đầy: 410% ATK cả đội rồi <b>boss tự choáng 24 giây</b>. Theo tốc độ ATG thì cả trận chỉ có 1 lần. Lúc choáng: cả đội <b>+500 hồi cost</b>, mọi đòn bỏ qua độ ổn định (luôn gây damage tối đa), và boss gọi thêm cầu đỏ.','Dồn buff và EX tốt nhất vào 24 giây choáng này.'],
      ['warn','Vortex of Blue Lightning (tầng 75+)','390% ATK cả đội (trừ cột), thanh sét tăng mạnh. Từ tầng 100: khi ATG từ 66%, đòn này và Roar of Blue Thunder đánh thêm 450% vào cột nhiều máu nhất.','Healer AoE hồi liên tục; giữ máu cột.'],
      ['tip','Đánh thường nảy 6 lần','Mỗi đòn 170% ATK, nảy sang người chưa bị trúng, tối đa 6 người. Từ tầng 50 nên mang Striker giáp xanh / tím.','']],
  k:['Kokona','Hoshino (Swimsuit)','Suzumi (Magical)','Shiroko (Swimsuit)'],
  s:'Healer AoE gợi ý: Atsuko, Shigure (Hot Spring), Hanako, Natsu (Band). Mùa giáp đỏ mang DPS đạn đỏ, mùa giáp xanh mang DPS đạn xanh.'},
 // Final Restriction Release: Chokmah (Game8 JP 670860 Special / 661479 Heavy, read 01/12/2026)
 {n:'Chokmah',a:['special','heavy'],v:1,atk:'M',t:'Ngoài trời',d:5,time:'5:00',
  ph:'Final Restriction Release (chế độ riêng, không thuộc TA/GA): leo tầng 1 → 124 bằng đội 6 Striker + 4 Special, giáp đổi giữa giáp xanh và giáp vàng theo mùa. Tầng 1–74 boss bắn đạn thường, từ tầng 75 bắn đạn xanh ở cả hai mùa.',
  sk:[['must','Thanh Reactor & Sát thương theo thời gian (DoT)','Từ tầng 75 boss giảm <b>rất mạnh mọi sát thương nhận vào</b> (số phần trăm các nguồn chưa thống nhất) và kháng sát thương chí mạng rất cao đầu trận nên chí mạng gần như vô ích. Dưới thanh máu là thanh Reactor: <b>chỉ giảm khi trúng DoT</b> (Chill, Burn, Poison, Electrocute…), DoT đúng hệ xả nhanh hơn. Mỗi lần Reactor về 0%, boss vào hồi trong 20 giây: kháng sát thương chí mạng giảm dần cộng dồn tối đa 6 lần, nhận thêm <b>Unstable Flame</b> tối đa 3 stack. Từ tầng 75 mỗi nhịp DoT còn gắn thêm sát thương nhận vào, tối đa 5 stack.','Bắt buộc mang người gây DoT: mùa giáp xanh dùng <b>Saori (Swimsuit)</b>, Azusa (Swimsuit), Chise; mùa giáp vàng dùng Marina (Qipao), Meru. <b>Reijo</b> tăng mạnh damage Chill/Poison, dùng trước khi gắn DoT.'],
      ['must','Vật cản (Cover) chặn đòn','Chuỗi cầu lửa, bánh xe thép và lửa phun phase 2 bị <b>vật cản chặn lại</b>; mưa tên lửa thì không, nó nhắm cả học sinh lẫn vật cản. Học sinh <b>không tự nấp</b> sau vật cản có sẵn trên sân, chỉ vật cản do kỹ năng tạo/cấp mới dùng được.','Mang <b>hai nguồn vật cản</b>: <b>Hoshino (Armed)</b>, <b>Kirino (Swimsuit)</b>, Mimori (Swimsuit) hoặc Shizuko. Từ tầng 75 boss bắn đạn xanh, ưu tiên vật cản/tank giáp vàng hoặc đỏ.'],
      ['must','Phá máy bắn đá (Ballista) phía sau đội','Tối đa 2 lần/trận, thiết bị điều khiển xuất hiện phía sau đội và <b>chỉ skill EX mới đánh trúng được</b>. Phá xuống dưới 1% HP: boss choáng, nhận thêm sát thương, mỗi Unstable Flame cộng thêm 25% (tối đa 3 stack), Striker được <b>tỉ lệ chí mạng tối đa 22 giây</b> và hồi Cost rất nhanh.','Chu trình tầng cao: <b>xả Reactor 3 lần tích đủ 3 Unstable Flame rồi mới kích Ballista</b>, giữ sẵn EX và buff để dồn vào cửa sổ này. Dùng EX rẻ, ổn định để phá thiết bị.'],
      ['warn','Mưa tên lửa & cầu lửa','Mưa tên lửa nhắm tối đa 9 mục tiêu kể cả vật cản, nổ vùng tròn quanh từng mục tiêu: đứng chồng nhau là ăn chồng vùng nổ, tầng 100+ trúng hai vùng chồng nhau nhận thêm sát thương rất lớn. Chuỗi <b>20 cầu lửa</b> bắn về học sinh xa nhất, trúng vật cản thì bị chặn, trúng người thì kèm Bỏng kéo dài.','Tản đội hình, đừng tụm một chỗ. Giữ vật cản đứng chắn hướng cầu lửa và mang hồi máu/khiên cho đợt nổ vòng tròn kèm Bỏng.'],
      ['warn','Bánh xe thép phá Ballista','Từ tầng 25, boss phá mọi vật cản rồi thả bánh xe thép chạy về phía Ballista trong 20 giây; xe tới nơi gây <b>50% HP Ballista</b>. Từ tầng 50 có <b>2 bánh xe</b>, mỗi chiếc gây 100% HP Ballista: một chiếc lọt qua là mất Ballista.','Đặt lại vật cản chắn đường xe ngay khi xe xuất hiện, tầng 50+ cần đủ hai vật cản cho hai chiếc xe.'],
      ['tip','Phase 2 dưới 35% HP: giữ Reactor thấp','Dưới 35% HP boss phá toàn bộ vật cản, phun lửa hình quạt, Reactor không còn vào hồi mà càng thấp hồi càng nhanh. <b>Giữ Reactor dưới 70% thì boss nhận thêm 100% sát thương.</b> Một Striker rút lui làm Reactor tăng mạnh.','Phase 2 là cuộc đua: duy trì DoT liên tục, đặt lại vật cản, dồn sát thương và không để ai gục.']],
  k:['Saori (Swimsuit)','Reijo','Hoshino (Armed)','Kirino (Swimsuit)'],
  s:'Mùa giáp xanh dùng DPS đạn xanh (Shiroko*Terror); mùa giáp vàng dùng DPS đạn vàng (Neru (School), Mika).'},
 // Final Restriction Release: Tiphareth (Game8 JP 707231 Heavy / 684454 Elastic, read 01/12/2026)
 {n:'Tiphareth',a:['heavy','elastic'],v:1,atk:'P',t:'Trong nhà',d:5,time:'4:30',
  ph:'Final Restriction Release (chế độ riêng, không thuộc TA/GA): leo tầng 1 → 124, giáp đổi giữa giáp vàng và giáp tím theo mùa. Từ tầng 50 boss bắn đạn vàng.',
  sk:[['must','Tank có kỹ năng di chuyển','Cần liên tục dời đội giữa <b>lõi trái và lõi phải</b> để xử lý bom dính và khóa mục tiêu.','Bắt buộc mang tank di chuyển: <b>Aoba</b> (giáp đỏ rất hợp), Mine, <b>Yuuka (Track)</b> hoặc Hoshino (Armed).'],
      ['must','Bom dính (Lõi trái)','Lõi trái thả bom dính lên học sinh tầm bắn ngắn nhất rồi bật khiên xanh.','Dời người bị dính bom <b>về phía Lõi trái</b>: bom nổ gây sát thương lớn và <b>dọn sạch lính</b>.'],
      ['warn','Khóa mục tiêu (Lõi giữa)','Lõi giữa khóa mục tiêu lên 1 học sinh và chuẩn bị tung đòn diện rộng.','Dời học sinh bị khóa mục tiêu <b>sang Lõi trái hoặc Lõi phải</b> để chuyển sát thương sang lõi đó.'],
      ['must','Khiên cả đội phản tên lửa (Lõi phải)','Lõi phải phóng loạt tên lửa vào đội.','<b>Bật khiên cả đội trước khi tên lửa chạm</b> để phản sát thương ngược lại (<b>Yuuka (Track)</b>, Erina, Eimi (Swimsuit), Kaede).'],
      ['tip','Cần cả DPS AoE và đơn mục tiêu','Trận gọi nhiều đợt lính cùng lúc với boss chính.','Mang ít nhất 2 DPS đúng hệ: mùa giáp vàng dùng <b>Mika</b>, Yukari (Swimsuit), Momoi; mùa giáp tím dùng <b>Nozomi</b>, <b>Mika (Swimsuit)</b>, <b>Saori (Dress)</b>, Hanako (Swimsuit).']],
  k:['Aoba','Yuuka (Track)','Nozomi','Mika'],
  s:'Từ tầng 50 boss bắn đạn vàng: ưu tiên Striker giáp đỏ hoặc tím.'}];

// damage multiplier: attacker ammo -> defender armor
const MTX={E:{light:200,heavy:100,special:50,elastic:50,composite:100},P:{light:50,heavy:200,special:100,elastic:100,composite:100},
 M:{light:100,heavy:50,special:200,elastic:100,composite:50},S:{light:100,heavy:50,special:150,elastic:200,composite:50},
 C:{light:50,heavy:150,special:100,elastic:100,composite:200}};
const AM={E:['t-exp','đạn đỏ'],P:['t-pie','đạn vàng'],M:['t-mys','đạn xanh'],S:['t-son','đạn tím'],C:['t-cor','đạn xanh ngọc']};
// per-boss walkthrough (fl) and what each listed student does (ro)
const GUIDE={
 Binah:{fl:['Mở trận: tung giảm DEF trước (Kanna (Swimsuit)), rồi buff, rồi mới xả EX của DPS. DEF Binah 5.000–7.200, không giảm DEF thì damage rất thấp.',
  'Phase 1–2: theo dõi thanh choáng. Làm Binah choáng đúng lúc để ngắt Fires of Severity, đòn dồn lên 4 Striker đứng gần nhất.',
  'Dưới khoảng 60% HP Binah chui xuống đất: cả đội phải đổi chỗ đuổi theo, đừng để DPS đứng hàng đầu.',
  'Phase 3 (dưới khoảng 20% HP): Purifying Storm khi đầy ATG (300% ATK cả đội, −50% DEF 30 giây). Chỉ ngắt được bằng cách làm đầy thanh choáng trước.',
  'Torment: laser để lại vùng cháy 15 giây, bắt buộc mang tank hoặc healer. Đừng mang debuff giảm tốc đánh vì boss miễn.'],
  ro:{'Mika':'DPS đạn vàng chính. Sub skill khiến mọi hit đều chí mạng, chỉ còn lo độ ổn định.','Kanna (Swimsuit)':'Giảm DEF mạnh nhất cho Binah (tới 47,8%). Luôn là thẻ đầu tiên.',
  'Shun':'Striker thứ 3 trong đội mẫu.','Seia':'Buffer Striker.','Kisaki':'Tăng damage EX cho 1 người: dùng lên Mika ngay trước EX của Mika.',
  'Rio':'Chép EX của Mika và tăng ATK: Mika ra EX thêm 1 lần.','Neru (School)':'DPS đạn vàng thay thế.'}},
 Chesed:{fl:['Phase 1: đi qua các đợt lính giáp vàng bằng AoE. Lính sống quá 20 giây sẽ tự nổ 3.000% ATK.',
  'Dọn đủ 4 đợt lính thì lõi mở 20 giây và nhận thêm 900% damage. Giữ EX đơn mục tiêu cho đúng 20 giây này.',
  'Tiến độ mở lõi giữ nguyên khi đổi đội: đội 1 dọn tới khoảng 90%, đội 2 vào mở lõi rồi xả.',
  'ATG đầy một nửa: lính +50% ATK và tốc chạy 60 giây. Ngắt được bằng taunt của Tsubaki.',
  'ATG đầy: 2.000% ATK cả đội. Dọn sạch lính để reset ATG trước khi đầy.'],
  ro:{'Seia':'Buffer Striker.','Mika':'DPS đạn vàng, xả vào lõi lúc mở.','Aru (Dress)':'Tăng Crit DMG cho DPS từ slot Striker (lớn hơn Ako). Giáp vàng nên dễ chết hơn.',
  'Cherino':'Thành viên đội mẫu.','Kisaki':'Tăng damage EX cho Mika.','Rio':'Chép EX của Mika trong 20 giây lõi mở.','Neru (School)':'DPS đạn vàng thay thế.'}},
 Hod:{fl:['Phase 1: phá Invader Pillar 2 lần để tới boss. CC lên cột để thu nhỏ vùng xâm thực (vùng xanh giảm hồi cost và chiếm tháp súng của bạn).',
  'Phase 2: đánh Hod cùng 1 cột mới. Dồn CC liên tục để đầy thanh CC (Insane cần 15 giây CC): boss nhận thêm damage 30 giây, +25% thanh choáng, giảm ATG.',
  'Đầy thanh CC 4 lần thì boss choáng 20 giây: đây là lúc xả EX của DPS.',
  'Không để ATG đầy 3 ô: Radiance of Glory làm boss +50% ATK vĩnh viễn.',
  'Mẹo: làm đầy thanh choáng đúng lúc Hod đang triệu cột mới thì cả trận không còn cột.'],
  ro:{'Seia':'Buffer Striker.','Neru (School)':'DPS đạn vàng chính. Hod Crit RES cao nên DPS thường khó chí mạng.','Hare (Camp)':'Tăng ATK từ slot Striker.',
  'Kotama (Camp)':'CC 11,5 giây (UE40 lên 20 giây): nạp thanh CC nhanh nhất.','Kisaki':'Tăng damage EX cho Neru (School).','Ako':'Tăng chí mạng và Crit DMG lớn, thỉnh thoảng hồi máu.',
  'Mika':'DPS đạn vàng luôn chí mạng, không sợ Crit RES.','Tsubaki':'Tank, taunt cũng là CC nạp thanh.'}},
 Hovercraft:{fl:['Phase 1 đánh Wakamo (Swimsuit): mỗi EX của Wakamo khắc 2 dấu lên người trúng, đủ 5 dấu là rút lui ngay (xuyên cả khiên và bất tử). Xoay vị trí để dấu không dồn vào 1 người.',
  'Dồn CC để tích thời gian CC (Insane 10 / 14 / 18 giây). Đầy thì Wakamo choáng (tối đa 3 lần), xóa dấu và nhận thêm 100 / 200 / 300% damage.',
  'Howitzer nhắm người đứng xa nhất: đặt summon hoặc vật cản chắn trước hàng sau.',
  'Phase 2: tàu vào chế độ tên lửa, khu nghỉ dưỡng còn 5 máu (Torment 4), mất hết là thua. Phá Missile Guidance System; từ Insane phải hồi máu hệ thống đánh chặn thì nó mới bắn.',
  'Cả 2 phase boss giảm 75% damage nhận. Ưu tiên DPS bắn nhiều hit: mỗi 15 hit trúng tàu +10% damage nhận (tối đa 30 lần).'],
  ro:{'Neru (School)':'DPS đạn vàng chính.','Mika':'DPS đạn vàng luôn chí mạng.'}},
 Kaiten:{fl:['Phase 1: 5 Kaitenger dùng chung 1 thanh máu. Marina gom cả nhóm lại rồi EX AoE.',
  'Kaitenger Đỏ taunt mọi Striker 10 giây, cứ 20 giây một lần: canh EX ngoài nhịp đó, hoặc ngắt bằng taunt của Tsubaki.',
  'Phase 2: robot có khiên Ultra Cap, chỉ vỡ khi trúng EX đủ nhiều hit (từ 10 hit; Torment từ 15).',
  'Final Mackerel Slash luôn đến đúng sau 1 phút: chuẩn bị khiên và hồi máu trước mốc này.',
  'Phá bộ phận đang phát sáng thì robot choáng 10 giây và mất luôn skill đó. Tránh tung EX lúc aura đỏ vì tên lửa sẽ choáng cả đội.'],
  ro:{'Hina (Dress)':'DPS đạn đỏ chính, EX có độ ổn định tối đa.','Hoshino (Swimsuit)':'Buff ATK vùng quanh mình và tăng hiệu quả đạn đỏ.','Hare (Camp)':'Tăng ATK từ slot Striker.',
  'Marina':'Gom Kaitenger cho AoE; EX 20 hit cũng phá được khiên phase 2.','Kisaki':'Tăng damage EX cho Hina (Dress).','Ako':'Tăng chí mạng và Crit DMG.'}},
 Hieronymus:{fl:['Phase 1 (trên 50% HP) boss không tăng ATG: tập trung hồi đầy thánh vật xanh (bắt đầu ở 5% máu). Mỗi lần đầy, boss nhận thêm 55% damage tới hết trận, tối đa 5 lần.',
  'Insane+: phá thánh vật tím bằng EX thật sớm: cả đội +25% ATK, boss −1.500 DEF.',
  'Vulgata nguyền 1 người, 10 giây sau nổ 325%: hồi người đó lên 100% máu là giải.',
  'Phase 2: ATG đầy khoảng 110 giây sau khi vào phase thì xóa đội. Từ Insane không còn thánh vật đỏ cứu, phải giết kịp.',
  'Đổi đội là mất hết stack thánh vật: cố kết thúc bằng 1 đội.'],
  ro:{'Mari (Pop Idol)':'Healer đơn mục tiêu: hồi thánh vật xanh và giải nguyền.','Hoshino (Swimsuit)':'Buff ATK vùng và tăng hiệu quả đạn đỏ.','Hina (Dress)':'DPS đạn đỏ chính.',
  'Hare (Camp)':'Tăng ATK từ slot Striker.','Fuuka (New Year)':'Giảm cost 1 lần EX của Hina (Dress) và tăng Crit DMG.','Kisaki':'Tăng damage EX cho Hina (Dress).',
  'Kokona':'Healer đơn mục tiêu thay Mari (Pop Idol).','Satsuki (Swimsuit)':'Chìa khóa theo tier JP.'}},
 Gregorius:{fl:['Giữ đúng 5–6 debuff trên boss (Insane) để boss nhận +200% damage. 0–2 hoặc từ 9 debuff trở lên thì boss +40% ATK. Không phải càng nhiều càng tốt.',
  'Solemn Repentance xóa 1 debuff khỏi boss và dàn hợp xướng: bù debuff ngay sau đòn.',
  'Whispers of the Saint: 500% ATK cả đội, luôn chí mạng, kèm −40% ATK 120 giây. Hồi vượt máu trước đòn.',
  'AoE quét dàn hợp xướng: chúng truyền 100% damage sang boss và nạp thanh choáng. Không lấy được choáng thì nên chơi lại (dữ liệu JP).',
  'Xoay organ trung tâm bằng EX để thánh ca có lợi cho bạn. Phải giết trước Salvation for Everyone (999.999 damage cả đội).'],
  ro:{'Hoshino (Swimsuit)':'Buff ATK vùng và hiệu quả đạn đỏ.','Hoshino (Armed)':'Striker chính trong đội mẫu Torment (UE 4★).','Hina (Dress)':'DPS đạn đỏ chính (UE 4★ theo tier JP).',
  'Mine':'Áp 4 debuff một lượt, giúp đạt ngưỡng 5–6 nhanh; Mine chỉ cần 4★.','Fuuka (New Year)':'Giảm cost EX cho DPS, tăng Crit DMG.','Kisaki':'Tăng damage EX cho DPS.'}},
 Geburah:{fl:['DPS đặt ở slot Special (+80% damage). Striker, Tactical Support và summon −75% damage, nên Striker chỉ để tank, heal, buff.',
  'Giữ máy sưởi trên 30% bằng EX hồi máu. Đạt 100% là quá tải: cả đội +500 hồi cost, +30% ATK, +60% Crit DMG. Xả EX của DPS lúc này.',
  'Dưới 60% HP đổi địa hình. Cột băng mọc sau Hell and High Water: phá ngay bằng EX khi hết khiên, nếu không cả đội −45% DEF và gần như không được hồi.',
  'Insane+: dời cả đội trước khi thanh hạ thân nhiệt đầy 10 (khoảng 50 giây đứng yên).',
  'Cả trận chỉ choáng được 1 lần: dồn EX lớn nhất vào lần choáng đó.'],
  ro:{'Mari (Pop Idol)':'Hồi vượt máy sưởi bằng EX, giữ 100% lâu hơn.','Asuna (School)':'Thành viên Striker đội mẫu Insane.','Sakurako (Pop Idol)':'Thành viên Striker đội mẫu Insane.',
  'Mine (Pop Idol)':'EX dời cả đội, reset thanh hạ thân nhiệt.','Shiroko (Swimsuit)':'DPS ở slot Special, phá cột băng.','Satsuki':'Thành viên Special đội mẫu.'}},
 Nightmare:{fl:['Chuẩn bị 2 đội riêng: giữa trận đổi địa hình từ Trong nhà sang Đô thị.',
  'Phase 1: Striker bị chia vào 2 toa theo vị trí trong đội hình. Mỗi con khỉ chỉ nhận đủ damage từ người ở toa đối diện, nên xếp DPS ở cả 2 toa.',
  'Boarding Denied choáng cả toa: toa còn lại dồn 1.000 damage để ngắt, khỉ choáng và nhận +80% damage 16 giây.',
  'Trên tàu không ai hồi máu được cho nhau: phá drone bento bằng EX để hồi cả đội, giữ máu trên 50% để không bị −3.000 hồi cost.',
  'Phase 2: phá 5 bom thú bông bằng EX AoE trước khi nổ (nổ là −80% ATK tới hết trận). Tàu chạy tốc tối đa thì đánh cần phanh 3 lần để lõi choáng.'],
  ro:{'Hina (Dress)':'DPS đạn đỏ chính.','Iroha (Swimsuit)':'Chìa khóa theo nguồn JP.'}},
 Shiro:{fl:['Phase 1 Shiro: chu kỳ 2 lần rải bom → 1 lần lăn bóng. Bom đã thả vẫn nổ dù Shiro choáng; bóng gặp vật cản sẽ dội ngược, Shiro +50% sát thương nhận vào 40 giây.',
  'Insane ức chế hơn Torment: bom trắng/xanh rơi ngẫu nhiên ở Insane, Torment cố định tọa độ. Bóng đánh vật cản 300% ATK ở Insane (không bật kép được), 200% ở Torment — bật kép cần vật cản ≥ 96.000 HP.',
  'Bị làm chậm mà trúng bóng/xe là ăn thêm 600.000 (Torment 1.000.000) sát thương chuẩn: giải làm chậm ngay. Bom vàng (Torment) tự dính vào đơn vị gần Shiro nhất — dụ bằng ụ súng Utaha hoặc Peroro của Hifumi.',
  'Phase 2 Kuro: đoàn xe quỹ đạo cố định; ép Groggy đầy đúng lúc xe vừa gọi sẽ xóa sạch xe. Đòn thường đàn quạ ATK 13.000/18.000 xuyên cả vùng an toàn, hồi máu lại bị giảm 80% — trụ bằng khiên.',
  'Mẹo Airi: làm chậm Kuro ngay trước khi xe lao tới để boss tự đâm, mỗi lần tự ăn 600.000–1.000.000 sát thương chuẩn — đội dọn cuối trận chỉ cần Airi Lv1.',
  'Xếp tầm bắn 650/750 vào Slot 1 và Slot 4; điểm mù sau Slot 2 miễn nhiễm đoàn xe. Đội mồi Groggy Phase 1 nạp 75–90% rồi rút để đội chính vào choáng ngay. GA: qua màu ở độ khó cao nhất rồi vào lại độ khó thấp và rút lui để bảo lưu điểm.',
  'Dòng thời gian Phase 1: bom 3:40, 3:23 → bóng 3:06; bom 2:35, 2:15 → bóng 1:59; bom 1:30, 1:12 → bóng 0:55 (xem thẻ Dòng thời gian Phase 1). Choáng Shiro lúc nào là đổi làn ngay lúc đó.',
  'Bài đánh nhanh: giết Shiro trước khi bom lên 4 quả ×2 để còn thời gian bào Kuro — Koharu hồi cả đội mà không cần tank; đổi lại dính RNG bom xấu là mất lượt.'],
  ro:{'Aris (Armed)':'DPS đạn xanh chủ lực Đô thị, đi cùng Kei.','Kei':'Hào quang hỗ trợ tối ưu cho Aris (Armed).','Wakamo':'DPS đạn xanh chủ lực Trong nhà.','Yuuka (Track)':'Khiên dày chống đàn quạ + kéo đội vào vùng an toàn.','Hoshino (Armed)':'Đặt vật cản dội bóng; Torment cần ≥ 96.000 HP vật cản để bật kép.','Airi':'Làm chậm Kuro cho boss tự đâm xe; Lv1 cũng dùng được ở đội dọn cuối.','Shizuko':'Đặt vật cản bật bóng, canh đúng vòng cảnh báo.','Serina':'Kéo chủ lực mỏng vào vùng an toàn sau Slot 2 ở Phase 2.'}},
 Perorodzilla:{fl:['Vòng lặp cố định theo đồng hồ: Gọi Peroro → Laser → Aqua Ball → Hút Peroro (Đợt 1) → Gọi Peroro → Laser → Aqua Ball → Hút Peroro (Đợt 2) → Tia nhiệt 300% toàn sân.',
  'Peroro bất tử, truyền 100% sát thương sang boss: AoE kèm giảm DEF/xuyên DEF là sát thương chính.',
  'Laser giảm 9.999 DEF: bắt buộc giải debuff (Kanoe, Natsu, Reisa tự giải; Mari, Chinatsu, Rumi giải hộ) hoặc dùng vật triệu hồi của Hifumi làm mồi.',
  'Săn Shiny (Insane+): hạ con phát sáng đúng lúc nó vào tâm cụm Peroro, vụ nổ chuẩn 200.000–350.000 truyền hết lên boss.',
  'Bơm Groggy bằng đội phụ rồi rút lui — chỉ Forfeit sau khi boss hút xong. Groggy đầy: choáng 20 giây + 5 Small Peroro DEF 2.000, tung ít nhất 2 EX.',
  'ATG đầy là tia nhiệt 300% ATK cả đội, không né được: cấp khiên trước. Lunatic: hỗ trợ giáp xanh (Kayoko (New Year)) dễ gục, hạn chế mang vào đội đánh dài.'],
  ro:{'Makoto (Swimsuit)':'DPS đạn xanh chính khi đánh trong nhà.','Hoshino (Armed)':'DPS đạn xanh chính khi đánh ngoài trời.','Kanoe':'Tự giải debuff bằng EX.','Natsu':'Giải debuff laser.','Mari':'Khiên + giải 1 debuff cho Tank.','Reisa':'Tank tự giải debuff bằng EX.','Hifumi':'Peroro triệu hồi làm mồi hứng laser.'}},
 Goz:{fl:['Phase 1: đoàn tàu Scream Rider lao qua (1.200% ATK) và thả lính: né bằng EX dời cả đội.',
  'Học sinh có khiên chỉ nhận 25% damage (Insane+ 50%), còn hồi máu bị giảm 50–90%: khiên là cách trụ chính.',
  'Phase 2: Goz tách 2 phân thân. Đứng trong vùng đèn của Goz thật; phân thân có lá bài màu đỏ. Dùng Focus Fire để đánh đúng con thật.',
  'Magical Coin Hats: dời đội vào hàng mũ có xu, sai hàng là 800% kèm đẩy lùi và choáng 5 giây.',
  'Goz Crit RES cao: ưu tiên DPS không phụ thuộc chí mạng.'],
  ro:{'Aris (Armed)':'DPS đạn xanh chính.','Kei':'Hỗ trợ đạn xanh, giáp xanh ngọc.','Yuuka (Track)':'Vừa dời cả đội né tàu vừa cấp khiên.','Kayoko (New Year)':'Tăng hiệu quả đạn xanh.',
  'Kisaki':'Tăng damage EX cho Aris (Armed).','Nagisa (Swimsuit)':'Tăng Crit DMG lớn; Cost Overload cho EX của DPS dùng sớm hơn.'}},
 Kurokage:{fl:['Tránh dấu con mắt dưới sàn và lãnh địa boss: uy áp bào máu, từ 50% trở lên là hỗn loạn, bắn đồng đội.',
  'Hồi vượt máu để trừ uy áp (độ khó càng cao phần trừ càng ít). Đòn của Kurokage xuyên khiên nên khiên vô dụng.',
  'Nhắm EX AoE trúng nhiều mảnh Myouki (chỉ hiện khi đang nhắm EX) để nạp thanh choáng.',
  'Boss choáng: cả đội đạt tỉ lệ chí mạng tối đa, dồn EX lúc này.',
  'Diệt hóa thân hồng trước khi nó lao vào và tự nổ. Từ Insane, mỗi lần có người rút lui boss mạnh lên nhiều.'],
  ro:{'Hanako (Swimsuit)':'DPS đạn tím AoE, EX rẻ và nhiều lượt.','Sena (Casual)':'Healer hồi liên tục cả đội.','Atsuko':'Healer hồi liên tục cả đội.','Koharu':'Healer hồi liên tục cả đội.'}},
 Yesod:{fl:['Phase 1: boss giảm 99% damage nhận. Phá đèn từng cái một bằng đòn đơn mục tiêu, không dùng AoE. Một học sinh phá 2 đèn trong 2 giây là xóa đội.',
  'Đọc tay Yesod: tay phải giơ (đỏ) thì chừa 1 đèn đỏ, phá Xanh > Đỏ > Xanh > Đỏ > Xanh; tay trái giơ thì ngược lại; ngực mở thì không chừa đèn.',
  'Chặn đúng màu thì chỉ nhận damage nhỏ và Striker +100% hồi cost. Mỗi đèn phá +1 Analysis Level (tối đa 5); chặn sai là reset về 0.',
  'Xả EX đạn tím khi đủ Analysis 5 và vừa chặn đòn. Insane+: đèn dấu reset phá đầu, đèn dấu X phá cuối.',
  'Phase 2: CC cột trái để nó tự gây damage, phá cột phải để tay phải nhận +1.000% damage; Focus Fire cho drone sao chép buff.'],
  ro:{'Mika (Swimsuit)':'DPS đạn tím đơn mục tiêu.','Hanako (Swimsuit)':'EX rẻ, xoay vòng phá đèn (phá đèn giảm 50% cost EX kế tiếp).','Suzumi (Magical)':'Buff cho drone sao chép ở phase 2.'}},
 Drum:{fl:['Lịch Global dự đoán 12–19/01/2027 (chưa patch notes): Đô thị, 2 phase, giáp xanh + giáp đỏ theo bộ phận.',
  'Phase 1: phá Vỏ tàu (giáp đỏ) bằng đạn đỏ đánh thường/NS, hai Càng (giáp xanh) bằng EX đạn xanh; phá đủ 3 bộ phận thì boss nhận thêm 50% damage (Insane+ 300%).',
  'Bảng điều khiển: giải Adhesive Fluid để né đòn Càng — trúng là choáng 20 giây, né thành công mở cửa sổ đánh Càng 20 giây. Niko là người giải Phase 1.',
  'Phase 2: thân giáp xanh, chỉ Càng phải giáp đỏ (DEF 2.000, Torment/Lunatic buff +400% lên 10.000). Giải thùng phuy ở 3 stack bằng Erika để lấy buff ATK/tốc đánh.',
  'Counter Claw tích lũy damage: kích hoạt cần cẩu biến tích lũy thành True damage + Groggy 20 giây; không ngắt kịp thì damage dội vào đội, còn tối thiểu 2 HP.',
  'Từ Insane tránh Striker giáp vàng; đội theo độ khó bấm nút Đội độ khó, mượn Haruka (Dress) UE4 hoặc Erika.'],
  ro:{'Niko':'Giải bảng điều khiển Phase 1 + buff EX damage.','Aris (Armed)':'DPS đạn xanh chính, đánh Càng cả hai phase.','Kurumi':'Tank chắn Crab Bubbles.','Iroha (Swimsuit)':'DPS đạn đỏ: Phase 1 Vỏ tàu, Phase 2 Càng.','Rio':'Chép EX + buff ATK.','Ibuki (Swimsuit)':'Buff Crit DMG hai attacker, ~97% usage JP mùa 93.','Otogi':'DPS đạn đỏ phá Vỏ tàu.','Haruka (Dress)':'DPS đạn đỏ Phase 2, EX bỏ qua DEF đánh Càng phải — nên mượn UE4.','Erika':'Giải 3 stack thùng phuy Phase 2 — nên mượn nếu tự có Haruka.','Izuna (Swimsuit)':'Đánh thường nạp cần cẩu Phase 2.','Yuzu (Armed)':'Giảm nửa cost, buff ATK luân phiên (Torment meta).','Hoshino (Swimsuit)':'Buff ATK + hiệu quả đạn đỏ Phase 2.','Seia (Swimsuit)':'Buff EX damage + heal NS.','Himari':'Khung clear phổ thông Phase 1, không phải meta mùa 93.','Nagisa (Swimsuit)':'Buff Crit DMG khung phổ thông/Extreme.'}},
 Set:{fl:['Xếp đội: DPS gây damage bằng đánh thường / Normal Skill (EX bị giảm 80%), cùng healer AoE hồi liên tục và 1 người hồi cột bằng EX.',
  'Dồn DPS về một phía sân. Sét luôn đánh cột còn nhiều máu nhất: hồi đầy cột phía bên kia bằng EX để sét không trúng người mình (−70% damage 40 giây).',
  'Mỗi lần Arrow Through a Moment gọi cầu đỏ: phá bằng EX trước khi nó bay tới Set (phá được thì cả nhóm +30% damage).',
  'Kéo thanh sét về 0 để có cầu xanh (+30% damage cả đội). Giữ máu cả đội vì ATG từ 66% boss đánh mạnh thêm 80%.',
  'ATG đầy: Thunder Spear of Rage rồi boss choáng 24 giây, cả trận chỉ 1 lần. Xả toàn bộ buff vào lúc này.'],
  ro:{'Kokona':'Healer đơn mục tiêu số 1: EX hồi đầy cột ngay; giáp xanh hợp từ tầng 50.','Hoshino (Swimsuit)':'Buff ATK vùng và hiệu quả đạn đỏ (mùa giáp đỏ).',
  'Suzumi (Magical)':'Buff ATK và Basics Proficiency (đánh thường, Normal Skill) đúng thứ Set nhận đủ damage.','Shiroko (Swimsuit)':'Sub skill Cost Recovery, giảm DEF, phá cầu đỏ bằng EX.'}},
 Chokmah:{fl:['Mang người gây DoT (Chill, Burn, Poison…) để kéo thanh Reactor xuống, giúp boss nhận nhiều sát thương và dễ chí mạng hơn.',
  'Dùng Reijo trước khi gắn Chill/Poison để tăng mạnh sát thương DoT.',
  'Đặt vật cản (Cover) chắn trước đội hình: vật cản chặn hoàn toàn đòn đánh chí mạng của Chokmah.',
  'Khi máy bắn đá (Ballista) xuất hiện phía sau đội, dùng skill EX phá ngay (đòn thường không trúng).',
  'Phá xong Ballista: Chokmah bị trói, cả đội chắc chắn chí mạng và hồi nhiều Cost — dồn toàn bộ buff và EX vào lúc này.'],
  ro:{'Saori (Swimsuit)':'Gây Chill diện rộng kéo thanh Reactor (gần như bắt buộc ở mùa giáp xanh).','Reijo':'EX tăng damage Chill/Poison (dùng trước khi gắn DoT) + SS tăng hồi Cost.',
   'Hoshino (Armed)':'Đặt vật cản chặn đòn cho cả đội (dạng tank).','Kirino (Swimsuit)':'Đặt vật cản từ slot Special (nhiều tầng).','Shiroko*Terror':'DPS đạn xanh chính ở mùa giáp xanh.','Neru (School)':'DPS đạn vàng chính ở mùa giáp vàng.'}},
 Tiphareth:{fl:['Mang tank có kỹ năng di chuyển để dời đội giữa Lõi trái và Lõi phải.',
  'Khi Lõi trái thả bom dính lên người tầm bắn ngắn nhất: dời người đó về phía Lõi trái để bom nổ dọn sạch lính.',
  'Khi Lõi giữa khóa mục tiêu lên 1 học sinh: dời người đó sang Lõi trái hoặc Lõi phải để chuyển sát thương sang lõi.',
  'Khi Lõi phải chuẩn bị phóng tên lửa: bật khiên cả đội trước lúc chạm để phản sát thương.',
  'Mang đủ cả DPS AoE (dọn lính) lẫn DPS đơn mục tiêu (dồn boss) đúng hệ đạn của mùa.'],
  ro:{'Aoba':'Tank di chuyển giáp đỏ, hợp nhất cho Tiphareth.','Yuuka (Track)':'Vừa dời đội né đòn/chạy lõi vừa cấp khiên cả đội phản tên lửa.',
   'Nozomi':'DPS đạn tím đơn mục tiêu hàng đầu cho mùa giáp tím.','Mika':'DPS đạn vàng đơn mục tiêu chính cho mùa giáp vàng.',
   'Saori (Dress)':'DPS AoE đạn tím rất mạnh ở mùa giáp tím.','Erina':'Cấp khiên và buff ATK cho Tiphareth.'}}};
// guide(b), the long right-hand column of the old boss page, was removed 06/12/2026: its parts now open from the boss page
// (bxFlow popup = matchup + battle flow from GUIDE.fl, avatar labels = GUIDE.ro, the "must" checklist = the red cards)
// ===== pkgK: Stats + suggested teams for the bosses that had none (audit 14: Stats 3/18, teams 9/18).
// Stats cross-checked 01/01/2027 against at least two public databases per boss (HP/ATK by difficulty;
// FRR = last floor of each block, both armor seasons). Teams: raid usage JP 29/12/2026 where the boss
// has usage data, otherwise community guides; FRR teams are the 4+2 core of the real 6+4 formation.
// Students not yet on Global are named in the team label. Unverified points are in _TEAM_NOTES.md.
const BXK={
 Drum:{op:['Niko','Ibuki (Swimsuit)','Aris (Armed)','Rio','Iroha (Swimsuit)']},
 Binah:{stb:[['Normal','300.000','1.500'],['Hard','800.000','1.800'],['Very Hard','1.100.000','3.000'],['Hardcore','2.000.000','4.000'],['Extreme','4.500.000','8.000'],['Insane','7.700.000','20.000'],['Torment','23.000.000','30.000'],['Lunatic','50.000.000','30.000']]},
 Chesed:{stb:[['Normal','80.000','10'],['Hard','311.000','10'],['Very Hard','504.000','10'],['Hardcore','780.000','10'],['Extreme','3.400.000','10'],['Insane','6.400.000','10'],['Torment','21.000.000','10']],
  st:'ATK 10 là của chính Chesed: boss gần như không tự đánh, sát thương đến từ lính/drone/Goliath và đòn ATG.'},
 Hod:{stb:[['Normal','80.000','700'],['Hard','125.000','1.050'],['Very Hard','300.000','1.575'],['Hardcore','480.000','2.363'],['Extreme','1.600.000','3.300'],['Insane','2.800.000','6.435'],['Torment','18.000.000','7.000'],['Lunatic','75.000.000','7.500']]},
 Hovercraft:{stbh:['Wakamo','Hovercraft'],
  stbm:[['Normal','30.000','350','100.000','380'],['Hard','100.000','700','300.000','760'],['Very Hard','500.000','1.200','1.000.000','900'],['Hardcore','1.250.000','2.500','2.000.000','1.150'],['Extreme','5.000.000','4.500','8.500.000','2.300'],['Insane','12.500.000','10.000','18.000.000','5.500'],['Torment','20.000.000','14.000','32.000.000','5.900'],['Lunatic','75.000.000','17.000','100.000.000','6.900']],
  team:['Đội mẫu Torment, ngoài trời, giáp vàng (thường đánh 2 đội)',['Neru (School)','Fubuki','Hifumi','Eimi'],['Fuuka (New Year)','Himari']],
  op:['Hifumi','Fuuka (New Year)','Himari','Neru (School)']},
 Kaiten:{stbh:['Kaitengers','KAITEN'],
  stbm:[['Normal','120.000','—','200.000','600'],['Hard','250.000','—','450.000','1.500'],['Very Hard','500.000','—','1.000.000','2.000'],['Hardcore','1.300.000','—','1.700.000','2.500'],['Extreme','5.000.000','—','7.500.000','3.500'],['Insane','6.000.000','—','10.000.000','8.750'],['Torment','40.000.000','—','30.000.000','16.000'],['Lunatic','230.000.000','—','120.000.000','16.000']],
  st:'Phase 1 năm Kaitengers chung một thanh HP, ATK mỗi con khác nhau nên không ghi một số.'},
 Hieronymus:{stb:[['Normal','400.000','500'],['Hard','900.000','900'],['Very Hard','1.350.000','1.400'],['Hardcore','2.500.000','2.300'],['Extreme','6.000.000','4.650'],['Insane','24.000.000','10.000'],['Torment','42.000.000','12.500'],['Lunatic','280.000.000','12.500']],
  st:'Ống thánh vật có HP riêng: Extreme 35.000, Torment ống xanh 44.000 / ống tím 60.000, Lunatic 52.000–100.000.'},
 Gregorius:{stb:[['Normal','1.000.000','150'],['Hard','3.000.000','250'],['Very Hard','6.000.000','400'],['Hardcore','10.000.000','550'],['Extreme','40.000.000','950'],['Insane','140.000.000','3.000'],['Torment','220.000.000','5.000'],['Lunatic','1.250.000.000','5.500']]},
 Geburah:{stb:[['Normal','400.000','1.000'],['Hard','600.000','1.700'],['Very Hard','1.400.000','2.500'],['Hardcore','6.000.000','3.800'],['Extreme','26.000.000','6.000'],['Insane','87.000.000','12.000'],['Torment','134.000.000','18.000'],['Lunatic','175.000.000','23.500']]},
 Nightmare:{stbh:['Monkey ×2','Core'],
  stbm:[['Normal','50.000','200','200.000','200'],['Hard','75.000','300','350.000','300'],['Very Hard','200.000','500','800.000','500'],['Hardcore','350.000','800','2.400.000','800'],['Extreme','1.000.000','1.300','4.800.000','1.300'],['Insane','5.000.000','4.500','50.000.000','4.500'],['Torment','15.000.000','6.000','120.000.000','6.000'],['Lunatic','25.000.000','18.000','240.000.000','18.000']],
  st:'Monkey ra hai đợt nên HP thật phải đánh cao hơn HP hiển thị. ATK chưa đối chiếu được nguồn thứ hai.',
  team:['Đội mẫu Torment phase 1, giáp đỏ (dự đoán Global 02/2027)',['Hifumi (Racing)','Hina (Dress)','Hoshino (Armed)','Hoshino (Swimsuit)'],['Nagisa (Swimsuit)','Ibuki (Swimsuit)']],
  op:['Hoshino (Swimsuit)','Ibuki (Swimsuit)','Nagisa (Swimsuit)','Hina (Dress)','Hifumi (Racing)']},
 /* kuro1: GA đô thị 3 giáp (đỏ + xanh tới Torment, tím chỉ Insane) — đội theo giáp,
    chỉ DPS core phải đúng đạn khắc giáp, support/heal lệch màu là bình thường */
 Shiro:{team:['Đội mẫu Torment 1 lượt · Giáp xanh',['Hare (Camp)','Hoshino (Armed)','Aris (Armed)','Kayoko (New Year)'],['Kisaki','Nagisa (Swimsuit)']],
  op:['Aris (Armed)','Hoshino (Armed)','Kayoko (New Year)','Hare (Camp)','Nagisa (Swimsuit)'],
  teamsLab:'Đội theo giáp',
  teams:[
   ['Giáp đỏ · Insane 1 lượt · đội thật đã clear',['Iroha (Swimsuit)','Hoshino (Armed)','Hoshino (Swimsuit)','Aru (Dress)'],['Ibuki (Swimsuit)','Rio'],'EX mở đầu: Rio → Hoshino (Swimsuit) → Ibuki (Swimsuit) → Iroha (Swimsuit) → Hoshino (Armed); Aru (Dress) ngoài vòng mở đầu. Không mượn ai. DPS core đạn đỏ là Iroha (Swimsuit) và Hoshino (Swimsuit); support lệch màu đạn vẫn giữ vì buff mạnh.'],
   ['Giáp đỏ · Insane phổ thông',['Hoshino (Swimsuit)','Hoshino (Armed)','Iroha (Swimsuit)','Seia (Swimsuit)'],['Shiroko (Swimsuit)','Nagisa (Swimsuit)'],'Đội phổ thông không nhắm đua điểm; chưa có thứ tự EX mở đầu kiểm chứng nên trang không ghi cứng. Thiếu dealer đạn đỏ thì mượn Iroha (Swimsuit) UE3 trở lên; đã có dealer đánh Torment thì cân nhắc mượn Hoshino (Armed).'],
   ['Giáp đỏ · Torment 1 lượt ổn định',['Aru (Dress)','Hoshino (Armed)','Hoshino (Swimsuit)','Iroha (Swimsuit)'],['Rio','Kisaki'],'EX mở đầu: Hoshino (Swimsuit) → Rio → Kisaki → Aru (Dress) → Iroha (Swimsuit); Hoshino (Armed) ngoài vòng mở đầu. Mốc tham khảo khoảng 40,0 triệu điểm, ổn định hơn đội tốc độ dưới đây.'],
   ['Giáp đỏ · Torment 1 lượt tốc độ',['Iroha (Swimsuit)','Hoshino (Armed)','Hoshino (Swimsuit)','Rio (Armed)'],['Nagisa (Swimsuit)','Kisaki'],'EX mở đầu: Hoshino (Armed) → Hoshino (Swimsuit) → Nagisa (Swimsuit) → Rio (Armed) → Iroha (Swimsuit); Kisaki ngoài vòng mở đầu. Đầu tư cao, khó thao tác. Có biến thể thay Hoshino (Armed) bằng Yuuka (Track) — là biến thể riêng, không trộn hai đội.'],
   ['Giáp xanh · Insane 1 lượt meta tốc độ',['Aris (Armed)','Kei','Shun','Seia (Swimsuit)'],['Shiroko (Swimsuit)','Nagisa (Swimsuit)'],'Thay thế: Shun ↔ Shun (Swimsuit), Seia (Swimsuit) ↔ Kokoro, Shiroko (Swimsuit) ↔ Michiru (Dress). Thứ tự EX các đội mẫu chưa thống nhất nên trang không ghi cứng một thứ tự duy nhất.'],
   ['Giáp xanh · Insane 1 lượt ổn định · đội thật đã clear',['Aris (Armed)','Hoshino (Armed)','Kurumi','Kayoko (New Year)'],['Nagisa (Swimsuit)','Kisaki'],'Aris (Armed) là học sinh mượn. EX mở đầu: Hoshino (Armed) → Kurumi → Nagisa (Swimsuit) → Kayoko (New Year) → Aris (Armed); Kisaki ngoài vòng mở đầu. Hai tank chắn bóng nên chắc tay, không gọi là meta tốc độ.'],
   ['Giáp xanh · Torment 1 lượt phổ thông (đội ở cột trái)',['Hare (Camp)','Hoshino (Armed)','Aris (Armed)','Kayoko (New Year)'],['Kisaki','Nagisa (Swimsuit)'],'Thao tác rút gọn: Aris (Armed) nạp đạn → Hoshino (Armed) đặt vật cản → Aris (Armed) nạp tiếp → Kayoko (New Year) → Hare (Camp) → Nagisa (Swimsuit) buff Aris (Armed) → Hoshino (Armed) phản bóng → Kisaki → Aris (Armed) xả EX. Thẻ mở đầu ở cột trái là 5 thẻ đầu rút gọn của chuỗi này. Meta điểm cao nhất dùng 2 lượt ở mục dưới.'],
   ['Giáp xanh · Torment meta 2 lượt (lượt 1)',['Aris (Armed)','Seia (Swimsuit)','Hare (Camp)','Kei'],['Nagisa (Swimsuit)','Shiroko (Swimsuit)'],'Lượt 1 dùng Aris (Armed) mượn; lượt 2 dùng Aris (Armed) của nhà — hai lượt cùng một học sinh nên phải mượn thêm một Aris (Armed). Có biến thể khác ở lượt 1 và vị trí Aris (Armed) mượn, trang không gộp hai biến thể.'],
   ['Giáp xanh · Torment meta 2 lượt (lượt 2)',['Aris (Armed)','Kayoko (New Year)','Kokoro','Cherino'],['Ako','Himari'],'Lượt 2 kết thúc bằng Aris (Armed) của nhà. Mốc tham khảo hai lượt khoảng 40,1 triệu điểm; không dựng được 2 lượt thì dùng đội Torment 1 lượt phổ thông ở trên.'],
   ['Giáp tím · Insane 1 lượt meta (chỉ Insane)',['Hare (Camp)','Mika (Swimsuit)','Shun (Swimsuit)','Seia (Swimsuit)'],['Michiru (Dress)','Nagisa (Swimsuit)'],'EX mở đầu: Mika (Swimsuit) → Nagisa (Swimsuit) → Hare (Camp) → Seia (Swimsuit), Mika (Swimsuit) bắn 2+2. Thay thế: Shun (Swimsuit) → Shun, Seia (Swimsuit) → Kokoro (nhanh hơn, kém ổn định), Michiru (Dress) → Shiroko (Swimsuit).'],
   ['Giáp tím · Insane 1 lượt ổn định · đội thật đã clear (chỉ Insane)',['Mika (Swimsuit)','Seia (Swimsuit)','Yuuka (Track)','Hikari'],['Nagisa (Swimsuit)','Kokona'],'Mika (Swimsuit) là học sinh mượn. EX mở đầu: Yuuka (Track) → Hikari → Nagisa (Swimsuit) → Seia (Swimsuit) → Mika (Swimsuit); Kokona ngoài vòng mở đầu. Yuuka (Track) kéo đội né bom/xe và cấp khiên nên chắc tay hơn đội meta.']]},
 Perorodzilla:{team:['Đội mẫu Torment, giáp gốc',['Kanoe','Kei','Makoto (Swimsuit)','Hare (Camp)'],['Kisaki','Nagisa (Swimsuit)']],
  op:['Hare (Camp)','Kei','Kisaki','Nagisa (Swimsuit)','Makoto (Swimsuit)']},
 Goz:{stb:[['Normal','300.000','1.200'],['Hard','945.000','1.500'],['Very Hard','2.100.000','2.000'],['Hardcore','3.150.000','2.500'],['Extreme','13.000.000','4.000'],['Insane','30.000.000','10.000'],['Torment','50.000.000','14.000'],['Lunatic','200.000.000','18.200']]},
 Kurokage:{stb:[['Normal','1.000.000','200'],['Hard','1.500.000','350'],['Very Hard','3.000.000','500'],['Hardcore','4.500.000','750'],['Extreme','18.000.000','1.250'],['Insane','46.000.000','4.500'],['Torment','70.000.000','8.000'],['Lunatic','159.600.000','11.200']],
  st:'ATK Lunatic chưa đối chiếu được nguồn thứ hai.',
  team:['Đội mẫu Torment, giáp tím, đô thị',['Hanako (Swimsuit)','Sena (Casual)','Atsuko','Aru (Dress)'],['Ako','Rio']],
  op:['Sena (Casual)','Aru (Dress)','Ako','Hanako (Swimsuit)','Rio']},
 Yesod:{stbh:['Thân','Tay ×2'],
  stbm:[['Normal','60.000','1.250','35.000','1.000'],['Hard','100.000','2.000','55.000','1.500'],['Very Hard','210.000','2.500','140.000','2.000'],['Hardcore','650.000','5.000','350.000','3.500'],['Extreme','3.000.000','9.000','900.000','9.000'],['Insane','7.500.000','16.000','3.600.000','16.000'],['Torment','36.000.000','24.000','9.000.000','24.000'],['Lunatic','60.000.000','37.500','20.000.000','37.500']],
  team:['Đội mẫu Torment phase 1, giáp tím',['Mika (Swimsuit)','Hanako (Swimsuit)','Seia (Swimsuit)','Kokona'],['Kisaki','Nagisa (Swimsuit)']],
  op:['Seia (Swimsuit)','Nagisa (Swimsuit)','Kisaki','Mika (Swimsuit)','Hanako (Swimsuit)']},
 Set:{stbh:['Giáp xanh','Giáp đỏ'],
  stbm:[['Tầng 24','4.100.000','2.104','8.400.000','2.104'],['Tầng 49','21.996.000','4.459','24.998.400','4.459'],['Tầng 74','58.325.000','16.796','83.486.000','16.796'],['Tầng 99','82.885.000','22.724','128.471.750','22.724'],['Tầng 124','179.760.000','47.840','278.628.000','47.840']],
  st:'HP/ATK ở tầng cuối mỗi khu, theo giáp của mùa.',
  team:['Lõi FRR giáp xanh (trận thật 6+4)',['Shiroko*Terror','Kei','Kayoko (New Year)','Kokona'],['Shiroko (Swimsuit)','Nagisa (Swimsuit)']],
  op:['Shiroko*Terror','Kei','Kayoko (New Year)','Shiroko (Swimsuit)','Nagisa (Swimsuit)']},
 Chokmah:{stbh:['Giáp xanh','Giáp vàng'],
  stbm:[['Tầng 24','4.261.334','2.191','4.261.334','2.191'],['Tầng 49','15.190.000','5.428','15.594.550','5.428'],['Tầng 74','65.038.735','10.772','69.347.642','10.772'],['Tầng 99','99.548.693','27.663','108.284.512','27.663'],['Tầng 124','216.140.000','58.240','235.395.292','58.240']],
  st:'HP/ATK ở tầng cuối mỗi khu, theo giáp của mùa. DEF 650, kháng chí mạng rất cao đầu trận.',
  team:['Lõi FRR giáp xanh (trận thật 6+4)',['Hoshino (Armed)','Saori (Swimsuit)','Aris (Armed)','Reijo'],['Kirino (Swimsuit)','Nagisa (Swimsuit)']],
  op:['Reijo','Saori (Swimsuit)','Kirino (Swimsuit)','Nagisa (Swimsuit)','Aris (Armed)']},
 Tiphareth:{stbh:['Giáp tím','Giáp vàng'],
  stbm:[['Tầng 24','2.963.475','318','2.963.475','318'],['Tầng 49','31.038.268','499','31.863.886','499'],['Tầng 74','111.611.926','3.147','119.011.797','3.147'],['Tầng 99','176.104.183','7.359','186.717.047','7.359'],['Tầng 124','454.086.685','13.498','435.016.417','13.498']],
  st:'HP/ATK ở tầng cuối mỗi khu, theo giáp của mùa.',
  team:['Lõi FRR giáp tím (trận thật 6+4)',['Aoba','Yuuka (Track)','Nozomi','Hikari'],['Kisaki','Nagisa (Swimsuit)']],
  op:['Yuuka (Track)','Hikari','Kisaki','Nagisa (Swimsuit)','Nozomi']}
};
BOSSES3.forEach(b=>{const x=BXK[b.n.split(' ')[0]];if(x)Object.assign(b,x);});
// ===== substitute suggestions (owner 05/12/2026): each key / sample-team / opening-card student the visitor doesn't own gets ONE
// owned student who does the same job. Order: the EX function tags (STAG: the card you play) > the other tags > same Striker /
// Special > higher tier. A DPS needs a DPS of the same ammo. Nobody with that job: "nên mượn". Inferred, so the line says so.
const ALTT={};[SSP,SS,S,A,BC].forEach((g,i)=>g.forEach(x=>{ALTT[x[0]]=5-i;}));
const TAGN={a:'buff ATK',c:'buff chí mạng',x:'buff damage EX',e:'buff hệ đạn',o:'cost',d:'giảm DEF boss',r:'giảm kháng chí mạng',
 h:'hồi máu',s:'khiên',t:'khiêu khích / CC',m:'dời đội',p:'giải debuff',y:'chép EX',k:'đẩy / kéo địch'};
const altDps=n=>{const s=STAT[n];return !!s&&(s.r==='A'||s.r2==='A');};
// the job of a student = its EX tags (without the DPS marks), or its other tags when the EX does nothing for the team
const altJob=n=>{const g=STAG[n];return g?[...(g.x.replace(/[19]/g,'')||g.o)]:[];};
function altOf(n,taken){const st=STAT[n],g=STAG[n]||{x:'',o:''},job=altJob(n),dps=altDps(n);let best=null,bs=0;
 for(const c in OWN){const cs=STAT[c];if(taken.has(c)||!cs)continue;const h=STAG[c]||{x:'',o:''};let sc;
  if(dps){if(!altDps(c)||cs.a!==st.a)continue;const f=(g.x.match(/[19]/)||[''])[0];sc=10+(cs.k===st.k?2:0)+(f&&h.x.includes(f)?2:0);}
  else if(job.length){sc=job.filter(t=>h.x.includes(t)).length*3+job.filter(t=>h.o.includes(t)).length*2;if(!sc)continue;
   sc+=[...g.o].filter(t=>(h.x+h.o).includes(t)).length+(st&&cs.k===st.k?1:0);}
  else{if(!st||cs.r!==st.r)continue;sc=3+(cs.k===st.k?1:0);}
  sc+=(ALTT[c]||0)*.5;if(sc>bs){bs=sc;best=c;}}
 return best;}
// label of the job: DPS + ammo, else the job tags, else (no tag: matched by role only) the role name, so the line says what it matched on
const altLab=n=>{const st=STAT[n];if(altDps(n)&&st&&AM[st.a])return 'DPS '+AM[st.a][1];const j=altJob(n);
 return j.length?j.slice(0,2).map(t=>TAGN[t]).join(', '):st&&RLV[st.r]?RLV[st.r]:'';};
function altLine(b){const all=[...new Set([...b.k,...(b.team?[...b.team[1],...b.team[2]]:[]),...(b.op||[])])],miss=all.filter(n=>!(n in OWN));
 if(!miss.length)return '';
 if(!Object.keys(OWN).length)return '<p class="sub">↳ Roster của bạn đang trống nên chưa gợi ý được em thay thế. Đánh dấu "Có" ở màn Roster để trang ghép theo roster của bạn.</p>';
 const taken=new Set(all);
 // each line = a normal chip row (.keys), so the suggested student's chip has exactly the size of the other chips on the card
 return miss.map(n=>{const a=altOf(n,taken),l=altLab(n);if(a)taken.add(a);
  return `<div class="keys alt"><span class="sub">↳ Thiếu ${n}${l?` (${l})`:''}: ${a?'thay bằng':'chưa có em làm được việc này, nên mượn'}</span>${a?nm(a):''}</div>`;}).join('')
  +'<p class="sub">Gợi ý theo chức năng skill, chưa kiểm chứng trong trận.</p>';}
// ===== CƠ CHẾ BOSS (redesign 06/12/2026, owner): one boss per page in 3 blocks, the screen fits one window.
//   .bxh boss (portrait, armor / ammo pills, terrain, time, phase line) · .bxm mechanic icon cards grouped Bắt buộc / Cẩn thận /
//   Mẹo, tap = popup with the owner's text (b.sk) · .bxt suggested team as avatars: owned bright, missing dim with a dashed ring.
//   Desktop: boss + team on the left, cards on the right (equal height, cards scroll inside); phone: boss, cards, team strip.
// BXI = skill icon for each b.sk entry, SAME ORDER as b.sk: 'X' = Icons/boss/<key>/SKILLICON_X.webp, 'e:X' = shared effect icon
//   Icons/boss/effects/X.webp, '' = the boss icon. Matched from SchaleDB + Blue Archive Wiki (06/12); a wrong picture = fix it here.
// Video / gif for one mechanic: add a 5th item to its b.sk entry, e.g. ['must','Name','text','counter','video/boss/Hod_cc.mp4']
//   (.mp4 / .webm = muted looping video, .gif / .webp / .png = picture). Loaded only when its popup opens; its card gets a ▶ mark.
// BF = tab (Tất cả / TA·GA / FRR), CUR = key of the boss shown; keyOf is read by later blocks too (bossAtk, lobby cards)
let BF='all',CUR=BOSSES3[0].n.split(' ')[0];
const keyOf=b=>b.n.split(' ')[0];
setScope(UM.all); /* allstu1b: sync saved scope+mode before first paint — here FSEL/OWN/BOSSES3/keyOf are all ready (uRender reads BOSSES3), no TDZ, no DOMContentLoaded wait */
const visible=()=>BOSSES3.filter(b=>BF==='all'||(BF==='frr')===!!b.v);
const BXI={Binah:['BINAH_EXSKILL02','BINAH_EXSKILL03','BINAH_EXSKILL01','BINAH_PASSIVESKILL01','e:Debuff_DEF'],
 Chesed:['CHESED_PASSIVESKILL01','CHESED_EXSKILL01','CHESED_EXSKILL02','CHESED_EXSKILL03',''],
 Hod:['HOD_PASSIVESKILL02','HOD_EXSKILL05','HOD_EXSKILL03','','HOD_PASSIVESKILL01'],
 Hovercraft:['WAKAMOSWIMSUIT_PASSIVE01','WAKAMOSWIMSUIT_PASSIVE02','WAKAMOSWIMSUIT_EXSKILL03','HOVERCRAFT_EXSKILL03','HOVERCRAFT_PASSIVE01'],
 Kaiten:['','KAITENFXMK0_PASSIVE02','KAITENFXMK0_EXSKILL03','KAITENFXMK0_EXSKILL02','KAITENFXMK0_EXSKILL04','KAITENFXMK0_PASSIVE01'],
 Hieronymus:['HIERONYMUS_EXSKILL05','HIERONYMUS_EXSKILL02','HIERONYMUS_EXSKILL04','HIERONYMUS_EXSKILL05','HIERONYMUS_EXSKILL05'],
 Gregorius:['EN0005_PASSIVESKILL01','EN0005_EXSKILL02','EN0005_EXSKILL03','EN0005_PASSIVESKILL04','EN0005_PASSIVESKILL02','EN0005_EXSKILL04'],
 Geburah:['EN0010_GROUND_PASSIVE01','EN0010_HEATER_PASSIVE01','EN0010_HEATER_PASSIVE02','EN0010_ICEPROP_PASSIVE01','e:CC_Frozen','EN0010_EXSKILL04'],
 Nightmare:['EN0023_EkibenDrone_Passive01','EN0023_Passive01','EN0023_Monkey_Passive01','EN0023_Monkey_Ex02','EN0023_Monkey_Ex01','EN0023_Core_Ex02','EN0023_Core_Passive01'],
 Shiro:['SHIROKURO_EXSKILL01','SHIROKURO_EXSKILL02','','e:Debuff_MoveSpeed','','','SHIROKURO_EXSKILL03','SHIROKURO_EXSKILL04','','SHIROKURO_PASSIVESKILL01',''],
 Perorodzilla:['PEROROZILLA_EXSKILL01','PEROROZILLA_EXSKILL03','','','PEROROZILLA_EXSKILL02','PEROROZILLA_EXSKILL04','PEROROZILLA_EXSKILL05','PEROROZILLA_PASSIVESKILL01',''],
 Goz:['GOZ_EXSKILL05','GOZ_PASSIVESKILL01','GOZ_EXSKILL02','GOZ_EXSKILL03','GOZ_EXSKILL04',''],
 Kurokage:['EN0006_PASSIVESKILL01','EN0006_PASSIVESKILL04','EN0006_PASSIVESKILL03','EN0006_EXSKILL03','EN0006_EXSKILL05','EN0006_EXSKILL04'],
 Yesod:['EN0013_Passive01','EN0013_EXSKILL01','EN0013_Passive02','EN0013_Insane_Passive01','EN0013_BlueCore_Passive01','EN0013_SupportDrone'],
 Drum:['EN0022_P1_PASSIVESKILL01','EN0022_1P_EXSKILL03','EN0022_P1_CONTROLLER_PASSIVESKILL01','EN0022_1P_EXSKILL01','EN0022_P2_STEELDRUM_PASSIVESKILL01','EN0022_2P_EXSKILL04','EN0022_P2_CRANE_PASSIVESKILL01','EN0022_COMMON_PASSIVESKILL01'],
 Set:['EN0008_Passive02','EN0008_Passive01','EN0008_EXSKILL02','EN0008_Passive03','EN0008_EXSKILL05','EN0008_EXSKILL04',''],
 Chokmah:['EN0009_PassiveSKILL01','EN0009_PassiveSKILL03','EN0009_Objext_A_PublicSKILL01','EN0009_EXSKILL01','EN0009_EXSKILL02','EN0009_PassiveSKILL02'],
 Tiphareth:['','EN0011_PassiveSKILL01_SubCore','EN0011_PassiveSKILL02_SubCore','EN0011_PassiveSKILL03_SubCore','EN0011_EXSKILL01']};
// BXL = boss profile under the mechanic grid (owner 06/12: fill the empty space with lore): [faction, origin, power, Fandom page].
// Written from the in-game intro / SPTF analysis quoted on bluearchive.fandom.com (06/12/2026); keep it to facts the wiki states.
const BXL={
 Binah:['Decagrammaton · Nhà tiên tri số 3','AI mang dáng rắn khổng lồ lai cá voi, bị bắt gặp ở sa mạc Abydos từ nhiều thập kỷ trước. Từng quấy phá công trường đường sắt của Saint Nephthys và đụng độ Kaiser PMC.','Đào xuyên lòng đất nên gần như không thể dò ra, dùng công nghệ "siêu khoa học" mà Kivotos hiện chưa tái tạo được. Mục đích của nó đến giờ vẫn chưa ai biết.','Binah'],
 Chesed:['Decagrammaton · Nhà tiên tri số 4','Vốn là hệ thống tự động của các nhà máy đạn dược bỏ hoang ở ngoại ô Millennium, bị Decagrammaton chiếm quyền.','Bản thân không mạnh nhưng bọc giáp ngoài rất dày. Nguy hiểm ở chỗ sản xuất quân robot không giới hạn: còn Chesed thì quân của Decagrammaton không bao giờ cạn.','Chesed'],
 Hod:['Decagrammaton · Nhà tiên tri số 8','Vốn là "Hub", AI mạng liên lạc của Millennium, lo lắp và sửa cáp ngầm từ thời lập trường nên hầu như không học sinh nào biết nó. Bị hack rồi tự xưng nhà tiên tri.','Đầu chứa bộ máy tính hiệu năng cao, thân như bạch tuộc khổng lồ. Dựng cột xâm thực ăn mòn môi trường để mở rộng lãnh thổ, muốn biến cả Kivotos thành địa bàn của nó.','Hod'],
 Hovercraft:['Wakamo (Swimsuit)','Wakamo bản đồ bơi cướp một tàu đệm khí; hình cá heo trên thân tàu cho thấy nó có thể thuộc Odyssey. Mẫu tàu dựa theo lớp Zubr ngoài đời thực.','Phase 2 Wakamo điều tàu nã tên lửa vào khu nghỉ dưỡng. Tàu gắn đủ loại vũ khí ở mũi, giữa tàu có radar di động.','Wakamo_(Hovercraft)'],
 Kaiten:['Kaitenger','Băng tội phạm bị truy nã ở Kivotos, được Momoka (Hội học sinh liên bang) nhờ Sensei xử lý. Cả nhóm nhại các đội siêu nhân tokusatsu.','5 Kaitenger ghép 5 robot phụ hình sushi lại thành robot khổng lồ KAITEN FX Mk.0.','Kaiten_FX_MK.0'],
 Hieronymus:['Communio Sanctorum','Thực thể lạ được tìm thấy dưới hầm mộ nhà thờ cổ của Trinity. Tin đồn nói đó là vật thí nghiệm của Gematria, tạo ra theo giáo lý cổ.','Hình người trùm áo choàng đỏ với 4 cánh tay gầy: 2 tay chắp nguyện, 2 tay cầm vũ khí. Cũng là boss ở cốt truyện chính Vol.3 Chương 3.','Hieronymus'],
 Gregorius:['Communio Sanctorum','Thiên thần nhân tạo, sản phẩm cuối trong chuỗi thí nghiệm Communio Sanctorum của Gematria, ở trong một ngôi đền ngầm bỏ hoang.','Nhạc trưởng không đầu (đầu là ngọn lửa xanh) vẫn đang chơi đàn organ; chưa ai biết điều gì chờ ở cuối bản nhạc. Bản Lunatic có 1,25 tỉ HP, boss đầu tiên vượt mốc 1 tỉ.','Gregorius'],
 Geburah:['Decagrammaton · Nhà tiên tri số 5','Sống ở vùng nước băng phía bắc (Red Winter). Có thể vốn là AI của tàu thăm dò không người lái thuộc một trung tâm nghiên cứu vùng cực.','Vẫn giữ khả năng lặn tự do dưới nước, mang nhiều vũ khí nâng cấp từ hệ phòng vệ cũ và ưa hoạt động ở nhiệt độ thấp.','Geburah'],
 Nightmare:['Library of Lore · Truyền thuyết thành hình','Một "Lore": tin đồn siêu nhiên hóa thành quái vật thật. Sinh ra từ nỗi khao khát quay lại quá khứ của học sinh Hyacinth, ngôi trường đã đóng cửa. Chuyến "tàu tốc hành đến Học viện Hyacinth" chen vào lịch tàu của Highlander, camera quanh đó tự tắt. Dựa trên truyền thuyết đô thị Nhật "Giấc mơ khỉ" (猿夢).','Bên trong các toa nối dài vô tận. Kéo phanh khẩn cấp sẽ gọi "nhân viên" ra: khỉ máy mặc đồng phục Highlander, mắt đỏ, nòng súng trong miệng. Người lái là khối thịt tím nhiều xúc tu với một con mắt lớn, dính liền đầu máy.','Nightmare_Train'],
 Shiro:['Slumpia','Công viên giải trí Slumpia đóng cửa vì khó khăn tài chính. Có tin đồn đến nửa đêm, búp bê và các trò chơi lại chạy và tấn công người.','Shiro là chuột trắng đứng trên quả bóng xiếc, ném bom in mặt hề; Kuro là quạ đen đội mũ chóp, cầm gậy phép. Thiết kế dựa theo Arona và Plana.','Shiro_and_Kuro'],
 Perorodzilla:['Library of Lore','Vật thể khổng lồ xuất hiện ở vùng biển gần D.U., mang hình thú bông Momo Friends từng chìm xuống biển.','Nhại Godzilla: tia Hyper Spiral Heat Vision mô phỏng Atomic Heat Beam, nhạc nền tên "Oxygen Destroyer" theo vũ khí từng hạ Godzilla.','Perorodzilla'],
 Goz:['Slumpia','Ảo thuật gia mèo của công viên bỏ hoang Slumpia, cùng nơi với Shiro &amp; Kuro.','Mũ chóp, kính một mắt, gậy phép. Phase 2 hóa ra nhiều bản sao: boss duy nhất bắt bạn phải nhìn kỹ để nhận ra Goz thật.','Goz'],
 Kurokage:['One Hundred Ghost Tales','"Myouki" (猫鬼) nghĩa là mèo quỷ. Xuất hiện trong truyện Hyakka Ryouran của Hyakkiyako và lên Total Assault ngay sau truyện.','Gây "Compulsion" tích dần lên học sinh; đủ 50% HP tối đa thì học sinh bị Confusion và quay sang bắn đồng đội.','Myouki_Kurokage'],
 Yesod:['Decagrammaton · tên theo Sephira thứ 9','Robot đứng yên khổng lồ với đôi tay dài quá khổ, vươn tới đập được cả tàu con thoi đang bay. SPTF chưa công bố phân tích.','Mắt tròn trên đầu bắn laser, 3 bánh xe dưới ngực quay liên tục để tạo năng lượng. Drone hỗ trợ bạn ở phase 2 do Rio chế tạo (hệ thống AMAS).','Yesod'],
 Drum:['Library of Lore','Cua khổng lồ ドラム缶ガニ ("cua thùng phuy"). Xuất hiện lần đầu trong truyện Lore Pursuit rồi lên Total Assault ngay sau đó.','Thân gắn container, thùng phuy làm bệ cho súng máy và đại bác, lưng cắm cả một con tàu container. Sang phase 2 đổi càng thành càng thép nhiều lớp. Boss Total Assault đầu tiên có 2 loại giáp.','Drumbarka'],
 Set:['Celestial Pantheon · Thần thoại cổ','Vị thần điều khiển sấm sét, được Underground Dweller triệu hồi. Trong cốt truyện chính, Set gắn với Asagiri Suou.','Bị Ban Đối sách Abydos, Ủy ban Kỷ luật Gehenna và Shittim Chest đánh bại ở sa mạc Abydos; trận Hoshino đấu Set gợi lại thần thoại Horus và Seth.','The_Fury_of_Set'],
 Chokmah:['Decagrammaton · Nhà tiên tri số 2','Sống ở núi lửa Hinnom thuộc Gehenna. Thực chất là AI dẫn đường của một tàu phụ trợ trôi dạt, bị Decagrammaton hack.','Dạng thường giống tuần dương hạm thời Thế chiến 2; dạng chiến đấu biến thành mecha kaiju rực lửa, dùng dung nham. Đổi hình dạng rất mạnh, và SPTF cho rằng dạng thứ 2 mới là mối nguy thật.','Chokmah'],
 Tiphareth:['Decagrammaton · Nhà tiên tri số 6','Vốn là kho hạt giống ở Bắc Cực do Red Winter thời trước xây, bị Decagrammaton hack. Red Winter hiện tại không biết mối liên hệ này.','Một trái tim khổng lồ được 3 drone nhện mang vũ khí khác nhau bảo vệ; phase 2 bắn laser cỡ lớn. Vẫn giữ mục đích gốc là canh giữ kho hạt giống.','Tiphareth']};
// profile block: faction on the title row, then origin and power, link to the wiki page it came from
const bxLore=k=>{const L=BXL[k];return !L?'':`<div class="bxlore"><div class="bxlh">Hồ sơ boss <small>${L[0]}</small></div>
 <p><b>Nguồn gốc.</b> ${L[1]}</p><p><b>Sức mạnh.</b> ${L[2]}</p>
</div>`;};
const bxIc=(k,i)=>{const s=(BXI[k]||[])[i];return !s?`BlueArchive_TA_GA_Bosses_HD/Boss_Icon/${k}.png`
 :s.startsWith('e:')?`Icons/boss/effects/${s.slice(2)}.webp`:`Icons/boss/${k}/SKILLICON_${s}.webp`;};
// icon missing -> the boss icon (.png, then .webp) -> empty square, so a card never shows a broken picture
function bxIcErr(el,k){const f=+(el.dataset.f||0);el.dataset.f=f+1;
 if(f===0)el.src=`BlueArchive_TA_GA_Bosses_HD/Boss_Icon/${k}.png`;else if(f===1)el.src=`BlueArchive_TA_GA_Bosses_HD/Boss_Icon/${k}.webp`;else el.style.visibility='hidden';}
const BXG=[['must','Bắt buộc'],['warn','Cẩn thận'],['tip','Mẹo']],BXC={must:'#e2456b',warn:'#ee8a1f',tip:'var(--sky)'};
const bxOrd=b=>BXG.flatMap(([c])=>b.sk.map((s,i)=>s[0]===c?i:-1).filter(i=>i>=0));   // card order on screen = popup ‹ › order
const bxOwn=n=>n in OWN&&rget(n).o!==0;   // = hasStu (defined further down, not readable yet when the pages are built)
const bxQ=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/"/g,'&quot;');
const bxMed=(s,zm)=>!s?'':/\.(mp4|webm)$/i.test(s)?`<video class="bxv" src="${s}" autoplay muted loop playsinline preload="none"></video>`
 :zm?`<img class="bxbg" src="${s}" alt="" aria-hidden="true"><img class="bxv bxzm" src="${s}" alt="" loading="lazy" draggable="false"><span class="bxzh">Cuộn hoặc chụm để phóng to · kéo để di chuyển</span><button type="button" class="bxzr" data-bxzr hidden aria-label="Đặt lại mức zoom">1×</button>`
 :`<img class="bxv" src="${s}" alt="" loading="lazy">`;
// zoom1: wheel / pinch zoom + drag pan for skill popup images (enabled per boss in bxSkill); the picture keeps its
// native aspect inside the frame, a blurred copy of itself fills the letterbox area behind it (.bxbg)
function bxZoomInit(img){const fr=img.parentElement;if(!fr)return;let z=1,tx=0,ty=0,ox=0,oy=0,w0=0,h0=0,fw=0,fh=0;
 const btn=fr.querySelector('.bxzr'),hint=fr.querySelector('.bxzh');
 const apply=()=>{if(w0*z<=fw)tx=(fw-w0*z)/2-ox;else tx=Math.min(-ox,Math.max(fw-w0*z-ox,tx));
  if(h0*z<=fh)ty=(fh-h0*z)/2-oy;else ty=Math.min(-oy,Math.max(fh-h0*z-oy,ty));
  img.style.transform=`translate(${tx}px,${ty}px) scale(${z})`;if(btn)btn.hidden=z<=1.02;};
 const fit=()=>{fw=fr.clientWidth;fh=fr.clientHeight;const iw=img.naturalWidth,ih=img.naturalHeight;if(!fw||!iw)return;
  const sc=Math.min(fw/iw,fh/ih);w0=iw*sc;h0=ih*sc;ox=(fw-w0)/2;oy=(fh-h0)/2;
  img.style.width=w0+'px';img.style.height=h0+'px';img.style.left=ox+'px';img.style.top=oy+'px';apply();};
 const zoomAt=(cx,cy,nz)=>{const px=(cx-ox-tx)/z,py=(cy-oy-ty)/z;z=Math.min(4,Math.max(1,nz));tx=cx-ox-px*z;ty=cy-oy-py*z;apply();if(hint)hint.classList.add('off');};
 img._bxzReset=()=>{z=1;tx=0;ty=0;apply();};
 img.addEventListener('wheel',e=>{e.preventDefault();const r=fr.getBoundingClientRect();zoomAt(e.clientX-r.left,e.clientY-r.top,z*Math.exp(-e.deltaY*0.0016));},{passive:false});
 img.addEventListener('dblclick',e=>{const r=fr.getBoundingClientRect();if(z>1.05)img._bxzReset();else zoomAt(e.clientX-r.left,e.clientY-r.top,2.5);});
 const pts=new Map();let ld=null,pl=null;
 img.addEventListener('pointerdown',e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});try{img.setPointerCapture(e.pointerId);}catch(_){}
  if(pts.size===1){ld={x:e.clientX,y:e.clientY};img.classList.add('grab');}
  if(pts.size===2){const a=[...pts.values()];pl={d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};}});
 img.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===1&&ld){tx+=e.clientX-ld.x;ty+=e.clientY-ld.y;ld={x:e.clientX,y:e.clientY};apply();}
  else if(pts.size===2&&pl){const a=[...pts.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),mx=(a[0].x+a[1].x)/2,my=(a[0].y+a[1].y)/2,r=fr.getBoundingClientRect();
   tx+=mx-pl.x;ty+=my-pl.y;zoomAt(mx-r.left,my-r.top,z*(d/Math.max(1,pl.d)));pl={d,x:mx,y:my};}});
 const up=e=>{pts.delete(e.pointerId);if(!pts.size){ld=null;img.classList.remove('grab');}if(pts.size<2)pl=null;if(pts.size===1){const a=[...pts.values()][0];ld={x:a.x,y:a.y};}};
 img.addEventListener('pointerup',up);img.addEventListener('pointercancel',up);
 if(img.complete&&img.naturalWidth)fit();else img.addEventListener('load',fit,{once:true});}
// avatar: owned = bright, missing = grey + dashed ring; i = opening-card number (cards 4-5 dashed: Global may allow only 3)
const bxAv=(n,lab,i)=>{const o=bxOwn(n)&&!futOf(n),full=n+(lab?' · '+lab:'')+(futOf(n)?' · '+futLab(n):o?'':' · chưa có');
 /* tip1: the floating label is one short clause; the full role note stays in aria-label, and the old
    title= twin of data-tip is gone so hover never stacks two tooltips */
 const tip=bxQ(n+(lab?' · '+lab.split('. ')[0].replace(/\.$/,''):'')+(futOf(n)?' · '+futLab(n):o?'':' · chưa có'));
 return `<span class="bxa${o?'':' no'}" data-stu="${n}" data-tip="${tip}" role="button" tabindex="0" aria-label="${bxQ(full)}">${i!=null?`<b class="bxo${i>2?' x':''}">${i+1}</b>`:''}<span class="bxavw">${avImg(n,'bxav')}</span></span>`;};
// EX opening cards: always 5 slots (Sensei 31/12); a boss with fewer
// opening cards pads with EMPTY slots, never invented students. The
// bottom strip is the student's ammo colour (TYPE token), not fixed.
const bxEx=(n,i)=>{if(!n)return `<span class="bxex empty" aria-label="Slot ${i+1} trống"><b class="bxo">${i+1}</b><span class="bxexw"><span class="bxempty">EMPTY</span></span></span>`;
 const o=bxOwn(n)&&!futOf(n),st=STAT[n],ammo=st&&TYPE[st.a]?TYPE[st.a][2]:'var(--son)';
 return `<span class="bxex${o?'':' no'}" data-stu="${n}" data-tip="${bxQ(n+(futOf(n)?' · '+futLab(n):o?'':' · chưa có'))}" role="button" tabindex="0" aria-label="${bxQ(n+(futOf(n)?' · '+futLab(n):''))}" style="--ammo:${ammo}"><b class="bxo">${i+1}</b><span class="bxexw">${avImg(n,'bxav')}</span></span>`;};
/* pkgB: armor of the season that is open (or next) for this boss, from
   data/live.js — GA rotates 3 armors per season, the static b.a is only
   the boss's usual armor. Torment split is only stated where the page's
   own schedule notes already record it (Shiro, Geburah). */
const BXTOR={Shiro:'giáp đỏ + giáp xanh tới Torment, giáp tím chỉ Insane',
 Geburah:'giáp xanh + giáp đỏ tới Torment, giáp vàng chỉ Insane'};
const bxSeason=b=>{const R=window.LIVE&&window.LIVE.d&&window.LIVE.d.raids;if(!R)return null;
 const k=keyOf(b),now=new Date();
 const L=R.filter(r=>BOSS_KEYS.find(x=>r.b.toLowerCase().startsWith(x.toLowerCase()))===k)
  .map(r=>({...r,S:new Date(r.s),E:new Date(r.e),a:r.a.filter(x=>AR[x])})).filter(r=>r.a.length)
  .sort((x,y)=>x.S-y.S);
 return L.find(r=>r.S<=now&&now<=r.E)||L.find(r=>r.S>now)||null;};
const bxArm=b=>{const r=bxSeason(b);return r?r.a:b.a;};
const bxSeasonLine=b=>{const r=bxSeason(b);if(!r)return '';
 const now=new Date(),on=r.S<=now&&now<=r.E;
 const dd=d=>d.toLocaleDateString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',day:'2-digit',month:'2-digit'});
 return `<p class="bxs bxseason">${r.m} ${on?'đang mở':'sắp mở'} ${dd(r.S)} → ${dd(r.E)}: ${r.a.map(a=>AR[a][1].toLowerCase()).join(' + ')}${BXTOR[keyOf(b)]?' ('+BXTOR[keyOf(b)]+')':r.a.length>1?' (giáp Torment chưa ghi rõ trong dữ liệu trang)':''}. Mang DPS theo đạn khắc giáp của mùa này.</p>`;};
// armor / ammo pills = the same .lpill buttons as pills() (one click listener opens the matchup popup); pills() itself reads
// bossAtk, which is not defined yet when the pages are built, so the markup is written here
const bxPills=b=>{const k=keyOf(b);return bxArm(b).map(a=>`<button type="button" class="lpill" data-pa="${a}" data-bk="${k}" data-tip="${AR[a][1]}" aria-label="${AR[a][1]}: nên mang đạn gì"><span class="ar ${AR[a][0]}">${AR[a][1]}</span></button>`).join('')
 +(AM[b.atk]?`<button type="button" class="lpill" data-pt="${b.atk}" data-bk="${k}" data-tip="Boss bắn ${AM[b.atk][1]}" aria-label="Boss bắn ${AM[b.atk][1]}: Striker nên mặc giáp gì"><span class="tag ${AM[b.atk][0]}">${AM[b.atk][1]}</span></button>`:'');};
// students the visitor lacks, counted the same way as altLine (its popup lists exactly these)
const bxMiss=b=>[...new Set([...b.k,...(b.team?[...b.team[1],...b.team[2]]:[]),...(b.op||[])])].filter(n=>!(n in OWN)).length;
// stats table (one boss = one table; a two-phase boss uses stbm = one merged table, two column groups)
const bxStb=rows=>`<table class="mtx"><thead><tr><th>Độ khó</th><th>HP</th><th>ATK</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`;
// two-phase stats compressed into the same 3-column frame as one-phase: HP/ATK cells stack P1 over P2
const bxStbM=(rows,hd)=>{const nm=s=>String(s||'').replace(/^Phase \d+\s*·?\s*/,'');
 const h=[nm((hd||[])[0]||'Shiro'),nm((hd||[])[1]||'Kuro')],ph=!hd||/^Phase/.test(hd[0]||'');
 /* pkgL5 (Sensei): name labels stay beside the numbers, plain text
    never a student link (.bxstb in STU_SKIP), aligned in two columns */
 const lab=ph?['P1','P2']:h.map(x=>x.replace(/^Giáp /,''));
 return `<p class="bxstcap">${ph?(h[0]&&h[1]?`P1 ${h[0]} · P2 ${h[1]}`:'P1 · P2'):`${h[0]} · ${h[1]}`}</p><table class="mtx bxstm"><thead><tr><th>Độ khó</th><th>HP</th><th>ATK</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td><td><span class="bxphp"><i>${lab[0]}</i>${r[1]}</span><span class="bxphp"><i>${lab[1]}</i>${r[3]}</span></td><td><span class="bxphp"><i>${lab[0]}</i>${r[2]}</span><span class="bxphp"><i>${lab[1]}</i>${r[4]}</span></td></tr>`).join('')}</tbody></table>`;};
function bxPage(b){const k=keyOf(b),g=GUIDE[k]||{ro:{}},ro=n=>g.ro[n]?String(g.ro[n]):'';
 const inTeam=b.team?[...b.team[1],...b.team[2]]:[],keys=b.k.filter(n=>!inTeam.includes(n)),miss=bxMiss(b);
 // one grid for every mechanic (owner 06/12: no Bắt buộc / Cẩn thận / Mẹo sections); the kind = small dot bottom-right, legend on top
 const cards=`<div class="bxlg">${BXG.filter(([c])=>b.sk.some(s=>s[0]===c)).map(([c,l])=>`<span class="${c}"><i></i>${l}</span>`).join('')}</div>
  <div class="bxgrid">${bxOrd(b).map(i=>{const s=b.sk[i],c=s[0];
   return `<button type="button" class="bxc ${c}" data-bk="${k}" data-i="${i}" aria-label="${MX[c]}: ${bxQ(s[1])}"><img class="bxi" src="${bxIc(k,i)}" alt="" loading="lazy" onerror="bxIcErr(this,'${k}')"><span class="bxn">${s[1].split(' · ')[0]}</span>${s[4]?'<i class="bxpl" aria-hidden="true">▶</i>':''}<i class="bxdot" aria-hidden="true"></i></button>`;}).join('')}</div>`;
 return `<div class="bpage" data-key="${k}" data-a="${bxArm(b).join(' ')}">
  <div class="bxh" style="--c:${AR[bxArm(b)[0]][4]}">
   <div class="bxhero">${bossImg(k,'Portrait','bxpor'+(k==='Set'?' tall':''))}<div class="bxht"><h3>${bossImg(k,'Icon','bxico')}<span>${b.n}</span></h3><span class="dif d${b.d}">${DIFF[b.d]}</span></div></div>
   <div class="bxpills">${bxPills(b)}<span class="bxmeta"><img class="ic1 icw" src="Icons/badge/rp-location-white.png" alt="" aria-hidden="true">${b.t}</span><span class="bxmeta"><img class="ic1" src="Icons/badge/rp-clock-blue.png" alt="" aria-hidden="true">${b.time}</span>${b.v?'<span class="bxmeta">FRR</span>':''}</div>
   ${bxSeasonLine(b)}<p class="bxph">${b.ph}</p></div>
  <div class="bxm">${(b.stb||b.stbm)?`<div class="bxtop"><div class="bxstb">${b.stbm?bxStbM(b.stbm,b.stbh):bxStb(b.stb)}${b.st?`<p class="bxstf">${b.st}</p>`:''}</div><div class="bxcards">${cards}</div></div>`:cards}${bxLore(k)}</div>
  <div class="bxt">
   ${b.team?`<div class="bxk">Đội gợi ý <small>${b.team[0]}</small></div><div class="bxrow bxteam">${b.team[1].map(n=>bxAv(n,ro(n)||'Striker')).join('')}<span class="bxplus">+</span>${b.team[2].map(n=>bxAv(n,ro(n)||'Special')).join('')}</div>`:''}
   ${b.op?`<div class="bxk">Thẻ mở đầu <button type="button" class="bxq" data-bx="ord" aria-label="Cách xếp thẻ mở đầu"><img src="Icons/badge/rp-info.png" alt=""></button></div><div class="bxrow bxop">${Array.from({length:5},(_,i)=>bxEx(b.op[i],i)).join('')}</div>`:''}
   ${keys.length?`<div class="bxk">${b.team?'Học sinh quan trọng khác':'Học sinh quan trọng'}</div><div class="bxrow">${keys.map(n=>bxAv(n,ro(n))).join('')}</div>`:''}
   ${b.s?`<p class="bxs">${b.s}</p>`:''}
   <div class="filters bxbtn">${b.teams?`<button type="button" data-bx="teams"><img class="ic1" src="Icons/badge/rp-formation.png" alt="" aria-hidden="true">${b.teamsLab||'Đội độ khó'}</button>`:''}<button type="button" data-bx="flow"><img class="ic1" src="Icons/badge/rp-clock-blue.png" alt="" aria-hidden="true">${b.teams?'Diễn biến':'Diễn biến trận'}</button>${miss?`<button type="button" data-bx="alt"><img class="ic1 icw" src="Icons/badge/rp-swap.png" alt="" aria-hidden="true">${b.teams?'Gợi ý thay':`Thiếu ${miss} em · gợi ý thay`}</button>`:''}</div>
  </div></div>`;}
const BXEL=document.getElementById('bosses');BXEL.innerHTML=BOSSES3.map(bxPage).join('');

// ---- popups (all built when tapped, so they can use the helpers defined further down: apOpen, noteKeys, altLine...)
const bxHd=(b,lab)=>`<div class="aph" style="--c:${AR[b.a[0]][4]}">${bossImg(keyOf(b),'Icon','apic')}<div><small>${lab}</small><h4 id="apT">${b.n}</h4></div></div>`;
let bxMO=null;
// skill kind from the icon file name (EX / passive / normal attack / status effect), shown after the name like the game's popup
const bxKind=(k,i)=>{const s=(BXI[k]||[])[i]||'';return s.startsWith('e:')?'Hiệu ứng':/EX/i.test(s)?'EX Skill':/PASSIVE/i.test(s)?'Passive':/NORMAL/i.test(s)?'Normal Skill':'Cơ chế';};
// popup = owner's reference (06/12): header bar [icon cell | "Name - EX Skill"], big media frame ringed in the kind colour,
// text strip below (description, then "Cách xử lý"). No video yet = the boss portrait, dimmed, with a small note.
function bxSkill(k,i,from){const b=BOSSES3.find(x=>keyOf(x)===k),s=b&&b.sk[i];if(!s)return;
 const [c,sn,e,f,m,e2,f2]=s,o=bxOrd(b),j=o.indexOf(i),lite=e2!==undefined,vm=lite&&LS.get('ba_bxview','full')==='lite'?'lite':'full';
 /* uifix1: drop the Japanese original-name suffix from the popup subtitle
    (Sensei 23/12: leftover JP text); the data keeps it, display does not */
 /* uifix2: strip JP runs inside each segment, keep non-JP conditions
    (Insane+/phase 2/Shiro/Kuro) riding in the same segment */
 const nm2=sn.split(' · ').reduce((a,x)=>{
  const keep=x.replace(/[\u3000-\u30ff\u3400-\u9fff\uff01\uff1f]+/g,'').replace(/\s+/g,' ').trim();
  if(!keep)return a;
  if(/^\(.*\)$/.test(keep)&&a.length)a[a.length-1]+=' '+keep;else a.push(keep);
  return a;},[]);
 const ZM=k==='Perorodzilla'||k==='Shiro'; // zoom1: blurred backdrop + zoom/pan, only for the two bosses with real guide images
 apOpen(`<div class="bxpop ${c}" style="--k:${BXC[c]}">
  <div class="bxph2"><span class="bxpic"><img class="bxpi" src="${bxIc(k,i)}" alt="" onerror="bxIcErr(this,'${k}')"></span>
   <div class="bxptt"><h4 id="apT"><b>${nm2[0]}</b> - ${bxKind(k,i)}</h4><small>${b.n}${nm2.length>1?' · '+nm2.slice(1).join(' · '):''} · <b class="bxlab ${c}">${MX[c]}</b></small></div></div>
  <div class="bxpm"${ZM?' data-zm="1"':''}>${m?bxMed(Array.isArray(m)?m[0]:m,ZM):`${bossImg(k,'Portrait','bxpmp')}<span class="bxpmn">Chưa có ảnh minh họa cơ chế</span>`}</div>${Array.isArray(m)&&m.length>1?`<div class="bxthumbs">${m.map((p,j)=>`<button type="button" data-bxm="${p}" class="${j===0?'on':''}" aria-label="Ảnh minh họa ${j+1}"><img src="${p}" alt="" loading="lazy"></button>`).join('')}</div>`:''}
  <div class="bxpt">${lite?`<div class="filters bxseg" role="group" aria-label="Mức chi tiết"><button type="button" data-bxv="full" class="${vm==='full'?'on':''}"><span class="tlab">Chi tiết</span></button><button type="button" data-bxv="lite" class="${vm==='lite'?'on':''}"><span class="tlab">Đơn giản</span></button></div>`:''}<div class="bxpd"${lite?` data-v="full"${vm!=='full'?' hidden':''}`:''}>${e}</div>${lite?`<div class="bxpd" data-v="lite"${vm!=='lite'?' hidden':''}>${e2}</div>`:''}
   ${f?`<div class="bxpf"${lite&&f2?` data-v="full"${vm!=='full'?' hidden':''}`:''}><b>Cách xử lý</b><div class="nostu">${f}</div>${noteKeys(f)}</div>`:''}${lite&&f2?`<div class="bxpf" data-v="lite"${vm!=='lite'?' hidden':''}><b>Cách xử lý</b><div class="nostu">${f2}</div>${noteKeys(f2)}</div>`:''}
   ${o.length>1?`<div class="filters bxpn" data-bk="${k}" data-i="${i}"><button type="button" data-bxs="-1" aria-label="Thẻ trước">‹</button><span>${j+1} / ${o.length}</span><button type="button" data-bxs="1" aria-label="Thẻ sau">›</button></div>`:''}</div></div>`,from);
 if(ZM){const im=document.querySelector('#apop .bxpm img.bxzm');if(im)bxZoomInit(im);}
 // a video keeps playing while the popup is hidden: pause it on close (watch set up once, when apop surely exists)
 if(!bxMO){const ap=document.getElementById('apop');if(ap){bxMO=new MutationObserver(()=>{if(ap.hidden)ap.querySelectorAll('video').forEach(v=>v.pause());});
  bxMO.observe(ap,{attributes:true,attributeFilter:['hidden']});}}}
const bxStep=(p,d)=>{const b=BOSSES3.find(x=>keyOf(x)===p.dataset.bk);if(!b)return;const o=bxOrd(b),j=o.indexOf(+p.dataset.i);
 bxSkill(p.dataset.bk,o[(j+d+o.length)%o.length],apFrom);};
function bxFlow(b,from){const g=GUIDE[keyOf(b)]||{fl:[]},arms=['light','heavy','special','elastic','composite'],
  ch=a=>`<span class="ar ${AR[a][0]}">${AR[a][1]}</span>`,good=arms.filter(a=>MTX[b.atk][a]<100),bad=arms.filter(a=>MTX[b.atk][a]>100);
 apOpen(`${bxHd(b,'Diễn biến trận')}
  <div class="bxmu"><p>${BXTOR[keyOf(b)]?`GA xoay giáp (${BXTOR[keyOf(b)]}): mang DPS core đúng đạn khắc giáp đang đánh, support/heal lệch màu đạn vẫn giữ nếu buff mạnh. Xem đội từng giáp ở nút ${b.teamsLab||'Đội độ khó'}.`:`Mang DPS ${b.a.map(a=>`<span class="tag ${AR[a][2]}">${AR[a][3]}</span>`).join(' ')} (200%)${b.a.length>1?(b.v?': giáp đổi theo mùa, xem mùa đang mở rồi mang đúng 1 hệ đạn.':': boss có 2 giáp theo bộ phận nên cần cả 2 hệ đạn.'):'.'}`}</p>
  <p>Boss bắn <span class="tag ${AM[b.atk][0]}">${AM[b.atk][1]}</span>: Striker ${good.map(ch).join(' ')} chỉ nhận 50%${bad.length?`; tránh để giáp ${bad.map(ch).join(' ')} đứng đầu`:''}.</p></div>
  ${g.fl.length?`<ol class="bxfl">${g.fl.map(x=>`<li>${x}</li>`).join('')}</ol>`:'<p class="apnone">Chưa có diễn biến trận cho boss này.</p>'}`,from);}
// drum1: full team list by difficulty (the left column only fits one avatar row)
function bxTeams(b,from){const chip=n=>STAT[n]||n in OWN?nm(n):`<span class="chip no">${n}<span class="ue u0">chưa có dữ liệu Global</span></span>`;
 apOpen(`${bxHd(b,b.teamsLab||'Đội theo độ khó')}<div class="bxteams">${b.teams.map(t=>`<section><h5>${t[0]}</h5><div class="keys">${t[1].map(chip).join('')}<span class="plus">+</span>${t[2].map(chip).join('')}</div><p class="nostu">${t[3]}</p></section>`).join('')}</div>`,from);}
function bxAlt(b,from){apOpen(`${bxHd(b,'Học sinh bạn còn thiếu')}<div class="bxalt">${altLine(b)}</div>`,from);}
// "Khắc hệ" / "Thẻ mở màn": the old reference cards kept in #bInfo (index.html)
function bxInfo(w,from){const I=document.getElementById('bInfo');if(!I)return;const o=I.querySelector('#order');
 const html=w==='ord'?(o?o.innerHTML:''):[...I.children].filter(x=>x!==o&&x.textContent.trim()).map(x=>x.outerHTML).join('');
 apOpen(`<div class="aph" style="--c:var(--sky)"><div><small>Cơ chế boss</small><h4 id="apT">${w==='ord'?'Xếp đội và thẻ mở đầu':'Đạn nào khắc giáp nào'}</h4></div></div><div class="bxinfo${w==='ord'?'':' bxmtx'}">${html}</div>`,from);}
document.getElementById('teams').addEventListener('click',e=>{const c=e.target.closest('.bxc');if(c){bxSkill(c.dataset.bk,+c.dataset.i,c);return;}
 const q=e.target.closest('[data-bx]');if(!q)return;const b=BOSSES3.find(x=>keyOf(x)===CUR);
 if(q.dataset.bx==='flow')bxFlow(b,q);else if(q.dataset.bx==='teams')bxTeams(b,q);else if(q.dataset.bx==='alt')bxAlt(b,q);else bxInfo(q.dataset.bx,q);});
document.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('.bxpn [data-bxs]');if(n)bxStep(n.closest('.bxpn'),+n.dataset.bxs);});
// pero1: Chi tiet / Don gian toggle in skill popups that carry a simple view (choice persists across cards)
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-bxv]');if(!t)return;const v=t.dataset.bxv;LS.set('ba_bxview',v);
 const box=t.closest('.bxpop');if(!box)return;box.querySelectorAll('[data-v]').forEach(el=>{el.hidden=el.dataset.v!==v;});
 box.querySelectorAll('[data-bxv]').forEach(b2=>b2.classList.toggle('on',b2.dataset.bxv===v));});
// qfix1: an opened info panel (.qhp) must stay inside the viewport — nudge it horizontally when it would spill out
document.querySelectorAll('details.qh').forEach(d=>d.addEventListener('toggle',()=>{const p=d.querySelector('.qhp');if(!p)return;
 p.style.left='';p.style.right='';if(!d.open)return;const r=p.getBoundingClientRect(),vw=document.documentElement.clientWidth;let dx=0;
 if(r.right>vw-8)dx=vw-8-r.right;else if(r.left<8)dx=8-r.left;if(!dx)return;const cs=getComputedStyle(p);
 if(cs.left==='auto')p.style.right=(parseFloat(cs.right)-dx)+'px';else p.style.left=(parseFloat(cs.left)+dx)+'px';}));
// pero9: illustration thumbnails in skill popups — swap the main frame
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-bxm]');if(!t)return;const box=t.closest('.bxpop');if(!box)return;
 const pm=box.querySelector('.bxpm');if(pm){const zm=pm.dataset.zm==='1';pm.innerHTML=bxMed(t.dataset.bxm,zm);if(zm){const im=pm.querySelector('img.bxzm');if(im)bxZoomInit(im);}}
 box.querySelectorAll('[data-bxm]').forEach(b2=>b2.classList.toggle('on',b2===t));});
// zoom1: reset button inside the media frame
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-bxzr]');if(!t)return;const pm=t.closest('.bxpm');const im=pm&&pm.querySelector('img.bxzm');if(im&&im._bxzReset)im._bxzReset();});

// ---- one boss per page: tabs + icon strip + prev / next
const bxMode=b=>b.v?'FRR':'TA · GA';
const bxLab=b=>`${b.n}, ${bxArm(b).map(a=>AR[a][1]).join(' + ')}, ${b.t}, ${b.time}, ${bxMode(b)}`;
/* uxg2: one caption line under the icon strip so the row reads without tapping each icon;
   hover/focus previews that boss, leaving returns to the chosen one */
function bxCap(k){const b=BOSSES3.find(x=>keyOf(x)===k),el=document.getElementById('bselCap');if(!b||!el)return;
 el.innerHTML=`<b>${b.n}</b>`+bxArm(b).map(a=>`<span class="ar ${AR[a][0]}">${AR[a][1]}</span>`).join('')
  +`<span class="bxmeta">${b.t}</span><span class="bxmeta">${b.time} · ${bxMode(b)}</span>`;}
function renderSel(){const s=document.getElementById('bsel');s.innerHTML=visible().map(b=>{const k=keyOf(b);
  return `<button type="button" data-k="${k}" style="--c:${AR[bxArm(b)[0]][4]}" class="${k===CUR?'on':''}" title="${bxQ(b.n)}" aria-label="${bxQ(bxLab(b))}"${k===CUR?' aria-current="true"':''}>${bossImg(k,'Icon','bsi')}</button>`;}).join('');
 // keep the chosen icon in view by scrolling the strip only (scrollIntoView would also scroll the page)
 const on=s.querySelector('.on');if(on)s.scrollLeft=on.offsetLeft-(s.clientWidth-on.offsetWidth)/2;}
function showBoss(k,flash){if(!BOSSES3.some(b=>keyOf(b)===k))return;CUR=k;
 if(!visible().some(b=>keyOf(b)===k)){BF='all';document.querySelectorAll('#bf button').forEach(x=>x.classList.toggle('on',x.dataset.a==='all'));}
 document.querySelectorAll('#bosses .bpage').forEach(p=>p.classList.toggle('cur',p.dataset.key===k));
 renderSel();bxCap(k);const v=visible(),i=v.findIndex(b=>keyOf(b)===k);
 document.getElementById('bcnt').textContent=`${i+1} / ${v.length}`;
 if(flash){const p=document.querySelector(`#bosses .bpage[data-key="${k}"]`);if(p){p.classList.remove('flash');void p.offsetWidth;p.classList.add('flash');setTimeout(()=>p.classList.remove('flash'),2600);}}}
document.getElementById('bsel').addEventListener('click',e=>{const t=e.target.closest('button');if(t)showBoss(t.dataset.k);});
{const bs=document.getElementById('bsel');
 const prev=e=>{const t=e.target.closest('button');if(t)bxCap(t.dataset.k);};
 bs.addEventListener('mouseover',prev);bs.addEventListener('focusin',prev);
 bs.addEventListener('mouseleave',()=>bxCap(CUR));
 bs.addEventListener('focusout',e=>{if(!bs.contains(e.relatedTarget))bxCap(CUR);});}
const step=d=>{const v=visible(),i=v.findIndex(b=>keyOf(b)===CUR);showBoss(keyOf(v[(i+d+v.length)%v.length]));};
document.getElementById('bprev').addEventListener('click',()=>step(-1));
document.getElementById('bnext').addEventListener('click',()=>step(1));
document.querySelectorAll('#bf button').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('#bf button').forEach(x=>x.classList.toggle('on',x===btn));
 BF=btn.dataset.a;const v=visible();showBoss(v.some(b=>keyOf(b)===CUR)?CUR:keyOf(v[0]));}));
// arrow keys: inside a mechanic popup = previous / next card; on the boss screen = previous / next boss
document.addEventListener('keydown',e=>{if((e.key!=='ArrowLeft'&&e.key!=='ArrowRight')||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.target.closest&&e.target.closest('input,textarea,select,[contenteditable]'))return;const d=e.key==='ArrowLeft'?-1:1,ap=document.getElementById('apop');
 if(ap&&!ap.hidden){const p=ap.querySelector('.bxpn');if(p){e.preventDefault();bxStep(p,d);}return;}
 const h=location.hash.slice(1);if(h==='teams'||h==='s-boss'){e.preventDefault();step(d);}});
showBoss(CUR);

// click a boss name (or a tracker button) -> open that boss page and highlight it.
// Only links that carry a boss key (data-k): other yellow .go buttons (Nhiệm vụ "Đi tới") keep their normal link
document.addEventListener('click',e=>{const l=e.target.closest('.bl[data-k],.go[data-k]');if(!l)return;e.preventDefault();
 const b=BOSSES3.find(x=>keyOf(x)===l.dataset.k);if(!b)return;
 if(location.hash!=='#teams')location.hash='#teams';
 // wait for the screen zoom to end: when it ends it puts the page back where it started (top of Cơ chế boss)
 const go=()=>ZM.live?setTimeout(go,80):showBoss(l.dataset.k,true);setTimeout(go,60);});

// TA/GA Global tracker: embedded schedule (server time UTC+9), picks active or next season
const SCHED=[
 {m:'TA',k:'Gregorius',n:'Gregorius',a:['light'],s:'2026-10-20T11:00:00+09:00',e:'2026-10-27T03:59:59+09:00',x:'Mùa 87'},
 {m:'TA',k:'Hieronymus',n:'Hieronymus',a:['light'],s:'2026-11-17T11:00:00+09:00',e:'2026-11-24T03:59:59+09:00',x:'Mùa 88 · TA chỉ có 1 loại giáp'},
 {m:'GA',k:'Binah',n:'Binah',a:['light','heavy','elastic'],s:'2026-12-01T11:00:00+09:00',e:'2026-12-08T03:59:59+09:00',
  x:'Mùa 36 · Ngoài trời. 3 giáp theo bản JP cùng mùa: giáp đỏ và giáp vàng tới Torment, giáp tím tới Insane'},
 {m:'TA',k:'Perorodzilla',n:'Perorodzilla',a:['special'],s:'2026-12-15T11:00:00+09:00',e:'2026-12-22T03:59:59+09:00',x:'Trong nhà · lịch dự đoán theo JP'},
 {m:'GA',k:'Shiro',n:'Shiro & Kuro',a:['light','special','elastic'],s:'2026-12-29T11:00:00+09:00',e:'2027-01-05T03:59:59+09:00',f:'off',x:'Đô thị · giáp đỏ + giáp xanh tới Torment, giáp tím chỉ Insane'},
 {m:'TA',k:'Drum',n:'Drum Crab',a:['light','special'],s:'2027-01-12T11:00:00+09:00',e:'2027-01-19T03:59:59+09:00',f:'pred',x:'Đô thị · boss/địa hình/giáp đã có trong roadmap chính thức, ngày giờ là dự đoán'}];
// Daily data from data/live.js (GitHub Actions, scripts/update_live.mjs; source ba.joexyz.online). If the file is missing the
// hand-written lists are used as they are. A hand-written season keeps its note and only takes the newer dates;
// a season not written by hand is added with a short note. Armor the site has no chip for (Composite) is dropped.
const LV=window.LIVE&&window.LIVE.d;
const near=(p,q)=>Math.abs(new Date(p)-new Date(q))<3*864e5;
const bkey=b=>BOSS_KEYS.find(k=>b.toLowerCase().startsWith(k.toLowerCase()))||b;
if(LV&&LV.raids)LV.raids.forEach(r=>{const k=bkey(r.b),a=r.a.filter(x=>AR[x]),o=SCHED.find(x=>x.m===r.m&&x.k===k&&near(x.s,r.s));
 if(o){o.s=r.s;o.e=r.e;return;}
 if(!a.length)return;const B=BOSSES3.find(b=>keyOf(b)===k);
 SCHED.push({m:r.m,k,n:B?B.n:r.b,a,s:r.s,e:r.e,f:'pred',
  x:(B?B.t.split(' · ')[0]:'')+(BXTOR[k]?' · '+BXTOR[k]:'')+' · boss/địa hình/giáp theo roadmap, ngày giờ dự đoán'});});
// modes shown as cards / ranked for the lobby: key -> card title, short label for text. Only TA and GA: Set belongs to
// Final Restriction Release, a separate mode: it has its own lobby card (FRR / frrTile), its guide stays in Cơ chế boss
const MODES=[['TA','TOTAL ASSAULT','Total Assault'],['GA','GRAND ASSAULT','Grand Assault']];
const VN=d=>d.toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
const dshort=d=>d.toLocaleDateString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',day:'2-digit',month:'2-digit'});
const left=ms=>{const s=Math.max(0,Math.floor(ms/1000)),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),z=s%60;
 return `${d} ngày ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(z).padStart(2,'0')}`};
// src: the schedule to pick from (TA / GA by default, the Joint Firing Drill card passes JFD)
function pick(mode,now,src=SCHED){const L=src.filter(x=>x.m===mode).map(x=>({...x,S:new Date(x.s),E:new Date(x.e)})).sort((p,q)=>p.S-q.S);
 return L.find(x=>x.S<=now&&now<=x.E)||L.find(x=>x.S>now)||L[L.length-1];}
// ===== Joint Firing Drill schedule (lobby card, guide screen #jfd, Nhiệm vụ, lobby reminders); defined here, before the task
// list, because that list is first built while the page loads.
// Global schedule: bluearchive.wiki "Joint Firing Drill", Global tab (read 24/11/2026), server time UTC+9; the 24/11 start is also in
// the official @EN_BlueArchive preview post. t = exercise, a = enemy armor (AR key), g = terrain (JFDG key).
// Armor / terrain come from the wiki season pages via the handoff notes (the schedule table doesn't list them).
// p:1 = predicted from the JP order, not on the Global table yet.
// Guide screen extras (season page on bluearchive.wiki): n = exercise number, tm = time limit of phase 1–4, sch = schools whose
// đạn xanh gets the phase 3 / 4 bonus, r = special rules by phase, u:1 = armor / terrain from the handoff notes, not checked yet
// (the current Escort's Special / Indoor was confirmed in game by the player, 24/11/2026).
const JFD=[
 {m:'JFD',t:'Escort',a:'special',g:'indoor',s:'2026-11-24T11:00:00+09:00',e:'2026-12-01T03:59:59+09:00',n:9,
  tm:['3:00','3:00','2:00','2:30'],sch:['Trinity','Gehenna'],
  r:['Phase 1–2: không có luật thêm.','Phase 3: học sinh <b>Trinity</b> và <b>Gehenna</b> được <b>+100% hiệu quả đạn xanh</b>.',
   'Phase 4: như phase 3, thêm: Avant Garde-kun còn <b>từ 80% HP</b> thì cả đội <b>+900 hồi cost</b> và <b>+30% damage EX</b>; địch <b>+100% HP tối đa</b>.']},
 // Shooting Exercise 16 (bluearchive.wiki, read 03/12/2026); Special / Outdoor + the two rule icons confirmed by the owner's
 // in-game "Next Season Information" screenshot (03/12). ri = rule icons (JRI keys) shown in the map popup
 {m:'JFD',t:'Shooting',a:'special',g:'outdoor',s:'2026-12-22T11:00:00+09:00',e:'2026-12-29T03:59:59+09:00',n:16,
  tm:['3:00','3:00','3:00','2:30'],ri:['cost','exdown'],
  r:['Phase 1–2: không có luật thêm. Boss là <b>Box Cat</b>.',
   'Phase 3: Box Cat <b>+100% HP tối đa</b>; đội có <b>từ 2 Damage Dealer</b> thì cả đội được tăng hồi cost.',
   'Phase 4: như phase 3, hồi cost <b>+900</b>; Box Cat còn <b>từ 60% HP</b> thì nhận ít hơn <b>80% damage EX</b> (dưới 60% thì hết).']},
 {m:'JFD',t:'Escort',a:'heavy',g:'urban',s:'2027-01-19T11:00:00+09:00',e:'2027-01-26T03:59:59+09:00',p:1,u:1}];
// terrain -> name (card tooltip, guide screen, task text)
const JFDG={indoor:'Trong nhà',outdoor:'Ngoài trời',urban:'Đô thị'};
// ===== Final Restriction Release (Global name of 制約解除決戦, wiki EN "Limit Break Assault"), lobby card #tFrr =====
// Global schedule predicted from the JP order, not confirmed in game: ba.joexyz.online/global/roadmap (read 01/12/2026); Set 10/02
// from Joe/YuzuTrends (27/12/2026), Chokmah 10/03 armor/terrain from JP season 33, its dates only inferred from the 4-week Wed->Tue
// rhythm. Times UTC. k = BOSSES3 key, a = armor (AR key), g = terrain (JFDG key). Keep chronological: the list shows the first 3 open.
const FRR=[
 {m:'FRR',k:'Set',n:'The Fury of Set',a:'light',g:'outdoor',s:'2026-11-11T02:00:00Z',e:'2026-12-07T18:59:00Z',f:'off'},
 {m:'FRR',k:'Chokmah',n:'Chokmah',a:'special',g:'outdoor',s:'2026-12-09T02:00:00Z',e:'2027-01-04T18:59:00Z',f:'off'},
 {m:'FRR',k:'Tiphareth',n:'Tiphareth',a:'heavy',g:'indoor',s:'2027-01-06T02:00:00Z',e:'2027-02-08T18:59:00Z',f:'pred'},
 {m:'FRR',k:'Set',n:'The Fury of Set',a:'special',g:'outdoor',s:'2027-02-10T02:00:00Z',e:'2027-03-08T18:59:00Z',f:'pred'},
 {m:'FRR',k:'Chokmah',n:'Chokmah',a:'heavy',g:'outdoor',s:'2027-03-10T02:00:00Z',e:'2027-04-05T18:59:00Z',f:'suy'}];
// JFD seasons from data/live.js: a hand-written season keeps its rules and only takes the newer dates; a new one is
// added as predicted (p:1) and not checked (u:1). The API calls Assault "Destruction" (assumed, Game8 突破演習).
// The 4 type names are written here because JTYPE is defined further down (it cannot be read yet at this point).
if(LV&&LV.jfd){LV.jfd.forEach(j=>{const t=j.t==='Destruction'?'Assault':j.t,o=JFD.find(x=>near(x.s,j.s));
  if(o){o.s=j.s;o.e=j.e;return;}
  if(AR[j.a]&&JFDG[j.g]&&['Shooting','Defense','Assault','Escort'].includes(t))JFD.push({m:'JFD',t,a:j.a,g:j.g,s:j.s,e:j.e,p:1,u:1});});
 JFD.sort((p,q)=>new Date(p.s)-new Date(q.s));}
// ===== Matchup popup (#apop) + shared quick-card parts, used by TA/GA, FRR and JFD (one look everywhere, 02/12):
// tap an armor pill = which ammo to bring, tap the boss ammo pill = which armor your Strikers should wear.
// % from MTX (attacker ammo -> defender armor), students from your roster (owned, tier order, max 10).
const bossAtk=k=>{const B=BOSSES3.find(x=>keyOf(x)===k);return B&&AM[B.atk]?B.atk:'';};
// short VN date for the one-line open → close row: "Th 3 01/12 09:00"
const VNs=d=>{const p={};new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false})
 .formatToParts(d).forEach(x=>{p[x.type]=x.value;});return `${p.weekday} ${p.day}/${p.month} ${p.hour}:${p.minute}`;};
// icon pills: armor list A (+ the boss ammo when the site knows it). sm = small frameless span for list rows that are links.
// bk = boss key (popup picture + name); without a boss (JFD) the popup shows no picture
function pills(A,bk,sm){const at=bk?bossAtk(bk):'',tg=sm?'span':'button',ex=sm?' sm" role="button" tabindex="0':'" type="button';
 return A.map(a=>`<${tg} class="lpill${ex}" data-pa="${a}" data-bk="${bk||''}" data-tip="${AR[a][1]}" aria-label="${AR[a][1]}: nên mang đạn gì"><span class="ar ${AR[a][0]}">${AR[a][1]}</span></${tg}>`).join('')
  +(at?`<${tg} class="lpill${ex}" data-pt="${at}" data-bk="${bk}" data-tip="Boss bắn ${AM[at][1]}" aria-label="Boss bắn ${AM[at][1]}: Striker nên mặc giáp gì"><span class="tag ${AM[at][0]}">${AM[at][1]}</span></${tg}>`:'');}
// card status + the one-line open → close band with the countdown on the right
const stOf=(b,now)=>now<b.S?['soon','Sắp mở']:now<=b.E?['on','Đang diễn ra']:['off','Đã kết thúc'];
/* pkgB: every season says whether it is official, predicted or inferred.
   f:'off' official · 'pred' predicted dates · 'suy' inferred dates. A season
   already open in game is official whatever the forecast said. */
const stag=(b,now)=>{const on=b.S<=now&&now<=b.E,f=on?'off':(b.f||'pred');
 const lab=f==='off'?'Chính thức':f==='suy'?'Ngày suy':'Dự đoán';
 return `<span class="stag ${f}" title="${f==='off'?'Đã xác nhận trong game / thông báo chính thức':f==='suy'?'Ngày suy theo nhịp mùa, chưa có nguồn công bố':'Lịch dự đoán theo JP, chưa xác nhận trong game'}">${lab}</span>`;};
function whenHTML(b,now,none){const st=stOf(b,now),T=st[0]==='soon'?b.S:b.E;
 return `<div class="when"><span class="wl"><b>${VNs(b.S)}</b><span class="wto">→</span><b>${VNs(b.E)}</b></span>
  ${st[0]==='off'?`<span class="wc">${none}</span>`:`<span class="wc">${st[0]==='soon'?'Mở sau':'Còn lại'} <span class="cd" data-t="${T.getTime()}">${left(T-now)}</span></span>`}</div>`;}
const ARS=['light','heavy','special','elastic','composite'];
const hasStu=n=>n in OWN&&rget(n).o!==0;
const apop=document.createElement('div');apop.className='apop';apop.id='apop';apop.hidden=true;
apop.innerHTML='<i class="apscrim" aria-hidden="true"></i><div class="apb" role="dialog" aria-modal="true" aria-labelledby="apT"><div class="grab" role="button" tabindex="0" aria-label="Kéo xuống để đóng" title="Kéo xuống: đóng"><i></i></div><button type="button" class="apx" aria-label="Đóng">×</button><div id="apC"></div></div>';
document.body.appendChild(apop);
// perf2: popup-open state as a class (was html/body:has(...), which restyled the whole 29k-node DOM
// on every class/style write). One observer on the four popup roots only.
const syncPop=()=>{const gm=document.getElementById('gm'),cl=document.getElementById('clog'),ub=document.getElementById('ubpop'),
 fp=document.getElementById('fpop'),sp=document.getElementById('setPop'),wel=document.getElementById('welPop'),
 mm=document.getElementById('momoPop');
 const open=(gm&&gm.classList.contains('on'))||(cl&&cl.classList.contains('on'))||!apop.hidden||(ub&&!ub.hidden)
  ||(fp&&!fp.hidden)||(sp&&!sp.hidden)||(wel&&!wel.hidden)||(mm&&mm.classList.contains('on'));
 document.documentElement.classList.toggle('pop-open',!!open);document.body.classList.toggle('pop-open',!!open);};
{const mo=new MutationObserver(syncPop);
 ['gm','clog','ubpop','fpop','setPop','welPop','momoPop'].map(id=>document.getElementById(id)).concat(apop).forEach(el=>{
  if(el)mo.observe(el,{attributes:true,attributeFilter:['class','hidden','data-view']});});syncPop();}
/* pkgD (audit 11/12/17/18): one focus lifecycle for every aria-modal popup that
   lacked it - focus moves in on open, Tab/Shift+Tab stay inside, focus returns to
   the opener on close. MomoTalk/welcome/terms keep their own flows. */
(function(){
 const roots=['apop','fpop','ubpop','setPop','clog','gm'].map(id=>document.getElementById(id)).filter(Boolean);
 const isOpen=el=>el.id==='gm'||el.id==='clog'?el.classList.contains('on'):!el.hidden;
 const top=()=>roots.find(isOpen);
 const foc=el=>[...el.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select,textarea,summary,[tabindex]:not([tabindex="-1"])')]
  .filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
 const back=new Map(),was=new Map();
 const sync=()=>{roots.forEach(el=>{const open=isOpen(el);
   if(open&&!was.get(el)){const a=document.activeElement;
    if(a&&a!==document.body&&!el.contains(a))back.set(el,a);
    if(!el.contains(document.activeElement)){
     const pref=el.querySelector('.apx,#gmx,.clog-x,#setX,#fpopX,#ubpopX')||foc(el).find(e=>!e.classList.contains('grab'));
     if(pref){const a=document.activeElement;if(!el.contains(a)||!a.getClientRects().length||getComputedStyle(a).visibility==='hidden')pref.focus({preventScroll:true});}}}
   if(!open&&was.get(el)){const a=document.activeElement,t=back.get(el);back.delete(el);
    if(t&&t.isConnected&&(!a||a===document.body||el.contains(a)))
     requestAnimationFrame(()=>{if(!isOpen(el)&&t.getClientRects().length)t.focus({preventScroll:true});});}
   if(open&&was.get(el)&&el.id==='setPop'){/* pkgE2: view switch hides the focused
     control - showSetView already moved focus synchronously; this is the
     same-frame safety net, no timer (pkgD2 race: focus sat on hidden/BODY) */
    const t=document.getElementById('setBack'),pref=el.dataset.view!=='list'&&t&&t.getClientRects().length?t:el.querySelector('#setX');
    if(pref){const a=document.activeElement;if(!el.contains(a)||!a.getClientRects().length||getComputedStyle(a).visibility==='hidden')pref.focus({preventScroll:true});}}
   was.set(el,open);});};
 const mo=new MutationObserver(sync);
 roots.forEach(el=>mo.observe(el,{attributes:true,attributeFilter:['class','hidden','data-view']}));
 sync();
 document.addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;const el=top();if(!el)return;
  const f=foc(el);if(!f.length)return;
  const i=f.indexOf(document.activeElement);
  if(i===-1){e.preventDefault();(e.shiftKey?f[f.length-1]:f[0]).focus();}
  else if(e.shiftKey&&i===0){e.preventDefault();f[f.length-1].focus();}
  else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}
 },true);
 /* avatar focus ring: base.css .foc on the card (the img ring is clipped by the card) */
 document.addEventListener('focusin',e=>{const t=e.target;
  if(t.matches&&t.matches('img[role="button"]')){const c=t.closest('.scard,.sc,.chip,.lc,.bs,.tile');if(c)c.classList.add('foc');}});
 document.addEventListener('focusout',e=>{const t=e.target;
  if(t.matches&&t.matches('img[role="button"]')){const c=t.closest('.scard,.sc,.chip,.lc,.bs,.tile');if(c)c.classList.remove('foc');}});
})();
let apFrom=null,apSwipeLock=false; // gacha5: while a pull is being opened the swipe-down close is locked
function apClose(){apSwipeLock=false;if(apop.hidden)return;apop.classList.remove('in');setTimeout(()=>{apop.hidden=true;},180);if(apFrom){apFrom.focus({preventScroll:true});apFrom=null;}}
function apOpen(html,from){const c=document.getElementById('apC');c.innerHTML=html;apFrom=from;
 // perf2: content-kind marker class on #apop (was #apop:has(.jmeta/.bxmtx/...))
 ['jpop','jmeta','bxmtx','bxpop','pyrow','scnpop','gacharow'].forEach(m=>apop.classList.toggle('mk-'+m,!!c.querySelector('.'+m)));
 apop.hidden=false;
 requestAnimationFrame(()=>{apop.classList.add('in');apop.querySelector('.apx').focus({preventScroll:true});});}
// popup header: boss picture + name, or (no boss) the mode name only
const apName=k=>{const B=[...SCHED,...FRR].find(x=>x.k===k);return B?B.n:k;};
const apHead=(k,col,lab,chip,who)=>`<div class="aph" style="--c:${col}">${k?bossImg(k,'Icon','apic'):''}<div><small>${k?apName(k):who} ${lab}</small><h4 id="apT">${chip}</h4></div></div>`;
// one bar row: icon chip · bar (length = %/200) · % · verdict
const apRow=(chip,col,v,cls,lab)=>`<li class="apr ${cls}"><span class="apn">${chip}</span><span class="apbar"><i style="width:${Math.min(100,v/2)}%;--c:${col}"></i></span><b class="apv">${v}%</b><span class="apl">${lab}</span></li>`;
// student chips: owned students that fit, best tier first (first(n) = true moves a student to the front); "+N" when there are more
const apStu=(list,none,first)=>{let L=RALL.map(x=>x[0]).filter(list);if(first)L=[...L.filter(first),...L.filter(n=>!first(n))];
 return L.length?`<div class="aps">${L.slice(0,10).map(nm).join('')}${L.length>10?`<span class="apmore">+${L.length-10}</span>`:''}</div>`:`<p class="apnone">${none}</p>`;};
function armorPop(a,k,from){const rows=Object.keys(AM).sort((p,q)=>MTX[q][a]-MTX[p][a]);const best=rows.filter(t=>MTX[t][a]>=200);
 apOpen(`${apHead(k,AR[a][4],'mặc',`<span class="ar ${AR[a][0]}">${AR[a][1]}</span>`,'Địch')}
  <p class="apq">Mang đạn gì? <span>% = damage đội bạn gây lên ${k?'boss':'địch'}</span></p>
  <ul class="apl0">${rows.map(t=>{const v=MTX[t][a];return apRow(`<span class="tag ${AM[t][0]}">${AM[t][1]}</span>`,TYPE[t][2],v,v>=200?'w':v>100?'e':v<100?'r':'n',v>=200?'Khắc':v>100?'Mạnh':v<100?'Tránh':'Thường');}).join('')}</ul>
  <h5 class="aph5">DPS ${best.map(t=>`<span class="tag ${AM[t][0]}">${AM[t][1]}</span>`).join(' ')} bạn có</h5>
  ${apStu(n=>STAT[n]&&best.includes(STAT[n].a)&&(STAT[n].r==='A'||STAT[n].r2==='A')&&hasStu(n),'Roster chưa có DPS hệ này: mang DPS hệ 100% thay thế.')}`,from);}
function ammoPop(t,k,from){const rows=ARS.slice().sort((p,q)=>MTX[t][p]-MTX[t][q]);const good=rows.filter(a=>MTX[t][a]<100);
 apOpen(`${apHead(k,TYPE[t][2],'bắn',`<span class="tag ${AM[t][0]}">${AM[t][1]}</span>`,'Địch')}
  <p class="apq">Striker nên mặc giáp gì? <span>% = damage học sinh của bạn nhận vào</span></p>
  <ul class="apl0">${rows.map(a=>{const v=MTX[t][a];return apRow(`<span class="ar ${AR[a][0]}">${AR[a][1]}</span>`,AR[a][4],v,v<100?'w':v>100?'r':'n',v<100?'Chịu tốt':v>100?'Tránh':'Thường');}).join('')}</ul>
  <h5 class="aph5">Striker ${good.map(a=>`<span class="ar ${AR[a][0]}">${AR[a][1]}</span>`).join(' ')} bạn có <span>(Tank trước)</span></h5>
  ${apStu(n=>STAT[n]&&STAT[n].k&&good.includes(armOf(n))&&hasStu(n),'Roster chưa có Striker giáp này: cho Tank hoặc healer đứng đầu.',n=>STAT[n].r==='T')}`,from);}
apop.addEventListener('click',e=>{if(e.target===apop||e.target.closest('.apx'))apClose();else if(e.target.closest('[data-stu]'))apClose();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!apop.hidden){apClose();e.stopImmediatePropagation();}}); /* pkgA2: Esc closes only the top sheet, not the popup under it */
// ===== pop1: swipe-down to close for #apop and #clog (the student sheet #gm has its own engine further
// down). Every popup gets the same top grab bar: on the phone you drag the bar (or pull the #apop text
// down from its top) to dismiss; on desktop Esc / × / backdrop already close. #clog keeps its own
// shrink-into-the-speaker close animation, so its bar only detects the swipe and clicks its ×.
(function(){
 const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const EASE='cubic-bezier(.32,.72,0,1)';
 // follow=true: the box follows the finger and slides off before close() runs.
 // follow=false: the bar only measures the swipe, then close() plays its own animation.
 function sheet(box,grab,close,follow,dimEl,base,scroller){
  if(!box||!grab)return;
  let d=null,raf=0,pendY=0;
  const at=()=>{try{return new DOMMatrixReadOnly(getComputedStyle(box).transform).m42||0;}catch(_){return 0;}};
  const dim=k=>{if(dimEl)dimEl.style.opacity=Math.max(0,Math.min(1,k)).toFixed(3);};
  const back=()=>{cancelAnimationFrame(raf);raf=0;box.style.transition='';box.style.transform='';if(dimEl){dimEl.style.opacity='';dimEl.style.transition='';}};
  const dismiss=()=>{const from=at(),ms=calm()?1:from>40?240:300,o={duration:ms,easing:EASE,fill:'forwards'};
   const a=box.animate([{transform:`translateY(${from}px)`},{transform:`translateY(${innerHeight}px)`}],o);
   // hide FIRST, clean up after (same order as the #gm sheet): clearing the transform while the
   // popup is still visible paints it back at the open spot for a frame, then close() fades it out
   a.onfinish=()=>{close();box.getAnimations().forEach(x=>x.cancel());box.style.transition='';box.style.transform='';if(dimEl){dimEl.style.opacity='';dimEl.style.transition='';}};};
  const drag=(y,id,moved)=>{box.getAnimations().forEach(a=>{try{a.finish();}catch(_){}});return {y0:y,y,p:[[performance.now(),y]],id,moved};};
  const speed=s=>{const a=s.p[0],b=s.p[s.p.length-1];return b[0]-a[0]>8?(b[1]-a[1])/(b[0]-a[0]):0;};
  const down=e=>{if(apSwipeLock&&box===apop.querySelector('.apb'))return;if(e.pointerType==='mouse'&&e.button!==0)return;d=drag(e.clientY,e.pointerId,false);
   if(dimEl)dimEl.style.transition='none';
   try{grab.setPointerCapture(e.pointerId);}catch(_){}};
  const move=e=>{if(!d||e.pointerId!==d.id)return;const dy=e.clientY-d.y0;if(Math.abs(dy)>4)d.moved=true;if(!d.moved)return;
   const now=performance.now();d.y=e.clientY;d.p.push([now,d.y]);while(d.p.length>2&&now-d.p[0][0]>100)d.p.shift();
   if(!follow)return;
   // perf2: coalesce drag paint into one rAF; transform + scrim opacity only
   pendY=dy<0?dy*.2:dy;
   if(!raf)raf=requestAnimationFrame(()=>{raf=0;box.style.transition='none';
    box.style.transform=`translateY(${pendY.toFixed(1)}px)`;dim(1-Math.max(0,pendY)/innerHeight);});};
  const up=e=>{if(!d||e.pointerId!==d.id)return;const s=d;d=null;cancelAnimationFrame(raf);raf=0;if(!s.moved)return;
   if(e.type==='pointercancel')return back();
   const dy=s.y-s.y0,v=speed(s);
   if(dy>60||(v>.5&&dy>12))return follow?dismiss():close();
   back();};
  grab.addEventListener('pointerdown',down);grab.addEventListener('pointermove',move);
  grab.addEventListener('pointerup',up);grab.addEventListener('pointercancel',up);
  grab.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();follow?dismiss():close();}});
  // pulling the text DOWN while it is at its top drags the popup too (touch only, same as #gm)
  if(scroller){let t=null;
   scroller.addEventListener('touchstart',e=>{t=!apSwipeLock&&e.touches.length===1&&scroller.scrollTop<=0?{y:e.touches[0].clientY,on:false}:null;},{passive:true});
   scroller.addEventListener('touchmove',e=>{if(!t)return;const y=e.touches[0].clientY;
    if(!t.on){const dy=y-t.y;if(Math.abs(dy)<6)return;if(dy<0){t=null;return;}
     t.on=true;d=drag(y,'tp',true);if(dimEl)dimEl.style.transition='none';}
    e.preventDefault();move({clientY:y,pointerId:'tp'});},{passive:false});
   const end=e=>{if(t&&t.on)up({type:e.type==='touchcancel'?'pointercancel':'pointerup',pointerId:'tp'});t=null;};
   scroller.addEventListener('touchend',end);scroller.addEventListener('touchcancel',end);}
 }
 // #apop: bar + content pull-down, backdrop dims while dragging
 sheet(apop.querySelector('.apb'),apop.querySelector('.grab'),apClose,true,apop.querySelector('.apscrim'),.38,document.getElementById('apC'));
 // #clog: the same bar over its title bar; a swipe clicks its own × (its close animation stays its own)
 const cb=document.querySelector('#clog .clog-box');
 if(cb&&!cb.querySelector(':scope>.grab')){
  cb.insertAdjacentHTML('afterbegin','<div class="grab" role="button" tabindex="0" aria-label="Kéo xuống để đóng" title="Kéo xuống: đóng"><i></i></div>');
  sheet(cb,cb.querySelector(':scope>.grab'),()=>{const x=cb.querySelector('.clog-x');if(x)x.click();},false,null,0,null);
 }
 // pop2 (29/12/2026, owner: every popup swipes down to close): the popups pop1 missed reuse the
 // same sheet() engine and grab bar; each swipe just clicks that popup's own close control, so
 // its existing close path (focus return, aria-expanded, guest entry) stays the only one.
 // #welPop has no ×: swipe down = Esc = guest. #momoPop keeps its shrink-to-icon close
 // animation, so follow=false like #clog. Gacha keeps its apSwipeLock exception above.
 const addSheet=(root,box,close,follow,scroller)=>{
  if(!root||!box||box.querySelector(':scope>.grab'))return;
  box.insertAdjacentHTML('afterbegin','<div class="grab" role="button" tabindex="0" aria-label="Kéo xuống để đóng" title="Kéo xuống: đóng"><i></i></div>');
  sheet(box,box.querySelector(':scope>.grab'),close,follow,null,0,scroller||null);};
 const clickId=id=>()=>{const x=document.getElementById(id);if(x)x.click();};
 const fp=document.getElementById('fpop');
 if(fp)addSheet(fp,fp.querySelector('.apb'),clickId('fpopX'),true,fp.querySelector('.apb'));
 const ub=document.getElementById('ubpop');
 if(ub)addSheet(ub,ub.querySelector('.apb'),clickId('ubpopX'),true,ub.querySelector('.apb'));
 const sp=document.getElementById('setPop');
 if(sp)addSheet(sp,sp.querySelector('.setwin'),clickId('setX'),true,sp.querySelector('.setbody'));
 const wel=document.getElementById('welPop');
 if(wel)addSheet(wel,wel.querySelector('.welcard'),clickId('welGuest'),true,wel.querySelector('.welcard'));
 const mm=document.getElementById('momoPop');
 if(mm)addSheet(mm,document.getElementById('momo'),
  ()=>{const x=mm.querySelector('[data-act="momo-close"]');if(x)x.click();},false,null);
})();
// countdowns inside the popup (whenHTML band, e.g. the JFD season popup) tick once a second, only while it is open and the tab shows
setInterval(()=>{if(apop.hidden||document.hidden)return;const now=Date.now();
 apop.querySelectorAll('.cd').forEach(el=>{const v=left(Math.max(0,+el.dataset.t-now));if(el.textContent!==v)el.textContent=v;});},1000);
// one listener for every pill on the page, capture phase: a pill inside a link row opens the popup, the link doesn't fire
document.addEventListener('click',e=>{const p=e.target.closest&&e.target.closest('.lpill');if(!p)return;e.preventDefault();e.stopPropagation();
 if(p.dataset.pa)armorPop(p.dataset.pa,p.dataset.bk,p);else ammoPop(p.dataset.pt,p.dataset.bk,p);},true);
document.addEventListener('keydown',e=>{const p=e.target.closest&&e.target.closest('span.lpill,span.bhtip');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();p.click();}});
// pkgH (Sensei chốt 01/01/2027): icon-only row on the boss art — shield discs = season armor, sword discs =
// counter ammo of the same colour, square tile = terrain. No pill frame, no armor/ammo words, no "khắc hệ" line.
// Discs stay .lpill so the matchup popup listener above keeps working. Terrain is the season note's first
// segment (this season's terrain, not every terrain the boss ever uses), else the boss page terrain.
const bhTer={'Đô thị':'city','Ngoài trời':'desert','Trong nhà':'indoor'};
/* taga1: terrain tile carries the same data-tip bubble as the armor/ammo discs
   (hover, keyboard focus, tap pins it — see the tip1 block), not a native title */
const bhTerrain=(b,sm)=>{const B=BOSSES3.find(x=>keyOf(x)===b.k),seg=((b.x||'').split(' · ')[0]||'').trim();
 const t=seg.split(' → ').every(s=>bhTer[s.trim()])?seg:(B?B.t.split(' · ')[0]:'');
 const tg=sm?'span':'button',ex=sm?' sm" role="button" tabindex="0':'" type="button';
 return t.split(' → ').map(s=>s.trim()).filter(s=>bhTer[s])
  .map(s=>`<${tg} class="bhtip${ex}" data-tip="${s}" aria-label="Địa hình: ${s}"><img class="bhtr" src="Icons/badge/rp-tr-${bhTer[s]}.png" alt="" loading="lazy"></${tg}>`)
  .join('<span class="bharr" aria-hidden="true">→</span>');};
function bhDiscs(b,sm){const tg=sm?'span':'button',ex=sm?' sm" role="button" tabindex="0':'" type="button';
 const disc=(a,cls,lab)=>`<${tg} class="lpill${ex}" data-pa="${a}" data-bk="${b.k}" data-tip="${lab}" aria-label="${lab}: nên mang đạn gì"><span class="${cls}"></span></${tg}>`;
 return b.a.map(a=>disc(a,'ar '+AR[a][0],AR[a][1])).join('')
  +'<span class="bhsep" aria-hidden="true"></span>'
  +b.a.map(a=>disc(a,'tag '+AR[a][2],AR[a][3].replace(/^./,c=>c.toUpperCase())+' khắc '+AR[a][1].toLowerCase())).join('')
  +'<span class="bhsep" aria-hidden="true"></span>'+bhTerrain(b,sm);}
/* taga1: compact date + countdown pill in the hero's bottom-right corner
   (Sensei mockup v3 01/01/2027) — replaces the full-width .when row under the
   hero on TA/GA cards only; FRR/JFD keep whenHTML. The .cd span keeps the
   one-second tick in renderLive's interval. */
const bhWhen=(b,now)=>{const st=stOf(b,now),T=st[0]==='soon'?b.S:b.E;
 const hm=d=>d.toLocaleTimeString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit',hour12:false});
 const dm=d=>dshort(d).replace('-','/');
 return `<div class="bhwhen"><span class="bhwd">${dm(b.S)} ${hm(b.S)} → ${dm(b.E)} ${hm(b.E)}</span>`
  +(st[0]==='off'?'<span class="bhwc">Đã kết thúc</span>'
   :`<span class="bhwc">${st[0]==='soon'?'Mở sau':'Còn lại'} <b class="cd" data-t="${T.getTime()}">${left(T-now)}</b></span>`)+'</div>';};
/* taga1: GA season with several armors + a per-armor team list (teams[] labels
   start "Giáp … ·") gets one core team per armor on the card, picked from the
   same teams[] the boss popup reads — no second copy of the teams. Preference:
   Torment 1 lượt ổn định/phổ thông, then Insane 1 lượt meta, then any
   Torment 1 lượt, then any Insane 1 lượt. Bosses without per-armor teams
   (Geburah/Goz/Kaiten/Binah today) keep the single B.team, no icons. */
const bhCardTeams={};
const bhArmorTeams=(B,b)=>{if(!B||!B.teams||b.m!=='GA'||!b.a||b.a.length<2)return null;
 const score=t=>/Torment 1 lượt (ổn định|phổ thông)/.test(t)?4:/Insane 1 lượt meta/.test(t)?3
  :/Torment 1 lượt/.test(t)?2:/Insane 1 lượt/.test(t)?1:0;
 const out=b.a.map(a=>{const cand=B.teams.filter(t=>t[0].startsWith(AR[a][1]+' ·'));
   return cand.length?[a,cand.slice().sort((x,y)=>score(y[0])-score(x[0]))[0]]:null;}).filter(Boolean);
 return out.length>1?out:null;};
const bhTeamLab=t=>'Đội lõi · '+t[0].replace(/^Giáp \S+( \S+)? · /,'').replace(/ \([^)]*\)$/,'');
/* phone head has no room for the qualifier beside three 44px icons: the mockup
   phone label drops it ("INSANE 1 LƯỢT"), full label stays in title */
const bhTeamLabHTML=t=>bhTeamLab(t).replace(/ (ổn định|phổ thông|meta)$/,'<span class="bhteam-qual"> $1</span>');
// focal point per boss = centre of the must-stay-visible box in js/bossfit.js (BFACE) as object-position %;
// bossfit loads after app.js, so the centres are written out here (same table, converted)
const bhFoc={Binah:'30% 50%',Chesed:'45% 45%',Hod:'35% 50%',Hovercraft:'55% 50%',Kaiten:'53% 50%',Hieronymus:'50% 50%',
 Gregorius:'43% 50%',Geburah:'38% 50%',Nightmare:'50% 50%',Shiro:'53% 50%',Perorodzilla:'40% 50%',Goz:'55% 50%',
 Kurokage:'28% 50%',Yesod:'50% 35%',Drum:'45% 55%',Set:'50% 30%',Chokmah:'23% 40%',Tiphareth:'48% 45%'};
const bhArt=(k,cls)=>`<img class="${cls}" src="BlueArchive_TA_GA_Bosses_HD/Boss_Portrait/${k}.png" alt="" loading="lazy" onerror="bimgErr(this)"${bhFoc[k]?` style="object-position:${bhFoc[k]}"`:''}>`;
// one status pill on the hero: state + official/predicted together (same f logic as stag)
const bhSt=(b,now)=>{const st=stOf(b,now),f=st[0]==='on'?'off':(b.f||'pred');
 return `<span class="bhst ${st[0]}">${st[1]} · ${f==='off'?'Chính thức':f==='suy'?'Ngày suy':'Dự đoán'}</span>`;};
function renderLive(){const now=new Date();
 // rules + core team shown open under the hero (was folded in Xem nhanh): season armor note when it states the
 // Torment/Insane split, the first two "must" rules, then the sample team (or the roster's keys)
 const prep=b=>{const B=BOSSES3.find(x=>keyOf(x)===b.k),must=B?B.sk.filter(s=>s[0]==='must').slice(0,2):[];
  const note=(b.x||'').replace(/^(Đô thị|Ngoài trời|Trong nhà)( → (Đô thị|Ngoài trời|Trong nhà))? · /,'');
  // short form for the card: rule title + its first sentence (full text stays on the boss page)
  const short=t=>{const s=noLink(t||'');const cut=s.split('. ')[0];
   return (cut.length>150?cut.split(' — ')[0]:cut)+(cut===s?'':'.');};
  const rules=[/Insane|Torment/.test(note)?note.replace(/^./,c=>c.toUpperCase()):'',
   ...must.map(s=>`<b>${s[1]}</b>${s[3]?`: ${short(s[3])}`:''}`)].filter(Boolean);
  /* taga1: armor shield icons switch the core team in place (mockup v3);
     default = the armor named in B.team (Shiro: Giáp xanh), else the first.
     The team block is pinned to the prep box foot in CSS so both cards'
     avatar rows sit on one line whatever the rules length (Sensei 01/01). */
  const ats=bhArmorTeams(B,b);
  if(ats)bhCardTeams[b.k]=ats;
  const cur=ats?(ats.find(([a])=>B.team&&B.team[0].includes(AR[a][1]))||ats[0]):null;
  const team=cur?cur[1]:B&&B.team;
  const lab=cur?bhTeamLab(cur[1]):'Đội lõi'+(B&&B.team?' · '+B.team[0]:B?' · học sinh quan trọng':'');
  const icons=ats?`<span class="bharmrow" role="group" aria-label="Đổi đội theo giáp">${ats.map(([a])=>
   `<button type="button" class="bharm" data-armor="${a}" data-bk="${b.k}" aria-pressed="${a===cur[0]}" aria-label="Đội ${AR[a][1]}" title="Đội ${AR[a][1]}"><span class="ar ${AR[a][0]}"></span><span class="bhtick" aria-hidden="true"><img src="Icons/badge/rp-check-blue.png" alt=""></span></button>`).join('')}</span>`:'';
  return `<div class="lprep bhprep avo"><div class="k">Luật phải nhớ</div>
   ${rules.length?`<ul class="rl">${rules.map(r=>`<li>${r}</li>`).join('')}</ul>`:'<p class="lnote">Chưa có dữ liệu luật cho boss này trên trang.</p>'}
   <div class="bhteam"><div class="k bhteamhead"><span class="bhteam-lab" title="${lab}">${cur?bhTeamLabHTML(cur[1]):lab}</span>${icons}</div>
   ${B?(team?`<div class="keys bhteamrow">${team[1].map(nm).join('')}<span class="plus">+</span>${team[2].map(nm).join('')}</div>`
    :`<div class="keys bhteamrow">${B.k.map(nm).join('')}</div>`):'<p class="lnote">Chưa có dữ liệu đội cho boss này trên trang.</p>'}</div></div>`;};
 document.getElementById('lgrid').innerHTML=MODES.map(([mode,title])=>{const b=pick(mode,now);if(!b)return '';
  return `<div class="lc has-avo bhc"><div class="lbg bhhero">${bhArt(b.k,'bhart')}
    <div class="bhtop"><span class="bhmode">${title}</span>${bhSt(b,now)}</div>
    <div class="bhident"><h3 class="lch">${bossImg(b.k,'Icon','lci')}<span class="lnm">${b.n}</span></h3>
    <div class="bhdiscs" role="group" aria-label="Giáp, đạn khắc và khu vực của mùa">${bhDiscs(b)}</div></div>${bhWhen(b,now)}</div>
   ${prep(b)}
   <button class="go" data-k="${b.k}">Xem cơ chế ${b.n} →</button></div>`}).join('');
 // the rest of the season list: the nearest four TA / GA seasons (one full row on desktop, two rows on tablet/phone);
 // full boss art fills the card, no fade, no mask (Sensei chốt 01/01/2027), edge bar red TA / blue GA
 const dd=dshort;
 document.getElementById('lsched').innerHTML='<h4>📅 Lịch TA / GA Global sắp tới</h4><div class="lsg">'+SCHED.map(x=>({...x,S:new Date(x.s),E:new Date(x.e)})).filter(x=>x.E>=now).sort((p,q)=>p.S-q.S).slice(0,4)
  .map(x=>{const on=x.S<=now;
   return `<div class="ls${on?' on':''}" style="--c:${x.m==='TA'?'#e5484d':'#3d9be9'}">${bhArt(x.k,'lsbg')}<span class="lm">${x.m} · ${on?'đang mở':'sắp tới'}${stag(x,now)}</span>
   <span class="lrw"><a href="#teams" class="bl" data-k="${x.k}"><b>${bossImg(x.k,'Icon','bsi')}${x.n}</b></a></span>
   <span class="la bhdiscs sm" role="group" aria-label="Giáp, đạn khắc và khu vực của mùa">${bhDiscs(x,1)}</span>
   <span class="ld">${dd(x.S)} → ${dd(x.E)}</span></div>`;}).join('')+'</div>';
 document.getElementById('lupd').innerHTML='Giờ Việt Nam (UTC+7) · '+freshLine(window.LIVE&&window.LIVE.updated,"mùa đang mở là chính thức, mùa sắp tới ghi Dự đoán trên thẻ");}
renderLive();
/* taga1: armor icon tap swaps label + avatar row in place — no card re-render,
   so focus stays on the icon and nothing moves (fixed head/row heights in CSS) */
document.getElementById('lgrid').addEventListener('click',e=>{
 const btn=e.target.closest('.bharm');if(!btn)return;
 const ats=bhCardTeams[btn.dataset.bk],hit=ats&&ats.find(([a])=>a===btn.dataset.armor);if(!hit)return;
 const box=btn.closest('.bhteam');if(!box)return;
 box.querySelectorAll('.bharm').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));
 const lab=bhTeamLab(hit[1]),labEl=box.querySelector('.bhteam-lab');
 labEl.innerHTML=bhTeamLabHTML(hit[1]);labEl.title=lab;
 box.querySelector('.bhteamrow').innerHTML=hit[1][1].map(nm).join('')+'<span class="plus">+</span>'+hit[1][2].map(nm).join('');});
// countdowns tick once a second only while their screen is open and the tab is visible (they were running on every screen)
setInterval(()=>{if(document.hidden||!document.querySelector('#s-raid.on'))return;const now=Date.now();let flip=false;
 document.querySelectorAll('#lgrid .cd').forEach(el=>{const ms=+el.dataset.t-now;if(ms<=0)flip=true;el.textContent=left(ms);});
 if(flip)renderLive();},1000);

// Upcoming Global banners (ba.joexyz.online, times UTC). Student: [name, ammo, armor, slot, role, Game8 tier, limited 'L'/'F'/'', verdict if not owned, reason]
const BAN=[
 {s:'2026-11-17T02:00:00Z',e:'2026-11-24T01:59:59Z',type:['new','fest'],st:[
  ['Iroha (Swimsuit)','E','special','Striker','DPS','SS+','F','go','DPS đạn đỏ đánh boss giáp đỏ kiểu hai DPS cùng gánh: đầu trận chọn đồng đội Crit DMG cao nhất làm Partner. EX 4 cost bắn chắc chắn chí mạng 1.674% lên 1 địch và gắn Vali 15 giây; Partner gây bao nhiêu damage lên địch, Vali tích lại gấp 1,5 lần rồi nổ thành damage cố định không phụ thuộc giáp. Đi cặp Ibuki (Swimsuit) là mạnh nhất. Raid JP: Nightmare Train 96,8%, Hieronymus 61,8% tự có và 42,5% đi mượn. Hàng Fest, Điểm JP 10/10, nên quay; đầu tư UE3–UE4 như DPS chủ lực.'],
  ['Ibuki (Swimsuit)','E','special','Special','Buffer','SS+','F','go','Buffer slot Special nuôi hai DPS cùng lúc: đầu trận chọn 2 Striker làm bạn thân với 0 cost, sau đó EX 3 cost tăng 60,7% Crit DMG cho cả hai trong 28 giây; hai người bạn dùng EX đủ 4 lần thì buff mạnh thêm 1,2 lần suốt trận. Normal cứ 30 giây buff thêm theo vai trò từng người. Cực hợp Iroha (Swimsuit) vì EX của Iroha chắc chắn chí mạng, ăn trọn buff. Raid JP: Nightmare Train 99,6%, Drum Crab 96,8%. Hàng Fest, nên quay nhất là khi đã lấy Iroha; không bắt buộc UE cao, UE2 kéo dài buff là đẹp.'],
  ['Rio','M','elastic','Special','Buffer','SS+','F','go','Buffer slot Special độc nhất: EX 2 cost chép thẻ EX của 1 Striker đồng đội thành thẻ dùng thêm một lần, thẻ chép rẻ hơn bản gốc 1 cost, kèm tăng 51,4% ATK cho người đó trong 20 giây. DPS chủ lực được bắn EX hai lần liên tiếp, healer thì hồi máu hai lần; Normal còn giảm DEF địch. Raid JP gần như trận nào cũng có: Hod 98,5%, Binah giáp vàng 95,8%, Shiro & Kuro giáp đỏ 90,9%, Drum Crab 86,4%. Hàng Fest, nên quay vì không ai thay được cơ chế chép EX; UE2 là đẹp, UE1 dùng tạm vẫn ổn.'],
  ['Neru (School)','P','elastic','Striker','DPS','SS+','F','go','DPS đạn vàng đơn mục tiêu mạnh nhất game cho boss giáp vàng. EX hai nấc: lần đầu 1 cost vào trạng thái đấu tay đôi 70 giây với 1 địch, sau đó EX thành đòn 4 cost gây 1.469% damage, mỗi lần dùng cộng thêm một tầng tăng damage tối đa 5 tầng, trận càng dài càng đau, hợp boss máu dày. Raid JP: Binah giáp vàng 81,6% tự có và 17,7% đi mượn. Hàng Fest, nên quay nếu chưa có DPS đạn vàng chủ lực; UE2 dùng được, UE4 lý tưởng. Đô thị mạnh, Trong nhà yếu nên vẫn cần Mika cho trận Trong nhà.']]},
 {s:'2026-11-24T02:00:00Z',e:'2026-12-08T01:59:59Z',type:['new','perm'],st:[
  ['Sena (Casual)','S','heavy','Striker','Healer','S','','maybe','Healer Striker chuyên hồi máu liên tục: EX 5 cost gắn hồi máu cho đồng đội trong vùng tròn suốt 32 giây (53% trị liệu), NS cứ 40 giây lại tăng trị liệu, tốc đánh của bản thân. Đất dụng rõ nhất là Kurokage, nơi máu xám bào cả đội liên tục, cần hồi bền thay vì hồi một cục; raid thường JP gần như không dùng (cao nhất Perorodzilla 2,3%). Chỉ tỏa sáng ở một boss, EX lại đắt nên verdict cân nhắc: quay nếu bạn thiếu healer hồi liên tục cho Kurokage. Hàng thường trực, UE2 trở lên mới đủ lượng hồi.'],
  ['Juri (Part-Timer)','M','light','Striker','Tank','A','','skip','Tank đạn xanh chịu đòn kèm hiệu ứng: EX gây Chill và Sợ hãi, bản thân bị khống chế thì tự hồi máu nên càng bị đánh càng lì. Đất dụng gần như chỉ có Hovercraft phase 1; raid khác dữ liệu JP gần như không ai dùng (cao nhất 0,03% ở Perorodzilla). Ngoài Hovercraft tank khác làm tốt hơn, em là hàng thường trực quay lệch vẫn ra. Chỉ cân nhắc khi đua hạng Hovercraft thiếu tank hợp cơ chế, hoặc thích nhân vật.'],
  ['Nagusa','S','elastic','Striker','DPS','ngoài top A','','skip','DPS đạn tím đánh càng đau khi địch còn nhiều máu, EX mạnh gấp khoảng 3 lần ở đầu trận nên hợp mở màn dồn damage. Đất dụng hẹp ở Final Restriction Release: Tier JP xếp SS Tiphareth giáp tím, S ở Yesod; raid thường JP gần như không ai dùng (cao nhất 0,03%). DPS đạn tím khác ổn định suốt trận hơn, em không có trong bảng tier JP, hàng thường trực. Chỉ cân nhắc khi đua hạng Tiphareth/Yesod, hoặc thích nhân vật.'],
  ['Niya','S','heavy','Special','DPS','A','','skip','DPS đạn tím slot Special kiêm hỗ trợ: EX 4 cost giảm DEF địch trong vùng tới 33,3%, càng nhiều địch càng đau, Sub Skill tăng hồi cost cả đội. Đất dụng Kurokage, Tiphareth, Joint Firing Drill phòng thủ theo tier JP; mức dùng JP thấp, cao nhất 1,25% ở Perorodzilla. Ai đã có Mika (Swimsuit) hoặc Hanako (Swimsuit) thì hai em đó mạnh hơn; Niya là hàng thường trực. Chỉ cân nhắc khi thiếu DPS đạn tím slot Special, đua hạng Kurokage, hoặc thích nhân vật.']]},
 {s:'2026-12-08T02:00:00Z',e:'2026-12-22T01:59:59Z',type:['new','perm'],st:[
  ['Kokoro','M','special','Striker','Buffer','SS','','go','Buffer slot Striker: EX 2 cost đổi qua lại hai dạng buff cho 1 đồng đội, tăng tới 69,2% damage EX rồi tới 69,2% damage đòn thường, Normal và Sub; lần đầu buff một Attacker thì hiệu ứng dài gấp 3. Normal giảm tới 24,7% ATK boss. Raid JP: Goz 65,1% tự có và 13,9% đi mượn, Shiro & Kuro 64,1%. Hàng thường trực nhưng nên quay vì rẻ và đa dụng; UE tăng thời gian buff, không cần UE cao ngay. Lưu ý giáp xanh của em bị đạn xanh của Perorodzilla khắc, độ khó cao dễ gục.'],
  ['Kotone','E','special','Striker','Tank','S','','maybe','Tank giáp xanh: EX 2 cost tự hồi máu, nạp đạn ngay, đòn thường mạnh hơn tới lần nạp sau, đứng tuyến đầu khá lì. Cứ 35 giây tăng tới 15,7% damage EX cho 3 đồng đội, đòn thường có 30% cơ hội giảm tới 12,3% DEF mục tiêu. Raid JP dùng rất ít: cao nhất Nightmare Train 6,5%, boss khác dưới 0,5%. Hàng thường trực, cân nhắc: chỉ quay nếu dư Pyroxene sau Kokoro trong cùng đợt banner hoặc thiếu tank giáp xanh; quay lệch banner khác vẫn ra được. UE chỉ thêm hồi máu, không bắt buộc.']]},
 {s:'2026-12-22T02:00:00Z',e:'2027-01-05T01:59:59Z',type:['rerun','limited'],
  note:['<b>Đợt trộn:</b> Seia (Swimsuit) và Hasumi (Swimsuit) là Limited mở lại; Kasumi (Swimsuit), Moe (Swimsuit) và Fubuki (Swimsuit) là hàng thường trực, sau đợt vẫn lệch ra ở banner khác được.'],st:[
  ['Kasumi (Swimsuit)','P','special','Special','Buffer','A','','skip','Buffer Special chuyên hỗ trợ đội đạn vàng: SS tăng 30,2% hiệu quả đạn vàng cho cả đội khi có mặt, EX 3 cost đánh 1 địch, nếu địch giáp vàng thì gắn thêm 41% damage khắc hệ phải chịu trong 28 giây, tức boss giáp vàng ăn damage đạn vàng đau hơn. Đất dụng hẹp mà rõ: Geburah giáp vàng có 22,1% đội top JP tự mang, 30,7% đi mượn, ngoài ra gần như không ai dùng. Tier JP: A nên verdict bỏ qua, trừ khi bạn đua Geburah giáp vàng, thiếu buffer đạn vàng. Hàng thường trực, UE2 là mức dừng hợp lý.'],
  ['Seia (Swimsuit)','P','special','Striker','Buffer','SS','L','maybe','Buffer slot Striker, bản thay Kisaki ở hàng trước: EX 3 cost tăng 74,1% damage EX cho 1 đồng đội trong 25 giây, thấp hơn Kisaki (80,7%) nhưng lâu hơn hẳn (25 giây so với 15 giây), buff vào nhanh và không chiếm slot Special, đội còn chỗ cho buffer giảm cost. Normal còn hồi máu cho mình và 1 đồng đội. Raid JP: Binah giáp vàng 97,5%, Shiro & Kuro 85,5%, Goz giáp vàng 74,1%. Cân nhắc: ai đã có Kisaki thì hai em thay phiên tùy trận; nhưng đây là hàng limited, lỡ là chờ rerun, nên nâng tới UE2.'],
  ['Hasumi (Swimsuit)','P','light','Striker','DPS','S','L','pvp','DPS đạn vàng diện rộng, đất chính là PvP: EX 5 cost bắn hình quạt rất dài 866% xuyên qua tank tới hàng sau, tầm 750, có vật cản che nên đứng sau khá an toàn; càng trúng nhiều địch, Crit DMG càng tăng cho phát sau. Ở JP em là DPS hàng đầu PvP, còn raid gần như không ai dùng, cao nhất 0,2% ở Hod. Chỉ quay nếu bạn đua hạng PvP cao và chưa có em; không chơi PvP thì bỏ qua, để Pyroxene cho Seia (Swimsuit) trong cùng đợt banner. Hàng limited; dùng thì nâng sao cao, UE1 đã có mặt rõ trong PvP.'],
  ['Moe (Swimsuit)','S','special','Striker','DPS','ngoài top A','','skip','DPS đạn tím dồn damage một mục tiêu: EX 6 cost gây tới 1.892% ATK lên địch được chọn, damage phụ lên địch quanh đó, Sub Skill cộng damage đánh địch cỡ lớn. Cost rất nặng nên nhịp EX chậm, Nhận xét JP ít nội dung dùng tới, dữ liệu JP gần như không ai dùng (cao nhất 0,01%). DPS đạn tím khác rẻ cost, ổn định hơn, em là hàng thường trực. Chỉ cân nhắc khi thiếu hẳn DPS đạn tím, sưu tầm, hoặc thích nhân vật.'],
  ['Fubuki (Swimsuit)','E','heavy','Special','DPS','A','','skip','DPS đạn đỏ slot Special: EX 4 cost đánh ba vòng tròn lồng nhau, vòng trong tới 1.102%, xuyên qua khiên địch; Sub Skill cộng 30,2% hiệu quả đạn đỏ cả đội. Đất dụng chính Geburah, EX xuyên khiên phá cột băng nhanh, dữ liệu JP khoảng 6,28% đội top dùng ở Geburah giáp đỏ. Ai đã có Hina (Dress) hoặc Iroha (Swimsuit) gánh damage đạn đỏ thì càng không cần em; em là hàng thường trực. Chỉ cân nhắc khi đua hạng Geburah thiếu người phá cột băng, hoặc thích nhân vật.']]},
 {s:'2027-01-05T02:00:00Z',e:'2027-01-19T01:59:59Z',type:['new','perm'],st:[
  ['Anna','P','light','Striker','DPS','A','','skip','DPS đạn vàng khởi động chậm: EX 6 cost đánh một mục tiêu tới 2.235%, cả đội hạ địch tích Huân chương cộng damage, đủ 4 cái EX chắc chắn chí mạng. Mạnh ở màn nhiều lính như Chesed, Tiphareth giáp vàng theo tier JP, boss đứng một mình tích rất lâu; dữ liệu JP gần như không ai dùng, cao nhất 0,14% ở Hod. Neru (School) và Mika mạnh hơn sẵn, em là hàng thường trực. Chỉ cân nhắc khi thiếu DPS đạn vàng đánh đông, hoặc thích nhân vật.'],
  ['Erina','S','light','Special','Buffer','A','','skip','Buffer slot Special cấp khiên kèm buff: EX 3 cost tạo khiên cho đồng đội trong vùng, thả Pudding tăng ATK tới 26,5%, Sub Skill cộng 17,3% ATK cả đội. Đất dụng gần như chỉ Tiphareth ở Final Restriction Release, Tier JP xếp SS; raid thường JP gần như không ai dùng, cao nhất 0,07% ở Drum Crab. Ngoài Tiphareth buffer như Kaede thay được phần lớn, em là hàng thường trực. Chỉ cân nhắc khi đua hạng Tiphareth, hoặc thích nhân vật.']]},
 {s:'2027-01-19T02:00:00Z',e:'2027-02-02T01:59:59Z',type:['new','perm'],
  note:['<b>Đợt trộn:</b> Miyako (Swimsuit) và Saki (Swimsuit) là rerun; không phải mọi em trong đợt đều mới. Em không có nhãn Limited/FEST cạnh tên là hàng thường trực.'],st:[
  ['Tsumugi','P','special','Striker','Tank','A','','skip','Tank đạn vàng gây hỗn loạn: EX 3 cost đánh vùng tới 640%, gây Confusion tới 5 giây, sau EX giảm damage nhận, cứ 40 giây tự hồi máu. Đất dụng Chesed và PvP, Tier JP xếp SS ở Chesed; dữ liệu JP khoảng 3,89% đội top dùng ở Nightmare Train, boss khác gần như không. Ai đã có Tsubaki làm tank chính thì càng không cần em; em là hàng thường trực. Chỉ cân nhắc khi đua hạng Chesed, PvP cần khống chế diện rộng, hoặc thích nhân vật.'],
  ['Eri','S','special','Striker','DPS','A','','skip','DPS đạn tím đánh đơn: EX 5 cost gây tới 1.368% lên một mục tiêu, hạ địch bằng EX thường tích Magical Charge để đòn sau mạnh hơn, Normal Skill giảm kháng Crit DMG địch. Đất dụng rất hẹp, Tier JP chỉ chấm C Total Assault, A Grand Assault; dữ liệu JP gần như không ai dùng, cao nhất 0,03%. Ai đã có Mika (Swimsuit) hoặc Hanako (Swimsuit) thì hai em đó mạnh hơn hẳn; Eri là hàng thường trực. Chỉ cân nhắc khi sưu tầm hoặc thích nhân vật.'],
  ['Kanoe','M','heavy','Striker','Tank','S','','maybe','Tank giáp vàng tự lo được cho mình: EX 3 cost giải ngay 1 debuff trên bản thân kèm hồi máu liên tục 20 giây, NS giảm kháng chí mạng của địch trong vùng, SS tăng hồi cost cho cả đội. Đây là chìa khóa Perorodzilla độ khó cao, nơi tia laser gắn debuff trừ DEF bắt buộc phải giải: JP dùng em ở 84,7% đội top Perorodzilla và 20,3% ở Hod. Verdict cân nhắc vì đất dụng dồn vào một boss, nhưng thiếu em thì Perorodzilla Insane trở lên rất cực. Hàng thường trực, UE1 là dùng tốt, không cần đầu tư sâu.'],
  ['Miyako (Swimsuit)','E','heavy','Striker','Tank','A','','skip','Tank đạn đỏ máu dày, né cao: EX chỉ 2 cost, vừa chịu đòn vừa giảm kháng Crit DMG của địch để đội đánh đau hơn. Đất dụng là raid cần tank đạn đỏ như Gregorius, Chesed, nhưng mức dùng thật ở JP rất thấp, cao nhất 1,14% ở Geburah giáp đỏ. Tank khác thường thay được, em là hàng thường trực. Chỉ cân nhắc khi thiếu hẳn tank cho Gregorius, đua hạng boss đó, hoặc thích nhân vật.'],
  ['Saki (Swimsuit)','E','heavy','Striker','Buffer','A','','skip','Buffer Striker gắn debuff: EX 4 cost đánh một mục tiêu kèm 3 debuff giảm DEF, ATK và kháng chí mạng trong 50 giây, có mặt là bản thân và slot Special được cộng ATK. Đất dụng chính Gregorius và Geburah, dữ liệu JP khoảng 6,51% đội top dùng ở Geburah giáp đỏ. Ngoài đó debuffer khác gọn hơn, em là hàng thường trực. Chỉ cân nhắc khi đua hạng hai boss này thiếu debuff dài, hoặc thích nhân vật.']]},
 {s:'2027-02-02T02:00:00Z',e:'2027-02-09T01:59:59Z',type:['rerun','perm'],st:[
  ['Marina (Qipao)','P','heavy','Striker','DPS','A','','skip','DPS đạn vàng gây Poison theo thời gian, damage không chí mạng nên không hợp buffer Crit như Ako, Himari. Đất dụng chính Chokmah giáp vàng ở Final Restriction Release, Tier JP xếp SS; raid thường chỉ tier A, dữ liệu JP gần như không ai dùng (cao nhất 0,08% ở Hod), PvP mức S. Hàng thường trực, quay lệch vẫn ra. Chỉ cân nhắc khi đua hạng Chokmah, chơi PvP nghiêm túc, hoặc thích nhân vật.'],
  ['Tomoe (Qipao)','M','special','Special','Buffer','S','','maybe','Buffer Special kiêm người xếp lại đội hình: EX 3 cost dời tối đa 5 đồng đội hoặc địch trong vùng tròn tới điểm chỉ định, đồng đội được cấp khiên và tờ rơi, địch bị giảm 24,7% DEF; NS buff ATK cho đồng đội ATK cao nhất, càng nhiều tờ rơi buff càng lớn, SS cộng ATK cho đội đạn xanh. Đất dụng là nội dung khó cần gom địch hoặc cứu vị trí đội, nhưng raid JP dùng rất ít (cao nhất Geburah 0,6%). Verdict cân nhắc cho người thích đội đạn xanh, không phải mảnh ghép bắt buộc. Hàng thường trực, UE1 là đủ.'],
  ['Kanna','P','heavy','Special','DPS','ngoài top A','','skip','DPS đạn vàng slot Special kiểu tích damage: EX 3 cost đánh dấu một địch 15 giây, tích lại một phần damage đồng đội gây lên địch đó rồi nổ thêm, Sub Skill cộng ATK cho đồng đội đạn vàng. Đất dụng hẹp ở Hod, Hovercraft theo tier JP, mức dùng JP rất thấp, cao nhất 0,29% ở Geburah giáp vàng. Slot Special thường dành buffer mạnh hơn, em không có trong bảng tier JP, hàng thường trực. Chỉ cân nhắc khi thiếu DPS đạn vàng phụ, hoặc thích nhân vật.'],
  ['Noa','M','special','Striker','Buffer','A','','skip','Buffer Striker chuyên tập hỏa: EX gắn Focus Fire kéo dài kèm giảm DEF hệ số cao lên một địch, Sub Skill kéo dài thời gian EX của đồng đội. Đất dụng chính Goz và đội tập hỏa ở Yesod, mức dùng JP thấp, cao nhất 1,67% ở Hieronymus. Ngoài boss cần tập hỏa, buffer khác đa dụng hơn, em là hàng thường trực. Chỉ cân nhắc khi đua hạng Goz/Yesod thiếu người tập hỏa giảm DEF, hoặc thích nhân vật.']]},
 {s:'2027-02-09T02:00:00Z',e:'2027-02-23T01:59:59Z',type:['new','limited'],st:[
  ['Hifumi (Racing)','E','special','Striker','DPS','S','L','maybe','DPS đạn đỏ kiểu hai DPS: EX gốc 1.220%, mỗi lần Attacker đồng đội dùng EX em tích một tầng tăng damage, đủ 4 tầng thì mạnh gấp 3, khoảng 3.663%. Bạn hợp nhất là Hina (Dress): Hina bắn trọn một lượt là Hifumi đầy tầng ngay. Normal còn khiến địch giáp đỏ nhận thêm khoảng 15,8% damage. Raid JP: Nightmare Train 90,4%, Goz giáp đỏ 31,8% tự có và 68,3% đi mượn. Cân nhắc vì thiếu bạn đồng hành mạnh thì yếu hẳn; hàng limited, đầu tư như DPS chủ lực, ưu tiên sau Azusa (Racing).'],
  ['Azusa (Racing)','E','special','Special','Buffer','SS','L','go','Buffer slot Special cho đội đạn đỏ: EX 4 cost gọi em ra sân cổ vũ 45 giây, hồi máu diện rộng, tăng 22,2% ATK cho đồng đội quanh mình và cứ 12 giây cộng 91,8% hiệu quả đạn đỏ, tổng buff cao hơn cả Hoshino (Swimsuit). Tự tăng hồi cost nên EX thực tế chỉ tốn khoảng 1,5 cost. Hai bảng JP chấm 9,7/10 và 9,5/10; mới ra ở JP, Goz giáp đỏ đã có 48,5% đội top dùng. Hàng limited nên nên quay, lỡ là chờ rerun; nâng UE2 để buff không đứt quãng, ưu tiên hơn Hifumi (Racing) trong cùng đợt banner này.']]},
 {s:'2027-02-23T02:00:00Z',e:'2027-03-02T01:59:59Z',type:['new','perm'],st:[
  ['Miyo','S','elastic','Striker','Buffer','A','','skip','Buffer Striker hiếm hoi buff tốc đánh cho nhiều đồng đội cùng lúc, bản thân tự gây damage khá nhờ Sub Skill. Đất dụng gần như chỉ Yesod phase 2, nơi đội cần bắn nhanh qua cơ chế; raid khác dữ liệu JP gần như không ai dùng, cao nhất 0,15% ở Nightmare Train. Ngoài Yesod buffer ATK/Crit hiệu quả hơn, em là hàng thường trực. Chỉ cân nhắc khi đua hạng Yesod thiếu buff tốc đánh diện rộng, hoặc thích nhân vật.'],
  ['Fuyu','S','special','Striker','Buffer','S','','maybe','Buffer Striker rẻ và dễ ghép đội: EX chỉ 2 cost giảm 47,2% DEF của 1 địch trong 22 giây, NS tăng tốc đánh cho đồng đội xung quanh, vừa mở cửa sổ dồn damage vừa giúp đội đánh nhanh hơn. Đất dụng chính là boss cần giảm DEF liên tục như Hieronymus (5,9% đội top JP) và Binah (4,9% giáp tím), nhưng tỉ lệ dùng còn thấp vì nhiều lựa chọn giảm DEF khác cạnh tranh. Verdict cân nhắc: đáng lấy nếu bạn thiếu người giảm DEF rẻ, đủ đội hình rồi thì bỏ qua cũng không sao. Hàng thường trực, UE1 là đủ.'],
  ['Ritsu','M','special','Special','Buffer','A','','skip','Buffer slot Special buff tốc đánh: EX 3 cost tăng tốc đánh một đồng đội tới 100%, Sub Skill cộng 17,3% Crit DMG cả đội, đồng đội chí mạng đủ nhiều còn giảm DEF địch. Đất dụng chính Set ở Final Restriction Release, hợp Shiroko*Terror, Momoi (Maid); dữ liệu JP khoảng 3,42% đội top dùng ở Drum Crab. Ngoài Set buffer ATK/Crit dễ dùng hơn, em là hàng thường trực. Chỉ cân nhắc khi đua hạng Set/Drum Crab, hoặc thích nhân vật.']]},
 // Kisaki / Shiroko (Swimsuit) / Reijo rerun window: Game8 JP scores 10 / 10 / 8 (game8.jp/blue-archive/643517, 643599, 643518, updated 28/10/2026), tiers SS+ / SS+ / A via data/tier.js; Kamigame pull advice 18/11/2026 (Kisaki must-have for raid ranks, Reijo skippable); raid usage from data/usage.js (YuzuTrends, 09/12/2026); window dates from ba.joexyz.online
 {s:'2027-03-02T02:00:00Z',e:'2027-03-09T01:59:59Z',type:['new','perm'],
  note:['<b>Đợt trộn:</b> Kisaki và Shiroko (Swimsuit) là rerun, chỉ Reijo là học sinh mới của đợt này. Cả ba đều thường trực.'],st:[
  ['Kisaki','S','elastic','Special','Buffer','SS+','','go','Buffer slot Special mạnh nhất nhì game: EX 3 cost tăng tới 80,7% damage EX cho 1 đồng đội trong 15 giây, SS tăng hồi cost cả đội, NS cấp khiên cho người máu thấp nhất. Điểm JP 10/10; dữ liệu raid JP gần nhất cho thấy gần như đội top nào cũng có em — Hod giáp tím gần 100%, Perorodzilla 99%, Hod giáp vàng 96%, Binah giáp đỏ 89%. Hàng thường trực nên quay lệch ở banner khác vẫn có thể ra, nhưng chưa có thì đây là đợt nên lấy. Đã có em ở UE2 rồi thì không cần quay thêm.'],
  ['Shiroko (Swimsuit)','M','light','Special','DPS','SS+','','go','Slot Special đa năng không có người thay thế: EX giảm DEF mạnh kèm damage hệ số cao, đầu trận giảm 1 cost EX cho cả đội và buff tỉ lệ chí mạng, SS tăng hồi cost (không cộng dồn với Himari hay Kisaki). Điểm JP 10/10, khuyên ai chưa có đều nên lấy, nhất là nếu muốn giữ hạng cao PvP — mở màn nhanh hơn đối thủ là lợi thế quyết định. Raid JP: Geburah gần 99%, Hod giáp đỏ 84%, Shiro & Kuro 60%. Đợt rerun; ai định dùng vé chọn học sinh để đổi em thì có thể bỏ qua đợt này.'],
  ['Reijo','M','heavy','Striker','Buffer','A','','skip','Buffer chuyên khuếch đại sát thương theo thời gian: EX gắn trạng thái tăng mạnh damage Chill (lạnh) và Poison (trúng độc) lên mục tiêu — phải dùng EX trước khi đồng đội gắn hiệu ứng thì mới ăn buff. Đất dụng gần như chỉ có FRR Chokmah, nơi em là lựa chọn tối ưu ở tầng cao, ghép với Azusa (Swimsuit) hay Saori (Swimsuit) hệ Chill, hoặc Marina (Qipao) hệ Poison. Raid thường gần như không ai dùng (dưới 2% ở mọi boss theo dữ liệu JP), Điểm JP 8/10 và khuyên không cần quay. Hàng thường trực; Pyroxene đợt này để dành cho Kisaki và Shiroko (Swimsuit).']]},
 // Manami / Urara: Game8 JP reviews (game8.jp/blue-archive/844626, 844627, updated 25/11/2026); window dates from ba.joexyz.online
 {s:'2027-03-09T02:00:00Z',e:'2027-03-23T01:59:59Z',type:['new','perm'],st:[
  ['Urara','P','special','Special','Buffer','SS+','','go','Điểm JP 10/10, SS ở gần như mọi boss TA/GA, JFD và FRR (chỉ Geburah C). EX 2 cost: cho 1 đồng đội Cost Over (dùng EX khi chưa đủ cost, nợ tối đa 5 cost) + ATK +75,5% trong 25 giây. SS +17,3% ATK cả đội, BS cấp khiên cho người máu thấp nhất. Là người thứ 2 có Cost Over sau Nagisa (Swimsuit); có cả hai thì thay phiên nhau được. Lưu ý: Cost Over chỉ chạy khi đội đủ người và chưa ai gục.'],
  ['Manami','S','special','Striker','Tank','S','','maybe','Tank giáp xanh kiêm DPS phụ hệ đạn tím: EX 4 cost xả hết đạn vào 1 địch rồi tích toàn bộ damage cả đội gây lên địch đó trong 10 giây, hết giờ nổ thành damage đạn tím (giống Wakamo), đồng thời tự tăng DEF; NS tự nạp đạn, hồi máu nên đứng sân khá bền. Điểm JP 9/10, xếp SS ở Yesod, nơi em đi cùng Mika (Swimsuit) và Hanako (Swimsuit); ngoài Yesod chỉ mức C–B, raid JP gần như chưa dùng. Verdict cân nhắc: quay khi Global sắp có Yesod, còn lại để dành Pyroxene. Hàng thường trực, UE1 là đủ.']]},
 // Magical window: tiers from Game8 JP via data/tier.js (Suzumi + Reisa SS, Shimiko + Ui S, Tsukuyo A); Kamigame scores Reisa 9.6 / Suzumi 9.5 (kn-q.com rerun roundup, 06/12/2026); Shimiko (Magical) launched JP 09/12/2026, Kamigame 8.5/10 provisional A, AppMedia B / pull 2-5 unless UE3-4, Wikiru top Kaiten phase-1 AoE with Yakumo, YuzuTrends usage % not in yet 17/12 (Kaiten JP opened 16/12) — verdict maybe, permanent; window dates from ba.joexyz.online
 {s:'2027-03-23T02:00:00Z',e:'2027-04-06T01:59:59Z',type:['new','limited'],
  note:['<b>Đợt trộn:</b> Suzumi (Magical) và Reisa (Magical) là Limited mới; Shimiko (Magical) mới nhưng thường trực; Ui và Tsukuyo là rerun thường trực.'],st:[
  ['Suzumi (Magical)','S','special','Striker','Buffer','SS','L','go','Buffer limited buff được cả vật triệu hồi: EX 5 cost tăng 51,4% ATK cho Striker, vật triệu hồi, cộng 25,9% damage đòn thường, Normal, Sub skill trong 41 giây (không tính damage EX), NS giảm né tránh của địch, dùng EX xong hồi cost rất nhanh. Đất dụng chính là Yesod Insane/Torment, gần như bắt buộc nếu đua thứ hạng; Drum Crab cũng dùng nhiều với 32,2% đội top JP. Verdict nên quay vì limited, lỡ đợt này chờ rerun khoảng 1 năm, nhưng ưu tiên sau Reisa (Magical) nếu Pyroxene eo hẹp. UE1 là đủ dùng.'],
  ['Reisa (Magical)','S','special','Special','Healer','SS','L','go','Healer limited hàng đầu ở slot Special: EX 4 cost triệu hồi phân thân đứng sân 22 giây, cứ 4 giây hồi máu diện rộng cho đồng đội trong vùng (tổng gần 340% trị liệu) kèm buff 22,3% ATK, SS cộng 17,3% ATK thường trực cho cả đội, còn buff Crit DMG. Hồi máu và buff gói chung một slot nên đội nào cũng ghép được: Drum Crab 24,9% đội top JP, Perorodzilla 7,4%, Hod 5,2%. Điểm JP 9,6/10, verdict nên quay, ưu tiên số một của đợt banner này vì limited, lỡ là chờ rerun khoảng 1 năm. UE1 là mức hợp lý.'],
  ['Shimiko (Magical)','E','light','Striker','DPS','S','','maybe','DPS đạn đỏ diện rộng, EX 4 cost gây 1.127% damage vòng tròn chỉ định mặt đất, thêm sát thương lên địch cỡ trung. Tier JP xếp S, điểm JP 8,5/10 (hạng A tạm thời, chờ màn trình diễn thật ở Kaiten). Đất dụng chính: Kaiten phase 1 — xếp em là DPS diện rộng hàng đầu khi đi cùng Yakumo gom địch, bản nâng cấp hoàn toàn của Aru — cùng Joint Firing Drill Breakthrough và Gregorio. NS cứ 30 giây lại giảm 16,8% kháng Crit DMG của đồng đội xung quanh để tự buff +54,6% ATK, nguy hiểm cho đội ở độ khó cao; cần đầu tư UE3–UE4 mới phát huy, không nâng nổi thì khuyên không cố quay. Hàng thường trực, không limited: cùng đợt banner còn Suzumi/Reisa (Magical) limited SS, ưu tiên Pyroxene cho hai em đó trước, Shimiko quay lệch ở banner khác vẫn có thể ra.'],
  ['Ui','E','light','Striker','Buffer','S','','maybe','Buffer giảm cost ở Striker: EX nâng tối đa chỉ 3 cost, giảm nửa cost EX cho 1 đồng đội trong 2 lần dùng liên tiếp, buff Crit DMG cho người đó; NS tăng tỉ lệ chí mạng cho đồng đội xung quanh. Cặp với DPS EX đắt như Mika thì tiết kiệm nhiều cost, mở màn nhanh, dồn damage sớm; nhưng meta raid JP gần như không còn dùng em (cao nhất Hod 0,7%) vì nhiều buffer mới mạnh hơn. Verdict cân nhắc: chỉ quay nếu chưa có, chơi đội DPS EX đắt. Thường trực rerun, UE1 là đủ, ưu tiên sau hai em limited.'],
  ['Tsukuyo','M','light','Striker','Tank','A','','skip','Tank đạn xanh né tránh, tự hồi máu: EX 3 cost gắn hiệu ứng 30 giây, mỗi lần bị đánh lại hồi máu, tối đa 100 lần, càng bị đánh nhiều càng khó gục; NS cứ 7 đòn thường lại đánh mạnh, giảm tới 51,6% DEF nếu địch cỡ trung, bị khống chế cũng tự hồi máu. Nghe bền nhưng raid JP gần như không dùng (cao nhất Perorodzilla 0,4%), đất dụng chủ yếu PvP hoặc khi đội đạn xanh thiếu tank, dù Điểm JP 9,0/10 nhờ Kaiten, Hovercraft. Tier JP: A, verdict bỏ qua. Hàng thường trực, UE1 là đủ nếu sau này cần.']]},
 // Ikumi / Mami: JP launch 23/12/2026, Global window predicted from JP cadence (not confirmed by Joe yet);
 // Game8 JP Ikumi 9.0/10 tier S, Mami 8.5/10 tier A; Kamigame Ikumi 8.5, Mami 8.0 (checked 23/12/2026).
 // No YuzuTrends usage yet (no JP raid season since launch), so no usage % is claimed; verdicts are day-one JP provisional.
 {s:'2027-04-06T02:00:00Z',e:'2027-04-20T01:59:59Z',type:['new','perm'],st:[
  ['Ikumi','S','special','Striker','Tank','S','','maybe','Tank giáp xanh kiêm người giảm DEF và tập trung hỏa lực: EX 4 cost tự tăng xuyên giáp 1.001, hiệu quả cơ bản 52,8% và tốc độ đánh 64,3% trong 42 giây; dùng EX thì Normal Skill gắn tập trung hỏa lực lên 1 địch 35 giây, địch giáp tím còn chịu thêm 11,7% sát thương đạn tím. Sub Skill cứ tấn công là 50% cơ hội giảm 8,8% DEF địch 19 giây (hồi 10 giây), gặp địch Extra Large thì giảm tới 26,3% mà không tốn cost. Đất dụng dự kiến là Yesod phase 2 (các bảng JP đều xếp SS ở đó); địa hình trong nhà S cộng giảm DEF miễn phí lên địch Extra Large cũng hợp Hieronymus trong nhà, nhưng chưa có dữ liệu mức sử dụng nên chưa thể gọi là trụ cột Lunatic đã được chứng minh; nhưng em không có khiêu khích, khiên hay hồi máu nên không phải tank thuần, cũng không thay được Noa ở raid thường. Hai bảng JP chấm 9,0/10 và 8,5/10. Verdict cân nhắc, thiên về chờ lệch: hàng thường trực, chưa có dữ liệu mức sử dụng raid JP nên đây là đánh giá sơ bộ ngày đầu bản Nhật, đợt Global là dự đoán chưa xác nhận. UE không có mốc bắt buộc, UE3 nâng địa hình trong nhà lên SS chỉ đáng khi thật sự dùng ở raid trong nhà.'],
  ['Mami','S','heavy','Special','DPS','A','','skip','DPS đạn tím đơn mục tiêu ở slot Special: EX 6 cost gây 3.547% sát thương lên 1 địch, Normal Skill chu kỳ 35 giây tăng 29% ATK cho đồng minh Special trong 30 giây, Sub Skill tăng 17,3% Crit DMG cho cả đội thường trực. Đất dụng dự kiến hẹp: Tiphereth giáp tím (xếp SS), Kurokage Đại quyết chiến (xếp A) và Geburah giáp tím nếu mùa đó xuất hiện; EX đắt 6 cost lại chiếm slot Special vốn thường phải nhường buffer hoặc healer, và em không đủ thay Rena trong đội DPS slot Special. Hai bảng JP chấm 8,5/10 và 8,0/10. Hiện tại em yếu, nhưng không phải phế: ngách Tiphereth/Kurokage vẫn còn đó nếu mùa giáp tím tới. Verdict bỏ qua, chờ lệch: hàng thường trực, chưa có dữ liệu mức sử dụng raid JP nên đây là đánh giá sơ bộ ngày đầu bản Nhật, đợt Global là dự đoán chưa xác nhận; chỉ quay ngay nếu thích nhân vật hoặc muốn tự chủ Tiphereth/Kurokage. Nếu đã có thì UE2 là mốc dừng hợp lý, UE3 nâng địa hình ngoài trời lên SS chỉ khi raid ngoài trời thật sự cần.']]}
,
 // Recollection Fest rerun (im2, 24/12/2026): window + 7 Fest students from Joe live data, overlapping
 // week 2 of Ikumi/Mami. Usage % from data/usage.js (YuzuTrends, 15/12/2026). JP Recollection gave
 // 100 Eleph of the picked student; Global bonus not confirmed, so the note says so plainly.
 {s:'2027-04-13T02:00:00Z',e:'2027-04-20T01:59:59Z',type:['recollection'],
  note:['<b>Cơ chế:</b> chọn 1 em làm pickup trong 7 em Fest dưới đây, chồng tuần hai của đợt Ikumi/Mami.',
  '<b>Bảo đảm:</b> 100 lượt bảo đảm 3★ với 50% ra em đã chọn, 200 lượt bảo đảm nhận em đó (spark).',
  '<b>Ưu tiên nếu chưa có:</b> Hoshino (Swimsuit) → Hina (Dress) → Hoshino (Armed).',
  '<b>Pyroxene:</b> spark cần 24.000; bấm viên Pyroxene ở màn này để xem số cộng dồn tới 13/04 theo ngày hiện tại.',
  '<b>Đánh đổi:</b> quay chắc ở đây tốn quỹ spark của đợt Fest kế tiếp trong lịch, chỉ dồn hết khi em chọn là mảnh ghép còn thiếu thật sự.',
  '<b>Chưa khẳng định:</b> bản JP có thưởng 100 Eleph của em đã chọn, Global chưa khẳng định có thưởng này.'],
  st:[
  ['Hoshino (Swimsuit)','E','special','Striker','Buffer','SS+','F','go','Buffer đạn đỏ gần như bắt buộc ở raid giáp đỏ: EX 5 cost ở Lv5 buff đồng đội quanh em +39% ATK và +99% hiệu quả đạn đỏ trong 50 giây, Sub cộng hồi cost cho đội khi EX còn hiệu lực, Normal tự hồi máu nên đứng sân bền. Mức sử dụng raid JP: Nightmare Train 99,9%, Hieronymus 99,8%, Shiro & Kuro giáp đỏ 99,6%, Binah giáp đỏ 98%. Verdict nên quay nếu chưa có, ưu tiên số một của đợt Recollection này. Hàng Fest, ngoài đợt này chỉ chờ Fest hoặc Recollection sau. UE1 là đủ vì buff tính theo % ATK người nhận, UE không làm buff mạnh hơn.'],
  ['Hina (Dress)','E','elastic','Striker','DPS','SS+','F','go','DPS đạn đỏ đơn mục tiêu hàng đầu: EX 6 cost vào tư thế bắn tập trung 10 giây, bắn 3 phát xuyên thẳng hàng, phát cuối 1.288% và luôn ra đủ sát thương, Sub cộng thêm hiệu quả đạn đỏ khi đang bắn và miễn khiêu khích. Mức sử dụng raid JP: Nightmare Train 99,9%, Goz giáp đỏ 98,7%, Hod giáp đỏ 89,2%, Binah giáp đỏ 87,9%. Verdict nên quay nếu chưa có, ưu tiên thứ hai sau Hoshino (Swimsuit) vì hai em đi cùng nhau ở gần như mọi boss giáp đỏ. Hàng Fest. UE3 là mốc đáng đầu tư khi em là DPS chính.'],
  ['Hoshino (Armed)','M','heavy','Striker','DPS','SS+','F','go','Hai dạng trong một: dạng Tank chạy tới điểm chọn dựng khiên vật cản bằng 69% HP của em và tự buff ATK, dạng Dealer là DPS đạn xanh. Mức sử dụng raid JP: Shiro & Kuro giáp đỏ 97,6%, Geburah giáp gốc 73,7%, Nightmare Train 69,4%, Drum Crab 55,8%. Verdict nên quay nếu chưa có, ưu tiên thứ ba của đợt này. Hàng Fest. UE2 gần như bắt buộc cho dạng Tank vì khiên tính theo HP tối đa, UE3 khi dùng thường xuyên.'],
  ['Hanako (Swimsuit)','S','heavy','Striker','DPS','SS+','F','maybe','DPS đạn tím diện rộng: EX chỉ 2 cost phun nước hình quạt 642%, còn nước trong thanh thì thẻ EX ở lại trên tay dùng liền nhiều lần, Normal giảm 21% DEF địch diện rộng. Kit mạnh ở map và đội cần dọn diện rộng, nhưng mức sử dụng raid JP gần đây thấp: cao nhất Perorodzilla 7%, các boss giáp tím khác dưới 2% vì chỗ đó Mika (Swimsuit) chiếm suất. Verdict cân nhắc thiên nên quay nếu chưa có DPS đạn tím diện rộng hoặc hay chơi map, còn thuần raid thì ưu tiên sau ba em trên. Hàng Fest. UE2 là mốc hợp lý.'],
  ['Mika','P','light','Striker','DPS','SS','F','maybe','DPS đạn vàng đơn mục tiêu: EX 6 cost đánh 1.540%, địch càng nhiều máu sát thương càng lớn tới gấp đôi, mọi đòn đều chí mạng. Mức sử dụng raid JP vẫn cao ở boss giáp vàng: Hod 96,2%, Goz giáp vàng 91,6%, Hod giáp vàng 91,8%, nhưng đất dụng hẹp hơn ba em ưu tiên và đội giáp vàng hiện có thêm lựa chọn mới. Verdict cân nhắc nếu chưa có DPS đạn vàng đơn mục tiêu, không phải lựa chọn đầu tiên của đợt Recollection. Hàng Fest. UE3 khi em là DPS chính của đội giáp vàng.'],
  ['Wakamo','M','light','Striker','DPS','SS','F','maybe','DPS đạn xanh tích sát thương: EX 4 cost đánh 325% rồi cộng dồn sát thương cả đội gây lên địch đó trong 10 giây và nổ lại thành sát thương đạn xanh, tối đa 1.322% ATK. Nghe mạnh nhưng mức sử dụng raid JP đã thấp: cao nhất Drum Crab 13,6%, còn lại dưới 3%. Verdict cân nhắc thấp, chỉ chọn khi thích nhân vật hoặc đội đạn xanh còn thiếu hẳn DPS đơn mục tiêu. Hàng Fest. UE3 mới phát huy, đầu tư Eleph khá nặng so với đất dụng hiện tại.'],
  ['Shiroko*Terror','M','special','Striker','DPS','SS','F','maybe','DPS đạn xanh gọi drone: EX 3 cost gọi drone 40 giây tăng mạnh đòn thường, tỉ lệ chí mạng và Crit DMG, tự mất 20% máu, sắp gục thì trụ lại 15 giây. Mức sử dụng raid JP: Drum Crab 51,8% là điểm sáng duy nhất, các boss khác dưới 4%. Verdict cân nhắc thấp, chỉ chọn khi nhắm Drum Crab hoặc thích nhân vật. Hàng Fest. UE3 là mốc nên dừng, không cần dồn thêm.']]}
].map(b=>({...b,S:new Date(b.s),E:new Date(b.e)}));
// banners from data/live.js: students written by hand keep their review; a new student gets verdict 'new' until reviewed
if(LV&&LV.banners){LV.banners.forEach(g=>{let b=BAN.find(x=>near(x.s,g.s)&&near(x.e,g.e));
  if(!b)BAN.push(b={s:g.s,e:g.e,S:new Date(g.s),E:new Date(g.e),st:[]});
  g.st.forEach(([n0,am,ar,slot,role,lim])=>{const n=n0==='Hoshino (Armed) / Dealer'?'Hoshino (Armed)':n0;if(!b.st.some(x=>x[0]===n))
   b.st.push([n,am,ar,slot,role,'chưa xếp',lim,'new','Tự thêm từ lịch banner dự đoán, chưa có nhận xét riêng.']);});});
 BAN.sort((p,q)=>p.S-q.S);}
banPrune(new Date());
const VD={go:'Nên quay',pvp:'Nên quay nếu chơi PvP',maybe:'Cân nhắc',skip:'Bỏ qua',new:'Chưa đánh giá'};
const ROLE={DPS:'DPS',Buffer:'Buffer',Healer:'Healer',Tank:'Tank'};
/* hl1 (28/12/2026): banner reviews reuse the student-sheet term look (.sk-num numbers,
   .sk-term dotted terms, shared #sktip) so the wall of text scans in layers. Only the
   first occurrence of each term per student gets a tooltip. ATK/DEF/Crit DMG entries are
   copied verbatim from the skills term dictionary; the rest are plain definitions kept
   here so the banner screen never lazy-loads data/skills.js (609K) just for tooltips. */
const BANTERM={
 ex:{title:'Kỹ năng EX',tip:'Kỹ năng chủ động tốn cost, người chơi tự kích hoạt khi thanh cost đủ. Đây thường là chiêu quyết định giá trị của học sinh.',cls:'special'},
 ns:{title:'Kỹ năng Normal (NS)',tip:'Kỹ năng tự kích hoạt theo chu kỳ trong trận, không tốn cost. Sách kỹ năng trong popup học sinh gọi là Basic.',cls:'special'},
 ss:{title:'Kỹ năng Sub (SS)',tip:'Kỹ năng bị động: hiệu ứng thường trực hoặc tự kích hoạt khi đủ điều kiện, không tốn cost.',cls:'special'},
 basic:{title:'Kỹ năng Basic (BS)',tip:'Kỹ năng tự kích hoạt theo chu kỳ trong trận, không tốn cost. Đánh giá banner hay gọi là Normal Skill (NS).',cls:'special'},
 cost:{title:'Cost',tip:'Thanh năng lượng dùng để kích hoạt kỹ năng EX, hồi dần theo thời gian. EX càng nhiều cost càng lâu chờ mới dùng được.',cls:'special'},
 ue:{title:'UE — vũ khí độc quyền',tip:'Mốc nâng vũ khí độc quyền của học sinh, từ UE1 tới UE4. Mốc càng cao càng tốn Eleph và Eligma, đổi lại chỉ số hoặc kỹ năng mạnh thêm.',cls:'special'},
 atk:{title:'ATK — sức tấn công',tip:'Sức tấn công gốc của học sinh. Các hệ số % sát thương trong kỹ năng đều nhân vào chỉ số này.',cls:'stat',icon:'buff/ATK.png'},
 def:{title:'DEF — sức phòng thủ',tip:'DEF càng cao, sát thương nhận vào càng giảm.',cls:'buff',icon:'buff/DEF.png'},
 crit:{title:'Crit DMG — sát thương chí mạng',tip:'Phần sát thương cộng thêm khi một đòn đánh chí mạng. Crit DMG càng cao, những phát chí mạng càng đau.',cls:'stat',icon:'buff/CRIT_DMG.png'},
 lunatic:{title:'Lunatic — độ khó raid',tip:'Độ khó raid cao nhất hiện nay, trên Torment. Chỉ đội hình và đầu tư rất mạnh mới qua được.',cls:'special'},
 xl:{title:'Extra Large — địch cỡ lớn nhất',tip:'Cỡ địch lớn nhất trong game. Một số kỹ năng gây thêm hiệu ứng hoặc giảm DEF nhiều hơn khi đánh địch cỡ này.',cls:'special'},
 slotsp:{title:'Slot Special',tip:'Vị trí hàng sau hỗ trợ: đội có 2 slot Special đứng sau 4 Striker, thường dành cho buffer hoặc healer thay vì đứng sân chịu đòn.',cls:'special'}};
const BANKEY=m=>/^slot Special$/.test(m)?'slotsp':/^(Normal Skill|Normal|NS)$/.test(m)?'ns'
 :/^(Sub [Ss]kill|Sub|SS)$/.test(m)?'ss':/^(Basic|BS)$/.test(m)?'basic':m==='EX'?'ex'
 :m==='ATK'?'atk':m==='DEF'?'def':m==='Crit DMG'?'crit':m==='Lunatic'?'lunatic'
 :m==='Extra Large'?'xl':m==='UE'?'ue':/^[Cc]ost$/.test(m)?'cost':null;
/* SS only means Sub Skill before a verb (SS tăng/cộng/+, SS: tăng…); "xếp SS", "lên SS"
   is the tier. "Cost Over" is a state name, not the cost bar. Numbers highlighted: %,
   % ranges whole, seconds, cost amount, x/10 scores, UE steps. Dates, counts
   ("1 địch") and plain figures stay plain. Text segments only: existing tags pass through. */
const BANRE=/(?<![\p{L}\d])(?:slot Special|Normal Skill|Sub [Ss]kill|Extra Large|Crit DMG|Normal|Sub|Basic|EX|NS|BS|SS(?= (?:tăng|cộng|\+)|: (?:tăng|cộng|giảm|hồi))|ATK|DEF|Lunatic|UE(?!\d)|[Cc]ost(?!\s+Over\b))(?![\p{L}\d])|UE\d+(?:–UE\d+)?|\d+(?:[,.]\d+)?\/10|\+?\d[\d.,]*(?:–\d[\d.,]*)?%|\d+(?:,\d+)? giây|\d+(?:,\d+)?(?= [Cc]ost)/gu;
function banWhy(why){const seen=new Set();
 return why.split(/(<[^>]+>)/g).map((part,i)=>i%2?part:part.replace(BANRE,m=>{
  const key=BANKEY(m);
  if(!key)return `<span class="sk-num">${m}</span>`;
  if(seen.has(key))return m;seen.add(key);const t=BANTERM[key];
  return `<button type="button" class="sk-term ${t.cls} noicon" data-term="ban:${key}" aria-label="${t.title}">${m}</button>`;})).join('');}
const TIERCLS={'SS+':'tb-ssp',SS:'tb-ss',S:'tb-s',A:'tb-a','B–C':'tb-bc'};
let BSEL=null;
function curBan(now){const i=BAN.findIndex(b=>b.S<=now&&now<=b.E);return i>=0?i:Math.max(0,BAN.findIndex(b=>b.S>now));}
function stuRow([n,am,ar,slot,role,tier,lim,vd,why]){const own=n in OWN&&!futOf(n),T=TYPE[am],A=AR[ar];
 const v=own?`<span class="vd own">Đã có</span>${ueChip(OWN[n])}`:`<span class="vd ${vd==='go'?'pull':vd}">${VD[vd]}</span>`;
 return `<div class="bs"><div class="nr">${avImg(n,'av-m')}<b class="stu" data-stu="${n}">${n}</b>${lim?`<span class="lim${lim==='F'?' f':''}">${lim==='F'?'FEST':'Limited'}</span>`:''}${v}</div>
  <div class="nr">${T?`<span class="tag ${T[0]}">${T[1]}</span>`:''}${A?`<span class="ar ${A[0]}">${A[1]}</span>`:''}<span class="slot ${slot==='Special'?'sp':'st'}">${slot}</span><span class="brole">${roleIc(role)}<b>${ROLE[role]||role}</b></span><span class="tierb ${TIERCLS[tier]||'tb-none'}">${TIERCLS[tier]?'Tier '+tier:tier}</span></div>
  <div class="why">${own?'Bạn đã có, không cần quay. ':''}${banWhy(why)}</div><button type="button" class="bmore" aria-expanded="false" hidden>Xem thêm</button></div>`;}
// windows that have ended are dropped (owner 06/12: Ibuki / Iroha Swimsuit stayed on the list long after they closed). Runs on every
// render, so a window that ends while the page is open disappears at the countdown flip (BSEL is reset to null there).
function banPrune(now){for(let i=BAN.length;i--;)if(BAN[i].E<now)BAN.splice(i,1);}

// ===== tag1: banner window type tags + note info popup =====
const BTAG={new:['Mới','Đợt có học sinh mới ra mắt Global (đợt trộn có thể kèm rerun, xem nút thông tin của đợt).'],
 rerun:['Rerun','Đợt mở lại cho học sinh đã ra trước đó.'],
 limited:['Limited','Đợt có học sinh Limited: chỉ chiêu mộ được trong đợt này, hết đợt phải chờ mở lại. Em không nhãn Limited cạnh tên là thường trực.'],
 fest:['Fest','Đợt Fest kỷ niệm: tỉ lệ 3★ tăng gấp đôi lên 6%, học sinh Fest không vào pool thường.'],
 recollection:['Recollection','Chọn 1 học sinh Fest cũ làm pickup, các em này không còn xuất hiện ở đợt Fest sau.'],
 encore:['Encore','Chọn 1 học sinh Limited cũ làm pickup.'],
 perm:['Thường trực','Đợt có học sinh thường trực, sau đợt vẫn có thể lệch ra ở banner khác.']};
const banTags=b=>(b.type||[]).slice(0,2).map(k=>BTAG[k]?`<button type="button" class="btag bt-${k}" data-tip="${BTAG[k][1]}" aria-label="${BTAG[k][0]}: ${BTAG[k][1]}">${BTAG[k][0]}<span class="btq" aria-hidden="true">?</span></button>`:'').join('');
function banNotePop(b,from){const lines=Array.isArray(b.note)?b.note:[b.note];
 apOpen(`<div class="aph"><img class="apic" src="Icons/badge/rp-info.png" alt=""><div><small>Banner Global · ${dshort(b.S)} → ${dshort(b.E)}</small><h4 id="apT">Thông tin đợt banner</h4></div></div><ul class="bnote-ls">${lines.map(x=>`<li>${x}</li>`).join('')}</ul>`,from);}
function renderBan(){const now=new Date();banPrune(now);
 if(!BAN.length){document.getElementById('bw').innerHTML='';document.getElementById('bcard').innerHTML='<div class="bh"><b>Chưa có lịch banner mới</b></div>';
  document.getElementById('bpick').innerHTML='Chưa có học sinh nào đáng quay trong lịch.';return;}
 const cur=curBan(now);if(BSEL===null||BSEL>=BAN.length)BSEL=cur;
 document.getElementById('bupd').innerHTML=freshLine(window.LIVE&&window.LIVE.updated,"đợt sắp tới là lịch dự đoán, đợt đang mở theo game");
 /* uifix1: phone week grid is 5 per row; pad the last row with inert filler
   cells so the frame stays a rounded rectangle (no square exposed corner,
   no missing-cell hole). Fillers are display:none on desktop (one row). */
 const bwEl=document.getElementById('bw'),rem=BAN.length%5;
 bwEl.style.setProperty('--bwcols',rem?({1:5,2:10,3:15,4:20}[rem]):5);
 bwEl.style.setProperty('--bwspan',rem?({1:1,2:2,3:3,4:4}[rem]):1);
 bwEl.style.setProperty('--bwlast',rem?({1:5,2:5,3:5,4:5}[rem]):1);
 bwEl.innerHTML=BAN.map((b,i)=>`<button data-i="${i}" class="${i===BSEL?'on':''}${b.E<now?' past':''}${rem&&i>=BAN.length-rem?' bw-last':''}${rem&&i===BAN.length-rem?' bw-last-first':''}"><span class="tlab">${b.E<now?'✓ ':''}${i===cur?'● ':''}${dshort(b.S)}</span></button>`).join('');
 const b=BAN[BSEL],live=b.S<=now&&now<=b.E,soon=now<b.S,t=soon?b.S:b.E;
 // background: best not-yet-owned pick of this window, else its first student
 const top=b.st.find(s=>!(s[0] in OWN)&&s[7]==='go')||b.st.find(s=>!(s[0] in OWN)&&s[7]!=='skip')||b.st[0];
 document.getElementById('bcard').innerHTML=porImg(top[0],'bpg')+`<div class="bh"><b>${dshort(b.S)} → ${dshort(b.E)}</b>${banTags(b)}${b.note?'<button type="button" class="binfo" id="banInfo" aria-label="Thông tin đợt banner"><img src="Icons/badge/rp-info.png" alt=""></button>':''}<span class="st ${live?'on':soon?'soon':'off'}">${live?'Đang mở':soon?'Sắp mở':'Đã kết thúc'}</span></div>
  <div class="bt">${live||soon?`${soon?'Mở sau':'Còn lại'}: <span class="bcd" data-t="${t.getTime()}">${left(t-now)}</span>`:''}Giờ VN: ${VN(b.S)} → ${VN(b.E)}</div>
  <div class="bnscroll" id="bnscroll"><div class="bncols">${b.st.map(stuRow).join('')}</div></div>`;
 const bi=document.getElementById('banInfo');if(bi)bi.onclick=()=>banNotePop(b,bi);
 document.querySelectorAll('#bcard .btag').forEach(x=>{const place=()=>{const r=x.getBoundingClientRect(),c=document.getElementById('bcard').getBoundingClientRect();
  const wMax=Math.min(300,c.width-24,innerWidth-24),cv=place.cv||(place.cv=document.createElement('canvas').getContext('2d'));
  cv.font='600 13px "Nunito Sans",sans-serif';const w=Math.min(wMax,Math.ceil(cv.measureText(x.dataset.tip).width)+24);
  const left=Math.max(c.left+12,Math.min(r.left,c.right-12-w));
  x.style.setProperty('--tipw',w+'px');x.style.setProperty('--tipx',(left-r.left)+'px');
  x.style.setProperty('--tipax',Math.max(14,Math.min(r.left+r.width/2-left,w-14))+'px');};
 x.onmouseenter=place;x.onfocus=place;x.onblur=()=>x.classList.remove('tip-on');
 x.onclick=()=>{place();const on=x.classList.contains('tip-on');document.querySelectorAll('#bcard .btag.tip-on').forEach(y=>y.classList.remove('tip-on'));if(!on)x.classList.add('tip-on');};});
 const picks=[],pvpPicks=[];
 BAN.filter(x=>x.E>=now).forEach(x=>{
  if((x.type||[]).includes('recollection')){
   const c=x.st.filter(s=>!(s[0] in OWN)&&s[7]==='go');
   if(c.length)picks.push(`Recollection ${dshort(x.S)}: chọn 1 trong ${c.map(s=>`<b class="stu" data-stu="${s[0]}">${s[0]}</b>`).join(' / ')}`);
   return;}
  x.st.filter(s=>!(s[0] in OWN)&&(s[7]==='go'||s[7]==='pvp')).forEach(s=>{
   (s[7]==='pvp'?pvpPicks:picks).push(`<b class="stu" data-stu="${s[0]}">${s[0]}</b> (${dshort(x.S)}${s[7]==='pvp'?', chỉ nếu chơi PvP':''})`);});});
 document.getElementById('bpick').innerHTML=[...picks,...pvpPicks].join(' → ')||'Chưa có học sinh nào đáng quay trong lịch.';banClamp();
 /* hl1b: student names inside .why are wrapped/marked focusable after this render
    (wrapStu + a11y.js, async) — re-run once they exist so clamped ones stay out of Tab */
 requestAnimationFrame(()=>banClamp());}
/* tip1 (24/12/2026, audit tooltip): shared tooltip behaviour.
   - skip-delay: once a hover tooltip has opened (350ms), neighbours open at once
     until the pointer has left every tooltip host for 300ms.
   - centred labels (pill giáp/đạn, tên avatar, avatar đội boss) are clamped
     inside the viewport by a --tipsh shift measured from their text.
   - tap/click outside closes a pinned tag tooltip, an open details.qh note and
     the skill-term tooltip; on touch, the first tap on a boss-team avatar pins
     its role label, the second tap opens the profile. */
(function(){
 const HOSTS='.btag,.lpill,.bhtip,.avo .chip,#teams.bx .bxa,.sk-term';
 let warmT=0,coolT=0;
 const cv=document.createElement('canvas').getContext('2d');
 const clampShift=el=>{const txt=el.dataset.tip||el.dataset.stu||'';if(!txt)return;
  cv.font='800 13px "Nunito Sans",sans-serif';
  const w=Math.min(260,Math.ceil(cv.measureText(txt).width)+26),r=el.getBoundingClientRect(),cx=r.left+r.width/2;
  /* taga1: a season/hero card clips its tooltip (overflow hidden), so clamp
     inside that card too, not only the viewport */
  const clip=el.closest('.ls,.bhhero'),br=clip?clip.getBoundingClientRect():null;
  const lo=Math.max(8,br?br.left+4:8),hi=Math.min(innerWidth-8,br?br.right-4:innerWidth-8);
  const want=Math.max(lo+w/2,Math.min(cx,hi-w/2));
  el.style.setProperty('--tipsh',(want-cx)+'px');};
 document.addEventListener('mouseover',e=>{const h=e.target.closest(HOSTS);if(!h||h.contains(e.relatedTarget))return;
  clearTimeout(coolT);clearTimeout(warmT);
  warmT=setTimeout(()=>document.body.classList.add('tip-warm'),350);});
 document.addEventListener('mouseout',e=>{const h=e.target.closest(HOSTS);if(!h||h.contains(e.relatedTarget))return;
  clearTimeout(warmT);clearTimeout(coolT);
  coolT=setTimeout(()=>document.body.classList.remove('tip-warm'),300);});
 document.addEventListener('mouseover',e=>{const h=e.target.closest('.lpill,.bhtip,.avo .chip,#teams.bx .bxa');if(h)clampShift(h);});
 document.addEventListener('focusin',e=>{const h=e.target.closest('.lpill,.bhtip,.avo .chip,#teams.bx .bxa');if(h)clampShift(h);});
 const noHover=matchMedia('(hover:none)');
 /* tip1b: WebKit/Safari does not fire click for a tap on a non-clickable area,
    so outside-close also listens on pointerdown (filter chat caught this on 430) */
 document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('.btag'))document.querySelectorAll('.btag.tip-on').forEach(y=>{y.classList.remove('tip-on');y.blur();});
  if(!e.target.closest('#teams.bx .bxa')){document.querySelectorAll('#teams.bx .bxa.tip-on').forEach(y=>y.classList.remove('tip-on'));
   document.querySelectorAll('#teams.bx .bxrow.tip-open').forEach(y=>y.classList.remove('tip-open'));}
  if(!e.target.closest('.bhtip'))document.querySelectorAll('.bhtip.tip-on').forEach(y=>{y.classList.remove('tip-on');y.blur();});
  if(!e.target.closest('details.qh'))document.querySelectorAll('details.qh[open]').forEach(d=>{d.open=false;});
  if(!e.target.closest('.sk-term')){const t=document.getElementById('sktip');if(t&&t.classList.contains('show'))skHideTip();}
 },true);
 document.addEventListener('click',e=>{
  /* taga1: terrain tile has no popup — a tap pins its name bubble, next tap or outside tap closes */
  const bht=e.target.closest('.bhtip');
  if(bht){e.preventDefault();e.stopPropagation();if(!noHover.matches)return;clampShift(bht);
   const on=bht.classList.contains('tip-on');
   document.querySelectorAll('.bhtip.tip-on').forEach(y=>y.classList.remove('tip-on'));
   if(!on)bht.classList.add('tip-on');else bht.blur();return;}
  const bxa=e.target.closest('#teams.bx .bxa');
  if(bxa&&noHover.matches&&!bxa.classList.contains('tip-on')){
   e.preventDefault();e.stopPropagation();clampShift(bxa);
   document.querySelectorAll('#teams.bx .bxa.tip-on').forEach(y=>y.classList.remove('tip-on'));
   document.querySelectorAll('#teams.bx .bxrow.tip-open').forEach(y=>y.classList.remove('tip-open'));
   bxa.classList.add('tip-on');const row=bxa.closest('.bxrow');if(row)row.classList.add('tip-open');return;}
  if(!e.target.closest('.btag'))document.querySelectorAll('.btag.tip-on').forEach(y=>{y.classList.remove('tip-on');y.blur();});
  if(!bxa){document.querySelectorAll('#teams.bx .bxa.tip-on').forEach(y=>y.classList.remove('tip-on'));
   document.querySelectorAll('#teams.bx .bxrow.tip-open').forEach(y=>y.classList.remove('tip-open'));}
  if(!e.target.closest('details.qh'))document.querySelectorAll('details.qh[open]').forEach(d=>{d.open=false;});
  if(!e.target.closest('.sk-term')){const t=document.getElementById('sktip');if(t&&t.classList.contains('show'))skHideTip();}
 },true);
})();
// Pyroxene forecast (data/pyro.js from the Pyroxene Planner 3.0 sheet, regenerated ~every 2 weeks).
// cum in the sheet starts from a 0 balance and assumes no spending; fmt() is declared later in this file, so format inline here.
// ===== Pyroxene forecast (pyro3): floating icon in #banners opens the shared #apop popup
// pyro9: the balance box lives here now (moved out of the investment calculator); it reuses the old
// ba_pyr key so a balance typed there carries over, and each banner row adds cum on top of it.
function pyroPop(from){if(!window.PYRO)return;const P=window.PYRO,dd=dshort,fn=n=>n.toLocaleString('vi-VN');
 const saved=LS.get('ba_pyr','');
 // pkgA: cum in the sheet is anchored before the first exported week, so rebase it on
 // the week containing today and drop weeks already over — otherwise income already
 // received is added again on top of today's balance (audit 06: +2,781 double-counted).
 const td=new Date(),today=`${td.getFullYear()}-${String(td.getMonth()+1).padStart(2,'0')}-${String(td.getDate()).padStart(2,'0')}`;
 const live=P.weeks.filter(w=>w.e>today),base=live.length?live[0].cum-live[0].inc:0;
 const rows=live.filter(w=>w.b).slice(0,10).map((w,i)=>
  `<div class="bl ls${i===0?' next':''}" style="--c:var(--sky)"><span class="lm">Banner dự đoán · lịch JP</span>
   <span class="lrw"><b>${w.b}</b></span>
   <span class="ld">${dd(new Date(w.s))} → ${dd(new Date(w.e))} · +${fn(w.inc)} tuần này</span>
   <span class="ld pyro-tot" data-cum="${w.cum-base}"></span></div>`).join('');
 // Pyroxene per event (breakdown columns that are 0 for every event are dropped).
 // Notices stay unshown: PYRO.notices is still extracted, but the source tab has had no new entries since 2023-08.
 const cols=[['story','Story'],['quest','Quest'],['chal','Challenge'],['ach','Achievement'],['shop','Shop'],['mile','Cột mốc'],['mini','Minigame/Daily'],['eli','Eligma']].filter(([k])=>P.events.some(e=>e[k]));
 const evT=`<div class="tbl-wrap"><table><thead><tr><th>Event</th><th>Tổng</th>${cols.map(c=>`<th>${c[1]}</th>`).join('')}</tr></thead><tbody>${P.events.map(e=>`<tr><td class="evn">${e.n}</td><td class="evt"><b>${fn(e.tot)}</b></td>${cols.map(c=>e[c[0]]?`<td data-l="${c[1]}">${fn(e[c[0]])}</td>`:`<td class="z">—</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 apOpen(`<div class="pyrow"><div class="aph" style="--c:var(--sky)"><img class="apic" src="Icons/badge/rp-pyroxene.png" alt=""><div><small>Pyroxene · dự đoán theo lịch JP</small><h4 id="apT">Banner sau sẽ có bao nhiêu Pyroxene?</h4></div></div>
  <p class="apq">Ước tính thu thêm từ hôm nay, cộng dồn nếu không chiêu mộ gì. <span>Cập nhật: ${P.u.split('-').reverse().join('/')}</span></p>
  <div class="pyro-bal"><label for="pyroBal">Pyroxene đang có</label>
   <span class="pyro-bal-in"><img src="Icons/badge/rp-pyroxene.png" alt=""><input id="pyroBal" type="number" min="0" step="1" inputmode="numeric" placeholder="ví dụ 24000" value="${saved}"></span>
   <span class="pyro-bal-sum" role="status"></span></div>
  <div class="lsched"><div class="lsg">${rows||'<p class="apnone">Lịch dự báo đã hết tuần còn hiệu lực. Dữ liệu sẽ được cập nhật ở đợt kế tiếp.</p>'}</div></div>
  <h5 class="aph5"><img class="pyro-ev-ic" src="Icons/badge/rp-event.png" alt=""> Pyroxene theo event</h5>${evT}
  <p class="apnone">Ước tính thu nhập mặc định (nhiệm vụ ngày/tuần, đăng nhập 10 ngày, event, TA/GA...), chưa trừ chiêu mộ, chưa tính gói tháng.</p></div>`,from);
 const inp=document.getElementById('pyroBal'),sum=document.querySelector('#apop .pyro-bal-sum'),tots=[...document.querySelectorAll('#apop .pyro-tot')];
 const upd=()=>{const has=inp.value.trim()!=='',bal=Math.max(0,Math.floor(+inp.value||0));LS.set('ba_pyr',has?bal:'');
  tots.forEach(el=>{const cum=+el.dataset.cum,tot=bal+cum;
   el.innerHTML=has?`≈ <span class="pcum">${fn(tot)}</span> nếu không tiêu · ${fn(Math.floor(tot/120))} lượt${tot>=24000?' · đủ mốc 24.000':''}`
    :`≈ <span class="pcum">+${fn(cum)}</span> cộng dồn thu thêm`;});
  sum.innerHTML=has?`Hiện tại <b>${fn(bal)}</b> = <b>${fn(Math.floor(bal/120))}</b> lượt quay (120/lượt)${bal>=24000?', đã đủ mốc chắc chắn 24.000':`, còn thiếu <b>${fn(24000-bal)}</b> tới mốc chắc chắn 24.000`}. Mỗi banner dưới đây đã cộng số này.`
   :'Nhập số đang có, mỗi banner dưới đây sẽ cộng dồn thêm nếu không tiêu. Trang tự lưu trên trình duyệt này.';};
 inp.addEventListener('input',upd);upd();}
const pyroBtn=document.getElementById('pyroBtn'),gachaBtn=document.getElementById('gachaBtn');
if(pyroBtn){pyroBtn.addEventListener('click',()=>pyroPop(pyroBtn));
 if(gachaBtn)gachaBtn.addEventListener('click',()=>gcPop(gachaBtn));
 /* pyro7: on phones the buttons move out of #banners to #s-banner so CSS can pin them fixed under the topbar.
    gacha1: the recruitment icon rides in the same row, left of the Pyroxene icon, and moves with it. */
 const mqP=window.matchMedia('(max-width:900px)'),banSec=document.getElementById('s-banner'),banFrame=document.getElementById('banners');
 const placeP=()=>{if(!banSec||!banFrame)return;
  [gachaBtn,pyroBtn].forEach(b=>{if(!b)return;
   if(mqP.matches){if(b.parentElement!==banSec)banSec.appendChild(b);}
   else if(b.parentElement!==banFrame)banFrame.prepend(b);});};
 placeP();if(mqP.addEventListener)mqP.addEventListener('change',placeP);else if(mqP.addListener)mqP.addListener(placeP);}

// ===== gacha1: recruitment simulator (envelope opening, current Global banner) =====
// Pool: data/gacha.js (permanent Global students from SchaleDB); pickups come from the live BAN window,
// so a limited pickup is added back even though she is not in the permanent pool. Rates: 1 star 78.5%,
// 2 star 18.5%, 3 star 3% (6% on a Fest window), featured 0.7% inside the 3 star rate, tenth slot of a
// 10-pull is 2 star or better. Pity: pull 100 guarantees a 3 star with a 50/50 featured; pull 200 is
// the spark, the featured banner student is received outright. Obtaining her resets that target's pity. The simulated wallet is
// 24,000 Pyroxene and resets every day (VN date); it never touches ba_pyr. State: ba_gacha via LS.
const gcDay=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Ho_Chi_Minh'});
function gcLoad(){
 const s=LS.get('ba_gacha',null)||{};
 const st={day:s.day||'',wallet:typeof s.wallet==='number'?s.wallet:24000,
  charge:s.charge&&typeof s.charge==='object'?s.charge:{},
  total:s.total||0,total3:s.total3||0,seen:Array.isArray(s.seen)?s.seen:[],target:s.target||'',custom:s.custom||'',mode:s.mode==='custom'?'custom':'banner'};
 if(st.day!==gcDay()){st.day=gcDay();st.wallet=24000;}
 return st;
}
const gcSave=st=>LS.set('ba_gacha',st);
function gcBanner(banIdx){
 banPrune(new Date());const now=new Date();
 const liveIdx=BAN.map((x,i)=>x.S<=now&&now<=x.E?i:-1).filter(i=>i>=0);
 const isFest=x=>(x.type||[]).some(t=>t==='fest'||t==='recollection')||x.st.some(s=>s[6]==='F');
 /* pkgD: overlapping windows (Ikumi/Mami + Recollection 13-20/04/2027) - the first
    window used to hide the Fest one for the whole week. Default to the Fest window,
    the popup row lets the player switch back to the regular one. */
 const bi=(banIdx!=null&&liveIdx.includes(banIdx))?banIdx
  :(liveIdx.find(i=>isFest(BAN[i]))??(liveIdx[0]??curBan(now)));
 const b=BAN[bi];if(!b)return null;
 const pool=new Map((window.GACHA_POOL?window.GACHA_POOL.s.concat(window.GACHA_POOL.a||[]):[]).map(r=>[r[0],r])); /* gacha15: custom picker sees limited/Fest too */
 const info=n=>{const r=pool.get(n);if(r)return{name:r[0],rar:r[1],am:r[2],ar:r[3],slot:r[4],role:r[5]};
  const s=b.st.find(x=>x[0]===n);
  return s?{name:n,rar:3,am:s[1],ar:{light:'l',heavy:'h',special:'s',elastic:'e',composite:'c'}[s[2]]||'s',slot:s[3],role:s[4]}:null;};
 const targets=b.st.map(s=>info(s[0])).filter(x=>x&&x.rar===3);
 return{b,bi,bans:liveIdx.map(i=>({i,b:BAN[i],fest:isFest(BAN[i])})),live:b.S<=now&&now<=b.E,fest:isFest(b),targets:targets.length?targets:b.st.map(s=>info(s[0])).filter(Boolean),info,pool};
}
let gcPoolP=null;
function gcPoolLoad(){if(window.GACHA_POOL)return Promise.resolve();
 if(!gcPoolP)gcPoolP=new Promise((res,rej)=>{const s=document.createElement('script');
  s.src='data/gacha.js?d=20261223-maint1';s.onload=()=>{if(window.GACHA_POOL)res();else{gcPoolP=null;s.remove();rej(new Error('empty'));}};
  s.onerror=()=>{gcPoolP=null;s.remove();rej(new Error('load'));};document.head.appendChild(s);});
 return gcPoolP;}
function gcPop(from,banIdx){
 if(!window.GACHA_POOL){gcPoolLoad().then(()=>gcPop(from,banIdx)).catch(()=>apOpen('<div class="aph"><div><h3>Gacha mô phỏng</h3></div></div><p class="apnone">Chưa tải được dữ liệu gacha. Kiểm tra mạng rồi bấm lại nút thử gacha nhé.</p>',from));return;}
 const G=gcBanner(banIdx);if(!G)return;
 const st=gcLoad();gcSave(st);
 let custom=st.custom?G.info(st.custom):null;
 let target=(st.mode==='custom'&&custom&&custom.rar===3)?custom:(G.targets.find(t=>t.name===st.target)||G.targets[0]);
 const isCustom=()=>st.mode==='custom'&&custom&&target.name===custom.name;
 const chOf=()=>st.charge[target.name]||{n:0,pity:false};
 const fn=n=>n.toLocaleString('vi-VN');
 apOpen(`<div class="gacharow">
  <div class="aph" style="--c:var(--sky)"><img class="apic" src="Icons/badge/rp-recruitment.png" alt=""><div>
   <small class="gc-sub">Gacha mô phỏng · ${G.live?'banner Global đang mở':'banner Global sắp mở'} ${dshort(G.b.S)} → ${dshort(G.b.E)}${G.fest?' · FEST':''}</small>
   <h4 id="apT">Thử mở phong bì tuyển dụng?</h4></div></div>
  <div class="gc-tgts" role="group" aria-label="Chọn học sinh đang tuyển dụng">
   ${G.bans.length>1?`<span class="gc-bans" role="group" aria-label="Chọn đợt banner đang mở">${G.bans.map(x=>`<button type="button" class="gc-ban" data-gcb="${x.i}" aria-pressed="${x.i===G.bi}">${x.fest?'Recollection · FEST 6%':x.b.st.map(s=>s[0]).join(' · ')}<small>${dshort(x.b.S)} → ${dshort(x.b.E)}</small></button>`).join('')}</span>`:''}
   <span class="gc-tgt-lab">Đang tuyển dụng:</span>
   ${G.targets.map(t=>`<button type="button" class="gc-tgt" data-gct="${t.name}" aria-pressed="${t.name===target.name}">${avImg(t.name,'av-s')}${t.name}</button>`).join('')}
   <button type="button" class="gc-tgt gc-custom" aria-pressed="false" aria-haspopup="dialog"></button>
  </div>
  <div class="gc-picker" role="dialog" aria-label="Chọn học sinh cho banner tự chọn" hidden>
   <div class="gc-pick-head"><b>Banner tự chọn</b><span>Tỉ lệ 3★ 3% như banner thường, em chọn là pickup 0,7%, pity 100/spark 200 như cũ.</span>
    <button type="button" class="gc-pick-x" aria-label="Đóng chọn học sinh">×</button></div>
   <input class="gc-pick-q" type="search" placeholder="Tìm tên học sinh 3★…" aria-label="Tìm tên học sinh">
   <div class="gc-pick-grid"></div>
  </div>
  <div class="gc-meta" role="status"></div>
  <canvas class="gc-cv" width="430" height="560" tabindex="0" aria-label="Phong bì hồ sơ ứng tuyển: kéo ngang dưới nắp để cắt, giữ mép kéo nhẹ để nghiêng hé, vuốt mạnh để xem hồ sơ kế tiếp"></canvas>
  <div class="gc-controls">
   <button type="button" class="gc-pull" data-gcn="1"><img src="Icons/badge/rp-x1.png" alt="">Quay x1 · 120</button>
   <button type="button" class="gc-pull gc-main go" data-gcn="10"><img src="Icons/badge/rp-x10.png" alt="">Quay x10 · 1.200</button>
   <button type="button" class="gc-skip" disabled>Bỏ qua</button>
  </div>
  <p class="gc-hint" role="status"></p>
  <p class="apnone gc-note">Mô phỏng giải trí, không liên quan tài khoản game. Tỉ lệ ${G.fest?'Fest: 3★ 6%':'1★ 78,5% · 2★ 18,5% · 3★ 3%'}, học sinh đang tuyển dụng 0,7%, suất thứ 10 của x10 bảo đảm từ 2★. Pity 100 bảo đảm 3★ với 50/50 ra em đang tuyển dụng, lượt 200 là spark: nhận thẳng em trong banner. Ví mô phỏng 24.000 Pyroxene, reset mỗi ngày; pool học sinh thường trực Global cập nhật ${window.GACHA_POOL.u.split('-').reverse().join('/')} (dữ liệu JP).</p>
 </div>`,from);
 const root=document.querySelector('#apop .gacharow'),cv=root.querySelector('.gc-cv'),ctx=cv.getContext('2d');
 const metaEl=root.querySelector('.gc-meta'),hintEl=root.querySelector('.gc-hint'),skipBtn=root.querySelector('.gc-skip');
 const pullBtns=[...root.querySelectorAll('.gc-pull')];
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const W=430,H=560,NAVY='#17365d',RC={1:'#2ea8e0',2:'#e8a00c',3:'#a855f7'};
 const ARM={l:['đỏ','#a3242a'],h:['vàng','#b0733a'],s:['xanh','#3a6ea5'],e:['tím','#8c3aa3'],c:['xanh ngọc','#2e7f78']};
 const AMH={E:'#a3242a',P:'#b0733a',M:'#3a6ea5',S:'#8c3aa3',C:'#2e7f78'};
 let stage='idle',results=[],idx=0,cut=0,cutDir=1,stageT=0,flipStart=0,revealUntil=0,lastBatch3=0,lastNote='';
 let tilt=0,tiltTarget=0,cardX=0,cardXTarget=0,flying=null,drag=null,sparks=[],bits=[];
 const imgs={};
 /* drum1 fix (Sensei, 21/12/2026): a failed avatar load used to stay a blank blue
    placeholder for the whole popup session (complete=true, naturalWidth=0, never
    retried) - retry twice with a cache-busting query before giving up */
 const img=src=>{if(!imgs[src]){const im=new Image();let tries=0;
  im.onerror=()=>{if(tries++<2)setTimeout(()=>{im.src=src+'?r='+tries;},400*tries);};
  im.src=src;imgs[src]=im;}return imgs[src];};
 const envImg=img('Icons/gacha/schale-envelope-back-clean.png');
 const fileImg=r=>img('Icons/gacha/gacha_r'+r+'.png');
 const newImg=img('Icons/gacha/new.png');
 const starImg=img('Icons/badge/rp-star.png');
 const atkImg=img('Icons/game/Type_Attack.png');
 const defImg=img('Icons/game/Type_Defense.png');
 const avOf=n=>img('Avatar_Collection/'+avFile(n)+'.webp');
 G.targets.forEach(t=>avOf(t.name));[1,2,3].forEach(fileImg);
 function meta(){
  const ch=chOf();
  metaEl.innerHTML=`<span class="gc-wallet"><img src="Icons/badge/rp-pyroxene.png" alt="">${fn(st.wallet)}</span>`+
   `<span>${ch.pity?`Spark ${ch.n}/200 · lượt 200 nhận thẳng ${target.name}`:`Pity ${ch.n}/100 · lượt 100: 3★, 50/50 ${target.name}`}</span>`+
   `<span>Đã quay ${fn(st.total)} lượt · 3★: ${st.total3}${st.total?' ('+(100*st.total3/st.total).toFixed(1).replace('.',',')+'%)':''}</span>`+
   `<span class="gc-prog" role="img" aria-label="${ch.pity?'Spark':'Pity'} ${ch.n}/${ch.pity?200:100}"><i style="width:${Math.min(100,ch.n/(ch.pity?2:1))}%"></i></span>`;
  apSwipeLock=!(stage==='idle'||stage==='summary'); // locked from pull until summary (Sensei, iPhone)
  pullBtns.forEach(b=>b.disabled=!(stage==='idle'||stage==='summary'));
  skipBtn.disabled=!(stage==='cut'||stage==='stack');
  skipBtn.textContent=stage==='cut'?'Mở nhanh':stage==='stack'?'Xem hết':'Bỏ qua';
  root.querySelectorAll('.gc-tgt[data-gct]').forEach(b=>{b.setAttribute('aria-pressed',String(!isCustom()&&b.dataset.gct===target.name));
   b.disabled=!(stage==='idle'||stage==='summary');});
  const cb=root.querySelector('.gc-custom');
  cb.innerHTML=(custom?avImg(custom.name,'av-s'):'')+'Banner tự chọn'+(custom?': '+custom.name:'');
  cb.setAttribute('aria-pressed',String(isCustom()));
  cb.disabled=!(stage==='idle'||stage==='summary');
  root.querySelectorAll('.gc-ban').forEach(b=>b.disabled=!(stage==='idle'||stage==='summary'));
  root.querySelector('.gc-sub').textContent=isCustom()
   ?'Gacha mô phỏng · banner tự chọn: '+target.name+' · 3★ 3%'
   :'Gacha mô phỏng · '+(G.live?'banner Global đang mở':'banner Global sắp mở')+' '+dshort(G.b.S)+' → '+dshort(G.b.E)+(G.fest?' · FEST':'');
  root.querySelector('.gc-note').textContent='Mô phỏng giải trí, không liên quan tài khoản game. Tỉ lệ '+
   (isCustom()?'banner tự chọn: 1★ 78,5% · 2★ 18,5% · 3★ 3%':G.fest?'Fest: 3★ 6%':'1★ 78,5% · 2★ 18,5% · 3★ 3%')+
   ', học sinh đang tuyển dụng 0,7%, suất thứ 10 của x10 bảo đảm từ 2★. Pity 100 bảo đảm 3★ với 50/50 ra em đang tuyển dụng, lượt 200 là spark: nhận thẳng em trong banner. Ví mô phỏng 24.000 Pyroxene, reset mỗi ngày; pool học sinh thường trực Global cập nhật '+
   window.GACHA_POOL.u.split('-').reverse().join('/')+' (dữ liệu JP).';
 }
 const hint=t=>{hintEl.textContent=t;};
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const poolBy=rar=>window.GACHA_POOL.s.filter(r=>r[1]===rar).map(r=>G.info(r[0]));
 function rollOne(tenth){
  const ch=chOf();let stu;
  if(ch.pity&&ch.n>=199){stu=target;lastNote='Spark 200: nhận thẳng '+target.name+' trong banner.';}
  else if(!ch.pity&&ch.n>=99){
   if(Math.random()<0.5){stu=target;lastNote='Pity 100: thắng 50/50, ra '+target.name+'!';}
   else{stu=pick(poolBy(3).filter(x=>x.name!==target.name));ch.pity=true;
    lastNote='Pity 100: thua 50/50, ra '+stu.name+'. Lượt 200 spark nhận thẳng '+target.name+'.';}
  }else{
   const r3=(!isCustom()&&G.fest)?6:3,r=Math.random()*100; /* gacha14: custom banner keeps the normal 3% */
   if(r<0.7)stu=target;
   else if(r<r3)stu=pick(poolBy(3).filter(x=>x.name!==target.name));
   else if(tenth||r<r3+18.5)stu=pick(poolBy(2));
   else stu=pick(poolBy(1));
  }
  st.total++;if(stu.rar===3)st.total3++;
  if(stu.name===target.name){ch.n=0;ch.pity=false;}else ch.n++;
  st.charge[target.name]=ch;
  return{...stu,isNew:false};
 }
 function pull(n){
  if(stage!=='idle'&&stage!=='summary')return;
  if(st.day!==gcDay()){st.day=gcDay();st.wallet=24000;}
  const cost=n*120;
  if(st.wallet<cost){hint('Hết Pyroxene mô phỏng hôm nay rồi Sensei. Ví reset về 24.000 vào ngày mai.');meta();return;}
  st.wallet-=cost;lastNote='';results=[];
  for(let i=0;i<n;i++)results.push(rollOne(n===10&&i===9));
  /* gacha10: keep rolled order, a 3-star can sit anywhere in the stack */
  const seen=new Set(st.seen),inBatch=new Set();
  results.forEach(r=>{r.isNew=!seen.has(r.name)&&!inBatch.has(r.name);inBatch.add(r.name);seen.add(r.name);avOf(r.name);});
  st.seen=[...seen];
  lastBatch3=results.filter(r=>r.rar===3).length;
  idx=0;cut=0;tilt=tiltTarget=0;cardX=cardXTarget=0;flying=null;
  stage='cut';stageT=performance.now();
  hint('Kéo ngang dưới nắp phong bì để cắt niêm phong. Kéo từ trái sang phải hoặc ngược lại đều được.');
  gcSave(st);meta();
 }
 function openBag(){
  stage='open';stageT=performance.now();bits=[];
  for(let i=0;i<26;i++)bits.push({x:90+Math.random()*250,y:200,vx:(Math.random()-.5)*2.4,vy:-1-Math.random()*2.4,r:Math.random()*6.28,s:3+Math.random()*5});
  meta();
 }
 const armReveal=()=>{const r=results[idx];revealUntil=r&&r.rar===3&&!calm?performance.now()+1200:0;flipStart=revealUntil||performance.now();};
 function toStack(){
  stage='stack';armReveal();
  hint(results.length>1?'Nắm mép trái hoặc phải của hồ sơ kéo nhẹ để nghiêng hé mép phía sau. Vuốt ở giữa để xem em kế tiếp.'
   :'Vuốt trái hoặc phải để xem kết quả.');
  meta();
 }
 function toSummary(){
  stage='summary';tiltTarget=0;cardXTarget=0;
  hint('Phong bì này có '+lastBatch3+' hồ sơ 3★.'+(lastNote?' '+lastNote:'')+' Quay tiếp hoặc đổi em đang tuyển dụng ở trên.');
  gcSave(st);meta();
 }
 const advance=dir=>{if(stage==='stack'&&!flying)flying={dir,t:0};};
 pullBtns.forEach(b=>b.addEventListener('click',()=>pull(+b.dataset.gcn)));
 skipBtn.addEventListener('click',()=>{if(stage==='cut'){cut=1;openBag();}else if(stage==='stack'){flying=null;toSummary();}});
 root.querySelectorAll('.gc-tgt').forEach(b=>b.addEventListener('click',()=>{
  if(stage!=='idle'&&stage!=='summary')return;
  target=G.targets.find(t=>t.name===b.dataset.gct)||target;st.target=target.name;st.mode='banner';gcSave(st);meta();
  hint('Đã chọn '+target.name+' là học sinh đang tuyển dụng. Pity/spark của em này được giữ riêng.');
 }));
 root.querySelectorAll('.gc-ban').forEach(b=>b.addEventListener('click',()=>{
  if(stage!=='idle'&&stage!=='summary')return;
  gcPop(from,+b.dataset.gcb);
  requestAnimationFrame(()=>{const n=document.querySelector('#apop .gc-ban[aria-pressed="true"]');if(n)n.focus({preventScroll:true});});
 }));
 /* gacha14: custom banner picker - every permanent 3-star in the pool */
 const picker=root.querySelector('.gc-picker'),pickGrid=root.querySelector('.gc-pick-grid'),pickQ=root.querySelector('.gc-pick-q');
 const pickList=window.GACHA_POOL.s.concat(window.GACHA_POOL.a||[]).filter(r=>r[1]===3).map(r=>G.info(r[0])).sort((a,b)=>a.name.localeCompare(b.name));
 function renderPick(){
  const q=pickQ.value.trim().toLowerCase();
  const list=pickList.filter(t=>!q||t.name.toLowerCase().includes(q));
  pickGrid.innerHTML=list.length?list.map(t=>`<button type="button" class="gc-pick" data-gcp="${t.name}" aria-pressed="${custom&&t.name===custom.name}">${avImg(t.name,'av-s')}<span>${t.name}</span></button>`).join('')
   :'<p class="gc-pick-none">Không tìm thấy học sinh nào khớp.</p>';
  pickGrid.querySelectorAll('.gc-pick').forEach(b=>b.addEventListener('click',()=>{
   custom=G.info(b.dataset.gcp);target=custom;st.custom=custom.name;st.mode='custom';gcSave(st);
   picker.hidden=true;meta();
   hint('Banner tự chọn: '+target.name+' là học sinh đang tuyển dụng. Tỉ lệ 3★ 3%, pity/spark giữ riêng cho em này.');
  }));
 }
 root.querySelector('.gc-custom').addEventListener('click',()=>{
  if(stage!=='idle'&&stage!=='summary')return;
  picker.hidden=false;renderPick();pickQ.focus();
 });
 root.querySelector('.gc-pick-x').addEventListener('click',()=>{picker.hidden=true;});
 pickQ.addEventListener('input',renderPick);
 cv.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')advance(-1);if(e.key==='ArrowRight')advance(1);});
 const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};};
 const cutMove=p=>{const prog=cutDir>0?(p.x-80)/270:(350-p.x)/270;
  cut=Math.max(cut,Math.min(1,prog));if(cut>=0.95&&stage==='cut')openBag();};
 cv.addEventListener('pointerdown',e=>{
  cv.focus();const p=pos(e);
  if(stage==='stack'&&revealUntil&&performance.now()<revealUntil){revealUntil=0;flipStart=performance.now();}drag={x0:p.x,x:p.x,t:performance.now(),vx:0,edge:(p.x<=152||p.x>=278)&&p.y>110&&p.y<495}; // gacha9: tilt only from the card edges
  if(stage==='cut'&&p.y>120&&p.y<270){cutDir=p.x<W/2?1:-1;drag.cutting=true;cutMove(p);}
  try{cv.setPointerCapture(e.pointerId);}catch(_){}
  e.preventDefault();
 });
 cv.addEventListener('pointermove',e=>{
  if(!drag)return;const p=pos(e),now=performance.now();
  drag.vx=(p.x-drag.x)/Math.max(1,now-drag.t)*16;drag.x=p.x;drag.t=now;
  if(stage==='cut'&&drag.cutting)cutMove(p);
  else if(stage==='stack'&&!flying){
   const dx=p.x-drag.x0,adx=Math.abs(dx);
   if(!drag.edge){tiltTarget=0;cardXTarget=dx*0.55;} // centre swipe slides the profile, never tilts
   else if(adx<=70){tiltTarget=(dx===0?0:Math.sign(dx))*15*adx/70;cardXTarget=dx*0.22;}
   else{tiltTarget=Math.sign(dx)*15*Math.max(0,1-(adx-70)/90);cardXTarget=dx-Math.sign(dx)*38;}
  }
  e.preventDefault();
 });
 const endDrag=()=>{
  if(!drag)return;
  if(stage==='stack'&&!flying){
   const dx=drag.x-drag.x0;
   if(Math.abs(dx)>85||(Math.abs(dx)>45&&Math.abs(drag.vx)>9))advance(dx>0?1:-1);
   else{tiltTarget=0;cardXTarget=0;}
  }
  drag=null;
 };
 cv.addEventListener('pointerup',endDrag);
 cv.addEventListener('pointercancel',endDrag);
 /* ---------- canvas drawing ---------- */
 const rr=(x,y,w,h,r)=>{r=Math.max(0,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));ctx.beginPath();
  ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();};
 function star(cx,cy,r,color){ctx.save();ctx.fillStyle=color;ctx.beginPath();
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*0.45:r;
   const x=cx+Math.cos(a)*rad,y=cy+Math.sin(a)*rad;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
  ctx.closePath();ctx.fill();ctx.restore();}
 /* drum1 fix (Sensei, 21/12/2026): grade stars are the game's yellow rp-star icon,
    not a drawn polygon; the polygon stays only as a not-yet-loaded fallback */
 const stars=(cx,cy,n,r)=>{for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*(r*2.3);
  if(starImg.complete&&starImg.naturalWidth){const w=r*2.15,h=w*starImg.naturalHeight/starImg.naturalWidth;
   ctx.drawImage(starImg,x-w/2,cy-h/2,w,h);}
  else star(x,cy,r,'#f7b731');}};
 /* ammo / armor as the shared game discs (DESIGN section 7): sword = ammo, shield =
    armor, disc colour = system; replaces the ammo/armor text on gacha cards */
 function typeDisc(cx,cy,d,kind,color){
  ctx.save();
  ctx.shadowColor='rgba(15,40,70,.25)';ctx.shadowBlur=2;ctx.shadowOffsetY=1;
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(cx,cy,d/2,0,6.29);ctx.fill();
  ctx.shadowColor='transparent';
  const im=kind==='atk'?atkImg:defImg;
  if(im.complete&&im.naturalWidth){const s=d*0.62;ctx.drawImage(im,cx-s/2,cy-s/2,s,s);}
  ctx.restore();
 }
 function drawAvatar(name,x,y,w,h,r){
  ctx.save();rr(x,y,w,h,r);ctx.clip();
  const g=ctx.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#cfeeff');g.addColorStop(1,'#8fd0f5');
  ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
  const im=avOf(name);
  if(im.complete&&im.naturalWidth){const s=Math.max(w/im.naturalWidth,h/im.naturalHeight);
   ctx.drawImage(im,x+(w-im.naturalWidth*s)/2,y+(h-im.naturalHeight*s)/2,im.naturalWidth*s,im.naturalHeight*s);}
  ctx.restore();
 }
 function rainbow(x0,x1){const g=ctx.createLinearGradient(x0,0,x1,0);
  ['#ff8fab','#ffc93c','#7ee787','#56ccf2','#a855f7'].forEach((c,i)=>g.addColorStop(i/4,c));return g;}
 function drawProfile(r,cx,cy,w,h,rot,alpha){
  ctx.save();ctx.translate(cx,cy);ctx.rotate(rot*Math.PI/180);ctx.globalAlpha=alpha==null?1:alpha;
  ctx.shadowColor='rgba(10,40,80,.35)';ctx.shadowBlur=18;ctx.shadowOffsetY=8;
  ctx.fillStyle='#fffdf6';rr(-w/2,-h/2,w,h,14);ctx.fill();ctx.shadowColor='transparent';
  ctx.strokeStyle=r.rar===3?rainbow(-w/2,w/2):'rgba(23,54,93,.18)';
  ctx.lineWidth=r.rar===3?4:1.5;rr(-w/2+2,-h/2+2,w-4,h-4,12);ctx.stroke();
  ctx.fillStyle=r.rar===3?rainbow(-w/2,w/2):RC[r.rar];
  rr(-w/2,-h/2,w,36,14);ctx.fill();ctx.fillRect(-w/2,-h/2+22,w,14);
  ctx.fillStyle='#fff';ctx.font='800 13px \"Nunito Sans\",sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';
  ctx.fillText('HỒ SƠ ỨNG TUYỂN',-w/2+14,-h/2+18);
  ctx.textAlign='right';
  if(starImg.complete&&starImg.naturalWidth){ctx.fillText(String(r.rar),w/2-34,-h/2+18);
   ctx.drawImage(starImg,w/2-31,-h/2+9,18,18*starImg.naturalHeight/starImg.naturalWidth);}
  else ctx.fillText(r.rar+'★',w/2-14,-h/2+18);
  drawAvatar(r.name,-w/2+16,-h/2+48,w-32,h*0.4,10);
  ctx.fillStyle=NAVY;ctx.font='800 26px \"Nunito Sans\",sans-serif';ctx.textAlign='center';
  ctx.fillText(r.name,0,h/2-96);
  stars(0,h/2-68,r.rar,10);
  typeDisc(-20,h/2-38,32,'atk',AMH[r.am]||NAVY);
  typeDisc(20,h/2-38,32,'def',ARM[r.ar][1]);
  ctx.fillStyle='#5a7292';ctx.font='700 12.5px \"Nunito Sans\",sans-serif';
  ctx.fillText(r.slot+' · '+r.role,0,h/2-12);
  if(r.name===target.name){
   ctx.save();ctx.translate(w/2-46,-h/2+62);ctx.rotate(0.22);
   ctx.fillStyle='#e8930c';rr(-42,-13,84,26,13);ctx.fill();
   ctx.fillStyle='#fff';ctx.font='800 11px \"Nunito Sans\",sans-serif';ctx.textAlign='center';ctx.fillText('ĐANG TUYỂN',0,1);ctx.restore();
  }
  if(r.isNew&&newImg.complete&&newImg.naturalWidth){
   ctx.save();ctx.translate(-w/2+42,-h/2+62);ctx.rotate(-0.22);
   ctx.drawImage(newImg,-38,-17,76,34);ctx.restore();
  }
  ctx.restore();
 }
 function drawFileCard(r,cx,cy,w,h,rot,alpha,scaleX){
  ctx.save();ctx.translate(cx,cy);ctx.rotate(rot*Math.PI/180);ctx.scale(scaleX==null?1:scaleX,1);
  ctx.globalAlpha=alpha==null?1:alpha;
  ctx.shadowColor='rgba(10,40,80,.32)';ctx.shadowBlur=16;ctx.shadowOffsetY=8;
  ctx.fillStyle='#fff';rr(-w/2,-h/2,w,h,10);ctx.fill();ctx.shadowColor='transparent';
  const im=fileImg(r.rar);
  ctx.save();rr(-w/2,-h/2,w,h,10);ctx.clip();
  if(im.complete&&im.naturalWidth){const s=Math.max(w/im.naturalWidth,h/im.naturalHeight);
   ctx.drawImage(im,-im.naturalWidth*s/2,-im.naturalHeight*s/2,im.naturalWidth*s,im.naturalHeight*s);}
  else{ctx.fillStyle=r.rar===1?'#bfe9fb':r.rar===2?'#ffe9a8':'#f3d9ff';ctx.fillRect(-w/2,-h/2,w,h);}
  ctx.restore();
  ctx.strokeStyle='rgba(23,54,93,.2)';ctx.lineWidth=1.5;rr(-w/2,-h/2,w,h,10);ctx.stroke();
  ctx.restore();
 }
 function drawScissors(x,y,dir,t){
  ctx.save();ctx.translate(x,y);ctx.scale(dir,1);
  const open=0.32+0.22*Math.sin(t/90);
  ctx.strokeStyle='#42566e';ctx.lineWidth=3.4;ctx.lineCap='round';
  [-open,open].forEach(a=>{ctx.beginPath();ctx.moveTo(-16,Math.sin(a)*22);ctx.lineTo(24,-Math.sin(a)*10);ctx.stroke();});
  ctx.lineWidth=3;[-open,open].forEach(a=>{ctx.beginPath();ctx.arc(-16-Math.cos(a)*9,Math.sin(a)*22+Math.sin(a)*9,8,0,6.29);ctx.stroke();}); /* opt7: handle rings ride the blades */
  ctx.fillStyle='#e5484d';ctx.beginPath();ctx.arc(0,0,4,0,6.29);ctx.fill();
  ctx.restore();
 }
 function drawEnvelope(cx,cy,scale,alpha,count,showCut,openP,layer){
  /* gacha12: the pouch is drawn in layers so the profiles visibly come out of it.
     layer 'back' = mouth interior, 'front' = pouch body below the cut line,
     'strip' = the paper strip above the cut line, which peels while cutting and
     flies off when open; no layer = whole pouch (idle/cut). */
  openP=openP||0;
  const w=270*scale,h=355*scale,x=cx-w/2,y=cy-h/2,cutH=h*0.185,cutY=y+cutH;
  const img=()=>{if(envImg.complete&&envImg.naturalWidth)ctx.drawImage(envImg,x,y,w,h);
   else{ctx.fillStyle='#19b8e6';ctx.fillRect(x,y,w,cutH);ctx.fillStyle='#fff';ctx.fillRect(x,cutY,w,h-cutH);}};
  ctx.save();ctx.globalAlpha=alpha;
  if(!layer||layer==='back'){
   ctx.shadowColor='rgba(10,40,80,.30)';ctx.shadowBlur=20;ctx.shadowOffsetY=10;
   ctx.fillStyle='#fff';rr(x,y,w,h,6);ctx.fill();ctx.shadowColor='transparent';
   if(layer==='back'){ /* dark mouth interior behind the rising stack */
    ctx.save();rr(x,y,w,h,6);ctx.clip();
    ctx.fillStyle='#274b73';ctx.fillRect(x+4*scale,y+4*scale,w-8*scale,cutH+26*scale);
    ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();
    ctx.ellipse(cx,cutY+8*scale,w*0.46,15*scale,0,0,6.29);ctx.fill();ctx.restore();
   }
  }
  if(!layer||layer==='front'){
   ctx.save();rr(x,cutY,w,h-cutH,6);ctx.clip();ctx.fillStyle='#fdfefe';ctx.fillRect(x,cutY,w,h-cutH);img();ctx.restore();
   ctx.strokeStyle='rgba(23,54,93,.25)';ctx.lineWidth=1.5;rr(x,y,w,h,6);ctx.stroke();
   ctx.fillStyle=NAVY;rr(cx-78*scale,y+h-30*scale,156*scale,22*scale,11*scale);ctx.fill();
   ctx.fillStyle='#fff';ctx.font='800 '+Math.round(11.5*scale)+'px \"Nunito Sans\",sans-serif';
   ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(count>1?count+' hồ sơ ứng tuyển':'1 hồ sơ ứng tuyển',cx,y+h-18*scale);
  }
  if(!layer||layer==='strip'){
   /* profiles peeking inside the mouth as the cut opens */
   if(showCut&&cut>0.15&&results.length){
    const peek=(cut-0.15)*34*scale;
    for(let i=Math.min(3,results.length)-1;i>=0;i--){
     const r=results[i];ctx.fillStyle=r.rar===3?'#FEC1FF':RC[r.rar];
     rr(cx-105*scale+i*7*scale,cutY-peek+i*4*scale,210*scale,peek+16*scale,5*scale);ctx.fill();
     ctx.fillStyle='rgba(255,255,255,.85)';
     rr(cx-105*scale+i*7*scale,cutY-peek+i*4*scale+5*scale,210*scale,4*scale,2*scale);ctx.fill();}
   }
   ctx.save();
   if(openP>0){ /* cut strip flies off to the side and falls */
    ctx.globalAlpha=alpha*Math.max(0,1-openP*0.9);
    ctx.translate(cx+openP*150*scale,cy-openP*90*scale+openP*openP*150*scale);
    ctx.rotate(openP*0.55);ctx.translate(-cx,-cy);
   }else if(showCut&&cut>0){ /* strip peels up from the cut side while cutting */
    const hx=cutDir>0?x+w:x;
    ctx.translate(hx,cutY);ctx.rotate(cutDir*-cut*0.14);ctx.translate(-hx,-cutY-cut*9*scale);
   }
   ctx.save();rr(x,y,w,cutH,6);ctx.clip();img();ctx.restore();
   ctx.strokeStyle='rgba(23,54,93,.25)';ctx.lineWidth=1.5;
   ctx.beginPath();ctx.moveTo(x,cutY);ctx.lineTo(x+w,cutY);ctx.stroke();
   ctx.restore();
  }
  if(showCut){
   const cxp=cutDir>0?x+cut*w:x+w-cut*w;
   ctx.save();ctx.setLineDash([7,6]);ctx.strokeStyle='#e5484d';ctx.lineWidth=2.5;
   ctx.beginPath();
   if(cutDir>0){ctx.moveTo(cxp,cutY);ctx.lineTo(x+w-8,cutY);}
   else{ctx.moveTo(x+8,cutY);ctx.lineTo(cxp,cutY);}
   ctx.stroke();ctx.restore();
   drawScissors(cxp,cutY,cutDir,performance.now());
  }
  ctx.restore();
 }
 function bg(t){
  // gacha10: stack background follows the front profile - pink/purple VFX for 3-star,
  // the same scene in blue with fewer effects for 1/2-star; sky elsewhere.
  const front=stage==='stack'?results[idx]:null; /* gacha11: pink bg waits for the stack, no early spoiler */
  if(front){
   const three=front.rar===3;
   const g=ctx.createLinearGradient(0,0,W,H);
   if(three){g.addColorStop(0,'#c9b8f5');g.addColorStop(.45,'#f3c6ee');g.addColorStop(1,'#ffd9ec');}
   else{g.addColorStop(0,'#a8d8f8');g.addColorStop(.55,'#cdeffd');g.addColorStop(1,'#eef9ff');}
   ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
   const glow=ctx.createRadialGradient(W/2,290,30,W/2,290,300);
   glow.addColorStop(0,three?'rgba(255,255,255,.85)':'rgba(255,255,255,.55)');
   glow.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
   ctx.save();ctx.globalAlpha=three?0.35:0.16;ctx.fillStyle='#fff';
   for(let i=0;i<(three?5:3);i++){ctx.save();ctx.translate(W/2,300);ctx.rotate(-0.7+i*0.35+Math.sin(t/3000+i)*0.03);
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-26,-420);ctx.lineTo(26,-420);ctx.closePath();ctx.fill();ctx.restore();}
   ctx.restore();
   const tris=three?14:6;
   for(let i=0;i<tris;i++){
    const seed=i*137.5,x=(seed+t/(three?28:55)*(1+i%3))%(W+40)-20,
     y=(seed*1.7+Math.sin(t/900+i)*14)%H,s=5+(i%4)*3;
    ctx.save();ctx.translate(x,y);ctx.rotate(t/1600+i);
    ctx.fillStyle=three?'rgba(94,234,212,.75)':'rgba(255,255,255,.7)';
    ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(s,s);ctx.lineTo(-s,s);ctx.closePath();ctx.fill();ctx.restore();}
   ctx.fillStyle=three?'#7c3a6e':NAVY;ctx.font='800 15px \"Nunito Sans\",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText('ĐĂNG TIN TUYỂN DỤNG · NHẬN HỒ SƠ',W/2,34);
   return;
  }
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#63bdf2');g.addColorStop(.62,'#cdeffd');g.addColorStop(1,'#eef9ff');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(255,255,255,.75)';
  [[70,74,52],[128,64,38],[338,58,46],[392,72,34],[52,492,44],[382,508,54]].forEach((c,i)=>{
   ctx.beginPath();ctx.ellipse(c[0]+Math.sin(t/2600+i)*7,c[1],c[2],c[2]*.34,0,0,6.29);ctx.fill();});
  ctx.fillStyle=NAVY;ctx.font='800 15px \"Nunito Sans\",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText('ĐĂNG TIN TUYỂN DỤNG · NHẬN HỒ SƠ',W/2,34);
 }
 function drawStack(t,rise){
  // gacha6: pseudo-3D tilt like holding a card stack (Sensei's Pokemon TCG Pocket reference):
  // the stack yaws around its vertical axis, the face foreshortens, each profile behind peeks
  // out as a coloured edge on the far side, and a shine band sweeps the front profile.
  const remain=results.length-idx,sign=tilt===0?1:Math.sign(tilt),fac=Math.abs(tilt)/15;
  const cy=302+(1-rise)*130,sc=0.82+0.18*rise,cw=248*sc,ch=352*sc;
  const yaw=fac*0.58,sx=Math.cos(yaw),skew=-sign*fac*0.055;
  const with3D=(cx,fn)=>{ctx.save();ctx.translate(cx,cy);ctx.transform(sx,skew,0,1,0,0);ctx.translate(-cx,-cy);fn();ctx.restore();};
  let hasGold=false;
  for(let j=results.length-1;j>idx;j--){
   const i=j-idx,r=results[j];if(r.rar===3)hasGold=true;
   const ox=-sign*fac*i*8.5+i*1.2,oy=-i*1.8;
   with3D(W/2+ox,()=>drawFileCard(r,W/2+ox,cy+oy,cw,ch,tilt*0.1,1,1));
   if(fac>0.05){ctx.save();
    const ex=W/2+ox-sign*(cw*sx/2)- (sign>0?fac*9:0);
    ctx.fillStyle=r.rar===3?'#FEC1FF':RC[r.rar]; /* gacha10: 3-star edge is pink */
    ctx.globalAlpha=Math.min(1,0.25+fac*1.1);
    ctx.beginPath();
    ctx.moveTo(ex,cy+oy-ch/2+10+fac*8);ctx.lineTo(ex+fac*9+3,cy+oy-ch/2+14);
    ctx.lineTo(ex+fac*9+3,cy+oy+ch/2-14);ctx.lineTo(ex,cy+oy+ch/2-10-fac*8);
    ctx.closePath();ctx.fill();ctx.restore();}
  }
  if(hasGold&&fac>0.45&&Math.random()<0.35)
   sparks.push({x:W/2-sign*(cw*sx/2+fac*remain*8),y:cy-120+Math.random()*240,vx:-sign*(.4+Math.random()),vy:-.6-Math.random(),life:1});
  const front=results[idx];
  if(front){
   let fx=W/2+cardX,frot=tilt*0.12+cardX*0.03;
   if(flying){const p=flying.t,e=p*p;fx+=flying.dir*e*430;frot+=flying.dir*e*22;
    drawProfile(front,fx,cy-e*40,cw,ch,frot,1-p*0.25);}
   else if(revealUntil&&t<revealUntil){
    /* gacha10: 3-star suspense - silhouette file, expanding rings, halo crosshair */
    const rp=1-(revealUntil-t)/1200;
    drawFileCard(front,fx,cy,cw,ch,frot,1,1);
    ctx.save();
    for(let i=0;i<3;i++){const rr2=((rp*1.4+i/3)%1)*190+30;
     ctx.strokeStyle='rgba(34,211,238,'+(0.75*(1-rr2/230)).toFixed(3)+')';ctx.lineWidth=3;
     ctx.beginPath();ctx.arc(fx,cy-40,rr2,0,6.29);ctx.stroke();}
    const hs=44+Math.sin(t/140)*4;
    ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(fx,cy-150,hs,0,6.29);ctx.stroke();
    ctx.beginPath();ctx.arc(fx,cy-150,hs*0.42,0,6.29);ctx.stroke();
    ctx.beginPath();ctx.moveTo(fx,cy-150-hs*0.42);ctx.lineTo(fx,cy-150-hs*0.1);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,'+(0.25+rp*0.55).toFixed(3)+')';
    ctx.beginPath();ctx.arc(fx,cy-40,60+rp*90,0,6.29);ctx.fill();
    ctx.restore();
   }
   else if(rise<1){
    /* gacha11: while the stack rises out of the envelope the front profile stays
       face-down, so a 3-star in first position is not spoiled before the VFX */
    drawFileCard(front,fx,cy,cw,ch,frot,1,1);
   }
   else{
    const fp=calm?1:Math.max(0,Math.min(1,(t-flipStart)/480));
    if(fp<1&&rise>=1){
     const fx2=Math.max(0.06,Math.abs(Math.cos(fp*Math.PI)));
     if(fp<0.5)with3D(fx,()=>drawFileCard(front,fx,cy,cw,ch,frot,1,fx2));
     else with3D(fx,()=>{ctx.save();ctx.translate(fx,cy);ctx.scale(fx2,1);ctx.translate(-fx,-cy);
      drawProfile(front,fx,cy,cw,ch,frot,1);ctx.restore();});
     if(fp>=0.5&&!front.__buzz){front.__buzz=1;if(front.rar===3&&navigator.vibrate)navigator.vibrate(35);}
    }else with3D(fx,()=>drawProfile(front,fx,cy,cw,ch,frot,1));
    if(fac>0.04){ /* holographic shine sweeping with the yaw */
     ctx.save();rr(fx-cw*sx/2,cy-ch/2,cw*sx,ch,14);ctx.clip();
     const gx=fx+sign*fac*cw*0.55,g=ctx.createLinearGradient(gx-cw*0.45,cy-ch/2,gx+cw*0.45,cy+ch/2);
     g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,'+(0.30*fac).toFixed(3)+')');
     g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;
     ctx.fillRect(fx-cw/2,cy-ch/2,cw,ch);ctx.restore();}
   }
  }
  ctx.fillStyle=NAVY;ctx.font='800 15px \"Nunito Sans\",sans-serif';ctx.textAlign='center';
  ctx.fillText('Hồ sơ '+Math.min(idx+1,results.length)+'/'+results.length,W/2,66);
  if(Math.abs(tilt)>3){ctx.font='700 13px \"Nunito Sans\",sans-serif';ctx.fillStyle='#33597f';
   ctx.fillText('Đang nghiêng '+Math.round(Math.abs(tilt)*2.2)+'° — buông tay để trả về',W/2,522);}
 }
 function drawSummary(){
  ctx.fillStyle=NAVY;ctx.font='800 24px \"Nunito Sans\",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText('Kết quả tuyển dụng',W/2,86);
  ctx.font='700 14px \"Nunito Sans\",sans-serif';ctx.fillStyle='#33597f';
  ctx.fillText(results.length+' hồ sơ · '+lastBatch3+' hồ sơ 3★',W/2,116);
  if(results.length===1){drawProfile(results[0],W/2,322,232,330,0,1);return;}
  const cols=5,cw=74,ch=126,gap=7,x0=(W-(cols*cw+(cols-1)*gap))/2,y0=138;
  results.forEach((r,i)=>{
   const x=x0+(i%cols)*(cw+gap),y=y0+Math.floor(i/cols)*(ch+gap);
   ctx.save();
   ctx.shadowColor='rgba(10,40,80,.22)';ctx.shadowBlur=8;ctx.shadowOffsetY=4;
   ctx.fillStyle='#fffdf6';rr(x,y,cw,ch,10);ctx.fill();ctx.shadowColor='transparent';
   ctx.strokeStyle=r.rar===3?rainbow(x,x+cw):RC[r.rar];ctx.lineWidth=r.rar===3?3.5:1.6;
   rr(x,y,cw,ch,10);ctx.stroke();
   drawAvatar(r.name,x+6,y+6,cw-12,54,7);
   ctx.fillStyle=NAVY;ctx.font='800 11px \"Nunito Sans\",sans-serif';ctx.textAlign='center';
   ctx.fillText(r.name,x+cw/2,y+74,cw-6);
   stars(x+cw/2,y+90,r.rar,6);
   typeDisc(x+cw/2-14,y+111,21,'atk',AMH[r.am]||NAVY);
   typeDisc(x+cw/2+14,y+111,21,'def',ARM[r.ar][1]);
   if(r.isNew&&newImg.complete&&newImg.naturalWidth)ctx.drawImage(newImg,x+3,y+3,36,16);
   ctx.restore();
  });
  if(lastBatch3>0&&Math.random()<0.25)
   sparks.push({x:40+Math.random()*350,y:130,vx:(Math.random()-.5)*.6,vy:.7+Math.random(),life:1});
 }
 let lastT=performance.now();
 function frame(t){
  if(apop.hidden||!cv.isConnected)return; /* popup closed: stop the loop */
  const dt=Math.min(50,t-lastT);lastT=t;
  tilt+=(tiltTarget-tilt)*0.16;cardX+=(cardXTarget-cardX)*0.22;
  if(flying){flying.t+=dt/(calm?1:340);
   if(flying.t>=1){flying=null;idx++;cardX=cardXTarget=0;tiltTarget=0;armReveal();
    if(idx>=results.length)toSummary();}}
  bg(t);
  if(stage==='idle'){
   drawEnvelope(W/2,300+(calm?0:Math.sin(t/700)*6),1,1,10,false,0);
   ctx.fillStyle=NAVY;ctx.font='800 16px \"Nunito Sans\",sans-serif';ctx.textAlign='center';
   ctx.fillText('Chọn x1 hoặc x10 để nhận phong bì hồ sơ',W/2,522);
  }else if(stage==='cut'){
   drawEnvelope(W/2,300,1,1,results.length,true,0);
   ctx.fillStyle=NAVY;ctx.font='800 16px \"Nunito Sans\",sans-serif';ctx.textAlign='center';
   ctx.fillText(cut===0?'Kéo ngang dưới nắp phong bì để cắt':'Đã cắt '+Math.round(cut*100)+'% — kéo tiếp nào',W/2,522);
  }else if(stage==='open'){
   /* gacha12: strip flies off, stack rises out of the pouch mouth, pouch body
      stays in front of the stack's lower half then sinks and fades */
   const p=calm?1:Math.max(0,Math.min(1,(t-stageT)/1150)),e=1-Math.pow(1-p,3);
   const sink=Math.max(0,(p-0.55)/0.45),pouchY=300+sink*150,pouchA=1-sink;
   drawEnvelope(W/2,pouchY,1,pouchA,results.length,false,p,'back');
   /* gacha13: clip the stack at the pouch bottom so its lower edge never
      pokes out under the pouch while rising */
   ctx.save();ctx.beginPath();ctx.rect(0,0,W,pouchY+176);ctx.clip();
   drawStack(t,e);ctx.restore();
   drawEnvelope(W/2,pouchY,1,pouchA,results.length,false,p,'front');
   drawEnvelope(W/2,300,1,1,results.length,false,p,'strip');
   bits=bits.filter(b=>b.y<580);
   bits.forEach(b=>{b.x+=b.vx;b.y+=b.vy;b.vy+=0.09;b.r+=0.08;
    ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.r);ctx.fillStyle='#fff3cf';
    ctx.fillRect(-b.s/2,-b.s/4,b.s,b.s/2);ctx.restore();});
   if(p>=1)toStack();
  }else if(stage==='stack')drawStack(t,1);
  else if(stage==='summary')drawSummary();
  sparks=sparks.filter(s=>s.life>0);
  sparks.forEach(s=>{s.x+=s.vx;s.y+=s.vy;s.life-=0.022;star(s.x,s.y,6*s.life+2,'rgba(247,183,49,'+s.life+')');});
  requestAnimationFrame(frame);
 }
 function fit(){
  const dpr=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth||430;
  cv.width=Math.round(w*dpr);cv.height=Math.round(w*H/W*dpr);
  ctx.setTransform(cv.width/W,0,0,cv.height/H,0,0);
 }
 fit();addEventListener('resize',fit);
 hint('Ví mô phỏng 24.000 Pyroxene mỗi ngày. Chọn em đang tuyển dụng rồi bấm Quay x1 hoặc x10.');
 meta();requestAnimationFrame(frame);
}

document.getElementById('bw').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;BSEL=+t.dataset.i;renderBan();});
// bnv1: on phones a banner review starts clamped to 2 lines and the button opens it in place (PC uses 2 columns instead)
/* hl1b: while a review is clamped, its terms/student links leave the Tab order —
   focusing a hidden line scrolls the clamped box and shows its tail under a
   "Xem thêm" button. Opening (or widening past the clamp) restores natural order:
   buttons drop the attribute, student names go back to the tabindex a11y.js sets. */
function banClamp(){document.querySelectorAll('#bcard .bs').forEach(r=>{const w=r.querySelector('.why'),b=r.querySelector('.bmore');if(!w||!b)return;
 const open=r.classList.contains('open'),clamped=innerWidth<=900&&!open&&!!w.clientHeight&&w.scrollHeight>w.clientHeight+2;
 w.querySelectorAll('button.sk-term,a[href],[data-stu],[tabindex]').forEach(el=>{
  if(clamped)el.tabIndex=-1;
  else if(el.hasAttribute('data-stu'))el.tabIndex=0;
  else el.removeAttribute('tabindex');});
 if(clamped)w.scrollTop=0;
 if(innerWidth>900||!w.clientHeight)return;
 if(open){b.hidden=false;b.textContent='Thu gọn';return;}
 b.hidden=!clamped;b.textContent='Xem thêm';});}
document.getElementById('bcard').addEventListener('click',e=>{const b=e.target.closest('.bmore');if(!b)return;const r=b.closest('.bs'),open=r.classList.toggle('open');
 b.setAttribute('aria-expanded',String(open));b.textContent=open?'Thu gọn':'Xem thêm';banClamp();});
addEventListener('resize',()=>banClamp());
renderBan();
setInterval(()=>{if(document.hidden||!document.querySelector('#s-banner.on'))return;const now=Date.now();let flip=false;
 document.querySelectorAll('#bcard .bcd').forEach(el=>{const ms=+el.dataset.t-now;if(ms<=0)flip=true;el.textContent=left(ms);});
 banClamp();if(flip){BSEL=null;renderBan();}},1000);

// PvP Global (Tactical Challenge). Season start = end of Global maintenance; S11 end is an estimate (S10 lasted 168 days)
const PVS={n:11,bgm:"WE'RE CCC",t:'Ngoài trời',S:new Date('2026-09-08T06:00:00Z'),E:new Date('2027-02-23T06:00:00Z'),
 rule:['Mọi học sinh, kể cả Special và vật triệu hồi, được <b>+400% HP</b> (giống S10). Trận dài 3 phút.',
  '<b>Bản đồ không có vật cản</b>, rộng gần như hình vuông; hai đội đứng đối mặt nhau.',
  'Giữa mỗi bên có <b>thùng phuy nổ</b>: trúng đòn AoE là nổ và <b>đẩy văng</b> học sinh xung quanh, làm lệch đội hình. Đòn đơn mục tiêu không làm nổ.',
  '<b>FEVER (1 phút cuối):</b> −50% DEF, né tránh và lượng hồi nhận được (không giải được), hồi cost ×2,5.'],
 mean:['Tank gần như không chết ngay nên trận kéo dài: <b>healer và kỹ năng tính theo % HP</b> (như Eimi) mạnh lên.',
  'Không có vật cản nên hai bên <b>đứng chịu đòn rồi hồi máu</b>; AoE đánh trúng nhiều người cùng lúc rất đáng giá.',
  'Map rộng làm học sinh phụ thuộc tầm bắn, như Shun, khó trúng mục tiêu hơn.']};
// meta S11 (JP season with the same rules): [name, why, top pick]
const PVM=[['Tank',[['Eimi','Tank tốt nhất S11: tự hồi rất nhiều, HP càng cao càng lợi.',1],['Tsubaki','Taunt kéo địch về, hiếm khi chết trước FEVER.'],['Neru (Bunny)','Taunt, chịu đòn tốt.'],['Marina','Đẩy lệch vị trí địch.'],['Tsurugi','Đẩy vị trí, đánh thường trúng hàng sau.'],['Yuuka','Khiên và tự hồi.'],['Hoshino','Cứng nhất nhóm tank DEF.'],['Kanoe','Chuyên chặn Shun.']]],
 ['DPS',[['Hasumi (Swimsuit)','DPS mạnh nhất S11: EX hình quạt tầm 750, thường hạ hàng sau trong một phát.',1],['Iori (Swimsuit)','Gây Chill liên tục, bào máu tank bất kể giáp.'],['Shiroko*Terror','Damage đơn mục tiêu cực lớn, bất tử 15 giây.'],['Hanako (Swimsuit)','AoE 2 cost đánh xuyên qua tank.'],['Hoshino (Armed)','AoE, đặt ở ô số 2.'],['Shun','3,8 cost đầu trận, bắn tỉa hàng sau.'],['Haruna (New Year)','Bắn tỉa hàng sau.'],['Cherino','Đánh dấu Focus Fire lên địch ATK cao nhất.']]],
 ['Special',[['Michiru (Dress)','Special tốt nhất: giảm cost đầu trận, hồi máu 2 cost.',1],['Reisa (Magical)','Mồi nhử HP cao, hồi máu diện rộng.'],['Yakumo','Gom 5 địch vào một chỗ.'],['Iroha','AoE đạn xanh theo số mục tiêu, phá nhanh Reisa (Magical).'],['Utaha','4 tháp súng làm mồi nhử, kèm damage đạn vàng.'],['Shiroko (Swimsuit)','Tăng tốc xoay EX, giảm DEF.'],['Atsuko (Swimsuit)','Hồi máu 2 cost.']]]];
// teams built from the player's roster: [title, strikers, specials, why]
const PVT=[
 ['Đội thủ',['Eimi','Tsubaki','Hoshino (Armed)','Hanako (Swimsuit)'],['Michiru (Dress)','Reisa (Magical)'],'Đội mẫu JP: hai tank trụ tốt nhất và hai AoE đánh xuyên tank. Michiru (Dress) cho EX ra sớm, Reisa (Magical) làm mồi nhử và hồi máu — em này chưa ra Global (banner dự kiến 23/03/2027), Global hiện thay bằng Yakumo hoặc Shiroko (Swimsuit). Người chơi JP khuyên luôn có <b>Eimi</b> trong đội thủ để chặn Hasumi (Swimsuit).'],
 ['Đánh đội thường',['Eimi','Tsubaki','Kanoe','Hanako (Swimsuit)'],['Michiru (Dress)','Shiroko (Swimsuit)'],'Cùng khung với đội đánh phổ biến nhất S11 JP (Eimi, Tsubaki, Kanoe, Hasumi (Swimsuit) + Yakumo, Michiru (Dress)). Chưa có Hasumi (Swimsuit) hoặc Yakumo thì thay bằng Hanako (Swimsuit) và Shiroko (Swimsuit) như đội mẫu này.'],
 ['Gặp Special Iroha / Utaha',['Eimi','Tsubaki','Kanoe','Hanako (Swimsuit)'],['Michiru (Dress)','Utaha'],'Như đội trên nhưng đổi sang Utaha: tháp súng hứng đạn pháo của Iroha.'],
 ['Gặp đội có Yakumo',['Cherino','Hoshino','Eimi','Shiroko*Terror'],['Iroha','Utaha'],'Nhiều tank nên bị gom vẫn sống; Cherino đánh dấu DPS địch cho cả đội dồn bắn; Iroha và Utaha kéo dài trận. Khung "nhiều tank + Cherino" lấy từ người chơi JP.']];
const PVN={n:12,bgm:'Noble Hallway',t:'Trong nhà',jp:'11/11/2026',
 rule:['+200% HP (S11 là +400%); theo wiki EN, đòn <b>không khắc hệ bị giảm 50% damage</b>.','Đầu trận hai đội đứng xa nhau hơn; mỗi bên có một <b>Sweeper</b> với HP tự giảm dần.','FEVER giống S11.'],
 top:['Iroha','Marina','Shiroko*Terror','Shiroko (Swimsuit)','Hasumi (Swimsuit)','Michiru (Dress)'],
 team:[['Shiroko*Terror','Marina','Atsuko','Hasumi (Swimsuit)'],['Iroha','Michiru (Dress)']]};
const pnm=n=>n in OWN?nm(n):`<span class="chip no" data-stu="${n}">${avImg(n,'av-s')}${n}${stuBd(n)}<span class="ue u0">Chưa có</span></span>`;
// daily timers in UTC: tickets reset 04:00 server (UTC+9) = 19:00 UTC; daily reward from 14:00 server = 05:00 UTC
let PRW=LS.get('ba_pvp_rw','srv');
function nextUTC(h,now){const t=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate(),h));if(t<=now)t.setUTCDate(t.getUTCDate()+1);return t;}
const vnHM=d=>d.toLocaleTimeString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit'});
// pvp1 rebuild (owner 10/12): one slim clock strip always on the first screen + tabs (Meta / Đội gợi ý /
// Luật & mùa tới) so each view is about one screen; the long explanations live in the info popup.
// short countdown for the strip pills (left() is too long: "0 ngày 18:45:08")
const pvLeft=ms=>{if(ms<=0)return '0p';const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);
 return d?`${d} ngày ${h}g`:h?`${h}g ${String(m).padStart(2,'0')}p`:`${m}p ${String(Math.floor(ms%6e4/1e3)).padStart(2,'0')}s`;};
const pvDate=d=>d.toLocaleDateString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',day:'2-digit',month:'2-digit',year:'numeric'});
function renderPvp(){const now=new Date(),s=PVS,run=Math.floor((now-s.S)/864e5),pct=Math.min(100,Math.max(0,(now-s.S)/(s.E-s.S)*100));
 const rw=nextUTC(PRW==='srv'?5:14,now),tk=nextUTC(19,now),over=now>s.E;
 document.getElementById('pgrid').innerHTML=`
 <div class="pvclock">
  <div class="pvseason">
   <div class="pvr1"><b>Season ${s.n} · ${s.t}</b><span class="pvbadge${over?' over':''}">${over?'Có thể đã sang S'+(s.n+1):'Đang diễn ra'}</span>
    <button class="pvinfo" id="pvInfo" type="button" aria-label="Chi tiết mùa và giờ nhận thưởng"><img src="Icons/badge/rp-info.png" alt=""></button></div>
   <div class="pbar"><i style="width:${pct.toFixed(1)}%"></i></div>
   <div class="pvdates"><span>${pvDate(s.S)}</span><span>đã chạy ${run} ngày</span><span>${over?'đã qua mốc ước tính':'kết thúc ~'+pvDate(s.E)}</span></div>
  </div>
  <div class="pvpills">
   <div class="pvpill"><div class="pvk">Nhận thưởng ngày</div><div class="pvv">${vnHM(rw)} <span>còn <span class="pcd" data-t="${rw.getTime()}">${pvLeft(rw-now)}</span></span></div></div>
   <div class="pvpill"><div class="pvk">Hồi vé · 5 vé/ngày</div><div class="pvv">${vnHM(tk)} <span>còn <span class="pcd" data-t="${tk.getTime()}">${pvLeft(tk-now)}</span></span></div></div>
  </div>
 </div>`;
 document.getElementById('pupd').textContent='Giờ Việt Nam (UTC+7) · cập nhật lúc '+now.toLocaleTimeString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'});}
function pvInfoHTML(){const s=PVS;
 return `<div class="pvpop"><h3>Season ${s.n} · ${s.t}</h3>
 <p>Nhạc nền "${s.bgm}". Bắt đầu <b>${VN(s.S)}</b>, kết thúc ước tính <b>${VN(s.E)}</b> — chưa có thông báo ngày kết thúc, mình ước tính theo S10 Global (dài 168 ngày).</p>
 <h3>Nhận thưởng ngày</h3>
 <p>Pyroxene + Tactical Coin theo hạng lúc bạn bấm nhận. Đánh hết vé để leo hạng rồi mới bấm nhận.
 ${PRW==='srv'?'Mình đang tính 14:00 giờ server (12:00 VN). Wiki EN ghi 14:00 UTC (21:00 VN).':'Đang tính theo 14:00 UTC (21:00 VN) như wiki EN.'}</p>
 <button class="rwt" id="prw" type="button">${PRW==='srv'?'Game của bạn mở nhận lúc 21:00? Bấm để đổi giờ':'Bấm để đổi về 12:00 VN'}</button>
 <h3>Vé đánh</h3>
 <p>5 vé/ngày, hồi lúc 04:00 giờ server (02:00 VN); nạp thêm 5 vé tốn 60 Pyroxene. Nhớ bấm nhận credit: kho credit PvP đầy ở 100.000.</p></div>`;}
// meta chip without data-stu: tapping it opens the "why" popup (which holds a real chip for the profile)
const PVW={};PVM.forEach(([g,L])=>L.forEach(([n,w,t])=>PVW[n]={g,w,t}));
const pvChip=(n,t)=>`<button class="chip pvchip" type="button" data-pwhy="${n}"><img class="av-s" src="Avatar_Collection/${avFile(n)}.webp" alt="" loading="lazy" onerror="avErr(this)">${n}${t?'<span class="pstar">★</span>':''}${futOf(n)?`<span class="ue u0">${futLab(n)}</span>`:n in OWN?'':'<span class="ue u0">Chưa có</span>'}</button>`;
// slim chip for team/miss/S12 rows: avatar + name only (pnm's type icons + UE badge made chips wrap to 5 rows)
const pvSlim=n=>`<span class="chip" data-stu="${n}"><img class="av-s" src="Avatar_Collection/${avFile(n)}.webp" alt="" loading="lazy" onerror="avErr(this)">${n}${futOf(n)?`<span class="ue u0">${futLab(n)}</span>`:n in OWN?'':'<span class="ue u0">Chưa có</span>'}</span>`;
function renderPvpMeta(){const now=new Date(),s=PVS,N=PVN;
 const miss=[...new Set(PVM.flatMap(g=>g[1].map(x=>x[0])))].filter(n=>!(n in OWN)||futOf(n)).map(n=>{
  const b=BAN.find(x=>x.E>=now&&x.st.some(z=>z[0]===n));return `<li>${pvSlim(n)}<span>${b?`có banner Global <b>${dshort(b.S)} → ${dshort(b.E)}</b>`:'chưa có banner trong lịch'}</span></li>`;}).join('');
 document.getElementById('pmeta').innerHTML=`
 <div class="pvpane" data-pvpane="meta">
  <p class="pvhint">Meta tổng kết JP S11 (cập nhật 19/11/2026), Global chạy cùng luật nên dùng làm tham khảo; em chưa ra Global gắn nhãn riêng. Bấm vào học sinh để xem vì sao mạnh · <span class="pstar">★</span> = mạnh nhất mỗi vai trò</p>
  <div class="pvmeta">${PVM.map(([g,L])=>`<div class="lc pvrole"><h4>${g}</h4><div class="chips">${L.map(([n,,t])=>pvChip(n,t)).join('')}</div></div>`).join('')}</div>
 </div>
 <div class="pvpane" data-pvpane="team">
  <div class="pvteams">${PVT.map(([t,st,sp,w])=>`<div class="lc pvteam"><h4>${t}</h4><div class="chips">${st.map(pvSlim).join('')}<span class="plus">+</span>${sp.map(pvSlim).join('')}</div><p class="why pvwhy">${w}</p><button class="pvmore" type="button">Xem thêm</button></div>`).join('')}</div>
  <p class="pvhint">PvP đánh tự động: EX dùng lần lượt theo thứ tự ô <b>trái → giữa → phải</b> khi đủ cost — xếp người cần ra EX trước vào ô bên trái. Đây là đội mẫu từ meta JP S11, không tự ghép lại theo roster: em nào ghi Chưa có/Chưa ra Global thì thay bằng em cùng vai trò ở tab Meta. Chưa có người kiểm chứng trên Global.</p>
 </div>
 <div class="pvpane" data-pvpane="law">
  <div class="pvlaw">
   <div class="lc pv-law"><h4>Luật Season ${s.n}</h4><ul class="rl">${s.rule.map(x=>`<li>${x}</li>`).join('')}</ul></div>
   <div class="lc pv-mean"><h4>Nghĩa là gì khi xếp đội</h4><ul class="rl">${s.mean.map(x=>`<li>${x}</li>`).join('')}</ul></div>
   <div class="lc pv-miss"><h4>Học sinh meta bạn chưa có</h4><ul class="rl pvmiss" style="list-style:none;padding:0">${miss}</ul>
    ${'Hasumi (Swimsuit)' in OWN?'':'<div class="why">Hasumi (Swimsuit) là món đáng giá nhất nếu bạn muốn leo PvP: DPS mạnh nhất S11 và vẫn ở top SS của S12 bên JP.</div>'}</div>
   <div class="lc pv-s12"><button class="pvexp" type="button" aria-expanded="false">Mùa tới: Season ${N.n} · ${N.t}<img class="pvarr" src="Icons/badge/rp-marker-down-grey.png" alt="" aria-hidden="true"></button>
    <div class="pvexpbody" hidden><div class="row">JP đã mở ${N.jp} ("${N.bgm}"). Global chưa có ngày mở chính thức; khoảng tháng 2/2027 là dự đoán theo nhịp JP.</div>
     <ul class="rl">${N.rule.map(x=>`<li>${x}</li>`).join('')}</ul>
     <div class="pvk2">Top S12 JP (dữ liệu JP)</div><div class="chips">${N.top.map(pvSlim).join('')}</div>
     <div class="pvk2">Đội mẫu S12 của JP</div><div class="chips">${N.team[0].map(pvSlim).join('')}<span class="plus">+</span>${N.team[1].map(pvSlim).join('')}</div></div></div>
  </div>
  <p class="lnote">Lịch mùa và luật theo dữ liệu JP, patch Global 8/9/2026. Meta S11 lấy từ tổng kết mùa của người chơi JP, vì Global đang chạy đúng luật S11 mà JP đã chơi xong. Xem trước S12 theo dữ liệu JP (16/11/2026). Cập nhật 19/11/2026.</p>
 </div>`;
 pvTab(LS.get('ba_pvptab','meta'));}
function pvTab(name){if(!document.querySelector(`[data-pvpane="${name}"]`))name='meta';
 document.querySelectorAll('.pvtab').forEach(t=>{const on=t.dataset.pvtab===name;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);});
 document.querySelectorAll('.pvpane').forEach(p=>p.classList.toggle('on',p.dataset.pvpane===name));
 LS.set('ba_pvptab',name);pvClamp();}
function pvClamp(){document.querySelectorAll('.pvteam').forEach(card=>{
 const w=card.querySelector('.pvwhy'),b=card.querySelector('.pvmore');if(!w||!b)return;
 b.hidden=!w.classList.contains('open')&&w.scrollHeight<=w.clientHeight+1;});}
renderPvp();renderPvpMeta();
document.getElementById('prf').addEventListener('click',renderPvp);
document.querySelector('.pvtabs').addEventListener('click',e=>{const t=e.target.closest('.pvtab');if(t)pvTab(t.dataset.pvtab);});
addEventListener('resize',()=>{if(document.querySelector('#s-pvp.on'))pvClamp();});
document.addEventListener('click',e=>{
 if(e.target.closest('#pvInfo')){apOpen(pvInfoHTML(),e.target.closest('#pvInfo'));return;}
 if(e.target.closest('#prw')){PRW=PRW==='srv'?'utc':'srv';LS.set('ba_pvp_rw',PRW);renderPvp();
  document.getElementById('apC').innerHTML=pvInfoHTML();return;}
 const pc=e.target.closest('.pvchip');
 if(pc){const n=pc.dataset.pwhy,m=PVW[n];if(!m)return;
  apOpen(`<div class="pvpop"><div class="chips">${pnm(n)}${m.t?'<span class="pstar">★</span>':''}</div>
   <p class="pvrole-k">${m.g}${m.t?' · mạnh nhất vai trò':''}</p><p>${m.w}</p>
   ${futOf(n)?`<p>${futLab(n)} — meta JP đã dùng em này, Global chưa xếp được vào đội.</p>`:n in OWN?'':'<p>Bạn chưa có học sinh này.</p>'}
   <p class="pvhint">Bấm vào thẻ học sinh để xem hồ sơ.</p></div>`,pc);return;}
 const more=e.target.closest('.pvmore');
 if(more){const w=more.parentElement.querySelector('.pvwhy'),open=w.classList.toggle('open');
  more.textContent=open?'Thu gọn':'Xem thêm';return;}
 const exp=e.target.closest('.pvexp');
 if(exp){const body=exp.nextElementSibling,open=body.hidden;body.hidden=!open;
  exp.setAttribute('aria-expanded',open);}});
setInterval(()=>{if(document.hidden||!document.querySelector('#s-pvp.on'))return;const now=Date.now();let flip=false;
 document.querySelectorAll('#pgrid .pcd').forEach(el=>{const ms=+el.dataset.t-now;if(ms<=0)flip=true;el.textContent=pvLeft(ms);});
 if(flip)renderPvp();},1000);

// skill & equipment upgrade priority (Game8 早見表, stars 1–3): [EX,BS,ES,SS], [[slot1,★],[slot2,★],[slot3,★]], Game8 UE
const GROW={
 'Hina (Dress)':[[3,2,2,2],[['hat',2],['badge',1],['watch',3]],3],'Hanako (Swimsuit)':[[3,2,2,3],[['hat',2],['hairpin',1],['watch',3]],3],
 'Neru (School)':[[3,2,1,3],[['hat',2],['bag',1],['watch',3]],3],'Hoshino (Armed)':[[3,1,2,3],[['hat',3],['bag',3],['watch',3]],3],
 'Hoshino (Swimsuit)':[[3,1,2,3],[['shoes',2],['bag',3],['charm',1]],2],'Mari (Pop Idol)':[[3,2,2,1],[['shoes',2],['hairpin',1],['necklace',3]],2],
 'Kisaki':[[3,2,1,3],[['shoes',2],['badge',1],['necklace',3]],2],'Rio':[[3,2,1,3],[['shoes',3],['hairpin',2],['watch',1]],2],
 'Shiroko (Swimsuit)':[[2,2,1,3],[['hat',2],['bag',1],['watch',3]],2],
 'Mika':[[3,3,2,2],[['hat',2],['badge',1],['watch',3]],3],'Shiroko*Terror':[[3,3,1,2],[['hat',2],['badge',1],['watch',3]],3],
 'Wakamo':[[3,3,2,2],[['hat',2],['hairpin',1],['watch',3]],3],'Kokona':[[3,3,1,2],[['shoes',1],['hairpin',2],['necklace',3]],2],
 'Fuuka (New Year)':[[3,2,1,3],[['shoes',2],['badge',1],['necklace',3]],2],'Hare (Camp)':[[3,3,2,1],[['hat',2],['hairpin',3],['charm',1]],2],
 'Kayoko (New Year)':[[3,3,1,2],[['shoes',1],['hairpin',3],['charm',2]],2],'Aru (Dress)':[[3,3,1,2],[['hat',2],['hairpin',3],['necklace',1]],1],
 'Seia':[[3,3,1,2],[['shoes',2],['hairpin',3],['necklace',1]],2],'Himari':[[3,1,1,3],[['shoes',3],['hairpin',1],['watch',2]],2],
 'Ako':[[3,2,1,3],[['gloves',1],['badge',2],['necklace',3]],2],
 'Tsubaki':[[2,3,2,1],[['shoes',1],['bag',3],['charm',2]],2],'Koharu':[[3,3,1,2],[['hat',1],['hairpin',2],['necklace',3]],2],
 'Iori':[[3,2,1,2],[['hat',2],['hairpin',1],['watch',3]],2],'Aru':[[3,1,2,2],[['hat',2],['hairpin',1],['watch',3]],2],
 'Maki':[[2,3,1,2],[['gloves',2],['hairpin',1],['watch',3]],2],'Shun':[[1,3,1,2],[['gloves',2],['hairpin',1],['watch',3]],2],
 'Yuuka (Track)':[[3,3,2,1],[['shoes',1],['bag',3],['necklace',2]],2],'Mine':[[3,3,1,2],[['shoes',2],['bag',3],['charm',1]],1],
 'Midori (Maid)':[[3,2,3,1],[['hat',2],['hairpin',1],['watch',3]],2],'Cherino':[[2,1,2,3],[['shoes',3],['badge',1],['watch',2]],1],
 'Kanna (Swimsuit)':[[3,2,1,3],[['shoes',1],['hairpin',3],['charm',2]],2],'Ui':[[3,2,1,1],[['gloves',1],['hairpin',2],['charm',3]],1],
 'Aris (Maid)':[[3,3,2,1],[['hat',2],['hairpin',1],['watch',3]],2],'Atsuko':[[3,2,3,1],[['shoes',1],['badge',2],['necklace',3]],2],
 'Sakurako (Pop Idol)':[[3,1,2,3],[['gloves',2],['hairpin',1],['watch',3]],1],'Yuuka (Pajamas)':[[3,2,1,3],[['shoes',2],['bag',3],['necklace',1]],1],
 'Haruka (New Year)':[[1,2,1,3],[['shoes',3],['bag',2],['watch',1]],1]};
// tier A and B–C students from the same Game8 早見表 (game8.jp/blue-archive/669424, updated 21/11/2025), same format as GROW
Object.assign(GROW,{
 'Kayoko':[[3,2,3,1],[['shoes',1],['hairpin',2],['necklace',3]],2],'Eimi (Swimsuit)':[[3,1,3,2],[['shoes',1],['bag',2],['necklace',3]],1],
 'Kasumi':[[3,3,1,2],[['gloves',2],['hairpin',1],['watch',3]],1],'Kazusa':[[3,2,1,3],[['gloves',2],['hairpin',1],['watch',3]],2],
 'Kotama (Camp)':[[3,2,3,1],[['gloves',1],['badge',2],['necklace',3]],1],'Saki (Swimsuit)':[[3,2,1,3],[['gloves',3],['hairpin',1],['watch',2]],1],
 'Sakurako':[[3,2,3,2],[['hat',2],['hairpin',1],['watch',3]],2],'Hasumi (Track)':[[3,1,2,3],[['hat',2],['hairpin',1],['watch',3]],1],
 'Shigure (Hot Spring)':[[3,2,1,3],[['shoes',1],['badge',2],['necklace',3]],2],'Ibuki':[[3,3,1,2],[['gloves',1],['hairpin',3],['necklace',2]],1],
 'Atsuko (Swimsuit)':[[3,1,3,2],[['shoes',1],['badge',2],['necklace',3]],2],'Kotori (Cheer Squad)':[[3,2,1,3],[['hat',2],['hairpin',1],['watch',3]],1],
 'Tsukuyo':[[2,2,1,3],[['shoes',1],['badge',3],['charm',2]],1],'Utaha (Cheer Squad)':[[2,3,1,2],[['hat',2],['hairpin',1],['watch',3]],1],
 'Ichika':[[3,3,1,2],[['hat',2],['hairpin',1],['watch',3]],1],'Iroha':[[3,2,1,3],[['hat',2],['badge',1],['watch',3]],2],
 'Miyako (Swimsuit)':[[3,2,1,3],[['gloves',1],['badge',3],['charm',2]],1],'Miyu':[[3,1,1,2],[['gloves',2],['hairpin',1],['watch',3]],1],
 'Megu':[[3,2,1,3],[['gloves',1],['bag',2],['watch',3]],1],'Meru':[[3,2,3,1],[['shoes',2],['hairpin',1],['watch',3]],1],
 'Kotama':[[3,2,1,3],[['shoes',1],['hairpin',3],['necklace',2]],1],'Ayane (Swimsuit)':[[3,2,1,3],[['gloves',2],['bag',1],['watch',3]],2],
 'Koharu (Swimsuit)':[[3,1,2,3],[['gloves',2],['hairpin',1],['watch',3]],2],'Yuzu (Maid)':[[3,2,2,3],[['gloves',2],['badge',1],['watch',3]],1],
 'Momoi (Maid)':[[3,1,2,3],[['hat',2],['hairpin',1],['watch',3]],2],'Yuuka':[[3,2,3,1],[['shoes',1],['badge',3],['charm',2]],2],
 'Momoi':[[3,1,2,3],[['shoes',2],['hairpin',1],['watch',3]],2],'Ui (Swimsuit)':[[3,3,1,2],[['shoes',1],['hairpin',2],['charm',3]],1],
 'Yuzu':[[3,1,3,2],[['hat',2],['hairpin',1],['watch',3]],1],'Reisa':[[1,2,1,3],[['shoes',2],['bag',3],['charm',1]],1],
 'Akane':[[3,1,2,1],[['shoes',2],['hairpin',3],['necklace',1]],1],'Hanako':[[1,3,2,1],[['shoes',1],['hairpin',2],['necklace',3]],2],
 'Utaha':[[2,3,2,1],[['gloves',2],['hairpin',1],['watch',3]],2],'Nonomi':[[3,3,2,1],[['hat',2],['hairpin',1],['watch',3]],1],
 'Hiyori (Swimsuit)':[[3,3,2,1],[['hat',2],['hairpin',1],['watch',3]],2],'Azusa':[[3,3,1,2],[['gloves',2],['hairpin',1],['watch',3]],2],
 'Serina':[[3,2,3,1],[['shoes',1],['hairpin',2],['necklace',3]],2],'Akari (New Year)':[[3,1,3,2],[['shoes',2],['bag',3],['watch',1]],1],
 'Hinata':[[3,1,2,3],[['hat',2],['hairpin',1],['watch',3]],2],'Haruna (Track)':[[3,2,1,3],[['shoes',2],['bag',1],['necklace',3]],1],
 'Shizuko (Swimsuit)':[[3,3,1,2],[['shoes',1],['badge',2],['necklace',3]],2],'Nonomi (Swimsuit)':[[3,1,3,2],[['hat',2],['hairpin',1],['watch',3]],2],
 'Nodoka (Hot Spring)':[[2,1,2,3],[['shoes',1],['hairpin',2],['necklace',3]],1],'Noa':[[3,1,2,3],[['shoes',1],['hairpin',3],['charm',2]],1],
 'Neru':[[2,3,2,1],[['hat',3],['badge',2],['charm',1]],2],'Tomoe (Qipao)':[[3,2,1,3],[['shoes',1],['badge',2],['necklace',3]],1],
 'Natsu':[[2,3,1,2],[['shoes',1],['bag',3],['charm',2]],2],'Toki (Bunny)':[[3,3,1,2],[['hat',2],['hairpin',1],['watch',3]],2],
 'Eimi':[[3,3,2,1],[['shoes',1],['bag',3],['charm',2]],2],'Haruna (New Year)':[[3,1,3,2],[['gloves',2],['hairpin',1],['watch',3]],2],
 'Miyu (Swimsuit)':[[3,1,2,3],[['hat',2],['hairpin',1],['watch',3]],1],'Mine (Pop Idol)':[[3,2,3,1],[['shoes',1],['bag',3],['charm',2]],1],
 'Chiaki':[[3,2,1,3],[['hat',3],['hairpin',2],['charm',1]],2],
 'Asuna (School)':[[3,2,1,3],[['gloves',1],['hairpin',2],['necklace',3]],1],'Karin (School)':[[3,1,2,3],[['hat',2],['hairpin',1],['watch',3]],1]});
// newer students missing from the 早見表: Game8 individual pages (10–11/2026) give skill stars + equipment slot types only (no equipment stars)
// [EX,BS,ES,SS], slots or null (not listed), UE advice, extra note, Game8 page id.
// Slots Game8 left out were filled from Blue Archive Wiki (bluearchive.wiki / fandom, 01/12/2026): Suzumi (Magical), Nozomi, Niko.
// Reisa (Magical), Rio (Armed), Makoto (Swimsuit), Tsukuyo (Dress), Haruka (Dress), Takane: slots now listed on Game8 (25/11/2026)
const G2={
 'Mika (Swimsuit)':[[3,2,1,3],['hat','hairpin','watch'],'giá trị rất cao','',706928],'Aris (Armed)':[[3,2,1,3],['hat','hairpin','watch'],'4★','',757167],
 'Kei':[[3,2,1,3],['shoes','hairpin','watch'],'2★','',699441],'Nagisa (Swimsuit)':[[3,2,1,3],['shoes','bag','watch'],'2★','',706927],
 'Himari (Armed)':[[3,2,1,3],['shoes','hairpin','necklace'],'2★ khi cần','',757165],'Michiru (Dress)':[[3,2,1,3],['shoes','hairpin','necklace'],'khi cần','',751066],
 'Iroha (Swimsuit)':[[3,2,1,3],['hat','badge','watch'],'4★','',801837],'Ibuki (Swimsuit)':[[3,2,1,3],['shoes','badge','necklace'],'ít nhất 2★','',801836],
 'Hikari':[[3,3,1,2],['gloves','hairpin','charm'],'2★','',683935],'Satsuki (Swimsuit)':[[3,2,1,3],['gloves','hairpin','necklace'],'khi cần','',801835],
 'Seia (Swimsuit)':[[3,3,2,1],['gloves','hairpin','necklace'],'2★','',706926],'Suzumi (Magical)':[[3,2,1,3],['gloves','hairpin','watch'],'2★ nếu nuôi','',731506],
 'Reisa (Magical)':[[3,3,2,1],['shoes','bag','necklace'],'khi cần','',731510],'Nozomi':[[3,2,1,3],['hat','hairpin','watch'],'khi cần','',683934],
 'Rio (Armed)':[[3,2,1,3],['hat','hairpin','watch'],'4★ cho nội dung khó (khi cần)','',757164],'Kurumi':[[3,2,1,3],['shoes','bag','necklace'],'1★','Bảng JP khuyên nâng SS trước tiên.',748225],
 'Niko':[[3,2,1,3],['shoes','hairpin','watch'],'2★','',748223],'Makoto (Swimsuit)':[[3,2,1,3],['hat','hairpin','watch'],'khi cần','',801832],
 'Tsukuyo (Dress)':[[3,2,1,3],['shoes','badge','necklace'],'khi cần','',751063],'Sena (Casual)':[[3,3,1,2],['gloves','hairpin','necklace'],'khi cần','',670864],
 'Kanoe':[[3,2,1,3],['shoes','bag','charm'],'khi cần','Bảng JP khuyên nâng SS trước tiên.',710950],'Haruka (Dress)':[[3,2,1,3],['gloves','hairpin','watch'],'từ 2★, lý tưởng 4★ cho Drum','',785273],
 'Takane':[[3,2,1,3],['shoes','hairpin','necklace'],'khi cần','',743682],'Misaki (Swimsuit)':[[3,2,1,3],['hat','bag','watch'],'khi cần (Gregorius Lunatic)','',714198]};
// tier S / A students added after the 30/11/2026 re-tier: Game8 individual pages (updated 25/11/2026), same format as G2.
// UE advice = Game8's 星上げ優先度 (S high → "cao", A/B medium → "khi cần")
Object.assign(G2,{
 'Hibiki':[[3,2,1,3],['hat','hairpin','watch'],'cao (dùng nhiều nơi, mảnh lấy ở Hard 22-3)','',643653],
 'Toki (Armed)':[[3,2,1,3],['hat','hairpin','necklace'],'khi cần','',757166],
 'Konoka':[[3,2,1,3],['shoes','bag','charm'],'khi cần (PvP thì nên nâng)','',769924],
 'Hina':[[3,3,2,1],['hat','hairpin','watch'],'cao nếu dùng ở Kurokage (Striker cần sao để trụ)','JP: EX 7 cost nên cần người giảm cost (Nagisa (Swimsuit), Fuuka (New Year), Seia, Ui).',643648],
 'Kaede':[null,['shoes','bag','necklace'],'không gấp','',643556],
 'Saki':[[3,2,1,3],['hat','bag','necklace'],'không gấp (chỉ cần nếu dùng ở PvP)','JP: chủ yếu dùng ở Yesod để CC cả vùng.',643582],
 'Miyo':[[3,2,1,3],['gloves','hairpin','watch'],'không gấp','JP: SS giúp Miyo tự gây damage; mạnh nhất ở Yesod phase 2.',722292],
 'Miyako':[[3,3,1,2],['shoes','badge','charm'],'khi cần (mảnh đổi ở shop PvP)','JP: có UE T2 thì BS lên ngang EX.',643687],
 'Natsu (Band)':[[3,2,1,3],['gloves','hairpin','necklace'],'khi cần','JP: mạnh nhất ở Set (Final Restriction Release), đi cùng các thành viên Band.',694251],
 'Juri (Part-Timer)':[[3,2,1,3],['shoes','bag','charm'],'khi cần','JP: EX gây Chill + Sợ hãi; dùng Hovercraft thì nâng SS sớm.',670865],
 'Rabu':[[3,2,1,3],['gloves','hairpin','watch'],'cao (mảnh lấy từ sự kiện, cố gom khi có)','JP: gọi đủ 3 lính Helmet Gang trước rồi mới tung EX vào địch.',731512],
 'Kirino (Swimsuit)':[[3,2,1,3],['shoes','badge','watch'],'khá cao (mảnh lấy từ sự kiện); JP gợi ý ít nhất 3★','JP: mạnh nhất ở Chokmah (Final Restriction Release) và Shiro & Kuro.',643571],
 'Akane (School)':[[3,3,1,2],['hat','bag','watch'],'khi cần','JP: damage chính nằm ở BS (bắn ngay khi tung EX); mạnh ở Geburah và Set (giáp đỏ).',768016],
 'Erika':[[3,2,1,3],['shoes','bag','necklace'],'không gấp','JP: EX Lv1 chỉ giải 1 debuff, Lv5 giải 3, nên nâng EX đầu tiên. Hợp với DPS chắc chắn chí mạng (Mika (Swimsuit), Nozomi).',784613],
 'Aoba':[[2,2,1,3],['shoes','bag','charm'],'khá cao (ít nhất 3★ để mở đủ skill; mảnh lấy từ sự kiện)','JP: tank nên nâng skill trụ trước, EX để sau. Không tự hồi máu, luôn mang healer.',683936],
 'Saori (Dress)':[[3,3,1,2],['hat','hairpin','watch'],'không gấp (ít nội dung dùng tới)','JP: hạ đủ 8 địch thì BS hồi cost; mạnh ở Tiphareth (FRR) và Chesed (Grand Assault).',681179],
 'Saori (Swimsuit)':[[3,2,1,3],['gloves','hairpin','watch'],'khi cần (lúc đánh Chokmah)','JP: EX 7 cost gây damage vùng rộng + Chill (damage theo thời gian) 40s; tự buff ATK nhiều tầng. Gần như bắt buộc ở Chokmah giáp Đặc biệt (FRR, SS).',643581],
 'Reijo':[[3,1,1,2],['gloves','hairpin','watch'],'thấp (vai trò chỉ là buff DoT)','JP: EX 3 cost đặt trạng thái tăng damage Chill/Poison lên 1 địch (phải dùng TRƯỚC khi gắn Chill/Poison); SS tăng hồi cost 5s. Support tối ưu cho Chokmah (FRR, SS cả 2 loại giáp).',643518],
 'Mimori (Swimsuit)':[[3,2,1,3],['shoes','badge','necklace'],'thấp (chỉ cần ở độ khó cao)','JP: Special duy nhất đặt vật che (EX 3 cost) + tăng tốc đánh cả đội trong vùng; SS +tốc đánh toàn đội. Hợp attacker đánh thường như Shiroko*Terror; SS ở Shiro&Kuro.',643686],
 'Otogi':[[3,2,1,3],['gloves','hairpin','watch'],'cao (nhân vật event 1★, farm mảnh lên UE 2)','JP: EX 4 cost vào tư thế bắn tỉa (+ATK, +tốc đánh, +tầm), đánh dấu địch ưu tiên; SS biến buff EX thành sát thương đánh thường (hợp Niko/Kisaki). Mạnh ở Drum Crab (Total Assault), Set giáp đỏ (FRR, S).',748224],
 'Yukari (Swimsuit)':[[3,2,1,3],['hat','hairpin','watch'],'khi cần (lúc làm main DPS)','JP: EX (6 cost) AoE tròn hệ đạn vàng, khá hiếm; NS cộng hiệu quả đạn vàng; SS +ATK, cứ 2 lần EX lại +hồi cost. Hợp Seia; mạnh ở Grand Assault (S), Chesed (SS), Joint Firing Drill.',699888],
 'Chiaki (Swimsuit)':[[3,2,1,3],['hat','hairpin','watch'],'khi cần (nhân vật event 1★, farm mảnh lên 3★+)','JP: Special hệ đạn vàng; EX bắn 2 rocket xuyên khiên; NS giảm kháng Crit DMG của địch; SS cộng hiệu quả đạn vàng cho cả đội. Mạnh ở PvP (gặp Yuuka có khiên) và dự kiến Geburah giáp vàng.',801830],
 'Tomoe':[[3,2,1,3],['gloves','badge','watch'],'thấp (đổi mảnh bằng xu Truy nã, đừng dùng Eleph chung)','JP: EX chỉ 3 cost buff vùng +Crit DMG, +Crit Rate, +tốc chạy (nhưng giảm tầm đánh thường); SS đánh thêm damage lên địch đang có khiên. Hợp Hanako (Swimsuit), Saori (Dress), Hoshino (Armed).',643623],
 'Chinatsu (Hot Spring)':[[3,2,1,3],['shoes','badge','charm'],'thấp (mảnh farm ở Hard 27-3)','JP: EX chỉ 2 cost +60% tốc đánh cho 1 đồng đội (30s), NS thêm +35%; SS tạo khiên cho bản thân khi dùng EX. Hợp attacker đánh thường (Shiroko*Terror, Momoi (Maid), Maki). Trang riêng chấm tổng C nhưng Total Assault/Grand Assault/FRR đều A; S ở Shiro&Kuro và Set.',643614],
 'Serina (Christmas)':[[3,3,2,1],['shoes','hairpin','charm'],'không gấp (support, chỉ cần khi thiếu máu)','JP: Striker hiếm buff Crit DMG; EX 4 cost buff vùng +Crit DMG 50s kèm hiệu quả đạn vàng cộng dồn; NS ném quà buff Crit DMG. Không tăng Crit Rate nên hợp attacker chí mạng chắc chắn (Mika, Saori). Thay thế Aru/Ako (Dress); S ở Set (FRR).',643608],
 'Ichika (Swimsuit)':[[3,3,1,2],['gloves','bag','watch'],'không gấp (nhân vật event 1★, đừng dùng Eleph chung)','JP: Special hệ đạn tím; EX chỉ 2 cost giảm kháng Crit DMG của 1 địch + gắn Focus Fire (hiếm có); NS giảm thêm kháng Crit/kháng Crit DMG, cộng dồn với EX. Mạnh ở Goz (né phân thân), Yesod (SS), Set (FRR, S).',706921],
 // upcoming Global banner students (owner 06/12/2026: "chưa tổng hợp kĩ năng, gear cho những banner sắp ra"): Game8 JP individual
 // pages (updated 25/11/2026), same format as G2. UE advice = Game8 星上げ優先度
 'Kotone':[[3,2,1,3],['shoes','bag','necklace'],'khi cần (tank thiếu trâu)','JP: nâng BS và SS trước; SS ở Goz, Chesed, Hieronymus, Yesod (Total Assault).',811310],
 'Ritsu':[[3,2,1,3],['shoes','hairpin','necklace'],'không gấp (support slot Special)','JP: SS ở Set (Final Restriction Release); hợp Shiroko*Terror, Momoi (Maid).',722294],
 'Kasumi (Swimsuit)':[[3,2,1,3],['gloves','bag','watch'],'khi cần','JP: SS ở Chesed (Total Assault và Grand Assault), S ở Tiphareth giáp vàng (FRR).',813985],
 'Moe (Swimsuit)':[[3,1,2,3],['shoes','hairpin','watch'],'thấp','JP: ít nội dung dùng tới.',643700],
 'Kokoro':[[3,3,1,2],['shoes','hairpin','watch'],'cao: lên 2★ (kéo dài buff)','Điểm JP 9.5/10 (SS): SS ở Binah, Goz, Chesed, Hieronymus (Total Assault).',811309],
 'Urara':[[3,2,1,3],['shoes','hairpin','necklace'],'cao: lên 2★ (kéo dài buff)','JP: SS gần như mọi raid (trừ Geburah). Cost Over chỉ chạy khi đội đủ người, chưa ai rút lui.',844627],
 'Manami':[[3,2,1,3],['shoes','bag','necklace'],'khi cần, ưu tiên nếu đánh Yesod','JP: SS ở Yesod (tank kiêm DPS phụ phase 1); S ở Goz, Chesed, Hieronymus.',844626],
 'Hifumi (Racing)':[[3,2,1,3],['hat','hairpin','watch'],'cao: 3★ trở lên cho nội dung khó','JP: DPS đạn đỏ; S ở Total Assault và Grand Assault.',836336],
 'Azusa (Racing)':[[3,2,1,3],['shoes','bag','necklace'],'cao: lên 2★ (kéo dài buff)','Điểm JP 9.5/10 (SS): SS ở Hieronymus, Kaitenger (Grand Assault), Set giáp đỏ (FRR); có trong đội mẫu Nightmare Train.',836337],
 'Fuyu':[[3,3,1,2],['gloves','badge','necklace'],'khi cần; 2★ kéo dài debuff','JP: mạnh với boss DEF cao (Binah, Hieronymus); S ở Total Assault, Grand Assault, FRR.',722293],
 'Tsumugi':[[3,2,1,3],['shoes','bag','necklace'],'khi cần (tank thiếu trâu)','JP: tank giáp xanh gây Hỗn loạn diện rộng; SS ở Chesed (Total Assault và Grand Assault), S ở Hod.',822237],
 'Anna':[[3,2,1,3],['hat','hairpin','watch'],'khi cần; 4★ cho nội dung khó','JP: khởi động chậm (cả đội phải hạ 32 địch mới đủ 4 Huân chương); SS ở Chesed (Total Assault), Tiphareth giáp vàng (FRR). Hợp Seia, Cherino.',817192],
 'Erina':[[3,2,1,3],['shoes','badge','necklace'],'không gấp (support slot Special)','JP: SS ở Tiphareth (FRR); như Kaede nhưng có thêm buff ATK.',817193],
 'Fubuki (Swimsuit)':[[3,1,2,3],['hat','bag','watch'],'không gấp; đánh Geburah thì lên 2★','JP: SS ở Geburah (Total Assault).',643664],
 'Marina (Qipao)':[[3,1,3,2],['gloves','hairpin','watch'],'không gấp; nếu nâng thì 2★','JP: DPS Poison (không chí mạng); SS ở Chokmah giáp vàng (FRR). Không hợp Ako, Himari.',643676],
 'Kanna':[[3,2,1,3],['gloves','badge','watch'],'thấp','JP: S ở Hod, Hovercraft (Total Assault); hợp Mika, Iori.',643566],
 'Hasumi (Swimsuit)':[[3,2,1,3],['hat','hairpin','watch'],'khá cao, nhất là khi dùng PvP','JP: SS ở PvP; SS ở Perorodzilla, Chesed, Kurokage, Gregorius (Grand Assault).',706925],
 'Eri':[[3,2,1,3],['hat','hairpin','watch'],'không gấp (làm DPS chính thì cần, nhưng ưu tiên Mika (Swimsuit) trước)','JP: Total Assault C, Grand Assault A.',710949],
 'Niya':[[3,1,2,3],['hat','hairpin','watch'],'không gấp','JP: DPS đạn tím slot Special kiêm giảm DEF và tăng hồi cost; SS ở Kurokage (Total Assault), Tiphareth (FRR), Joint Firing Drill phòng thủ.',688344],
 'Nagusa':[[3,3,1,2],['hat','hairpin','watch'],'không gấp; nâng khi dùng làm DPS chính','JP: EX mạnh hơn khi địch còn nhiều máu (tới x3); SS ở Tiphareth giáp tím (FRR), S ở Yesod.',688341],
 // upcoming Global banner students (owner 06/12/2026: "chưa tổng hợp kĩ năng, gear cho những banner sắp ra"): Game8 JP individual
 // pages (updated 25/11/2026), same format as G2. UE advice = Game8 星上げ優先度
 'Kotone':[[3,2,1,3],['shoes','bag','necklace'],'khi cần (tank thiếu trâu)','JP: nâng BS và SS trước; SS ở Goz, Chesed, Hieronymus, Yesod (Total Assault).',811310],
 'Ritsu':[[3,2,1,3],['shoes','hairpin','necklace'],'không gấp (support slot Special)','JP: SS ở Set (Final Restriction Release); hợp Shiroko*Terror, Momoi (Maid).',722294],
 'Kasumi (Swimsuit)':[[3,2,1,3],['gloves','bag','watch'],'khi cần','JP: SS ở Chesed (Total Assault và Grand Assault), S ở Tiphareth giáp vàng (FRR).',813985],
 'Moe (Swimsuit)':[[3,1,2,3],['shoes','hairpin','watch'],'thấp','JP: ít nội dung dùng tới.',643700],
 'Kokoro':[[3,3,1,2],['shoes','hairpin','watch'],'cao: lên 2★ (kéo dài buff)','Điểm JP 9.5/10 (SS): SS ở Binah, Goz, Chesed, Hieronymus (Total Assault).',811309],
 'Urara':[[3,2,1,3],['shoes','hairpin','necklace'],'cao: lên 2★ (kéo dài buff)','JP: SS gần như mọi raid (trừ Geburah). Cost Over chỉ chạy khi đội đủ người, chưa ai rút lui.',844627],
 'Manami':[[3,2,1,3],['shoes','bag','necklace'],'khi cần, ưu tiên nếu đánh Yesod','JP: SS ở Yesod (tank kiêm DPS phụ phase 1); S ở Goz, Chesed, Hieronymus.',844626],
 'Hifumi (Racing)':[[3,2,1,3],['hat','hairpin','watch'],'cao: 3★ trở lên cho nội dung khó','JP: DPS đạn đỏ; S ở Total Assault và Grand Assault.',836336],
 'Azusa (Racing)':[[3,2,1,3],['shoes','bag','necklace'],'cao: lên 2★ (kéo dài buff)','Điểm JP 9.5/10 (SS): SS ở Hieronymus, Kaitenger (Grand Assault), Set giáp đỏ (FRR); có trong đội mẫu Nightmare Train.',836337],
 'Fuyu':[[3,3,1,2],['gloves','badge','necklace'],'khi cần; 2★ kéo dài debuff','JP: mạnh với boss DEF cao (Binah, Hieronymus); S ở Total Assault, Grand Assault, FRR.',722293],
 'Tsumugi':[[3,2,1,3],['shoes','bag','necklace'],'khi cần (tank thiếu trâu)','JP: tank giáp xanh gây Hỗn loạn diện rộng; SS ở Chesed (Total Assault và Grand Assault), S ở Hod.',822237],
 'Anna':[[3,2,1,3],['hat','hairpin','watch'],'khi cần; 4★ cho nội dung khó','JP: khởi động chậm (cả đội phải hạ 32 địch mới đủ 4 Huân chương); SS ở Chesed (Total Assault), Tiphareth giáp vàng (FRR). Hợp Seia, Cherino.',817192],
 'Erina':[[3,2,1,3],['shoes','badge','necklace'],'không gấp (support slot Special)','JP: SS ở Tiphareth (FRR); như Kaede nhưng có thêm buff ATK.',817193],
 'Fubuki (Swimsuit)':[[3,1,2,3],['hat','bag','watch'],'không gấp; đánh Geburah thì lên 2★','JP: SS ở Geburah (Total Assault).',643664],
 'Marina (Qipao)':[[3,1,3,2],['gloves','hairpin','watch'],'không gấp; nếu nâng thì 2★','JP: DPS Poison (không chí mạng); SS ở Chokmah giáp vàng (FRR). Không hợp Ako, Himari.',643676],
 'Kanna':[[3,2,1,3],['gloves','badge','watch'],'thấp','JP: S ở Hod, Hovercraft (Total Assault); hợp Mika, Iori.',643566],
 'Hasumi (Swimsuit)':[[3,2,1,3],['hat','hairpin','watch'],'khá cao, nhất là khi dùng PvP','JP: SS ở PvP; SS ở Perorodzilla, Chesed, Kurokage, Gregorius (Grand Assault).',706925],
 'Eri':[[3,2,1,3],['hat','hairpin','watch'],'không gấp (làm DPS chính thì cần, nhưng ưu tiên Mika (Swimsuit) trước)','JP: Total Assault C, Grand Assault A.',710949],
 'Niya':[[3,1,2,3],['hat','hairpin','watch'],'không gấp','JP: DPS đạn tím slot Special kiêm giảm DEF và tăng hồi cost; SS ở Kurokage (Total Assault), Tiphareth (FRR), Joint Firing Drill phòng thủ.',688344],
 'Nagusa':[[3,3,1,2],['hat','hairpin','watch'],'không gấp; nâng khi dùng làm DPS chính','JP: EX mạnh hơn khi địch còn nhiều máu (tới x3); SS ở Tiphareth giáp tím (FRR), S ở Yesod.',688341],
 // JFD Shooting 16 audit (23/12/2026): the three sample teams and their named substitutes must all have build guidance.
 // Asuna/Izuna skill order cross-checked Kamigame + AppMedia (Game8 old pages list gear only); Haruna/Chise/Shun (Swimsuit) from Game8 pages.
 'Asuna':[[3,2,2,3],['gloves','hairpin','watch'],'không gấp; dùng làm DPS chính thì hướng UE 2★ (mảnh farm Hard 4-1, 7-1, 16-1)','EX và SS cùng tăng tốc đánh là lõi sát thương đòn thường; nâng hai skill này trước, BS/ES sau. Trang bị ưu tiên Watch rồi Gloves để bù Crit Rate.',643529],
 'Izuna':[[3,3,2,2],['gloves','hairpin','watch'],'khi cần; dùng thường xuyên thì UE 2★ (mảnh farm Hard 19-3)','EX tăng tốc đánh, BS là nguồn sát thương chính sau mỗi 6 đòn thường; nâng EX/BS trước, ES/SS sau.',643542],
 'Haruna':[[3,2,1,2],['hat','hairpin','watch'],'không gấp (mảnh farm Hard)','JP: nâng EX trước tiên vì EX Lv5 giảm cost từ 4 xuống 3; sau đó SS.',643643],
 'Chise':[[3,2,2,1],['gloves','hairpin','watch'],'không gấp','EX là nguồn sát thương chính nên nâng trước; dùng thường xuyên thì lấy trang bị yêu thích T2 để mạnh BS.',643611],
 'Shun (Swimsuit)':[[3,2,1,3],['hat','hairpin','watch'],'khi cần (DPS chính mới cần nâng sao)','JP: EX và SS ưu tiên cho sát thương; dạng Shuerin dùng lấy cost đầu trận thì BS cũng quan trọng.',793467],
 // im1 (23/12/2026) + im2 (24/12/2026): Ikumi/Mami JP launch; kit numbers confirmed on SchaleDB,
 // skill priority from kit role, provisional until raid usage exists.
 'Ikumi':[[2,3,2,3],['shoes','bag','charm'],'không bắt buộc; UE2 mở ES+ kéo dài debuff +1.900, UE3 chỉ khi dùng raid trong nhà (địa hình S lên SS)','Nâng Normal và Sub trước vì tập trung hỏa lực + giảm DEF miễn phí là giá trị chính; EX sau, Passive cuối. UE2 đáng cân nhắc khi đội dựa vào debuff của em vì ES+ kéo dài debuff thêm 1.900. Đánh giá sơ bộ, chưa có mức sử dụng raid.',861344],
 'Mami':[[3,3,2,2],['hat','hairpin','watch'],'UE2 là mốc dừng hợp lý (ES+ cộng 3.800 Crit DMG); UE3 chỉ khi raid ngoài trời thật sự cần','Nâng EX và Normal trước vì sát thương đơn mục tiêu + buff ATK cho đồng minh Special là lõi; Passive/Sub sau. UE2 là mốc dừng vì ES+ cộng thẳng 3.800 Crit DMG. Đánh giá sơ bộ, chưa có mức sử dụng raid.',861343],
 //G2B-END
});
const EQ={hat:['Hat','ATK + Crit DMG (tăng damage nhiều nhất)'],gloves:['Gloves','ATK + Crit Rate + Accuracy'],shoes:['Shoes','ATK + HP'],
 bag:['Bag','HP + DEF'],badge:['Badge','HP + lượng hồi máu nhận được + né tránh'],hairpin:['Hairpin','HP + kháng CC + chút Crit Rate'],
 charm:['Charm','kháng chí mạng + chút Crit Rate'],watch:['Watch','Crit Rate + Crit DMG + HP%'],necklace:['Necklace','sức hồi máu + tăng CC + chút ATK']};
const SKN=['EX','BS (Normal)','ES (Passive)','SS (Sub)'];
// Game8 priority (1–3) -> target level. Skill breakpoints: BS/ES/SS Lv8+ and EX Lv5 need tier-4 books, Lv10 needs a Secret Note
const SKMAX=[5,10,10,10],SKLV=[[0,3,4,5],[0,4,7,10]],EQLV=['','T8','T9','T10'];
const PRI=['','Để sau','Nâng vừa','Ưu tiên'];
const skLv=(i,v)=>SKLV[i?1:0][v];
// rows sorted by priority (stable, so EX stays first on ties) with a step number
// from UE 2★ the passive becomes ES+
const skName=(i,u)=>i===2&&u>=2?'ES+ (Passive+)':SKN[i];
// short skill summaries [EX, BS, ES, SS] from Blue Archive Wiki, numbers at max level (EX Lv5, others Lv10)
const SKD={
 // upcoming Global banner students (06/12/2026), from the same Game8 pages as their G2 rows, max level. Kokoro / Kotone: Game8 shows no EX cost
 'Kotone':['Tự hồi 195% sức hồi, nạp đạn ngay; tới lần nạp đạn sau, đòn thường thành 120% ATK.','Mỗi 35 giây: 3 đồng đội (trừ mình) +16% damage EX trong 28 giây.','+27% HP.','Đánh trúng: 30% cơ hội giảm 12% DEF địch 19 giây (hồi 6 giây). Trong trạng thái EX, mỗi đòn thường hồi 35% sức hồi.'],
 'Ritsu':['3 cost. 1 đồng đội +100% tốc đánh 24 giây.','Đồng đội chí mạng đủ 200 lần: giảm 25% DEF 1 địch 21 giây và gây 361%.','+27% ATK.','Cả đội +17% Crit DMG.'],
 'Kasumi (Swimsuit)':['3 cost. 629% 1 địch; địch giáp vàng bị nhận thêm 41% damage khắc hệ 28 giây (gắn trước khi trúng), rồi 164% vùng tròn.','Mỗi 35 giây: 240% 1 địch; giáp vàng thì nhận thêm 19% damage khắc hệ 27 giây.','+27% ATK.','Cả đội +30% hiệu quả đạn vàng.'],
 'Moe (Swimsuit)':['6 cost. 1892% lên địch được chọn trong vùng tròn, 378% lên các địch khác.','Mỗi 35 giây: 593% 1 địch.','+27% ATK.','Đánh địch cỡ lớn và khổng lồ: thêm 18% ATK damage.'],
 'Kokoro':['1 đồng đội (trừ mình) +69% damage EX 15 giây; Kokoro lặn xuống, EX đổi thành "Agarimasu!" (buff chỉ số gốc 1 đồng đội 15 giây và kết thúc lặn; 2 buff thay thế nhau).','Mỗi 10 đòn thường: 263% 1 địch và giảm 25% ATK của nó 25 giây.','+27% ATK.','+26% HP. EX lên Attacker chưa có "Vé an toàn" thì tặng vé, buff EX đó kéo dài gấp 3 (chỉ 1 người giữ vé). Khi lặn, mọi damage của Kokoro tính là damage EX, +32% damage EX.'],
 'Urara':['2 cost. 1 đồng đội được Cost Over 25 giây (dùng EX khi chưa đủ cost) và +76% ATK 25 giây.','Mỗi 40 giây: khiên 160% sức hồi cho đồng đội ít máu nhất, 18 giây.','+27% sức hồi.','Cả đội +17% ATK.'],
 'Manami':['4 cost. Xả hết đạn 237% 1 địch; 10 giây sau đó tích damage cả đội gây lên nó rồi nổ ra thành damage đạn tím (tối đa 460% ATK của Manami, không chí mạng). Bản thân +13% DEF 18 giây.','Hết đạn: nạp đạn ngay và hồi 158% sức hồi.','+16% ATK, +16% DEF.','+26% HP; còn từ 50% máu trở lên thì +27% ATK.'],
 'Ikumi':['4 cost. Bản thân trong 42 giây: xuyên giáp +1.001, hiệu quả cơ bản +52,8%, tốc độ đánh +64,3%.','Khi dùng EX: gắn tập trung hỏa lực lên 1 địch trong 35 giây; địch giáp tím chịu thêm 11,7% sát thương đạn tím trong 35 giây.','DEF +26,6%.','Khi tấn công: 50% cơ hội giảm 8,8% DEF của 1 địch trong 19 giây (hồi 10 giây); địch Extra Large thì giảm 26,3% thay thế.'],
 'Mami':['6 cost. Gây 3.547% sát thương đạn tím lên 1 địch.','Chu kỳ 35 giây: đồng minh Special tăng 29% ATK trong 30 giây.','ATK +26,6%.','Cả đội tăng 17,3% Crit DMG thường trực.'],
 'Hifumi (Racing)':['5 cost. 1221% 1 địch; tiêu hết "Nhiệt mạch đua", mỗi tầng +0,5 lần damage.','Mỗi 32 giây: 425% 1 địch; địch giáp đỏ nhận thêm 16% damage khắc hệ 30 giây.','+27% Crit DMG.','Khi Attacker Striker khác dùng EX: người đó +11% Crit DMG 7 giây, Hifumi +1 Nhiệt mạch đua (tối đa 4).'],
 'Azusa (Racing)':['4 cost. Ra sân cổ vũ 45 giây: bản thân +986 hồi cost 25 giây, hồi 43% sức hồi cho đồng đội trong vùng tròn.','Mỗi 30 giây: Attacker Striker +19% chỉ số chí mạng 25 giây. Lúc ra sân và mỗi 12 giây: đồng đội quanh Azusa +92% hiệu quả đạn đỏ 11 giây.','+27% sức hồi; lúc ra sân, đồng đội quanh Azusa +22% ATK 44 giây.','Cả đội +30% hiệu quả đạn đỏ.'],
 'Fuyu':['2 cost. Giảm 47% DEF 1 địch 22 giây và gây 301%.','Mỗi 40 giây: đồng đội trong vùng tròn +20% tốc đánh 34 giây.','+27% ATK.','Đánh địch đang dính debuff: thêm 12% ATK damage.'],
 'Tsumugi':['3 cost. Vùng tròn 640% và Hỗn loạn 5 giây; địch cỡ vừa và nhỏ dính thêm 603% (không chí mạng).','Mỗi 40 giây: tự hồi 158% sức hồi.','+27% HP.','+329 Accuracy; dùng EX thì giảm 34% damage nhận 19 giây.'],
 'Anna':['6 cost. 2235% 1 địch; có đủ 4 "Huân chương" thì chắc chắn chí mạng.','Cả đội hạ mỗi 8 địch: +1 Huân chương (tối đa 4), mỗi cái +19% damage gây ra.','+27% chỉ số chí mạng.','Mỗi 50 giây: +24% hiệu quả đạn vàng (cộng dồn 3 lần, tối đa 71%).'],
 'Erina':['3 cost. Đồng đội trong vùng tròn nhận khiên 224% sức hồi 25 giây kèm "Pudding đặc chế" +27% ATK (hết 10 giây sau khi khiên mất).','Mỗi 40 giây: 6 đồng đội (trừ Special) +13% ATK 33 giây.','+27% sức hồi.','Cả đội +17% ATK.'],
 'Fubuki (Swimsuit)':['4 cost. 3 vòng tròn: vòng nhỏ 1102%, vòng giữa 231%, vòng lớn 189% (bỏ qua khiên).','Mỗi 45 giây: 906% 1 địch và 92% vùng quanh nó.','+27% ATK.','Cả đội +30% hiệu quả đạn đỏ.'],
 'Marina (Qipao)':['6 cost. 414% 1 địch và gắn Poison 561% ATK trong 32 giây.','Mỗi 35 giây: 452% 1 địch; địch đang Poison thì bản thân +29% tốc đánh 25 giây.','+200 tầm đánh thường, +21% ATK.','Đòn thường lên địch đang Poison: thêm 10% ATK damage.'],
 'Kanna':['3 cost. 85% 1 địch; 15 giây sau đó tích 50% damage đồng đội gây lên nó rồi nổ ra thành damage đạn vàng (tối đa 2691% ATK của Kanna, không chí mạng).','Mỗi 30 giây: 375% 1 địch và giảm 14% DEF 20 giây.','+27% ATK.','Đồng đội hệ đạn vàng +24% ATK.'],
 'Hasumi (Swimsuit)':['5 cost. AoE hình quạt 866%.','Mỗi 35 giây: bản thân +24% Crit DMG, thêm 9% tỉ lệ chí mạng cho mỗi "Dưa hấu bổ" (30 giây).','+27% ATK.','Cứ 4 lần EX trúng: +1 Dưa hấu bổ 43 giây (tối đa 4), mỗi cái +6% Crit DMG.'],
 'Eri':['5 cost. 1368% 1 địch; có 2 "Mana tích tụ" thì đòn được cường hóa, rồi reset.','Mỗi 35 giây: giảm 28% kháng Crit DMG 1 địch 28 giây và gây 327%.','+27% ATK.','+49% hiệu quả đạn tím; hạ địch bằng EX chưa cường hóa: +1 Mana tích tụ (tối đa 2).'],
 'Niya':['4 cost. Giảm 33% DEF địch trong vùng tròn 26 giây; damage theo số địch trong vùng: tới 3 địch 349%, 4–6 địch 495%, từ 7 địch 699%.','Mỗi 30 giây: vùng tròn 280% và giảm 23% kháng Crit DMG 20 giây.','+27% ATK.','Cả đội +20% hồi cost.'],
 'Nagusa':['4 cost. 540% 1 địch, nhân 1–3 lần theo máu hiện tại của địch (càng nhiều máu càng đau).','Mỗi 12 đòn thường: +58% hiệu quả đạn tím 21 giây.','+27% Crit DMG.','Khi đang dùng EX: +57% tỉ lệ chí mạng.'],
 // upcoming Global banner students (06/12/2026), from the same Game8 pages as their G2 rows, max level. Kokoro / Kotone: Game8 shows no EX cost
 'Kotone':['Tự hồi 195% sức hồi, nạp đạn ngay; tới lần nạp đạn sau, đòn thường thành 120% ATK.','Mỗi 35 giây: 3 đồng đội (trừ mình) +16% damage EX trong 28 giây.','+27% HP.','Đánh trúng: 30% cơ hội giảm 12% DEF địch 19 giây (hồi 6 giây). Trong trạng thái EX, mỗi đòn thường hồi 35% sức hồi.'],
 'Ritsu':['3 cost. 1 đồng đội +100% tốc đánh 24 giây.','Đồng đội chí mạng đủ 200 lần: giảm 25% DEF 1 địch 21 giây và gây 361%.','+27% ATK.','Cả đội +17% Crit DMG.'],
 'Kasumi (Swimsuit)':['3 cost. 629% 1 địch; địch giáp vàng bị nhận thêm 41% damage khắc hệ 28 giây (gắn trước khi trúng), rồi 164% vùng tròn.','Mỗi 35 giây: 240% 1 địch; giáp vàng thì nhận thêm 19% damage khắc hệ 27 giây.','+27% ATK.','Cả đội +30% hiệu quả đạn vàng.'],
 'Moe (Swimsuit)':['6 cost. 1892% lên địch được chọn trong vùng tròn, 378% lên các địch khác.','Mỗi 35 giây: 593% 1 địch.','+27% ATK.','Đánh địch cỡ lớn và khổng lồ: thêm 18% ATK damage.'],
 'Kokoro':['1 đồng đội (trừ mình) +69% damage EX 15 giây; Kokoro lặn xuống, EX đổi thành "Agarimasu!" (buff chỉ số gốc 1 đồng đội 15 giây và kết thúc lặn; 2 buff thay thế nhau).','Mỗi 10 đòn thường: 263% 1 địch và giảm 25% ATK của nó 25 giây.','+27% ATK.','+26% HP. EX lên Attacker chưa có "Vé an toàn" thì tặng vé, buff EX đó kéo dài gấp 3 (chỉ 1 người giữ vé). Khi lặn, mọi damage của Kokoro tính là damage EX, +32% damage EX.'],
 'Urara':['2 cost. 1 đồng đội được Cost Over 25 giây (dùng EX khi chưa đủ cost) và +76% ATK 25 giây.','Mỗi 40 giây: khiên 160% sức hồi cho đồng đội ít máu nhất, 18 giây.','+27% sức hồi.','Cả đội +17% ATK.'],
 'Manami':['4 cost. Xả hết đạn 237% 1 địch; 10 giây sau đó tích damage cả đội gây lên nó rồi nổ ra thành damage đạn tím (tối đa 460% ATK của Manami, không chí mạng). Bản thân +13% DEF 18 giây.','Hết đạn: nạp đạn ngay và hồi 158% sức hồi.','+16% ATK, +16% DEF.','+26% HP; còn từ 50% máu trở lên thì +27% ATK.'],
 'Hifumi (Racing)':['5 cost. 1221% 1 địch; tiêu hết "Nhiệt mạch đua", mỗi tầng +0,5 lần damage.','Mỗi 32 giây: 425% 1 địch; địch giáp đỏ nhận thêm 16% damage khắc hệ 30 giây.','+27% Crit DMG.','Khi Attacker Striker khác dùng EX: người đó +11% Crit DMG 7 giây, Hifumi +1 Nhiệt mạch đua (tối đa 4).'],
 'Azusa (Racing)':['4 cost. Ra sân cổ vũ 45 giây: bản thân +986 hồi cost 25 giây, hồi 43% sức hồi cho đồng đội trong vùng tròn.','Mỗi 30 giây: Attacker Striker +19% chỉ số chí mạng 25 giây. Lúc ra sân và mỗi 12 giây: đồng đội quanh Azusa +92% hiệu quả đạn đỏ 11 giây.','+27% sức hồi; lúc ra sân, đồng đội quanh Azusa +22% ATK 44 giây.','Cả đội +30% hiệu quả đạn đỏ.'],
 'Fuyu':['2 cost. Giảm 47% DEF 1 địch 22 giây và gây 301%.','Mỗi 40 giây: đồng đội trong vùng tròn +20% tốc đánh 34 giây.','+27% ATK.','Đánh địch đang dính debuff: thêm 12% ATK damage.'],
 'Tsumugi':['3 cost. Vùng tròn 640% và Hỗn loạn 5 giây; địch cỡ vừa và nhỏ dính thêm 603% (không chí mạng).','Mỗi 40 giây: tự hồi 158% sức hồi.','+27% HP.','+329 Accuracy; dùng EX thì giảm 34% damage nhận 19 giây.'],
 'Anna':['6 cost. 2235% 1 địch; có đủ 4 "Huân chương" thì chắc chắn chí mạng.','Cả đội hạ mỗi 8 địch: +1 Huân chương (tối đa 4), mỗi cái +19% damage gây ra.','+27% chỉ số chí mạng.','Mỗi 50 giây: +24% hiệu quả đạn vàng (cộng dồn 3 lần, tối đa 71%).'],
 'Erina':['3 cost. Đồng đội trong vùng tròn nhận khiên 224% sức hồi 25 giây kèm "Pudding đặc chế" +27% ATK (hết 10 giây sau khi khiên mất).','Mỗi 40 giây: 6 đồng đội (trừ Special) +13% ATK 33 giây.','+27% sức hồi.','Cả đội +17% ATK.'],
 'Fubuki (Swimsuit)':['4 cost. 3 vòng tròn: vòng nhỏ 1102%, vòng giữa 231%, vòng lớn 189% (bỏ qua khiên).','Mỗi 45 giây: 906% 1 địch và 92% vùng quanh nó.','+27% ATK.','Cả đội +30% hiệu quả đạn đỏ.'],
 'Marina (Qipao)':['6 cost. 414% 1 địch và gắn Poison 561% ATK trong 32 giây.','Mỗi 35 giây: 452% 1 địch; địch đang Poison thì bản thân +29% tốc đánh 25 giây.','+200 tầm đánh thường, +21% ATK.','Đòn thường lên địch đang Poison: thêm 10% ATK damage.'],
 'Kanna':['3 cost. 85% 1 địch; 15 giây sau đó tích 50% damage đồng đội gây lên nó rồi nổ ra thành damage đạn vàng (tối đa 2691% ATK của Kanna, không chí mạng).','Mỗi 30 giây: 375% 1 địch và giảm 14% DEF 20 giây.','+27% ATK.','Đồng đội hệ đạn vàng +24% ATK.'],
 'Hasumi (Swimsuit)':['5 cost. AoE hình quạt 866%.','Mỗi 35 giây: bản thân +24% Crit DMG, thêm 9% tỉ lệ chí mạng cho mỗi "Dưa hấu bổ" (30 giây).','+27% ATK.','Cứ 4 lần EX trúng: +1 Dưa hấu bổ 43 giây (tối đa 4), mỗi cái +6% Crit DMG.'],
 'Eri':['5 cost. 1368% 1 địch; có 2 "Mana tích tụ" thì đòn được cường hóa, rồi reset.','Mỗi 35 giây: giảm 28% kháng Crit DMG 1 địch 28 giây và gây 327%.','+27% ATK.','+49% hiệu quả đạn tím; hạ địch bằng EX chưa cường hóa: +1 Mana tích tụ (tối đa 2).'],
 'Niya':['4 cost. Giảm 33% DEF địch trong vùng tròn 26 giây; damage theo số địch trong vùng: tới 3 địch 349%, 4–6 địch 495%, từ 7 địch 699%.','Mỗi 30 giây: vùng tròn 280% và giảm 23% kháng Crit DMG 20 giây.','+27% ATK.','Cả đội +20% hồi cost.'],
 'Nagusa':['4 cost. 540% 1 địch, nhân 1–3 lần theo máu hiện tại của địch (càng nhiều máu càng đau).','Mỗi 12 đòn thường: +58% hiệu quả đạn tím 21 giây.','+27% Crit DMG.','Khi đang dùng EX: +57% tỉ lệ chí mạng.'],
 'Hina (Dress)':['6 cost. Vào tư thế bắn tập trung 10 giây (đứng yên), bắn 3 phát xuyên thẳng hàng; phát cuối mạnh nhất (1288%), luôn ra đủ damage.','Đầu trận: +65% hiệu quả đạn đỏ và +Accuracy (1 lần mỗi trận).','+16% ATK, +16% tỉ lệ chí mạng.','Khi đang bắn tập trung: +64% hiệu quả đạn đỏ, miễn khiêu khích.'],
 'Hanako (Swimsuit)':['2 cost. Phun nước hình quạt 642%. Còn nước trong thanh thì thẻ EX ở lại trên tay, dùng liền được nhiều lần.','Mỗi 30 giây: AoE tròn 225% và giảm 21% DEF trong 20 giây.','+16% ATK, +16% Crit DMG.','Đồng đội dùng EX thì nạp 40% thanh nước (tối đa 2 lần đầy); mỗi lần đầy +38% ATK 20 giây.'],
 'Neru (School)':['1 cost. Đấu tay đôi với 1 địch 70 giây và rút ngay 1 thẻ; EX đổi thành đòn 4 cost 1469% đơn mục tiêu, mỗi lần dùng +1 Khí thế (tối đa 5).','Mỗi 35 giây: +59% hiệu quả đạn vàng trong 25 giây.','+100 tầm bắn, +21% ATK.','+24% damage gây ra; mỗi Khí thế làm đòn EX mạnh thêm.'],
 'Hoshino (Armed)':['4 cost (kiểu Tank). Chạy tới chỗ chọn, dựng khiên làm vật cản (69% HP của Hoshino), +156% ATK 40 giây.','Mỗi 40 giây: tấm giáp giảm 24% damage nhận (mất sau 25 đòn).','+16% ATK, +16% HP.','Đánh trúng: 20% cơ hội giảm 19% DEF địch 20 giây.'],
 'Hoshino (Swimsuit)':['6 cost (Lv5 còn 5). Đồng đội quanh Hoshino +39% ATK và +99% hiệu quả đạn đỏ trong 50 giây.','Mỗi 40 giây: bắn 1 địch 454% và tự hồi máu.','+16% DEF, +16% ATK.','Khi EX đang hiệu lực: +684 hồi cost cho đội.'],
 'Mika (Swimsuit)':['Thẻ chọn mục tiêu. Chọn bản thân (2 cost): vào tư thế liên thanh 30 giây, rút ngay thẻ EX. Chọn địch: 1571% 1 mục tiêu; trong tư thế liên thanh thẻ quay lại ngay, cost tăng dần 4 → 6 → 10.','Mỗi 40 giây: +60% hiệu quả đạn tím trong 33 giây.','+100 tầm bắn, +21% ATK.','Mọi đòn luôn chí mạng; +49% hiệu quả đạn tím.'],
 'Aris (Armed)':['Thẻ chọn mục tiêu, 4 cost. Chọn bản thân: rút ngay thẻ EX và nạp 1 cấp năng lượng (tối đa 2). Chọn địch: 1330% 1 mục tiêu + 200% thẳng hàng phía sau; damage x2 / x3 theo cấp năng lượng.','Hết đạn thì nạp đạn ngay, kèm 1 phát 457% vào 1 địch.','+27% ATK.','Mọi damage tính là damage EX; +40% damage gây ra, +15% damage EX.'],
 'Kei':['2 cost. Đặt máy khuếch đại vùng tròn 25 giây: đồng đội đứng trong vùng +51% ATK, +84% hiệu quả đạn xanh.','Máy tắt: bắn 1 địch 281% cộng 100% lượng damage máy đã tích (không chí mạng).','+27% Crit DMG.','Máy bật: đồng đội trong vùng +22% tỉ lệ chí mạng; máy tích 10% damage của đồng đội trong vùng.'],
 'Mari (Pop Idol)':['2 cost. Hồi 1 đồng đội 265% sức hồi, tự hồi 121%; hồi dư thành máu ảo (tối đa 50% HP, giảm dần). +1 Fan Service.','Mỗi 30 giây: hồi đồng đội ít máu nhất 136%.','+27% sức hồi máu.','+26% HP. Đủ 3 Fan Service: cả đội (trừ Mari) giảm 1 cost cho lần EX kế tiếp.'],
 'Kisaki':['3 cost. 1 đồng đội +81% damage EX trong 15 giây.','Mỗi 35 giây: khiên 131% sức hồi cho đồng đội ít máu nhất (17 giây).','+27% sức hồi máu.','Cả đội +20% hồi cost.'],
 'Rio':['2 cost. Rút ngay 1 thẻ, rồi chép thẻ EX của 1 đồng đội (dùng 1 lần, rẻ hơn 1 cost) và cho người đó +51% ATK 20 giây.','Mỗi 30 giây: giảm 26% DEF 1 địch 19 giây, kèm 297% damage.','+27% ATK.','Cả đội +17% ATK.'],
 'Nagisa (Swimsuit)':['3 cost. 1 đồng đội được Cost Over 26 giây (dùng EX khi thiếu tới 5 cost, trừ âm) và +79% Crit DMG.','Mỗi 35 giây: giảm 38% kháng Crit DMG của 1 địch 27 giây, kèm 376% damage.','+27% Crit DMG.','Cả đội +17% Crit DMG.'],
 'Himari (Armed)':['3 cost. Gọi xe lăn 30 giây, hồi máu vùng mỗi 3 giây (5 lần).','Khi xe xuất hiện: bắn 329% vào địch nhiều HP nhất; địch giáp vàng nhận thêm 20% damage 28 giây.','Mỗi 7 giây: 1 đồng đội (ưu tiên người được chọn) +76% damage đạn vàng 12 giây.','Cả đội +20% hồi cost. Khi dùng EX: 1 đồng đội +15% Crit DMG 30 giây.'],
 'Shiroko (Swimsuit)':['3 cost. Giảm 34% DEF 1 địch 30 giây và gây 1117% damage.','Đầu trận: cả đội +22% tỉ lệ chí mạng 60 giây và giảm 1 cost cho lần EX đầu (1 lần mỗi trận).','+27% ATK.','Cả đội +20% hồi cost.'],
 'Michiru (Dress)':['2 cost. Hồi 290% sức hồi cho 1 đồng đội.','Đầu trận: đồng đội khác +22% ATK 60 giây, lần EX đầu −1 cost (1 lần mỗi trận).','+27% sức hồi máu.','Cả đội +20% hồi cost.'],
 'Iroha (Swimsuit)':['4 cost. Đánh 1674% chắc chắn chí mạng, gắn "Vali" 15 giây: damage của Partner lên địch được tích x1.5 vào vali, hết giờ hoặc EX lần sau thì vali nổ ra damage cố định.','Mỗi 35 giây: Partner và bản thân +26% ATK 30 giây.','+27% Crit DMG.','+25% ATK. Đầu trận chọn 1 Striker Crit DMG cao nhất làm Partner (ưu tiên Attacker).'],
 'Ibuki (Swimsuit)':['0 cost lần đầu: chọn tối đa 2 Striker làm "Bạn", rút ngay 1 thẻ. Sau đó EX thành 3 cost: 2 Bạn +61% Crit DMG 28 giây (có Hoa vỏ sò thì +73%). Bạn tiêu cost thì Ibuki gom vỏ sò để có Hoa.','Mỗi 30 giây buff 2 Bạn theo vai trò (Tank +DEF, Attacker +15% Crit DMG, Support hồi máu, Healer +hồi) 20 giây; 2 Bạn cùng vai trò thì x2.','+27% sức hồi máu.','Cả đội +20% hồi cost.'],
 'Mika':['6 cost. Đánh 1540% 1 địch; địch càng nhiều máu damage càng to (tới x2).','Mỗi 5 phát bắn: 169% damage; cứ 3 lần thì rơi thiên thạch thêm 339%.','+27% ATK.','Mọi đòn đều chí mạng, +24% damage gây ra, −12% damage nhận vào.'],
 'Shiroko*Terror':['3 cost. Gọi drone 40 giây: đòn thường mạnh hơn, +67% tỉ lệ chí mạng và +134% Crit DMG. Tự mất 20% máu (không chết vì cái này).','Mỗi 40 giây ném lựu đạn 704%. Khi đang có drone: mỗi lần dùng EX bắn thêm 902%.','+27% ATK.','+49% hiệu quả damage đạn xanh. Sắp chết thì trụ lại 15 giây (90 giây/lần).'],
 'Wakamo':['4 cost. Đánh 325% 1 địch, rồi cộng dồn damage cả đội gây lên địch đó trong 10 giây và nổ lại thành damage đạn xanh (tối đa 1322% ATK).','Mỗi 25 giây: 369% damage 1 địch (có đồ ái lực T2 thì 645%).','+27% ATK.','Đánh Boss: thêm 30% ATK thành damage phụ.'],
 'Kokona':['2 cost. Hồi 290% cho 1 đồng đội, tự hồi 101%. Nhận 1 tem Hanamaru.','Mỗi 100 đòn chí mạng của đội: hồi 107% cho đồng đội ít máu nhất, nhận 1 tem.','+27% sức hồi máu.','Đủ 5 tem: cả đội (trừ Kokona) −1 cost cho lần EX kế tiếp.'],
 'Hikari':['2 cost. 1 đồng đội +93% hiệu quả damage đạn tím 32 giây; nếu người đó có EX tốn thêm cost thì giảm 2 cost phụ (1 lần).','Đủ 3 tín hiệu khởi hành: cả Striker +29% hiệu quả đạn tím 25 giây.','+27% HP.','Đồng đội dùng 2 lần EX: Hikari +31% tốc đánh 20 giây và nhận 1 tín hiệu.'],
 'Satsuki (Swimsuit)':['2 cost. Hồi 312% cho 1 đồng đội, tự hồi 150%. Nhận 1 kem chống nắng.','Mỗi 30 giây: giảm 26% DEF 1 địch 26 giây + 315% damage. Nhận 1 kem.','+27% sức hồi máu.','Đủ 3 kem: hồi 92% cho cả Striker và +20% ATK 30 giây.'],
 'Fuuka (New Year)':['3 cost (Lv5 còn 2). Giảm tới 50% cost EX kế tiếp của 1 đồng đội và cho người đó +32% Crit DMG 35 giây.','Mỗi 60 giây: khiên 227% sức hồi cho đồng đội ít máu nhất (20 giây).','+27% sức hồi máu.','Cả đội +17% ATK.'],
 'Hare (Camp)':['2 cost. 1 đồng đội +80% ATK 26 giây. Hare nhận 5 khoai nướng (tối đa 15).','Mỗi 50 giây: đồng đội trong vùng tròn +24% ATK 30 giây.','+27% ATK.','Mỗi phát bắn khi còn khoai: thêm 98% ATK damage, tốn 1 khoai.'],
 'Kayoko (New Year)':['2 cost. 1 đồng đội +93% hiệu quả damage đạn xanh 40 giây và nhận bùa Omamori.','Mỗi 40 giây: 1 đồng đội +40% tỉ lệ chí mạng 25 giây.','+27% ATK.','Đội đủ 200 đòn chí mạng: Kayoko +25% ATK; ai có Omamori thêm +42% hiệu quả đạn xanh 50 giây.'],
 'Aru (Dress)':['3 cost. 1 đồng đội +83% Crit DMG 30 giây.','Mỗi 50 giây: hồi 151% cho đồng đội ít máu nhất.','+27% ATK.','Đòn thường 30% cơ hội giảm 15% kháng chí mạng của địch 13 giây.'],
 'Seia':['3 cost. Giảm tới 50% cost EX của 1 đồng đội (Lv5: dùng được 2 lần), Seia tự hồi cost nhanh hơn 15 giây.','Mỗi 35 giây: bản thân và 1 đồng đội +50% hiệu quả đạn vàng 25 giây.','+27% sức hồi máu.','Cứ 3 lần dùng EX: khiên 195% sức hồi cho Seia và người được chọn (25 giây).'],
 'Himari':['3 cost. 1 đồng đội +105% ATK 13 giây.','Mỗi 30 giây: 241% damage 1 địch, giảm 27% né tránh 23 giây.','+27% ATK.','Cả đội +20% hồi cost.'],
 'Ako':['3 cost. 1 đồng đội +40% tỉ lệ chí mạng và +73% Crit DMG trong 16 giây.','Mỗi 45 giây: hồi 245% cho đồng đội ít máu nhất.','+27% sức hồi máu.','Cả đội +17% Crit DMG.'],
 'Tsubaki':['4 cost. +45% DEF 30 giây và khiêu khích địch trong vùng tròn 6 giây.','Máu xuống 30%: tự hồi 663% (1 lần mỗi trận).','+27% DEF.','Đang nạp đạn: giảm 46% damage nhận vào.'],
 'Koharu':['3 cost. Ném lựu đạn vùng tròn: hồi đồng đội 192%, gây 431% cho địch.','Đồng đội dưới 50% máu: hồi 153% (20 giây/lần).','+27% ATK.','Mỗi 30 giây: +41% sức hồi máu 20 giây.'],
 'Iori':['3 cost. Bắn 3 phát vào 1 địch, mỗi phát 666% và lan hình nón ra phía sau.','Mỗi 25 giây: 436% damage 1 địch.','+27% độ chính xác.','Khi không núp sau vật cản: mỗi đòn thêm 43% ATK damage.'],
 'Aru':['4 cost. 521% 1 địch, thêm 554% vùng tròn quanh mục tiêu.','Mỗi 25 giây: 290% 1 địch, 50% cơ hội nổ thêm 476% vùng tròn (đồ ái lực T2: luôn nổ).','+27% Crit DMG.','EX +38% tỉ lệ chí mạng.'],
 'Maki':['5 cost. 1081% 1 địch, bản thân +55% ATK 30 giây.','Mỗi 25 giây: giảm 35% DEF 1 địch và đánh dấu 15 giây.','+27% tốc đánh.','Địch bị đánh dấu nhận thêm 28% ATK của Maki mỗi đòn.'],
 'Shun':['3 cost. 30 giây: đòn thường thành 153% damage, +24% tầm bắn, +50% tỉ lệ chí mạng (đổi lại −19% tốc đánh).','Đầu trận nhận ngay +3.8 cost (1 lần).','+27% ATK.','Đánh địch cỡ vừa: mỗi đòn thêm 96% ATK damage.'],
 'Yuuka (Track)':['3 cost. Chạy tới vị trí chọn, tự nhận khiên 320% Healing 25 giây; cắm cờ cho 3 đồng đội, ai chạy tới cờ cũng nhận khiên như vậy.','Mỗi 30 giây: chưa có khiên thì tạo khiên 220%; đang có khiên thì +23% Healing (cộng dồn 3 lần).','+27% tốc đánh.','Đứng yên: +59% hiệu quả đạn xanh 20 giây.'],
 'Mine':['4 cost. Nhảy tới vị trí chọn, 196% damage vùng tròn, giảm 13% né tránh và DEF 40 giây (địch cỡ vừa: giảm 33%).','Khi trạng thái "Sẵn sàng cứu hộ" kết thúc: 902% DEF thành damage vùng tròn, giảm 15% né và DEF 30 giây.','+27% HP.','Dùng EX: vào "Sẵn sàng cứu hộ", tự hồi máu liên tục 123% trong 10 giây (nếu đang có thì +37% kháng chí mạng).'],
 'Midori (Maid)':['5 cost. 1738% damage 1 địch.','Mỗi 30 giây: +49% ATK 23 giây.','+27% ATK.','Dùng EX: +57% tỉ lệ chí mạng 10 giây.'],
 'Cherino':['5 cost (7 cost khi EX dưới Lv3). 605% damage vùng tròn.','Mỗi 40 giây: đánh dấu địch ATK cao nhất cho cả đội tập trung bắn, giảm 36% kháng Crit DMG 15 giây.','+27% ATK.','+511 hồi cost, thêm +146 cho mỗi bạn Red Winter khác trong đội (tối đa 3).'],
 'Kanna (Swimsuit)':['2 cost. 927% damage 1 địch, giảm 48% DEF 20 giây.','Mỗi 40 giây: giảm 20% damage nhận vào 30 giây.','+27% HP.','Bản thân và đồng đội giáp xanh +31% ATK.'],
 'Ui':['3 cost (5 cost khi EX dưới Lv3). Giảm 50% cost EX của 1 đồng đội trong 2 lần dùng kế tiếp; Ui tự +16% ATK 46 giây.','Mỗi 40 giây: đồng đội trong vùng +26% tỉ lệ chí mạng 33 giây.','+27% tỉ lệ chí mạng.','Dùng EX: +46% tốc đánh 20 giây.'],
 'Aris (Maid)':['4 cost. 1128% damage 1 địch.','Mỗi 15 đòn thường: +38% hiệu quả đạn xanh và +32% ATK trong 40 giây (đồ ái lực T2: thêm +23% tỉ lệ chí mạng).','+27% Crit DMG.','Đòn thường chỉ bắn 1 mục tiêu nhưng mạnh thêm 30%.'],
 'Atsuko':['4 cost. 30 giây: cứ 5 giây hồi 54% Healing cho đồng đội quanh Atsuko.','Mỗi 30 giây: thả màn khói, đồng đội trong vùng +39% né tránh 20 giây.','+27% né tránh.','Máu dưới 30%: +46% né tránh.'],
 'Sakurako (Pop Idol)':['3 cost. Bản thân và đồng đội giáp xanh +24% tỉ lệ chí mạng, +45% Crit DMG trong 17 giây.','Mỗi 35 giây: +30% ATK và +30% tốc đánh 25 giây.','+27% ATK.','Bản thân và đồng đội giáp xanh +31% Crit DMG.'],
 'Yuuka (Pajamas)':['2 cost. 887% damage 1 địch, giảm 23% DEF 25 giây (địch giáp đỏ: giảm 47%).','Mỗi 30 giây: tự hồi 115% Healing.','+27% HP.','Mỗi lần được hồi máu: +7% DEF 30 giây (cộng dồn 7 lần).'],
 'Haruka (New Year)':['4 cost. Giảm 42% kháng chí mạng và kháng Crit DMG của 1 địch trong 50 giây, gây 345% damage.','Mỗi 30 giây: giảm 31% kháng Crit DMG 1 địch 20 giây.','+27% ATK.','Cả đội +20% hồi cost.'],
 'Seia (Swimsuit)':['3 cost. 1 đồng đội khác +74% damage EX trong 25 giây.','Mỗi 12 đòn thường: hồi 103% Healing cho đồng đội ít máu nhất và cho chính mình.','+27% Healing.','Dùng EX: +31% tốc đánh 26 giây.'],
 'Suzumi (Magical)':['5 cost. Cả đội Striker (và vật triệu hồi) +51% ATK, +26% damage đòn thường / BS / SS trong 41 giây.','Mỗi 35 giây: 341% damage 1 địch, giảm 27% né tránh 27 giây.','+27% ATK.','Dùng EX: +690 hồi cost trong 35 giây (lấy lại cost rất nhanh).'],
 'Reisa (Magical)':['4 cost. Triệu hồi "Thermite Pink" ra sân 22 giây (thừa hưởng 56% HP, 43% ATK, 51% Healing của Reisa). Đồng đội quanh Pink +22% ATK và được hồi máu mỗi 4 giây.','Pink cứ 8 giây đấm 265% 1 địch và tự hồi máu; 5 cú đấm = lần EX sau rẻ hơn 3 cost và thêm +16% Crit DMG cho vùng buff.','+27% Healing.','Cả đội +17% ATK.'],
 'Nozomi':['4 cost. 1045% damage mục tiêu + 147% các địch trên đường thẳng; có thể tiêu thêm tối đa 2 cost, mỗi cost +25% damage.','Mỗi 12 đòn thường: +54% hiệu quả đạn tím 26 giây.','+27% ATK.','Mọi đòn đều chí mạng; +26% tốc đánh và +26% Crit DMG.'],
 'Rio (Armed)':['4 cost. 2576% damage 1 địch (một phát cực mạnh).','Mỗi 35 giây: +42% Crit DMG 30 giây.','+27% ATK.','Đánh địch giáp đỏ: 20% cơ hội làm địch nhận thêm 12% damage hiệu quả trong 13 giây.'],
 'Kurumi':['3 cost. Nạp đạn ngay, dựng khiên chiến thuật 430% Healing 10 giây, chuyển sang tư thế phòng thủ (khi hết, khiên còn dư → hồi 50% thành máu).','Khi thoát tư thế phòng thủ: 401% damage 1 địch, giảm 29% kháng Crit DMG 32 giây (và làm choáng 1 địch ~3 giây).','+27% DEF.','+183 hồi cost (thêm +854 khi đang có khiên); giữ khiên ≥5 giây thì khi hết khiên cả đội Striker +34% ATK 35 giây.'],
 'Niko':['4 cost. Gỡ 1 debuff cho 1 đồng đội; đồng đội quanh Niko +49% damage EX trong 35 giây (Attacker được thêm 1 điểm "Spotting", tối đa 6).','Mỗi 35 giây: 432% damage 3 địch + đốt cháy 73% trong 20 giây.','+200 tầm bắn, +21% ATK.','Mỗi điểm Spotting trong đội: buff EX của Niko mạnh thêm 4% (tối đa 6 điểm).'],
 'Makoto (Swimsuit)':['6 cost. 275% 1 địch + nổ vùng tròn: 321% (≤2 địch) hoặc 762% (≥3 địch).','Đầu trận và mỗi 30 giây: +33% ATK 25 giây, vào trạng thái "Charisma".','+27% ATK.','+19% tỉ lệ chí mạng. Đang Charisma mà EX nhắm địch giáp xanh: giảm 22% DEF địch 21 giây.'],
 'Tsukuyo (Dress)':['4 cost. Chạy tới vị trí chọn, dựng khiên làm vật cản 40 giây (thêm 40% HP của Tsukuyo); bản thân +43% tốc đánh 30 giây.','Máu dưới 40%: tạo khiên 519% Healing 30 giây (1 lần mỗi trận).','+27% HP.','Khi có khiên: tự hồi máu liên tục 37% Healing.'],
 'Sena (Casual)':['5 cost. Hồi máu liên tục 53% Healing cho đồng đội trong vùng tròn suốt 32 giây.','Mỗi 40 giây: +35% Healing và +35% tốc đánh 30 giây.','+27% ATK.','Đòn thường nổ vùng rộng gấp 2 nhưng còn 84% damage.'],
 'Kanoe':['3 cost. Tự hồi máu liên tục 96% Healing 20 giây, gỡ 1 debuff.','Mỗi 30 giây: 117% damage vùng tròn, giảm 21% kháng chí mạng địch 20 giây.','+27% HP.','+342 hồi cost, thêm +85 cho mỗi Striker giáp vàng khác trong đội (tối đa 3).'],
 'Haruka (Dress)':['4 cost. 1245% damage 1 địch, bỏ qua 68% DEF địch; tự mất 7% HP tối đa (không làm Haruka gục).','Mỗi 35 giây: +39% ATK 30 giây và tự hồi 129% Healing (máu càng thấp hồi càng nhiều, tối đa x2).','+27% ATK.','Mỗi lần bị đánh: +10% Crit DMG 30 giây (cộng dồn 3 lần, 4 giây/lần).'],
 'Takane':['2 cost. Hồi 310% Healing cho 1 đồng đội khác + tự hồi 124%; nhận "Favorable Review" 30 giây.','Mỗi 25 giây: hồi 68% Healing cho đồng đội dưới 50% máu (máu càng thấp hồi càng nhiều, tới x3).','+27% Healing.','Khi có Favorable Review: đòn đánh +40% damage. 30% cơ hội giảm 13% kháng chí mạng địch 13 giây.'],
 'Misaki (Swimsuit)':['6 cost. Nổ vùng tròn, damage theo số debuff trên mục tiêu: ≤1 → 553%, 2–3 → 1106%, ≥4 → 1653%.','Mỗi 35 giây: 174% damage vùng tròn.','+27% ATK.','Cả đội +30% hiệu quả damage đạn đỏ.'],
 //SKD-END
};
function skRows(s,u,n){const d=SKD[n];return s.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).map(([v,i],k)=>
 `<div class="grw"><span><b class="stp">${k+1}</b>${skName(i,u)}</span><span class="lv p${v}">Lv ${skLv(i,v)}<small> / ${SKMAX[i]}</small> · ${PRI[v]}</span></div>${d&&d[i]?`<div class="skd">${d[i]}</div>`:''}`).join('');}
const skLine=s=>s.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).map(([v,i])=>`${SKN[i].split(' ')[0]} Lv${skLv(i,v)}`).join(' → ');
const NAMEOF={};RALL.forEach(x=>NAMEOF[x[0].toLowerCase()]=x[0]); /* allstu1: not-owned cards must open their profile too */
for(const f in FORM)NAMEOF[f.toLowerCase()]=f;
// quick facts at the top of the popup: tier, ammo, slot, armor, best bosses, banner dates
const TIERG=[[SSP,'SS+'],[SS,'SS'],[S,'S'],[A,'A'],[BC,'B–C']];
const BANOF={};BAN.forEach(b=>b.st.forEach(s=>(BANOF[s[0]]=BANOF[s[0]]||[]).push([s,b])));
// f = the card name (a form card keeps its own role in STAT), n = the student behind it (tier, UE, banner, bio)
function stuInfo(f){const n=fBase(f),own=n in OWN,g=TIERG.find(([a])=>a.some(x=>x[0]===n)),row=g&&g[0].find(x=>x[0]===n);
 const bn=BANOF[n]||[],bs=bn[0]&&bn[0][0],st=STAT[f],T=row&&row[3]?TYPE[row[3]]:st?TYPE[st.a]:bs?TYPE[bs[1]]:null;
 const rt=RALL.find(x=>x[0]===n);
 const tags=own?`<span class="tierb">Tier ${g[1]}</span>${ueChip(OWN[n])}`:`${rt?`<span class="tierb">Tier ${['SS+','SS','S','A','B–C'][rt[1]]}</span>`:''}<span class="vd ${bs?(bs[7]==='go'?'pull':bs[7]):'skip'}">Bạn chưa có</span>`;
 // fact row in ONE fixed order: Type · Role · ATK · DEF · Position, each in its own labelled cell (STAT first, banner data as fallback)
 const slot=st?(st.k?'Striker':'Special'):(row&&row[2])||(bs&&bs[3])||'';
 const rl=st?[RLV[st.r],st.r2&&RLV[st.r2]].filter(Boolean):bs&&ROLE[bs[4]]?[ROLE[bs[4]]]:[];
 const arm=armOf(n)||(bs&&bs[2]),A=arm&&AR[arm];
 const cell=(l,v)=>v?`<span class="sf"><small>${l}</small><span class="sv">${v}</span></span>`:'';
 const facts=[cell('Type',slot&&`<b class="ty ${/^sp/i.test(slot)?'sp':'st'}">${slot}</b>`),
  cell('Role',rl.map(l=>`${RIC[l]?roleIc(l):''}<b>${l}</b>`).join('<i class="sl2">/</i>')),
  cell('ATK',T&&`<span class="tag ${T[0]}">${T[1]}</span>`),
  cell('DEF',A&&`<span class="ar ${A[0]}">${A[1]}</span>`),
  // the position plate already reads FRONT / MIDDLE / BACK (its alt carries the name), so no text after it
  cell('Position',st&&PLV[st.p]&&posIc(st.p))].join('');
 const ban=bn.map(([s,b])=>`🎟 Banner ${dshort(b.S)} → ${dshort(b.E)}${own?'':` · ${VD[s[7]]}`}`).join('<br>');
 const extra={'Ikumi':'Câu lạc bộ Làm vườn (hội trưởng) · Địa hình: Đô thị B · Ngoài trời D · Trong nhà S · Trang bị: Shoes / Bag / Charm',
  'Mami':'Câu lạc bộ Làm vườn · Địa hình: Đô thị B · Ngoài trời S · Trong nhà D · Trang bị: Hat / Hairpin / Wristwatch'}[n];
 return `<div class="bs ginfo"><div class="nr">${tags}</div>${facts?`<div class="sfacts">${facts}</div>`:''}${extra?`<div class="why">${extra}</div>`:''}${ban?`<div class="why">${ban}</div>`:''}</div>${bioHTML(n)}`;}
function uePick(n){const u=OWN[n],r=rget(n);
 return n in OWN?`<p class="gnote">Lv ${r.l} · ${r.s}★ · Kỹ năng EX ${r.k[0]} / ${r.k[1]} / ${r.k[2]} / ${r.k[3]} · <a href="#roster">sửa trong Roster</a></p>
  <h5>Mốc UE của bạn${n in UEX?' · đã sửa trên máy này':''}</h5><div class="uepick" data-n="${n}">${[0,1,2,3,4].map(v=>
  `<button type="button" data-ue="${v}" class="${v===u?'on':''}"><span class="tlab">${v?`UE ${v}★`:'Chưa UE'}</span></button>`).join('')}</div>`:'';}
const starHTML=n=>{if(!(n in OWN))return '<span class="vd skip">Bạn chưa có</span>';const u=OWN[n],r=TIERROW[n];
 return `<span class="st5" title="Mốc UE">${'★'.repeat(u)}${'☆'.repeat(4-u)}</span>${r?`<span class="slot ${r[2]==='Special'?'sp':'st'}">${r[2].toUpperCase()}</span>`:''}`;};
function growBody(n){const g=GROW[n],u=OWN[n];
 if(!g&&G2[n])return grow2(n,u);
 if(!g)return `<p class="gnote">Bảng JP (cập nhật 21/11/2025) chưa có học sinh này, nên mình chưa có thứ tự nâng đáng tin. Nguyên tắc chung: DPS nâng EX trước; buffer, healer nâng EX và skill chứa buff hoặc hồi máu trước.</p>`;
 const ord=g[1].map((x,i)=>[...x,i]).sort((a,b)=>b[1]-a[1]);
 const eq=ord.map(([k,v,i],j)=>`<div class="grw"><span><b class="stp">${j+1}</b>Ô ${i+1} · <b>${EQ[k][0]}</b> <small>${EQ[k][1]}</small></span><span class="lv p${v}">${EQLV[v]}<small> / T10</small> · ${PRI[v]}</span></div>`).join('');
 const why=`Skill: <b>${skLine(g[0])}</b>. Trang bị: <b>${ord.map(([k,v])=>`${EQ[k][0]} ${EQLV[v]}`).join(' → ')}</b>.`;
 const ueNow=u===undefined?'chưa có em này':u>0?`đang UE ${u}★`:'đang chưa mở UE';
 return `<p class="gwhy">${why}</p><h5>Skill · nâng theo số thứ tự</h5>${skRows(g[0],u,n)}<h5>Trang bị (Equipment) · nâng theo số thứ tự</h5>${eq}
  <p class="gnote">Bảng JP khuyên UE <b>${g[2]}★</b>; bạn ${ueNow}.${u!==undefined&&u<g[2]?' Xem mục ② để biết nên nâng lúc nào.':''}</p>`;}
// ===== UE: how many stars each student is worth (owner 06/12/2026: "tìm nhiều nguồn, đối chiếu, tự đọc skill ... xứng đáng với UE
// và lượng Eligma bỏ ra"). Done tier by tier; step 1 = SS+ (Game8 tier 04/12/2026, data/tier.js). Sources, read 06/12/2026:
//   Game8 JP individual pages (the GROW / G2 UE advice) + the UE 4★ page game8.jp/blue-archive/706922 (23/07/2026),
//   yuzutrends.app/txt/en/students/{id}.txt = skill text from SchaleDB (the UE 2★ passive+) + share of the JP top 20000 using the
//   student in the last 10 Total / Grand Assault seasons (Plana Stats, 07–11/2026). yuzutrends "Unarmed" = giáp xanh.
// UEP: name -> [target stars 1-4, verdict, what UE 2★ does (read from the skill), real usage, how the sources compare]
const UEP={
 'Hina (Dress)':[4,'đáng nhất trong nhóm SS+: DPS chính cho mọi boss giáp đỏ.','+506 ATK và +152 chỉ số chí mạng cộng thẳng, thêm vào phần % ATK và tỉ lệ chí mạng sẵn có. EX của em luôn ra đủ damage nên chỉ số cộng thêm nào cũng thành damage.','Goz giáp đỏ 99%, Nightmare Train 99,9%, Hod giáp đỏ 89%, Binah giáp đỏ 88%.','Bảng JP khuyên UE 3★ (bảng 11/2025) và xếp UE 4★ hạng SS (07/2026). Số liệu dùng thật khớp: có boss giáp đỏ là có em.'],
 'Hanako (Swimsuit)':[2,'UE 2★ rất đáng; lên 3–4★ chỉ khi em là DPS đạn tím chính của bạn.','+358 ATK và +2320 Crit DMG (chỉ số thô, khoảng +23%). Em tung EX 2 cost liên tục nên Crit DMG thêm vào ăn ở mọi phát.','Thấp ở raid gần đây: cao nhất 7% (Perorozilla), các boss khác dưới 2%, kể cả boss giáp tím (chỗ đó top JP dùng Mika (Swimsuit)).','Lệch nguồn: Tier JP xếp UE 4★ hạng SS, nhưng top 20.000 JP gần như không mang em đi raid. Mình chốt 2★ để Eleph dồn cho DPS được dùng nhiều hơn; nếu bạn hay chơi map, PvP hoặc chưa có Mika (Swimsuit) thì lên tiếp.'],
 'Neru (School)':[4,'lên 4★ nếu bạn hay đánh boss giáp vàng; không thì dừng ở 2★.','+577 ATK cộng thẳng. UE 4★ thêm 10% hiệu quả đạn vàng, đúng loại đạn em dùng để đánh giáp vàng.','Binah giáp vàng 82% (thêm 18% người mượn), Geburah giáp vàng 28%; boss giáp khác gần 0%.','Bảng JP khuyên UE 3★ và xếp UE 4★ hạng SS. Số liệu cho thấy em chuyên giáp vàng, nên giá trị UE tùy bạn có đánh boss giáp vàng thường xuyên không.'],
 'Hoshino (Armed)':[3,'UE 2★ gần như bắt buộc cho dạng Tank; 3★ khi bạn dùng em thường xuyên.','+5554 HP và +169 ATK. Khiên của EX tính theo HP tối đa của em (69%), nên HP thêm làm khiên trâu hơn.','Shiro & Kuro giáp đỏ 98%, Gregorius 95%, Geburah 52–74%, Nightmare Train 69%.','Bảng JP khuyên UE 3★ và xếp UE 4★ hạng S. Mình đồng ý 3★; 4★ (+10% hiệu quả đạn xanh) chỉ có ích cho dạng Dealer, làm sau.'],
 'Hoshino (Swimsuit)':[1,'cần có em, nhưng không cần đổ Eleph vào UE.','+232 DEF và +278 ATK cho riêng em. Buff của EX (+39% ATK, +99% hiệu quả đạn đỏ) tính theo % ATK của người nhận, nên UE không làm buff mạnh hơn.','Gần như bắt buộc: Nightmare Train 99,9%, Hieronymus 99,8%, Shiro & Kuro giáp đỏ 99,6%, Binah giáp đỏ 98%.','Lệch nguồn: Bảng JP khuyên UE 2★. Đọc skill thì UE 2★ chỉ tăng chỉ số của chính em, nên mình chốt UE 1★ (mở là có chỉ số) và chỉ lên 2★ khi dư Eleph.'],
 'Mika (Swimsuit)':[4,'lên 4★ nếu bạn hay gặp boss giáp tím.','+3800 Crit DMG (chỉ số thô, khoảng +38%). Mọi đòn của em đều chí mạng nên đây là mức tăng damage chắc chắn, không phụ thuộc may rủi.','Shiro & Kuro giáp tím 69% (thêm 24% người mượn), Binah giáp tím 45% (thêm 18%), Hod giáp tím 22%; boss giáp khác gần 0%.','JP đánh giá UE "giá trị rất cao" và xếp UE 4★ hạng SS. Số liệu cho thấy em chuyên boss giáp tím, nên giá trị tùy bạn có gặp loại boss này không.'],
 'Aris (Armed)':[4,'lên 4★: DPS chính cho boss giáp xanh.','+3800 Crit DMG (khoảng +38%). Mọi damage của em tính là damage EX, nên Crit DMG thêm vào nhân lên cả đòn EX x2–x3.','Drum Crab 99%, Shiro & Kuro giáp xanh 95% (thêm 91% người mượn), Goz giáp xanh 87%, Geburah giáp xanh 38%.','Bảng JP khuyên UE 4★ và xếp UE 4★ hạng SS. Số liệu khớp: gần như ai cũng mang, còn mượn thêm bản của bạn bè.'],
 'Kei':[1,'cần có em, nhưng UE ưu tiên thấp.','Chỉ +6020 HP. Phần làm nên giá trị của em (vùng +51% ATK, +84% hiệu quả đạn xanh, +22% tỉ lệ chí mạng) không đổi theo UE; UE 4★ của Striker chỉ tăng damage của chính em.','Rất cao: Perorozilla 99,9%, Goz giáp xanh 95%, Shiro & Kuro giáp xanh 88%, Drum Crab 60%.','Lệch nguồn: Bảng JP khuyên UE 2★. Đọc skill thì 2★ chỉ thêm HP, nên mình chốt 1★; lên 2★ khi em hay bị hạ ở nội dung khó.'],
 'Iroha (Swimsuit)':[4,'lên 4★: UE 2★ của em là mức tăng lớn nhất trong nhóm.','+49% hiệu quả đạn đỏ. Vali của em nổ tối đa bằng 120% damage chính em gây ra lúc gắn vali, nên damage của em tăng thì phần nổ cũng tăng theo.','Nightmare Train 97%, Hieronymus 62% (thêm 43% người mượn), Shiro & Kuro giáp đỏ 52% (thêm 48%), Drum Crab 48%.','Bảng JP khuyên UE 4★ (bảng UE 4★ làm trước khi em ra nên chưa xếp em). Số liệu dùng thật khớp.'],
 'Shiroko (Swimsuit)':[2,'UE 2★ là đủ cho đa số người chơi.','+694 ATK cộng thẳng, tăng damage EX giảm DEF của em. Buff đầu trận và +20% hồi cost của SS không đổi theo UE; UE 4★ của Special chỉ thêm 0,5 cost tối đa.','Geburah giáp xanh 99%, Hod giáp đỏ 84%, Geburah giáp đỏ 69%; ở nhiều boss khác 15–50%.','Bảng JP khuyên UE 2★ và xếp UE 4★ hạng S. Mình chốt 2★; 3–4★ để sau các DPS Striker.'],
 'Kisaki':[2,'UE 2★ ưu tiên cao; 4★ để sau khi DPS chính đã đủ.','+1900 Buff Retention: buff +81% damage EX (15 giây) và khiên của em kéo dài hơn, dễ ôm trọn thêm một lượt EX của DPS.','Gần như mọi raid: Hod giáp tím 99,6%, Perorozilla 99%, Hod giáp vàng 96%, Binah giáp đỏ 89%.','Bảng JP khuyên UE 2★ và xếp UE 4★ hạng SS (UE 4★ của Special: +0,5 cost tối đa, dùng được ở mọi đội). Mình chốt 2★ trước, vì 2★ lên 4★ tốn 380 Eleph chỉ để lấy 0,5 cost.'],
 'Rio':[2,'UE 2★ ưu tiên cao; 4★ để sau khi DPS chính đã đủ.','+1900 Buff Retention: buff +51% ATK (20 giây) cho người được chép EX kéo dài hơn.','Binah giáp vàng 96%, Shiro & Kuro giáp đỏ 91%, Goz giáp vàng 90%, Hod giáp vàng 86%, Drum Crab 86%.','Bảng JP khuyên UE 2★ và xếp UE 4★ hạng SS. Giống Kisaki: 2★ trước, 4★ khi dư Eleph.'],
 'Nagisa (Swimsuit)':[2,'UE 2★ ưu tiên rất cao; 4★ khi dư Eleph.','+1900 Buff Retention: Cost Over và +79% Crit DMG (26 giây) kéo dài hơn, người được buff tung thêm được EX lúc thiếu cost.','Cao nhất nhóm Special: Nightmare Train 99%, Shiro & Kuro giáp xanh 99%, Binah giáp tím 96%, Goz giáp xanh 93%.','Bảng JP khuyên UE 2★ và xếp UE 4★ hạng SS. Số liệu khớp: em có mặt ở gần như mọi raid.'],
 'Michiru (Dress)':[1,'cần có em, nhưng không cần đổ Eleph vào UE.','+1946 sức hồi cộng thẳng, chỉ làm EX hồi máu mạnh hơn. Phần đáng giá nhất của em (đầu trận +22% ATK và −1 cost cho cả đội, SS +20% hồi cost) không đổi theo UE.','Shiro & Kuro giáp tím 80%, Goz giáp xanh 71%, Geburah giáp đỏ 55%.','Bảng JP khuyên UE "khi cần" và xếp UE 4★ hạng S (+0,5 cost tối đa). Mình chốt 1★; lên 2★ khi đội thiếu hồi máu.'],
 'Ibuki (Swimsuit)':[2,'UE 2★ là mốc đáng nhất.','+1900 Buff Retention: buff +73% Crit DMG (28 giây) cho 2 "Bạn" kéo dài hơn.','Nightmare Train 99,6%, Drum Crab 97%, Goz giáp đỏ 54%, Hieronymus 47%.','Bảng JP khuyên UE ít nhất 2★. Mình chốt 2★; 3–4★ để sau.'],
 'Urara':[2,'UE 2★ là mốc đáng nhất.','+1900 Buff Retention: Cost Over và +76% ATK (25 giây) kéo dài hơn, giống Nagisa (Swimsuit).','Chưa có số liệu raid (em mới ra bên JP).','Bảng JP khuyên lên UE 2★ để kéo dài buff; đọc skill khớp với lời khuyên đó.'],
 "Ako":[0,"Buff Crit Rate + Crit DMG hoạt động y hệt ở 3★. UE40 chỉ tăng nhẹ Healing cho BS, không có Buff Retention — nên tiết kiệm Eligma.","Healing (+1292). Buff Crit Rate + Crit DMG hoạt động y hệt ở 3★. UE40 chỉ tăng nhẹ Healing cho BS, không có Buff Retention — nên tiết kiệm Eligma.","Tier SS · Special · Support (đạn xanh)","Ưu tiên: Thấp (lên 1–2★ nếu cần thêm hồi máu BS) · UE50: Không cần · UE60: +0.5 Max Cost (whale)"],
 "Aru (Dress)":[0,"Buffer Crit DMG ở slot Striker chạy hoàn chỉnh ngay ở 3★. UE40 chỉ cộng ATK (không có Buff Retention), không cần tốn Eligma.","ATK (cộng thẳng). Buffer Crit DMG ở slot Striker chạy hoàn chỉnh ngay ở 3★. UE40 chỉ cộng ATK (không có Buff Retention), không cần tốn Eligma.","Tier SS · Striker · Support (đạn vàng)","Ưu tiên: Thấp (chỉ lên 1–2★ nếu thiếu HP trụ boss) · UE50: Không cần · UE60: Không ưu tiên"],
 "Azusa (Racing)":[1,"EX tăng hồi cost bản thân + hồi máu vùng + buff đạn đỏ. Không có Buff Retention ở UE40 nên 3★–UE30 là mốc tối ưu Eligma.","Healing. EX tăng hồi cost bản thân + hồi máu vùng + buff đạn đỏ. Không có Buff Retention ở UE40 nên 3★–UE30 là mốc tối ưu Eligma.","Tier SS · Special · Support (đạn đỏ)","Ưu tiên: Trung bình (3★ dùng được; cần heal lên 2★) · UE50: Indoor S → SS · UE60: Không ưu tiên"],
 "Fuuka (New Year)":[0,"EX 2 cost giảm nửa cost EX kế + buff Crit DMG hoạt động y hệt ở 3★. Chỉ lên UE khi cần thêm khiên hoặc stat-stick.","Healing (hỗ trợ khiên BS). EX 2 cost giảm nửa cost EX kế + buff Crit DMG hoạt động y hệt ở 3★. Chỉ lên UE khi cần thêm khiên hoặc stat-stick.","Tier SS · Special · Support (đạn vàng)","Ưu tiên: Thấp (lên 1–2★ nếu cần thêm khiên BS) · UE50: Không cần · UE60: +0.5 Max Cost (whale)"],
 "Hare (Camp)":[2,"Buffer ATK hiếm ở slot Striker. UE40 mở Buff Retention (+1900) kéo dài thời gian buff ATK cho DPS xả trọn combo.","Buff Duration Extension (+1900) + ATK. Buffer ATK hiếm ở slot Striker. UE40 mở Buff Retention (+1900) kéo dài thời gian buff ATK cho DPS xả trọn combo.","Tier SS · Striker · Support (đạn đỏ)","Ưu tiên: Cao (tối thiểu 3★) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Hikari":[2,"Buffer đạn tím + giảm cost phụ EX (rất hợp boss giáp tím). UE40 kéo dài buff đạn tím và tăng Max HP trụ sân.","Buff Duration Extension (+1900) + Max HP. Buffer đạn tím + giảm cost phụ EX (rất hợp boss giáp tím). UE40 kéo dài buff đạn tím và tăng Max HP trụ sân.","Tier SS · Striker · Support (đạn tím)","Ưu tiên: Cao (tối thiểu 3★) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Himari":[2,"EX buff ATK cực lớn nhưng chỉ 13s. UE40 mở Buff Retention (+1900) kéo dài lên ~15.5s, rất quan trọng để kịp xả 2 EX DPS.","Buff Duration Extension (+1900) + ATK. EX buff ATK cực lớn nhưng chỉ 13s. UE40 mở Buff Retention (+1900) kéo dài lên ~15.5s, rất quan trọng để kịp xả 2 EX DPS.","Tier SS · Special · Support (đạn vàng)","Ưu tiên: Cao (tối thiểu 3★; whale 4★) · UE50: Không cần UE50 · UE60: +0.5 Max Cost (whale)"],
 "Himari (Armed)":[0,"Special đa năng (hồi máu, buff, debuff, hồi cost). Cơ chế hỗ trợ chạy tốt từ 3★; UE40 chỉ tăng Max HP.","Max HP (+8598 + 26.6%). Special đa năng (hồi máu, buff, debuff, hồi cost). Cơ chế hỗ trợ chạy tốt từ 3★; UE40 chỉ tăng Max HP.","Tier SS · Special · Tactical Support (đạn vàng)","Ưu tiên: Thấp (lên 2★ nếu cần triệu hồi trâu hơn) · UE50: Không cần · UE60: +0.5 Max Cost (whale)"],
 "Kayoko (New Year)":[2,"Buffer đạn xanh hàng đầu. UE40 thêm Buff Retention (+1900) + chỉ số giúp xoay 2 DPS mượt và khó gục ở Torment/Lunatic.","Buff Duration Extension (+1900) + ATK. Buffer đạn xanh hàng đầu. UE40 thêm Buff Retention (+1900) + chỉ số giúp xoay 2 DPS mượt và khó gục ở Torment/Lunatic.","Tier SS · Striker · Support (đạn xanh)","Ưu tiên: Cao (tối thiểu 3★) · UE50: Indoor S → SS (không cần) · UE60: Không ưu tiên"],
 "Kisaki (Swimsuit)":[2,"Striker Front giảm cost 3 đồng đội + tự tăng hồi cost. UE40 mở Buff Retention (+1900) và thêm HP trụ tuyến đầu.","Buff Duration Extension (+1900) + Range + Max HP. Striker Front giảm cost 3 đồng đội + tự tăng hồi cost. UE40 mở Buff Retention (+1900) và thêm HP trụ tuyến đầu.","Tier SS · Striker · Support (đạn tím)","Ưu tiên: Cao (tối thiểu 3★) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Kokona":[1,"EX 2 cost hồi máu + SS giảm cost cả đội. Không có Buff Retention ở UE40 nên UE30 là mốc tối ưu Eligma.","Evasion (+304) + Healing 26.6%. EX 2 cost hồi máu + SS giảm cost cả đội. Không có Buff Retention ở UE40 nên UE30 là mốc tối ưu Eligma.","Tier SS · Striker · Healer (đạn vàng)","Ưu tiên: Trung bình (3★ dùng được; khó quá lên 2★) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Kokoro":[2,"Buffer slot Striker: buff damage EX rồi buff đòn thường cho 1 đồng đội. UE40 (Diver's Instinct+) mở Buff Retention (+1900), kéo dài thời gian buff cho đồng đội.","Buff Duration Extension (+1900) + ATK. Buffer slot Striker: buff damage EX rồi buff đòn thường cho 1 đồng đội. UE40 (Diver's Instinct+) mở Buff Retention (+1900), kéo dài thời gian buff cho đồng đội.","Tier SS · Striker · Support (đạn xanh)","Ưu tiên: Cao (tối thiểu 3★) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Mari (Pop Idol)":[2,"EX 2 cost hồi máu + tạo Overheal, dùng 3 lần giảm cost cả đội. UE40 cộng thẳng Healing lớn giúp khiên Overheal dày hơn hẳn.","Healing (+1749 + 26.6%). EX 2 cost hồi máu + tạo Overheal, dùng 3 lần giảm cost cả đội. UE40 cộng thẳng Healing lớn giúp khiên Overheal dày hơn hẳn.","Tier SS · Striker · Healer (đạn đỏ)","Ưu tiên: Cao (tối thiểu 1★/UE30) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Mika":[3,"Hyper-carry FES đạn vàng, mọi đòn chắc chắn chí mạng. UE40 tăng mạnh khắc hệ giáp vàng; UE50 nâng Indoor S→SS và max ATK.","+Hiệu quả khắc hệ đạn vàng. Hyper-carry FES đạn vàng, mọi đòn chắc chắn chí mạng. UE40 tăng mạnh khắc hệ giáp vàng; UE50 nâng Indoor S→SS và max ATK.","Tier SS · Striker · Dealer (đạn vàng)","Ưu tiên: Rất cao (có thể lên 4★/UE60 nếu đua top) · UE50: Indoor S → SS · UE60: +10% hiệu quả khắc hệ"],
 "Nagisa":[2,"Khác Special buffer thuần, Nagisa gây sát thương AoE trực tiếp + giảm DEF + hồi máu. Nên lên UE40 (hoặc UE50 ở Gregorius/Kaiten).","Chỉ số tấn công / hồi máu. Khác Special buffer thuần, Nagisa gây sát thương AoE trực tiếp + giảm DEF + hồi máu. Nên lên UE40 (hoặc UE50 ở Gregorius/Kaiten).","Tier SS · Special · Dealer (đạn đỏ)","Ưu tiên: Cao (có thể lên 3★/UE50 nếu thiếu dmg) · UE50: Địa hình lên SS (tùy chọn) · UE60: +0.5 Max Cost (whale)"],
 "Reisa (Magical)":[2,"EX triệu hồi phân thân buff Crit DMG + hồi máu. UE40 tăng stat phân thân và Urban S→SS giúp hồi máu/chống chịu tốt hơn.","Stat phân thân triệu hồi. EX triệu hồi phân thân buff Crit DMG + hồi máu. UE40 tăng stat phân thân và Urban S→SS giúp hồi máu/chống chịu tốt hơn.","Tier SS · Special · Healer (đạn tím)","Ưu tiên: Trung bình–Cao (tối thiểu 3★) · UE50: Urban S → SS · UE60: +0.5 Max Cost (whale)"],
 "Satsuki (Swimsuit)":[2,"Healer Striker hiếm có giảm DEF (Hieronymus, Geburah). UE30–UE40 đủ lượng hồi máu và độ trâu trụ tuyến đầu ở độ khó cao.","Crit DMG (+3800 + 26.6%). Healer Striker hiếm có giảm DEF (Hieronymus, Geburah). UE30–UE40 đủ lượng hồi máu và độ trâu trụ tuyến đầu ở độ khó cao.","Tier SS · Striker · Healer (đạn tím)","Ưu tiên: Cao (tối thiểu 1★/UE30) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Seia":[2,"EX giảm nửa cost + tăng hồi cost, BS buff đạn vàng. UE40 mở Buff Retention (+1900) kéo dài uptime buff rất giá trị.","Buff Duration Extension (+1900) + Healing. EX giảm nửa cost + tăng hồi cost, BS buff đạn vàng. UE40 mở Buff Retention (+1900) kéo dài uptime buff rất giá trị.","Tier SS · Striker · Support (đạn vàng)","Ưu tiên: Cao (tối thiểu 3★) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Seia (Swimsuit)":[2,"Buff damage EX kéo dài hơn Kisaki + tự hồi máu. UE40 mở Buff Retention giúp giữ buff khít ở các TL raid khó.","Buff Duration Extension (+1900) + Healing. Buff damage EX kéo dài hơn Kisaki + tự hồi máu. UE40 mở Buff Retention giúp giữ buff khít ở các TL raid khó.","Tier SS · Striker · Support (đạn vàng)","Ưu tiên: Cao (tối thiểu 3★) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Shiroko*Terror":[3,"Hyper-carry FES đạn xanh, tự buff Crit Rate + Crit DMG và đòn thường sau EX rất mạnh. Cần UE50 để max ATK và địa hình.","Chỉ số tấn công / chí mạng. Hyper-carry FES đạn xanh, tự buff Crit Rate + Crit DMG và đòn thường sau EX rất mạnh. Cần UE50 để max ATK và địa hình.","Tier SS · Striker · Dealer (đạn xanh)","Ưu tiên: Rất cao (có thể lên 4★/UE60 nếu đua top) · UE50: Địa hình lên SS · UE60: +10% hiệu quả khắc hệ"],
 "Suzumi (Magical)":[0,"Giá trị chính là EX buff vật triệu hồi + hồi cost nhanh + BS giảm né địch — chạy tốt ở 3★; UE40 chỉ tăng né bản thân.","Evasion (+304 + 26.6%). Giá trị chính là EX buff vật triệu hồi + hồi cost nhanh + BS giảm né địch — chạy tốt ở 3★; UE40 chỉ tăng né bản thân.","Tier SS · Striker · Support (đạn tím)","Ưu tiên: Thấp (lên 1–2★ nếu cần né/trụ) · UE50: Không cần · UE60: Không ưu tiên"],
 "Wakamo":[3,"EX tích damage đồng đội rồi nổ theo ATK bản thân. UE40 cộng thẳng ATK lớn + UE50 max ATK nâng trần sát thương nổ EX.","ATK (cộng thẳng lớn). EX tích damage đồng đội rồi nổ theo ATK bản thân. UE40 cộng thẳng ATK lớn + UE50 max ATK nâng trần sát thương nổ EX.","Tier SS · Striker · Dealer (đạn xanh)","Ưu tiên: Cao (tối thiểu 2★/UE40; đua top UE60) · UE50: Địa hình lên SS · UE60: +10% hiệu quả khắc hệ"],
 "Akari (New Year)":[1,"Tactical Support buff đạn xanh + tốc đánh. UE30–UE40 tăng máu cho xe để giữ aura trên sân.","Max HP (+8944 + 26.6%). Tactical Support buff đạn xanh + tốc đánh. UE30–UE40 tăng máu cho xe để giữ aura trên sân.","Tier S · Special · Tactical Support (đạn xanh)","Ưu tiên: Trung bình (lên 2★ nếu xe dễ vỡ) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Aris (Maid)":[2,"DPS đạn xanh đơn mục tiêu mạnh ở ShiroKuro, Goz. UE40 làm BS và sát thương EX mạnh hẳn.","ATK / Crit DMG. DPS đạn xanh đơn mục tiêu mạnh ở ShiroKuro, Goz. UE40 làm BS và sát thương EX mạnh hẳn.","Tier S · Striker · Dealer (đạn xanh)","Ưu tiên: Cao (lên 3★ nếu đua top đạn xanh) · UE50: Urban S → SS (đua top) · UE60: Không ưu tiên"],
 "Aru":[3,"DPS đạn đỏ AoE + ST mạnh (có Bond Gear). Farm Hard lên UE50 không tốn Eligma.","Crit DMG / ATK. DPS đạn đỏ AoE + ST mạnh (có Bond Gear). Farm Hard lên UE50 không tốn Eligma.","Tier S · Striker · Dealer (đạn đỏ)","Ưu tiên: Cao (farm Hard) · UE50: Urban S → SS · UE60: Tùy chọn (farm được)"],
 "Atsuko":[1,"Tank né tránh + hồi máu vùng. UE30 đủ dùng, lên UE40 nếu đánh PvP hoặc cần thêm heal.","Evasion / Healing. Tank né tránh + hồi máu vùng. UE30 đủ dùng, lên UE40 nếu đánh PvP hoặc cần thêm heal.","Tier S · Striker · Tank (đạn đỏ)","Ưu tiên: Trung bình (PvP/Kurokage lên 2★) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Atsuko (Swimsuit)":[1,"Học sinh event miễn phí; 3★–UE30 từ mảnh event đủ hồi máu đơn 2 cost & tăng tốc đánh.","Healing. Học sinh event miễn phí; 3★–UE30 từ mảnh event đủ hồi máu đơn 2 cost & tăng tốc đánh.","Tier S · Special · Healer (đạn tím)","Ưu tiên: Thấp (học sinh sự kiện miễn phí) · UE50: Không cần · UE60: Không ưu tiên"],
 "Cherino":[2,"SS tăng hồi cost + AoE Chesed. UE40 cộng thẳng ATK tăng damage dọn lính.","ATK (cộng thẳng). SS tăng hồi cost + AoE Chesed. UE40 cộng thẳng ATK tăng damage dọn lính.","Tier S · Striker · Dealer (đạn vàng)","Ưu tiên: Trung bình–Cao (Chesed / Cost) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Eimi (Armed)":[2,"DPS đạn đỏ đơn mục tiêu. UE40 (Tactical Strike+) nâng Urban S→SS và tăng chỉ số.","ATK SPD + stat phụ. DPS đạn đỏ đơn mục tiêu. UE40 (Tactical Strike+) nâng Urban S→SS và tăng chỉ số.","Tier S · Striker · Dealer (đạn đỏ)","Ưu tiên: Trung bình–Cao · UE50: Urban S → SS · UE60: Không ưu tiên"],
 "Fuyu":[2,"Support giảm DEF hệ đạn tím. UE40 (Fundamentals of Business+) kéo dài thời gian debuff (+1900).","Debuff Duration Extension (+1900) + ATK. Support giảm DEF hệ đạn tím. UE40 (Fundamentals of Business+) kéo dài thời gian debuff (+1900).","Tier S · Striker · Support (đạn tím)","Ưu tiên: Cao (tối thiểu 3★) · UE50: Urban S → SS · UE60: Không ưu tiên"],
 "Haruka (Dress)":[2,"Carry chính Drum Crab (EX xuyên phần lớn DEF). UE40 nâng Urban S→SS + tăng mạnh damage.","Chỉ số tấn công. Carry chính Drum Crab (EX xuyên phần lớn DEF). UE40 nâng Urban S→SS + tăng mạnh damage.","Tier S · Striker · Dealer (đạn đỏ)","Ưu tiên: Cao (carry Drum Crab) · UE50: Urban S → SS · UE60: Không ưu tiên"],
 "Haruka (New Year)":[0,"SS tăng hồi cost + BS giảm kháng Crit chạy chuẩn từ 3★; UE40 không có Buff Retention.","Crit / ATK. SS tăng hồi cost + BS giảm kháng Crit chạy chuẩn từ 3★; UE40 không có Buff Retention.","Tier S · Special · Support (đạn đỏ)","Ưu tiên: Thấp (tiết kiệm Eligma) · UE50: Không cần · UE60: Không ưu tiên"],
 "Hasumi (Swimsuit)":[2,"DPS đạn vàng bắn tỉa damage cao. UE40 mở Passive+ giúp tối ưu sát thương EX.","Chỉ số tấn công. DPS đạn vàng bắn tỉa damage cao. UE40 mở Passive+ giúp tối ưu sát thương EX.","Tier S · Striker · Dealer (đạn vàng)","Ưu tiên: Trung bình–Cao (lên 3★ nếu carry chính) · UE50: Địa hình lên SS (tùy chọn) · UE60: Không ưu tiên"],
 "Hibiki":[3,"Special AoE đạn đỏ mạnh (có Bond Gear). Farm Hard lên UE40–UE50 dùng tốt ở map & PvP.","Crit DMG. Special AoE đạn đỏ mạnh (có Bond Gear). Farm Hard lên UE40–UE50 dùng tốt ở map & PvP.","Tier S · Special · Dealer (đạn đỏ)","Ưu tiên: Cao (farm Hard) · UE50: Địa hình lên SS · UE60: Không ưu tiên"],
 "Hifumi (Racing)":[2,"DPS đạn đỏ đơn mục tiêu. UE40 cộng thẳng +933 ATK + 26.6% Crit DMG rất hiệu quả.","ATK (+933) + Crit DMG 26.6%. DPS đạn đỏ đơn mục tiêu. UE40 cộng thẳng +933 ATK + 26.6% Crit DMG rất hiệu quả.","Tier S · Striker · Dealer (đạn đỏ)","Ưu tiên: Trung bình–Cao · UE50: Địa hình lên SS · UE60: Không ưu tiên"],
 "Iori":[3,"DPS đạn vàng top đầu (EX rẻ, chính xác cao). Farm 2 map Hard lên UE50 không tốn Eligma.","Crit DMG / ATK. DPS đạn vàng top đầu (EX rẻ, chính xác cao). Farm 2 map Hard lên UE50 không tốn Eligma.","Tier S · Striker · Dealer (đạn vàng)","Ưu tiên: Cao (farm Hard) · UE50: Địa hình lên SS · UE60: Tùy chọn (farm được)"],
 "Izuna (Swimsuit)":[2,"DPS đạn xanh đánh thường + giảm kháng Crit (ShiroKuro, Goz). UE40 là mốc tối ưu sát thương.","Chỉ số tấn công / Crit. DPS đạn xanh đánh thường + giảm kháng Crit (ShiroKuro, Goz). UE40 là mốc tối ưu sát thương.","Tier S · Striker · Dealer (đạn xanh)","Ưu tiên: Cao (lên 3★ nếu đua top) · UE50: Địa hình lên SS (tùy chọn) · UE60: Không ưu tiên"],
 "Kanna (Swimsuit)":[2,"EX 2 cost giảm DEF mạnh + đứng tuyến đầu. UE40 kéo dài debuff DEF và cộng +8.944 Max HP trụ sân.","Debuff Retention (+1900) + Max HP (+8944). EX 2 cost giảm DEF mạnh + đứng tuyến đầu. UE40 kéo dài debuff DEF và cộng +8.944 Max HP trụ sân.","Tier S · Striker · Support (đạn đỏ)","Ưu tiên: Cao (tối thiểu 3★) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Kanoe":[2,"Tank/Healer chuyên Perorodzilla. UE40 cộng +8.664 Max HP giúp trụ laser cực tốt.","Max HP (+8664 + 26.6%). Tank/Healer chuyên Perorodzilla. UE40 cộng +8.664 Max HP giúp trụ laser cực tốt.","Tier S · Striker · Tank (đạn xanh)","Ưu tiên: Trung bình–Cao (tối thiểu 1★) · UE50: Indoor S → SS · UE60: Không ưu tiên"],
 "Kazusa (Band)":[2,"DPS đạn đỏ đánh thường mạnh ở Set (FRR). UE40 nâng Passive+ tối ưu sát thương.","ATK / ATK SPD. DPS đạn đỏ đánh thường mạnh ở Set (FRR). UE40 nâng Passive+ tối ưu sát thương.","Tier S · Striker · Dealer (đạn đỏ)","Ưu tiên: Trung bình–Cao (Set FRR) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Kikyou (Swimsuit)":[2,"Special đặt võng buff Crit DMG. UE40 cộng +8.956 Max HP giúp võng sống đủ 24s kích hoạt buff.","Max HP (+8956 + 26.6%). Special đặt võng buff Crit DMG. UE40 cộng +8.956 Max HP giúp võng sống đủ 24s kích hoạt buff.","Tier S · Special · Support (đạn tím)","Ưu tiên: Trung bình–Cao (tối thiểu 1★) · UE50: Urban S → SS · UE60: Không ưu tiên"],
 "Koharu":[2,"Healer Striker hiếm vừa heal vừa gây damage. Đổi mảnh bằng xu TA lên UE40 không tốn Eligma.","ATK + Healing. Healer Striker hiếm vừa heal vừa gây damage. Đổi mảnh bằng xu TA lên UE40 không tốn Eligma.","Tier S · Striker · Healer (đạn đỏ)","Ưu tiên: Cao (đổi xu Total Assault) · UE50: Không cần UE50 (dư xu thì lên) · UE60: Không ưu tiên"],
 "Kotama":[1,"Chỉ cần 3★ mở SS buff ATK cả đội; có thể đổi xu TA lên UE30 lấy thêm stat chuyển.","ATK. Chỉ cần 3★ mở SS buff ATK cả đội; có thể đổi xu TA lên UE30 lấy thêm stat chuyển.","Tier S · Special · Support (đạn đỏ)","Ưu tiên: Thấp (đổi xu TA, không tốn Eligma) · UE50: Không cần · UE60: Không ưu tiên"],
 "Kotone":[1,"Tank tự hồi máu & nạp đạn. UE30 đủ HP trụ sân, tiết kiệm Eligma.","Max HP. Tank tự hồi máu & nạp đạn. UE30 đủ HP trụ sân, tiết kiệm Eligma.","Tier S · Striker · Tank (đạn đỏ)","Ưu tiên: Trung bình · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Kurumi":[1,"Tank tăng hồi cost rất mạnh + làm choáng. UE30 đủ trụ sân để phát huy skill.","Max HP / DEF. Tank tăng hồi cost rất mạnh + làm choáng. UE30 đủ trụ sân để phát huy skill.","Tier S · Striker · Tank (đạn đỏ)","Ưu tiên: Trung bình · UE50: Urban S → SS · UE60: Không ưu tiên"],
 "Maki":[3,"BS giảm DEF cực mạnh + tự gây damage cao ở Binah. Đổi mảnh bằng xu TA lên UE50.","ATK / ATK SPD. BS giảm DEF cực mạnh + tự gây damage cao ở Binah. Đổi mảnh bằng xu TA lên UE50.","Tier S · Striker · Dealer (đạn vàng)","Ưu tiên: Cao (đổi xu Total Assault) · UE50: Địa hình lên SS · UE60: Tùy chọn (xu TA)"],
 "Makoto":[0,"Special đạn vàng AoE rất niche; chỉ nên đầu tư nếu dư Eligma hoặc thiếu AoE Chesed.","ATK. Special đạn vàng AoE rất niche; chỉ nên đầu tư nếu dư Eligma hoặc thiếu AoE Chesed.","Tier S · Special · Dealer (đạn vàng)","Ưu tiên: Thấp (rất niche Chesed/JFD) · UE50: Không cần · UE60: Không ưu tiên"],
 "Makoto (Swimsuit)":[2,"DPS đạn xanh AoE + giảm DEF (Chesed GA, Perorodzilla). UE40 nâng Indoor S→SS.","Chỉ số tấn công. DPS đạn xanh AoE + giảm DEF (Chesed GA, Perorodzilla). UE40 nâng Indoor S→SS.","Tier S · Striker · Dealer (đạn xanh)","Ưu tiên: Trung bình–Cao (Chesed GA / Peroro) · UE50: Indoor S → SS · UE60: Không ưu tiên"],
 "Manami":[1,"Tank đạn tím tích damage + tự hồi HP. UE30 đủ dùng ở vai trò tank.","ATK + DEF. Tank đạn tím tích damage + tự hồi HP. UE30 đủ dùng ở vai trò tank.","Tier S · Striker · Tank (đạn tím)","Ưu tiên: Trung bình · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Midori (Maid)":[0,"đạn tím ST khá niche, hiệu suất Eligma thấp hơn hẳn Mika (Swimsuit); giữ 3★.","ATK / Crit. đạn tím ST khá niche, hiệu suất Eligma thấp hơn hẳn Mika (Swimsuit); giữ 3★.","Tier S · Striker · Dealer (đạn tím)","Ưu tiên: Thấp (tiết kiệm Eligma) · UE50: Không cần · UE60: Không ưu tiên"],
 "Mine":[1,"Tank lao vào gom địch + gắn debuff DEF/né. Giá trị chính ở debuff nên UE30 đủ dùng.","Max HP / DEF. Tank lao vào gom địch + gắn debuff DEF/né. Giá trị chính ở debuff nên UE30 đủ dùng.","Tier S · Striker · Tank (đạn đỏ)","Ưu tiên: Trung bình (lên 2★ nếu thiếu trụ) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Misaki (Swimsuit)":[2,"Carry chính Gregorius (EX vùng debuff). UE40 nâng Indoor S→SS + tăng sát thương.","Chỉ số tấn công. Carry chính Gregorius (EX vùng debuff). UE40 nâng Indoor S→SS + tăng sát thương.","Tier S · Special · Dealer (đạn đỏ)","Ưu tiên: Cao (carry Gregorius) · UE50: Indoor S → SS · UE60: Không ưu tiên"],
 "Mutsuki (New Year)":[2,"DPS đạn xanh AoE 2 cost (Goz, Perorodzilla). UE40 mở xuyên DEF giúp sát thương tăng vọt.","Xuyên DEF (DEF đạn vàng). DPS đạn xanh AoE 2 cost (Goz, Perorodzilla). UE40 mở xuyên DEF giúp sát thương tăng vọt.","Tier S · Striker · Dealer (đạn xanh)","Ưu tiên: Cao (lên 3★ nếu đua top) · UE50: Địa hình lên SS (tùy chọn) · UE60: Không ưu tiên"],
 "Nagusa (Swimsuit)":[2,"Support đạn đỏ. UE40 mở Buff Retention (+1900) + 26.6% ATK kéo dài buff cho đồng đội.","Buff Duration Extension (+1900) + ATK. Support đạn đỏ. UE40 mở Buff Retention (+1900) + 26.6% ATK kéo dài buff cho đồng đội.","Tier S · Striker · Support (đạn đỏ)","Ưu tiên: Cao (tối thiểu 3★) · UE50: Outdoor S → SS · UE60: Không ưu tiên"],
 "Niko":[1,"Buff damage EX + giải debuff chạy tốt từ 3★–UE30; không cần đầu tư cao.","ATK (hỗ trợ cháy). Buff damage EX + giải debuff chạy tốt từ 3★–UE30; không cần đầu tư cao.","Tier S · Striker · Support (đạn đỏ)","Ưu tiên: Thấp–Trung bình (3★ dùng được) · UE50: Urban S → SS · UE60: Không ưu tiên"],
 "Noa (Pajamas)":[2,"DPS đạn vàng chuyên trị Hovercraft (Focused Assault). UE40 là mốc chuẩn để đủ damage.","Chỉ số tấn công. DPS đạn vàng chuyên trị Hovercraft (Focused Assault). UE40 là mốc chuẩn để đủ damage.","Tier S · Striker · Dealer (đạn vàng)","Ưu tiên: Trung bình–Cao (Hovercraft) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Nozomi":[3,"Carry số 1 Tiphareth (FRR), mọi đòn chắc chắn chí mạng. UE40 cộng +3800 Crit DMG; UE50 nâng Indoor S→SS.","Crit DMG (+3800) + ATK 26.6%. Carry số 1 Tiphareth (FRR), mọi đòn chắc chắn chí mạng. UE40 cộng +3800 Crit DMG; UE50 nâng Indoor S→SS.","Tier S · Striker · Dealer (đạn tím)","Ưu tiên: Rất cao (carry Tiphareth) · UE50: Indoor S → SS · UE60: +10% hiệu quả khắc hệ"],
 "Rio (Armed)":[2,"DPS đạn đỏ đơn mục tiêu 4 cost + debuff tăng damage hiệu quả. UE40 tăng mạnh sát thương.","Crit DMG / ATK. DPS đạn đỏ đơn mục tiêu 4 cost + debuff tăng damage hiệu quả. UE40 tăng mạnh sát thương.","Tier S · Striker · Dealer (đạn đỏ)","Ưu tiên: Cao (lên 3★ nếu đua top) · UE50: Địa hình lên SS (tùy chọn) · UE60: Không ưu tiên"],
 "Sakurako (Pop Idol)":[2,"Buffer Crit cho đội Special (Geburah, Gregorius). UE40 mở Buff Retention (+1900) kéo dài uptime buff.","Buff Duration Extension (+1900) + ATK. Buffer Crit cho đội Special (Geburah, Gregorius). UE40 mở Buff Retention (+1900) kéo dài uptime buff.","Tier S · Striker · Support (đạn đỏ)","Ưu tiên: Cao (tối thiểu 3★) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Satsuki":[2,"Special DPS đạn đỏ đơn mục tiêu cho Geburah; cần UE40 để đủ ngưỡng sát thương.","ATK / Crit DMG. Special DPS đạn đỏ đơn mục tiêu cho Geburah; cần UE40 để đủ ngưỡng sát thương.","Tier S · Special · Dealer (đạn đỏ)","Ưu tiên: Trung bình (nếu dùng chính Geburah) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Sena (Casual)":[1,"Healer Kurokage hồi máu liên tục vùng rộng. UE30 đủ lượng heal, không cần UE50.","Healing. Healer Kurokage hồi máu liên tục vùng rộng. UE30 đủ lượng heal, không cần UE50.","Tier S · Striker · Healer (đạn tím)","Ưu tiên: Trung bình (Kurokage) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Shizuko (Swimsuit)":[1,"Học sinh event miễn phí; UE30 từ mảnh event đủ tạo khiên & dời đội ở Goz/ShiroKuro.","Healing / Shield. Học sinh event miễn phí; UE30 từ mảnh event đủ tạo khiên & dời đội ở Goz/ShiroKuro.","Tier S · Special · Support (đạn xanh)","Ưu tiên: Thấp (học sinh sự kiện miễn phí) · UE50: Không cần · UE60: Không ưu tiên"],
 "Shun":[2,"Top meta PvP (BS +3.8 cost đầu trận). UE40 tăng ATK bắn tỉa hàng sau.","ATK. Top meta PvP (BS +3.8 cost đầu trận). UE40 tăng ATK bắn tỉa hàng sau.","Tier S · Striker · Dealer (đạn đỏ)","Ưu tiên: Cao (chuyên PvP) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Toki":[1,"DPS đạn đỏ xuyên DEF (Hieronymus), nhưng hiện ít dùng; không nên tốn nhiều Eligma.","ATK. DPS đạn đỏ xuyên DEF (Hieronymus), nhưng hiện ít dùng; không nên tốn nhiều Eligma.","Tier S · Striker · Dealer (đạn đỏ)","Ưu tiên: Thấp (dễ bị D.Hina thay thế) · UE50: Không cần · UE60: Không ưu tiên"],
 "Tomoe (Qipao)":[0,"EX kéo 5 mục tiêu + buff/debuff ATK chạy tốt từ 3★; UE40 không có Buff Retention.","Max HP / DEF. EX kéo 5 mục tiêu + buff/debuff ATK chạy tốt từ 3★; UE40 không có Buff Retention.","Tier S · Special · Support (đạn xanh)","Ưu tiên: Thấp (tiết kiệm Eligma) · UE50: Không cần · UE60: Không ưu tiên"],
 "Tsubaki":[2,"Tank né tránh dùng mọi nơi, học sinh 2★ dễ lên sao. UE40 bằng mảnh farm giúp trụ vững ở PvP & Raid.","DEF / Max HP. Tank né tránh dùng mọi nơi, học sinh 2★ dễ lên sao. UE40 bằng mảnh farm giúp trụ vững ở PvP & Raid.","Tier S · Striker · Tank (đạn vàng)","Ưu tiên: Cao (dễ farm Hard / 2★) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Ui":[0,"EX giảm nửa cost hoạt động y hệt ở 3★; UE40 không có Buff Retention nên giữ 3★.","Crit Rate. EX giảm nửa cost hoạt động y hệt ở 3★; UE40 không có Buff Retention nên giữ 3★.","Tier S · Striker · Support (đạn đỏ)","Ưu tiên: Thấp (tiết kiệm Eligma) · UE50: Không cần · UE60: Không ưu tiên"],
 "Yakumo":[2,"EX gom 5 địch + choáng, BS buff Crit DMG. UE40 mở Buff Retention (+1900) kéo dài buff Crit DMG.","Buff Duration Extension (+1900) + CC Power. EX gom 5 địch + choáng, BS buff Crit DMG. UE40 mở Buff Retention (+1900) kéo dài buff Crit DMG.","Tier S · Special · Support (đạn đỏ)","Ưu tiên: Cao (Special; tối thiểu 3★) · UE50: Urban S → SS · UE60: Không ưu tiên"],
 "Yuuka (Pajamas)":[1,"Tank giảm DEF mạnh lên giáp đỏ. UE30 đủ trụ sân, không cần tốn nhiều Eligma.","Max HP / DEF. Tank giảm DEF mạnh lên giáp đỏ. UE30 đủ trụ sân, không cần tốn nhiều Eligma.","Tier S · Striker · Tank (đạn đỏ)","Ưu tiên: Trung bình · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Yuuka (Track)":[2,"Tank dời đội + khiên dày (Goz, ShiroKuro). UE30–UE40 tăng HP/khiên trụ vững ở Torment.","Max HP / DEF. Tank dời đội + khiên dày (Goz, ShiroKuro). UE30–UE40 tăng HP/khiên trụ vững ở Torment.","Tier S · Striker · Tank (đạn xanh)","Ưu tiên: Trung bình–Cao (tối thiểu 1★) · UE50: Không cần UE50 · UE60: Không ưu tiên"],
 "Yuzu (Armed)":[0,"Special giảm 50% cost EX 3 lần + giảm kháng Crit; cơ chế hỗ trợ chạy chuẩn từ 3★.","Max HP / ATK. Special giảm 50% cost EX 3 lần + giảm kháng Crit; cơ chế hỗ trợ chạy chuẩn từ 3★.","Tier S · Special · Support (đạn xanh)","Ưu tiên: Thấp (tiết kiệm Eligma) · UE50: Không cần · UE60: Không ưu tiên"]};
// eleph / eligma / million credit per step (Game8 UE 4★ page; eligma = buying from an untouched shop, real price depends on purchases)
const UEC=[null,null,[120,600,1],[180,900,1.5],[200,1000,2]];
function ueBlock(n){const p=UEP[n];if(!p)return '';const [t,v,u2,use,cmp]=p,own=n in OWN,u=own?OWN[n]:0;
 let need;
 if(own&&u>=t)need=`Bạn đang UE ${u}★, đã đủ mốc này.`;
 else{let e=0,g=0,c=0;for(let k=Math.max(u,1)+1;k<=t;k++){e+=UEC[k][0];g+=UEC[k][1];c+=UEC[k][2];}
  need=(own?(u?`Bạn đang UE ${u}★.`:'Bạn chưa mở UE (cần học sinh 5★).'):'Bạn chưa có em này.')
   +(e?` Từ UE ${Math.max(u,1)}★ lên ${t}★ cần ${e} Eleph (khoảng ${g.toLocaleString('vi-VN')} Eligma) và ${String(c).replace('.',',')} triệu credit.`:'');}
 return `<div class="uep"><h5>UE nên lên mấy sao · Schale Report đối chiếu 06/12/2026</h5>
<p class="uep-t"><b>Chốt: UE ${t}★</b> · ${v}</p><p class="uep-n">${need}</p>
<ul><li><b>UE 2★ làm gì (đọc skill):</b> ${u2}</li><li><b>Top 20.000 JP có mang đi raid không:</b> ${use}</li><li><b>Đối chiếu nguồn:</b> ${cmp}</li></ul>
<p class="uep-s">Mốc chung: UE 2★ nâng ES thành ES+, UE 3★ nâng 1 địa hình, UE 4★ cho Striker +10% hiệu quả hệ đạn của mình, cho Special +0,5 cost tối đa. Tỉ lệ dùng tính trên 10 mùa raid JP 07–11/2026; bảng UE 4★ cập nhật 23/07/2026.</p></div>`;}
// the popup body = Game8 growth part + this block (only students in UEP get it)
{const gb=growBody;growBody=function(n){return gb(n)+ueBlock(n);};}
function grow2(n,u){const [s,e,ue,x,id]=G2[n];
 const eq=e?e.map((k,i)=>`<div class="grw"><span>Ô ${i+1} · <b>${EQ[k][0]}</b> <small>${EQ[k][1]}</small></span><span class="lv p0">nâng đều</span></div>`).join('')
  :`<p class="gnote">Trang JP chưa ghi loại trang bị cho học sinh này.</p>`;
 // s = null: Game8 gives no skill order for this student, so only the equipment part is shown
 const why=`${s?`Skill: <b>${skLine(s)}</b>.`:'Chưa có thứ tự nâng skill.'}${x?' '+x:''}${e?` Trang bị: ${e.map(k=>EQ[k][0]).join(', ')}; nguồn chưa xếp ô nào trước, nên nâng đều cả 3 ô.`:''}`;
 return `<p class="gwhy">${why}</p>${s?`<h5>Skill · nâng theo số thứ tự</h5>${skRows(s,u,n)}`:''}<h5>Trang bị (Equipment)</h5>${eq}
  <p class="gnote">Bảng JP khuyên UE: <b>${ue}</b>; bạn ${u===undefined?'chưa có em này':u>0?`đang UE ${u}★`:'đang chưa mở UE'}.</p>
  <p class="gnote">Chưa có trong bảng tổng hợp: dữ liệu JP cập nhật 10–11/2026.</p>`;}
document.querySelectorAll('#tier .scard').forEach(el=>{const n=fBase(NAMEOF[el.dataset.n]);
 if(GROW[n]||G2[n])el.querySelector('.ph').insertAdjacentHTML('beforeend','<span class="gico" title="Có thứ tự nâng skill & trang bị">🛠</span>');});
document.getElementById('ttabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 document.querySelectorAll('#ttabs button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b);});
 document.querySelectorAll('#tier .tier').forEach((t,i)=>t.style.display=b.dataset.t==='all'||+b.dataset.t===i?'':'none');
 applyFilter();}); /* allstu1b: a tier tab can hide every match — refresh #stuEmpty */
const GM=document.getElementById('gm');
// every student name the report knows: roster + banner students, longest first so "Hina (Dress)" wins over "Hina"
const STU=[...new Set([...Object.keys(OWN),...Object.keys(BANOF)])].sort((a,b)=>b.length-a.length);
const reEsc=s=>s.replace(/[.*+?^$()|[\]\\{}]/g,'\\$&');
const STUSRC='(?<![\\p{L}\\p{N}])(?:'+STU.map(reEsc).join('|')+')(?![\\p{L}\\p{N}])';
const STU1=new RegExp(STUSRC,'u');
function stuOf(t){let el=t.closest('[data-stu]');if(el)return el.dataset.stu;
 el=t.closest('#tier [data-n]');if(el)return NAMEOF[el.dataset.n];
 el=t.closest('.chip,.nm,.calc-row');if(el){const m=el.textContent.match(STU1);return m&&m[0];}
 return null;}
const setGT=t=>{document.querySelector('#gm .gbox').dataset.t=t;
 document.querySelectorAll('#gtabs button[data-t]').forEach(x=>{x.classList.toggle('on',x.dataset.t===t);x.setAttribute('aria-pressed',x.dataset.t===t);});document.querySelector('#gm .gpane').scrollTop=0;
 skHideTip();if(t==='skill')renderSkillTab();};
document.getElementById('gtabs').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(b)setGT(b.dataset.t);});
// por2: the student sheet portrait uses the same per-form file as the cards (Hoshino (Armed) Tank / Dealer), falls back to the
// shared file once, then hides itself
// hdr1 (23/12/2026): header direction A anchors. Default portrait (height 165%, right -3%, top -8%) puts the face
// in the right safe zone for 262/283 students; these 21 exceptions were measured by matching each student's
// avatar (Avatar_Collection, cut from the same portrait art) into Portrait_Full with SIFT (scripts/match_avatar.py).
// Values: [right%, top%] phone 430x250, then [right%, top%] PC 940x300. New student: run the script, add a row
// here only if it classifies as exception.
const PORANCH={"Nagisa (Swimsuit)":[-3,-3,-2,-3],"Aris (Armed)":[-39.6,-4.1,-10.5,-4.1],"Kei":[-45.3,0.5,-13.6,0.5],"Iori":[-21.6,-10.0,-0.6,-10.0],"Chinatsu (Hot Spring)":[-29.0,-6.3,-4.7,-6.3],"Ayane (Swimsuit)":[-30.2,2.4,-5.3,2.4],"Karin (School)":[-25.5,4.1,-2.7,4.1],"Hasumi (Track)":[-29.9,1.2,-5.1,1.2],"Mutsuki":[-21.9,-17.3,-0.7,-17.3],"Hina":[-52.4,-11.3,-17.5,-11.3],"Hasumi":[-23.7,1.3,-1.8,1.3],"Mashiro":[3.2,-30.5,13.0,-30.5],"Nonomi (Swimsuit)":[-30.9,1.2,-5.7,1.2],"Mimori (Swimsuit)":[-35.9,-24.6,-8.4,-24.6],"Yukari":[-30.7,-1.9,-5.6,-1.9],"Saori (Dress)":[-24.0,3.6,-1.9,3.6],"Shiroko (Cycling)":[-20.7,-1.5,-0.1,-1.5],"Yukari (Swimsuit)":[-22.2,-2.3,-0.9,-2.3],"Tsurugi (Swimsuit)":[-20.7,-10.4,-0.1,-10.4],"Azusa (Swimsuit)":[-15.5,-31.1,2.8,-31.1],"Izuna (Swimsuit)":[-24.8,-1.7,-2.3,-1.7],"Hanae (Christmas)":[-20.4,0.2,0.1,0.2]};
function openStu(n){const gp=document.getElementById('gpor');gp.style.display='';gp.dataset.f=PORF[n]?avFile(n):'';
 const pa=PORANCH[fBase(n)];gp.style.setProperty('--pr',pa?pa[0]+'%':'-3%');gp.style.setProperty('--pt',pa?pa[1]+'%':'-8%');gp.style.setProperty('--prpc',pa?pa[2]+'%':'-2%');gp.style.setProperty('--ptpc',pa?pa[3]+'%':'-8%');
 gp.onerror=()=>{const f=gp.dataset.f;if(f){gp.dataset.f='';gp.src=`Portrait_Full/${f}.webp`;}else gp.style.display='none';};
 gp.src=`Portrait_Full/${porFile(n)}.webp`;
 // the portrait stands in the room of the screen the sheet was opened from (its background picture)
 const sc=document.querySelector('.screen.on');GM.style.setProperty('--room',sc?getComputedStyle(sc).backgroundImage:'none');
 document.getElementById('gmt').textContent=n;const b=fBase(n);document.getElementById('gstar').innerHTML=starHTML(b);document.getElementById('gwep').innerHTML=wepHTML(n);
 const meta=metaInfo(n);document.getElementById('gtMeta').hidden=!meta;
 SK.name=n;SK.form=n.includes('· Tank')?'Tank':n.includes('· Dealer')||n==='Hoshino (Armed)'?'Dealer':'';SK.lv={};SK.plus=false;SK.gear=false;skHideTip();
 document.getElementById('gmb').innerHTML=`<div class="gp-info">${stuInfo(n)}${uePick(b)}</div><div class="gp-skill"></div><div class="gp-grow">${growBody(b)}</div><div class="gp-meta">${meta}</div>`;
 setGT('info');GM.classList.add('on');}
document.addEventListener('click',e=>{const t=e.target;
 if(t.closest('.bl')){GM.classList.remove('on');return;}
 if(t.closest('#gm')){if(t===GM||t.closest('#gmx'))GM.classList.remove('on');return;}
 if(t.closest('a,button,input,textarea,select,#aro'))return;
 const n=stuOf(t);if(n)openStu(n);});
// fallback only: the bottom-sheet block below catches Esc first (capture phase) and slides the sheet away
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&GM.classList.contains('on'))GM._animClose?GM._animClose():GM.classList.remove('on');});
// save a new UE level, then reload so every section recomputes from one roster
const saveRoster=m=>{if(!LS.set('ba_ue',m)){alert('Trình duyệt đang chặn lưu dữ liệu, nên mốc UE không được lưu.');return;}
 try{sessionStorage.setItem('ba_y',String(scrollY))}catch(e){}location.reload();};
document.getElementById('gmb').addEventListener('click',e=>{const b=e.target.closest('.uepick button');if(!b)return;
 ueChange(b.parentElement.dataset.n,+b.dataset.ue,b);});
try{const y=sessionStorage.getItem('ba_y');if(y!==null){sessionStorage.removeItem('ba_y');addEventListener('load',()=>scrollTo(0,+y));}}catch(e){}
// a link inside the student sheet (e.g. "sửa trong Roster") opens another screen: the sheet must not stay on top of it
addEventListener('hashchange',()=>GM.classList.remove('on'));

// ===== ski4: student sheet "Kỹ năng" tab (full skill cards from data/skills.js, lazy-loaded) =====
const SK={name:'',form:'',lv:{},plus:false,gear:false,cards:[],loadP:null};
const skEsc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const skKey=()=>SK.form?`Hoshino (Armed) · ${SK.form}`:SK.name;
function skLoad(){if(window.SKILL_DATA)return Promise.resolve();
 if(!SK.loadP)SK.loadP=new Promise((res,rej)=>{const s=document.createElement('script');
  s.src='data/skills.js?d=20261224-im2';s.onload=()=>window.SKILL_DATA?res():rej(new Error('empty'));
  s.onerror=()=>{SK.loadP=null;s.remove();rej(new Error('load'));};document.head.appendChild(s);});
 return SK.loadP;}
// Parameters are not always plain numbers (DESIGN §21): seconds, multipliers, English fragments from SchaleDB.
function skParam(v){let s=String(v);
 s=s.replace(/<([a-z]):([^>]+)>/g,'[[$1:$2]]');
 s=s.replace(/^\s*and increasing their \[\[b:ATK\]\] by ([\d.]+)% for (\d+)s$/i,', đồng thời tăng [[b:ATK|ATK]] thêm $1% trong $2 giây');
 s=s.replace(/^\s*and increases \[\[b:AttackSpeed\]\] by ([\d.]+)% for (\d+)s$/i,', đồng thời tăng [[b:AttackSpeed|tốc độ đánh]] thêm $1% trong $2 giây');
 s=s.replace(/^and \[\[d:AttackSpeed\]\] by ([\d.]+)%\s*$/i,'và [[d:AttackSpeed|tốc độ đánh]] đi $1% ');
 s=s.replace(/^\s*and multiplies the area of effect radius of normal attacks by ([\d.]+)&times;$/i,', đồng thời nhân bán kính vùng đòn đánh thường lên $1 lần');
 s=s.replace(/^\s*and removes 1 debuff( from them)?$/i,', đồng thời gỡ 1 hiệu ứng bất lợi');
 s=s.replace(/^\s*and inflicts \[\[c:Stunned\]\] for ([\d.]+)s(\.)?$/i,', đồng thời gây [[c:Stunned|choáng]] trong $1 giây$2');
 s=s.replace(/^\s*and inflicting \[\[c:Provoke\]\] for (\d+)s$/i,', đồng thời gây [[c:Provoke|khiêu khích]] trong $1 giây');
 s=s.replace(/^plus ([\d.]+)% of Shimiko's Max HP\s*$/i,'cộng thêm $1% HP tối đa của Shimiko ');
 s=s.replace(/^\s*and \[\[d:Dodge\]\]$/i,' và [[d:Dodge|né tránh]]');
 s=s.replace(/^, \[\[d:Dodge\]\] and \[\[d:HIT\]\]$/i,', [[d:Dodge|né tránh]] và [[d:HIT|chính xác]]');
 const words={one:'1',two:'2',once:'1 lần',twice:'2 lần','1 debuff':'1 hiệu ứng bất lợi','2 debuffs':'2 hiệu ứng bất lợi','3 debuffs':'3 hiệu ứng bất lợi','1 stack':'1 tầng','2 stacks':'2 tầng'};
 if(words[s])return words[s];
 s=s.replace(/^([\d.]+)s$/,'$1 giây').replace(/&times;/g,'×');
 return s;}
function skDesc(skill,lv){let d=skill.d||'';
 d=d.replace(/<\?(\d+)>/g,(m,n)=>{const arr=(skill.p||[])[+n-1];return arr?'\u0001'+skParam(arr[Math.min(lv,arr.length)-1])+'\u0002':m;});
 d=skEsc(d).replace(/&lt;(\/?[bi])&gt;/g,'<$1>').replace(/&lt;b class=&#39;(ba-col-[a-z]+)&#39;&gt;/g,'<b class="$1">')
  .replace(/&lt;kb:1&gt;/g,'nhất định').replace(/&amp;times;/g,'×').replace(/\n/g,'<br>');
 d=d.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,key,label)=>{const t=window.SKILL_DATA.terms[key];
  const lab=label||(t&&t.label)||key.split(':').pop();
  if(!t)return `<span class="sk-num">${lab}</span>`;
  const img=t.icon?`<img src="Icons/status/${t.icon}" alt="" loading="lazy" onerror="this.remove()">`:'';
  return `<button type="button" class="sk-term ${t.cls}${t.icon?'':' noicon'}" data-term="${skEsc(key)}" aria-label="${skEsc(t.title)}">${img}${lab}</button>`;});
 d=d.replace(/\u0001([^\u0002]*)\u0002/g,(m,v)=>v.includes('<button')?v:`<span class="sk-num">${v}</span>`);
 return d.replace(/(\d)\.(\d)/g,'$1,$2');}
function skChips(skill,lv){const c=[];
 if(skill.cost)c.push(`Cost ${skill.cost[Math.min(lv,skill.cost.length)-1]}`);
 if(skill.range)c.push(`Tầm ${skill.range}`);
 for(const r of skill.radius||[]){if(r.Type==='Circle')c.push(`Phạm vi tròn · bán kính ${r.Radius}`);
  else if(r.Type==='Obb')c.push('Phạm vi đường thẳng');
  else if(r.Type==='Bounce')c.push(`Đạn nảy · bán kính ${r.Radius}`);
  else if(r.Type==='Donut')c.push('Phạm vi vành khuyên');
  else if(r.Type==='Fan')c.push('Phạm vi hình quạt');}
 return c.map(x=>`<span class="sk-chip">${x}</span>`).join('');}
function skNormal(e){const n=e.normal;
 if(!n)return{type:'Normal Attack',title:'Không có đòn đánh thường',plain:true,icon:'Icons/badge/rp-attack.png',html:'Học sinh này <b>không có đòn đánh thường</b> — đứng hàng sau hỗ trợ đội bằng kỹ năng thay vì tự bắn. Đây không phải thiếu dữ liệu.',chips:''};
 const hits=n.hits||[],per=hits.map(h=>+(h/100).toFixed(1)),tot=+(hits.reduce((a,b)=>a+b,0)/100).toFixed(1);
 const fmt=v=>String(v).replace('.',',');
 const auto=hits.length>1?`Bắn ${hits.length} viên, mỗi viên gây ${fmt(per[0])}% sát thương (tổng ${fmt(tot)}%) lên 1 địch.`
  :`Gây ${fmt(tot)}% sát thương lên 1 địch.`;
 const html=n.d?skDesc({d:n.d},1):`${auto} Băng đạn ${n.ammo} phát, hết đạn tự nạp lại rồi bắn tiếp. Đây là đòn tự động: không tốn cost và không có cấp để nâng.`;
 return{type:'Normal Attack · tự động',title:'Đòn đánh thường',plain:true,icon:'Icons/badge/rp-attack.png',html,
  chips:[hits.length>1?`${hits.length} hit`:'1 hit',`Băng đạn ${n.ammo}`,n.range?`Tầm ${n.range}`:''].filter(Boolean).map(x=>`<span class="sk-chip">${x}</span>`).join('')};}
function skCards(e){const cards=[{id:'normal',...skNormal(e)}];
 const add=(id,type,skill,lvKey,extra)=>{if(skill)cards.push({id,type,skill,lvKey,max:skill.max,...extra});};
 const addX=(parentId,parentType,skill,lvKey)=>{(skill&&skill.x||[]).forEach((x,i)=>{
  // form-2 with the parent's level count follows the parent slider; the no-cost 10-value aura
  // (summon aura / Iron Defense) gets its own Lv1–10 slider instead of inventing a parent level
  const own=x.max!==(skill.max||0);
  cards.push({id:parentId+'x'+i,type:parentType+' · dạng 2',skill:x,lvKey:own?parentId+'x'+i:lvKey,max:x.max,
   note:own?'Hiệu ứng dạng 2 không tốn cost; kéo cấp để xem số theo từng cấp.':`Số liệu theo cấp ${parentType.includes('EX')?'EX':'Basic'} ở thẻ trên.`});});};
 add('ex','Kỹ năng EX',e.ex,'ex');addX('ex','Kỹ năng EX',e.ex,'ex');
 for(const sm of e.summons||[])for(const s of sm.skills)
  cards.push({id:'sum'+sm.id+'-'+s.n,type:`Kỹ năng của ${sm.name}`,skill:s,lvKey:'ex',max:s.max,note:'Số liệu theo cấp EX của người triệu hồi ở thẻ trên.'});
 add('basic','Kỹ năng Basic',SK.gear&&e.gear?e.gear:e.basic,'basic',
  e.gear?{toggle:{kind:'gear',labels:['Basic thường','Basic+ · trang bị yêu thích'],on:SK.gear?1:0},
   alt:{skill:SK.gear?e.basic:e.gear,type:'Kỹ năng Basic'}}:null);
 addX('basic','Kỹ năng Basic',SK.gear&&e.gear?e.gear:e.basic,'basic');
 add('es','Kỹ năng Enhanced',SK.plus?e.esplus:e.es,'es',
  {toggle:{kind:'plus',labels:['ES','ES+ · UE 2★'],on:SK.plus?1:0},
   alt:{skill:SK.plus?e.es:e.esplus,type:'Kỹ năng Enhanced'+(SK.plus?' · ES':' · ES+')}});
 add('sub','Kỹ năng Sub',e.sub,'sub');
 return cards;}
function skLevel(card){if(!card.max)return 1;return Math.min(card.max,SK.lv[card.lvKey]||card.max);}
function skCardHTML(card,i){const s=card.skill,lv=skLevel(card);
 const icon=s&&s.icon?`<span class="sk-ic"><img src="Icons/skill/${s.icon}" alt="" loading="lazy"></span>`
  :`<span class="sk-ic plain"><img src="${card.icon||'Icons/game/Type_Attack.png'}" alt="" loading="lazy"></span>`;
 const tog=card.toggle?`<span class="sk-seg" role="group" aria-label="Chuyển biến thể kỹ năng">${card.toggle.labels.map((l,j)=>
  `<button type="button" data-sk-tog="${card.toggle.kind}" data-v="${j}" aria-pressed="${card.toggle.on===j}"><span class="tlab">${l}</span></button>`).join('')}</span>`:'';
 const lvl=card.max&&card.lvKey===card.id||card.max&&['ex','basic','es','sub'].includes(card.id)
  ?`<div class="sk-lvl"><button type="button" class="sk-step" data-sk-step="-1" aria-label="Giảm cấp" ${lv<=1?'disabled':''}>−</button>
     <input type="range" min="1" max="${card.max}" step="1" value="${lv}" data-sk-range aria-label="Cấp kỹ năng">
     <button type="button" class="sk-step" data-sk-step="1" aria-label="Tăng cấp" ${lv>=card.max?'disabled':''}>+</button>
     <span class="sk-lvlab">Lv ${lv} / ${card.max}</span></div>`:'';
 return `<article class="sk-card${card.toggle?' sk-tog':''}" data-card="${i}"><div class="sk-head">${icon}
  <div class="sk-ttl"><h5>${skEsc(card.title||s.n)}</h5><div class="sk-type">${card.type}${card.id==='es'?(SK.plus?' · ES+':' · ES'):''}</div></div>${tog}</div>
  <div class="sk-chips">${card.chips!==undefined?card.chips:skChips(s,lv)}</div>
  <p class="sk-desc">${card.html!==undefined?card.html:skDesc(s,lv)}</p>
  ${card.note?`<p class="sk-note">${card.note}</p>`:''}${lvl}</article>`;}

/* card1: variant cards reserve the tallest variant's title/chips/description
   so switching ES<->ES+ or Basic<->Basic+ never moves the segment bar, the
   level slider or the cards below (Sensei's hard rule 29/12/2026). Gear
   descriptions can run 300+ chars longer than Basic; Sensei chose the blank
   lines in plain Basic over a card that grows (29/12/2026). */
function skReserve(){SK.cards.forEach((card,i)=>{if(!card.toggle||!card.alt)return;
 const el=document.querySelector(`#gmb .sk-card[data-card="${i}"]`);if(!el)return;
 const lv=skLevel(card),lvls=[...new Set([1,lv,card.max||1])];
 const keep=(node,htmls)=>{if(!node)return;const cur=node.innerHTML;let h=0;
  node.style.minHeight=''; /* card1: measure content, not the old reserve;
   WebKit keeps the stale box height until display toggles, so force it */
  const disp=node.style.display,tr=node.style.transition;
  node.style.transition='none'; /* reserve must not animate (calc-size) */
  node.style.display='none';void node.offsetHeight;node.style.display=disp;
  for(const html of htmls){node.innerHTML=html;void node.offsetHeight;
   h=Math.max(h,node.getBoundingClientRect().height);}
  node.innerHTML=cur;node.style.minHeight=h?h+'px':'';
  void node.offsetHeight;node.style.transition=tr;};
 keep(el.querySelector('h5'),[skEsc(card.skill.n),skEsc(card.alt.skill.n)]);
 const type=card.type+(card.id==='es'?(SK.plus?' · ES+':' · ES'):'');
 keep(el.querySelector('.sk-type'),[type,card.alt.type]);
 const chips=el.querySelector('.sk-chips');
 keep(chips,lvls.flatMap(l=>[skChips(card.skill,l),skChips(card.alt.skill,l)]));
 if(chips)chips.style.display=chips.style.minHeight?'flex':'';
 keep(el.querySelector('.sk-desc'),lvls.flatMap(l=>[skDesc(card.skill,l),skDesc(card.alt.skill,l)]));});}
function skPaint(){const pane=document.querySelector('#gmb .gp-skill');if(!pane)return;
 const e=window.SKILL_DATA.students[skKey()]||window.SKILL_DATA.students[SK.name];
 if(!e){pane.dataset.ammo=(STAT[fBase(SK.name)]||{}).a||'';pane.innerHTML='<p class="sk-state">Chưa có dữ liệu kỹ năng cho học sinh này.</p>';return;}
 SK.cards=skCards(e);pane.dataset.ammo=(STAT[fBase(SK.name)]||{}).a||''; // ski5: icon tile colour follows the student's ammo type
 const form=/^Hoshino \(Armed\)/.test(SK.name)?`<div class="sk-form"><span>Dạng chiến đấu:</span><span class="sk-seg" role="group" aria-label="Dạng Hoshino (Armed)">
  ${['Tank','Dealer'].map(f=>`<button type="button" data-sk-form="${f}" aria-pressed="${SK.form===f}"><span class="tlab">${f}</span></button>`).join('')}</span></div>`:'';
 pane.innerHTML=`${form}<div class="sk-bar"><span>Số liệu theo <b>cấp đang chọn</b> · mặc định cấp tối đa · chạm thuật ngữ gạch chân để xem giải thích</span>
  <button type="button" class="sk-all" data-sk-all="1">Tất cả Lv1</button>
  <button type="button" class="sk-all" data-sk-all="max">Tất cả tối đa</button></div>
  <div class="sk-list">${SK.cards.map(skCardHTML).join('')}</div>
  <p class="sk-src">Dữ liệu kỹ năng: dữ liệu JP (${window.SKILL_DATA.date.split('-').reverse().join('/')}), dịch tiếng Việt bởi Schale Report.</p>`;
 pane.querySelectorAll('[data-sk-range]').forEach(r=>skTrack(r));skReserve();
 /* card1: first paint can measure while the sheet/font is still settling
    (WebKit reserved a 2-line title that fits 1 line once settled) */
 requestAnimationFrame(()=>requestAnimationFrame(skReserve));setTimeout(skReserve,480);
 if(document.fonts&&document.fonts.load)document.fonts.load('800 17px "Nunito Sans"').then(()=>skReserve()).catch(()=>{});}
function skTrack(r){const pct=r.max<=1?100:(r.value-1)/(r.max-1)*100;
 r.style.setProperty('--track',`linear-gradient(90deg,var(--btn-on) ${pct}%,var(--line) ${pct}%)`);}
function skRepaintLv(lvKey){SK.cards.forEach((card,i)=>{if(card.lvKey!==lvKey)return;
 const el=document.querySelector(`#gmb .sk-card[data-card="${i}"]`);if(!el)return;const lv=skLevel(card);
 if(card.skill){el.querySelector('.sk-desc').innerHTML=skDesc(card.skill,lv);
  el.querySelector('.sk-chips').innerHTML=skChips(card.skill,lv);}
 const r=el.querySelector('[data-sk-range]');
 if(r){r.value=lv;skTrack(r);el.querySelector('.sk-lvlab').textContent=`Lv ${lv} / ${card.max}`;
  el.querySelectorAll('[data-sk-step]').forEach(b=>b.disabled=+b.dataset.skStep<0?lv<=1:lv>=card.max);}});}
function renderSkillTab(){const pane=document.querySelector('#gmb .gp-skill');if(!pane)return;
 if(window.SKILL_DATA){skPaint();return;}
 pane.innerHTML='<p class="sk-state" role="status">Đang tải dữ liệu kỹ năng…</p>';
 const name=SK.name;
 skLoad().then(()=>{if(SK.name===name&&document.querySelector('#gm .gbox').dataset.t==='skill')skPaint();})
 .catch(()=>{if(SK.name===name)pane.innerHTML=`<p class="sk-state">Không tải được dữ liệu kỹ năng. Kiểm tra mạng rồi thử lại.</p>
  <button type="button" class="sk-all" data-sk-retry>Thử lại</button>`;});}
// term tooltip: hover on desktop, tap/focus on touch; one shared box, clamped to the viewport
function skTip(){let t=document.getElementById('sktip');
 if(!t){t=document.createElement('div');t.id='sktip';t.setAttribute('role','tooltip');document.body.appendChild(t);}return t;}
function skShowTip(btn){const term=btn.dataset.term.startsWith('ban:')?BANTERM[btn.dataset.term.slice(4)]
 :window.SKILL_DATA&&window.SKILL_DATA.terms[btn.dataset.term];if(!term)return;
 const t=skTip();t.innerHTML=`<div class="sk-tip-h">${term.icon?`<img src="Icons/status/${term.icon}" alt="" onerror="this.remove()">`:''}<b>${skEsc(term.title)}</b></div><div>${skEsc(term.tip)}</div>`;
 /* hl1b: banner terms clamp inside the card AND the viewport — width first
    (min(300, card−24, viewport−24) like the tag tooltips), then left between
    both edges, so a ≤360px screen never pushes the box out of the card */
 const card=btn.closest('#bcard'),cr=card&&card.getBoundingClientRect();
 t.style.width=cr?Math.min(300,cr.width-24,innerWidth-24)+'px':'';
 t.classList.add('show');const r=btn.getBoundingClientRect(),w=t.offsetWidth,h=t.offsetHeight;
 const lo=cr?Math.max(8,cr.left+12):8,hi=cr?Math.min(innerWidth-w-8,cr.right-12-w):innerWidth-w-8;
 const left=Math.max(lo,Math.min(r.left,Math.max(lo,hi))),above=r.top-h-8>8;
 t.style.left=left+'px';t.classList.toggle('below',!above);
 t.style.setProperty('--skax',Math.max(14,Math.min(r.left+r.width/2-left,w-14))+'px');
 t.style.top=(above?r.top-h-8:Math.min(r.bottom+8,innerHeight-h-8))+'px';t.dataset.for=btn.dataset.term;t.dataset.at=Date.now();}
function skHideTip(){const t=document.getElementById('sktip');if(t){t.classList.remove('show');delete t.dataset.for;}}
/* hl1: term tooltip hosts are the student sheet and the banner card, one shared behaviour */
const skHosts=[document.getElementById('gmb'),document.getElementById('bcard')];
skHosts.forEach(host=>host.addEventListener('click',e=>{
 const term=e.target.closest('.sk-term');if(!term)return;
 const t=skTip();const justShown=Date.now()-(+t.dataset.at||0)<600; // touch fires hover+focus+click together: don't let the click undo the show
 t.classList.contains('show')&&t.dataset.for===term.dataset.term&&!justShown?skHideTip():skShowTip(term);}));
document.getElementById('gmb').addEventListener('click',e=>{
 const all=e.target.closest('[data-sk-all]');
 if(all){for(const c of SK.cards)if(c.max)SK.lv[c.lvKey]=all.dataset.skAll==='max'?c.max:1;
  [...new Set(SK.cards.map(c=>c.lvKey))].forEach(skRepaintLv);return;}
 const step=e.target.closest('[data-sk-step]');
 if(step){const card=SK.cards[+step.closest('.sk-card').dataset.card];
  SK.lv[card.lvKey]=Math.max(1,Math.min(card.max,skLevel(card)+ +step.dataset.skStep));skRepaintLv(card.lvKey);return;}
 const tog=e.target.closest('[data-sk-tog]');
 if(tog){if(tog.dataset.skTog==='plus')SK.plus=tog.dataset.v==='1';else SK.gear=tog.dataset.v==='1';
  const st=document.querySelector('#gm .gpane').scrollTop;skPaint();document.querySelector('#gm .gpane').scrollTop=st;
  const again=document.querySelector(`#gmb [data-sk-tog="${tog.dataset.skTog}"][data-v="${tog.dataset.v}"]`);
  if(again)again.focus({preventScroll:true});return;}
 const form=e.target.closest('[data-sk-form]');
 if(form&&form.dataset.skForm!==SK.form){SK.form=form.dataset.skForm;SK.lv={};
  const key=skKey(),gp=document.getElementById('gpor');gp.style.display='';gp.dataset.f=avFile(key);
  gp.src=`Portrait_Full/${porFile(key)}.webp`;document.getElementById('gmt').textContent=key;
  document.querySelector('#gm .gpane').scrollTop=0;skPaint();
  const again=document.querySelector(`#gmb [data-sk-form="${form.dataset.skForm}"]`);
  if(again)again.focus({preventScroll:true});return;}
 if(e.target.closest('[data-sk-retry]'))renderSkillTab();});
document.getElementById('gmb').addEventListener('input',e=>{const r=e.target.closest('[data-sk-range]');if(!r)return;
 const card=SK.cards[+r.closest('.sk-card').dataset.card];SK.lv[card.lvKey]=+r.value;skRepaintLv(card.lvKey);});
const skHover=matchMedia('(hover:hover) and (pointer:fine)'); // touch taps also fire synthetic mouse events; hover only for a real mouse
let skInT=0,skOutT=0;
skHosts.forEach(host=>{
 host.addEventListener('mouseover',e=>{const t=e.target.closest('.sk-term');if(!t||!skHover.matches)return;
  clearTimeout(skOutT);clearTimeout(skInT);
  if(document.body.classList.contains('tip-warm'))skShowTip(t);else skInT=setTimeout(()=>skShowTip(t),350);});
 host.addEventListener('mouseout',e=>{const t=e.target.closest('.sk-term');
  if(!skHover.matches||!t||t.contains(e.relatedTarget))return;
  clearTimeout(skInT);clearTimeout(skOutT);skOutT=setTimeout(skHideTip,100);});
 host.addEventListener('focusin',e=>{const t=e.target.closest('.sk-term');if(t)skShowTip(t);});
 host.addEventListener('focusout',e=>{if(e.target.closest('.sk-term'))skHideTip();});});
[document.querySelector('#gm .gpane'),document.querySelector('#s-banner .pane')].forEach(p=>p&&p.addEventListener('scroll',()=>{const t=document.getElementById('sktip');
 if(t&&t.classList.contains('show')&&Date.now()-(+t.dataset.at||0)>600)skHideTip();},{passive:true}));
addEventListener('resize',()=>{skHideTip();skReserve();
 /* card1b: re-measure once the new layout settles, like skPaint does —
    a single pass at the breakpoint can reserve a fraction short */
 requestAnimationFrame(()=>requestAnimationFrame(skReserve));setTimeout(skReserve,480);});
addEventListener('keydown',e=>{if(e.key==='Escape')skHideTip();});


// ===== ROSTER screen (#roster): edit owned / stars / UE / level / skills of every student (RALL), then Save = reload =====
// D = the working copy (one entry per student, every field filled); only Save / Import write it to the browser.
(function(){const L=document.getElementById('rlist');if(!L)return;
 const TN=['SS+','SS','S','A','B–C'],D={},dirty=new Set();
 // gr1 (owner 08/12/2026): 3 gear tiers per student (0 = not entered, T1-T10), saved apart in localStorage 'ba_gear' {name:[t,t,t]}.
 // window.GEAR = the saved tiers, for the coming "Kế hoạch Đầu tư". Roster rows label the two groups: SKILL (EX/N/P/S) and GEAR.
 const GEAR0=(()=>{try{const g=JSON.parse(localStorage.getItem('ba_gear')||'{}');return g&&typeof g==='object'?g:{};}catch(e){return {};}})();window.GEAR=GEAR0;
 // pkgJ: real gear type for every student (equipment slots, 01/01/2027; cross-checked against the
 // G2 rows and data/gear-cat.js with 0 differences) — eqT used to fall back to Ô1/Ô2/Ô3 for 116 students.
 // code: h Hat · g Gloves · s Shoes · b Bag · d Badge · p Hairpin · c Charm · w Watch · n Necklace
 const GEQ={};('Hina (Dress):hdw|Hanako (Swimsuit):hpw|Neru (School):hbw|Hoshino (Armed):hbw|Hoshino (Swimsuit):sbc|Mika (Swimsuit):hpw|Aris (Armed):hpw|Kei:spw|Iroha (Swimsuit):hdw|Shiroko (Swimsuit):hbw|Kisaki:sdn|Rio:spw|Nagisa (Swimsuit):sbw|Michiru (Dress):spn|Ibuki (Swimsuit):sdn|Wakamo:hpw|Mika:hdw|Hare (Camp):hpc|Shiroko*Terror:hdw|Kokona:spn|Kayoko (New Year):spc|Aru (Dress):hpn|Mari (Pop Idol):spn|Seia:spn|Hikari:gpc|Seia (Swimsuit):gpn|Suzumi (Magical):gpw|Satsuki (Swimsuit):gpn|Fuuka (New Year):sdn|Himari:spw|Ako:gdn|Reisa (Magical):sbn|Himari (Armed):spn|Tsubaki:sbc|Koharu:hpn|Iori:hpw|Aru:hpw|Nozomi:hpw|Maki:gpw|Rio (Armed):hpw|Shun:gpw|Kurumi:sbn|Niko:spw|Makoto (Swimsuit):hpw|Hibiki:hpw|Kotama:spn|Yuuka (Track):sbn|Mine:sbc|Midori (Maid):hpw|Cherino:sdw|Kanna (Swimsuit):spc|Ui:gpc|Aris (Maid):hpw|Atsuko:sdn|Sakurako (Pop Idol):gpw|Yuuka (Pajamas):sbn|Sena (Casual):gpn|Kanoe:sbc|Haruka (Dress):gpw|Haruka (New Year):sbw|Tomoe (Qipao):sdn|Shizuko (Swimsuit):sdn|Atsuko (Swimsuit):sdn|Akari (New Year):sbw|Misaki (Swimsuit):hbw|Yuuka:sdc|Momoi:spw|Utaha:gpw|Koharu (Swimsuit):gpw|Serina:spn|Eimi:sbc|Hanako:spn|Ibuki:gpn|Kayoko:spn|Azusa:gpw|Iroha:hdw|Haruna (New Year):gpw|Toki (Armed):hpn|Mine (Pop Idol):sbc|Konoka:sbc|Natsu:sbc|Akane:spn|Shigure (Hot Spring):sdn|Hina:hpw|Tsukuyo (Dress):sdn|Noa:spc|Kaede:sbn|Saki:hbn|Miyo:gpw|Reisa:sbc|Neru:hdc|Miyako:sdc|Miyako (Swimsuit):gdc|Hinata:hpw|Tsukuyo:sdc|Kazusa:gpw|Natsu (Band):gpn|Juri (Part-Timer):sbc|Asuna (School):gpn|Rabu:gpw|Ui (Swimsuit):spc|Saki (Swimsuit):gpw|Eimi (Swimsuit):sbn|Chinatsu (Hot Spring):sdc|Serina (Christmas):spc|Nodoka (Hot Spring):spn|Ayane (Swimsuit):gbw|Kirino (Swimsuit):sdw|Karin (School):hpw|Akane (School):hbw|Ichika (Swimsuit):gbw|Erika:sbn|Takane:spn|Kasumi:gpw|Aoba:sbc|Saori (Dress):hpw|Saori (Swimsuit):gpw|Chiaki:hpc|Reijo:gpw|Meru:spw|Nonomi (Swimsuit):hpw|Miyu:gpw|Miyu (Swimsuit):hpw|Hiyori (Swimsuit):hpw|Toki (Bunny):hpw|Kotama (Camp):gdn|Sakurako:hpw|Yuzu (Maid):gdw|Yuzu:hpw|Momoi (Maid):hpw|Mimori (Swimsuit):sdn|Otogi:gpw|Yukari (Swimsuit):hpw|Chiaki (Swimsuit):hpw|Tomoe:gdw|Hasumi (Track):hpw|Hifumi:spn|Mutsuki:hpw|Midori:gpw|Haruka:sbc|Junko:hpw|Mari:gbn|Tsurugi:gbc|Airi:spn|Yoshimi:hpw|Momiji:hpw|Pina:gpw|Chinatsu:spn|Chise:gpw|Hasumi:hpw|Akari:hpw|Fuuka:spn|Ayane:spn|Hanae:spn|Shizuko:spn|Suzumi:spn|Sumire:hbc|Serika:gpw|Asuna (Bunny):gdw|Kotori:spn|Shimiko:spn|Haruna:hpw|Hoshino:sbc|Izuna:gpw|Shun (Small):hpw|Kirino:sdc|Nonomi:hpw|Mimori:gbn|Airi (Band):hpc|Shiroko:hpw|Asuna:gpw|Sena:spn|Juri:spn|Hare:spn|Mashiro:hpw|Renge:hpw|Kanna:gdw|Mina:gpc|Rumi:gpn|Ichika:hpw|Megu:gbw|Kotori (Cheer Squad):hpw|Haruna (Track):sbn|Wakamo (Swimsuit):hpw|Akane (Bunny):hpw|Izumi:gpw|Junko (New Year):hpw|Kaho:hpw|Hifumi (Swimsuit):hpw|Nodoka:gpn|Shigure:gpw|Serika (New Year):sbw|Hiyori:gbw|Saori:hpw|Umika:hpw|Saya:gpw|Karin:hpw|Misaki:gpw|Moe:hbw|Serika (Swimsuit):gbw|Yukari:hpw|Tsubaki (Guide):sdn|Shiroko (Cycling):gdw|Aris:hpc|Chihiro:hdn|Moe (Swimsuit):spw|Nagusa:hpw|Koyuki:gpw|Utaha (Cheer Squad):hpw|Izumi (Swimsuit):sbn|Tsurugi (Swimsuit):sbc|Fubuki:hpw|Michiru:hpw|Renge (Swimsuit):hpw|Cherino (Hot Spring):hpw|Saya (Casual):gpw|Azusa (Swimsuit):gpw|Hina (Swimsuit):hpw|Iori (Swimsuit):sdw|Neru (Bunny):sbc|Karin (Bunny):hpw|Aru (New Year):hpw|Mutsuki (New Year):gdw|Marina:sdc|Izuna (Swimsuit):gpw|Chise (Swimsuit):hpn|Mari (Track):spn|Toki:hpw|Misaka Mikoto:gpw|Shokuhou Misaki:spn|Kikyou:gpw|Ako (Dress):spw|Kayoko (Dress):hpw|Kazusa (Band):gpw|Yoshimi (Band):hpw|Kirara:gdw|Marina (Qipao):gpw|Noa (Pajamas):gpw|Rei:hpw|Hasumi (Swimsuit):hpw|Eri:hpw|Fuyu:gdn|Subaru:hpw|Eimi (Armed):gpw|Rena:spn|Nagusa (Swimsuit):gpw|Shun (Swimsuit):hpw|Shunling (Swimsuit):hpw|Kisaki (Swimsuit):gpn|Kokoro:spw|Kotone:sbn|Anna:hpw|Tsumugi:sbn|Hifumi (Racing):hpw|Manami:sbn|Hibiki (Cheer Squad):gpw|Mashiro (Swimsuit):hpw|Hatsune Miku:sdn|Hanae (Christmas):sbn|Nagisa:hbw|Minori:hbw|Hinata (Swimsuit):hbw|Makoto:gbw|Fubuki (Swimsuit):hbw|Satsuki:hbw|Maki (Camp):hpw|Izumi (New Year):sdn|Sumire (Part-Timer):gbw|Pina (Guide):hpw|Niya:hpw|Kikyou (Swimsuit):sbc|Ritsu:spn|Yakumo:sdn|Yuzu (Armed):sdw|Koyuki (Pajamas):sdw|Mutsuki (Dress):hpw|Kasumi (Swimsuit):gbw|Erina:sdn|Azusa (Racing):sbn|Urara:spn|Saten Ruiko:hbn|Rana:hdw|Shimiko (Magical):hpw|Ikumi:sbc|Mami:hpw').split('|').forEach(q=>{const i=q.lastIndexOf(':');GEQ[q.slice(0,i)]=q.slice(i+1);});
 const GEQN={h:'Hat',g:'Gloves',s:'Shoes',b:'Bag',d:'Badge',p:'Hairpin',c:'Charm',w:'Watch',n:'Necklace'};
 const eqT=(n,i)=>GEQN[(GEQ[n]||'')[i]]||(()=>{try{const b=fBase(n),g=GROW[b],e=G2[b]&&G2[b][1],k=g?g[1][i]&&g[1][i][0]:e&&e[i];return k!=null&&EQ[k]?EQ[k][0]:'';}catch(x){return '';}})();
 const GOPT=[[0,'–'],...[1,2,3,4,5,6,7,8,9,10].map(x=>[x,'T'+x])];
 RALL.forEach(([n,,u])=>{const r=rget(n);D[n]={...r,k:[...r.k],g:[0,1,2].map(i=>Math.min(10,Math.max(0,Math.round(+((GEAR0[n]||[])[i])||0)))),u:n in OWN?OWN[n]:u};});
 // the game's rule: UE needs 5★. The field just changed wins: stars under 5 clear UE; picking a UE sets 5★
 // (rs1: checking "u>0" first put any star change back to 5★ while a UE was set, so stars looked locked)
 const fix=(r,k)=>{if(k==='u'){if(r.u>0)r.s=5;}else if(r.s<5)r.u=0;};
 const opt=(a,v)=>a.map(([x,t])=>`<option value="${x}"${x===v?' selected':''}>${t}</option>`).join('');
 const num=(k,v,max,lab)=>`<label>${lab}<input type="number" inputmode="numeric" data-k="${k}" min="1" max="${max}" value="${v}"></label>`;
 const row=([n,t])=>{const r=D[n];return `<div class="rr${r.o?'':' off'}" data-n="${n}">
  <span class="rn">${avImg(n,'av-s')}<b>${n}</b><small>${TN[t]}</small></span>
  <label class="rown"><input type="checkbox" data-k="o"${r.o?' checked':''}>Có</label>
  <select data-k="s" aria-label="Số sao">${opt([1,2,3,4,5].map(x=>[x,x+'★']),r.s)}</select>
  <select data-k="u" aria-label="Mốc UE"${r.s<5?' disabled':''}>${opt([0,1,2,3,4].map(x=>[x,x?`UE ${x}★`:'Chưa UE']),r.u)}</select>
  ${num('l',r.l,90,'Lv')}
  <span class="rsk"><span class="rgp rg-sk" role="group" aria-label="Skill"><i class="rgl">Skill</i>${num('k0',r.k[0],5,'EX')}${num('k1',r.k[1],10,'N')}${num('k2',r.k[2],10,'P')}${num('k3',r.k[3],10,'S')}</span>
  <span class="rgp rg-gr" role="group" aria-label="Gear"><i class="rgl">Gear</i>${[0,1,2].map(i=>{const t=eqT(n,i);return `<label title="Ô gear ${i+1}${t?' · '+t:''}">${t||'Ô'+(i+1)}<select data-k="g${i}" aria-label="Gear ô ${i+1}${t?' ('+t+')':''}">${opt(GOPT,r.g[i])}</select></label>`;}).join('')}</span></span></div>`;};
 L.innerHTML=RALL.map(row).join('');
 const save=document.getElementById('rsave'),cnt=document.getElementById('rcnt');
 const count=()=>{const own=RALL.filter(([n])=>D[n].o).length;
  cnt.textContent=`${own}/${RALL.length} học sinh${dirty.size?` · ${dirty.size} em đã sửa, chưa lưu`:''}`;save.disabled=!dirty.size;};
 // one handler for every field; numbers are clamped to the game's limits when you leave the box
 L.addEventListener('change',e=>{const f=e.target,el=f.closest('.rr');if(!el||!f.dataset.k)return;const n=el.dataset.n,r=D[n],k=f.dataset.k;
  if(k==='o'){r.o=f.checked?1:0;}else if(k[0]==='g')r.g[+k[1]]=Math.min(10,Math.max(0,+f.value||0));
  else{const raw=String(f.value).trim();
   // pkgJ: clearing the box to retype (or typing letters) keeps the old value; only a real number commits
   if(raw===''||!Number.isFinite(+raw)){f.value=k[0]==='k'?r.k[+k[1]]:r[k];return;}
   const v=Math.round(+raw),max=+f.max||5,c=Math.min(max,Math.max(+f.min||0,v));f.value=c;
   if(k[0]==='k')r.k[+k[1]]=c;else r[k]=c;}
  fix(r,k);el.querySelector('[data-k=s]').value=r.s;const us=el.querySelector('[data-k=u]');us.value=r.u;us.disabled=r.s<5;
  el.classList.toggle('off',!r.o);el.classList.add('ed');dirty.add(n);count();});
 // search + quick filters
 const q=document.getElementById('rq'),FB=[...document.querySelectorAll('#rfil button')];let fm='all';
 const show=()=>{const s=q.value.trim();let vis=0;L.querySelectorAll('.rr').forEach(el=>{const n=el.dataset.n,r=D[n];
  const ok=(!s||stuMatch(n,s))&&(fm==='all'||(fm==='no'&&!r.o)||(fm==='noue'&&r.o&&!r.u)||(fm==='ed'&&el.classList.contains('ed')));
  el.classList.toggle('hide',!ok);if(ok)vis++;});
  const em=document.getElementById('rEmpty');if(em){em.hidden=vis>0;
   em.textContent=s&&fm!=='all'?'Không thấy học sinh nào khớp tìm kiếm và bộ lọc đang bật.':s?'Không thấy học sinh nào khớp tìm kiếm đang bật.':'Không có học sinh nào ở bộ lọc này.';}};
 q.addEventListener('input',show);
 document.getElementById('rfil').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fm=b.dataset.f;FB.forEach(x=>x.classList.toggle('on',x===b));show();});
 // "Có hết" / "Bỏ hết": every row the search + filter currently shows (so "Swimsuit" + Có hết marks that group only)
 const setAll=o=>{L.querySelectorAll('.rr:not(.hide)').forEach(el=>{const n=el.dataset.n,r=D[n];if(r.o===o)return;
  r.o=o;el.querySelector('[data-k=o]').checked=!!o;el.classList.toggle('off',!o);el.classList.add('ed');dirty.add(n);});count();};
 document.getElementById('rall').addEventListener('click',()=>setAll(1));
 document.getElementById('rnone').addEventListener('click',()=>setAll(0));
 // write a full roster (name -> {o,s,u,l,k}) to the browser: only differences from the defaults are kept, then reload
 const commit=M=>{const R={},U={...UEX};
  RALL.forEach(([n,,u0])=>{const r=M[n];if(!r)return;const d={};
   if(r.o!==rOwn0(n))d.o=r.o;if(r.s!==rStar0(n))d.s=r.s;if(r.l!==90)d.l=r.l;if(r.k.some((v,i)=>v!==RDEF.k[i]))d.k=r.k;
   if(Object.keys(d).length)R[n]=d;if(r.u!==u0||n in UEX)U[n]=r.u;});
  const G={};RALL.forEach(([n])=>{const r=M[n];if(r&&Array.isArray(r.g)&&r.g.some(Boolean))G[n]=r.g;});
  let gok=1;try{localStorage.setItem('ba_gear',JSON.stringify(G));}catch(e){gok=0;}
  if(!LS.set('ba_roster',R)||!LS.set('ba_ue',U)||!gok){alert('Trình duyệt đang chặn lưu dữ liệu, nên roster không được lưu.');return false;}
  dirty.clear();location.reload();return true;};
 save.addEventListener('click',()=>{
  // pkgJ: saving with nobody owned wipes the saved roster — ask once at the destructive step
  if(!RALL.some(([n])=>D[n].o)&&RALL.some(([n])=>rget(n).o)
   &&!confirm('Lưu sẽ xóa sạch roster trên máy này (không học sinh nào được đánh dấu Có). Tiếp tục?'))return;
  commit(D);});
 // disc2 sync hooks: snapshot = the export-file v1 shape; apply = import validation + commit
 window.__rosterSnap=()=>({app:'schale-report',v:1,date:new Date().toISOString().slice(0,10),students:JSON.parse(JSON.stringify(D))});
 // pkgJ: an imported roster REPLACES the current one, exactly as the confirm text always said.
 // Students missing from the file become not-owned (they used to keep their current, even unsaved,
 // state); malformed entries (o not 0/1, missing fields, partial k) reject the whole file instead of
 // silently becoming owned / maxed. Unknown names are counted and reported, never merged in.
 const parseRoster=S=>{if(!S||typeof S!=='object'||Array.isArray(S))return null;
  const num=v=>typeof v==='number'&&Number.isFinite(v),cl=(v,a,b)=>Math.min(b,Math.max(a,Math.round(v)));
  const M={},bad=[];let hit=0,unknown=0;
  Object.keys(S).forEach(n=>{if(!(n in D))unknown++;});
  RALL.forEach(([n])=>{const x=S[n];
   if(x===undefined){M[n]={o:0,s:rStar0(n),u:0,l:90,k:[...RDEF.k],g:[0,0,0]};return;}
   const ok=x&&typeof x==='object'&&!Array.isArray(x)
    &&(x.o===0||x.o===1||x.o===true||x.o===false)
    &&num(x.s)&&num(x.u)&&num(x.l)
    &&Array.isArray(x.k)&&x.k.length===4&&x.k.every(num)
    &&(x.g===undefined||(Array.isArray(x.g)&&x.g.length===3&&x.g.every(num)));
   if(!ok){bad.push(n);return;}
   hit++;M[n]={o:x.o===1||x.o===true?1:0,s:cl(x.s,1,5),u:cl(x.u,0,4),l:cl(x.l,1,90),
    k:[cl(x.k[0],1,5),cl(x.k[1],1,10),cl(x.k[2],1,10),cl(x.k[3],1,10)],
    g:x.g?x.g.map(v=>cl(v,0,10)):[0,0,0]};fix(M[n],'u');});
  return {M,hit,unknown,bad};};
 window.__rosterApply=j=>{const r=parseRoster(j&&j.students);
  if(!r||!r.hit||r.bad.length)return false;return commit(r.M);};
 // file = the whole roster in plain JSON, readable and editable by hand
 document.getElementById('rexp').addEventListener('click',()=>{
  const out={app:'schale-report',v:1,date:new Date().toISOString().slice(0,10),students:D};
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(out,null,1)],{type:'application/json'}));
  a.download=`roster-${out.date}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);});
 const fin=document.getElementById('rfile');
 document.getElementById('rimp').addEventListener('click',()=>fin.click());
 fin.addEventListener('change',()=>{const f=fin.files[0];fin.value='';if(!f)return;f.text().then(t=>{
  const j=JSON.parse(t),r=parseRoster(j&&j.students);
  if(!r||(!r.hit&&!r.bad.length))throw 0;
  if(r.bad.length){alert(`File có dữ liệu không hợp lệ ở: ${r.bad.slice(0,5).join(', ')}${r.bad.length>5?` và ${r.bad.length-5} em nữa`:''}. Roster không bị thay đổi. Hãy chọn file .json được xuất từ nút "Xuất file".`);return;}
  const extra=r.unknown?` File còn ${r.unknown} tên không khớp học sinh nào trên trang, sẽ bị bỏ qua.`:'';
  if(confirm(`File có ${r.hit} học sinh khớp với roster. Thay toàn bộ roster trên máy này bằng file? Học sinh không có trong file sẽ thành chưa có, và sửa chưa lưu sẽ mất.${extra}`))commit(r.M);
 }).catch(()=>alert('File không đọc được. Hãy chọn file .json được xuất từ nút "Xuất file".'));});
 // start over: saved roster, UE and the demo / empty choice all go, so the first-visit question comes back
 document.getElementById('rreset').addEventListener('click',()=>{
  if(!confirm('Bắt đầu lại? Roster và mốc UE đã lưu trên máy này sẽ mất (nên Xuất file trước). Trang tải lại và hỏi đăng nhập Discord hay vào với tư cách khách. Roster đã đồng bộ trên tài khoản Discord không bị xóa.'))return;
  // pkgA: ba_sync goes too — its version/hash describe the pre-reset roster, and
  // keeping it made sync push the demo roster over the synced one (audit 13).
  try{['ba_roster','ba_ue','ba_rbase','ba_gear','ba_sync'].forEach(k=>localStorage.removeItem(k));}catch(e){}dirty.clear();location.reload();});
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
 let gearCatP=null;
 const gearCatLoad=()=>{if(window.GEARCAT)return Promise.resolve();
  if(!gearCatP)gearCatP=new Promise((res,rej)=>{const s=document.createElement('script');
   s.src='data/gear-cat.js?v=20261210-scan8';s.onload=()=>{if(window.GEARCAT)res();else{gearCatP=null;s.remove();rej(new Error('empty'));}};
   s.onerror=()=>{gearCatP=null;s.remove();rej(new Error('load'));};document.head.appendChild(s);});
  return gearCatP;};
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
   say(0,'Đang tải bộ đọc chữ…');await Promise.all([scanLoad(),gearIconLoad(),gearCatLoad(),badgeLoad(),digitLoad()]);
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
 // ai2-j7x6: second experimental scanner running the kit pipeline faithfully (seek sampling,
 // MAD 7.0 grouping, batch name OCR) next to the ai1 beta so the two can be measured A/B on the
 // same video. Same models, same review table; the ai1 behaviour is untouched.
 const aiPopup=(mode,btn)=>{
  const P=mode==='j7'?'j7':'ai',j7=mode==='j7';
  apOpen(`<div class="scnpop aiscnpop">
   <div class="aph" style="--c:var(--sky)"><div><small>Roster của tôi</small><h4 id="apT">Quét học sinh bằng AI j7x6</h4></div></div>
   <p class="scn-note">Chọn <b>video quay màn hình chi tiết học sinh</b> (Basic Info) — lướt chậm, mỗi học sinh dừng khoảng 1 giây — hoặc một ảnh chụp màn hình đó. AI tự tìm bảng thông tin, đọc tên, level, sao/UE, kỹ năng và bậc gear ngay trên máy của bạn — video không tải lên đâu cả. Lần đầu trang tải thêm khoảng <b>11 MB model</b>. Đọc xong bạn rà soát, sửa ô chưa chắc rồi mới áp dụng.</p>
   <label class="scn-file"><input type="file" id="${P}File" accept="video/*,image/*" hidden><span>Chọn video hoặc ảnh…</span></label>
   <div class="scn-prog" id="${P}Prog" hidden><div class="scn-bar"><i id="${P}Bar"></i></div><p id="${P}Msg" role="status"></p>
   <button type="button" id="${P}Stop" class="scn-stop">Dừng quét</button></div>
   <div class="scn-log" id="${P}Log" hidden role="log" aria-label="Nhật ký tiến trình quét"></div>
   <div id="${P}Out"></div>
   <p class="scn-credit">Model và phương pháp quét AI: <a href="https://github.com/j7x69/" target="_blank" rel="noopener"><b>j7x6</b></a> · AGPL-3.0 · hãy kiểm tra lại các ô được đánh dấu chưa chắc.</p>
  </div>`,btn);
  document.getElementById(P+'File').addEventListener('change',e=>{const f=e.target.files[0];if(f)aiScanRun(f,mode);});
  document.getElementById(P+'Stop').addEventListener('click',()=>{AI_SCAN.stop=true;});
 };
 const j7Btn=document.getElementById('rscanj7');
 if(j7Btn)j7Btn.addEventListener('click',()=>aiPopup('j7',j7Btn));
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
 const aiPrepText=(src,x0,y0,x1,y1,scale=2,thresh=175)=>{
  const w=Math.max(4,Math.round(x1-x0)),h=Math.max(4,Math.round(y1-y0));
  const cv=aiCanvas(w*scale+24,h*scale+24),cx=cv.getContext('2d',{willReadFrequently:true});
  cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);
  cx.imageSmoothingEnabled=true;cx.drawImage(src,x0,y0,w,h,12,12,w*scale,h*scale);
  const im=cx.getImageData(0,0,cv.width,cv.height),p=im.data;
  for(let i=0;i<p.length;i+=4){const g=.299*p[i]+.587*p[i+1]+.114*p[i+2],v=g>thresh?0:255;p[i]=p[i+1]=p[i+2]=v;p[i+3]=255;}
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
  const nameRaw=aiCropData(snap,heartX1+3,stripY0,Math.max(heartX1+10,goldX0-3),stripY1).cv;
  return {nameCv,nameCv2,nameCv3,nameRaw,lvCv,grade,tensor};};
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
 async function aiScanRun(file,mode){
  if(AI_SCAN.busy||SCAN.busy)return;AI_SCAN.busy=true;AI_SCAN.stop=false;
  const j7=mode==='j7',P=j7?'j7':'ai';
  const prog=document.getElementById(P+'Prog'),bar=document.getElementById(P+'Bar'),
        msg=document.getElementById(P+'Msg'),out=document.getElementById(P+'Out');
  prog.hidden=false;out.innerHTML='';
  const logEl=document.getElementById(P+'Log'),t0=Date.now();let lastLog=0,lastLogText='';
  if(logEl){logEl.hidden=false;logEl.textContent='';}
  const say=(p,t)=>{bar.style.width=Math.round(Math.min(1,Math.max(0,p))*100)+'%';msg.textContent=t;
   // progress log: timestamped lines, throttled so frame sampling does not flood it;
   // kept after the scan so users can screenshot it when reporting problems
   if(logEl&&t!==lastLogText&&(Date.now()-lastLog>4000||p>=1||p===0)){lastLog=Date.now();lastLogText=t;
    const sec=Math.floor((Date.now()-t0)/1000),ts=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
    logEl.textContent+='['+ts+'] '+t+'\n';logEl.scrollTop=logEl.scrollHeight;}};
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
   // event-driven seek (j7x6 v2): 'seeked' + readyState, canplay fallback, 600ms cap
   const seek=t=>new Promise(res=>{
    const clamped=Math.min(Math.max(0,t),Math.max(0,dur-.04));
    if(Math.abs(vid.currentTime-clamped)<.015&&vid.readyState>=2){res();return;}
    let done=false;
    const finish=()=>{if(done)return;done=true;vid.removeEventListener('seeked',onSeeked);clearTimeout(timer);res();};
    const onSeeked=()=>{if(vid.readyState>=2)finish();else vid.addEventListener('canplay',finish,{once:true});};
    const timer=setTimeout(finish,600);
    vid.addEventListener('seeked',onSeeked,{once:true});
    vid.currentTime=clamped;});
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
    const eff=Math.min(dur,300),fps=j7?(eff<=60?5:eff<=120?3.2:eff<=200?2.4:1.8):(eff<=60?4:eff<=120?3:eff<=200?2.2:1.8);
    // play through at 1x and sample presented frames (seek sampling was slower and missed more)
    let cur=null,lastT=-1;
    const takeFrame=(t,force)=>{
     if(t>eff||(!force&&t-lastT<1/fps))return;lastT=t;
     say(.1+.55*(t/eff),`Đang lấy frame ${Math.round(t*fps)+1}/${Math.ceil(eff*fps)} · ${groups.length+(cur?1:0)} học sinh`);
     const {sig,sharp,ok}=aiFrameSig(src,W,H,nameplate,panel);
     if(!ok)return;
     if(cur){
      let mad=0;for(let j=0;j<sig.length;j++)mad+=Math.abs(sig[j]-cur.sig[j]);mad/=sig.length;
      if(mad<(j7?7:3.5)){cur.count++;
       if(cur.count===2){const nw2=nameplate.x1-nameplate.x0,nh2=nameplate.y1-nameplate.y0;
        cur.strip=aiCanvas(640,Math.max(40,640*nh2/nw2));
        cur.strip.getContext('2d').drawImage(src,nameplate.x0,nameplate.y0,nw2,nh2,0,0,cur.strip.width,cur.strip.height);}
       if(j7?sharp>cur.sharp:(cur.count===3||(mad<2&&cur.count>3&&sharp>cur.sharp))){const s=aiSnapshot(src,W,H);
        cur.snap=s.cv;cur.scale=s.scale;cur.sharp=sharp;}return;}
      groups.push(cur);cur=null;
     }
     const s=aiSnapshot(src,W,H);
     cur={sig,sharp,snap:s.cv,scale:s.scale,count:1};};
    if(j7){
     // kit pipeline: fixed-step seeking, never realtime playback, so a busy main thread
     // cannot drop frames (seeked is awaited before the next step)
     for(let t=0;t<eff;t+=1/fps){
      if(AI_SCAN.stop)throw new Error('stop');
      if(groups.length>=320)break;
      await seek(t);takeFrame(t,true);
     }
    }else{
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
    }
    if(cur)groups.push(cur);
    // drop 1-frame transition groups: nameplate and panel can belong to different students there
    // (j7 keeps them: a fast swipe can legitimately show a student for a single sampled frame)
    if(!j7){const stable=groups.filter(g=>g.count>=2);
    if(stable.length)groups=stable;}
    groups.forEach(g=>{g.panel=aiScaleBox(panel,g.scale);g.nameplate=aiScaleBox(nameplate,g.scale);});
   }
   if(!groups.length)throw new Error('no-frames');
   // read each group: CNN skill/gear + OCR name/level; merge duplicates by matched name
   const found=new Map();let unknown=0;
   const ocr=async(cv,wl,psm='7')=>{await worker.setParameters({tessedit_char_whitelist:wl,tessedit_pageseg_mode:psm});
    const {data}=await worker.recognize(cv);return data.text.trim();};
   const nameWl='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz()* ';
   // j7 kit pipeline: batch name OCR — up to 20 name crops per numbered sheet, one PSM 6 pass,
   // lines assigned back in order; unmatched lines fall back to the ai1 multi-crop OCR below
   if(j7){
    groups.forEach(g=>{g.feats=aiExtract(g.snap,g.panel,g.nameplate,g.strip);
     g.snap.width=g.snap.height=1;});
    for(let s=0;s<groups.length;s+=20){
     if(AI_SCAN.stop)throw new Error('stop');
     say(.66+.04*(s/groups.length),`AI đang đọc tên theo lô ${Math.min(s+20,groups.length)}/${groups.length}…`);
     const batch=groups.slice(s,s+20).filter(g=>g.feats);
     if(!batch.length)continue;
     const W2=Math.max(...batch.map(g=>g.feats.nameCv.width))+80,
           H2=batch.reduce((a,g)=>a+g.feats.nameCv.height+8,8);
     const sheet=aiCanvas(W2,H2),sx=sheet.getContext('2d');
     sx.fillStyle='#fff';sx.fillRect(0,0,W2,H2);sx.fillStyle='#000';
     sx.font='bold 28px sans-serif';sx.textBaseline='middle';
     let y=8;batch.forEach((g,i)=>{sx.fillText((i+1)+'.',4,y+g.feats.nameCv.height/2);
      sx.drawImage(g.feats.nameCv,80,y);y+=g.feats.nameCv.height+8;});
     const lines=(await ocr(sheet,nameWl+'0123456789.','6')).split('\n').map(l=>l.trim()).filter(Boolean);
     batch.forEach((g,i)=>{g.batchName=(lines[i]||'').replace(/^\d+[.)]?\s*/,'');});
    }
   }
   for(let i=0;i<groups.length;i++){
    if(AI_SCAN.stop)throw new Error('stop');
    say(.68+.3*(i/groups.length),`AI đang đọc học sinh ${i+1}/${groups.length}…`);
    const g=groups[i],feats=g.feats||aiExtract(g.snap,g.panel,g.nameplate,g.strip);
    if(g.snap.width>1)g.snap.width=g.snap.height=1; // release the snapshot bitmap promptly
    if(!feats){unknown++;continue;}
    // one Tesseract worker: name and level OCR must run sequentially, never in parallel
    const sgOut=await sess.sg.run({images:new ort.Tensor('float32',feats.tensor,[7,3,40,80])});
    let rawName=(j7&&aiMatchName(g.batchName))?g.batchName:await ocr(feats.nameCv,nameWl);
    // short single-word names often return empty under PSM 7; PSM 8 (single word) rescues them
    for(const [cv,psm] of [[feats.nameCv,'8'],[feats.nameCv2,'7'],[feats.nameCv2,'8'],[feats.nameCv3,'7'],[feats.nameCv3,'8']]){if(!cv)continue;
     if(aiMatchName(rawName))break;
     const alt=await ocr(cv,nameWl,psm);
     if(aiMatchName(alt))rawName=alt;}
    // multi-threshold retry (j7x6 v2): 3x upscale at 150/195 for compressed frames
    for(const thresh of [150,195]){if(aiMatchName(rawName))break;
     const alt=await ocr(aiPrepText(feats.nameRaw,0,0,feats.nameRaw.width,feats.nameRaw.height,3,thresh),nameWl,'7');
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
    <button type="button" class="go" id="${P}Apply">Áp dụng vào roster</button>
    <button type="button" id="${P}Export">Xuất dữ liệu kiểm</button>`;
   document.getElementById(P+'Export').addEventListener('click',()=>{
    const rows=[...out.querySelectorAll('.scn-row')].map(el=>{
     const n=el.dataset.n,r=found.get(n);
     const v=[...el.querySelectorAll('input')].map(i=>Math.round(+i.value)||0);
     return {name:n,answer:{l:v[0],s:v[1],u:v[2],k:v.slice(3,7),g:v.slice(7,10)},
      scanner:{engine:'ai-lai',l:r.l,s:r.s,u:r.u,k:r.k,g:r.g,grade:r.grade,rawName:r.rawName,
       nameScore:r.nameScore,skillConf:r.kc,gearConf:r.gc}};});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify({media:{w:W,h:H,dur,image:isImage},rows},null,1)],{type:'application/json'}));
    a.download='ai-scan-test-data.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);});
   document.getElementById(P+'Apply').addEventListener('click',()=>{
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
   const stop=document.getElementById(P+'Stop');if(stop)stop.hidden=true;}
 }
 // leaving with unsaved edits asks first
 addEventListener('beforeunload',e=>{if(dirty.size){e.preventDefault();e.returnValue='';}});
 count();
 // newcomer hint on the lobby: how many students the visitor has marked so far
 const own=Object.keys(OWN).length,hT=document.getElementById('rhT');if(hT&&own)hT.textContent=`Roster của bạn: ${own} học sinh`;
 // first visit: disc2 welcome popup (Discord / guest) lives in the account block below
})();

// search + filters (role, ammo, armor, slot, position): OR inside one group, AND between groups; empty tiers fold away.
// fil14: the groups live in the #fpop popup; the screen keeps search + the "Lọc" button (badge), active-filter
// chips under the search box, and the popup footer count. Filtering applies live on every pill tap.
/* FSEL/FLAB are declared up by setStuMode (allstu1b) so applyFilter can run at load. */
function fSync(tot,all){const n=Object.values(FSEL).reduce((a,s)=>a+s.size,0);
 const badge=document.getElementById('fbadge');badge.hidden=!n;badge.textContent=n;
 const fstate=document.getElementById('fstate');if(fstate){fstate.textContent=n?'BẬT':'TẮT';fstate.classList.toggle('on',!!n);}
 document.getElementById('fopen').setAttribute('aria-label',n?`Lọc học sinh, đang bật ${n} bộ lọc`:'Lọc học sinh');
 const chips=document.getElementById('fchips');chips.hidden=!n;
 chips.innerHTML=n?Object.entries(FSEL).flatMap(([g,set])=>[...set].map(v=>
  `<button type="button" class="fchip" data-g="${g}" data-v="${v}" aria-label="Gỡ lọc ${FLAB[g+v]}">${FLAB[g+v]}<span aria-hidden="true">×</span></button>`)).join('')
  +'<button type="button" class="fchip clr" id="fchipClr">Xóa lọc</button>':'';
 document.getElementById('fcnt').textContent=`Đang hiện ${tot} / ${all} thẻ`;
 const clr=document.getElementById('fclr');clr.disabled=!n;clr.textContent=`Xóa ${n} bộ lọc`;
 document.getElementById('fdone').textContent=`Xem ${tot} thẻ`;}
function applyFilter(){const q=document.getElementById('q').value.trim().toLowerCase(),on=Object.values(FSEL).some(s=>s.size);let tot=0,all=0,vis=0,countShown=false;
 const umode=document.getElementById('tier').classList.contains('umode');
 /* allstu1c: one match test for cards and for count-only "Dưới 5%" names (no card dataset to read) */
 const hit=(n,d)=>(!q||stuMatch(n,q))&&(!on||((!FSEL.r.size||[...FSEL.r].some(v=>(d.r||'').includes(v)))&&['a','m','k','p'].every(g=>!FSEL[g].size||FSEL[g].has(d[g]))));
 (umode?document.querySelectorAll('#uview .utier'):document.querySelectorAll('#tier .tier')).forEach(t=>{let n=0;
  const cs=[...t.querySelectorAll('[data-n]')].filter(el=>UM.all||el.dataset.own!=='0');
  cs.forEach(el=>{const m=hit(el.dataset.n,el.dataset);
   el.classList.toggle('hide',!m);el.classList.toggle('hit',!!q&&m);if(m)n++;});
  tot+=n;
  const s=t.querySelector('.tier-badge small'),cnt=+(UM.all?s?.dataset.all:s?.dataset.own),uc=t.classList.contains('ucount');
  /* allstu1c: popup denominator = cards that could show in the current view (selected tier tab,
     or boss/armor incl. the count-only group); numerator below = cards really visible */
  if(uc)all+=cnt||0;else if(t.style.display!=='none')all+=cs.length;
  /* "Dưới 5%" is count-only (no cards): it stays while its scoped count is >0 and no
     search/filter narrows the list; a card group with no scoped students folds. */
  const empty=uc?(on||!!q||!(cnt>0)):(!n&&(on||!!q||!cs.length));
  t.classList.toggle('fempty',empty);
  if(!empty){if(uc)countShown=true;else if(t.style.display!=='none')vis+=n;}
  /* badge units: power tiers count students, usage groups and search/filter counts count cards */
  if(s)s.textContent=uc?(on||q?`0/${cnt||0} thẻ`:`${cnt||0} thẻ`):on||q?`${n}/${cs.length} thẻ`:`${(UM.all?s.dataset.all:s.dataset.own)??cs.length} ${umode?'thẻ':'em'}`;});
 /* one empty state for every 0-visible-card combination (power/usage x scope x search/filter/
    tier tab); a visible count-only group is content, not emptiness. Wording names the real reason:
    the tier-in-roster sentence only when nothing is searched/filtered (allstu1c). */
 const em=document.getElementById('stuEmpty');em.hidden=vis>0||countShown;
 if(!em.hidden){const tt=document.querySelector('#ttabs button.on')?.dataset.t,
  why=q&&on?'tìm kiếm và bộ lọc':q?'tìm kiếm':'bộ lọc';
  /* usage by boss: a match can sit in the count-only "Dưới 5%" group, or outside this
     boss/armor list entirely — neither is "no student matches" (allstu1c) */
  let restHit=0,outHit=0;
  if(umode&&UM.boss!=='all'&&(q||on)&&!tot){const dOf=f=>{const st=STAT[f];
    return st?{r:st.r+(st.r2||''),a:st.a,m:st.m,k:st.k?'1':'0',p:st.p||''}:{};},
   inScope=f=>UM.all||rget(fBase(f)).o;
   restHit=UREST.filter(f=>inScope(f)&&hit(f.toLowerCase(),dOf(f))).length;
   if(!restHit)outHit=Object.keys(UROW).filter(f=>inScope(f)&&hit(f.toLowerCase(),dOf(f))).length;}
  em.innerHTML=!UM.all&&!Object.keys(OWN).length
  ?'Roster của bạn đang trống. Chuyển sang <b>Tất cả</b> để xem mọi học sinh, hoặc vào <a href="#roster">Roster</a> đánh dấu học sinh bạn có.'
  :restHit?`Học sinh khớp ${why} đang nằm trong nhóm <b>Dưới 5%</b> ở boss/giáp này nên không có thẻ riêng ở đây — nhóm này chỉ hiện số lượng khi không tìm/lọc.`
  :outHit?`Có học sinh khớp ${why} nhưng không xuất hiện trong số liệu của boss/giáp đang chọn nên không có thẻ ở đây.`
  :!umode&&tt&&tt!=='all'&&(q||on)&&tot>0?`Có học sinh khớp ${why} nhưng ở tier khác — bấm <b>Tất cả</b> ở thanh tier để xem.`
  :!umode&&tt&&tt!=='all'&&!q&&!on?(UM.all?'Tier đang chọn chưa có học sinh nào. Bấm <b>Tất cả</b> ở thanh tier để xem.':'Tier đang chọn chưa có học sinh nào trong roster của bạn. Chuyển sang <b>Tất cả</b> hoặc bấm <b>Tất cả</b> ở thanh tier.')
  :umode&&!q&&!on?(UM.all?'Lựa chọn boss/giáp này chưa có học sinh nào trong số liệu.':'Roster của bạn không có học sinh nào ở lựa chọn boss/giáp này. Chuyển sang <b>Tất cả</b> để xem mọi học sinh.')
  :!q&&!on?'Chưa có học sinh nào để hiện ở lựa chọn này.'
  :`Không thấy học sinh nào ${UM.all?'':'trong roster '}khớp ${why} đang bật.`;}
 fSync(vis,all);}
function fToggle(g,v){const set=FSEL[g];set.has(v)?set.delete(v):set.add(v);
 const b=document.querySelector(`#sfil .fb[data-g="${g}"][data-v="${v}"]`);
 if(b){b.classList.toggle('on',set.has(v));b.setAttribute('aria-pressed',set.has(v));}
 applyFilter();}
function fClear(){Object.values(FSEL).forEach(s=>s.clear());
 document.querySelectorAll('#sfil .fb.on').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed','false');});
 applyFilter();}
document.getElementById('q').addEventListener('input',applyFilter);
document.getElementById('sfil').addEventListener('click',e=>{const b=e.target.closest('.fb');if(b)fToggle(b.dataset.g,b.dataset.v);});
document.getElementById('fchips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='fchipClr')fClear();else fToggle(b.dataset.g,b.dataset.v);});
document.getElementById('fclr').addEventListener('click',fClear);
{const pop=document.getElementById('fpop'),btn=document.getElementById('fopen');
 let fT=0;
 const open=o=>{btn.setAttribute('aria-expanded',o);clearTimeout(fT);
  if(o){pop.hidden=false;applyFilter();requestAnimationFrame(()=>requestAnimationFrame(()=>pop.classList.add('in')));}
  else{pop.classList.remove('in');btn.focus();
   fT=setTimeout(()=>{pop.hidden=true},matchMedia('(prefers-reduced-motion: reduce)').matches?0:240);}};
 btn.addEventListener('click',()=>open(!pop.classList.contains('in')));
 document.getElementById('fpopX').addEventListener('click',()=>open(false));
 document.getElementById('fdone').addEventListener('click',()=>open(false));
 pop.addEventListener('click',e=>{if(e.target===pop)open(false);});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden)open(false);});}

// distribution chart
const count=(arr,u)=>arr.filter(x=>x[1]===u).length;
const groups=[SSP,SS,S,A,BC];
const ds=[[4,'UE 4★','#7c3aed'],[3,'UE 3★','#f5b52e'],[2,'UE 2★','#1597f0'],[1,'UE 1★','#21b37f'],[0,'Chưa mở UE','#f3a3b9']].map(([u,l,c])=>({label:l,data:groups.map(g=>count(g,u)),backgroundColor:c,borderRadius:6,borderSkipped:false}));
// label colour follows the theme (the fixed #8a94b8 was only 3:1 on the light card): light #5d7088, dark #9aa0c4.
// It watches <html data-theme>, so the theme button needs no extra code.
// Chart.js (~200 KB, the only chart on the site) is loaded ONLY when this chart comes near the screen: before, a blocking <script>
// in <head> held back the first paint of every page. Dia's CDN first, jsDelivr when opened elsewhere (GitHub Pages).
{const cv=document.getElementById('dist');if(cv){cv.setAttribute('role','img');
 cv.setAttribute('aria-label','Biểu đồ phân bố tier theo mốc UE: '+ds.map(d=>d.label+' '+d.data.reduce((a,b)=>a+b,0)+' em').join(', ')+'. Tổng '+(SSP.length+SS.length+S.length+A.length+BC.length)+' học sinh.');}}
function drawDist(){const chTx=()=>dark()?'#9aa0c4':'#5d7088';Chart.defaults.color=chTx();Chart.defaults.font.family="'Nunito Sans',sans-serif";
const chart=new Chart(document.getElementById('dist'),{type:'bar',
 data:{labels:groups.map((g,i)=>['SS+','SS','S','A','B–C'][i]+` (${g.length})`),datasets:ds},
 options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,animation:{duration:750,easing:'easeOutQuart',delay:c=>c.datasetIndex*90,x:{from:0}}, /* opt7: bars grow left to right */
  scales:{x:{stacked:true,grid:{color:'rgba(21,80,140,.08)'}},y:{stacked:true,grid:{display:false},ticks:{font:{weight:'600'}}}},
  plugins:{legend:{position:'bottom',labels:{usePointStyle:true,pointStyle:'rectRounded'}}}}});
new ResizeObserver(()=>chart.resize()).observe(document.querySelector('.chart-box'));
new MutationObserver(()=>{const c=chTx();Chart.defaults.color=c;const o=chart.options;
 o.scales.x.ticks.color=o.scales.y.ticks.color=o.plugins.legend.labels.color=c;chart.update('none');})
 .observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
}
{const box=document.querySelector('.chart-box');
 const add=(src,ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s);};
 const get=()=>add('https://artifactcdn.diabrowser.engineering/ajax/libs/Chart.js/chart.umd.js',drawDist,
  ()=>add('https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js',drawDist,()=>box.remove()));
 if(box)new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){o.disconnect();get();}},{rootMargin:'300px'}).observe(box);}

// ===== metrics + stop lanes from the (possibly edited) roster =====
const fmt=n=>n.toLocaleString('vi-VN');
document.getElementById('m1').textContent=`${SSP.filter(x=>x[1]>=2).length} em đã có UE 2★ trở lên`;
document.getElementById('m2').textContent=[...SSP,...SS].filter(x=>!x[1]).length;
{const all=[SSP,SS,S,A,BC].flat(),z0=all.filter(x=>!x[1]).length,m4=document.getElementById('m4');
 if(all.length)m4.textContent=`${z0} em chưa mở UE (${Math.round(z0/all.length*100)}% roster)`;
 else m4.parentElement.textContent='Roster đang trống nên biểu đồ chưa có số liệu UE.';} /* allstu1b: no NaN% on an empty roster */
/* pkgK: the stop lanes follow UEP, the page's own UE target table — a name
   whose UEP target changes moves to the matching lane instead of drifting. */
document.querySelectorAll('.lane[data-t] .nm').forEach(el=>{const n=el.textContent.trim(),t=UEP[n]?UEP[n][0]:0;
 const lane=document.querySelector(`.lane[data-t="${t}"] .names`);
 if(lane&&el.parentElement!==lane)lane.append(el);});
document.querySelectorAll('.lane[data-t] .nm').forEach(el=>{const n=el.textContent.trim(),t=+el.closest('.lane').dataset.t;
 if(OWN[n]>=t)el.textContent=n+' ✓';});
document.querySelectorAll('.lane .nm').forEach(el=>{const n=el.textContent.replace(' ✓','').trim();el.insertAdjacentHTML('afterbegin',avImg(n,'av-s'));});

// ===== Eligma plan: cumulative Eligma from 3★ to each UE level =====
const CUM=[0,900,1500,2400,3400];
/* pkgB: priority order only — the target star always comes from UEP, so the
   plan can never disagree with the stop table again. No hard dates/budget:
   the calculator reads the visitor's own roster and Eligma. */
const PLAN=[['Seia','buffer đạn vàng, UE2 kéo dài buff'],['Kayoko (New Year)','buffer đạn xanh, UE2 kéo dài buff'],
 ['Kokona','healer chính'],['Neru (School)','DPS đạn vàng chủ lực'],['Hina (Dress)','DPS đạn đỏ chủ lực'],
 ['Hanako (Swimsuit)','DPS đạn tím diện rộng'],['Mika','DPS đạn vàng đơn mục tiêu'],
 ['Seia (Swimsuit)','buffer Striker, UE2 kéo dài buff']]
 .map(([n,why])=>[n,UEP[n]?UEP[n][0]:0,why]).filter(x=>x[1]>0);
// only students in the player's roster (OWN): a plan step for someone they don't have can't be done
function planFor(eli){let left=eli,blocked=false;
 const rows=PLAN.filter(([n])=>n in OWN).map(([n,t,why])=>{const cur=OWN[n]||0;
  if(cur>=t)return {n,t,why,st:'done',cost:0};
  const cost=CUM[t]-CUM[cur];
  if(!blocked&&left>=cost){left-=cost;return {n,t,why,st:'ok',cost};}
  const short=blocked?0:cost-left;blocked=true;return {n,t,why,st:short?'short':'wait',cost,short};});
 return {rows,left};}
const eliIn=document.getElementById('eli');
eliIn.value=LS.get('ba_eli',RBASE==='empty'?0:2595);
// pkgA (audit 12): changing a UE level is confirmed in-page (#apop, same card as the
// roster-sync conflict), never with prompt() and never on a single tap. Lowering warns
// that spent Eligma is not refunded; raising asks how much Eligma was used (default =
// the plan's max; less if the student's own shards covered part of it, 0 = do not
// deduct) and takes it off the saved stock. Cancelling (button, Esc, tap outside, ×)
// changes nothing. Confirming saves and reloads so every section recomputes.
function ueChange(n,t,from){const cur=OWN[n]||0;if(t===cur)return;const up=t>cur,max=up?CUM[t]-CUM[cur]:0;
 const lab=v=>v?`UE ${v}★`:'Chưa UE';
 apOpen('<div class="aph"><div><small>Mốc UE của bạn</small><h4 id="apT">'+n+' · '+lab(cur)+' → '+lab(t)+'</h4></div></div>'
  +(up?'<p class="rwtx">Bạn đã dùng bao nhiêu <b>Eligma</b> để lên '+lab(t)+'? Tối đa <b>'+fmt(max)+'</b>; ít hơn nếu đã có sẵn mảnh của em ấy. Nhập <b>0</b> nếu không muốn trừ vào số Eligma đang có.</p>'
      +'<div class="pyro-bal"><label for="ueEli">Eligma đã dùng</label>'
      +'<span class="pyro-bal-in"><input id="ueEli" type="number" min="0" max="'+max+'" step="1" inputmode="numeric" value="'+max+'"></span>'
      +'<span class="pyro-bal-sum" role="alert"></span></div>'
     :'<p class="rwtx">Hạ mốc của <b>'+n+'</b> từ <b>'+lab(cur)+'</b> xuống <b>'+lab(t)+'</b>? Eligma đã dùng để nâng trước đây <b>không được hoàn lại</b>, và toàn trang sẽ tính lại theo mốc mới.</p>')
  +'<div class="bnav rwel"><button type="button" data-uecf="cancel">Hủy, giữ nguyên</button>'
  +'<button type="button" class="go" data-uecf="ok">'+(up?'Xác nhận nâng':'Xác nhận hạ')+'</button></div>',from);
 const inp=document.getElementById('ueEli'),err=document.querySelector('#apop .pyro-bal-sum');
 document.querySelectorAll('#apop [data-uecf]').forEach(b=>b.addEventListener('click',()=>{
  if(b.dataset.uecf==='cancel'){apClose();return;}
  if(up){const used=+inp.value;
   if(inp.value.trim()===''||!Number.isFinite(used)||used<0||used>max){
    err.textContent='Nhập số Eligma từ 0 tới '+fmt(max)+'.';inp.focus();return;}
   LS.set('ba_eli',Math.max(0,(+eliIn.value||0)-Math.round(used)));}
  saveRoster({...UEX,[n]:t});}));
 // focus the safe choice first (cancel when lowering, the amount when raising)
 requestAnimationFrame(()=>{const f=inp||document.querySelector('#apop [data-uecf="cancel"]');
  if(f){f.focus({preventScroll:true});if(inp)inp.select();}});}
function renderCalc(){const eli=Math.max(0,+eliIn.value||0),p=planFor(eli);
 LS.set('ba_eli',eli);
 // steps already in the roster leave the numbered list; one line under it still names them
 const todo=p.rows.filter(r=>r.st!=='done'),fin=p.rows.filter(r=>r.st==='done');
 document.getElementById('cplan').innerHTML=(todo.length?todo.map((r,i)=>`<div class="calc-row ${r.st}"><span class="i">${i+1}</span>
  <div><span class="n">${r.n} → UE ${r.t}★</span><small>${r.why} · tối đa ${fmt(r.cost)} Eligma</small></div>
  <span class="k">${r.st==='ok'?'Nâng được':r.st==='short'?`Thiếu ${fmt(r.short)}`:'Chờ'}</span></div>`).join(''):`<p class="lnote">${p.rows.length?'Đã nâng xong mọi bước trong kế hoạch.':'Roster của bạn chưa có học sinh nào trong kế hoạch này.'}</p>`)
  +(fin.length?`<p class="lnote">✓ Đã xong: ${fin.map(r=>`${r.n} UE ${r.t}★`).join(', ')}</p>`:'');
 const nOk=p.rows.filter(r=>r.st==='ok').length;
 document.getElementById('csum').innerHTML=p.rows.length?`Với <b>${fmt(eli)}</b> Eligma: nâng được <b>${nOk}</b> bước, còn dư <b>${fmt(p.left)}</b>.`:'Roster đang trống hoặc chưa có học sinh nào trong thứ tự ưu tiên: đánh dấu roster ở màn Roster để máy tính xếp bước cho bạn.';
 document.getElementById('m3').textContent=fmt(eli);document.getElementById('rEli').textContent=fmt(eli);
 document.getElementById('m3s').textContent=nOk?`đủ cho ${nOk} bước ở mục ②, dư khoảng ${fmt(p.left)}`:'chưa đủ cho bước kế tiếp ở mục ②';
 if(typeof renderTasks==='function')renderTasks();}
eliIn.addEventListener('input',renderCalc);
const storeOk=LS.set('ba_test',1);LS.del('ba_test');document.getElementById('cstore').textContent=storeOk?'':'(Trình duyệt này đang chặn lưu dữ liệu: thay đổi sẽ mất khi tải lại trang.)';
document.getElementById('ureset').addEventListener('click',()=>{if(confirm('Xoá các mốc UE đã sửa trên máy này và quay về roster gốc?'))saveRoster({});});

// ===== Nhiệm vụ (replaces MomoTalk): to-do list built from the report's live data, tick to complete =====
const dark=()=>document.documentElement.dataset.theme==='dark';
const days=ms=>Math.max(0,Math.ceil(ms/864e5));
// ticks saved per task id; daily ids carry the VN date, so they reset at 0:00 VN
const tkGet=()=>LS.get('ba_tasks',{})||{};
const tkPut=m=>LS.set('ba_tasks',m);
const vnDay=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Ho_Chi_Minh'});
const TKC={daily:'Hằng ngày',raid:'Raid',banner:'Banner',ue:'Kế hoạch UE',jfd:'Joint Firing Drill'};
/* pkgE (audit 10): every task says whether it is due now (daily/weekly + a season or banner
   already open) or future prep. Only due-now work feeds the badge/tile/topbar counts and
   "Hoàn thành tất cả"; UE steps and prep stay long-term plan, counted on their own tabs. */
const vnWeek=()=>{const d=new Date(new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Ho_Chi_Minh'})+'T12:00:00Z');
 d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);};
function taskList(){const now=new Date(),out=[];
 out.push({id:'pvp-'+vnDay(),c:'daily',now:1,t:'Đánh hết 5 vé Tactical Challenge',s:'Trước 12:00 trưa, lúc phát thưởng hạng ngày.',h:'#pvp'});
 // the two daily modes Momoka (GSC Transportation Office) hands to Sensei in the game. No h: the site has no screen for them
 // (they used to point at #tasks = the screen already open, so "Đi tới" did nothing); the row then shows no button
 out.push({id:'bounty-'+vnDay(),c:'daily',now:1,t:'Truy nã tội phạm (Bounty): dùng hết vé',s:'Momoka giao. Đánh màn cao nhất đã mở, hoặc quét nhanh; nguồn đá nâng cấp vũ khí của học sinh.'});
 out.push({id:'comm-'+vnDay(),c:'daily',now:1,t:'Ủy thác đặc biệt (Commissions): dùng hết vé',s:'Momoka giao. Ưu tiên màn tín dụng hoặc màn báo cáo kinh nghiệm, tùy bạn đang thiếu thứ nào.'});
 out.push({id:'week-'+vnWeek(),c:'daily',lab:'Hằng tuần',now:1,t:'Làm nhiệm vụ tuần trong game',s:'Nhiệm vụ tuần đặt lại khi tuần mới bắt đầu (thứ Hai). Nhận thưởng các mốc tuần trước khi đặt lại.'});
 MODES.forEach(([md,,lab])=>{const b=pick(md,now);if(!b||now>b.E)return;const k=`${md}-${b.n}-${dshort(b.S)}`;
  if(now<b.S)out.push({id:k+'-prep',c:'raid',fut:1,t:`Chuẩn bị đội cho ${lab} ${b.n}`,s:`Mở ${dshort(b.S)}, sau ${days(b.S-now)} ngày. Đọc cơ chế boss và cài thẻ mở đầu trước.`,h:'#teams'});
  else out.push({id:k+'-run',c:'raid',now:1,t:`Đánh ${lab} ${b.n}`,s:`Đang mở, còn ${days(b.E-now)} ngày.`,h:'#live'});});
 // Final Restriction Release shares the Raid tab (its own chip label): a run task while the
 // season is open, a prep task only when the next season is near (seasons run about a month)
 {const f=pick('FRR',now,FRR);
  if(f&&now>=f.S&&now<=f.E)out.push({id:`frr-${f.k}-${dshort(f.S)}-run`,c:'raid',lab:'Final Restriction Release',now:1,
   t:`Đánh Final Restriction Release · ${f.n}`,s:`Đang mở, còn ${days(f.E-now)} ngày. Leo tầng cao nhất đánh được, tiến độ đặt lại khi mùa mới mở.`,h:'#frr'});
  else if(f&&now<f.S&&f.S-now<=21*864e5)out.push({id:`frr-${f.k}-${dshort(f.S)}-prep`,c:'raid',lab:'Final Restriction Release',fut:1,
   t:`Chuẩn bị đội cho Final Restriction Release · ${f.n}`,s:`Mở ${dshort(f.S)}, sau ${days(f.S-now)} ngày. Một đội 10 người, xem cơ chế và đội gợi ý trước.`,h:'#frr'});}
 // Joint Firing Drill: a prep task before the season, a run task while it is open (audit 10:
 // the tab used to sit empty 0/0 exactly while the season was running); the id carries the
 // season's start date, so the tick belongs to that season only
 {const j=pick('JFD',now,JFD);
  if(j&&now<j.S)out.push({id:'jfd-'+j.s.slice(0,10)+'-prep',c:'jfd',fut:1,t:`Chuẩn bị 3 đội cho Joint Firing Drill · ${j.t} Exercise`,
   s:`Mở ${dshort(j.S)}, sau ${days(j.S-now)} ngày${j.p?' (dự đoán theo lịch JP)':''}. Giáp ${AR[j.a][1].replace('Giáp ','')} → mang ${AR[j.a][3]}; địa hình ${JFDG[j.g].toLowerCase()}. 3 màn, mỗi màn một đội riêng.`,h:'#jfd'});
  else if(j&&now<=j.E)out.push({id:'jfd-'+j.s.slice(0,10)+'-run',c:'jfd',now:1,t:`Đánh Joint Firing Drill · ${j.t} Exercise`,
   s:`Đang mở, còn ${days(j.E-now)} ngày. Giáp ${AR[j.a][1].replace('Giáp ','')} → mang ${AR[j.a][3]}; địa hình ${JFDG[j.g].toLowerCase()}. 3 màn, mỗi màn một đội riêng.`,h:'#jfd'});}
 const nb=BAN.flatMap(x=>x.E>=now?x.st.filter(s=>!(s[0] in OWN)&&s[7]==='go').map(s=>[s[0],x]):[])[0];
 if(nb)out.push({id:'ban-'+nb[0]+'-'+dshort(nb[1].S),c:'banner',now:nb[1].S<=now?1:0,fut:nb[1].S>now?1:0,t:`Để dành pyroxene cho ${nb[0]}`,
  s:nb[1].S<=now?`Banner đang mở, tới ${dshort(nb[1].E)}.`:`Banner mở ${dshort(nb[1].S)}. Mốc chắc chắn có học sinh là 200 lượt (24.000 pyroxene).`,h:'#banners'});
 // UE steps come straight from the Eligma plan; ones already in the roster show as done and can't be unticked.
 // A "wait" step is locked too: ticking it would jump the queue the plan is built on (audit 10)
 planFor(Math.max(0,+eliIn.value||0)).rows.forEach(r=>out.push({id:`ue-${r.n}-${r.t}`,c:'ue',t:`Nâng ${r.n} lên UE ${r.t}★`,ue:[r.n,r.t],lock:r.st==='done'||r.st==='wait',wait:r.st==='wait'?1:0,h:'#calc',
  s:r.st==='done'?'Đã có trong roster.':`${r.why} · tối đa ${fmt(r.cost)} Eligma${r.st==='short'?` · còn thiếu ${fmt(r.short)}`:r.st==='wait'?' · chờ bước trước xong mới tích được':''}.`}));
 return out;}
/* pkgE: a schedule whose last recorded season/banner already ended must say so instead of
   leaving a silent 0/0 tab (audit 10) */
const tkStale=()=>{const now=new Date(),out=[];
 const endOf=L=>Math.max(...L.map(x=>new Date(x.e)));
 if(endOf(SCHED)<now)out.push(['raid','Lịch TA/GA']);
 if(endOf(FRR)<now)out.push(['raid','Lịch Final Restriction Release']);
 if(endOf(JFD)<now)out.push(['jfd','Lịch Joint Firing Drill']);
 if(!BAN.some(x=>x.E>=now))out.push(['banner','Lịch Banner Global']);
 return out;};
let tkCat=LS.get('ba_tkcat','all');if(!['all','daily','raid','banner','ue','jfd'].includes(tkCat))tkCat='all';
let tkSig='';
function renderTasks(){const list=document.getElementById('tkList');if(!list)return;
 // to-do first, done at the bottom (stable sort keeps each group in its own order); a done task shows "Xong" instead of "Đi tới"
 const L=taskList(),m=tkGet(),done=x=>(x.lock&&!x.wait)||!!m[x.id],v=L.filter(x=>tkCat==='all'||x.c===tkCat).sort((a,b)=>done(a)-done(b));
 const due=L.filter(x=>x.now),dueDone=due.filter(done).length,dueLeft=due.length-dueDone;
 /* pkgE: the once-a-minute redraw must not rebuild the list (and drop keyboard focus) when
    nothing changed; when it does rebuild, focus returns to the same task's tick box */
 const stale=tkStale().filter(([c])=>tkCat==='all'||c===tkCat);
 /* pkgE3: lock/wait + description are part of the signature - changing Eligma
    flips UE locks without touching ids/done, and the old signature kept the
    stale locks on screen (Checker pkgE: ticking past a locked UE step) */
 const sig=tkCat+'|'+v.map(x=>x.id+(done(x)?'=1':'')+(x.lock?'L':'')+(x.wait?'W':'')+':'+x.s).join(',')+'|'+dueDone+'/'+due.length+'|'+stale.map(([c])=>c).join(',');
 if(sig!==tkSig){tkSig=sig;
  const focId=document.activeElement&&document.activeElement.closest&&list.contains(document.activeElement)
   ?document.activeElement.closest('.tk')?.dataset.id:null;
  list.innerHTML=(v.length?v.map(x=>`<div class="tk${done(x)?' done':''}" data-id="${x.id}">
   <button type="button" class="tk-ck" aria-pressed="${done(x)}" aria-label="${done(x)?'Bỏ đánh dấu':'Đánh dấu hoàn thành'}: ${x.t}"${x.lock?' disabled':''}>✓</button>
   <div class="tk-t"><span class="tk-c" data-c="${x.c}">${x.lab||TKC[x.c]}</span><b>${x.t}</b><small>${x.s}</small></div>${x.wait?'<span class="tk-ok wait">Chờ bước trước</span>':done(x)?'<span class="tk-ok">Xong</span>':x.h?`<a class="tk-go go" href="${x.h}">Đi tới</a>`:''}</div>`).join('')
   :stale.length?stale.map(([,lab])=>`<p class="lnote tk-stale">${lab} trong report đã hết hạn, cần cập nhật dữ liệu — chưa có việc mới để giao ở mục này.</p>`).join('')
   :'<p class="lnote">Mục này không còn việc nào.</p>')
   +(v.length&&stale.length?stale.map(([,lab])=>`<p class="lnote tk-stale">${lab} trong report đã hết hạn, cần cập nhật dữ liệu.</p>`).join(''):'');
  if(focId){const nb=list.querySelector(`.tk[data-id="${CSS.escape(focId)}"] .tk-ck`);if(nb&&!nb.disabled)nb.focus({preventScroll:true});}}
 // done / total on every tab (label kept in data-l the first time); the tab bar keeps counts, never a red dot
 document.querySelectorAll('#tkTabs button').forEach(b=>{const a=L.filter(x=>b.dataset.c==='all'||x.c===b.dataset.c),dn=a.filter(done).length,left=a.length-dn;b.dataset.l??=b.textContent.trim();
  b.innerHTML=`<span class="tlab">${b.dataset.l} <small class="tkn">${dn}/${a.length}</small></span>`;
  b.classList.toggle('on',b.dataset.c===tkCat);b.setAttribute('role','tab');b.setAttribute('aria-selected',b.dataset.c===tkCat);
  b.setAttribute('aria-label',`${b.dataset.l}: ${dn}/${a.length} việc đã xong${left?`, còn ${left} việc`:''}`);});
 document.getElementById('tkTabs').setAttribute('role','tablist');
 const prog=document.querySelector('.tk-prog');prog.setAttribute('role','progressbar');
 prog.setAttribute('aria-valuemin','0');prog.setAttribute('aria-valuemax',due.length);prog.setAttribute('aria-valuenow',dueDone);
 prog.setAttribute('aria-label',`Việc đang cần làm: đã xong ${dueDone}/${due.length}`);
 document.getElementById('tkCnt').textContent=`${dueDone}/${due.length}`;
 document.getElementById('tkBar').style.width=(due.length?dueDone/due.length*100:0)+'%';
 document.getElementById('rTask').textContent=`${dueDone}/${due.length}`;
 {const d=document.getElementById('dTask');if(d){d.textContent=dueLeft||'';d.title=dueLeft?`Còn ${dueLeft} việc đang cần làm`:'Việc đang cần làm đã xong hết';}}
 const t=document.getElementById('tTask');t.querySelector('.ttag').textContent=dueLeft?`Còn ${dueLeft} việc`:'Xong hết';
 t.classList.toggle('alert',dueLeft>0);
 document.getElementById('tkAll').disabled=!v.some(x=>x.now&&!x.ue&&!done(x));}
document.getElementById('tkTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tkCat=b.dataset.c;LS.set('ba_tkcat',tkCat);renderTasks();});
document.getElementById('tkList').addEventListener('click',e=>{const b=e.target.closest('.tk-ck');if(!b||b.disabled)return;
 const id=b.closest('.tk').dataset.id,x=taskList().find(y=>y.id===id);if(!x)return;
 // a UE step is real roster data: ticking it records the new UE level and recomputes the whole report
 if(x.ue){ueChange(x.ue[0],x.ue[1],e.target.closest('.tk-ck'));return;}
 const m=tkGet(),on=!m[id];if(on)m[id]=1;else delete m[id];tkPut(m);renderTasks();window.tkSay&&tkSay(on?'done':'undo',x);});
/* pkgE: Claim All ticks only work that is due now in the open tab — never future prep,
   a banner that has not opened, or UE steps (audit 10) */
document.getElementById('tkAll').addEventListener('click',()=>{const m=tkGet(),v=taskList().filter(x=>(tkCat==='all'||x.c===tkCat)&&x.now&&!x.ue&&!x.lock&&!m[x.id]);
 if(!v.length)return;v.forEach(x=>m[x.id]=1);tkPut(m);renderTasks();window.tkSay&&tkSay('all',v);});
// once a minute, skipped while the tab is hidden (nothing to see, saves battery on phones);
// renderTasks itself no-ops when the list signature is unchanged, so focus survives
setInterval(()=>{if(!document.hidden)renderTasks();},60000);
renderCalc();

// ===== theme toggle (Arona light / Plana dark) =====
const thm=document.getElementById('thm');
// tab icon = the SCHALE logo of the shift, as real PNG files with stable URLs (seo4/pkgF):
// light = black logo on white, dark = white logo on black. Only the href swaps; a data: URL
// here hid the crawlable favicon from search engines that render JS (audit 19 T7).
const FAV={light:'Icons/brand/favicon-light.png',dark:'Icons/brand/favicon-dark.png'},favLink=document.querySelector('link[rel="icon"]');
const setFav=t=>{if(favLink&&FAV[t])favLink.href=FAV[t];};
// the button holds two vector icons (moon / sun); CSS shows the one for the theme you can switch to, so only the labels change here
const setThm=t=>{document.documentElement.dataset.theme=t;setFav(t);const meta=document.querySelector('meta[name="theme-color"]'),scheme=document.querySelector('meta[name="color-scheme"]');if(meta)meta.content=THC[t];if(scheme)scheme.content=t;thm.title=t==='dark'?'Chuyển giao diện sáng':'Chuyển giao diện tối';thm.setAttribute('aria-label',thm.title);};
setThm(document.documentElement.dataset.theme);
// ===== settings (set1): auto by Vietnam time / manual theme + lobby cast, chosen independently =====
// One source of truth, saved in ba_settings. The theme button ONLY flips light/dark (never the cast);
// pressing it while auto switches to manual, keeping whoever is on shift. Cast changes go through
// window.castShow (Spine block below); theme changes never touch the cast and vice versa.
const vnHour=()=>{try{return +new Date().toLocaleString('en-US',{timeZone:'Asia/Ho_Chi_Minh',hour:'numeric',hour12:false})%24}catch(e){return new Date().getHours()}};
const autoCast=()=>{const h=vnHour();return h>=6&&h<18?'Arona':'Plana'};
const SET=Object.assign({mode:'auto',theme:document.documentElement.dataset.theme,cast:autoCast()},LS.get('ba_settings',{}));
if(SET.mode!=='manual')SET.mode='auto';
if(SET.theme!=='light'&&SET.theme!=='dark')SET.theme='light';
if(SET.cast!=='Arona'&&SET.cast!=='Plana')SET.cast='Arona';
window.BA_SET=SET;
const curTheme=()=>SET.mode==='auto'?(autoCast()==='Arona'?'light':'dark'):SET.theme;
const curCast=()=>SET.mode==='auto'?autoCast():SET.cast;
function applySet(save=true){
 if(save)LS.set('ba_settings',SET);
 setThm(curTheme());
 if(window.castShow)window.castShow(curCast());
 document.querySelectorAll('#setMode button').forEach(b=>{b.classList.toggle('on',b.dataset.v===SET.mode);b.setAttribute('aria-pressed',b.dataset.v===SET.mode);});
 document.querySelectorAll('#setTheme button').forEach(b=>{b.classList.toggle('on',b.dataset.v===SET.theme);b.setAttribute('aria-pressed',b.dataset.v===SET.theme);});
 document.querySelectorAll('#setCast button').forEach(b=>{b.classList.toggle('on',b.dataset.v===SET.cast);b.setAttribute('aria-pressed',b.dataset.v===SET.cast);});
 const mw=document.getElementById('setManualWrap'),an=document.getElementById('setAutoNote'),now=document.getElementById('setNow');
 if(mw)mw.hidden=SET.mode!=='manual';
 if(an)an.hidden=SET.mode!=='auto';
 const lsub=document.getElementById('setListSub');
 if(lsub)lsub.textContent=SET.mode==='auto'?'Theo giờ':`Thủ công · ${SET.theme==='dark'?'Tối':'Sáng'} · ${SET.cast}`;
 if(now)now.innerHTML=`Hiện tại: giao diện <b>${curTheme()==='dark'?'Tối':'Sáng'}</b> · ${SET.mode==='auto'?'Theo giờ':'Thủ công'} · <b>${curCast()}</b> đang trực sảnh.`;
}
thm.addEventListener('click',()=>{
 if(SET.mode==='auto'){SET.cast=autoCast();SET.theme=curTheme()==='dark'?'light':'dark';SET.mode='manual';}
 else SET.theme=SET.theme==='dark'?'light':'dark';
 applySet();});
document.querySelectorAll('#setMode button').forEach(b=>b.addEventListener('click',()=>{
 if(b.dataset.v==='manual'&&SET.mode==='auto'){SET.theme=curTheme();SET.cast=curCast();}
 SET.mode=b.dataset.v;applySet();}));
document.querySelectorAll('#setTheme button').forEach(b=>b.addEventListener('click',()=>{SET.theme=b.dataset.v;applySet();}));
document.querySelectorAll('#setCast button').forEach(b=>b.addEventListener('click',()=>{SET.cast=b.dataset.v;applySet();}));
const setPop=document.getElementById('setPop'),setBtn=document.getElementById('setBtn');
// set5: category frame. Desktop shows the sidebar; phone shows the category list first.
// Bản quyền & nguồn always stays the LAST category: new feature categories go above it.
const SET_TITLES={list:'Cài đặt',account:'Tài khoản',general:'Giao diện & người trực',legal:'Bản quyền & nguồn'};
function showSetView(v){
 setPop.dataset.view=v;
 document.getElementById('setTitle').textContent=SET_TITLES[v];
 document.getElementById('setCrumb').textContent=v==='list'?'Schale Report':'Cài đặt';
 setPop.querySelectorAll('.setitem').forEach(b=>{
  const on=b.dataset.setview===v;b.classList.toggle('on',on);
  if(on)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
 const body=document.getElementById('setBody');if(body)body.scrollTop=0;
 // pkgE2: move focus synchronously with the view (list->#setX, detail->#setBack
 // where that button shows); desktop detail keeps focus on the visible sidebar
 // item. No timer: the old 260ms wait left focus on a hidden button or BODY.
 if(!setPop.hidden){const back=document.getElementById('setBack'),
  backShown=v!=='list'&&back&&back.getClientRects().length,
  a=document.activeElement,
  aBad=!a||a===document.body||!setPop.contains(a)||!a.getClientRects().length||getComputedStyle(a).visibility==='hidden';
  if(v==='list'||backShown||aBad)(backShown?back:document.getElementById('setX')).focus({preventScroll:true});}
 // mot1 thumb tracks measure 0 while their pane is hidden; re-place once visible
 requestAnimationFrame(()=>dispatchEvent(new Event('resize')));
}
setPop.querySelectorAll('[data-setview]').forEach(b=>b.addEventListener('click',()=>showSetView(b.dataset.setview)));
document.getElementById('setBack').addEventListener('click',()=>showSetView('list'));
const openSet=o=>{
 if(o){setPop.hidden=false;showSetView(matchMedia('(max-width:900px)').matches?'list':'general');setPop.classList.add('in');}
 else if(!setPop.hidden){setPop.hidden=true;setPop.classList.remove('in');setBtn.focus({preventScroll:true});}};
setBtn.addEventListener('click',()=>openSet(setPop.hidden));
document.getElementById('setX').addEventListener('click',()=>openSet(false));
setPop.addEventListener('click',e=>{if(e.target===setPop)openSet(false);});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!setPop.hidden)openSet(false);});
applySet(false);
// auto mode follows the clock while the page stays open (theme + cast together, by time)
setInterval(()=>{if(SET.mode==='auto'&&!document.hidden)applySet(false);},60000);
// pkgG: a second tab changing theme/cast updates this tab at once; without
// this the stale tab silently overwrote the newer choice on its next tap.
addEventListener('storage',e=>{if(e.key!=='ba_settings')return;
 let v=null;try{v=JSON.parse(e.newValue)}catch(x){}
 if(!v||typeof v!=='object')return;
 SET.mode=v.mode==='manual'?'manual':'auto';
 if(v.theme==='light'||v.theme==='dark')SET.theme=v.theme;
 if(v.cast==='Arona'||v.cast==='Plana')SET.cast=v.cast;
 applySet(false);});

// ===== disc2: Discord sign-in for everyone + roster sync (28/12/2026) =====
// Account category always visible. Session is only fetched when a hint says
// this browser signed in before (ba_auth_hint / old ba_disc1 / ?disc2=1
// callback), so guests never call the auth API on page load.
// Sync: full v1 snapshot, server version guards overwrites; both sides
// changed since the last sync = conflict popup, never a silent overwrite.
(function(){
 const q=new URLSearchParams(location.search);
 if(q.get('disc2')==='1'||q.get('disc1')==='1')LS.set('ba_auth_hint',1);
 const box=document.getElementById('disc1Box');if(!box)return;
 const d1esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const sub=document.getElementById('disc1ListSub');
 let curUser=null,syncState='',syncBusy=false,conflict=null;
 const snap=()=>window.__rosterSnap?window.__rosterSnap():null;
 const canon=d=>JSON.stringify(Object.keys(d.students).sort().map(n=>[n,d.students[n]]));
 const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h;};
 const isEmpty=d=>!Object.values(d.students).some(r=>r.o===1);
 const fmtAt=t=>t?new Date(t).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'}):'';
 function render(user,err,outErr){
  curUser=user;
  if(sub)sub.textContent=user?('Đã đăng nhập · '+user.name):'Chưa đăng nhập';
  if(err){box.innerHTML='<p class="setnote">Chưa kiểm tra được đăng nhập ('+d1esc(err)+'). Thử lại sau.</p>'
   +'<button type="button" class="d1btn d1retry"><span>Thử lại</span></button>';return;}
  if(!user){box.innerHTML=
   '<div class="d1prof"><span class="d1av d1ini" aria-hidden="true"><img src="Icons/badge/rp-discord.png" alt=""></span>'
   +'<span class="d1who"><b>Khách</b><small>Roster lưu trên máy này</small></span>'
   +'<span class="d1chip">Chưa đăng nhập</span></div>'
   +'<p class="d1tx">Đăng nhập để <b>đồng bộ roster giữa các thiết bị</b> của bạn. Web chỉ xin <b>tên và avatar Discord</b>, không xin email.</p>'
   +'<button type="button" class="d1btn d1in"><img src="Icons/badge/rp-discord.png" alt=""><span>Đăng nhập bằng Discord</span></button>'
   +'<p class="d1err" role="alert"></p>'
   +'<div class="d1row"><b>Đồng bộ roster</b><small>Đăng nhập để roster đi theo bạn giữa các thiết bị.</small></div>'
   +'<div class="d1row"><b>Chỉ tên và avatar</b><small>Discord chỉ cho web biết bạn là ai, không xin email hay mật khẩu. Roster đồng bộ được lưu trên máy chủ của trang, chỉ để đồng bộ cho chính bạn, không dùng làm thống kê cộng đồng.</small></div>'
   +'<div class="d1row"><b>Roster trên máy giữ nguyên</b><small>Đăng xuất không xóa roster đang lưu trên thiết bị này.</small></div>';return;}
  const av=user.image?'<img class="d1av" src="'+d1esc(user.image)+'" alt="" onerror="this.onerror=null;this.src=\'Icons/badge/rp-discord.png\';this.style.padding=\'12px\';this.style.background=\'#1e2b3e\';this.style.objectFit=\'contain\'">'
   :'<span class="d1av d1ini" aria-hidden="true">'+d1esc(String(user.name||'S').trim().charAt(0).toUpperCase())+'</span>';
  box.innerHTML=
   '<div class="d1prof">'+av+'<span class="d1who"><b>'+d1esc(user.name)+'</b><small>Discord</small></span>'
   +'<span class="d1chip on">Đã đăng nhập</span></div>'
   +'<p class="d1tx">Roster của bạn được đồng bộ giữa các thiết bị. Đăng xuất <b>không xóa roster</b> đang lưu trên máy này.</p>'
   +'<button type="button" class="d1btn d1out"><span>Đăng xuất</span></button>'
   +'<p class="d1err" role="alert">'+(outErr?'Chưa đăng xuất được ('+d1esc(outErr)+'). Bạn vẫn đang đăng nhập, thử lại sau.':'')+'</p>'
   +'<div class="d1row"><b>Đồng bộ roster</b><small id="d1sync">'+d1esc(syncState||'Đang kiểm tra đồng bộ…')+'</small>'
   +(conflict?'<button type="button" class="d1syncbtn" data-sync="choose">Chọn bản roster</button>':'')
   +(syncState.startsWith('Chưa đồng bộ được')?'<button type="button" class="d1syncbtn" data-sync="retry">Thử đồng bộ lại</button>':'')
   +'</div>'
   +'<div class="d1row"><b>Chỉ tên và avatar</b><small>Discord chỉ cho web biết bạn là ai, không xin email hay mật khẩu. Roster đồng bộ được lưu trên máy chủ của trang, chỉ để đồng bộ cho chính bạn, không dùng làm thống kê cộng đồng.</small></div>'
   +'<div class="d1row"><b>Roster trên máy giữ nguyên</b><small>Đăng xuất không xóa roster đang lưu trên thiết bị này.</small></div>';
  const avImgEl=box.querySelector('img.d1av');
  if(avImgEl){const fix=()=>{avImgEl.src='Icons/badge/rp-discord.png';avImgEl.style.padding='12px';
   avImgEl.style.background='#1e2b3e';avImgEl.style.objectFit='contain';};
   avImgEl.addEventListener('error',fix,{once:true});
   if(avImgEl.complete&&!avImgEl.naturalWidth)fix();}
 }
 async function signIn(){
  LS.set('ba_auth_hint',1);
  const r=await fetch('/api/auth/sign-in/social',{method:'POST',credentials:'same-origin',
   headers:{'content-type':'application/json'},
   body:JSON.stringify({provider:'discord',callbackURL:'/?disc2=1'})});
  const d=await r.json();if(!r.ok||!d.url)throw new Error('mã '+r.status);
  location.href=d.url;
 }
 function setSync(t){syncState=t;const el=document.getElementById('d1sync');if(el)el.textContent=t;}
 async function push(local,base){
  const r=await fetch('/api/roster',{method:'PUT',credentials:'same-origin',
   headers:{'content-type':'application/json'},
   body:JSON.stringify({baseVersion:base,data:local})});
  const d=await r.json().catch(()=>({}));
  if(r.status===409)return d;
  if(!r.ok)throw new Error('mã '+r.status);
  LS.set('ba_sync',{ver:d.version,hash:hash(canon(local)),at:d.updatedAt});
  conflict=null;setSync('Đã đồng bộ lúc '+fmtAt(d.updatedAt)+'.');render(curUser);
  return null;
 }
 function pull(cloud){
  /* pkgK (Checker J): apply first and check the result — a malformed cloud
     snapshot must not record ba_sync as if the pull had succeeded. */
  if(!window.__rosterApply||!window.__rosterApply(cloud.data)){
   setSync('Roster trên tài khoản không đọc được nên chưa lấy về. Roster trên máy vẫn nguyên.');
   render(curUser);return;}
  LS.set('ba_sync',{ver:cloud.version,hash:hash(canon(cloud.data)),at:cloud.updatedAt});
  conflict=null;setSync('Đã lấy roster từ tài khoản, đang tải lại…');
 }
 function askConflict(cloud){
  conflict=cloud;render(curUser);
  setSync('Roster trên máy này và trên tài khoản đang khác nhau. Chọn bản bạn muốn giữ.');
  apOpen('<div class="aph"><div><small>Đồng bộ roster</small><h4 id="apT">Hai bản roster khác nhau</h4></div></div>'
   +'<p class="rwtx">Roster trên <b>máy này</b> và roster trên <b>tài khoản Discord</b> đều đã thay đổi kể từ lần đồng bộ trước. Giữ bản nào? Bản còn lại sẽ bị thay thế.</p>'
   +'<div class="bnav rwel"><button type="button" data-sync="mine">Giữ roster máy này</button>'
   +'<button type="button" class="go" data-sync="cloud">Lấy roster trên tài khoản</button></div>',null);
 }
 async function syncNow(){
  // pkgA: no roster choice yet (first visit / just reset) = no sync at all until the
  // player picks Discord or Guest in the welcome popup; the local demo roster must
  // never be pushed over the synced one before that choice (audit 13).
  if(!curUser||syncBusy||!RBASE)return;const local=snap();if(!local)return;
  syncBusy=true;setSync('Đang đồng bộ…');
  try{
   const r=await fetch('/api/roster',{credentials:'same-origin'});
   if(!r.ok)throw new Error('mã '+r.status);
   const cloud=await r.json(),meta=LS.get('ba_sync',null);
   if(!cloud.data){const c=await push(local,0);if(c)askConflict(c);return;}
   const lc=canon(local),cc=canon(cloud.data);
   if(lc===cc){LS.set('ba_sync',{ver:cloud.version,hash:hash(lc),at:cloud.updatedAt});
    conflict=null;setSync('Đã đồng bộ lúc '+fmtAt(cloud.updatedAt)+'.');render(curUser);return;}
   const localChanged=!meta||meta.hash!==hash(lc);
   const cloudChanged=!meta||meta.ver!==cloud.version;
   if(isEmpty(local)&&!isEmpty(cloud.data)){pull(cloud);return;}
   if(isEmpty(cloud.data)&&!isEmpty(local)){const c=await push(local,cloud.version);if(c)askConflict(c);return;}
   if(localChanged&&!cloudChanged){const c=await push(local,cloud.version);if(c)askConflict(c);return;}
   if(cloudChanged&&!localChanged){pull(cloud);return;}
   askConflict(cloud);
  }catch(e){setSync('Chưa đồng bộ được ('+e.message+'). Roster trên máy vẫn nguyên.');render(curUser);}
  finally{syncBusy=false;}
 }
 document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-sync]');if(!b)return;
  if(b.dataset.sync==='retry'){syncNow();return;}
  if(b.dataset.sync==='choose'){if(conflict)askConflict(conflict);return;}
  if(!conflict)return;const cloud=conflict;
  if(b.dataset.sync==='cloud'){apClose();pull(cloud);}
  if(b.dataset.sync==='mine'){apClose();const local=snap();if(!local)return;
   try{const c=await push(local,cloud.version);if(c)askConflict(c);}
   catch(err){setSync('Chưa đồng bộ được ('+err.message+'). Roster trên máy vẫn nguyên.');render(curUser);}}
 });
 async function load(){
  if(!LS.get('ba_auth_hint',0)&&!LS.get('ba_disc1',0)){render(null);return;}
  try{
   const r=await fetch('/api/auth/get-session',{credentials:'same-origin'});
   if(!r.ok)throw new Error('mã '+r.status);
   const d=await r.json(),user=d&&d.user?d.user:null;
   if(!user){LS.set('ba_auth_hint',0);try{localStorage.removeItem('ba_disc1');}catch(e){}}
   render(user);if(user)syncNow();
  }catch(e){render(null,e.message);}
 }
 box.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b||b.dataset.sync)return;
  if(b.classList.contains('d1retry')){load();return;}
  b.disabled=true;
  try{
   if(b.classList.contains('d1in')){await signIn();return;}
   if(b.classList.contains('d1out')){
    const r=await fetch('/api/auth/sign-out',{method:'POST',credentials:'same-origin',
     headers:{'content-type':'application/json'},body:'{}'});
    if(!r.ok)throw new Error('mã '+r.status);
    LS.set('ba_auth_hint',0);try{localStorage.removeItem('ba_disc1');}catch(e){}syncState='';conflict=null;render(null);
   }
  }catch(err){if(b.classList.contains('d1out'))render(curUser,null,err.message);else render(null,err.message);}
 });
 load();
 // first visit (no roster choice yet): welcome popup variant C, no close button;
 // guest is the exit, Esc = guest. Existing users (RBASE set) are never asked.
 if(!RBASE){
  const wel=document.getElementById('welPop');
  const guest=()=>{if(!LS.set('ba_rbase','empty')){alert('Trình duyệt đang chặn lưu dữ liệu, nên lựa chọn không được lưu.');return;}
   // pkgA: guest on this device = do not sync, even if a Discord session cookie is
   // still alive after a reset; otherwise sync would pull the cloud roster over the
   // empty guest choice. The synced roster itself is untouched (audit 13).
   LS.set('ba_auth_hint',0);try{localStorage.removeItem('ba_sync');localStorage.removeItem('ba_disc1');}catch(e){} /* pkgA2: legacy ba_disc1 also gates load(), leaving it pulls the cloud over the guest choice */
   location.reload();};
  const show=()=>{if(!wel||!wel.hidden)return;wel.hidden=false;
   requestAnimationFrame(()=>{wel.classList.add('in');
    const b=document.getElementById('welDiscord');if(b)b.focus({preventScroll:true});});};
  if(wel){
   document.getElementById('welGuest').addEventListener('click',guest);
   document.getElementById('welDiscord').addEventListener('click',async e=>{
    const b=e.currentTarget;b.disabled=true;
    LS.set('ba_rbase','empty');
    try{await signIn();}catch(err){b.disabled=false;
     const t=document.getElementById('welErr');if(t)t.textContent='Chưa đăng nhập được ('+err.message+'). Thử lại, hoặc vào với tư cách khách.';}});
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!wel.hidden)guest();});
   const later=()=>setTimeout(show,700);
   if(document.documentElement.classList.contains('booting')){
    addEventListener('lobbyready',later,{once:true});setTimeout(show,31000);}else later();
  }
 }
})();

// ===== back-to-top button (shows after 700px of scroll) =====
const tt=document.getElementById('totop');
addEventListener('scroll',()=>tt.classList.toggle('show',scrollY>700),{passive:true});
tt.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

// ===== make student names in plain text clickable (boss guides, notes, PvP, banners...) =====
const STU_SKIP='script,style,a,button,input,textarea,select,svg,canvas,nav,h1,#gm,[data-stu],.chip,.nm,.sc,.scard,.cast,.topbar,.ttabs,.calc-row,.sources,#bsel,.uepick,.nostu,.bxstb,.bxph'; /* pkgL2: boss Stats phase/part labels (Wakamo/Hovercraft...) are plain text, never student links */
function wrapStu(root){if(!root)return;const re=new RegExp(STUSRC,'gu'),hits=[];
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:x=>{re.lastIndex=0;
  return re.test(x.nodeValue)&&!x.parentElement.closest(STU_SKIP)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
 while(w.nextNode())hits.push(w.currentNode);
 hits.forEach(x=>{const f=document.createDocumentFragment(),s=x.nodeValue;let i=0;
  for(const m of s.matchAll(re)){f.append(s.slice(i,m.index));
   const sp=document.createElement('span');sp.className='stu';sp.dataset.stu=m[0];sp.textContent=m[0];f.append(sp);i=m.index+m[0].length;}
  f.append(s.slice(i));x.replaceWith(f);});}
wrapStu(document.body);
// parts that re-render: wrap again after each redraw
const stuMO=new MutationObserver(ms=>ms.forEach(m=>wrapStu(m.target)));
['bcard','bpick','csum'].forEach(id=>{const el=document.getElementById(id);if(el)stuMO.observe(el,{childList:true});});

// ===== game shell: one screen at a time (hash = screen or a section inside it), student + line on the left =====
const CAST={home:['Hina (Dress)','Chào mừng trở lại, Sensei. Hôm nay mình bắt đầu từ đâu?'],
 raid:['Kisaki','Lịch Total Assault và Grand Assault đã có. Xem cơ chế boss trước khi vào trận nhé.'],
 frr:['Plana','Xác thực hoàn tất. Chào mừng Sensei đến Final Restriction Release.'],
 banner:['Ibuki (Swimsuit)','Banner mới nè Sensei! Xem có nên quay không rồi hẵng tiêu pyroxene nha~'],
 pvp:['Shiroko (Swimsuit)','...Đánh hết 5 vé rồi hãy bấm nhận thưởng ngày.'],
 ue:['Seia','Eligma có hạn, Sensei. Chi theo đúng lịch raid sắp tới.'],
 tasks:['Iwabitsu Ayumu','S-Sensei… danh sách việc cần làm em đã chuẩn bị sẵn rồi ạ. Xong việc nào, Sensei tích vào giúp em nhé ạ.'],
 students:['Hanako (Swimsuit)','Cả 216 học sinh đều ở đây. Bấm vào ai cũng xem được hồ sơ ạ.'],
 boss:['Hoshino (Armed)','Đọc kỹ mấy dòng "Bắt buộc" rồi hẵng vào trận nhé~']};
document.querySelectorAll('.screen').forEach(s=>{const k=s.dataset.cast||'home',[n,t]=CAST[k]||[],c=s.querySelector('.cast');
 // TA/GA: Rin, Kế hoạch UE: Aoi, FRR: Plana (Spine, loaded later) beside the game's dialogue box; the CAST portrait only shows if the Spine files fail
 const TK={raid:'Nanagami Rin',frr:'Plana',ue:'Oki Aoi',tasks:'Iwabitsu Ayumu',banner:'Sora',pvp:'Yuraki Momoka'}[k];
 if(TK){c.classList.add('talk');c.innerHTML=`<div class="l2d"></div><div class="dlg"><b>${TK}</b><p></p><i><img class="dlgarr" src="Icons/badge/rp-marker-down-grey.png" alt="" aria-hidden="true"></i></div><div class="fx"></div>`;return;}
 // screens without a Live2D student on duty (Học sinh, Cơ chế boss, Joint Firing Drill): no static portrait any more, the content takes
 // the full width. To put a student here later: add a Spine entry in CH and the screen's key to TK above.
 if(k!=='home'){s.classList.add('nocast');c.remove();return;}
 c.innerHTML=porImg(n,'cpor')+`<div class="bubble"><b class="stu" data-stu="${n}">${n}</b>${t}</div>`;});
const SCR=[...document.querySelectorAll('.screen')];
// ----- Apple-style zoom between screens -----
// opening: the new screen grows out of the tile / dock icon / top-bar pill that was tapped; closing (back to the lobby):
// it shrinks back into the thing that opened it. The lobby keeps its scroll position so the tile is where it was.
const ZM={orig:{},tap:null,tapT:0,homeY:0,run:[],tok:0};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){ZM.tap=a;ZM.tapT=performance.now();ZM.tapR=a.getBoundingClientRect();}},true);
// jump the page without the CSS smooth scrolling (html{scroll-behavior:smooth}): a page still gliding while the zoom
// measures its start / end boxes made screens opened from a scrolled lobby (PvP, UE...) grow from the middle
function zJump(y,el){const H=document.documentElement,b=H.style.scrollBehavior;H.style.scrollBehavior='auto';
 if(el)el.scrollIntoView({block:'start'});else window.scrollTo(0,y);H.style.scrollBehavior=b;}
const decHash=s=>{try{return decodeURIComponent(s)}catch(e){return s}}; // a hand-typed '#%' hash must not kill route()
const zScrOf=a=>{const t=a&&document.getElementById(decHash((a.getAttribute('href')||'').slice(1)));return t&&t.closest('.screen');};
function zVis(a){if(!a||!a.isConnected)return null;const r=a.getBoundingClientRect();
 return r.width>4&&r.height>4&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth?r:null;}
const zCand=sc=>[...document.querySelectorAll('#home .tile,#dock a,.tb-res a,#mbx a.nw-ic')].filter(a=>zScrOf(a)===sc);
function zOrigin(sc){const t=ZM.tap&&performance.now()-ZM.tapT<1200&&zScrOf(ZM.tap)===sc?ZM.tap:null;
 // the tapped element's box taken at the moment of the tap = FLIP "First"
 if(t&&ZM.tapR&&ZM.tapR.width>4){ZM.orig[sc.id]=t;return ZM.tapR;}
 for(const a of [t,...zCand(sc)]){const r=zVis(a);if(r){ZM.orig[sc.id]=a;return r;}}return null;}
// closing: make sure the tile it shrinks into is on screen (scroll the lobby to it if needed), then measure it
function zTarget(sc){const o=ZM.orig[sc.id];let r=zVis(o);
 if(o&&o.isConnected&&!r){const q=o.getBoundingClientRect();if(q.width>4){zJump(scrollY+q.top-innerHeight/2+q.height/2);ZM.homeY=scrollY;r=zVis(o);}}
 if(r)return r;for(const a of zCand(sc))if((r=zVis(a)))return r;return null;}
const ZD=document.createElement('div');ZD.id='zdim';SCR[0].parentNode.appendChild(ZD);
const ZE='cubic-bezier(.32,.72,0,1)';
// ends (or aborts) the running zoom: drop every animation, unpin, and give a pinned screen that ended up current its scroll back
function zClean(){const L=ZM.live;ZM.live=null;ZM.run.forEach(a=>{try{a.cancel()}catch(_){}});ZM.run=[];
 (ZM.kids||[]).forEach(c=>c.style.transformOrigin='');ZM.kids=[];
 SCR.forEach(s=>{if((L||s.classList.contains('zleave'))&&s!==curScr)s.classList.remove('on');s.classList.remove('zleave','zmove','zfix');
  s.style.top=s.style.height=s.style.transformOrigin='';});
 ZD.classList.remove('z');window.l2dRefit&&l2dRefit();if(L&&L.a===curScr)zJump(L.y);else if(L&&L.fy!=null&&L.b===curScr)zJump(L.fy);}
function zoomScr(prev,sc,from,prevTop,prevY){
 const tb=Math.max(0,document.getElementById('topbar').getBoundingClientRect().bottom),W=innerWidth,Hv=innerHeight-tb,closing=sc.id==='home';
 // (desktop only: route() never zooms at <=900px, phones switch screens instantly)
 // the old screen stays where it was (pinned, same scroll) while the new one zooms over it, or zooms away over the lobby
 prev.classList.add('on','zleave');prev.style.top=tb+'px';prev.style.height=Hv+'px';prev.scrollTop=Math.max(0,tb-prevTop);
 const mover=closing?prev:sc,back=closing?sc:prev;
 // the opening screen also becomes its own fixed, window-sized layer (like the closing one), on every device: it opens at
 // the top of the window whatever the page scroll was, and the page under it can't scroll while both are pinned
 let fixY=null;
 if(!closing){const t0=mover.getBoundingClientRect().top;fixY=scrollY;
  mover.classList.add('zfix');mover.style.top=tb+'px';mover.style.height=Hv+'px';mover.scrollTop=Math.max(0,tb-t0);}
 mover.classList.add('zmove');
 const r=(closing?zTarget(prev):from)||{left:W*.3,top:tb+Hv*.35,right:W*.7,bottom:tb+Hv*.65,width:W*.4,height:Hv*.3};
 // closing runs ~20% faster than opening; opacity steps are linear so the cross-fade lands in the first / last ~120 ms
 const o={duration:closing?330:420,easing:ZE,fill:'both'},ol={...o,easing:'linear'};
 const k=(a,z)=>closing?[z,a]:[a,z],fadeIn=closing?[{opacity:1},{opacity:1,offset:.7},{opacity:0}]:[{opacity:0},{opacity:1,offset:.3},{opacity:1}];
 const A=[mover.animate(fadeIn,ol)];
 {
  const px=v=>Math.max(0,v).toFixed(1)+'px',rad=Math.min(18,r.height/3,r.width/3),bw=mover.getBoundingClientRect().width||W;
  let small={clipPath:`inset(${px(r.top-tb)} ${px(bw-r.right)} ${px(tb+Hv-r.bottom)} ${px(r.left)} round ${rad}px)`};
  let big={clipPath:'inset(0px 0px 0px 0px round 0px)'};
  const ot=ZM.orig[(closing?prev:sc).id];
  if(ot&&ot.matches&&ot.matches('#home .tile')){
   const mr=mover.getBoundingClientRect(),ox=mr.left,oy=mr.top,skd=parseFloat(getComputedStyle(ot).getPropertyValue('--sk'))||0,
    T=Math.tan(-skd*Math.PI/180)*r.height/2,cr=Math.min(14,r.height/4,r.width/4);
   const poly=(C,R)=>'polygon('+C.map((c,i)=>{const p=C[(i+3)%4],n=C[(i+1)%4],u=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/d,(b[1]-a[1])/d];};
     const a=u(c,p),b=u(c,n),P=[c[0]+a[0]*R,c[1]+a[1]*R],Q=[c[0]+b[0]*R,c[1]+b[1]*R];
     return [0,1/3,2/3,1].map(t=>{const s=1-t;return `${(s*s*P[0]+2*s*t*c[0]+t*t*Q[0]-ox).toFixed(1)}px ${(s*s*P[1]+2*s*t*c[1]+t*t*Q[1]-oy).toFixed(1)}px`;}).join(',');}).join(',')+')';
   small={clipPath:poly([[r.left+T,r.top],[r.right+T,r.top],[r.right-T,r.bottom],[r.left-T,r.bottom]],cr)};
   big={clipPath:poly([[ox,oy],[ox+mr.width,oy],[ox+mr.width,oy+mr.height],[ox,oy+mr.height]],0)};}
  A.unshift(mover.animate(k(small,big),o));}
 // "zoom" feel without touching the room picture: the screen box itself never scales (its fixed background stays put), only
 // what stands inside it (student, panels) grows from ZS to full size around the tapped tile; the page behind eases back to ZB
 const ZS=.9,ZB=.96,cxr=(r.left+r.right)/2,cyr=(r.top+r.bottom)/2,kids=[];
 const grow=(s,from,to,ox,oy)=>[...s.children].forEach(c=>{if(c.id==='zdim')return;const q=c.getBoundingClientRect();if(!q.width||!q.height)return;
  c.style.transformOrigin=`${(ox-q.left).toFixed(1)}px ${(oy-q.top).toFixed(1)}px`;kids.push(c);A.push(c.animate(k({transform:`scale(${from})`},{transform:`scale(${to})`}),o));});
 grow(mover,ZS,1,cxr,cyr);grow(back,1,ZB,W/2,tb+Hv/2);ZM.kids=kids;
 ZD.classList.add('z');A.push(ZD.animate(k({opacity:0},{opacity:1}),o));
 // cross-fade: the tapped lobby tile melts away as the screen grows out of it (and comes back as the screen shrinks into it)
 const tile=ZM.orig[mover.id];
 if(tile&&tile.matches('#home .tile'))A.push(tile.animate(closing?[{opacity:0},{opacity:0,offset:.72},{opacity:1}]:[{opacity:1},{opacity:0,offset:.28},{opacity:0}],ol));
 const L={a:prev,b:sc,y:prevY,fy:fixY};ZM.live=L;ZM.run=A;
 A[0].onfinish=()=>{if(ZM.live===L)zClean();};}
// interrupting: tapping back to where the running zoom started turns it around from the exact frame it is on
function zReverse(sc){const L=ZM.live;if(!L||!ZM.run.length||sc!==(curScr===L.b?L.a:L.b))return false;
 ZM.run.forEach(a=>{const r=a.playbackRate>0?-1.25:1;a.updatePlaybackRate?a.updatePlaybackRate(r):(a.playbackRate=r);});
 curScr=sc;window.__scr=sc.id;mDuck(sc.id);window.__bgmSync&&window.__bgmSync(sc.id);return true;}
let curScr=null;
// dragging a desktop window across 900px switches to / from the narrow layout live (Dock, stacked student + panel, lobby crop):
// a running zoom is finished at once and every size-dependent part (Live2D cameras, lobby scene) is re-measured right away
{const mq=matchMedia('(max-width:900px)'),f=()=>{zClean();requestAnimationFrame(()=>dispatchEvent(new Event('resize')));};
 mq.addEventListener?mq.addEventListener('change',f):mq.addListener(f);}
function zUI(sc){document.getElementById('tbTitle').textContent=sc.dataset.title;document.getElementById('tbBack').hidden=sc.id==='home';
 document.querySelectorAll('#dock a').forEach(a=>a.classList.toggle('on',zScrOf(a)===sc));}
function route(){const h=decHash(location.hash.slice(1))||'home';let el=document.getElementById(h),sc=el&&el.closest('.screen');
 if(!sc){sc=document.getElementById('home');el=null;}
 if(zReverse(sc)){zUI(sc);return;}
 zClean();
 const prev=curScr,moved=prev&&prev!==sc,skip=ZM.skip;ZM.skip=0;
 const anim=moved&&!skip&&!matchMedia('(max-width:900px)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const from=anim&&sc.id!=='home'?zOrigin(sc):null,prevTop=prev?prev.getBoundingClientRect().top:0,prevY=scrollY;
 if(moved&&prev.id==='home')ZM.homeY=scrollY;
 SCR.forEach(s=>{s.classList.toggle('on',s===sc);if(moved)s.classList.toggle('nz',anim&&s===sc);});curScr=sc;
 // perf2: screen state as body classes (was body:has(#home.on/#s-jfd.screen.on))
 document.body.classList.toggle('scr-home',sc.id==='home');
 document.body.classList.toggle('scr-jfd',sc.id==='s-jfd');
 document.documentElement.classList.toggle('scr-jfd',sc.id==='s-jfd');
 window.__scr=sc.id;if(moved)mDuck(sc.id);window.__bgmSync&&window.__bgmSync(sc.id);if(moved&&window.l2dRefit)l2dRefit();
 zUI(sc);
 const first=sc.querySelector('.pane>*'),deep=el&&el!==sc&&el!==first,wantY=sc.id==='home'&&moved?ZM.homeY:0;
 if(moved){if(deep)zJump(0,el);else zJump(wantY);}
 else if(deep)el.scrollIntoView({block:'start',behavior:'smooth'});else scrollTo({top:0,behavior:'smooth'});
 // started in the next frame (still before it is painted), so the other hashchange handlers (lobby voice stop, greetings)
 // first see only the new screen as "on"; the scroll is set again there in case the browser moved it meanwhile
 if(anim)requestAnimationFrame(()=>{if(curScr!==sc||prev.classList.contains('on'))return;
  if(deep)zJump(0,el);else if(Math.abs(scrollY-wantY)>1)zJump(wantY);zoomScr(prev,sc,from,prevTop,prevY);});}
// Esc closes the open screen back into its tile, unless a popup is showing (student sheet #gm, "?" help #hpop, matchup #apop,
// a frame's source note details.qh): that one closes first. One selector check, not a getComputedStyle scan of the whole page
addEventListener('keydown',e=>{if(e.key!=='Escape')return;
 /* tip1: Esc closes the open tooltip layer first, only then the screen */
 const skt=document.getElementById('sktip');
 if(skt&&skt.classList.contains('show')){skHideTip();return;}
 const ton=document.querySelector('.btag.tip-on,#teams.bx .bxa.tip-on');
 if(ton){ton.classList.remove('tip-on');ton.blur();document.querySelectorAll('#teams.bx .bxrow.tip-open').forEach(y=>y.classList.remove('tip-open'));return;}
 if(!curScr||curScr.id==='home')return;
 const qh=curScr.querySelector('details.qh[open]');if(qh){qh.open=false;qh.querySelector('summary').focus({preventScroll:true});return;}
 const pop=document.querySelector('#gm.on,#hpop.on,#apop:not([hidden]),#fpop:not([hidden]),#setPop:not([hidden]),#ubpop:not([hidden])');
 if(!pop)location.hash='#home';},true);
addEventListener('hashchange',route);
document.getElementById('tbBack').addEventListener('click',()=>{location.hash='#home';});
// lobby tiles and top-bar numbers from the live data
// lobby cards Học sinh / Cơ chế boss: a random owned student and a random boss, drawn once per page load (fillShell re-runs on
// every Eligma keystroke, so the pick is kept). The boss avoids the one on the TA·GA card. A student without a Portrait_Full file
// draws again (5 tries), then the picture is dropped like any missing portrait.
const lbRnd=a=>a[Math.random()*a.length|0],lbPool=Object.keys(OWN);
const lbStu=lbRnd(lbPool)||'Hanako (Swimsuit)';let lbBoss=null;
function lbStuErr(el){const t=+(el.dataset.t||0);if(t>=5){el.remove();return;}el.dataset.t=t+1;el.src=`Portrait_Full/${avFile(lbRnd(lbPool))}.webp`;}
function fillShell(){const now=new Date();
 document.getElementById('rStu').textContent=Object.keys(OWN).length;
 const when=(b,on)=>on?`còn ${days(b.E-now)} ngày`:now<b.S?`mở sau ${days(b.S-now)} ngày`:'đã kết thúc';
 // the raid the lobby card / top bar feature: whichever of TA and GA comes first for the player (FRR has its own card). Open beats
 // coming, coming beats ended; between two of the same kind, the nearer date wins. The runner-up goes in the card's sub line.
 const rk=(b,on)=>on?[0,b.E]:now<b.S?[1,b.S]:[2,-b.E];
 const RAIDS=MODES.map(([m])=>{const b=pick(m,now);return b&&[b,now>=b.S&&now<=b.E,m];}).filter(Boolean)
  .sort((p,q)=>{const a=rk(p[0],p[1]),c=rk(q[0],q[1]);return a[0]-c[0]||a[1]-c[1];});
 const [fr,fl,fm]=RAIDS[0],other=RAIDS[1],anyOn=RAIDS.some(x=>x[1]);
 document.getElementById('rTA').textContent=`${fm} ${fr.n} · ${when(fr,fl)}`;
 const nb=BAN.flatMap(x=>x.E>=now?x.st.filter(s=>!(s[0] in OWN)&&s[7]==='go').map(s=>[s[0],x]):[])[0];
 document.getElementById('rBan').textContent=nb?`${nb[0]} · ${dshort(nb[1].S)}`:'Chưa cần quay';
 const T=id=>document.getElementById(id),dot=el=>el.querySelector('.dot')||el.insertAdjacentHTML('beforeend','<span class="dot"></span>');
 // fillShell runs on every keystroke in the Eligma box: rebuild a card's picture only when it is a different picture
 // (rewriting innerHTML re-downloads/decodes the images and drops the scene image lobbyBG added)
 const pic=(el,h)=>{const g=el.querySelector('.tbg');if(g.dataset.p!==h){g.dataset.p=h;g.innerHTML=h;}};
 const r=T('tRaid');pic(r,bossLobby(fr.k));
 r.querySelector('.ttag').textContent=fl?`${fm} · còn ${days(fr.E-now)} ngày`:now<fr.S?`${fm} · mở sau ${days(fr.S-now)} ngày`:'';
 r.querySelector('small').textContent=`${fm} ${fr.n}: ${when(fr,fl)}`+(other?` · ${other[2]} ${other[0].n}: ${when(other[0],other[1])}`:'');if(anyOn)dot(r);
 const cb=BAN[curBan(now)],bl=!!cb&&cb.S<=now&&now<=cb.E,b=T('tBan');
 if(cb){const top=cb.st.find(s=>!(s[0] in OWN)&&s[7]==='go')||cb.st[0];
  pic(b,porImg(top[0],''));b.querySelector('.ttag').textContent=bl?`Còn ${days(cb.E-now)} ngày`:`Mở sau ${days(cb.S-now)} ngày`;
  b.querySelector('small').textContent=cb.st.map(s=>s[0]).join(' · ');if(bl)dot(b);}
 else{b.querySelector('.ttag').textContent='';b.querySelector('small').textContent='Chưa có lịch banner mới';}
 // Dock badges (phone): days left of the open raid / banner only — a badge means real work (uxg1), no static roster count
 const dl=RAIDS.filter(x=>x[1]).map(x=>days(x[0].E-now)),sb=(id,v,t)=>{const e=T(id);if(e){e.textContent=v;e.title=t||'';}};
 sb('dTA',dl.length?Math.min(...dl):'',dl.length?`Raid đang mở, còn ${Math.min(...dl)} ngày`:'');
 sb('dBan',bl?days(cb.E-now):'',bl?`Banner đang mở, còn ${days(cb.E-now)} ngày`:'');
 const p=T('tPvp');pic(p,porImg('Shiroko*Terror',''));p.querySelector('small').textContent=`Season ${PVS.n} · đồng hồ, meta, đội`;
 pic(T('tStu'),`<img class="" src="Portrait_Full/${avFile(lbStu)}.webp" alt="" loading="lazy" onerror="lbStuErr(this)">`);
 const u=T('tUe'),f=planFor(Math.max(0,+eliIn.value||0)).rows.find(x=>x.st==='ok');pic(u,porImg('Seia',''));
 u.querySelector('.ttag').textContent=f?`Tiếp: ${f.n} UE ${f.t}★`:'';
 if(!lbBoss){const o=BOSS_KEYS.filter(k=>k!==fr.k);lbBoss=lbRnd(o.length?o:BOSS_KEYS);}
 pic(T('tBoss'),bossLobby(lbBoss));
 lobbyBG();}
// lobby boss cards: the same Boss_Portrait <img> the rest of the page uses (bossImg, with its own file-name map and fallback),
// tagged class "strip" so the lobby CSS can frame it on the boss's face
function bossLobby(k){return bossImg(k,'Portrait','').replace(/<img\b/,'<img data-strip="1"');}
// scene behind the lobby cards (wiki "Background images"): [day, night]; night shows in dark mode. Local copy BG/<file>.jpg first
// (get_bg.ps1 downloads them, needed for GitHub Pages), the wiki's image server as fallback (hash path read from each file page).
// An entry with its own extension (BG_Joint_Firing_Drill.webp, the user's own picture) is local only: no .jpg, no wiki fallback.
const bgI=(f,c)=>{const n=f.split('/').pop(),own=/\.\w+$/.test(n);
 return `<img class="bgi${c}" alt="" loading="lazy" decoding="async" src="BG/${own?n:n+'.jpg'}"${own?'':` onerror="this.onerror=null;this.src='https://static.wikitide.net/bluearchivewiki/${f}.jpg'"`}>`;};
const LBG={tStu:['4/4b/BG_ClassRoom','9/94/BG_ClassRoom_Night'],tBoss:['4/41/BG_AbydosRuinArea','0/04/BG_AbydosRuinArea_Night'],
 tTask:['2/29/BG_CityOffice','c/c7/BG_CityOffice_Night'],tLock:['BG_Joint_Firing_Drill.webp'],tSrv:['4/4b/BG_ClassRoom','9/94/BG_ClassRoom_Night'],
 tFrr:['BG_AronaRoom_Night2']};
function lobbyBG(){for(const id in LBG){const g=document.querySelector('#'+id+' .tbg');if(!g||g.querySelector('.bgi'))continue;
 const[d,n]=LBG[id];g.insertAdjacentHTML('afterbegin',n?bgI(d,' day')+bgI(n,' night'):bgI(d,''));}}
fillShell();eliIn.addEventListener('input',fillShell);
// ===== Joint Firing Drill card on the lobby (the old locked BETA tile); schedule JFD / JFDG is defined next to SCHED =====
// The card follows the real clock: checked every second while the lobby is on screen (so it opens / locks right on time), but the
// DOM is only written when a string changes. The time left is shown to the minute on purpose: the auto-compact and icon scripts
// watch the tiles' text, a per-second number would make them re-measure the lobby every second.
const jfdTile=(()=>{const t=document.getElementById('tLock');if(!t)return ()=>{};const tag=t.querySelector('.ttag'),lab=t.querySelector('.tlab');
 const put=(el,v)=>{if(el&&el.textContent!==v)el.textContent=v;};let key='';
 return ()=>{const now=new Date(),b=pick('JFD',now,JFD),on=now>=b.S&&now<=b.E,soon=now<b.S;
  // rebuild the card only when the season or its state changes
  const k=b.s+(on?1:soon?0:2);
  // always open (owner 03/12: "mở khoá hẳn"): between seasons the card still enters the guide screen, which shows the next season
  if(k!==key){key=k;t.classList.remove('lock');t.classList.add('open');t.removeAttribute('aria-disabled');
   const arm=AR[b.a][1].replace('Giáp ',''),gn=JFDG[b.g],pr=b.p?' (dự đoán theo lịch JP)':'';
   lab.innerHTML=`<b>${on?b.t:'Joint Firing Drill'}</b><small></small>`;
   t.title=on?`Joint Firing Drill · ${b.t} Exercise · giáp ${arm} · ${gn}`
    :soon?`Joint Firing Drill · đợt sau: ${b.t} Exercise, mở ${VN(b.S)} (giờ VN)${pr}`:'Joint Firing Drill · chưa có lịch đợt mới';
   tag.textContent=on?'Đang mở':soon?'Sắp mở':'';
   const d=t.querySelector('.dot');if(on&&!d)t.insertAdjacentHTML('beforeend','<span class="dot"></span>');else if(!on&&d)d.remove();}
  // left() = "6 ngày 17:06:12"; the seconds are cut (see above)
  put(lab.querySelector('small'),on?'còn '+left(b.E-now).slice(0,-3):soon?`mở sau ${days(b.S-now)} ngày`:'chưa có lịch');};})();
jfdTile();
// ===== Final Restriction Release card on the lobby (#tFrr, opens the FRR screen): same two states as the Joint Firing Drill card
// (.open / .lock). Text is to the day, so a check once a minute is enough; the DOM is only written when a string changes.
const frrTile=(()=>{const t=document.getElementById('tFrr');if(!t)return ()=>{};const tag=t.querySelector('.ttag'),sm=t.querySelector('.tlab small');
 const put=(el,v)=>{if(el&&el.textContent!==v)el.textContent=v;};
 return ()=>{const now=new Date(),b=pick('FRR',now,FRR),on=now>=b.S&&now<=b.E,soon=now<b.S;
  const g=t.querySelector('.tbg'),bk=b.k||b.n;
  if(g&&g.dataset.p!==bk){g.dataset.p=bk;g.querySelectorAll('img[data-strip]').forEach(x=>x.remove());g.insertAdjacentHTML('beforeend',bossLobby(bk));}
  // frr1 (owner 08/12/2026: "mở khóa FRR"): always open like the Joint Firing Drill card; between seasons it shows the next season
t.classList.remove('lock');t.classList.add('open');t.removeAttribute('aria-disabled');
  const arm=AR[b.a][1].replace('Giáp ',''),gn=JFDG[b.g];
  put(tag,on?'Đang mở':'');
  put(sm,on?`${b.n} · còn ${days(b.E-now)} ngày`:soon?`${b.n} · mở sau ${days(b.S-now)} ngày`:'chưa có lịch');
  t.title=`Final Restriction Release · ${b.n} · giáp ${arm} · ${gn}`;
  const d=t.querySelector('.dot');if(on&&!d)t.insertAdjacentHTML('beforeend','<span class="dot"></span>');else if(!on&&d)d.remove();};})();
// a locked lobby card (JFD / FRR between seasons, owner's rule 03/12) can't be entered: the tap only gives it a short shake,
// the "mở sau … ngày" line already says when it opens. Capture phase, so the screen zoom never starts
document.addEventListener('click',e=>{const t=e.target.closest('#home .tile.lock');if(!t)return;e.preventDefault();e.stopPropagation();
 t.classList.remove('nope');void t.offsetWidth;t.classList.add('nope');},true);
// ===== Final Restriction Release screen (#s-frr): the open (or next) season card + the suggested team side by side, the
// season list underneath, the mode's rules in the "?" note. Same building blocks as TA/GA (.lc card, pills(), whenHTML(), .lsched).
// Rules: bluearchive.wiki "Limit Break Assault" + Fandom "Unrestricted Decisive Battle" (read 01/12/2026).
const FRR_RULE=['Đội <b>10 người: 6 Striker + 4 Special</b>, trần cost <b>20</b>, cầm <b>5 thẻ EX</b> cùng lúc.',
 'Chỉ <b>1 đội, 1 trận</b>: không đổi đội giữa chừng như TA/GA, boss hồi đầy mỗi lần đánh lại.',
 'Được <b>mượn 1 học sinh</b> của bạn bè / câu lạc bộ (chỉ mất lượt mượn khi thắng).',
 'Không tốn AP, đánh lại thoải mái. Mở sau khi xong Mission 5-1.',
 '<b>5 khu</b>, mỗi khu nhiều tầng: thắng tầng cao nhận luôn thưởng các tầng thấp hơn; xong tầng cuối mở khu sau.',
 'Tầng càng cao boss càng mạnh và có thêm skill. Boss đổi hệ tấn công ở tầng cao: Set, Tiphareth và Chokmah giáp vàng từ <b>tầng 50</b>, Chokmah giáp xanh từ <b>tầng 75</b>; tầng thấp hơn boss đánh thường.',
 'Nguồn chính của <b>Training WB</b> (mở Potential). Mỗi mùa khoảng 1 tháng, tiến độ reset khi mùa mới mở.'];
/* boss attack type by floor: [ammo, first floor]. Chokmah blue armor
   switches at 75, every other recorded season at 50. */
const FRRATK=b=>b.k==='Chokmah'?['M',b.a==='special'?75:50]:b.k==='Tiphareth'?['P',50]:['E',50];
function renderFrr(){const g=document.getElementById('fgrid');if(!g)return;const now=new Date(),b=pick('FRR',now,FRR);
 const st=stOf(b,now),bk=b.k||b.n;
 const page=b.k&&BOSSES3.some(x=>keyOf(x)===b.k);
 // same card as TA/GA: name + icon pills, one-line dates; terrain sits in the status line ("lịch dự đoán" + rules live in the ? note).
 // Right of it, the suggested team (the old "Khác TA / GA ở đâu" card is gone: its rules are listed in the ? note)
 const atk=FRRATK(b);
 g.innerHTML=`<div class="lc"><div class="lbg">${bossImg(bk,'Portrait',bk==='Set'?'tall':'')}</div><div class="mode">FINAL RESTRICTION RELEASE · ${JFDG[b.g]}${stag(b,now)}<span class="st ${st[0]}">${st[1]}</span></div>
  <h3 class="lch">${bossImg(bk,'Icon','lci')}<span class="lnm">${b.n}</span><span class="lpills">${pills([b.a],'')}<button type="button" class="lpill" data-pt="${atk[0]}" data-bk="${bk}" data-tip="Boss bắn ${AM[atk[0]][1]} từ tầng ${atk[1]}" aria-label="Boss bắn ${AM[atk[0]][1]} từ tầng ${atk[1]}: Striker nên mặc giáp gì"><span class="tag ${AM[atk[0]][0]}">${AM[atk[0]][1]} từ tầng ${atk[1]}</span></button></span></h3>
  ${whenHTML(b,now,'Chưa có lịch mùa tiếp theo.')}<p class="lnote">Tầng 1–${atk[1]-1} boss đánh thường; từ tầng ${atk[1]} boss bắn ${AM[atk[0]][1]}.</p>
  ${page?`<button class="go" data-k="${b.k}">Xem cơ chế ${b.n} →</button>`:`<p class="sub">Cơ chế ${b.n} đang được tra (JP trước), sẽ có ở mục Cơ chế boss.</p>`}</div>
  <div class="lc fteam avo">${frrTeam(b)}</div>`;
 const rl=document.getElementById('frrRules');if(rl&&!rl.children.length)rl.innerHTML=FRR_RULE.map(x=>`<li>${x}</li>`).join('');
 const dd=dshort;
 document.getElementById('fsched').innerHTML='<h4>📅 Lịch FRR Global sắp tới</h4><div class="lsg">'+FRR.map(x=>({...x,S:new Date(x.s),E:new Date(x.e)})).filter(x=>x.E>=now).slice(0,3)
  .map(x=>{const on=x.S<=now,a=AR[x.a],k=x.k&&BOSSES3.some(y=>keyOf(y)===x.k);
   const nm=`<b>${bossImg(x.k||x.n,'Icon','bsi')}${x.n}</b>`;
   return `<div class="ls${on?' on':''}" style="--c:${a[4]}"><span class="lm">FRR · ${on?'đang mở':'sắp tới'} · ${JFDG[x.g]}${stag(x,now)}</span>
   <span class="lrw">${k?`<a href="#teams" class="bl" data-k="${x.k}">${nm}</a>`:nm}<span class="la">${pills([x.a],'',1)}</span></span>
   <span class="ld">${dd(x.S)} → ${dd(x.E)}</span></div>`;}).join('')+'</div>';
 document.getElementById('fupd').textContent='Giờ Việt Nam (UTC+7) · mùa đang mở theo patch notes Global; mùa sau ghi Dự đoán/Ngày suy trên thẻ.';}
// ===== Joint Firing Drill guide screen (#jfd, opened from the lobby card) =====
// Terrain grade of every roster student: Blue Archive Wiki "Characters" table (read 24/11/2026), wiki names mapped to the Global
// ones used here. 3 letters = Đô thị · Ngoài trời · Trong nhà (the table's three terrain columns, in that order).
const JTR={};('Hina (Dress):DAS|Hanako (Swimsuit):SAD|Neru (School):SAD|Hoshino (Armed):ASD|Hoshino (Swimsuit):SAD|Mika (Swimsuit):SAD|Aris (Armed):SDA|Kei:SDA'
 +'|Mari (Pop Idol):DSB|Kisaki:BDS|Rio:ADS|Nagisa (Swimsuit):SAD|Himari (Armed):BDS|Shiroko (Swimsuit):BSD|Michiru (Dress):DBS|Iroha (Swimsuit):SAD|Ibuki (Swimsuit):SAD'
 +'|Mika:DAS|Shiroko*Terror:DSA|Wakamo:ADS|Kokona:SBD|Hikari:DBS|Satsuki (Swimsuit):SBD|Fuuka (New Year):BDS|Hare (Camp):DSB|Kayoko (New Year):BDS|Aru (Dress):DBS'
 +'|Seia:BDS|Seia (Swimsuit):SBD|Suzumi (Magical):SDB|Himari:SBD|Ako:DBS|Reisa (Magical):SDB'
 +'|Tsubaki:AAD|Koharu:DSB|Iori:CCS|Aru:SBD|Nozomi:DBS|Maki:CSC|Rio (Armed):SBD|Shun:SBD|Kurumi:SBD|Niko:SDB|Makoto (Swimsuit):BDS|Tsukuyo (Dress):DSB|Yuuka (Track):BDS'
 +'|Mine:BSD|Midori (Maid):DSB|Cherino:BSD|Kanna (Swimsuit):DSB|Ui:BSD|Aris (Maid):SBD|Atsuko:BDS|Sakurako (Pop Idol):DSB|Yuuka (Pajamas):DSB|Sena (Casual):SBD|Kanoe:DBS'
 +'|Haruka (Dress):SBD|Haruka (New Year):CSC|Takane:BDS|Misaki (Swimsuit):DBS'
 +'|Yuuka:BBA|Momoi:AAD|Utaha:ADA|Koharu (Swimsuit):BBB|Serina:ACB|Eimi:SBD|Hanako:ADA|Mari:DAA|Ibuki:CBA|Hibiki:SBB|Iroha:DBS|Haruna (New Year):DSB|Tsurugi:DBS'
 +'|Toki (Armed):ABC|Mine (Pop Idol):BBB|Konoka:SBD|Natsu:DBS|Akane:AAD|Kotama:ACB|Shigure (Hot Spring):BDS|Noa:DBS|Kaede:SDB|Saki:SDB|Miyo:SDB|Reisa:DBS|Neru:DSB'
 +'|Miyako:SDB|Miyako (Swimsuit):DBS|Hinata:DSB|Tsukuyo:BDS|Kazusa:SDB|Natsu (Band):BSD|Juri (Part-Timer):BSD|Asuna (School):BSD|Rabu:ABC|Ui (Swimsuit):BDS'
 +'|Saki (Swimsuit):DBS|Eimi (Swimsuit):DSB|Chinatsu (Hot Spring):DBS|Serina (Christmas):DSB|Nodoka (Hot Spring):BDS|Shizuko (Swimsuit):BBB|Atsuko (Swimsuit):BBB'
 +'|Ayane (Swimsuit):CAB|Akari (New Year):BSD|Kirino (Swimsuit):BBB|Karin (School):BAC|Akane (School):SBD|Ichika (Swimsuit):ABC|Erika:SBD|Tomoe (Qipao):DBS|Saya (Casual):DSB'
 +'|Hasumi (Track):BCA|Hifumi:DSB|Mutsuki:AAD|Midori:BSD|Haruka:CBA|Kayoko:ADA|Junko:BAB|Azusa:BDS|Airi:ADA|Yoshimi:BBB|Momiji:AAD|Pina:ABC|Chinatsu:BBB|Chise:ADA'
 +'|Hina:SCC|Hasumi:BAB|Akari:ABB|Fuuka:AAD|Ayane:DAA|Hanae:ADA|Shizuko:AAB|Suzumi:BBB|Sumire:BDS|Serika:ADA|Asuna (Bunny):DBS|Kotori:BBB|Shimiko:CAB|Haruna:SDB'
 +'|Hoshino:DSB|Izuna:SBD|Shun (Small):SDB|Aoba:BCA|Kirino:DAA|Nonomi:AAD|Mimori:SDB|Airi (Band):BAD|Shiroko:SBD|Asuna:BBB|Saori (Swimsuit):DSB|Sena:BSD|Juri:CBA'
 +'|Hare:ABB|Mashiro:BSD|Renge:SBD|Kanna:SDB|Chiaki:SDB|Reijo:DSB|Meru:BSD|Mina:DBS|Rumi:CCS|Nonomi (Swimsuit):SDB|Ichika:SBD|Megu:DSB|Miyu:SBD'
 +'|Kotori (Cheer Squad):DBS|Haruna (Track):SBD|Wakamo (Swimsuit):SDB|Miyu (Swimsuit):CBA|Akane (Bunny):BDS|Izumi:SDB|Junko (New Year):BBB|Kaho:BSD'
 +'|Hiyori (Swimsuit):DSB|Hifumi (Swimsuit):DBS|Toki (Bunny):BSD|Kotama (Camp):BSD|Sakurako:DSB|Nodoka:BBB|Shigure:DSB|Serika (New Year):CCS|Hiyori:BDS'
 +'|Yuzu (Maid):BCA|Saori:BDS|Umika:BSD|Yuzu:SBD|Mimori (Swimsuit):BDS|Saya:BDS|Karin:DSB|Misaki:BDS|Momoi (Maid):DSB|Moe:DBS|Serika (Swimsuit):DBS|Yukari:SBD'
 +'|Tsubaki (Guide):DSB|Saori (Dress):DBS|Shiroko (Cycling):SBD|Aris:BDS|Chihiro:SDB|Yukari (Swimsuit):DBS|Moe (Swimsuit):DBS|Kasumi:SBD|Nagusa:SBD|Koyuki:SDB'
 +'|Utaha (Cheer Squad):DBS|Izumi (Swimsuit):BAC|Tsurugi (Swimsuit):BCA|Tomoe:CBA|Fubuki:ABC|Michiru:BBB|Renge (Swimsuit):ABC|Chiaki (Swimsuit):BAC|Otogi:BBB|Ikumi:BDS|Mami:BSD')
 .split('|').forEach(p=>{const i=p.lastIndexOf(':');JTR[p.slice(0,i)]=p.slice(i+1);});
const JGI={urban:0,outdoor:1,indoor:2},JGR={S:4,A:3,B:2,C:1,D:0},JGE={indoor:'🌙',outdoor:'☀',urban:'🌐'};
// the 4 exercise types (wiki "Exercises" section): [name, Vietnamese name, how it plays]
const JTYPE=[['Shooting','Bắn bia','3 boss xuất hiện lần lượt; hạ con trước mới tới con sau. Cần DPS đơn mục tiêu mạnh.'],
 ['Defense','Phòng thủ','Địch tràn theo từng đợt như màn Ruins của Commissions. Đợt mới tới khi số địch còn ≤ 128, 120, 102, 82, 62 và 40: cần AoE dọn nhanh.'],
 ['Assault','Đột phá','3 đợt địch, mỗi đợt có 1 totem. Hồi máu cho totem để chồng debuff "nhận thêm damage" lên toàn bộ địch (tối đa 10 tầng): cần healer.'],
 ['Escort','Hộ tống','1 đợt địch nhắm vào Avant Garde-kun (robot phe mình). Avant Garde-kun gục là thua màn: cần giữ nó sống và hạ địch thật nhanh.']];
// reward milestones (wiki table): score reached -> coins added; the running total is worked out below
const JRW=[[0,40],[5500,10],[20300,5],[35100,5],[49900,5],[64700,5],[79500,5],[94300,5],[104950,5],[123900,5],[138700,5],[153500,5],[167570,5],
 [170250,5],[197900,5],[212700,5],[227500,5],[236500,5],[239000,5],[241500,5]];
// ammo that hits the season's armor for 200% (đạn xanh ngọc left out: no student uses it yet)
const jAmmo=a=>Object.keys(MTX).find(k=>k!=='C'&&MTX[k][a]===200);
// suggested team (under the season card): the 6 best roster students per group with grade S / A on the season's terrain; damage dealers and supports must use
// the ammo that counters the armor, tanks / healers only need the terrain. Sorted by grade, then by the season's school bonus.
function jfdTeam(b,am){const gi=JGI[b.g],grade=n=>(JTR[n]||'')[gi]||'',sc=n=>JGR[grade(n)]??-1;
 const sch=n=>{const x=BIO[n.replace(/ \(.*\)$/,'')];return !!(b.sch&&x&&b.sch.includes(x[2]));};
 const L=Object.keys(STAT).filter(n=>n in OWN&&sc(n)>=3),srt=f=>L.filter(f).sort((x,y)=>sc(y)-sc(x)||sch(y)-sch(x)||x.localeCompare(y)).slice(0,6);
 const chip=n=>`<span class="jc">${pnm(n)}<i class="jgr g${grade(n)}" title="Địa hình ${JFDG[b.g]}: ${grade(n)}">${grade(n)}</i>${sch(n)?'<i class="jsb" title="Được buff đạn xanh ở phase 3–4">+100%</i>':''}</span>`;
 const G=[[`Striker gây damage · <span class="tag ${AM[am][0]}">${AM[am][1]}</span>`,n=>STAT[n].a===am&&STAT[n].k&&STAT[n].r==='A'],
  [`Special gây damage · <span class="tag ${AM[am][0]}">${AM[am][1]}</span>`,n=>STAT[n].a===am&&!STAT[n].k&&STAT[n].r==='A'],
  [`Hỗ trợ cùng hệ · <span class="tag ${AM[am][0]}">${AM[am][1]}</span>`,n=>STAT[n].a===am&&'SX'.includes(STAT[n].r)],
  ['Tank &amp; healer hợp địa hình (mọi hệ đạn)',n=>'TH'.includes(STAT[n].r)]];
 return `<div class="jgrid">${G.map(([h,f])=>{const X=srt(f);return `<div class="jk"><h4>${h}</h4><div class="chips">${X.length?X.map(chip).join(''):'<span class="lnote">Roster chưa có ai hợp.</span>'}</div></div>`;}).join('')}</div>
  <p class="lnote">Lọc tự động từ roster và bảng địa hình của wiki, chưa phải đội đã có người kiểm chứng.${b.u?' Giáp và địa hình của đợt này lấy từ ghi chú bàn giao, chưa kiểm tra: xem lại trong game trước khi xếp đội.':''}</p>`;}
// fills the tabs that depend on the season (on = a season is running, else b = the next one). "Mùa này" = the season card
// (armor, terrain, ammo to bring, phase rules, time limits) with the suggested team right under it
function jfdFill(b,on){const $=id=>document.getElementById(id),am=jAmmo(b.a);
 const ended=new Date()>b.E;$('jfdType').innerHTML=JTYPE.map(([k,v,d])=>`<div class="jk${k===b.t?' now':''}"><h4>${k} Exercise · ${v}${k===b.t?` <span class="st ${on?'on':ended?'off':'soon'}">${on?'Đang mở':ended?'Đã kết thúc':'Đợt sau'}</span>`:''}</h4><p>${d}</p></div>`).join('')
  +'<div class="jk"><h4>📜 Luật chung</h4><ul><li>Mỗi đợt cố định <b>1 địa hình</b> và <b>1 loại giáp địch</b>.</li><li>Phase càng cao càng có thêm luật đặc biệt (tối đa 2 luật), có thể buff hoặc phạt đội bạn.</li></ul></div>';
 $('jfdNow').innerHTML=`<div class="jk now"><h4 class="lch">${JGE[b.g]} ${on?'Đang mở':ended?'Đã kết thúc':'Đợt sau'}: ${b.t} Exercise${b.n?' '+b.n:''} · ${JFDG[b.g]}<span class="lpills">${pills([b.a],'')}</span></h4>
   <p>Mang <span class="tag ${AM[am][0]}">${AM[am][1]}</span> (200% lên giáp ${AR[b.a][1].replace('Giáp ','')}) và học sinh bậc <b>S / A</b> ở địa hình ${JFDG[b.g].toLowerCase()}. Cần <b>3 đội riêng</b> cho 3 màn, nên chia đều người mạnh ra 3 đội.</p>
   ${b.r?`<ul>${b.r.map(x=>`<li>${x}</li>`).join('')}</ul>${b.tm?`<p>Giới hạn giờ: phase 1–4 lần lượt <b>${b.tm.join(' · ')}</b>.</p>`:''}`:'<p>Chưa có luật chi tiết của đợt này trên wiki.</p>'}
   ${b.sch?`<p>Ô hồng <i class="jsb">+100%</i> trong đội gợi ý = học sinh ${b.sch.join(' / ')}, được buff đạn xanh ở phase 3–4.</p>`:''}</div>`;
 $('jfdTeam').innerHTML=on?jfdTeam(b,am):ended?`<div class="jk"><h4>🔒 Chưa có đợt mở</h4><p>Đợt gần nhất đã kết thúc và chưa có lịch đợt mới trên trang.</p></div>`:`<div class="jk"><h4>🔒 Chưa có đợt mở</h4><p>Đội gợi ý chỉ hiện khi có đợt đang mở. Đợt sau mở ${VNs(b.S)}${b.p?', dự đoán theo lịch JP':''}.</p></div>`;
 let sum=0;$('jfdRw').innerHTML=`<div class="jgrid"><div class="jk"><h4>🪙 Nhận gì</h4><p>Xong một lượt là nhận <b>Firepower Exercise Coin</b> theo tổng điểm: xong lượt là có ít nhất 40 coin, tối đa <b>140 coin</b> ở 241.500 điểm.</p></div>
  <div class="jk"><h4><img class="ic1 jkic" src="Icons/badge/rp-shop-24h.png" alt="" aria-hidden="true">Shop</h4><p>Coin đổi được <b>mảnh (Eleph) của một số học sinh</b>, <b>Tailor Stone</b> và nguyên liệu kỹ năng. Hàng trong shop làm mới mỗi tháng; xem shop trong game để biết tháng này có eleph của học sinh nào.</p></div></div>
  <div class="jk"><h4>📈 Mốc điểm</h4><div class="tbl-wrap"><table class="jrw"><thead><tr><th>Điểm</th><th>Coin thêm</th><th>Cộng dồn</th></tr></thead><tbody>
   ${JRW.map(([s,c])=>`<tr><td>${fmt(s)}</td><td>+${c}</td><td><b>${sum+=c}</b></td></tr>`).join('')}</tbody></table></div></div>`;}
// ===== JFD map (#jfdMap, 03/12 + jfd1 23/12 + jfdbg1 01/01/2027, owner: background and three cards like the game's
// exercise select): the mode is fixed to its location, never to the calendar order - stadium (jl1) = Shooting,
// hall (jl2) = Defense, sports field (jl3) = Assault / Escort. The open season's card says "Vào", the one next
// season is named at its own location ("Diễn tập tiếp theo" + "Thông tin"), every other location is
// "Coming soon ???" even when later seasons are already in the schedule (owner 29/12/2026 + game screenshot
// 01/01/2027: Escort next on the field, stadium and hall Coming soon). Desktop background = the game-angle
// reconstruction, phone = the portrait outpaint zoomed 1.2x (mockup approved 01/01/2027). Icons: Icons/jfd/wiki/.
const JFE={Shooting:'EnemyInfo_Boxcat_Terror',Escort:'EnemyInfo_Avantgardekun_Millenium_AR',Defense:'EnemyInfo_Sweeper_Decagram_Taser_White',Assault:'EnemyInfo_Totem03_TimeAttack'};
const JFVN={Shooting:'Diễn tập Bắn súng',Defense:'Diễn tập Phòng thủ',Assault:'Diễn tập Đột phá',Escort:'Diễn tập Hộ tống'};
// jfd1 meta is tied to Shooting 16 (Outdoor, blue armor) only: a later Shooting season must not inherit these teams.
// Sources read 23/12/2026: Kamigame + AppMedia JP 09/2026 (same rules), cross-checked with a Global 253,598 run on
// 22/12/2026. Suzumi (Magical) is deliberately absent: JP teams use her, but she is not on Global in 12/2026.
const JFMETA={teams:[
 [['Shiroko*Terror','Asuna','Shun','Akane'],['Ako','Himari'],'Mở Shiroko*Terror → Ako → Himari → Akane → Asuna; sau đó lặp buff và Akane, Shun dùng khi cost sắp tràn. Thay Asuna bằng Sakurako, Aris (Armed), Haruna, Chise hoặc Shun (Swimsuit).'],
 [['Hoshino (Armed)','Kayoko (New Year)','Aru (Dress)','Koharu (Swimsuit)'],['Rio','Shiroko (Swimsuit)'],'Mở Kayoko (New Year) → Rio → Shiroko (Swimsuit) → Aru (Dress) → Hoshino (Armed). Thay Koharu (Swimsuit) bằng Aris (Armed), Haruna, Wakamo, Kokoro hoặc Seia (Swimsuit).'],
 [['Hasumi (Track)','Izuna','Kei','Chinatsu (Hot Spring)'],['Ibuki (Swimsuit)','Kisaki'],'Mở Ibuki (Swimsuit) → Kei → Izuna → Chinatsu (Hot Spring) → Kisaki. Giữ hai Dealer trong vùng buff của Kei; mỗi Box Cat ưu tiên Izuna kéo HP xuống dưới 60% trước khi dồn EX của Hasumi (Track).']],
 core:[['DPS đòn thường và Normal Skill',['Shiroko*Terror','Sakurako','Izuna','Izuna (Swimsuit)']],
  ['DPS dồn EX',['Hoshino (Armed)','Aris (Armed)','Mika (Swimsuit)','Hasumi (Track)','Wakamo','Haruna']],
  ['Buff',['Kayoko (New Year)','Hare (Camp)','Aru (Dress)','Seia (Swimsuit)','Kokoro','Nagisa (Swimsuit)','Ibuki (Swimsuit)','Rio','Kisaki']],
  ['Hồi hoặc giảm cost',['Shiroko (Swimsuit)','Michiru (Dress)','Kisaki','Himari','Shun','Shun (Swimsuit)','Seia']]]};
const JG_='TimeAttackGeas_Icon_';
const JRI={cost:[JG_+'Ally_Buff_RegenCost','Tăng hồi cost cả đội'],exdown:[JG_+'Enemy_Buff_ReduceExDamagedRate','Địch nhận ít damage EX hơn']};
const JARI={special:JG_+'ArmorType_Unarmed',light:JG_+'ArmorType_LightArmor',heavy:JG_+'ArmorType_HeavyArmor',elastic:JG_+'ArmorType_ElasticArmor'};
const JTER={indoor:JG_+'Terrain_Indoor',outdoor:JG_+'Terrain_Outdoor',urban:JG_+'Terrain_Street'};
const jIc=(f,t,c='')=>`<img${c?` class="${c}"`:''} src="Icons/jfd/wiki/${f}.png" alt="${t}" title="${t}" onerror="this.remove()">`;
const JLK='<svg class="jlk" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10V7a4 4 0 0 1 8 0v3"/><rect x="5" y="10" width="14" height="11" rx="2.5"/></svg>';
// season popup in the site's own matchup-popup language (owner 03/12: the game screenshot was only a reference for the content):
// apHead-style header tinted by the enemy armor, the shared date band (whenHTML), then rule / reward rows with the game's icons
function jfdPop(b,on,meta){const ru=[[JTER[b.g],'Địa hình: '+JFDG[b.g]],[JARI[b.a],'Địch mặc '+AR[b.a][1].toLowerCase()],...(b.ri||[]).map(k=>JRI[k])];
 const row=([f,t])=>`<li>${jIc(f,'')}<span>${t}</span></li>`,am=jAmmo(b.a);
 const team=([st,sp,note],i)=>`<section class="jteam"><h6>Đội ${i+1}</h6><div class="jteam-row"><span>Striker</span><div class="chips">${st.map(pnm).join('')}</div></div>
   <div class="jteam-row"><span>Special</span><div class="chips">${sp.map(pnm).join('')}</div></div><p>${note}</p></section>`;
 const metaHTML=meta?`<div class="jmeta">
   <h5 class="aph5">Meta mùa này</h5>
   <div class="jprin">
    <p><b>Mỗi đội ít nhất 2 Damage Dealer</b> để kích hoạt tăng hồi cost ở phase 3–4; Dealer ở hàng Special như Shiroko (Swimsuit) cũng tính.</p>
    <p><b>Phase 4:</b> Box Cat còn từ 60% HP thì damage EX bị giảm mạnh. Mang một DPS đòn thường và Normal Skill để kéo HP xuống dưới 60%, rồi mới dồn EX.</p>
    <p>Box Cat không tấn công nên <b>không cần tank hay healer</b>. Ưu tiên <span class="tag ${AM[am][0]}">${AM[am][1]}</span>, buff cho hai Dealer và một nguồn hồi hoặc giảm cost.</p>
    <p>Mục tiêu đủ <b>140 coin</b> là <b>241.500 điểm</b>. Ba đội dưới đây không trùng học sinh; chip ghi rõ em nào roster của Sensei chưa có.</p>
   </div>
   <h5 class="aph5">Ba đội mẫu không trùng</h5><div class="jteams">${JFMETA.teams.map(team).join('')}</div>
   <h5 class="aph5">Học sinh cốt lõi và thay thế <small>(mỗi frame là các lựa chọn thay thế cùng vai trò)</small></h5>
   <div class="jcore">${JFMETA.core.map(([h,x])=>`<section><h6>${h}</h6><div class="chips">${x.map(pnm).join('')}</div></section>`).join('')}</div>
   <p class="lnote">Cập nhật 23/12/2026 · đối chiếu dữ liệu JP tháng 09/2026 (cùng địa hình, giáp và luật) với đội Global đã đánh thật ngày 22/12/2026. Đội JP có Suzumi (Magical) không đưa lên vì em chưa ra mắt Global ở thời điểm này.</p>
  </div>`:'';
 return `<div class="jpop"><div class="aph" style="--c:${AR[b.a][4]}">${jIc(JFE[b.t]||JFE.Shooting,'','apic')}<div><small>Joint Firing Drill · ${on?'mùa này':'mùa tới'}</small><h4 id="apT">${JFVN[b.t]||b.t+' Drill'}${b.n?' '+b.n:''}</h4></div></div>
  ${whenHTML(b,new Date(),'')}
  <p class="lnote">${on?'Đang mở trong game.':'Lịch, giáp và địa hình là dự đoán theo JP, chưa xác nhận trong game.'}</p>
  <h5 class="aph5">Luật đặc biệt</h5><ul class="jrl">${ru.map(row).join('')}${row([JARI[b.a],'Mang '+AM[am][1]+' (200% lên '+AR[b.a][1].toLowerCase()+')'])}</ul>
  ${b.r?`<ul class="jrl">${b.r.map(x=>`<li><span>${x}</span></li>`).join('')}</ul>`:`<p class="lnote">${(JTYPE.find(x=>x[0]===b.t)||[])[2]||''} Luật phase chi tiết của đợt này chưa được công bố trên trang.</p>`}
  ${metaHTML||`<h5 class="aph5">Đội gợi ý theo roster của bạn</h5>${jfdTeam(b,am)}`}
  <h5 class="aph5">Thưởng</h5><ul class="jrl">${row(['Item_Icon_TimeAttackCoin','Firepower Exercise Coin · tối đa 140 coin mỗi lượt'])}</ul></div>`;}
function jfdMap(b,on,next){const m=document.getElementById('jfdMap');if(!m)return;
 const LOC={Shooting:'jl1',Defense:'jl2',Assault:'jl3',Escort:'jl3'};
 const cards={};
 const named=(x,state)=>{const loc=LOC[x.t];if(!loc)return;
  if(cards[loc]){/* next season shares the open season's location (Assault -> Escort, both jl3):
     keep its info reachable as a second button on the open card instead of dropping it */
   cards[loc]=cards[loc].replace('</div></div>',
    `<button type="button" class="rf jinfo jnext-info jnext-same" data-jpop="next">Tiếp theo<br>${(JFVN[x.t]||x.t).replace('Diễn tập ','')}</button></div></div>`);
   return;}
  cards[loc]=state==='on'
   ?`<div class="jloc ${loc}"><div class="jcard"><span class="jtag">Mở diễn tập</span>
     <span class="jic">${jIc(JFE[x.t]||JFE.Shooting,'')}</span><b>${JFVN[x.t]||x.t+' Drill'}</b>
     <button type="button" class="go jenter" data-jpop="on">Vào</button></div></div>`
   :`<div class="jloc ${loc}"><div class="jcard lk next"><span class="jtag">Diễn tập tiếp theo</span>
     <span class="jic">${jIc(JFE[x.t]||JFE.Shooting,'')}${JLK}</span><b>${JFVN[x.t]||x.t+' Drill'}</b>
     <button type="button" class="rf jinfo jnext-info" data-jpop="next">Thông tin</button></div></div>`;};
 if(on){named(b,'on');if(next)named(next,'next');}
 else if(new Date()<b.S)named(b,'next');
 const cs=loc=>cards[loc]||`<div class="jloc ${loc}"><div class="jcard cs"><i>Coming<br>soon</i>${JLK}<b>???</b></div></div>`;
 m.innerHTML=`<div class="jmap-in"><picture><source media="(max-width:900px)" srcset="BG/BG_Joint_Firing_Drill_mobile.webp"><img class="jmbg" src="BG/BG_Joint_Firing_Drill_desktop.webp" alt=""></picture>
  ${cs('jl1')}${cs('jl2')}${cs('jl3')}</div>`;
 m.querySelectorAll('[data-jpop]').forEach(btn=>btn.addEventListener('click',()=>{
  if(btn.dataset.jpop==='on')apOpen(jfdPop(b,true,b.t==='Shooting'&&b.a==='special'&&b.g==='outdoor'&&b.n===16),btn);
  else apOpen(jfdPop(on?next:b,false),btn);}));}
// the screen: rebuilt when the season or its state changes, the line under the title ticks every second while it is open
const jfdScr=(()=>{const s=document.getElementById('s-jfd');if(!s)return ()=>{};const cd=document.getElementById('jfdCd');let key='';
 const tabs=document.getElementById('jfdTabs'),P=[...s.querySelectorAll('.jp')];
 tabs.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  tabs.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===t);x.setAttribute('aria-selected',x===t);});
  P.forEach(p=>p.hidden=p.dataset.p!==t.dataset.p);});
 return ()=>{const now=new Date(),b=pick('JFD',now,JFD),on=now>=b.S&&now<=b.E;
  const next=on?JFD.map(x=>({...x,S:new Date(x.s),E:new Date(x.e)})).filter(x=>x.S>b.S).sort((p,q)=>p.S-q.S)[0]:null,k=b.s+on+(next?next.s:'');
  if(k!==key){key=k;s.dataset.g=b.g;jfdFill(b,on);jfdMap(b,on,next);}
  const v=on?`${b.t} Exercise đang mở · ${VNs(b.S)} → ${VNs(b.E)} · còn ${left(b.E-now)}`:now<b.S?`Đợt sau: ${b.t} Exercise · ${VNs(b.S)} → ${VNs(b.E)} · mở sau ${days(b.S-now)} ngày`:'Chưa có lịch đợt mới';
  if(cd.textContent!==v)cd.textContent=v;};})();
jfdScr();
setInterval(()=>{if(document.hidden)return;if(document.querySelector('#home.on'))jfdTile();else if(document.querySelector('#s-jfd.on'))jfdScr();},1000);
// FRR suggested team: ONE team of 6 Striker + 4 Special (every student fights once). Roster students ranked by terrain grade
// (wiki table JTR), then tier, then UE. Damage dealers must carry the ammo that counters the season's armor; tank / healer /
// supports only need the terrain. Strikers: 1 tank + 4 damage + 1 damage-or-support; Specials: 1 healer + 2 support + 1 damage.
function frrTeam(b){const am=jAmmo(b.a),gi=JGI[b.g],grade=n=>(JTR[n]||'')[gi]||'',TI={};RALL.forEach(([n,t])=>TI[n]=t);
 const val=n=>(JGR[grade(n)]??1)*10+(4-(TI[n]??4))*2+(OWN[n]||0),used=new Set();
 const L=Object.keys(STAT).filter(n=>n in OWN).sort((x,y)=>val(y)-val(x)||x.localeCompare(y));
 const take=(k,f,c)=>c>0?L.filter(n=>!used.has(n)&&!!STAT[n].k===k&&f(n)).slice(0,c).map(n=>(used.add(n),n)):[];
 const dps=n=>STAT[n].a===am&&STAT[n].r==='A',sup=n=>'SX'.includes(STAT[n].r);
 const st=[...take(true,n=>STAT[n].r==='T',1),...take(true,dps,4)];st.push(...take(true,n=>dps(n)||sup(n),6-st.length));
 const sp=[...take(false,n=>STAT[n].r==='H',1),...take(false,sup,2),...take(false,dps,1)];sp.push(...take(false,()=>true,4-sp.length));
 const chip=n=>{const g=grade(n);return `<span class="jc">${pnm(n)}<i class="jgr g${g}" title="Địa hình ${JFDG[b.g]}: ${g||'chưa có dữ liệu'}">${g||'?'}</i></span>`;};
 const box=(h,X,c)=>`<div class="jk"><h4>${h} <small>${X.length}/${c}</small></h4><div class="chips">${X.length?X.map(chip).join(''):'<span class="lnote">Roster chưa có ai hợp.</span>'}</div></div>`;
 return `<h4>👥 Đội gợi ý cho ${b.n} · mang <span class="tag ${AM[am][0]}">${AM[am][1]}</span> · ${JFDG[b.g]}</h4><div class="jgrid">${box('6 Striker',st,6)}${box('4 Special',sp,4)}</div>
  <details class="lqk"><summary>Xem chi tiết cách lọc đội &amp; lưu ý tầng cao</summary><p class="lnote">Lọc tự động từ roster (tier, mốc UE) và bảng địa hình của wiki, chưa phải đội đã có người kiểm chứng. Striker: 1 tank + damage ${AM[am][1]} · Special: 1 healer + 2 hỗ trợ + 1 damage. Boss đổi hệ tấn công từ tầng ${FRRATK(b)[1]}, nên xem lại giáp của đội trước khi đánh tầng cao.</p></details>`;}
// first draw of the FRR screen (here, after JTR / JGI / jAmmo exist). Lobby card checked once a minute; the screen's countdown
// ticks once a second only while the FRR screen is open and the tab visible
renderFrr();
frrTile();setInterval(()=>{if(!document.hidden)frrTile();},60000);
setInterval(()=>{if(document.hidden||!document.querySelector('#s-frr.on'))return;const now=Date.now();let flip=false;
 document.querySelectorAll('#fgrid .cd').forEach(el=>{const ms=+el.dataset.t-now;if(ms<=0)flip=true;el.textContent=left(ms);});
 if(flip){renderFrr();frrTile();}},1000);
route();

// ===== lobby student you can touch (static image, so the "pinch" is a squash-and-stretch, not a real Live2D mesh) =====
// z = touch zones as fractions of the portrait image [x1,y1,x2,y2]; lines: game Memorial Lobby lines (translated) + new reactions
const L2D={'Hina (Dress)':{z:{head:[.30,.02,.70,.12],cheek:[.32,.12,.68,.25]},
 login:['Chào Sensei. Có việc gì em giúp được không?'],
 body:['Bộ váy này… là Sensei chọn cho em nhỉ. Đẹp thật đấy, nhưng em vốn không hay mặc—',
  '…Hả? Rất hợp với em… á? S-Sensei đang nói gì vậy…!?',
  'Dạo này em tập piano nhiều lắm. Lâu rồi mới chú tâm vào việc gì khác ngoài Ủy ban Kỷ luật… thấy cũng mới mẻ.',
  'Mặc váy vào là em lại muốn ngồi thẳng lưng. Chắc vì thế mà tim em đập nhanh hơn mọi khi.',
  'Dù mặc váy thì em vẫn là em. Hôm nay em vẫn hỗ trợ công việc bên cạnh Sensei. Nên… đừng hòng trốn nhé.',
  'Bắt đầu từ giờ… em sẽ chơi đàn cho Sensei nghe.',
  'Vậy… Sensei nghe cho kỹ nhé. …Bản nhạc em dành riêng cho Sensei.'],
 pat:['“Nghiêm khắc nhưng Hina vẫn dễ thương” á…? Ư, S-Sensei nói cái gì vậy chứ… …Thì, em cũng vui, n-nhưng mà… thật là.',
  '…Xoa đầu em giữa sảnh thế này, lỡ người trong Ủy ban thấy thì sao, Sensei?',
  'Ư… tóc em chải kỹ lắm mới hợp với bộ váy đấy. …Nhưng thôi, Sensei xoa thêm chút cũng được.'],
 poke:['…Sensei. Chọc má Ủy viên trưởng Kỷ luật là vi phạm đấy.',
  'Hả?! S-Sensei làm gì vậy…!?',
  'Đ-đừng chọc nữa… má em đỏ hết lên rồi.'],
 pinch:['Ư-ưm… Sensei, b-buông ra… em đâu phải bánh mochi…',
  'Kéo má em như thế… em sẽ ghi vào biên bản đấy.',
  '…Lần này em bỏ qua. Chỉ lần này thôi đấy.']}};
// Plana (NPC, no Memorial Lobby in the game): lines written in her style
L2D.Plana={z:{head:[.25,0,.75,.19],cheek:[.33,.19,.67,.29]},
 login:['Sensei. Đã xác nhận đăng nhập. Plana đang chờ lệnh.'],
 body:['…Sensei. Có việc gì cần Plana xử lý không?','Arona-senpai đang ngủ. Ca này Plana phụ trách.',
  'Báo cáo: Shittim Chest hoạt động bình thường. Không phát hiện bất thường.',
  'Plana không hiểu lắm, nhưng… ở cạnh Sensei thì không thấy khó chịu.','…Sensei đang nhìn Plana. Có việc gì sao?'],
 pat:['……','…Cảm giác này không có trong dữ liệu. Nhưng… Plana không ghét.','Sensei. Xoa đầu không làm tăng hiệu suất xử lý. …Nhưng xin đừng dừng lại.'],
 poke:['…? Sensei vừa chọc má Plana.','Không hiểu mục đích của hành động này.','…Xin Sensei giải thích.'],
 pinch:['Sen…sei… xin hãy buông ra.','…Má Plana không có chức năng co giãn.','Đã ghi nhận. Plana sẽ báo cáo với Arona-senpai.']};
// Arona (NPC, day shift): lines written in her style
L2D.Arona={z:{head:[.3,.05,.7,.18],cheek:[.35,.18,.65,.28]},
 login:['Sensei đến rồi! Hôm nay Arona trực, có gì cứ hỏi Arona nhé~'],
 body:['Sensei, hôm nay cũng cố lên nha! Arona sẽ hỗ trợ hết sức!','Ehehe… Arona vừa uống sữa dâu xong, giờ tràn đầy năng lượng rồi ạ!',
  'Plana-chan đang nghỉ sau ca đêm. Ban ngày cứ để Arona lo ạ!','Sensei đã nhận phần thưởng đăng nhập chưa ạ? Arona nhắc Sensei đó nhé~',
  'Shittim Chest vẫn hoạt động ổn định ạ! …Chắc vậy.'],
 pat:['Ehehe~ Sensei xoa đầu Arona à? Thích quá đi…','Ưm… dễ chịu quá… Arona sắp ngủ mất…','Xoa thêm chút nữa nha Sensei~ Arona sẽ làm việc chăm chỉ hơn!'],
 poke:['Ơ?! Sensei vừa chọc má Arona hả?','Hứ, má Arona đâu phải bánh bao ạ!','Đ-đừng chọc nữa mà Sensei~'],
 pinch:['Á á! Sensei, đừng kéo nữa mà… ngại lắm ạ!','Má Arona dài ra mất thôi…!','Arona sẽ giận Sensei năm phút đó!']};
// filled by the Spine loader below; static images leave them empty
const HOOK={talk(){},poke(){},pinch(){},patStart(){},patEnd(){},rub(){},voice(){return false;},gaze(){},gazeEnd(){}};
// Browsers keep a page silent until its first click / key press, so greetings at load come out mute.
// A blocked greeting parks its replay here and runs on that first press (capture phase, before the tap's own handler).
const UNLOCK={ok:false,q:null};
['pointerdown','keydown'].forEach(t=>addEventListener(t,()=>{UNLOCK.ok=true;const f=UNLOCK.q;UNLOCK.q=null;f&&f();},{capture:true}));
const blocked=err=>!UNLOCK.ok&&(!err||err.name==='NotAllowedError');
(function(){const cast=document.getElementById('lobbyCast');let who='Hina (Dress)',P=L2D[who];if(!cast||!P)return;
 cast.innerHTML=`<div class="l2d"></div><div class="fx"></div>
  <div class="dlg"><b>Shittim Chest</b><p></p><i><img class="dlgarr" src="Icons/badge/rp-marker-down-grey.png" alt="" aria-hidden="true"></i></div>`;
 const L=cast.querySelector('.l2d'),FX=cast.querySelector('.fx'),dlg=cast.querySelector('.dlg'),dp=dlg.querySelector('p'),img=()=>cast.querySelector('.spn')||cast.querySelector('.cpor'),Z=()=>{let z=null;try{z=P.live&&P.live();}catch(_){}return z||P.z;};
 // reminders taken from the report's live data, mixed into the normal lines
 function remind(){const now=new Date(),out=[],pl=who==='Plana',me=pl?'Plana':who==='Arona'?'Arona':'em';
  /* pkgE (audit 01): remind about whichever of TA/GA is open or next — an open Grand
     Assault used to get no line at all because only TA was picked */
  MODES.forEach(([md,,lab])=>{const b=pick(md,now);if(!b||now>b.E)return;
   if(now>=b.S)out.push(pl?`${lab} ${b.n} đang mở, còn ${days(b.E-now)} ngày. Sensei đã đánh chưa? Cơ chế boss Plana đã ghi sẵn trong mục Cơ chế boss.`:`${lab} ${b.n} đang mở, còn ${days(b.E-now)} ngày nữa ạ. Sensei đã đánh chưa? Cơ chế boss ${me} ghi sẵn trong mục Cơ chế boss rồi đó.`);
   else out.push(pl?`${lab} ${b.n} mở sau ${days(b.S-now)} ngày. Xin Sensei chuẩn bị đội hình từ bây giờ.`:`${lab} ${b.n} mở sau ${days(b.S-now)} ngày. Chuẩn bị đội hình từ bây giờ nhé, Sensei.`);});
  // Joint Firing Drill: only while a season is open (before it opens, the "prep" task in Nhiệm vụ does the reminding)
  const jf=pick('JFD',now,JFD);
  if(now>=jf.S&&now<=jf.E)out.push(pl?`Joint Firing Drill ${jf.t} Exercise còn ${days(jf.E-now)} ngày, Sensei. Giáp ${AR[jf.a][1].replace('Giáp ','')} nên mang ${AR[jf.a][3]}; đội gợi ý Plana đã xếp sẵn trong ô Joint Firing Drill.`:`Joint Firing Drill ${jf.t} Exercise còn ${days(jf.E-now)} ngày, Sensei. Giáp ${AR[jf.a][1].replace('Giáp ','')} nên mang ${AR[jf.a][3]}; đội gợi ý ${me} xếp sẵn trong ô Joint Firing Drill rồi ạ.`);
  const nb=BAN.flatMap(x=>x.E>=now?x.st.filter(s=>!(s[0] in OWN)&&s[7]==='go').map(s=>[s[0],x]):[])[0];
  if(nb)out.push(pl?`Banner có ${nb[0]} mở ngày ${dshort(nb[1].S)}. Xin Sensei để dành Pyroxene.`:`Banner có ${nb[0]} mở ngày ${dshort(nb[1].S)}. Sensei nhớ để dành Pyroxene nhé.`);
  const e=+(document.getElementById('eli')||{}).value||0;
  if(e)out.push(pl?`Sensei đang có ${e.toLocaleString('vi-VN')} Eligma. Thứ tự nâng UE Plana đã xếp sẵn trong Kế hoạch UE.`:`Sensei đang có ${e.toLocaleString('vi-VN')} Eligma. Thứ tự nâng UE ${me} xếp sẵn trong Kế hoạch UE rồi ạ.`);
  out.push(pl?'Thưởng hạng Tactical Challenge phát lúc 12:00. Xin Sensei dùng hết vé trước thời điểm đó.':'Thưởng hạng Tactical Challenge phát lúc 12:00 trưa. Sensei đánh hết vé trước giờ đó nhé.');
  return out;}
 const bag={},draw=k=>{if(!bag[k]||!bag[k].length)bag[k]=(k==='body'?[...P.body,...remind()]:P[k].slice()).sort(()=>Math.random()-.5);return bag[k].pop();};
 let tmr=0,full='';
 function say(t){clearInterval(tmr);full=t;let i=0;dp.textContent='';dlg.classList.remove('done');HOOK.talk(true);
  // reduced motion: the whole line at once, no typewriter
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){dp.textContent=full;dlg.classList.add('done');HOOK.talk(false);return;}
  tmr=setInterval(()=>{dp.textContent=full.slice(0,++i);if(i>=full.length){clearInterval(tmr);dlg.classList.add('done');HOOK.talk(false);}},28);}
 dlg.addEventListener('click',e=>{if(e.target.closest('b'))return;
  if(!dlg.classList.contains('done')){clearInterval(tmr);dp.textContent=full;dlg.classList.add('done');HOOK.talk(false);}else say(draw('body'));});
 // tiny "pop" sound made in the browser, no audio file needed
 let AC;const pop=f=>{try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.6,t+.08);
  g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.16);}catch(_){}};
 function zoneAt(x,y){const r=img().getBoundingClientRect();if(!r.width)return null;const fx=(x-r.left)/r.width,fy=(y-r.top)/r.height;
  for(const k of ['cheek','head']){const [a,b,c,d]=Z()[k];if(fx>=a&&fx<=c&&fy>=b&&fy<=d)return k;}
  return fx>=0&&fx<=1&&fy>=0&&fy<=1?'body':null;}
 function fx(cls,x,y,html){const r=cast.getBoundingClientRect(),el=document.createElement('span');el.className=cls;
  el.style.left=x-r.left+'px';el.style.top=y-r.top+'px';if(html)el.innerHTML=html;FX.appendChild(el);setTimeout(()=>el.remove(),1500);return el;}
 const hearts=(x,y)=>{for(let i=0;i<5;i++){const h=fx('heart',x+Math.random()*60-30,y,'♥');h.style.animationDelay=i*90+'ms';h.style.setProperty('--dx',Math.random()*40-20+'px');}};
 const play=c=>{L.classList.remove('poke','pat','hop');void L.offsetWidth;L.classList.add(c);};
 L.addEventListener('animationend',e=>{if(e.target===L)L.classList.remove('poke','pat','hop');});
 let st=null;
 L.addEventListener('pointerdown',e=>{if(window.sceneWake&&sceneWake())return;const z=zoneAt(e.clientX,e.clientY);if(!z)return;st={x:e.clientX,y:e.clientY,lx:e.clientX,z,drag:false};
  const r=L.getBoundingClientRect();L.style.transformOrigin=`${e.clientX-r.left}px ${e.clientY-r.top}px`;L.classList.remove('spring');
  try{L.setPointerCapture(e.pointerId)}catch(_){}if(z==='head')HOOK.patStart();});
 // zon1: rub delta is measured by hand; movementX is unreliable on touch pointers
 L.addEventListener('pointermove',e=>{if(st&&st.z==='head'){const dx=e.clientX-st.lx;st.lx=e.clientX;HOOK.rub(dx);return;}
  if(st&&st.z==='body'){if(!st.drag&&Math.hypot(e.clientX-st.x,e.clientY-st.y)>10)st.drag=true;if(st.drag)HOOK.gaze(e.clientX,e.clientY);return;}
  if(!st||st.z!=='cheek')return;const dx=e.clientX-st.x,dy=e.clientY-st.y;if(Math.hypot(dx,dy)<10)return;
  if(!st.drag){st.drag=true;fx('blush',st.x,st.y);pop(520);}
  const cx=Math.max(-1,Math.min(1,dx/120)),cy=Math.max(-1,Math.min(1,dy/120));
  L.style.transform=`translate(${cx*10}px,${cy*8}px) scale(${1+Math.abs(cx)*.05},${1+Math.abs(cy)*.04-Math.abs(cx)*.02}) skewX(${-cx*3}deg)`;});
 const end=e=>{if(!st)return;const s=st;st=null;L.classList.add('spring');L.style.transform='';if(s.z==='head')HOOK.patEnd();
  if(s.z==='body'&&s.drag){HOOK.gazeEnd();return;}if(e.type==='pointercancel')return;
  if(s.drag){pop(760);HOOK.pinch();say(draw('pinch'));}
  else if(s.z==='cheek'){fx('rip',s.x,s.y);fx('blush',s.x,s.y);play('poke');pop(880);HOOK.poke();say(draw('poke'));}
  else if(s.z==='head'){hearts(s.x,s.y);play('pat');pop(640);say(draw('pat'));}
  else if(!HOOK.voice('talk')){play('hop');pop(560);say(draw('body'));}};
 L.addEventListener('pointerup',end);L.addEventListener('pointercancel',end);
 // swap the lobby character for a Spine one once it has loaded
 window.lobbySwap=(name,el)=>{who=name;P=L2D[name];for(const k in bag)delete bag[k];
  const n=dlg.querySelector('b');n.textContent=name;n.className='';delete n.dataset.stu;
  L.replaceChildren(el);say(P.login[0]);};
 window.lobbySay=t=>say(t);
 // neither Arona nor Plana could load: Hina's static portrait covers the lobby
 window.lobbyFallback=()=>{if(L.querySelector('.cpor'))return;L.insertAdjacentHTML('afterbegin',porImg(who,'cpor'));
  const n=dlg.querySelector('b');n.textContent=who;n.className='stu';n.dataset.stu=who;say(P.login[0]);};
 say('Đang kết nối Shittim Chest…');
 addEventListener('hashchange',()=>{if(document.getElementById('home').classList.contains('on'))say(draw('body'));});
})();

// ===== Spine (real in-game rig). Arona keeps the day shift (06:00–18:00 VN), Plana the night shift; the theme follows.
//   Spine/spine-player-4.2.min.js + Spine/game/ (rigs, rooms, voice/). Missing files: the other one covers, else Hina's static image stays.
// Arona + Plana: the game's own lobby rigs (Spine 4.2, Spine/game/). zones = the old wallpaper's HITBOX.headpat (screen 1320-1630 × 615-755 → x -120..190,
// y 955..1095), same skeleton coords in the game files; cheek sits just under it, above the voice hitbox (y ≤ 740). vo = [files, lines, faces]: tap = talk, shift start = start.
// ONE voice folder for every Spine screen (sp42b): Spine/game/voice/<name>.ogg, the game's own files, names in lower case
// (GitHub Pages matches names exactly). Code keeps the readable "Folder/Name" or "Name.ogg" form; awUrl turns any of them into the file.
const AW='Spine/game/voice/';
const awUrl=f=>AW+f.split('/').pop().replace(/\.(ogg\.mp3|mp3|ogg)$/i,'').toLowerCase()+'.ogg';
// safety net for a voice line (sp42e): the next step waited only for "ended" / "error", and on a first (uncached) visit a file could
// stall without sending either, so the room scene never reached the greeting. Now it also goes on at length + 1.5s (6s while unknown).
const awGuard=(au,nx)=>{let t=setTimeout(()=>{off();nx();},6000);const off=()=>{au.removeEventListener('loadedmetadata',arm);au.removeEventListener('ended',end);au.removeEventListener('pause',pau);};
 const arm=()=>{const d=au.duration;if(isFinite(d)&&d>0){clearTimeout(t);t=setTimeout(()=>{off();nx();},d*1000+1500);}};
 const end=()=>{clearTimeout(t);off();},pau=()=>{if(!au.ended){clearTimeout(t);off();}};
 au.addEventListener('loadedmetadata',arm);au.addEventListener('ended',end);au.addEventListener('pause',pau);};
const VO_A={start:[[['Arona/Arona_Default_TTS','Arona/Arona_Work_In_1'],['Sensei! Arona đã chờ Sensei mãi đấy ạ!','Sensei! Arona đã chờ Sensei mãi đấy ạ!'],['12','12']],
  [['Arona/Arona_Work_In_2'],['Nào, đến giờ bắt đầu công việc rồi ạ!'],['25']],[['Arona/Arona_Work_In_3'],['Sensei sẽ bắt đầu từ công việc nào ạ?'],['31']],
  [['Arona/Arona_Work_In_4'],['Arona sẽ giúp Sensei làm việc ạ!'],['32']]],
 talk:[[['Arona/Arona_Work_Talk_1'],['Ở đây Sensei có thể bắt đầu đủ loại công việc ạ!'],['00']],
  [['Arona/Arona_Default_TTS','Arona/Arona_Work_Talk_2'],['Sensei! Xin hãy chọn công việc Sensei muốn làm ạ. Arona sẽ ở bên hỗ trợ!','Sensei! Xin hãy chọn công việc Sensei muốn làm ạ. Arona sẽ ở bên hỗ trợ!'],['25','25']],
  [['Arona/Arona_Work_Talk_3'],['Có bao nhiêu việc Sensei phải giải quyết… Làm người lớn vất vả thật đấy ạ.'],['13']],
  [['Arona/Arona_Work_Talk_4'],['Việc cần giải quyết nhiều thật đấy! Cùng cố lên nhé, Sensei!'],['12']],
  [['Arona/Arona_Work_Talk_5'],['Thỉnh thoảng Sensei cũng phải để ý đến sức khỏe nữa ạ. Arona lo cho sức khỏe của Sensei lắm!'],['18']],
  [['Arona/Arona_Work_Talk_6'],['Uwaa… Lượng công việc khủng khiếp thật đấy ạ…'],['29']],[['Arona/Arona_Work_Talk_7_1'],['Nào, cùng cố lên nhé, Sensei!'],['25']]]};
const VO_P={start:[[['NP0035/NP0035_Work_In_1_1','NP0035/NP0035_Default_TTS','NP0035/NP0035_Work_In_1_2'],['Đang kết nối.','Sensei. Plana đã chờ Sensei.','Sensei. Plana đã chờ Sensei.'],['02','03','03']],
  [['NP0035/NP0035_Work_In_2'],['Đến giờ làm việc rồi, Sensei.'],['03']],[['NP0035/NP0035_Work_In_3'],['Sensei muốn bắt đầu từ việc nào?'],['00']],
  [['NP0035/NP0035_Work_In_4'],['Đang chờ lệnh. Có nhiều việc cần xử lý.'],['02']]],
 talk:[[['NP0035/NP0035_Work_Talk_1'],['Sensei có thể xử lý công việc tại đây.'],['03']],
  [['NP0035/NP0035_Default_TTS','NP0035/NP0035_Work_Talk_2'],['Sensei. Xin hãy chọn việc Sensei muốn làm.','Sensei. Xin hãy chọn việc Sensei muốn làm.'],['03','03']],
  [['NP0035/NP0035_Work_Talk_3'],['Có nhiều việc cần xử lý. Mời Sensei bắt đầu.'],['03']],
  [['NP0035/NP0035_Work_Talk_4'],['Hỗn loạn. Hành động này không thể lý giải. Xin đừng chọc. Plana sẽ gặp trục trặc.'],['13']],
  [['NP0035/NP0035_Work_Talk_5'],['Đã hiểu. Hiện tại Sensei không có việc gì đặc biệt cần làm nhỉ. Vậy là Sensei đang rảnh.'],['12']]]};
// Lobby room scenes from the same wallpaper (arona_workpage_daytime / _nighttime): the game's Work screen. Before Sensei touches,
// Arona (day) or Plana (night) is busy in the flooded classroom; a touch plays its _Touch reaction + an "exit" line, the room
// empties and the standing rig steps in with its greeting. Lines = [files, subtitles, speakers a/p]; index = Idle_0N of the scene.
const SCN_A=[
 {in:[[['Arona/Arona_Work_Sleep_In_1'],['Mnya… Sữa dâu… hì hì.'],'a'],[['Arona/Arona_Work_Sleep_In_2'],['Nhiều thế này Arona không ăn nổi đâu…'],'a']],
  exit:[[['Arona/Arona_Work_Sleep_Exit_1'],['…Ưm?'],'a'],[['Arona/Arona_Work_Sleep_Exit_2'],['Á?!'],'a'],[['Arona/Arona_Work_Sleep_Exit_3'],['…Ưm?'],'a']],
  talk:[[['Arona/Arona_Work_Sleep_Talk_1'],['Sensei, Sensei đúng là…'],'a'],[['Arona/Arona_Work_Sleep_Talk_2'],['…Hì hì hì hì.'],'a'],[['Arona/Arona_Work_Sleep_Talk_3'],['Mnya…'],'a'],
   [['Arona/Arona_Work_Sleep_Talk_4'],['Arona không có ngủ gật đâu ạ… Mnya…'],'a'],[['Arona/Arona_Work_Sleep_Talk_5'],['Hì hì, nyaa…'],'a'],[['Arona/Arona_Work_Sleep_Talk_6'],['Sensei… Sensei phải đàng hoàng lên ạ…'],'a']]},
 {in:[[['Arona/Arona_Work_Watch_In_1'],['Ừm, được rồi! Hôm nay trời cũng đẹp ghê.'],'a'],[['Arona/Arona_Work_Watch_In_2'],['Hừm… Không biết có mưa không nhỉ.'],'a']],
  exit:[[['Arona/Arona_Work_Watch_Exit_1'],['A!'],'a'],[['Arona/Arona_Work_Watch_Exit_2'],['Ơ?'],'a']],
  talk:[[['Arona/Arona_Work_Watch_Talk_1'],['Không biết phía bên kia bầu trời xa có gì nhỉ…'],'a'],[['Arona/Arona_Work_Watch_Talk_3'],['…'],'a']]},
 {in:[[['Arona/Arona_Work_Sit_In_1'],['Ưm hửm…♬'],'a']],
  exit:[[['Arona/Arona_Work_Sit_Exit_1'],['A!'],'a'],[['Arona/Arona_Work_Sit_Exit_2'],['A?'],'a'],[['Arona/Arona_Work_Sit_Exit_3'],['A!'],'a']],
  talk:[[['Arona/Arona_Work_Sit_Talk_1'],['La, lala, lala! ♪'],'a'],[['Arona/Arona_Work_Sit_Talk_2'],['Hừm hừm hừm… ♩'],'a'],[['Arona/Arona_Work_Sit_Talk_3'],['Hôm nay lại có chuyện gì đang chờ Arona đây nhỉ~♪'],'a']]},
 // Idle_03 of the _2 room (game 07/2026): Arona waters the plant. Lines heard + written down by the owner (05/12)
 {in:[[['Arona/Arona_Work_Watering_In_1'],['Rồi sẽ lớn lên thôi~'],'a']],
  exit:[[['Arona/Arona_Work_Watering_Exit_1'],['Ơ?'],'a']],
  talk:[[['Arona/Arona_Work_Watering_Talk_1'],['Nước đây nè!'],'a'],[['Arona/Arona_Work_Watering_Talk_2'],['Không biết sẽ nở hoa gì ta?'],'a']]}];
// day scene 0 (Arona asleep at the desk) also has Plana beside her (the wallpaper's "Enable Plana": Idle_11 sits, Idle_12 peeks)
const SCN_SPOIL=[[[['NP0035/NP0035_Work_AronaSleepSit_In_1_2'],['Sữa dâu…?'],'p'],[['NP0035/NP0035_Work_AronaSleepSit_In_2_2'],['Arona-senpai, sắp đến lúc phải dậy rồi ạ…'],'p']],
 [[['NP0035/NP0035_Work_AronaSleepPeek_In_1_2'],['Quả nhiên là đang ngủ nhỉ…'],'p'],[['NP0035/NP0035_Work_AronaSleepPeek_In_2_2'],['Không biết có phải đang ngủ không nhỉ…'],'p']]];
const SCN_P=[
 {in:[[['NP0035/NP0035_Work_Cabinet_In_1'],['Ra là thứ này…'],'p'],[['NP0035/NP0035_Work_Cabinet_In_2'],['…Ra là vậy.'],'p']],
  exit:[[['NP0035/NP0035_Work_Cabinet_Exit_1'],['…A.'],'p']],
  talk:[[['NP0035/NP0035_Work_Cabinet_Talk_1'],['Hừm… Đã hiểu.'],'p'],[['NP0035/NP0035_Work_Cabinet_Talk_2'],['Hừm… Ra là cấu trúc như vậy.'],'p']]},
 {in:[[['NP0035/NP0035_Work_Sit_In_1'],['Ưm…'],'p'],[['NP0035/NP0035_Work_Sit_In_2'],['Hừm…'],'p']],
  exit:[[['NP0035/NP0035_Work_Sit_Exit_1'],['A.'],'p']],talk:[[['NP0035/NP0035_Work_Sit_Talk_1'],['…'],'p']]},
 {in:[[['NP0035/NP0035_Work_Umbrella_In_1'],['Nếu trời mưa…'],'p']],
  exit:[[['NP0035/NP0035_Work_Umbrella_Exit_1'],['A.'],'p']],
  talk:[[['NP0035/NP0035_Work_Umbrella_Talk_1'],['Cái này có dùng được không?'],'p'],[['NP0035/NP0035_Work_Umbrella_Talk_2'],['Plana cũng vậy. Cùng nhau.'],'p']]},
 {in:[[['Arona/Arona_Work_PlanaWatchSky_In_1_1','NP0035/NP0035_Work_PlanaWatchSky_In_1_2','Arona/Arona_Work_PlanaWatchSky_In_1_3'],['Plana-chan thấy cái kia không?',['Ý Arona-senpai là cái đó ạ?'],'Ừ, cái đó đó!'],'apa']],
  exit:[[['NP0035/NP0035_Work_PlanaWatchSky_Exit_1'],['…A.'],'p']],
  talk:[[['Arona/Arona_Work_PlanaWatchSky_Talk_1_1','NP0035/NP0035_Work_PlanaWatchSky_Talk_1_2'],['Thế còn đằng kia?','Ưm…'],'ap']]},
 // Idle_04 of the _2 room (game 07/2026): Arona and Plana watch the plant pot together
 {in:[[['Arona/Arona_Work_WatchPot_In_1'],['Ưmm…'],'a']],
  exit:[[['NP0035/NP0035_Work_WatchPot_Exit_1'],['A.'],'p']],
  talk:[[['Arona/Arona_Work_WatchPot_Talk_1','NP0035/NP0035_Work_WatchPot_Talk_1'],['Bao giờ mầm mới nhú nhỉ?',['Cùng chờ thêm một chút nữa.']],'ap']]},
 // night scene 1 with Arona peeking at Plana (Idle_11): same room, its own lines (index = SCN.Plana.n)
 {in:[[['Arona/Arona_Work_PlanaSitPeek_In_1_1','NP0035/NP0035_Work_PlanaSitPeek_In_1_2'],[['Nhìn chằm chằm nè~'],'Hừm…'],'ap']],
  exit:[[['NP0035/NP0035_Work_PlanaSitPeek_Exit_1'],['A.'],'p']],
  talk:[[['NP0035/NP0035_Work_PlanaSitPeek_Talk_1'],['Phát hiện ánh mắt đang nhìn Plana.'],'p'],[['NP0035/NP0035_Work_PlanaSitPeek_Talk_2'],['…Tình huống khó xử lý.'],'p']]}];
// ONE scheduler for every Live2D camera (7 rigs + 2 room scenes). Before: each one had its own resize + hashchange listener,
// ~20 handlers firing on every rotate / screen change, hidden rigs included. Now: any number of requests in a frame = one run,
// and only rigs whose screen is showing are refit (a hidden one is refit the moment its screen opens).
const L2DQ=(()=>{const L=[];let q=0,all=false;
 const vis=el=>{const s=el.closest('.screen');return (!s||s.classList.contains('on'))&&el.offsetWidth>0;};
 const run=()=>{q=0;const f=all;all=false;L.forEach(x=>{if(f||vis(x.el)){try{x.fn();}catch(_){}}});};
 const ask=a=>{if(a)all=true;if(!q)q=requestAnimationFrame(run);};
 addEventListener('resize',()=>ask());addEventListener('hashchange',()=>ask());
 return {add:(el,fn)=>{L.push({el,fn});fn();},ask};})();
// sp42 (05/12): every rig + the lobby rooms come straight from the game's Global files (BA-AD + AssetStudio, Spine 4.2.33)
// in Spine/game/; same file names and animation names as the old Wallpaper Engine 3.8 copies, so zones / cameras stay.
(function(){const D='Spine/',G=D+'game/',
  // zon3 (final): every rig uses bone zones (bz = centre offset + size around the Head_Rot bone, skeleton
  // units), so the boxes ride the idle sway. Numbers are Sensei's own drag calibration (zon1 Arona/Momoka,
  // zon2 the other five); screen-rig cheek boxes were widened to h140, same centre, so they stay ~44px tall
  // on a 412 phone. Plana (lobby) and PlanaF (FRR) share one bz object. Calibration tool removed in zon3.
  BZ={Arona:{head:{dx:23,dy:199,w:384,h:204},cheek:{dx:3,dy:-42,w:255,h:95}},
   Plana:{head:{dx:10,dy:168,w:360,h:234},cheek:{dx:23,dy:-76,w:248,h:140}},
   Rin:{head:{dx:-4,dy:189,w:356,h:269},cheek:{dx:-11,dy:-75,w:242,h:140}},
   Aoi:{head:{dx:18,dy:169,w:420,h:198},cheek:{dx:20,dy:-73,w:234,h:140}},
   Ayumu:{head:{dx:83,dy:145,w:379,h:196},cheek:{dx:36,dy:-66,w:250,h:140}},
   Sora:{head:{dx:7,dy:337,w:419,h:110},cheek:{dx:7,dy:-68,w:308,h:140}},
   Momoka:{head:{dx:6,dy:120,w:336,h:200},cheek:{dx:-10,dy:-78,w:251,h:140}}},
  // cam = framing anchor for screen rigs (centre of the retired head box; Sora: her Touch_Point setup spot),
  // split from the touch zones so remapping never shifts the character on screen
  CH={Plana:{dir:G,file:'NP0035_spr',bz:BZ.Plana,vo:VO_P},
  Arona:{dir:G,file:'arona_spr',bz:BZ.Arona,vo:VO_A},
  // not on lobby duty: Rin stands on the TA/GA screen. Rin_raiddungeon = her in-game raid lobby L2D:
  // Pat_01 + Touch_Point head pat, Touch_Eye gaze, Start intros, Talk_01..06 voice lines
  Rin:{dir:G,file:'Rin_raiddungeon',host:'#s-raid .l2d',cam:{x:10,y:1267.5},bz:BZ.Rin},
  // FRR screen: the same Plana rig as the lobby (NP0035_spr), a second player of its own; with a host it
  // takes the screen-rig camera (cam) instead of following the lobby room scene. She guides this mode.
  PlanaF:{dir:G,file:'NP0035_spr',host:'#s-frr .l2d',cam:{x:35,y:1025},bz:BZ.Plana},
  // Kế hoạch UE: Oki Aoi (GSC Finance Office), game rig NP0032_npc. Same rig layout as Rin.
  Aoi:{dir:G,file:'NP0032_npc',host:'.screen[data-cast="ue"] .l2d',cam:{x:65,y:1230},bz:BZ.Aoi},
  // Nhiệm vụ: Iwabitsu Ayumu (GSC), the game's Tasks screen rig NP0013_quest.
  Ayumu:{dir:G,file:'NP0013_quest',host:'.screen[data-cast="tasks"] .l2d',cam:{x:65,y:1230},bz:BZ.Ayumu},
  // Banner: Sora (Angel 24 part-timer, the game's Shop screen), game rig sora_shop.
  Sora:{dir:G,file:'sora_shop',host:'.screen[data-cast="banner"] .l2d',cam:{x:-580,y:1299},bz:BZ.Sora,
   // the whole baked-in shop set is hidden: BG4 room + everything under "00/" (counter, register, burger, desk light, top screen);
   // the room is BG/Angel_24_Store.png in css/ui.css. sora_shop2.png (the "00/" page) must stay: the atlas names it
   hide:/^(BG4|00\/)/},
  // PvP: Yuraki Momoka (GSC Transportation Office, hands out Bounty / Commissions), game rig Momoka_weekdungeon.
  Momoka:{dir:G,file:'Momoka_weekdungeon',host:'.screen[data-cast="pvp"] .l2d',cam:{x:10,y:1072.5},bz:BZ.Momoka}};
 const js=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s);});
 // the .skel header holds the Spine version as plain text ("4.2.33"); only the 4.2 player ships now, so another family is refused
 const ver=C=>fetch(C.dir+C.file+'.skel').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>{const m=String.fromCharCode(...new Uint8Array(b.slice(0,80))).match(/\d\.\d+\.\d+/);return m?m[0]:'';});
 let LIB=null;
 const lib=v=>v.startsWith('4.')?(LIB=LIB||js(D+'spine-player-4.2.min.js')):Promise.reject('mix');
 // 4.2 skeletons take a physics mode in updateWorldTransform
 const upd=s=>s.updateWorldTransform(spine.Physics.update);
 // Soft edges (shading, blush, hair tips) glowed like neon: the 3.8 player drew straight-alpha textures onto a transparent canvas,
 // which the browser reads as premultiplied. Fix: premultiply the texture on upload (only for our Spine canvases) and draw in PMA mode.
 [self.WebGLRenderingContext,self.WebGL2RenderingContext].forEach(G=>{if(!G||G.prototype.__pm)return;const T=G.prototype.texImage2D;G.prototype.__pm=1;
  G.prototype.texImage2D=function(...a){const c=this.canvas,on=c&&c.closest&&c.closest('.spn[data-premul]');
   if(on)this.pixelStorei(this.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);try{return T.apply(this,a);}finally{if(on)this.pixelStorei(this.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);}};});
 // is the .png already premultiplied? (no "pma:" line in these atlases, so look at the semi-transparent pixels: colour never above alpha = premultiplied)
 const pmaCache={};
 const pmaFile=(C,atlas)=>{if(/pma:\s*true/i.test(atlas))return Promise.resolve(true);const png=(atlas.match(/^\s*(\S+\.png)\s*$/m)||[])[1];if(!png)return Promise.resolve(false);
  const key=C.dir+png;if(pmaCache[key])return pmaCache[key];
  return pmaCache[key]=new Promise(res=>{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);
    const d=g.getImageData(0,0,c.width,c.height).data;let n=0,over=0;
    for(let i=0;i<d.length;i+=16){const a=d[i+3];if(a>24&&a<200){n++;if(Math.max(d[i],d[i+1],d[i+2])>a+10)over++;}}
    res(n>200&&over/n<.05);}catch(_){res(false);}};im.onerror=()=>res(false);im.src=C.dir+png;});};
 const cache={},made={};let cur=null,pending=null;
 // lobby room layer: behind the whole home screen (tiles float over it, like the game's Campaign / Work screen)
 {const h=document.getElementById('home');if(h&&!document.getElementById('lobbyScene'))h.insertAdjacentHTML('afterbegin','<div id="lobbyScene" aria-hidden="true"></div>');}
 // the wallpaper's camera: a 2880×1620 view centred at (0,900), scaled to COVER the layer (crop the long side)
 // phone (narrow layer): the crop is centred on the student's spot (world x -720) instead of the room's middle, kept inside the room
 function sceneVP(w,h){const a=w/h;if(a>2880/1620)return {x:-1440,width:2880,height:2880/a,y:900-1440/a};const W=1620*a;let x=-W/2;
  if(matchMedia('(max-width:900px)').matches)x=Math.max(-1440,Math.min(1440-W,-720-W/2));return {height:1620,width:W,x,y:90};}
 // the part of the room behind a given element (the lobby student's box), in the student's own coords: the wallpaper draws
 // arona_spr / NP0035_spr with characterOffset.x = -720, so local x = world x + 720. Same camera = same size and spot as in the room.
 // Once the scene is showing, its player's real camera is read back (the 3.8 player fits currentViewport + pads into its canvas,
 // centred, aspect kept), so the student always lines up with what the room actually draws; before that, the planned camera.
 let SCNP=null;
 function sceneView(el){const r=el.getBoundingClientRect();if(!r.width||!r.height)return null;let k,cx,cy;
  const ex=r.left+r.width/2,ey=r.top+r.height/2;
  if(SCNP&&SCNP.p.currentViewport){const v=SCNP.p.currentViewport,c=SCNP.el.getBoundingClientRect();if(!c.width||!c.height)return null;
   const pl=+v.padLeft||0,pr=+v.padRight||0,pt=+v.padTop||0,pb=+v.padBottom||0,W=v.width+pl+pr,Hh=v.height+pt+pb;
   k=Math.min(c.width/W,c.height/Hh);cx=v.x-pl+W/2+(ex-(c.left+c.width/2))/k;cy=v.y-pb+Hh/2-(ey-(c.top+c.height/2))/k;}
  else{const S=document.getElementById('lobbyScene');if(!S)return null;const R=S.getBoundingClientRect();if(!R.width||!R.height)return null;
   const V=sceneVP(R.width,R.height);k=R.width/V.width;cx=V.x+V.width/2+(ex-(R.left+R.width/2))/k;cy=V.y+V.height/2-(ey-(R.top+R.height/2))/k;}
  const w=r.width/k,h=r.height/k;
  return {x:cx+720-w/2,y:cy-h/2,width:w,height:h,padLeft:0,padRight:0,padTop:0,padBottom:0,transitionTime:0};}
 // one voice at a time in the lobby; leaving the lobby screen stops it
 let AU=null,VT=0;window.__attendantMute=()=>{VT++;try{AU&&AU.pause();}catch(_){}};const home=()=>{const h=document.getElementById('home');return !!h&&h.classList.contains('on');};
 addEventListener('hashchange',()=>{if(!home()){VT++;mStop(AU);}});
 // perf1 (21/12/2026, Sensei: Quantum2 lobby lag + heat at 120 Hz; revised 17:30 the same day so a strong
 // phone is not punished for a weak one): one frame governor for every Spine player.
 // The player owns a requestAnimationFrame loop and pause() still re-renders the whole canvas every frame, so the
 // governor wraps drawFrame itself: a player that cannot be seen (other screen, tab hidden, detached, display:none,
 // or the standing rig waiting at opacity 0 behind the room scene) stops its loop for real and is woken when it can
 // be seen again (no texture reload; the clock is reset so the animation resumes where it froze, no jump).
 // On phones (<=900px) the two lobby canvases (room + student) are adaptive: they start capped at 60 fps and the
 // room canvas's real render rate is measured in 2 s windows after a 2.5 s settle (past the tap-to-enter gate and
 // the entrance animation; leaving the lobby or hiding the tab resets the windows, hidden time never counts).
 // Two windows in a row under 45 fps mean the phone cannot hold near the 60 cap, so the cap drops to 30 fps for
 // the rest of the visit (never raised again in-session, no 60/30 oscillation) and the weak verdict is remembered
 // for 7 days (LS ba_spine30) so the next visit starts straight at 30 instead of re-measuring. Monitoring keeps
 // running while in the lobby, so a borderline phone that thermal-throttles after a few minutes still drops.
 // Dropping to 30 does not itself enable lite: only if the room still renders under 24 fps for two windows at the
 // 30 cap does html.lite (no blur) turn on, same session flag as js/boot.js. A healthy phone holds 60 and is never
 // flagged; a weak phone sitting exactly at the 30 cap is above 24, so the cap itself never triggers lite.
 // The player's own delta is the real elapsed time since the last rendered frame, so animation and voice tracks
 // stay at true speed at either cap and across the switch. Desktop is never capped. Talk-screen rigs stop when
 // hidden but are not capped. ?lite=0 is the testing escape hatch: no lite, cap forced to 60, weak memory cleared.
 const SPN=[],phoneMQ=matchMedia('(max-width:900px)');
 const liteOff=new URLSearchParams(location.search).get('lite')==='0';
 let capFps=60;
 if(liteOff)LS.del('ba_spine30');
 else{const weakAt=+LS.get('ba_spine30',0)||0;
  if(weakAt&&Date.now()-weakAt<7*864e5)capFps=30;else if(weakAt)LS.del('ba_spine30');}
 document.documentElement.dataset.spineFps=capFps; // diagnostics: current lobby Spine cap on phones
 const perfWin={first:0,t0:0,n:0,bad:0};
 const perfReset=()=>{perfWin.first=0;perfWin.t0=0;perfWin.n=0;perfWin.bad=0;};
 const perfTick=()=>{if(!phoneMQ.matches||liteOff)return;
  if(document.getElementById('boot')){perfReset();return;} // tap-to-enter gate: not evidence yet
  const now=performance.now();
  if(!perfWin.first){perfWin.first=now;return;}
  if(now-perfWin.first<2500)return;
  if(!perfWin.t0){perfWin.t0=now;perfWin.n=0;}
  perfWin.n++;
  if(now-perfWin.t0>=2000){const fps=perfWin.n*1000/(now-perfWin.t0);perfWin.t0=now;perfWin.n=0;
   if(fps>=(capFps>30?45:24)){perfWin.bad=0;return;}
   if(++perfWin.bad<2)return;
   perfWin.bad=0;
   if(capFps>30){capFps=30;document.documentElement.dataset.spineFps=30;LS.set('ba_spine30',Date.now());}
   else if(!document.documentElement.classList.contains('lite')){document.documentElement.classList.add('lite');
     try{sessionStorage.setItem('ba_lite','1');}catch(_){}}}};
 const spnVis=r=>{if(document.hidden||!r.el.isConnected||r.el.style.display==='none'||r.el.style.opacity==='0')return false;
  const sc=r.el.closest('.screen');return !sc||sc.classList.contains('on');};
 function spnWake(){SPN.forEach(r=>{if(r.dead&&spnVis(r)){r.dead=false;r.last=0;r.p.stopRequestAnimationFrame=false;
   if(r.p.time)r.p.time.lastTime=Date.now()/1000;r.p.drawFrame();}});}
 function spnWatch(p,el,lobby){if(p.__perf)return;p.__perf=1;
  const r={p,el,lobby,scene:!!el.closest('#lobbyScene'),last:0,dead:false},orig=p.drawFrame.bind(p);SPN.push(r);
  p.drawFrame=(t=true)=>{
   if(!p.skeleton||p.error||p.disposed){orig(t);return;} // still loading: drawFrame drives the asset load
   if(!spnVis(r)){if(t){r.dead=true;p.stopRequestAnimationFrame=true;
     if(r.scene)perfReset();}return;}
   if(t&&lobby&&phoneMQ.matches){const now=performance.now();
    if(r.last&&now-r.last<1000/capFps-1){requestAnimationFrame(()=>p.drawFrame());return;}
    r.last=now;}
   r.dead=false;p.stopRequestAnimationFrame=false;if(r.scene&&t)perfTick();orig(t);};}
 addEventListener('hashchange',spnWake);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)spnWake();});
 function load(name){if(cache[name])return cache[name];const C=CH[name];let V='';
  return cache[name]=ver(C).then(v=>{V=v;return lib(v);}).then(()=>fetch(C.dir+C.file+'.atlas').then(r=>{if(!r.ok)throw 0;return r.text();}))
  .then(atlas=>pmaFile(C,atlas).then(pm=>[atlas,pm])).then(([atlas,pm])=>new Promise((ok,no)=>{
   const el=document.createElement('div');el.className='spn';el.style.visibility='hidden';if(!pm)el.dataset.premul='1';
   document.querySelector(C.host||'#lobbyCast .l2d').appendChild(el);
   // 3.8 player reads skelUrl/atlasUrl, 4.x reads skeleton/atlas; both are given
   new spine.SpinePlayer(el,{skelUrl:C.dir+C.file+'.skel',atlasUrl:C.dir+C.file+'.atlas',skeleton:C.dir+C.file+'.skel',atlas:C.dir+C.file+'.atlas',
    showControls:false,interactive:false,alpha:true,backgroundColor:'#00000000',premultipliedAlpha:true,defaultMix:.2,
    success(p){const A=p.skeleton.data.animations.map(a=>a.name),has=n=>A.includes(n),st=p.animationState,sk=p.skeleton;
     // names and tracks follow ba.joexyz.online's Plana (src/lib/plana.ts): idle on 0, face on 1, blink/pat on 2-3, heart halo on 4
     const idle=has('Idle_01')?'Idle_01':A[0],talk=A.find(n=>/^talk/i.test(n)&&!/_[MA]$/.test(n));
     // faces are plain numbers on Plana ("07") but prefixed on other rigs (Rin: "S2_07"); byNum finds either
     const isFace=n=>/^(?:[A-Za-z]\d*_)?\d+$/.test(n)&&!/(^|_)00$/.test(n),nums=A.filter(isFace);
     const byNum=k=>A.find(n=>n===k)||A.find(n=>isFace(n)&&n.endsWith('_'+k));
     const blink=A.find(n=>/^eye_?close/i.test(n));
     st.setAnimation(0,idle,true);
     // rigs with the room baked in (Sora: slot "BG4" = the Angel 24 shop): hide it in the skeleton (setup pose too, so it stays hidden);
     // the screen's own CSS picture is the backdrop, like the other screens
     if(C.hide){const re=C.hide,nm=a=>a?[a.name,a.path].filter(Boolean):[];
      // slots whose setup or current attachment is part of the shop set; the idle animation can switch them back on,
      // so they are cleared again after every animation update (st.apply wrapped)
      const off=sk.slots.filter(s=>re.test(s.data.attachmentName||'')||nm(s.attachment).some(n=>re.test(n))||re.test(s.data.name));
      off.forEach(s=>{s.data.attachmentName=null;s.setAttachment(null);});
      if(off.length){const ap=st.apply.bind(st);st.apply=s=>{const r=ap(s);off.forEach(x=>{if(x.attachment)x.setAttachment(null);});return r;};}}
     let patting=false,tH=0,tE=0,tX=0;
     const tp=sk.findBone('Touch_Point')||sk.findBone('Touch_Point_Key'),oy=tp?tp.y:0,ox=tp?tp.x:0;
     // rigs without Touch_Point (Rin): sway the head ourselves. Head = a bone named head/face/neck, else the parent of the eye bones.
     // The offset is added after the animation pose every frame (st.apply is wrapped), so the idle keys don't wipe it out.
     const depth=b=>{let d=0;while(b.parent){d++;b=b.parent;}return d;};
     let hb=tp?null:(sk.bones.find(b=>/^(head|face|neck)$/i.test(b.data.name))||((sk.findBone('L_Eye')||sk.findBone('R_Eye')||{}).parent));
     if(hb&&depth(hb)<3)hb=null;
     let sway=0,tilt=0;
     if(hb){const ap=st.apply.bind(st);st.apply=s=>{const r=ap(s);tilt+=((patting?-3:0)-tilt)*.12;sway*=.9;hb.rotation+=tilt+sway;return r;};}
     // touch zones follow the skeleton: head = Touch_Point bone (where the game pats) or the top of the body, cheek = face bone or just below.
     // The player fits the skeleton bounds + 10% padding into the canvas (centered, aspect kept), so world -> screen is computed the same way.
     const fb=sk.bones.find(b=>/cheek/i.test(b.data.name))||sk.bones.find(b=>/face/i.test(b.data.name));
     let BB=null;
     const bounds=()=>{if(BB)return BB;const o=new spine.Vector2(),s=new spine.Vector2();sk.getBounds(o,s,[]);
      if(!(s.x>0&&s.y>0))return null;BB={x:o.x-s.x*.1,y:o.y-s.y*.1,w:s.x*1.2,h:s.y*1.2,H:s.y,cx:o.x+s.x/2,top:o.y+s.y};return BB;};
     const fine=v=>v.every(n=>isFinite(n)&&n>-.5&&n<1.5);
     // screen rigs (Rin, Aoi, Ayumu, Sora, Momoka) share the game's world scale, but fitting each one's own bounds made them different sizes
     // (Sora / Momoka carry extra parts). So all of them get the same camera instead: the wallpaper's 1620-unit-tall view, anchored on the head
     // (head box centre, or the Touch_Point bone). Same camera = same size on screen, framed head to thighs like in the game.
     // The camera is always 1620 tall and as wide as the box's aspect, so height decides the size: the student stands at the same
     // scale against the full-screen room picture as in the wallpaper (its bg is drawn to the 1620 view height). Refit on resize / screen change.
     if(C.host){sk.setToSetupPose();upd(sk);
      // zon3: screen rigs frame on cam, not on the touch box, so remapping never shifts the character
      const hx=C.cam.x,hy=C.cam.y;
      const cam=()=>{const r=el.getBoundingClientRect(),W=r.width>0&&r.height>0?Math.max(700,Math.min(2880,1620*r.width/r.height)):1300;
       const VP={x:hx-W/2,y:hy-1180,width:W,height:1620,padLeft:0,padRight:0,padTop:0,padBottom:0,transitionTime:0};
       if(BB&&Math.abs(BB.w-W)<1)return;BB={x:VP.x,y:VP.y,w:VP.width,h:VP.height,H:VP.height,cx:hx,top:VP.y+VP.height};
       // first fit goes through setAnimation (the player reads config.viewport there); later refits swap the live viewport
       // directly so an intro / voice animation in progress isn't cut off
       try{p.config.viewport=Object.assign(p.config.viewport||{},VP);if(first||!p.currentViewport){first=0;p.setAnimation(idle,true);}else{p.previousViewport=null;p.currentViewport=Object.assign({},VP);}}catch(_){}};
      let first=1;L2DQ.add(el,cam);}
     // lobby rigs (Arona / Plana): camera = the room scene's camera over this box, so they stand where the wallpaper puts them
     else{let firstL=1;const camL=()=>{const v=sceneView(el);if(!v)return;
       if(BB&&Math.abs(BB.x-v.x)<1&&Math.abs(BB.w-v.width)<1&&Math.abs(BB.h-v.height)<1)return;
       BB={x:v.x,y:v.y,w:v.width,h:v.height,H:v.height,cx:v.x+v.width/2,top:v.y+v.height};
       try{p.config.viewport=Object.assign(p.config.viewport||{},v);if(firstL||!p.currentViewport){firstL=0;p.setAnimation(idle,true);}else{p.previousViewport=null;p.currentViewport=Object.assign({},v);}}catch(_){}};
      L2DQ.add(el,camL);}
     const hr=sk.findBone('Head_Rot');
     (L2D[name]=L2D[name]||{}).live=()=>{try{const r=el.getBoundingClientRect(),b=bounds();if(!b||!r.width||!r.height)return null;
      const k=Math.min(r.width/b.w,r.height/b.h),ox0=(r.width-b.w*k)/2,oy0=(r.height-b.h*k)/2;
      const f=(x,y)=>[(ox0+(x-b.x)*k)/r.width,(oy0+(b.y+b.h-y)*k)/r.height];
      const box=(cx,cy,w,h)=>[...f(cx-w/2,cy+h/2),...f(cx+w/2,cy-h/2)];
      const H=b.H,hx=tp?tp.worldX:b.cx,hy=tp?tp.worldY:b.top-.12*H,cx=fb?fb.worldX:hx,cy=fb?fb.worldY:hy-.09*H;
      // zon3: bone zones ride the Head_Rot bone, so the boxes follow the idle sway at tap time
      const z=hr?{head:box(hr.worldX+C.bz.head.dx,hr.worldY+C.bz.head.dy,C.bz.head.w,C.bz.head.h),
        cheek:box(hr.worldX+C.bz.cheek.dx,hr.worldY+C.bz.cheek.dy,C.bz.cheek.w,C.bz.cheek.h)}
       :{head:box(hx,hy,.17*H,.09*H),cheek:box(cx,cy,.13*H,.06*H)};
      return fine(z.head)&&fine(z.cheek)?z:null;}catch(_){return null;}};
     const play=(t,n,loop)=>{if(has(n))st.setAnimation(t,n,loop);};
     const face=(n,sec)=>{if(!n||!has(n))return;clearTimeout(tX);st.setAnimation(1,n,true);if(sec)tX=setTimeout(()=>st.setEmptyAnimation(1,.25),sec*1000);};
     // Plana's numbers: 07 shocked, 13 confused, 09 sparkly eyes, 03 slight smile / 14 embarrassed, 05 yelling, 20 mad; other rigs fall back to any numbered face
     const pickFace=pref=>{const a=pref.map(byNum).filter(Boolean),src=a.length?a:nums;return src[Math.random()*src.length|0];};
     // rigs without Pat_01 (Rin: only numbered faces): find the faces that shut the eyes by posing each one
     // and counting the visible eye / pupil slots (L_Eye, L_Eye_P_01...). A shut face hides most of them.
     const eyeS=sk.slots.filter(s=>/(^|_)eye$/i.test(s.data.name)||/eye_?p_?\d/i.test(s.data.name));
     const open=n=>{try{const a=sk.data.findAnimation(n);sk.setToSetupPose();a.apply(sk,0,a.duration/2,false,null,1,0,0);
       return eyeS.filter(s=>s.attachment&&s.color.a>.05).length;}catch(_){return -1;}};
     let shut=[];
     if(!has('Pat_01_M')&&eyeS.length){const base=open(idle);if(base>0)shut=nums.filter(n=>{const v=open(n);return v>=0&&v<=base*.34;});sk.setToSetupPose();}
     const shutFace=()=>shut.find(n=>!n.includes('_'))||shut[0]||pickFace(['99','16','03']);
     // no Pat_01 but a blink (Rin): hold the blink on its eyes-shut frame while patting.
     // That frame = where most eyelid / cover slots show; if they never change, the middle of the blink.
     let tShut=0,held=null;
     if(blink&&!has('Pat_01_M')){const a=sk.data.findAnimation(blink),lid=sk.slots.filter(s=>/cover|close|lid/i.test(s.data.name));let hi=-1,lo=1e9;
      for(let i=1;i<20;i++){const t=a.duration*i/20;sk.setToSetupPose();a.apply(sk,0,t,false,null,1,0,0);const v=lid.filter(s=>s.attachment&&s.color.a>.05).length;
       if(v>hi){hi=v;tShut=t;}lo=Math.min(lo,v);}
      if(hi<=lo)tShut=a.duration/2;sk.setToSetupPose();}
     setInterval(()=>{if(cur===name&&!patting&&!gz&&blink)st.setAnimation(2,blink,false);},7000);
     // wallpaper behaviour: drag on the body = eyes follow the cursor (Touch_Eye bone + Look_01_M/A), tap = next voiced line
     const te=sk.findBone('Touch_Eye'),ex=te?te.x:0,ey=te?te.y:0;let gz=0,gb=0,vi=0;
     const face0=n=>{const f=n&&byNum(n);if(f){clearTimeout(tX);st.setAnimation(1,f,true);}};
     const voice=kind=>{const V=C.vo&&C.vo[kind];if(!V||!V.length||!window.lobbySay||!home()||window.__momoVoiceHold)return false;
      const [fs,ls,fc]=kind==='talk'?V[vi++%V.length]:V[Math.random()*V.length|0],tok=++VT;let i=0;
      const step=()=>{if(tok!==VT)return;if(i>=fs.length){st.setEmptyAnimation(1,.3);return;}const k=i++;face0(fc[k]);if(ls[k]!==ls[k-1])lobbySay(ls[k]);
       let done=0;const nx=()=>{if(!done){done=1;step();}};
       try{AU&&AU.pause();AU=new Audio(awUrl(fs[k]));AU.volume=.6;awGuard(AU,nx);AU.onended=nx;AU.onerror=()=>setTimeout(nx,1500);AU.play().catch(er=>{if(k===0&&blocked(er)){VT++;UNLOCK.q=()=>{if(home()&&cur===name)voice(kind);};return;}setTimeout(nx,1800);});}catch(_){setTimeout(nx,1800);}};
      step();return true;};
     const H={sways:!!(hb||tp),busy:()=>patting,voice,
      gaze:(x,y)=>{if(!te)return false;
       if(!gz){gz=1;clearInterval(gb);if(has('Look_01_M')){st.setEmptyAnimation(1,0);st.setEmptyAnimation(2,0);const a=st.addAnimation(1,'Look_01_M',false,0);a.mixDuration=.2;
        if(has('Look_01_A')){const b=st.addAnimation(2,'Look_01_A',false,0);b.mixDuration=.2;}}}
       const r=el.getBoundingClientRect(),ax=(x-r.left)/r.width-.5,ay=(y-r.top)/r.height-.25;
       te.y=Math.max(ey-Math.abs(ax)*300,Math.min(ey+Math.abs(ax)*300,te.y-Math.sign(ax)*10));
       te.x=Math.max(ex-Math.abs(ay)*170,Math.min(ex+Math.abs(ay)*170,te.x-Math.sign(ay)*10));return true;},
      gazeEnd:()=>{if(!gz)return;gz=0;
       if(has('LookEnd_01_M')){const a=st.setAnimation(1,'LookEnd_01_M',false);a.mixDuration=0;st.addEmptyAnimation(1,.3,0);}
       if(has('LookEnd_01_A')){const b=st.setAnimation(2,'LookEnd_01_A',false);b.mixDuration=0;st.addEmptyAnimation(2,.3,0);}
       clearInterval(gb);gb=setInterval(()=>{te.x+=(ex-te.x)*.25;te.y+=(ey-te.y)*.25;if(Math.abs(te.x-ex)+Math.abs(te.y-ey)<1){te.x=ex;te.y=ey;clearInterval(gb);}},20);},
      talk:on=>{if(talk){on?st.setAnimation(5,talk,true):st.setEmptyAnimation(5,.15);}},
      poke:()=>face(pickFace(['07','13','09','03']),2.5),
      pinch:()=>face(pickFace(['14','05','20']),3),
      // hold on the head = eyes close and head leans; keep rubbing 3 s for the heart halo, 6 s and she gets embarrassed
      patStart:()=>{patting=true;if(has('Pat_01_M')){play(2,'Pat_01_M',false);play(3,'Pat_01_A',false);}else if(blink){held=st.setAnimation(2,blink,false);held.mixDuration=.1;held.trackTime=tShut;held.timeScale=0;}else face(shutFace());
       tH=setTimeout(()=>play(4,'Dev_Halo_love',true),3000);tE=setTimeout(()=>face(pickFace(['14'])),6000);},
      rub:dx=>{if(!patting||!dx)return;if(hb){sway=Math.max(-7,Math.min(7,sway+dx*.3));return;}if(!tp)return;tp.y=Math.max(oy-30,Math.min(oy+30,tp.y+(dx>0?-2:2)));},
      patEnd:()=>{if(!patting)return;patting=false;clearTimeout(tH);clearTimeout(tE);if(held){held.timeScale=1;held=null;}
       if(has('PatEnd_01_M')){play(2,'PatEnd_01_M',false);play(3,'PatEnd_01_A',false);st.addEmptyAnimation(2,.1,0);st.addEmptyAnimation(3,.1,0);}
       st.setEmptyAnimation(4,.3);st.setEmptyAnimation(1,.3);
       if(tp){const t=setInterval(()=>{tp.y+=(oy-tp.y)*.2;tp.x+=(ox-tp.x)*.2;if(Math.abs(tp.y-oy)<.5){tp.y=oy;tp.x=ox;clearInterval(t);}},16);}}};
     el.style.visibility='';spnWatch(p,el,!C.host);
     ok(made[name]={el,p,H});},
    error(p,why){el.remove();console.warn('Spine '+name+':',why);no(V||'?');}});
  })).catch(v=>{throw {name,V:v==='mix'?'mix':V};});}
 // which one is on duty: by Vietnam time, unless the theme button picked the other one for this shift
 const vnH=()=>+new Date().toLocaleString('en-US',{timeZone:'Asia/Ho_Chi_Minh',hour:'numeric',hour12:false})%24;
 const byTime=()=>{const h=vnH();return h>=6&&h<18?'Arona':'Plana';};
 let manual=null,told=false;
 // ----- the room scene (see SCN_A / SCN_P): one Spine player per scene file, behind the home screen -----
 // the game's _2 rooms (07/2026): every old scene + one new each, day Idle_03 (Arona waters the plant), night Idle_04 (both watch the pot)
 const SCN={Arona:{file:'arona_workpage_daytime_2',L:SCN_A,day:1,n:4},Plana:{file:'arona_workpage_nighttime_2',L:SCN_P,day:0,n:5}},scn={},scnOn={};
 let SW=null;
 const rnd=n=>Math.random()*n|0;
 function scLoad(name){if(scn[name])return scn[name];const S=SCN[name],dir=G,host=document.getElementById('lobbyScene');
  const vp=()=>{const R=host.getBoundingClientRect();return Object.assign(sceneVP(R.width||1600,R.height||900),{padLeft:0,padRight:0,padTop:0,padBottom:0,transitionTime:0});};
  return scn[name]=lib('4.2.33').then(()=>fetch(dir+S.file+'.atlas').then(r=>{if(!r.ok)throw 0;return r.text();})).then(atlas=>pmaFile({dir},atlas)).then(pm=>new Promise((ok,no)=>{
   const el=document.createElement('div');el.className='spn';if(!pm)el.dataset.premul='1';el.style.visibility='hidden';host.appendChild(el);
   new spine.SpinePlayer(el,{skelUrl:dir+S.file+'.skel',atlasUrl:dir+S.file+'.atlas',skeleton:dir+S.file+'.skel',atlas:dir+S.file+'.atlas',
    showControls:false,interactive:false,alpha:true,backgroundColor:'#00000000',premultipliedAlpha:true,defaultMix:.5,viewport:vp(),animation:'Idle_background_00',
    success(p){const fit=()=>{const R=host.getBoundingClientRect();if(!R.width)return;const v=vp();
       try{p.config.viewport=Object.assign(p.config.viewport||{},v);if(p.currentViewport){p.previousViewport=null;p.currentViewport=Object.assign({},v);}}catch(_){}};
     L2DQ.add(host,fit);el.style.visibility='';spnWatch(p,el,true);
     ok(scnOn[name]={p,el,st:p.animationState,A:p.skeleton.data.animations.map(a=>a.name)});},
    error(p,why){el.remove();no(why);}});}));}
 // intro like the wallpaper: random scene (day 0-3, night 0-4), its "in" line, idle lines every 15 s; the standing rig waits hidden
 // lobbyReady: the lobby's Spine has drawn its first frame (or failed and fell back): js/boot.js keeps the loading screen until then
 const ready=()=>{if(window.lobbyReady)return;window.lobbyReady=1;requestAnimationFrame(()=>requestAnimationFrame(()=>dispatchEvent(new Event('lobbyready'))));};
 function sceneIntro(name,o){const S=SCN[name];if(!S)return false;if(SW)SW.stop();
  const tok={};SW=tok;let gen=0,loop=0,au=null;o.el.style.opacity='0';
  const tag=sp=>{const b=document.querySelector('#lobbyCast .dlg b');if(b)b.textContent=sp==='p'?'Plana':'Arona';};
  const seq=(line,done)=>{const g=++gen,[fs,ts,sp]=line;let i=0;
   const step=()=>{if(g!==gen)return;if(i>=fs.length){done&&done();return;}const k=i++;tag(sp[k]||sp[0]);window.lobbySay&&lobbySay(ts[k]);
    let d=0;const nx=()=>{if(!d){d=1;step();}};if(!home()||window.__momoVoiceHold){setTimeout(nx,1500);return;}
    try{au&&au.pause();au=new Audio(awUrl(fs[k]));au.volume=.6;awGuard(au,nx);au.onended=nx;au.onerror=()=>setTimeout(nx,1500);au.play().catch(()=>setTimeout(nx,2200));}catch(_){setTimeout(nx,2200);}};
   step();};
  tok.stop=()=>{gen++;clearInterval(loop);au&&au.pause();o.el.style.opacity='';spnWake();};
  const reveal=()=>{if(SW===tok)SW=null;o.el.style.opacity='';spnWake();tag(name==='Plana'?'p':'a');o.H.voice('start');};
  scLoad(name).then(sc=>{if(SW!==tok)return;
   for(const n in scnOn){const on=n===name;scnOn[n].el.style.display=on?'':'none';const q=scnOn[n].p;on?(q.play&&q.play()):(q.pause&&q.pause());}spnWake();
   ready();
   // the student's camera now follows this scene's real camera (refit once it has drawn a frame)
   SCNP=sc;setTimeout(()=>dispatchEvent(new Event('resize')),120);
   const st=sc.st,has=n=>sc.A.includes(n),k=rnd(S.n),k2=rnd(2),peek=!S.day&&k===1&&k2===1,ent=S.L[peek?S.n:k];
   st.clearTracks();st.setAnimation(0,'Idle_background_00',true);if(has(`Idle_0${k}`))st.setAnimation(1,`Idle_0${k}`,true);
   const side=S.day&&k===0?`Idle_1${k2+1}`:peek?'Idle_11':null;if(side&&has(side))st.setAnimation(4,side,true);
   const sel=rnd(ent.in.length);
   seq(ent.in[sel],()=>{if(S.day&&k===0){const sp=SCN_SPOIL[k2];setTimeout(()=>{if(SW===tok&&!tok.out)seq(sp[Math.min(sel,sp.length-1)]);},500);}});
   loop=setInterval(()=>{if(SW===tok&&!tok.out&&home())seq(ent.talk[rnd(ent.talk.length)]);},15000);
   // first touch: the scene's _Touch reaction + an exit line, then the room empties and the standing rig appears with its greeting.
   // A second touch during the exit line skips it (straight to the greeting)
   tok.wake=()=>{if(tok.out){if(tok.skip)tok.skip();return;}tok.out=true;clearInterval(loop);au&&au.pause();
    const T=(t,n)=>{if(has(n))st.addAnimation(t,n,false,0);};T(2,`Idle_0${k}_Touch_M`);T(3,`Idle_0${k}_Touch_A`);if(side){T(5,`${side}_Touch_M`);T(6,`${side}_Touch_A`);}
    const fin=()=>{tok.skip=null;st.setAnimation(0,'Idle_background_00',true);[1,2,3,4,5,6].forEach(t=>st.setEmptyAnimation(t,0));setTimeout(reveal,500);};
    tok.skip=()=>{gen++;au&&au.pause();fin();};
    seq(ent.exit[rnd(ent.exit.length)],fin);};})
  .catch(e=>{console.warn('Lobby scene:',e);if(SW===tok)reveal();ready();});
  return true;}
 // lobby touch handler asks first: while a scene intro is waiting, the touch wakes the room instead of the (hidden) student
 window.sceneWake=()=>{if(!SW)return false;if(SW.wake)SW.wake();return true;};
 function show(name,auto){pending=name;
  load(name).then(o=>{pending=null;if(cur===name)return;cur=name;Object.assign(HOOK,o.H);
   Object.keys(made).forEach(k=>{if(CH[k].host)return;const q=made[k].p;if(k===name){q.play&&q.play();}else{q.pause&&q.pause();}});
   lobbySwap(name,o.el);spnWake();
   if(!sceneIntro(name,o)){o.H.voice('start');ready();}
   document.getElementById('lobbyCast').classList.toggle('day',name==='Arona');document.getElementById('home').classList.toggle('night',name!=='Arona');
   })
  .catch(e=>{pending=null;const other=name==='Arona'?'Plana':'Arona';
   if(!made[other]&&cur!==other&&!cache[other+'_tried']){cache[other+'_tried']=1;show(other,auto);}
   else if(!cur&&window.lobbyFallback){lobbyFallback();ready();}
   if(told)return;told=true;
   setTimeout(()=>lobbySay(e.V==='mix'?`File Spine của ${name} khác đời thư viện với ${other}, nên ${name} chưa lên ca được, Sensei.`
    :e.V&&e.V!=='?'?`Không mở được file Spine của ${name} (đời ${e.V}). Hôm nay ${cur||'Hina'} trực thay nhé, Sensei.`
    :`Chưa có file Spine của ${name} trong thư mục ${CH[name].dir}, nên ${cur||'Hina'} trực thay ca này, Sensei.`),1500);});}
 // cast comes from settings (set1): manual cast, or by time in auto. Theme is NOT decided here.
 function tick(){const S=window.BA_SET,want=S&&S.mode==='manual'?S.cast:byTime();
  if(want!==cur&&want!==pending&&!(cache[want+'_tried']&&!made[want]))show(want,false);}
 window.castShow=name=>{delete cache[name+'_tried'];tick();};
 tick();setInterval(tick,60000);
 window.spineLoad=load;
 // the window resized while the lobby was hidden (another screen open): its WebGL canvases kept the old size / GL viewport, and
 // GL draws from the bottom-left, so Arona / Plana came back small in the corner by the chat box. Every Live2D host is watched:
 // when its box changes size or shows again, all canvases re-measure (drawing buffer + viewport) and the cameras refit.
 {let q=0;const refit=()=>{cancelAnimationFrame(q);q=requestAnimationFrame(()=>{
   const W=window.spine&&spine.webgl,mode=W&&W.ResizeMode?W.ResizeMode.Expand:1;
   [...Object.values(made),...Object.values(scnOn)].forEach(o=>{const p=o&&o.p,r=p&&p.sceneRenderer,c=p&&p.canvas;
    try{if(c&&c.clientWidth&&c.clientHeight){if(r&&r.resize)r.resize(mode);else{c.width=c.clientWidth*(devicePixelRatio||1);c.height=c.clientHeight*(devicePixelRatio||1);}
     const gl=(p.context&&p.context.gl)||c.getContext('webgl')||c.getContext('webgl2');gl&&gl.viewport(0,0,c.width,c.height);}}catch(_){}});
   L2DQ.ask();});};
  window.l2dRefit=refit;
  if(window.ResizeObserver){const ro=new ResizeObserver(refit);document.querySelectorAll('#lobbyScene,.l2d').forEach(h=>ro.observe(h));}}
})();

// ===== Talk screens: a Spine student beside a game-style dialogue box (TA/GA: Nanagami Rin, Kế hoạch UE: Oki Aoi) =====
// K = per-screen config (stageTalk calls at the end). Spine files missing: the CAST portrait stays with the old line.
function stageTalk(K){const sc=document.querySelector(K.sc),cast=sc&&sc.querySelector('.cast.talk');if(!cast)return;
 const L=cast.querySelector('.l2d'),dlg=cast.querySelector('.dlg'),dp=dlg.querySelector('p'),nm=dlg.querySelector('b'),on=()=>sc.classList.contains('on');
 const LOGIN=K.login,status=K.status,TIPS=K.tips,TOUCH=K.touch;
 let q=[];const next=()=>{if(!q.length)q=[...status(),...TIPS];return q.shift();};
 let H=null,P=null,tmr=0,full='';
 function say(t){clearInterval(tmr);full=t;let i=0;dp.textContent='';dlg.classList.remove('done');H&&H.talk(true);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){dp.textContent=full;dlg.classList.add('done');H&&H.talk(false);return;}
  tmr=setInterval(()=>{dp.textContent=full.slice(0,++i);if(i>=full.length){clearInterval(tmr);dlg.classList.add('done');H&&H.talk(false);}},26);}
 dlg.addEventListener('click',()=>{if(!dlg.classList.contains('done')){clearInterval(tmr);dp.textContent=full;dlg.classList.add('done');H&&H.talk(false);}else say(next());});
 const PAT=K.pat,POKE=K.poke,PINCH=K.pinch;
 const rnd=a=>a[Math.random()*a.length|0];
 // same touch feedback as the lobby: hearts on a pat, ripple + blush on a poke, the box bounces (poke / pat / hop),
 // a cheek drag stretches it a little and springs back, plus the small "pop" sound made in the browser
 const fxAt=(cls,x,y,html)=>{const r=cast.getBoundingClientRect(),el=document.createElement('span');el.className=cls;
  el.style.left=x-r.left+'px';el.style.top=y-r.top+'px';if(html)el.innerHTML=html;cast.querySelector('.fx').appendChild(el);setTimeout(()=>el.remove(),1500);return el;};
 const hearts=(x,y)=>{for(let i=0;i<5;i++){const h=fxAt('heart',x+Math.random()*60-30,y,'♥');h.style.animationDelay=i*90+'ms';h.style.setProperty('--dx',Math.random()*40-20+'px');}};
 const bounce=c=>{L.classList.remove('poke','pat','hop');void L.offsetWidth;L.classList.add(c);};
 L.addEventListener('animationend',e=>{if(e.target===L)L.classList.remove('poke','pat','hop');});
 let AC;const pop=f=>{try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.6,t+.08);
  g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.16);}catch(_){}};
 // same touch zones as the lobby: head = pat (eyes close if the rig has Pat_01), cheek = poke, drag on cheek = pinch, elsewhere = body
 let E=null;const ZF={head:[.3,.03,.7,.16],cheek:[.35,.16,.65,.26]};
 const zoneAt=(x,y)=>{const t=E||L,r=t.getBoundingClientRect();if(!r.width)return'body';const fx=(x-r.left)/r.width,fy=(y-r.top)/r.height;
  let z=null;try{z=L2D[K.ch]&&L2D[K.ch].live&&L2D[K.ch].live();}catch(_){}z=z||ZF;
  for(const k of ['cheek','head']){const [a,b,c,d]=z[k];if(fx>=a&&fx<=c&&fy>=b&&fy<=d)return k;}return'body';};
 let st=null;
 // Rin's rig has no head bone (eyes hang straight off "scale"), so patting leans the upper body instead: the canvas tilts
 // around the hips, follows the rubbing, and settles back when the mouse stops
 let lean=0,push=0,raf=0;
 const leanLoop=()=>{push*=.9;const want=(st&&st.z==='head'?-1:0)+push;lean+=(want-lean)*.15;
  if(E){E.style.transformOrigin='50% 62%';E.style.transform=`rotate(${lean.toFixed(2)}deg)`;}
  if(Math.abs(lean)>.02||Math.abs(want)>.02)raf=requestAnimationFrame(leanLoop);else{raf=0;if(E)E.style.transform='';}};
 const nudge=d=>{push=Math.max(-2.5,Math.min(2.5,push+d));if(!raf)raf=requestAnimationFrame(leanLoop);};
 // wallpaper rig (Rin_raiddungeon / NP0032_npc), same handling as its js/main.js: drag on the body = eyes follow the cursor
 // (Touch_Eye bone + Look_01), tap = next voiced Talk_0N line, first visit = Start intro. Lines: the game's EN text, translated.
 const VO=K.vo,VD=K.vd,IN=K.in,ID=K.id;
 let S=null,AN=[],TE=null,EX=0,EY=0,gz=0,back=0,au=null,vi=0;
 const has2=n=>AN.includes(n);
 // one-shot reaction from the rig (Ayumu: Complete_0N when a task is done, Get_0N when rewards come in): _M on track 1, _A on track 2
 const act=n=>{if(!S||!has2(n+'_M'))return false;S.setEmptyAnimation(1,.1);S.setEmptyAnimation(2,.1);
  S.addAnimation(1,n+'_M',false,0);if(has2(n+'_A'))S.addAnimation(2,n+'_A',false,0);S.addEmptyAnimation(1,.4,0);S.addEmptyAnimation(2,.4,0);return true;};
 // cheek poke / pinch: lobby-style rigs (Rin, Sora, Momoka, Aoi, Ayumu) have no loose numbered faces like Arona / Plana, so the face
 // never changed. Instead play one of the rig's own Talk_0N animations, muted (the voice says another line), picked by MOOD:
 // K.vm[i] = mood of Talk_0(i+1) (guessed from its own subtitle), each poke / pinch line = [text, mood]. No Talk with that mood:
 // the nearest mood, else any Talk. Moods: shy / annoyed / surprised / calm / happy.
 const VM=K.vm||[],NEAR={shy:['surprised','happy'],annoyed:['calm','surprised'],surprised:['shy','annoyed'],calm:['annoyed','happy'],happy:['shy','calm']};
 const react=m=>{if(AN.some(n=>/^(?:[A-Za-z]\d*_)?\d+$/.test(n)&&!/(^|_)00$/.test(n)))return;
  const all=VM.length?VM.map((_,i)=>i):AN.filter(n=>/^Talk_\d+_M$/.test(n)).map(n=>+n.slice(5,-2)-1),of=k=>all.filter(i=>VM[i]===k);
  const pool=[m,...(NEAR[m]||[])].map(of).find(a=>a.length)||all;if(pool.length)act(`Talk_0${rnd(pool)+1}`);};
 // a poke / pinch line: [text, mood] (a plain string = no mood)
 const line=a=>{const x=rnd(a);return Array.isArray(x)?x:[x,''];};
 const audio=f=>{try{au&&au.pause();au=new Audio(awUrl(f));au.volume=.6;au.play().catch(er=>{if(blocked(er))UNLOCK.q=()=>{if(on())audio(f);};});}catch(_){}};
 let seqTok=0;
 const playSeq=items=>{const tok=++seqTok;let i=0;
  const step=()=>{if(tok!==seqTok||!on())return;if(i>=items.length){S&&S.setEmptyAnimation(1,.3);return;}
   const [f,t,fc]=items[i++];if(S&&fc&&has2(fc))S.setAnimation(1,fc,true);say(t);
   let done=0;const nx=()=>{if(!done){done=1;step();}};
   try{au&&au.pause();au=new Audio(awUrl(f));au.volume=.6;au.onended=nx;au.onerror=()=>setTimeout(nx,1200);
    au.play().catch(er=>{if(i===1&&blocked(er)){seqTok++;UNLOCK.q=()=>{if(on())playSeq(items);};return;}setTimeout(nx,1500);});}catch(_){setTimeout(nx,1500);}};
  step();};
 const voice=()=>{if(!S)return false;
  if(K.seq&&K.seq.length){const item=K.seq[vi%K.seq.length];vi++;playSeq([item]);return true;}
  if(!has2('Talk_01_M'))return false;const n=vi%VO.length+1;vi++;
  S.setEmptyAnimation(1,.2);S.setEmptyAnimation(2,.2);S.addAnimation(1,`Talk_0${n}_M`,false,0);S.addAnimation(2,`Talk_0${n}_A`,false,0);S.addEmptyAnimation(1,.5,0);S.addEmptyAnimation(2,.5,0);
  setTimeout(()=>{if(on()){audio(K.talkFile(n));say(VO[n-1]);}},VD[n-1]);return true;};
 const gaze=(x,y)=>{if(!S||!TE)return;
  if(!gz){gz=1;clearInterval(back);if(has2('Look_01_M')){S.setEmptyAnimation(1,0);S.setEmptyAnimation(2,0);const a=S.addAnimation(1,'Look_01_M',false,0);a.mixDuration=.2;
   if(K.lookA!==false&&has2('Look_01_A')){const b=S.addAnimation(2,'Look_01_A',false,0);b.mixDuration=.2;}}}
  const r=(E||L).getBoundingClientRect(),ax=(x-r.left)/r.width-.5,ay=(y-r.top)/r.height-.3;
  TE.y=Math.max(EY-Math.abs(ax)*300,Math.min(EY+Math.abs(ax)*300,TE.y-Math.sign(ax)*10));
  TE.x=Math.max(EX-Math.abs(ay)*170,Math.min(EX+Math.abs(ay)*170,TE.x-Math.sign(ay)*10));};
 const gazeEnd=()=>{if(!gz)return;gz=0;
  if(has2('LookEnd_01_M')){const a=S.setAnimation(1,'LookEnd_01_M',false),b=S.setAnimation(2,'LookEnd_01_A',false);a.mixDuration=b.mixDuration=0;S.addEmptyAnimation(1,.3,0);S.addEmptyAnimation(2,.3,0);}
  clearInterval(back);back=setInterval(()=>{TE.x+=(EX-TE.x)*.25;TE.y+=(EY-TE.y)*.25;if(Math.abs(TE.x-EX)+Math.abs(TE.y-EY)<1){TE.x=EX;TE.y=EY;clearInterval(back);}},20);};
 L.addEventListener('pointerdown',e=>{st={x:e.clientX,y:e.clientY,lx:e.clientX,z:zoneAt(e.clientX,e.clientY),drag:false};try{L.setPointerCapture(e.pointerId)}catch(_){}
  const r=L.getBoundingClientRect();L.style.transformOrigin=`${e.clientX-r.left}px ${e.clientY-r.top}px`;L.classList.remove('spring');
  if(st.z==='head'&&H){H.patStart();if(!H.sways)nudge(0);}});
 // zon1: rub delta is measured by hand; movementX is unreliable on touch pointers
 L.addEventListener('pointermove',e=>{if(!st)return;if(st.z==='head'){const dx=e.clientX-st.lx;st.lx=e.clientX;if(H){H.rub(dx);if(!H.sways&&dx)nudge(dx*.06);}return;}
  if(st.z==='body'){if(!st.drag&&Math.hypot(e.clientX-st.x,e.clientY-st.y)>10)st.drag=true;if(st.drag)gaze(e.clientX,e.clientY);return;}
  if(st.z!=='cheek')return;const dx=e.clientX-st.x,dy=e.clientY-st.y;if(Math.hypot(dx,dy)<10)return;
  if(!st.drag){st.drag=true;fxAt('blush',st.x,st.y);pop(520);}
  const cx=Math.max(-1,Math.min(1,dx/120)),cy=Math.max(-1,Math.min(1,dy/120));
  L.style.transform=`translate(${cx*10}px,${cy*8}px) scale(${1+Math.abs(cx)*.05},${1+Math.abs(cy)*.04-Math.abs(cx)*.02}) skewX(${-cx*3}deg)`;});
 const end=e=>{if(!st)return;const s=st;st=null;L.classList.add('spring');L.style.transform='';
  if(s.z==='head'&&H)H.patEnd();if(s.z==='body'&&s.drag)gazeEnd();if(e.type==='pointercancel')return;
  if(s.z==='body'){if(!s.drag){bounce('hop');pop(560);if(!voice()){H&&H.poke();say(rnd(TOUCH));}}return;}
  if(s.drag){pop(760);H&&H.pinch();const [t,m]=line(PINCH);react(m);say(t);}
  else if(s.z==='cheek'){fxAt('rip',s.x,s.y);fxAt('blush',s.x,s.y);bounce('poke');pop(880);H&&H.poke();const [t,m]=line(POKE);react(m);say(t);}
  else if(s.z==='head'){hearts(s.x,s.y);bounce('pat');pop(640);say(rnd(PAT));}};
 L.addEventListener('pointerup',end);L.addEventListener('pointercancel',end);
 // effects layer (hearts, ripples, blush; fxAt draws into it), made with the cast above
 let tried=false,introQ=null;
 // intro like the game: one of the Start animations, then idle, with its voice line. A rig loaded ahead of time (screen not open)
 // keeps its intro for the first time the screen is actually opened.
 const intro=o=>{const st=o.p.animationState;
  if(K.introSeq&&K.introSeq.length){playSeq(K.introSeq);return;}
  const k=Math.random()*IN.length|0;
  if(has2(K.start(k))){st.setAnimation(0,K.start(k),false);st.addAnimation(0,'Idle_01',true,0);
   setTimeout(()=>{if(on()){audio(K.inFile(k+1));say(IN[k]);}},ID[k]);}};
 function wake(){if(P){if(on()){P.play&&P.play();if(introQ){const o=introQ;introQ=null;intro(o);}}return;}if(tried||!window.spineLoad)return;tried=true;
  spineLoad(K.ch).then(o=>{P=o.p;H=o.H;E=o.el;L.querySelectorAll('.cpor').forEach(x=>x.remove());
   const st=o.p.animationState,A=o.p.skeleton.data.animations.map(a=>a.name),blink=A.find(n=>/^eye_?close/i.test(n));
   S=st;AN=A;TE=o.p.skeleton.findBone('Touch_Eye')||o.p.skeleton.findBone('Touch_Eye_Key');if(TE){EX=TE.x;EY=TE.y;}
   if(on())intro(o);else introQ=o;
   setInterval(()=>{if(on()&&blink&&!(st.getCurrent(1))&&!(H.busy&&H.busy()))st.setAnimation(2,blink,false);},6000);
   if(!on())P.pause&&P.pause();window.l2dRefit&&l2dRefit();})
  .catch(e=>{console.warn(K.ch+':',e);L.insertAdjacentHTML('afterbegin',porImg(CAST[K.cast][0],'cpor'));nm.textContent=CAST[K.cast][0];say(CAST[K.cast][1]);});}
 // warm-up: a screen student starts loading the moment a finger / mouse goes DOWN on a tile or Dock icon leading to its screen
 // (a head start before the tap lands), or when the screen opens. The old timed background queue (every student, one each 1.8 s,
 // from 2.5 s after load) is gone: it loaded all the rigs while the player was still scrolling the lobby = lag.
 {const W=window.WARM=window.WARM||[];W.push({sc,go:()=>{if(!P&&!tried)wake();}});
  if(!W.t){W.t=1;
   document.addEventListener('pointerdown',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
    const t=document.getElementById(decHash(a.getAttribute('href').slice(1))),s=t&&t.closest('.screen'),w=s&&W.find(x=>x.sc===s);
    if(w&&!w.done){w.done=1;w.go();}},{capture:true,passive:true});}}
 let seen=false;
 const enter=()=>{if(!on()){P&&P.pause&&P.pause();mStop(au);return;}wake();say(seen?next():LOGIN);seen=true;};
 addEventListener('hashchange',enter);enter();
 return {say,on,act,audio};
}
stageTalk({sc:'#s-raid',cast:'raid',ch:'Rin',
 // pronouns (viet1, owner 16/12): tiered by role - Rin/Aoi say "em" and call Sensei "thầy"; Ayumu/Sora/Momoka say "em"/"Sensei"; Arona/Plana use their names.
 // Rin stays formal and strict through the wording (xin, báo cáo, biên bản), not through "tôi"
 login:'Thầy, em là Nanagami Rin, Chánh văn phòng Hội Học sinh Liên bang. Em xin báo cáo lịch Total Assault và Grand Assault.',
 // status lines come from the same schedule as the TA/GA cards
 status:()=>{const now=new Date(),out=[];
  MODES.forEach(([md,,lab])=>{const b=pick(md,now);if(!b)return;
   if(now<b.S)out.push(`${lab} ${b.n} sẽ mở sau ${days(b.S-now)} ngày, vào ngày ${dshort(b.S)}. Xin thầy chuẩn bị đội hình từ bây giờ.`);
   else if(now<=b.E)out.push(`${lab} ${b.n} đang diễn ra, còn ${days(b.E-now)} ngày. Xin thầy sắp xếp lượt đánh trước khi mùa kết thúc.`);});
  return out;},
 tips:['Cơ chế từng boss em đã tổng hợp ở mục Cơ chế boss. Xin thầy đọc kỹ các mục "Bắt buộc" trước khi xuất kích.',
  'Thầy nên thử thứ tự thẻ mở đầu ở chế độ luyện tập trước. Chế độ này không tốn vé.',
  'Đạn khắc hệ giáp của boss sẽ gây sát thương gấp đôi. Đó là nguyên tắc cơ bản, thưa thầy.'],
 touch:['…Thầy. Xin đừng chạm vào em khi em đang báo cáo.','Việc này không cần thiết. Em sẽ coi như chưa có chuyện gì xảy ra.',
  '…Thầy có việc gì cần em xử lý sao ạ?','Nếu thầy còn thời gian rảnh, em có thể chuyển thêm hồ sơ sang Schale.'],
 pat:['……Thầy. Em không cần được dỗ dành như trẻ con.','…Lần này em bỏ qua. Xin thầy quay lại với lịch raid.','Tóc em sẽ rối mất… Nhưng em không phản đối.'],
 poke:[['Thầy. Chọc má Chánh văn phòng không nằm trong bất kỳ quy trình nào.','annoyed'],['…? Thầy vừa làm gì vậy?','surprised'],['Xin thầy dừng lại. Em đang làm việc.','annoyed']],
 pinch:[['Th-thầy… xin buông ra. Như vậy rất mất thể diện.','shy'],['…Em sẽ ghi việc này vào biên bản.','annoyed'],['Má em không phải đồ chơi đâu, thầy.','annoyed']],
 vo:['Chúng ta bắt đầu thôi, thầy.','Những tình huống như thế này lúc nào cũng khó mà chấp nhận được.','Không còn lựa chọn nào khác. Chỉ có thể trông cậy vào Schale.',
  'Em biết mình đã làm phiền thầy rất nhiều.','…Thầy làm việc chăm chỉ thật.','Quan sát cách thầy làm việc giúp em học được khá nhiều điều.'],vd:[1800,1000,1000,1000,1000,1000],
 vm:['calm','annoyed','calm','shy','happy','happy'],
 in:['Em đã đợi thầy.','Em mong Schale sẽ đảm nhận xử lý hàng loạt sự việc đang diễn ra ở Kivotos, thưa thầy.'],id:[2500,3500],
 start:k=>`Start0${k+1}_Idle_01`,inFile:n=>`Rin_RaidLobby_In_${n}.ogg`,talkFile:n=>`Rin_RaidLobby_Talk_${n}.ogg`});
// Aoi (GSC Finance Office chief, runs Schale's financial statement in the game): reports from the live Eligma plan
stageTalk({sc:'.screen[data-cast="ue"]',cast:'ue',ch:'Aoi',lookA:false,
 // same pronoun tier as Rin: "em" + "thầy" (viet1)
 login:'Thầy, em là Oki Aoi, Trưởng phòng Tài chính Hội Học sinh Liên bang. Hôm nay em phụ trách đối chiếu kế hoạch Eligma của thầy.',
 status:()=>{const e=Math.max(0,+eliIn.value||0),p=planFor(e),ok=p.rows.filter(r=>r.st==='ok'),sh=p.rows.find(r=>r.st==='short');
  const out=[`Số dư hiện tại: ${fmt(e)} Eligma. Theo kế hoạch, thầy có thể thực hiện ${ok.length} bước nâng UE và còn dư ${fmt(p.left)} Eligma.`];
  if(ok[0])out.push(`Khoản chi ưu tiên: ${ok[0].n} lên UE ${ok[0].t}★, chi phí tối đa ${fmt(ok[0].cost)} Eligma. Lý do: ${ok[0].why}.`);
  if(sh)out.push(`${sh.n} lên UE ${sh.t}★ còn thiếu ${fmt(sh.short)} Eligma. Khoản này chưa thể duyệt.`);
  return out;},
 tips:['Buffer Special như Ibuki (Swimsuit), Ako, Himari thường không cần ưu tiên UE. Đề xuất chi cho họ sẽ bị em bác.',
  'Mỗi mốc UE nên gắn với một mùa raid cụ thể. Chi trước mùa raid liên quan mới là chi đúng hạn.',
  'Thầy sửa số Eligma ở ô bên cạnh, em sẽ đối chiếu lại kế hoạch ngay.',
  'Eligma không tự sinh ra. Xin thầy đừng chi vượt dự toán.'],
 touch:['…Thầy. Em đang đối chiếu sổ sách.','Hành động này không có trong ngân sách đâu, thầy.',
  'Nếu thầy rảnh, em có thể gửi thêm bảng quyết toán.','…Xin thầy tập trung vào công việc.'],
 pat:['…Thầy. Em không phải trẻ con cần được xoa đầu.','Ư… tóc em rối mất. …Nhưng thôi, để vậy một chút cũng được.','…Khoản này em sẽ không ghi vào sổ.'],
 poke:[['Thầy. Chọc má Trưởng phòng Tài chính không phải khoản chi hợp lệ.','annoyed'],['…? Thầy vừa làm gì vậy?','surprised'],['Xin thầy dừng lại. Em đang tính số dư.','annoyed']],
 pinch:[['Th-thầy… buông ra. Như vậy rất mất thể diện.','shy'],['…Em sẽ ghi việc này vào sổ quyết toán.','annoyed'],['Má em không co giãn như ngân sách đâu, thầy.','annoyed']],
 vo:['Hửm? Có chuyện gì vậy? Nếu có vấn đề gì, thầy cứ nói với em. Em ở đây để hỗ trợ thầy.','Đừng lạnh nhạt với em như vậy chứ. …Em cũng biết tổn thương đấy.',
  'Thầy à… em ổn. Thầy kiểm tra phía kia thì hơn.','Ừm… em ổn.','Thầy tập trung được không? Không, không phải vào em… vào công việc ấy.'],vd:[1000,1000,1000,1000,1000],
 vm:['surprised','shy','shy','shy','annoyed'],
 in:['Em đã đợi thầy. Không còn thời gian để lãng phí đâu. Chúng ta bắt đầu ngay nhé?','Đây là nội dung công việc hôm nay. Em rất mong chờ phần thể hiện của thầy.'],id:[1500,1600],
 start:k=>`Start01_Idle_0${k+1}`,inFile:n=>`NP0032_MiniEventLogin_${n}.ogg`,talkFile:n=>`NP0032_MiniEventLobby_${n}.ogg`});
// Ayumu (GSC, the game's Tasks screen guide): timid, reads out what's left on the to-do list
const AY=stageTalk({sc:'.screen[data-cast="tasks"]',cast:'tasks',ch:'Ayumu',lookA:false,
 login:'S-Sensei, em là Iwabitsu Ayumu, Trưởng phòng Điều phối Hội Học sinh Liên bang ạ. Danh sách việc cần làm của Sensei, em xin phụ trách ạ.',
 status:()=>{const m=tkGet(),left=taskList().filter(x=>x.now&&!x.lock&&!m[x.id]);
  return left.length?[`Sensei còn ${left.length} việc chưa xong ạ. Việc tiếp theo là: ${left[0].t}.`,...left.slice(1,3).map(x=>`À… còn việc này nữa ạ: ${x.t}. ${x.s}`)]
   :['Sensei xong hết việc rồi ạ! …Em cũng phải cố để làm việc giỏi như Sensei mới được ạ.'];},
 tips:['Việc hằng ngày sẽ tự đặt lại lúc 0:00, Sensei không cần bỏ tích bằng tay đâu ạ.',
  'Khi Sensei tích một bước UE, roster sẽ cập nhật ngay… nên Sensei nhớ nâng trong game trước nhé ạ.',
  'Rin-senpai dặn việc nào có hạn chót thì làm trước ạ.'],
 touch:['Ơ… S-Sensei cần gì ạ?','Em… em chỉ đang kiểm tra lại danh sách thôi ạ.','Xin lỗi ạ, em hơi giật mình…','N-nếu Sensei có thời gian thì… vẫn còn mấy việc chưa xong ạ.'],
 pat:['Ư… S-Sensei… em ngại lắm…','…Được Sensei xoa đầu thế này, em sẽ cố gắng hơn ạ.','Rin-senpai mà thấy thì… nhưng mà… thêm một chút nữa cũng được ạ.'],
 poke:[['Á! S-Sensei?','surprised'],['Má em… có dính gì sao ạ?','surprised'],['Đ-đừng trêu em mà, Sensei…','shy']],
 pinch:[['S-Sensei… đừng kéo nữa mà… em ngại lắm ạ…','shy'],['Ư… em đâu phải bánh mochi…','annoyed'],['Em… em sẽ không báo Rin-senpai đâu ạ…','shy']],
 vo:['Em cũng phải làm việc thành thạo như Sensei mới được ạ…','Haa… không biết em có làm tốt được không nữa…','Ơ… không biết có thông tin nào bị thiếu sót không ạ?','Nhiều việc quá ạ…',
  'Phù… Rin-senpai xử lý cả những việc thế này cũng thoăn thoắt thật ạ. Chị ấy giỏi quá…'],vd:[1000,1000,1000,1000,1000],
 vm:['happy','shy','shy','annoyed','happy'],
 in:['Đây là những việc đang chờ xử lý ạ… Mong Sensei giúp em ạ.','Đây là những việc cần Sensei giải quyết giúp ạ.'],id:[500,2800],
 start:k=>`Start01_Idle_0${k+1}`,inFile:n=>`NP0013_Mission_Login_${n}.ogg`,talkFile:n=>`NP0013_Mission_${n}.ogg`});
// ticking a task: Ayumu plays the game's reward reaction, Get_0N animation with its own voice NP0013_Mission_Get_N.ogg (same N so the
// mouth matches). Last task done = Complete_0N + Mission_Daycomplete_N.ogg (that file is optional: if it isn't there, only the animation plays).
// the 4 Get lines play in turn (1 → 2 → 3 → 4 → 1…), not at random, so every tick sounds different;
// "Hoàn thành tất cả" (the game's Claim All) and the last task use Complete_0N + Mission_Daycomplete_N, also in turn
let AYG=0,AYC=0;
const AY_GET=['Giỏi quá… Sensei giải quyết cả việc này rồi ạ?','Đã xong rồi sao…?! Giỏi, giỏi quá…!','Giỏi, Sensei giỏi thật đấy ạ. Việc này mà xử lý dễ dàng thế này…','K-khoan đã ạ?! Đơn giản vậy sao?! Giỏi, giỏi quá ạ.'];
const AY_DONE=['Hôm nay vậy là xong hết rồi ạ. Sensei vất vả rồi…!','Haa… các việc gấp đã tạm ổn rồi ạ. Vậy hẹn Sensei ngày mai…!'];
window.tkSay=(kind,x)=>{if(!AY||!AY.on())return;const m=tkGet(),left=taskList().filter(y=>y.now&&!y.lock&&!m[y.id]).length;
 let line=kind==='undo'?`Dạ, em đã ghi nhận việc bỏ tích "${x.t}" rồi ạ.`:'';
 if(kind!=='undo'){if(kind==='all'||!left){const n=AYC%2+1;AYC++;AY.act(`Complete_0${n}`);AY.audio(`NP0013_Mission_Daycomplete_${n}.ogg`);
   line=AY_DONE[n-1]+(left?` Còn ${left} việc nữa ạ.`:'');}
  else{const n=AYG%4+1;AYG++;AY.act(`Get_0${n}`);AY.audio(`NP0013_Mission_Get_${n}.ogg`);
   line=AY_GET[n-1]+(/^(bounty|comm)-/.test(x.id)?` Việc Momoka-chan giao xong rồi ạ… còn ${left} việc nữa ạ.`:` Còn ${left} việc nữa ạ.`);}}
 AY.say(line);};
// Banner: Sora at the Angel 24 counter, sells the next banner from the live schedule
stageTalk({sc:'.screen[data-cast="banner"]',cast:'banner',ch:'Sora',lookA:false,
 login:'H-hoan nghênh quý khách! …À, Sensei! Em là Sora, nhân viên Angel 24. Hôm nay em sẽ giới thiệu banner cho Sensei ạ.',
 status:()=>{const now=new Date(),out=[],cb=BAN[curBan(now)],live=!!cb&&cb.S<=now&&now<=cb.E;
  if(cb)out.push(live?`Banner đang tuyển dụng: ${cb.st.map(s=>s[0]).join(', ')}. Còn ${days(cb.E-now)} ngày để chiêu mộ các em ấy về Schale ạ.`:`Banner kế tiếp mở ngày ${dshort(cb.S)} ạ: ${cb.st.map(s=>s[0]).join(', ')}.`);
  const nb=BAN.flatMap(x=>x.E>=now?x.st.filter(s=>!(s[0] in OWN)&&s[7]==='go').map(s=>[s[0],x]):[])[0];
  out.push(nb?`Học sinh em khuyên Sensei chiêu mộ: ${nb[0]}, mở ngày ${dshort(nb[1].S)}. Sensei để dành Pyroxene từ giờ nhé ạ.`:'Hiện chưa có học sinh nào em khuyên chiêu mộ, Sensei cứ để dành Pyroxene ạ.');
  out.push('Mốc spark là 200 lượt, tức 24.000 Pyroxene, chắc chắn nhận học sinh đang tuyển dụng ạ.');
  return out;},
 tips:['Cửa hàng mở 24/7, nhưng banner thì có hạn đó Sensei ạ.','Học sinh Sensei đã có rồi thì em không khuyên chiêu mộ lại đâu ạ.',
  'Banner Global là dự đoán theo lịch JP, có thể bị gộp hoặc rút ngắn ạ.'],
 touch:['Ơ… Sensei cần mua gì ạ?','S-Sensei… em có làm sai gì không ạ?','Hôm nay Sensei muốn xem banner nào ạ?','…Em đang trực quầy mà Sensei.'],
 pat:['Á… S-Sensei… xin đừng xoa đầu em ạ…','Ư… S-Sensei, em… em chóng mặt quá ạ…','T-trán! Xin Sensei đừng đụng vào trán em ạ!'],
 poke:[['Á! Sensei?','surprised'],['Má em không có mã vạch đâu ạ…','annoyed'],['Đ-đừng chọc nữa ạ… em ngại lắm…','shy']],
 pinch:[['Ư… S-Sensei, em không phải bánh mochi trong tủ lạnh đâu…','shy'],['X-xin buông ra ạ… em còn phải trực quầy…','annoyed'],['Hu… má em dài ra mất…','shy']],
 // the wallpaper's own subtitles, in order of the Talk_0N animation (its playlist runs 7-2-3-4-1-5-6)
 vo:['Á! X-xin đừng chạm vào trán em ạ!','Nhiệm vụ thì… em nghĩ chuẩn bị thật kỹ vẫn hơn ạ!','Thế nên… mua nhiều mới hời đó ạ! Mua ở cửa hàng em là lời ngay!',
  'Ưm… Sensei cứ nhìn chằm chằm vậy thì em khó xử lắm…!','Thẻ người lớn… em xem thử được không ạ?','N-nhưng mà… giá ở cửa hàng em hợp lý lắm đó ạ.','24 giờ luôn ạ! Sensei ghé lúc nào cũng được, vì đây là cửa hàng tiện lợi mà!'],
 vd:[500,500,500,500,500,500,500],vm:['surprised','happy','happy','shy','happy','shy','happy'],
 in:['Chán quá… Ơ-ơ! Sensei tới từ lúc nào vậy ạ?','C-c-chào mừng quý khách! …Sensei!'],id:[500,1000],
 start:k=>`Start0${k+1}_Idle_01`,inFile:n=>`Sora_Shop_In_${[2,1][n-1]}.ogg`,talkFile:n=>`Sora_Shop_Talk_${n}.ogg`});
// PvP: Momoka (GSC, lazy, hands Sensei the daily Bounty / Commissions): nags about today's tickets from the to-do list
stageTalk({sc:'.screen[data-cast="pvp"]',cast:'pvp',ch:'Momoka',
 login:'Ồ, Sensei tới rồi à. Em là Yuraki Momoka, Trưởng phòng Giao thông Hội Học sinh Liên bang. Việc hằng ngày em giao sẵn rồi đó~',
 status:()=>{const m=tkGet(),d=vnDay(),L=[['pvp','5 vé Tactical Challenge'],['bounty','vé Truy nã tội phạm'],['comm','vé Ủy thác đặc biệt']].filter(([k])=>!m[k+'-'+d]);
  const h=+new Date().toLocaleString('en-US',{timeZone:'Asia/Ho_Chi_Minh',hour:'numeric',hour12:false});
  return L.length?[`Hôm nay Sensei còn: ${L.map(x=>x[1]).join(', ')}. Làm xong thì nhớ tích ở màn Nhiệm vụ nha.`,
   ...(!m['pvp-'+d]&&h<12?['Sắp phát thưởng hạng PvP lúc 12:00 rồi. Đánh lẹ đi Sensei, em còn đi ăn trưa~']:[])]
   :['Xong hết việc hôm nay rồi á? …Vậy em giao thêm việc nhé. Đùa thôi, em đi ăn snack đây~'];},
 tips:['Bảng meta bên cạnh là tổng kết mùa của JP. Global đang chạy đúng luật mùa đó đấy.','Đội phòng thủ cũng quan trọng nha. Đừng để người ta đánh lén lúc ngủ.',
  'Có ai thấy gói snack vị trứng cá minh thái của em không…?'],
 touch:['Hửm? Sensei cần gì à?','Đang giờ nghỉ của em mà Sensei~','Muốn xin snack thì quên đi nhé.','Sensei với Rin-senpai đúng là bận rộn ghê.'],
 pat:['Ê ê! Đừng đụng sừng em! Nhạy cảm lắm đó!','…Hừm, xoa nhẹ thôi. Đụng vào sừng là em giận đó.','Sensei tưởng em là con nít hả?'],
 poke:[['Ơ? Chọc má em làm gì?','surprised'],['…Sensei rảnh quá ha.','annoyed'],['Chọc nữa là em mách Rin-senpai đó.','annoyed']],
 pinch:[['Ư-ư! Buông ra, em đang nhai snack mà!','annoyed'],['Má em đâu phải bánh gạo…','annoyed'],['Được rồi được rồi, em giao việc tiếp đây… buông ra đi~','shy']],
 // the wallpaper's own subtitles for Talk_01..07, translated
 vo:['Hửm? Có chuyện gì vậy?','Sensei nhìn vậy cũng vô ích thôi. Snack trứng cá minh thái này em không cho đâu.','Đừng đụng sừng em! Nhạy cảm lắm đó!','Rin-senpai với Sensei trông bận rộn ghê.',
  'Gì? Vừa rồi Sensei nghĩ “đứa nhóc này” chứ gì?','Sensei hiểu nhanh nên đỡ cho em ghê. Nhiệm vụ lần này cũng nhờ Sensei nha.','Hahaha! Vì học sinh mà làm mọi thứ, Sensei cũng ngốc thật đó.'],
 vd:[500,500,500,500,500,500,500],vm:['surprised','annoyed','shy','calm','annoyed','happy','happy'],
 in:['Tới rồi à, Sensei.','Hì hì, em chờ Sensei đó nha.'],id:[5000,5800],
 start:k=>`Start0${k+1}_Idle_01`,inFile:n=>`Momoka_WeekDungeon_In_${n}.ogg`,talkFile:n=>`Momoka_WeekDungeon_Talk_${n}.ogg`});
// FRR: Plana (the mode's in-game guide) reads the current season from the FRR schedule. Same rig as the lobby night shift (NP0035_spr);
// uses the downloaded MultiFloorRaid_* voice lines with numbered facial expressions (02, 03, 09) via introSeq / seq.
stageTalk({sc:'#s-frr',cast:'frr',ch:'PlanaF',
 login:'Chào mừng Sensei đến Final Restriction Release. Plana sẽ hướng dẫn.',
 status:()=>{const now=new Date(),b=pick('FRR',now,FRR);if(!b)return ['Chưa có dữ liệu mùa Final Restriction Release. Plana sẽ cập nhật sau.'];
  const ar=AR[b.a],tip=ar?`Giáp ${ar[1].replace('Giáp ','')}, Sensei nên mang ${ar[3]}.`:'';
  return now<b.S?[`${b.n} sẽ mở sau ${days(b.S-now)} ngày, vào ngày ${dshort(b.S)}. ${tip}`,'Đây là lịch dự đoán theo JP. Ngày mở thật có thể lệch.']
   :[`${b.n} đang mở, còn ${days(b.E-now)} ngày. ${tip}`,'Đội có 10 người: 6 Striker và 4 Special. Xin Sensei kiểm tra đội hình.'];},
 tips:['Mỗi học sinh chỉ được vào một đội và một trận. Xin Sensei phân bổ cẩn thận.','Chế độ này không tốn AP. Sensei có thể đánh lại nhiều lần.',
  'Từ khu 3, boss đổi hệ tấn công. Xin Sensei đọc kỹ luật ở bảng bên cạnh.',
  'Sensei có thể mượn một học sinh từ bạn bè. Thông tin này đã được xác nhận.'],
 touch:['…Sensei. Plana đang làm việc.','Đã ghi nhận. Sensei có cần gì không?','Khó hiểu. Hành động này không có trong hướng dẫn.','…Plana vẫn ở đây, Sensei.'],
 pat:['…Đã xác nhận. Cảm giác này… không tệ.','Plana không hiểu lý do. Nhưng Sensei có thể tiếp tục.','…Nhiệt độ đầu tăng nhẹ. Không có vấn đề gì.'],
 poke:[['Hỗn loạn. Xin đừng chọc Plana.','annoyed'],['…? Phát hiện tác động từ Sensei.','surprised'],['Làm vậy Plana sẽ gặp trục trặc, Sensei.','annoyed']],
 pinch:[['S-Sensei… Plana yêu cầu dừng lại.','shy'],['…Má Plana không phải đối tượng thử nghiệm.','annoyed'],['Lỗi… Plana không xử lý được tình huống này.','shy']],
 introSeq:[['NP0035/NP0035_MultiFloorRaid_Enter_1_1.ogg.mp3','Xác thực hoàn tất.','02'],
  ['NP0035/NP0035_MultiFloorRaid_Enter_1_2.ogg.mp3','Chào mừng Sensei.','03']],
 seq:[['NP0035/NP0035_MultiFloorRaid_Idle_2.ogg.mp3','Đang chờ lệnh. Xin Sensei ra lệnh.','02'],
  ['NP0035/NP0035_MultiFloorRaid_Idle_3.ogg.mp3','Hiện tại Plana vô địch. Mạnh gấp đôi bình thường.','09'],
  ['NP0035/NP0035_MultiFloorRaid_Idle_4.ogg.mp3','Plana sẽ cùng Arona-senpai hỗ trợ Sensei.','03']],
 vo:[],vd:[],vm:[],in:[],id:[],start:()=>'',inFile:()=>'',talkFile:()=>''});
// "?" next to the screen title: short how-to for whichever screen is open (game: mechanic guide button)
(function(){const btn=document.getElementById('tbHelp'),pop=document.getElementById('hpop'),T=document.getElementById('hpopT'),B=document.getElementById('hpopB');if(!btn||!pop)return;
 const HELP={
  home:['Sảnh','Chạm học sinh trực ca: giữ ở đầu để xoa đầu, chạm má để chọc, giữ rồi kéo ở má để véo, kéo trên người để mắt nhìn theo, chạm người để nghe thoại.|Mặc định Theo giờ: 6:00–18:00 giao diện sáng, Arona trực; ngoài khung giao diện tối, Plana trực. Nút {thm} đổi nhanh sáng / tối; muốn chọn riêng giao diện và người trực thì vào Cài đặt → Thủ công.|Cụm góc trái trên: Góp ý, MomoCall, Changelog và Người mới. Bấm một ô để vào màn đó; nút › ở cạnh phải ẩn toàn bộ ô để ngắm học sinh.|Thanh trên cùng: 💠 Eligma và ⚔️ TA bấm vào là nhảy tới đúng mục. 🏠 luôn đưa bạn về sảnh.'],
  's-raid':['Total Assault · Grand Assault','Mỗi thẻ là boss đang mở hoặc sắp mở, giờ đã đổi sang giờ Việt Nam.|Nút Xem cơ chế đưa bạn tới trang cơ chế và đội hình của boss đó.|Bấm khung hội thoại để Rin báo lịch; chạm Rin như ở sảnh.'],
  's-banner':['Banner Global','Chọn tuần ở hàng nút trên cùng; tuần đã qua mờ đi.|Mỗi học sinh ghi đạn, giáp, tier và đánh giá có nên quay theo roster của bạn.|Bấm viên Pyroxene ở góc khung để xem dự báo: nhập số Pyroxene đang có, mỗi banner cộng dồn thêm nếu không tiêu.|Lịch Global là dự đoán theo JP, có thể bị gộp hoặc rút ngắn.'],
  's-pvp':['Tactical Challenge · PvP','Đồng hồ mùa tính theo giờ Việt Nam và tự cập nhật khi trang đang mở.|Meta và đội gợi ý lấy từ tổng kết mùa của người chơi JP, vì Global đang chạy đúng luật mùa JP đã chơi xong.|Bấm khung hội thoại để Momoka nhắc vé PvP, Truy nã và Ủy thác hôm nay còn chưa đánh.'],
  's-frr':['Final Restriction Release','Ba thẻ mùa: mùa đang mở hoặc sắp mở, mùa kế tiếp đã biết tên và thẻ Coming soon; điện thoại xếp dọc. Bấm icon giáp để xem nên mang đạn gì. Mùa đang mở là chính thức, mùa sau ghi Dự đoán/Ngày suy ngay trên thẻ.|Khung đội gợi ý 6 Striker + 4 Special lọc từ roster của bạn nằm cạnh thẻ mùa trên máy tính, xếp dưới trên điện thoại.|Icon i cạnh tiêu đề: luật riêng của FRR (đội 10 người, mỗi học sinh chỉ dùng một lần…).|Nút Xem cơ chế đưa bạn tới trang cơ chế của boss, nếu đã có.|Bấm khung hội thoại để Plana báo mùa hiện tại; chạm Plana như ở sảnh.'],
  's-ue':['Kế hoạch Đầu tư','Nhập Eligma đang có vào máy tính: kế hoạch tự xếp lại và ghi khoản nào đủ, khoản nào thiếu.|Bấm thẻ học sinh ở màn Học sinh để cập nhật mốc UE vừa nâng; trang tự lưu trên trình duyệt.|Bấm khung hội thoại để Aoi quyết toán số dư; chạm Aoi như ở sảnh.'],
  's-task':['Nhiệm vụ','Danh sách tự lập từ lịch TA/GA, Joint Firing Drill, banner và Kế hoạch Đầu tư; tab trên cùng lọc theo loại.|Bấm ô tích để đánh dấu xong, bấm lại để bỏ. Việc hằng ngày tự làm mới lúc 0:00 giờ Việt Nam.|Tích một bước UE là ghi luôn mốc UE mới vào roster, rồi cả report tính lại.|Nút Hoàn thành tất cả chỉ hoàn thành việc đang cần làm trong tab đang xem (hằng ngày, hằng tuần và mùa/banner đang mở), không tích việc chuẩn bị tương lai hay bước UE. Số trên thanh trên cùng, ô Nhiệm vụ ở sảnh và badge chỉ đếm việc đang cần làm; bước UE và việc chuẩn bị đếm riêng trên tab của chúng.'],
  's-stu':['Học sinh','Hai chế độ: Sức mạnh (tier) và Mức sử dụng raid. Nút Tất cả / Roster chọn xem mọi học sinh hay chỉ roster của bạn, mặc định là Roster.|Tab SS+ · SS · S · A · B–C lọc theo tier; ô tìm kiếm lọc theo tên, gõ không cần dấu ngoặc (Hina Dress cũng ra Hina (Dress)).|Nút Lọc mở bộ lọc vai trò, hệ đạn, giáp, loại và vị trí; lọc đang bật hiện thành chip dưới ô tìm.|Góc thẻ là icon hệ đạn, ★ là số mốc UE.|Bấm vào tên hoặc ảnh của bất kỳ học sinh nào trong report để mở popup; thẻ có 🛠 có thêm thứ tự nâng skill và trang bị.|Nguồn và ghi công đầy đủ của cả report nằm trong Cài đặt → Bản quyền & nguồn.'],
  's-roster':['Roster của tôi','Mỗi hàng một học sinh: dấu "Có", số sao, mốc UE, level và 4 kỹ năng (EX · Normal · Passive · Sub). Hàng đã sửa có vạch màu bên trái.|Bấm Lưu để cả report tính lại theo roster mới; rời trang khi chưa lưu thì trình duyệt hỏi lại.|Khách thì roster chỉ nằm trên trình duyệt này; đăng nhập Discord trong Cài đặt → Tài khoản để đồng bộ roster giữa các thiết bị. Xuất file để giữ bản sao hoặc mang sang máy khác, rồi Nhập file ở đó.|"Có hết" / "Bỏ hết" đánh dấu mọi học sinh đang hiện theo ô tìm và bộ lọc.|Bắt đầu lại xoá roster và mốc UE đã lưu trên máy này, rồi hỏi lại: đăng nhập Discord hay vào với tư cách khách.'],
  's-boss':['Cơ chế boss · Đội hình','Bảng khắc hệ dùng hai chiều: hàng đạn của DPS khi bạn đánh, hàng đạn của boss khi boss đánh bạn.|Tab Tất cả / TA · GA / FRR lọc theo loại boss; chọn boss ở dải icon, hoặc bấm nút ‹ › và phím mũi tên để qua boss khác. Giáp của mùa đang mở ghi ngay trên trang boss.|Đỏ = Bắt buộc, cam = Cẩn thận, xanh = Mẹo. Chip viền nét đứt là học sinh cần mượn.'],
  's-new':['Người mới bắt đầu từ đâu','Chọn giai đoạn đúng với tài khoản của bạn: mới bắt đầu, đã có đội cơ bản, hay đang đánh raid.|Mỗi bước dẫn tới đúng mục cần xem. Tích ô bên phải khi đã làm xong, trang nhớ giúp bạn.|Tích đủ cả ba giai đoạn thì icon Người mới ở góc sảnh tự ẩn đi.'],
  's-jfd':['Joint Firing Drill','Ba thẻ: đợt đang mở hoặc sắp mở (bấm Vào để xem luật, meta và đội mẫu), thẻ Coming soon ở giữa và đợt tiếp theo đã biết tên (bấm Thông tin xem lịch, địa hình, giáp, đạn nên mang); điện thoại xếp dọc.|Giữa hai mùa có thể thấy hai thẻ Coming soon, đúng trạng thái trong game.|Giờ trên trang đã đổi sang giờ Việt Nam; mùa tới là dự đoán theo JP.']};
 const cur=()=>{const s=document.querySelector('.screen.on');return s?s.id:'home';};
 // {thm} = the theme button's own moon / sun drawings (an emoji 🌙 / ☀ would be turned into the JFD terrain icons by icons.js)
 const IC='<svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.1em;height:1.1em;vertical-align:-.2em;fill:currentColor">',
  THM=`${IC}<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg> / ${IC}<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.55 1.55M17.15 17.15l1.55 1.55M5.3 18.7l1.55-1.55M17.15 6.85l1.55-1.55" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
 const close=()=>{pop.classList.remove('on');btn.setAttribute('aria-expanded','false');};
 btn.addEventListener('click',e=>{e.stopPropagation();if(pop.classList.contains('on'))return close();
  const h=HELP[cur()]||HELP.home;T.textContent='❔ '+h[0];B.innerHTML=h[1].split('|').map(x=>`<li>${x.replace('{thm}',THM)}</li>`).join('');
  pop.classList.add('on');btn.setAttribute('aria-expanded','true');});
 document.addEventListener('click',e=>{if(!pop.contains(e.target))close();});
 addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 addEventListener('hashchange',close);
})();
// lobby HUD hide: collapse the tiles to look at the Live2D student full width; any other screen brings the HUD back
// (Học sinh tile live line: roster size + how many SS+/SS still have no UE, from the same data as the tier list)
(function(){const t=document.getElementById('tStu');if(!t)return;const n=[SSP,SS,S,A,BC].reduce((a,g)=>a+g.length,0),no=[...SSP,...SS].filter(x=>!x[1]).length;
 t.querySelector('small').textContent=`${n} em · ${no} SS+/SS chưa mở UE`;})();
(function(){const b=document.getElementById('hudTg');if(!b)return;
 const set=off=>{document.body.classList.toggle('hud-off',off);b.textContent=off?'‹':'›';
  b.setAttribute('aria-label',off?'Hiện lại các ô chức năng':'Ẩn các ô chức năng để ngắm học sinh');dispatchEvent(new Event('resize'));};
 b.addEventListener('click',()=>set(!document.body.classList.contains('hud-off')));
 addEventListener('hashchange',()=>{if(document.body.classList.contains('hud-off'))set(false);});
})();
// lobby cards (desktop): every card leans around its own middle, so a tall card and a short one would leave a staircase between
// rows. Shift each card sideways by tan(lean) × (grid middle − card middle): all slanted edges then fall on one straight line.
// One ResizeObserver on the grid (fires on resize, on opening the lobby, on the 900px switch); phones keep --dx = 0.
(function(){const g=document.querySelector('#home .tiles');if(!g||!window.ResizeObserver)return;const mq=matchMedia('(min-width:901px)');let q=0;
 const lay=()=>{q=0;const on=mq.matches&&g.offsetHeight>0,gy=g.offsetHeight/2,
   k=Math.tan(-(parseFloat(getComputedStyle(g).getPropertyValue('--sk'))||0)*Math.PI/180);
  g.querySelectorAll('.tile').forEach(t=>t.style.setProperty('--dx',on?(k*(gy-t.offsetTop-t.offsetHeight/2)).toFixed(1)+'px':'0px'));};
 new ResizeObserver(()=>{if(!q)q=requestAnimationFrame(lay);}).observe(g);})();
// ===== swipe back from the left or right edge (touch): the open screen follows the finger and the screen before it shows
// underneath; let go past a third of the width (or flick) and it slides away = back, otherwise it springs back into place
(function(){
 const HS=[location.hash||'#home'];
 addEventListener('hashchange',()=>{const h=location.hash||'#home',i=HS.lastIndexOf(h);if(i>=0)HS.length=i+1;else HS.push(h);});
 const scrOfH=h=>{const t=document.getElementById(decHash((h||'#home').slice(1)));return (t&&t.closest('.screen'))||document.getElementById('home');};
 // where "back" goes: the last earlier entry that is on another screen (else the lobby)
 const backTo=()=>{const cur=curScr;for(let i=HS.length-2;i>=0;i--){const s=scrOfH(HS[i]);if(s!==cur)return {h:HS[i],s,n:HS.length-1-i};}
  return {h:'#home',s:document.getElementById('home'),n:0};};
 const goBack=b=>{if(b.n>0&&history.length>1)history.go(-b.n);else location.hash=b.h;};
 const EDGE=28,popOpen=()=>!!document.querySelector('.gm.on');let g=null;
 const begin=()=>{const cur=curScr,b=backTo(),tgt=b.s;if(!cur||cur===tgt)return false;zClean();
  const tb=Math.max(0,document.getElementById('topbar').getBoundingClientRect().bottom),Hv=innerHeight-tb,top=cur.getBoundingClientRect().top;
  g.y=scrollY;g.cur=cur;g.tgt=tgt;g.b=b;g.W=innerWidth;
  cur.classList.add('zfix','swp');cur.style.top=tb+'px';cur.style.height=Hv+'px';cur.scrollTop=Math.max(0,tb-top);
  tgt.classList.add('on','zleave');tgt.style.top=tb+'px';tgt.style.height=Hv+'px';tgt.scrollTop=tgt.id==='home'?ZM.homeY:0;
  tgt.style.transformOrigin=`50% ${Hv/2}px`;ZD.classList.add('z');return true;};
 const paint=d=>{const p=Math.min(1,Math.max(0,d/g.W));g.cur.style.transform=`translateX(${(g.side*d).toFixed(1)}px)`;
  ZD.style.opacity=(1-p).toFixed(3);g.tgt.style.transform=`translateX(${(-g.side*(1-p)*g.W*.25).toFixed(1)}px) scale(${(.95+.05*p).toFixed(4)})`;};
 const tidy=s=>{[s.cur,s.tgt].forEach(x=>{x.style.transform=x.style.transformOrigin='';});s.cur.classList.remove('swp');ZD.style.opacity='';};
 // flick speed over the last 100ms of samples (p), not the last two events: a small wobble as the finger lifts no longer decides it
 const speed=s=>{const a=s.p[0],b=s.p[s.p.length-1];return b[0]-a[0]>8?(b[1]-a[1])*s.side/(b[0]-a[0]):0;};
 addEventListener('touchstart',e=>{g=null;if(e.touches.length!==1||!curScr||curScr.id==='home'||popOpen())return;const t=e.touches[0];
  const side=t.clientX<EDGE?1:t.clientX>innerWidth-EDGE?-1:0;if(!side)return;g={x0:t.clientX,y0:t.clientY,side,on:false,lx:t.clientX,p:[[performance.now(),t.clientX]]};},{passive:true});
 addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=(t.clientX-g.x0)*g.side,dy=t.clientY-g.y0;
  if(!g.on){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){g=null;return;}if(dx<10)return;if(!begin()){g=null;return;}g.on=true;}
  e.preventDefault();const now=performance.now();g.lx=t.clientX;g.p.push([now,g.lx]);while(g.p.length>2&&now-g.p[0][0]>100)g.p.shift();paint(Math.max(0,dx-10));},{passive:false});
 const end=e=>{if(!g)return;const s=g;g=null;if(!s.on)return;g=s;
  const d=Math.max(0,(s.lx-s.x0)*s.side-10),v=speed(s),go=e.type!=='touchcancel'&&(d>s.W*.33||(v>.45&&d>30)),o={duration:go?230:260,easing:'cubic-bezier(.32,.72,0,1)',fill:'forwards'};
  const from=s.cur.style.transform,toX=go?s.side*s.W:0;
  const a=s.cur.animate([{transform:from},{transform:`translateX(${toX}px)`}],o);
  s.tgt.animate([{transform:s.tgt.style.transform},{transform:go?'translateX(0px) scale(1)':`translateX(${-s.side*s.W*.25}px) scale(.95)`}],o);
  ZD.animate([{opacity:ZD.style.opacity||1},{opacity:go?0:1}],o);
  a.onfinish=()=>{const q=s;g=null;q.cur.getAnimations().concat(q.tgt.getAnimations(),ZD.getAnimations()).forEach(x=>x.cancel());
   if(go){q.cur.style.visibility='hidden';tidy(q);ZM.skip=1;goBack(q.b);
    // the swiped screen stays hidden until the route has switched away from it
    const un=()=>{q.cur.style.visibility='';removeEventListener('hashchange',un);};addEventListener('hashchange',un);setTimeout(un,800);}
   else{tidy(q);q.cur.classList.remove('zfix');q.cur.style.top=q.cur.style.height='';
    q.tgt.classList.remove('on','zleave');q.tgt.style.top=q.tgt.style.height='';ZD.classList.remove('z');zJump(q.y);}};};
 addEventListener('touchend',end);addEventListener('touchcancel',end);
})();
// ===== student profile = iOS-style BOTTOM SHEET (every window size): it rises from the bottom edge, always at full height
// (one stop: the old "half" stop was dropped 03/12, the user's call, it felt laggy on phones). Drag the grab bar, the portrait
// or the text (while it is at its top) DOWN to close; a small drag springs back. Moves are transform only (no relayout) and the
// backdrop dims with the sheet.
(function(){
 const EASE='cubic-bezier(.32,.72,0,1)';
 document.querySelectorAll('.gm .gbox').forEach(box=>{const gm=box.closest('.gm');if(box.classList.contains('sheet'))return;
  box.classList.add('sheet');gm.classList.add('sheetwrap');
  if(!gm.querySelector('.gmscrim'))gm.insertAdjacentHTML('afterbegin','<i class="gmscrim" aria-hidden="true"></i>');
  const scrim=gm.querySelector('.gmscrim');
  if(!box.querySelector('.grab'))box.insertAdjacentHTML('afterbegin','<div class="grab" role="button" tabindex="0" aria-label="Kéo xuống để đóng" title="Kéo xuống: đóng"><i></i></div>');
  const closeBtn=()=>gm.querySelector('#gmx')||gm.querySelector('.gtop button');
  const dim=k=>{scrim.style.opacity=Math.max(0,Math.min(1,k)).toFixed(3);};
  // where the sheet is drawn right now (inline drag or a running animation)
  const at=()=>{try{return new DOMMatrixReadOnly(getComputedStyle(box).transform).m42||0;}catch(_){return 0;}};
  // spring back to the open spot
  const back=()=>{cancelAnimationFrame(raf);raf=0;box.style.transition='';void box.offsetHeight;box.style.transform='';scrim.style.opacity='';};
  // DISMISS animation, shared by every way of closing (drag down, ✕, tap on the backdrop, Esc): the sheet slides down off the
  // screen from wherever it is while the backdrop (#gm scrim) fades to clear, then the page's own close handler runs (via the ✕ button,
  // flagged __pass so it isn't intercepted again)
  const close=()=>{if(gm.__anim)return;gm.__anim=1;
   // Esc in the middle of a drag: end the drag and slide on from where the finger left the sheet
   if(d){try{d.el.releasePointerCapture(d.id);}catch(_){}d=null;}
   const from=at(),ms=matchMedia('(prefers-reduced-motion: reduce)').matches?1:from>40?240:300,o={duration:ms,easing:EASE,fill:'forwards'};
   const a=box.animate([{transform:`translateY(${from}px)`},{transform:`translateY(${innerHeight}px)`}],o);
   scrim.animate([{opacity:scrim.style.opacity||1},{opacity:0}],o);
   a.onfinish=()=>{const b=closeBtn();gm.__pass=1;try{b?b.click():gm.classList.remove('on');}finally{gm.__pass=0;gm.__anim=0;}
    box.getAnimations().concat(scrim.getAnimations()).forEach(x=>x.cancel());box.style.cssText='';scrim.style.opacity='';};};
  // the same animated close for code outside this block (the page's own Esc handler uses it)
  gm._animClose=()=>close();
  // ✕ and a tap on the backdrop itself: play the dismiss first (capture phase, so the instant close doesn't run yet)
  gm.addEventListener('click',e=>{if(gm.__pass||!gm.classList.contains('on'))return;
   if(e.target===gm||e.target.closest('#gmx')){e.preventDefault();e.stopImmediatePropagation();close();}},true);
  // Esc while the sheet is open
  document.addEventListener('keydown',e=>{if(e.key!=='Escape'||gm.__pass||!gm.classList.contains('on'))return;
   if(!document.getElementById('apop').hidden)return; /* pkgA2: #apop sits above the sheet, Esc closes it first */
   e.preventDefault();e.stopImmediatePropagation();close();},true);
  let d=null,raf=0,pendY=0;
  // drag state; p = recent [time, y] samples: the release speed is measured over the last 100ms, not the last two events
  // (iOS often reports a 1-2px upward nudge as the finger lifts, which read as a flick back up). The open animation is
  // finished first so a drag never fights it.
  const drag=(y,id,el,moved)=>{box.getAnimations().forEach(a=>{try{a.finish();}catch(_){}});return {y0:y,y,p:[[performance.now(),y]],id,el,moved};};
  const speed=s=>{const a=s.p[0],b=s.p[s.p.length-1];return b[0]-a[0]>8?(b[1]-a[1])/(b[0]-a[0]):0;};   // px/ms, + = down
  const down=e=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(e.target.closest('button:not(.grab),a,input'))return;
   d=drag(e.clientY,e.pointerId,e.currentTarget,false);
   try{d.el.setPointerCapture(e.pointerId);}catch(_){}};
  const move=e=>{if(!d||e.pointerId!==d.id)return;const dy=e.clientY-d.y0;if(Math.abs(dy)>4)d.moved=true;if(!d.moved)return;
   const now=performance.now();d.y=e.clientY;d.p.push([now,d.y]);while(d.p.length>2&&now-d.p[0][0]>100)d.p.shift();
   // perf2: coalesce drag paint into one rAF; transform + scrim opacity only.
   // the sheet follows the finger down; upward it only gives a little (rubber band)
   pendY=dy<0?dy*.2:dy;
   if(!raf)raf=requestAnimationFrame(()=>{raf=0;box.style.transition='none';
    box.style.transform=`translateY(${pendY.toFixed(1)}px)`;dim(1-Math.max(0,pendY)/innerHeight);});};
  const up=e=>{if(!d||e.pointerId!==d.id)return;const s=d;d=null;cancelAnimationFrame(raf);raf=0;if(!s.moved)return;
   if(e.type==='pointercancel')return back();
   const dy=s.y-s.y0,v=speed(s);
   // a real swipe down closes (60px, or a quick flick); anything smaller springs back
   if(dy>60||(v>.5&&dy>12))return close();
   back();};
  [box.querySelector('.grab'),box.querySelector('.gl')].filter(Boolean).forEach(h=>{h.addEventListener('pointerdown',down);
   h.addEventListener('pointermove',move);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);});
  // keyboard: Enter / Space on the grab bar closes, like the ✕
  box.querySelector('.grab').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();close();}});
  // pulling the text DOWN while it is already at its top drags the sheet itself (and closes it), like iOS. Touch events, because
  // the browser owns vertical panning on the text and would cancel pointer events; same move / up as the bar.
  const gp=box.querySelector('.gpane');
  if(gp){let t=null;
   gp.addEventListener('touchstart',e=>{t=e.touches.length===1&&gp.scrollTop<=0?{y:e.touches[0].clientY,on:false}:null;},{passive:true});
   gp.addEventListener('touchmove',e=>{if(!t)return;const y=e.touches[0].clientY;
    if(!t.on){const dy=y-t.y;if(Math.abs(dy)<6)return;if(dy<0){t=null;return;}   // moved up first = normal text scroll
     t.on=true;d=drag(y,'tp',gp,true);}
    e.preventDefault();move({clientY:y,pointerId:'tp'});},{passive:false});
   const end=e=>{if(t&&t.on)up({type:e.type==='touchcancel'?'pointercancel':'pointerup',pointerId:'tp'});t=null;};
   gp.addEventListener('touchend',end);gp.addEventListener('touchcancel',end);}
  // opt6: no scroll-driven header shrink (it relaid out the sheet every frame on iOS); just clear drag state on open
  if(gp){new MutationObserver(()=>{if(gm.classList.contains('on')){gm.__anim=0;box.style.transform='';scrim.style.opacity='';}})
    .observe(gm,{attributes:true,attributeFilter:['class']});}});
})();

// ===== phone room backdrop (#roomBg, ≤900px): the open screen's room picture (its own CSS background, read back here) is copied
// onto ONE layer at the top of the page (css/ui.css PHONE LAYOUT: not fixed, since iOS 26 clips fixed layers above its toolbar),
// one device-screen tall in pixels, its lower part fading out (CSS mask) as you scroll down. Re-read on screen change and on theme
// change (day / night pictures).
(function(){const bg=document.createElement('div');bg.id='roomBg';bg.setAttribute('aria-hidden','true');document.body.prepend(bg);
 let w0=0,h0=0;
 // touch device: pixel height = the tallest the page can get (device screen, or the window if larger); only a width change
 // (rotation) re-reads it, so the address bar sliding in / out (height-only resize) never touches it.
 // Mouse device (a desktop window dragged narrow): the window's own height, re-read on every resize. The screen's long side
 // (e.g. 2560px on a monitor) blew the lobby room up and pushed the student's face under the dialogue box (03/12)
 const touch=matchMedia('(hover:none) and (pointer:coarse)').matches;
 const size=()=>{if(!touch){if(innerHeight===h0)return;h0=innerHeight;document.documentElement.style.setProperty('--rbh',h0+'px');return;}
  if(innerWidth===w0)return;w0=innerWidth;const tall=innerWidth<innerHeight?Math.max(screen.width,screen.height):Math.min(screen.width,screen.height);
  document.documentElement.style.setProperty('--rbh',Math.max(tall,innerHeight)+'px');};
 const set=()=>{const sc=document.querySelector('.screen.on'),img=sc&&sc.id!=='home'?getComputedStyle(sc).backgroundImage:'none';
  if(bg.dataset.i!==img){bg.dataset.i=img;bg.style.backgroundImage=img;}};
 addEventListener('resize',size);size();
 addEventListener('hashchange',()=>requestAnimationFrame(set));
 new MutationObserver(set).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 matchMedia('(max-width:900px)').addEventListener('change',set);set();})();
// ===== preload every screen's room picture (sp42d): opening a screen the first time showed the plain navy fill (#1e2b3e)
// until its big PNG / JPG came in. Once the page has loaded and the browser is idle (perf1, so the lobby goes first), each picture the screens' CSS
// names for the current theme is fetched and decoded one by one in the background; a theme change fetches the other set.
(function(){const done=new Set(),keep=[];let busy=false;
 const urls=()=>[...document.querySelectorAll('.screen')].flatMap(s=>[...getComputedStyle(s).backgroundImage.matchAll(/url\("?([^")]+)"?\)/g)].map(m=>m[1]))
  .filter(u=>!u.startsWith('data:')&&!done.has(u));
 const run=()=>{if(busy)return;const q=[...new Set(urls())];if(!q.length)return;busy=true;
  const next=()=>{const u=q.shift();if(!u){busy=false;return;}done.add(u);const im=new Image();keep.push(im);im.src=u;
   (im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(next);};next();};
 // perf1: idle time only, so the room pictures never compete with the lobby Spine textures / BGM on first entry
 const idle=fn=>{const c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;
  window.requestIdleCallback?requestIdleCallback(fn,{timeout:10000}):setTimeout(fn,6000);};
 const go=()=>idle(run);
 if(document.readyState==='complete')go();else addEventListener('load',go,{once:true});
 new MutationObserver(()=>idle(run)).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});})();
// ===== CHANGELOG (v1.0, 05/12): speaker button in the lobby corner (#lobbyCast) + popup #clog (index.html, css "CHANGELOG").
// CLOG = newest first. The speaker wobbles until the newest version has been read (popup closed once; localStorage ba_clog).
// Open: the box grows out of the speaker (0.5s), the splash holds ~1s, then shrinks into the header. Close: back into the speaker.
(function(){const CLOG=[{v:'2.0',d:'01/01/2027',t:'Schale Report 2.0',l:[
 'Mới: <b>đăng nhập Discord để đồng bộ Roster của tôi</b> giữa các máy. Trang chỉ xin quyền nhận diện tài khoản Discord, không xin email; roster trên máy và bản đã đồng bộ lệch nhau thì trang hỏi Sensei chọn bản nào giữ lại, không tự ghi đè. Không đăng nhập vẫn dùng bình thường như trước, xuất / nhập file roster vẫn còn nguyên.',
 'Đợt rà soát toàn trang cuối năm đã xong: <b>20 mục, 252 lỗi</b> (17 nặng, 109 trung bình, 126 nhẹ) được sửa theo 11 gói A–K. Nội dung viết cứng cho một roster mẫu nay đọc theo roster của chính Sensei, lịch dự đoán gắn nhãn rõ là dự đoán, và các chỗ từng mất dữ liệu hoặc lỗi im lặng nay báo rõ để Sensei xử lý.',
 'Mục <b>Học sinh</b>: đủ <b>285/285 em</b> có phần “Vì sao mạnh” viết rõ bộ kỹ năng, đất dụng kèm mức sử dụng raid, vì sao nên đầu tư và mốc UE nên dừng; nhãn trang bị của cả 285 em (855 ô) hiện đúng tên món thay cho Ô1 / Ô2 / Ô3.',
 'Mục <b>Cơ Chế Boss</b>: đủ <b>18/18 boss</b> có bảng chỉ số theo độ khó, đội gợi ý và thẻ mở đầu; hướng dẫn Chokmah viết lại thành 6 thẻ, sửa thời gian trận và luật đạn theo tầng. Ảnh minh họa cơ chế vẫn đang bổ sung dần, thẻ nào chưa có ảnh sẽ ghi rõ “Chưa có ảnh minh họa cơ chế”.',
 'Mục <b>Banner Global</b> và <b>TA / GA</b>: thẻ boss và thẻ lịch hiện thông tin ngay trên ảnh, tên boss đọc trọn, đếm ngược nằm một hàng; trên điện thoại hai mục này cuộn trang như cũ cho dễ đọc, máy tính giữ khung một màn hình. Bảng Điểm dừng ở Kế hoạch Đầu tư nay tự xếp theo mốc UE của từng em, khớp 31/31 em.',
 'Giao diện đồng bộ theo kiểu game: nút và bộ lọc nghiêng vỏ, chữ đứng thẳng; thẻ bỏ viền khung, phân tầng bằng bóng đổ; nút bấm màu trơn xanh / vàng / đỏ. Bản 2.0 này cũng kéo vùng bấm trên điện thoại của Banner, Học sinh, PvP, Nhiệm vụ, Kế hoạch Đầu tư và nút đội boss về chuẩn dễ chạm 44px.',
 'Cảm ơn Sensei đã dùng, góp ý và ủng hộ Schale Report suốt thời gian qua. Web vẫn đồng hành cùng AI và vẫn rất cần người kiểm duyệt nội dung Raid / Cơ Chế Boss — Sensei nào rành raid, muốn rà soát chung thì nhắn mình nhé.']},
 {v:'1.8',d:'28/12/2026',t:'Schale Report 1.8',l:[
 'Mới: <b>MomoCall — nghe thoại học sinh kèm phụ đề tiếng Việt</b>. Đã có 21 em với 105 cuộc gọi và 1.047 đoạn thoại dịch đầy đủ; mỗi ngày lúc 02:00 giờ Việt Nam sẽ mở khóa thêm một em mới để Sensei nghe dần. Khi đang nghe thoại, voice của người trực sảnh tự tắt để hai giọng không chồng lên nhau.',
 'Mục <b>Học sinh</b> có thêm nút <b>Tất cả / Roster</b> ngay cạnh nút Lọc: chuyển sang Tất cả để xem cả những em Sensei chưa sở hữu, các em này có dấu \"Chưa có\" cho dễ nhận biết. Trang mặc định mở ở Roster và nhớ lựa chọn của Sensei cho lần sau; xem popup của em chưa có chỉ để tham khảo, không tự thêm em vào roster.',
 '<b>Lịch raid rõ hơn</b>: Final Restriction Release nay hiện mùa hiện tại cùng 2 mùa sắp tới, còn lịch Total Assault / Grand Assault hiện 4 mùa gần nhất. Cả hai lịch đều hiện đủ trên máy tính, tablet và điện thoại, không còn mục nào bị ẩn sau vuốt ngang.',
 'Mục <b>Banner Global</b> đã có đánh giá <b>Ikumi</b> (Cân nhắc) và <b>Mami</b> (Bỏ qua), danh sách học sinh lên 285 em. Mỗi đợt banner nay tối đa hai tag cạnh ngày giờ cho gọn, phần ghi chú dài chuyển vào icon thông tin bấm để xem. Thuật ngữ trong đánh giá rê chuột hoặc chạm vào là có tooltip giải thích, và khung tròn che chữ khi rê chuột lên thuật ngữ đã được bỏ.',
 'Mục <b>Cơ Chế Boss</b>: popup \"Đạn nào khắc giáp nào\" trên máy tính rộng hơn với lưới 6 cột, hết cảnh thẻ bị tràn ra ngoài khung. Nhãn học sinh đổi thành <b>Học sinh quan trọng</b> và <b>Học sinh quan trọng khác</b> cho rõ nghĩa, nút Diễn biến trận nằm gọn trong khung, đội gợi ý trên máy tính xếp một hàng ngay ngắn.',
 '<b>Giao diện dễ dùng hơn</b>: Kế hoạch Đầu tư được phân tầng lại theo hướng phẳng, ít khung lồng khung nên dễ đọc hơn; toàn trang đã rà soát vùng bấm trên điện thoại đạt chuẩn dễ chạm; véo má và xoa đầu người trực ở sảnh cũng chuẩn vị trí hơn theo từng nhân vật.',
 'Cảm ơn Sensei đã dùng, góp ý và ủng hộ Schale Report suốt thời gian qua. Web vẫn đồng hành cùng AI và vẫn rất cần người kiểm duyệt nội dung Raid / Cơ Chế Boss — Sensei nào rành raid, muốn rà soát chung thì nhắn mình nhé.']},
 {v:'1.7',d:'23/12/2026',t:'Schale Report 1.7',l:[
 'Mới: <b>tab Kỹ năng trong popup học sinh</b>. Popup nay có 4 tab: Cơ bản → Kỹ năng → Nâng cấp → Meta &amp; Raid. Tab Kỹ năng ghi đầy đủ cho người mới đọc hiểu: EX, Basic, Passive, Sub, đòn thường, kỹ năng đổi dạng và vật triệu hồi — mỗi kỹ năng ghi rõ tốn bao nhiêu cost, đánh vào ai, hệ số bao nhiêu, kéo dài bao lâu, bao lâu lặp lại, phạm vi, số hit và cộng dồn; kéo thanh cấp là số tự đổi theo từng cấp. Toàn bộ 1.539 mô tả kỹ năng đã dịch tiếng Việt, kèm icon kỹ năng thật. Tab Nâng cấp gọn lại đúng việc của nó: cấp nên nâng, thứ tự ưu tiên, trang bị và UE.',
 '<b>Popup học sinh làm lại phần đầu và mượt hơn hẳn</b>: chân dung học sinh neo bên phải, thông tin xếp bên trái, chip đạn/giáp hiện theo màu (đỏ/vàng/xanh/tím) dễ nhận biết; mở popup và vuốt xuống đóng không còn lag như trước, giao diện sáng trên điện thoại cũng hết cảnh nền trắng khó nhìn.',
 'Mới: <b>Joint Firing Drill — Bắn súng mùa 16</b> (ngoài trời, giáp xanh/đạn xanh, tới 01:59 ngày 29/12/2026 giờ Việt Nam): giải thích cơ chế từng giai đoạn, cách xử lý Box Cat ở giai đoạn 4, kèm 3 đội mẫu không trùng học sinh và phần Học sinh cốt lõi ghi rõ mỗi vị trí là lựa chọn thay thế cùng vai trò — em nào Sensei chưa có trong roster sẽ hiện xám. Mục Cơ Chế Boss có thêm <b>hướng dẫn Drumbarka</b> đầy đủ chỉ số hai phase, thẻ cơ chế và đội hình theo độ khó; lịch dự đoán Total Assault Drumbarka 12–19/01/2027 và Grand Assault Geburah 26/01–02/02/2027 đã ghi trên trang (dự đoán theo lịch Nhật, chưa phải thông báo chính thức).',
 '<b>Giao diện đồng bộ lại theo kiểu game</b>: các thanh tab nay có hai đầu thẳng bo góc, vách ngăn giữa nghiêng đều; trên điện thoại mọi mục hiện hết trong màn hình, không còn phải vuốt ngang mới thấy phần còn lại; tab Nhiệm vụ bỏ chấm đỏ, chỉ giữ số đếm việc còn lại. Bộ lọc học sinh đổi thành panel riêng dễ bấm, Cài đặt có thanh mục lục bên trái với Bản quyền &amp; nguồn ở cuối, toàn trang đổi sang font Nunito Sans dễ đọc hơn, và đạn/giáp hiển thị theo màu thống nhất khắp trang.',
 '<b>Mượt hơn trên điện thoại</b>: sảnh tự giảm tốc độ khung hình trên máy yếu để đỡ lag và đỡ nóng, rời sảnh hoặc ẩn tab thì nhân vật dừng hẳn không chạy nền; một loạt lỗi hiển thị nhỏ theo góp ý của Sensei cũng đã sửa.',
 '<b>Dữ liệu rà soát một lượt</b>: banner tự chọn trong thử gacha nay đủ 212 học sinh 3★ (thêm Kasumi (Swimsuit)), Shimiko (Magical) đã vào danh sách học sinh, bổ sung phần “Vì sao mạnh” cho các em còn thiếu, nhãn giáp đổi hết sang tiếng Việt theo màu, ngày cập nhật tier list hiện rõ trên trang, và dự báo Pyroxene đã sửa lỗi nhảy năm — nay hiện đúng 40 tuần liên tục.',
 'Cảm ơn Sensei đã dùng, góp ý và ủng hộ Schale Report suốt thời gian qua. Web vẫn đồng hành cùng AI và vẫn rất cần người kiểm duyệt nội dung Raid / Cơ Chế Boss — Sensei nào rành raid, muốn rà soát chung thì nhắn mình nhé.']},
 {v:'1.6',d:'17/12/2026',t:'Schale Report 1.6',l:[
 'Mới: <b>banner tự chọn trong thử gacha</b>. Ngay cạnh các banner đang chạy có thêm nút \"Banner tự chọn\" — bấm vào để chọn bất kỳ học sinh 3★ nào đã ra mắt Global làm em mình muốn chiêu mộ, kể cả học sinh Limited, Fest và Archive, tổng cộng 211 em, có ô tìm theo tên. Tỉ lệ vẫn như banner thường: 3★ 3%, em được chọn 0,7%, pity 100 bảo đảm 3★ với 50% ra em đã chọn, lượt 200 nhận thẳng em đó; pity và spark tính riêng cho từng em và trang nhớ lựa chọn của Sensei. Vẫn là ví mô phỏng 24.000 Pyroxene reset mỗi ngày, không tốn Pyroxene thật — ai đang nhắm một em Limited chưa tới lịch quay lại thì vào thử vận may trước được rồi.',
 'Đánh giá ở mục <b>Banner Global</b> viết lại toàn bộ cho dễ hiểu: mỗi em nói rõ bộ kỹ năng làm được gì, dùng ở boss / nội dung nào kèm mức sử dụng raid bên Nhật, vì sao nên quay hay bỏ qua, cần đầu tư UE mấy và là Limited hay thường trực. Tier và verdict giữ nguyên, chỉ câu chữ rõ hơn. <b>Shimiko (Magical)</b> cũng đã chốt tier S, verdict cân nhắc sau khi đối chiếu các nguồn Nhật.',
 'Thoại của 7 người trực (Arona, Plana, Rin, Aoi, Ayumu, Sora, Momoka) được rà soát lại toàn bộ: sửa các câu dịch lệch nghĩa, xưng hô đúng vai vế từng người — Arona và Plana tự xưng tên gọi Sensei, Rin và Aoi xưng em gọi thầy, Ayumu, Sora và Momoka xưng em gọi Sensei.',
 'Giao diện: nút mũi tên mở rộng ở góc sảnh gọn lại, nằm sát icon Góp ý hơn; một số lỗi hiển thị nhỏ được sửa theo góp ý của Sensei. Dữ liệu banner, mức sử dụng raid và dự báo Pyroxene tiếp tục tự cập nhật hằng tuần.',
 'Cảm ơn Sensei đã dùng, góp ý và ủng hộ Schale Report suốt thời gian qua. Web vẫn đồng hành cùng AI và vẫn rất cần người kiểm duyệt nội dung Raid / Cơ Chế Boss — Sensei nào rành raid, muốn rà soát chung thì nhắn mình nhé.']},
 {v:'1.5',d:'14/12/2026',t:'Schale Report 1.5',l:[
 'Mới: <b>quét roster bằng AI từ ảnh chụp / video quay màn hình</b>. Ở mục Roster của tôi, bấm "Quét ảnh/video" rồi đưa ảnh chụp hoặc video lướt qua từng học sinh ở màn Basic Info trong game — trang tự nhận diện tên, level, sao, kỹ năng, UE và bậc trang bị để điền roster, đỡ phải nhập tay từng em. Cảm ơn bạn <b>j7x6</b> đã chia sẻ model AI và cho phép Schale Report sử dụng (ghi công j7x6, giấy phép AGPL-3.0). Đo trên video test 216 học sinh, trang nhận được 213 em; vẫn có thể sót em hoặc đọc sai vài ô khi lướt quá nhanh, nên Sensei rà lại bảng kết quả, sửa tay các ô chưa chắc rồi mới bấm Lưu. Quét xong có bảng log tiến trình — gặp lỗi cứ chụp bảng đó gửi kèm góp ý.',
 'Mới: <b>thử gacha — mở phong bì tuyển dụng</b> ngay cạnh biểu tượng Pyroxene ở sảnh. Quay thử banner đang chạy với ví mô phỏng 24.000 Pyroxene reset mỗi ngày, 120 Pyroxene một lượt, quay x1 hoặc x10; pity 100 bảo đảm 3★ với 50% ra học sinh đang tuyển, lượt 200 nhận thẳng học sinh trong banner. Kéo cắt miệng túi, hồ sơ trồi ra từ trong túi; nắm mép trái hoặc phải của chồng hồ sơ kéo nhẹ để nghiêng hé xem có hồ sơ 3★ (mép hồng) bên trong không, vuốt ở giữa để xem từng em. Không tốn Pyroxene thật.',
 'Dự báo Pyroxene ở mục Banner: nhập số Pyroxene đang có để xem tổng số dư theo từng banner sắp tới và còn thiếu bao nhiêu để chạm mốc 24.000.',
 'Tối ưu và sửa lỗi: giao diện rà soát lại một lượt cho mượt hơn trên cả máy tính lẫn điện thoại — popup học sinh hết khựng, thanh tab hiển thị đầy đủ không còn vuốt ngang ẩn, mở popup thì nền phía sau không cuộn theo; sửa nháy đen ở màn hình chờ, icon góp ý lệch vị trí và một số lỗi hiển thị nhỏ theo góp ý của Sensei.',
 'Dữ liệu banner và lịch sự kiện tiếp tục tự cập nhật; một số đánh giá banner đã được rà soát, sửa lại theo phản hồi của cộng đồng.',
 'Cảm ơn Sensei đã dùng, góp ý và ủng hộ Schale Report suốt thời gian qua. Web vẫn đồng hành cùng AI và vẫn rất cần người kiểm duyệt nội dung Raid / Cơ Chế Boss — Sensei nào rành raid, muốn rà soát chung thì nhắn mình nhé.']},
 {v:'1.4',d:'12/12/2026',t:'Schale Report 1.4',l:[
 'Mới: mục <b>Người mới bắt đầu từ đâu</b> — lộ trình 3 giai đoạn (Mới bắt đầu / Đã có đội cơ bản / Đang đánh raid), làm theo thứ tự rồi đánh dấu khi xong; tích đủ cả 3 giai đoạn thì mục tự ẩn. Trong đó có hướng dẫn reroll ưu tiên Aru và cách chọn vé Fest theo roster (vé dùng tới 08:59 sáng 15/12/2026).',
 'Mới: <b>nhận diện học sinh từ video</b> ở mục Roster của tôi, nút "Quét video": quay màn hình lướt qua danh sách học sinh trong game, trang tự đọc tên, level, sao, kỹ năng, UE và bậc trang bị để điền roster đỡ phải nhập tay từng em. Tính năng vẫn đang cải thiện nên <b>vẫn có sai sót, nhất là bậc trang bị (Tier Gear)</b> — Sensei rà lại và sửa tay các ô sai trước khi bấm Lưu; video quay trên máy tính, càng nét càng đọc đúng, điện thoại sai nhiều hơn.',
 'Màn hình đăng nhập như trong game: tải xong hiện "Chạm để vào", chạm một cái sẽ có một học sinh ngẫu nhiên nói câu "Blue Archive" rồi mới vào sảnh; nhạc nền giữ im suốt lúc chờ, vào sảnh mới phát. Trên máy tính, màn chờ tắt kiểu TV cũ và không còn nháy đen.',
 'Mục PvP làm lại gọn trong một trang: đồng hồ mùa nén lại, 3 tab <b>Meta / Đội gợi ý / Luật &amp; mùa tới</b>, bấm vào học sinh để xem vì sao mạnh.',
 'Bộ lọc học sinh đổi sang viên bo tròn có icon kèm chữ như SchaleDB, viên đang chọn đảo màu trắng/đen theo giao diện sáng/tối cho dễ nhận biết. Mọi hàng tab chọn một (Tier, PvP, Người mới, Boss, Roster…) nằm trong một rãnh liền mạch; hàng Tier trên điện thoại cuộn ngang một hàng thay vì quấn hai hàng. Đợt này cũng rà soát toàn bộ giao diện: chữ dễ đọc hơn, vùng bấm to hơn, màu STRIKER/SPECIAL rõ hơn ở cả hai giao diện.',
 'Hồ sơ học sinh đã đủ tiểu sử cho cả 282 em. Shimiko (Magical) cập nhật theo bản Nhật vừa ra mắt, tạm giữ "chưa xếp" chờ dữ liệu raid thật.',
 'Sửa lỗi: ảnh popup chiêu boss không hiện trên điện thoại; vuốt đóng popup bị nháy ngược; icon thông tin bị chìm ở giao diện sáng; chữ chọn bậc trang bị đậm rõ hơn theo góp ý của Sensei.']},
 {v:'1.3',d:'10/12/2026',t:'Schale Report 1.3',l:[
 'Mục Học sinh có thêm chế độ xem <b>Mức sử dụng raid</b>: bấm nút gạt cạnh "Sức mạnh" để xem học sinh nào đang được dùng nhiều ở raid Nhật (số liệu người chơi top rank từ YuzuTrends, tự cập nhật hằng tuần). Chọn từng boss để xem ai là trụ cột, ai chỉ dùng ngách; boss nào lâu chưa mở lại thì chưa có số liệu.',
 'Hồ sơ học sinh có thêm tab <b>Meta & Raid</b>: "Vì sao mạnh" và mức sử dụng raid gần đây chuyển sang tab riêng cho gọn; tab "Thông tin cơ bản" chỉ còn tier, thông số, banner và tiểu sử.',
 'Mới ở mục Banner: <b>"Banner sau sẽ có bao nhiêu Pyroxene?"</b> — bấm viên Pyroxene ở góc khung để xem dự đoán Pyroxene thu được theo từng banner và từng event sắp tới (số liệu từ bảng cộng đồng Pyroxene Planner 3.0, tự cập nhật hằng tuần).',
 'Trang Banner gọn hơn: trên máy tính thẻ học sinh xếp 2 cột, vừa một màn hình; trên điện thoại mỗi đánh giá rút còn 2 dòng kèm nút "Xem thêm", còn bảng Pyroxene theo event xếp thành thẻ dọc — hết phải vuốt ngang.',
 'Đã có đánh giá cho đợt banner 23/03/2027: Suzumi (Magical) và Reisa (Magical) đều là hàng Limited đáng chiêu mộ. Shimiko (Magical) mới công bố ở Nhật nên tạm để "Chưa đánh giá" kèm bộ kỹ năng thật; chờ bản Nhật ra mắt sẽ cập nhật tiếp.',
 'Cơ chế boss: Perorodzilla và Shiro & Kuro viết lại kỹ theo cẩm nang cộng đồng — mỗi chiêu có bản Chi tiết / Đơn giản, kèm bảng chỉ số từng độ khó và ảnh minh họa thật trong trận. Ảnh trong popup chiêu giờ phóng to được bằng cuộn chuột hoặc chụm hai ngón rồi kéo để xem; phần khung thừa được lấp bằng nền mờ.',
 'Hồ sơ học sinh hiện thêm <b>vũ khí</b>: ảnh, tên và loại vũ khí nằm dưới hàng sao.',
 'Sảnh có <b>Hòm thư góp ý</b>: bấm biểu tượng hòm thư ở góc sảnh để gửi góp ý hoặc báo lỗi — mọi góp ý đều được đọc và cảm ơn Sensei đã chỉ ra chỗ chưa chuẩn, như đợt rà soát lại đánh giá Kokoro vừa rồi.',
 'Giao diện: các nút "?" đổi thành icon thông tin thống nhất toàn trang; bỏ nút Refresh ở TA/GA vì trang đã tự cập nhật; popup vuốt xuống để đóng; thanh trên cùng và thanh cuộn làm mới kiểu kính mờ. Mục Cơ chế Boss cũng có nhạc nền riêng từ bản này.',
 'Sửa lỗi: bảng thông tin ở mục Boss bị cắt mất một phần ở mép phải màn hình; nút đóng hồ sơ học sinh bị méo trên iPhone; một lỗi khiến trang không tải được khi đã bật sẵn chế độ Mức sử dụng raid.']},
 {v:'1.2',d:'08/12/2026',t:'Schale Report 1.2',l:[
 'Kế hoạch UE đổi tên thành <b>Kế hoạch Đầu tư</b> và gói gọn trong một khung: 3 tab UE (Eligma) / Skill / Trang bị (Gear), lọc theo Raid sắp tới hoặc tier SS+ / SS / S. Em nào dùng cho raid sắp tới được xếp trước, sau đó tới tier. Nhập số Eligma đang có, dấu ✓ cho biết bước nào đủ Eligma để nâng. Bấm vào một em để xem đủ UE, skill, trang bị còn thiếu và vì sao nên đầu tư.',
 'Bảng giá UE, quy tắc chi Eligma, thứ tự nâng và máy tính Pyroxene gập vào mục "Xem thêm", chỉ mở khi Sensei bấm. Vào màn luôn bắt đầu ở đầu trang.',
 'Roster: thêm 3 ô bậc trang bị (T1–T10) cho mỗi học sinh. Hai nhóm SKILL và GEAR có khung và nhãn màu riêng nên dễ phân biệt. Bậc trang bị được lưu cùng roster và đi theo Xuất / Nhập file.',
 'Thẻ học sinh: số sao hiện bằng icon trong game (sao vàng = sao học sinh, sao xanh = sao UE), nằm cùng hàng với icon giáp / đạn đã thu nhỏ để không đè lên chữ. Hoshino (Armed) có ảnh riêng cho dạng Tank và dạng Dealer, cả trên thẻ lẫn trong hồ sơ.',
 'Bổ sung hồ sơ và "Vì sao mạnh" cho các học sinh có banner Global từ nay tới tháng 3/2027.',
 'Final Restriction Release luôn mở ở sảnh như Joint Firing Drill; giữa hai mùa vẫn ghi ngày mở mùa kế tiếp.',
 'Cơ chế boss: icon boss nằm chính giữa ô, không còn lệch hay bị cắt.',
 'Sửa lỗi: popup cơ chế boss đôi khi hiện giao diện cũ. Sora giờ nói "Banner đang tuyển dụng" thay cho "đang bán", vì Sensei chiêu mộ học sinh về làm việc ở Schale bằng Pyroxene chứ không phải mua bán.']},
 {v:'1.1',d:'06/12/2026',t:'Schale Report 1.1',l:[
 'Trang Cơ chế boss làm lại từ đầu: mỗi boss một trang, chọn nhanh qua dải icon 18 boss (15 boss Total Assault / Grand Assault và 3 boss Final Restriction Release: Set, Chokmah, Tiphareth). Có tab Tất cả / TA · GA / FRR, nút ‹ › và phím mũi tên để qua boss khác.',
 'Cơ chế của mỗi boss giờ là các thẻ có icon skill nằm chung một lưới. Chấm màu ở góc cho biết loại thẻ: đỏ = Bắt buộc, cam = Cẩn thận, xanh = Mẹo. Bấm vào thẻ để mở popup skill giống trong game (mô tả và cách xử lý); khung video minh họa sẽ được bổ sung dần.',
 'Đội gợi ý hiện bằng avatar: em nào Sensei đã có thì sáng, chưa có thì xám viền nét đứt. Số trên avatar là thứ tự thẻ mở màn. Nút "Diễn biến trận" xem trận đánh diễn ra thế nào, nút "Thiếu N em · gợi ý thay" tìm em thay thế trong roster. Rê chuột lên avatar để xem đầy đủ tên học sinh.',
 'Mới: Hồ sơ boss dưới lưới cơ chế, kể boss đến từ đâu và mạnh thế nào, kèm link nguồn Blue Archive Wiki.',
 'Bảng Khắc hệ và Thẻ mở màn chuyển vào popup, mở từ thanh trên cùng của trang boss.',
 'Sảnh: nút "&lt;" giờ ẩn toàn bộ giao diện (thanh trên, Dock, khung thoại, loa thông báo) để Sensei ngắm sảnh trọn vẹn. Bấm lại để hiện.',
 'Sửa lỗi: đổi đúng tên boss Nightmare Express thành Nightmare Train. Rin và Aoi giờ xưng "em" và gọi Sensei là "thầy" cho đúng vai vế (cảm ơn bạn đã góp ý).']},
 {v:'1.0',d:'05/12/2026',t:'Schale Report 1.0',l:[
 'Sảnh như trong game: Arona trực ban ngày, Plana trực ban đêm, nhân vật động lấy từ file game Global. Phòng Shittim Chest có nhiều cảnh sinh hoạt (ngủ gật, ngắm trời, tưới cây, ngắm chậu cây…). Sensei có thể xoa đầu, chọc má, véo má; thoại tiếng Nhật gốc kèm phụ đề tiếng Việt. Giao diện sáng / tối đổi theo ca trực.',
 'Mỗi màn có học sinh trực riêng, nhạc nền riêng và ảnh phòng từ game: Rin (TA/GA), Aoi (Kế hoạch UE), Ayumu (Nhiệm vụ), Sora (Banner), Momoka (PvP), Plana (Final Restriction Release).',
 'Lịch Total Assault, Grand Assault, Banner Global, Tactical Challenge, Joint Firing Drill, Final Restriction Release: đổi sang giờ Việt Nam, có đếm ngược, tự cập nhật.',
 'Tier list và hồ sơ học sinh: thông tin cơ bản, thứ tự nâng kỹ năng và trang bị.',
 'Roster của tôi: đánh dấu học sinh đang có, số sao, mốc UE, level, kỹ năng. Cả report tính lại theo roster của Sensei; xuất / nhập file để mang sang máy khác.',
 'Cơ chế boss và đội hình: bảng khắc hệ, luật từng boss, đội mẫu; học sinh còn thiếu được gợi ý em thay thế cùng chức năng trong roster của Sensei.',
 'Kế hoạch UE với máy tính Eligma, và danh sách nhiệm vụ hằng ngày tự lập.',
 'Chạy mượt trên điện thoại: Dock nổi, hồ sơ trượt từ dưới lên, vuốt từ mép màn hình để quay lại, tự chuyển sang chế độ nhẹ trên máy yếu.']}];
 const box=document.getElementById('clog'),cast=document.getElementById('lobbyCast');if(!box||!cast||!CLOG.length)return;
 const KEY='ba_clog',cur=CLOG[0].v,B=box.querySelector('.clog-box'),X=box.querySelector('.clog-x'),ls=box.querySelector('.clog-ls'),tx=box.querySelector('.clog-tx');
 const btn=document.createElement('button');btn.type='button';btn.className='rpn';btn.title='Changelog';btn.setAttribute('aria-label','Changelog: có gì mới');
 btn.innerHTML='<img src="Icons/badge/rp-notice.png" alt=""><i></i>';cast.appendChild(btn);
 let seen='';try{seen=localStorage.getItem(KEY)||'';}catch(_){}
 btn.classList.toggle('new',seen!==cur);
 ls.innerHTML=CLOG.map(c=>`<button type="button"><b>Bản ${c.v}</b><small>${c.d}</small></button>`).join('')
  +'<span class="clog-fill" aria-hidden="true"></span>'.repeat((4-CLOG.length%4)%4); /* uifix2: filler completes phone 4-per-row grid */
 const pick=i=>{[...ls.children].forEach((b,j)=>{b.classList.toggle('on',j===i);if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',j===i);});const c=CLOG[i];
  tx.innerHTML=`<h3>${c.t}</h3><ul>${c.l.map(x=>`<li>${x}</li>`).join('')}</ul>`;tx.scrollTop=0;};
 ls.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick([...ls.children].indexOf(b));});
 const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,EASE='cubic-bezier(.32,.72,0,1)',DIM='rgba(15,40,70,.45)',CLR='rgba(15,40,70,0)';
 // the speaker's spot as a transform of the (centred) box: grow from / shrink into it
 const at=()=>{const src=window.__clogAnchor||btn;const r=src.getBoundingClientRect(),q=B.getBoundingClientRect();
  return `translate(${Math.round(r.left+r.width/2-q.left-q.width/2)}px,${Math.round(r.top+r.height/2-q.top-q.height/2)}px) scale(.06)`;};
 let tm=0,busy=false;
 const open=()=>{if(box.classList.contains('on'))return;pick(0);box.classList.add('on');
  if(calm()){box.animate([{opacity:0},{opacity:1}],{duration:150});X.focus();return;}
  box.classList.add('intro');B.animate([{transform:at(),opacity:.3},{transform:'none',opacity:1}],{duration:500,easing:EASE});
  box.animate([{backgroundColor:CLR},{backgroundColor:DIM}],{duration:300});
  tm=setTimeout(()=>{box.classList.remove('intro');X.focus();},1500);};
 const close=()=>{if(!box.classList.contains('on')||busy)return;busy=true;clearTimeout(tm);
  const end=()=>{box.classList.remove('on','intro');busy=false;const anchor=window.__clogAnchor,fromCluster=!!anchor;window.__clogAnchor=null;if(fromCluster){try{localStorage.setItem(KEY,cur);}catch(_){}btn.classList.remove('new');if(window.__clogSync)window.__clogSync();if(anchor.getClientRects&&anchor.getClientRects().length)anchor.focus({preventScroll:true});return;}try{localStorage.setItem(KEY,cur);}catch(_){}btn.classList.remove('new');if(window.__clogSeen)window.__clogSeen();else btn.focus();};
  if(calm())return end();
  const o={duration:220,easing:'ease-in',fill:'forwards'},a=B.animate([{transform:'none',opacity:1},{transform:at(),opacity:0}],o);
  box.animate([{backgroundColor:DIM},{backgroundColor:CLR}],o);
  a.onfinish=()=>{B.getAnimations().concat(box.getAnimations()).forEach(x=>x.cancel());end();};};
 btn.addEventListener('click',e=>{e.stopPropagation();open();});
 X.addEventListener('click',close);
 box.addEventListener('click',e=>{if(e.target===box)close();});
 // Esc closes the popup first (capture phase, before the page's own Esc = back to the lobby)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('on')){e.preventDefault();e.stopImmediatePropagation();close();}},true);
})();
// ===== INTRO / TERMS (first visit, one-time; index.html #tos, css "INTRO / TERMS") =====
// Gate: scroll the terms body to the end -> tick agree -> slide to unlock. State is saved in localStorage so it shows once.
(function(){
  const K='ba_terms_v2',box=document.getElementById('tos');if(!box)return;
  let seen=false;try{seen=localStorage.getItem(K)==='1';}catch(_){}
  if(seen){box.remove();return;}

  const body=document.getElementById('tosBody'),hint=document.getElementById('tosHint'),agree=document.getElementById('tosAgree'),
    aw=document.getElementById('tosAgreeWrap'),slide=document.getElementById('tosSlide'),track=document.getElementById('tosTrack'),
    fill=document.getElementById('tosFill'),knob=document.getElementById('tosKnob'),note=document.getElementById('tosSlideNote');
  let read=false,drag=null,busy=false;

  box.hidden=false;box.classList.add('on');document.body.classList.add('tos-lock');
  window.__bgmHold=true;  // keep the lobby music silent (volume 0) while this gate is open

  const atEnd=()=>body.scrollTop+body.clientHeight>=body.scrollHeight-24;
  const markRead=()=>{if(read)return;read=true;agree.disabled=false;aw.classList.remove('lock');
    hint.classList.add('ok');hint.innerHTML='<span class="tos-hint-dot" aria-hidden="true"></span>Đã đọc hết nội dung. Bạn có thể đồng ý điều khoản.';sync();};
  const sync=()=>{const ready=read&&agree.checked&&!busy;
    slide.classList.toggle('ready',ready);slide.classList.toggle('lock',!ready);
    knob.disabled=!ready;knob.setAttribute('aria-disabled',ready?'false':'true');slide.setAttribute('aria-disabled',ready?'false':'true');
    note.textContent=busy?'Đang vào sảnh...':ready?'Giữ và kéo sang phải':(read?'Tick đồng ý để tiếp tục':'Cuộn xuống hết để tiếp tục');};

  // scroll gate: only unlock after the user reaches the end
  const check=()=>{if(atEnd())markRead();};
  // collapsing welcome header (boot1): the first 120px of scroll shrink .tos-hd via --tsh so the
  // terms body gets the room; same rAF-throttled var pattern as the student sheet's --sh.
  // Clamped at 0: iOS rubber-banding past the top would otherwise swell the header.
  let tshQ=0;const tsh=()=>{tshQ=0;box.style.setProperty('--tsh',Math.max(0,Math.min(1,body.scrollTop/120)).toFixed(3));};
  body.addEventListener('scroll',()=>{check();if(!tshQ)tshQ=requestAnimationFrame(tsh);},{passive:true});
  addEventListener('resize',check);
  aw.classList.add('lock');sync();
  // content may already fit (no scroll); re-check after layout/fonts settle
  requestAnimationFrame(()=>{check();setTimeout(check,120);setTimeout(check,500);});

  agree.addEventListener('change',()=>{if(!read){agree.checked=false;return;}if(!agree.checked&&drag==null){setX(0);}sync();});

  // slide to unlock (mouse/touch/pointer). Only active when read + agreed.
  const maxX=()=>Math.max(0,track.clientWidth-knob.offsetWidth-8);
  const setX=x=>{const m=maxX();const v=Math.max(0,Math.min(m,x));knob.style.transform='translateX('+v+'px)';fill.style.width=(v+knob.offsetWidth/2+4)+'px';return m>0&&v>=m*0.92;};
  const reset=()=>{knob.style.transition=fill.style.transition='transform .22s ease,width .22s ease';setX(0);
    setTimeout(()=>{knob.style.transition=fill.style.transition='';},230);};
  const done=()=>{if(busy)return;busy=true;sync();slide.classList.add('done');note.textContent='Đang mở sảnh...';
    knob.style.transition=fill.style.transition='transform .12s ease,width .12s ease';setX(maxX());
    try{localStorage.setItem(K,'1');}catch(_){}
    setTimeout(()=>{box.classList.add('hide');document.body.classList.remove('tos-lock');try{window.__bgmHold&&window.__bgmHold(false);}catch(_){}
      setTimeout(()=>{box.remove();},260);},220);};

  knob.addEventListener('pointerdown',e=>{if(knob.disabled||busy)return;drag={id:e.pointerId,startX:e.clientX,base:parseFloat((knob.style.transform.match(/-?[\d.]+/)||[0])[0])||0};
    knob.setPointerCapture(e.pointerId);knob.style.transition=fill.style.transition='';e.preventDefault();});
  knob.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const hit=setX(drag.base+(e.clientX-drag.startX));if(hit){drag=null;done();}});
  const cancel=e=>{if(!drag|| (e&&e.pointerId!==undefined&&e.pointerId!==drag.id))return;drag=null;if(!busy)reset();};
  knob.addEventListener('pointerup',cancel);knob.addEventListener('pointercancel',cancel);knob.addEventListener('lostpointercapture',cancel);
  // keyboard fallback for accessibility (Enter/Space activates when unlocked)
  knob.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!knob.disabled&&!busy){e.preventDefault();done();}});
  knob.addEventListener('click',e=>{if(!knob.disabled&&!busy&&!drag){e.preventDefault();done();}});

  // prevent Esc / focus leaving from bypassing the gate
  box.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();}
    if(e.key==='Tab'){
      const f=[...box.querySelectorAll('input:not([disabled]),button:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(n=>n.offsetParent!==null);
      if(!f.length){e.preventDefault();body.focus();return;}
      const first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
  });
  document.addEventListener('focusin',e=>{if(box.isConnected&&!box.hidden&&!box.contains(e.target)){(agree.disabled?body:agree).focus({preventScroll:true});}});
  // initial focus to the readable content
  setTimeout(()=>{try{body.focus({preventScroll:true});}catch(_){}},60);
})();

// ===== Background Music (BGM) per screen + quick mute + volume slider (default 50%) + voice ducking (to 10% at 50%) =====
(function(){
 const ctl=document.getElementById('bgmCtl'),btn=document.getElementById('bgmBtn'),rng=document.getElementById('bgmVol'),pct=document.getElementById('bgmPct');
 if(!ctl||!btn||!rng||!pct)return;
 const TR={
  home:'BGM/Track_337_KARUT_Step_by_Step_(Night_Arrange).ogg.mp3',
  's-task':'BGM/Track_14_KARUT_Step_by_Step.ogg.mp3',
  's-banner':'BGM/Track_11_KARUT_Connected_Sky(Night_Arrange)ogg.mp3',
  's-stu':'BGM/Track_25_Mitsukiyo_Future_Bossa.ogg.mp3',
  's-ue':'BGM/Track_33_Nor_Vivid_Night.ogg.mp3',
  's-pvp':'BGM/Track_61_Mitsukiyo_Rolling_beat.ogg.mp3',
  's-jfd':'BGM/Track_107_Nor_NERINERI_CHALLENGE.ogg.mp3',
  's-frr':'BGM/Track_219_KARUT_Our_Oath.ogg.mp3',
  's-boss':'BGM/Track_370_KARUT_Sublimation.ogg.mp3'
 };
 const TA_TR='BGM/Track_65_KARUT_Accelerator.ogg.mp3',GA_TR='BGM/Track_129_KARUT_Let_me_think_about_it.ogg.mp3';
 const raidTrack=()=>{const now=new Date(),ta=pick('TA',now),ga=pick('GA',now);
  if(ga&&now>=ga.S&&now<=ga.E)return GA_TR;
  if(ta&&now>=ta.S&&now<=ta.E)return TA_TR;
  if(ta&&ga)return ta.S<=ga.S?TA_TR:GA_TR;
  return ga?GA_TR:TA_TR;};
 let curSrc='',loadedSrc='';
 const trackFor=id=>id==='s-raid'?raidTrack():(TR[id]||curSrc||TR.home);
 const NA=window.__NativeAudio||window.Audio,au=new NA();au.loop=true;au.preload='auto';
 // saved through LS (JSON): numbers keep the same text as the old raw values ("50", "1"), so old saves still read
 let vol=Math.max(0,Math.min(100,+LS.get('ba_bgm_vol',50)));
 if(!Number.isFinite(vol))vol=50;
 let muted=+LS.get('ba_bgm_mute',0)===1;
 // the one-time Intro/Terms gate sets window.__bgmHold before this engine starts: the music plays at volume 0
 // (so the first tap still unlocks autoplay) and fades in when the gate closes.
 let hold=!!window.__bgmHold;
 let raf=0,needTap=false;
 // iPhone / iPad Safari ignore <audio>.volume (it stays 100%), so the 50% default and the 10% duck did nothing there. When the
 // browser locks it, the music is routed through a Web Audio gain node (made on the first tap, the only moment iOS allows it);
 // audioSession 'playback' keeps it audible with the silent switch on, like a plain <audio>.
 // newer iOS reads the value back as set yet still plays at 100%, so iPhone / iPad (iPadOS reports as a Mac with touch) always
 // take the gain route; other browsers only when the read-back test shows the lock
 const iOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const volLocked=iOS||(()=>{const t=new NA();t.volume=.5;return t.volume!==.5;})();
 let ac=null,gn=null;
 const gainOn=()=>{if(!volLocked)return;
  if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
   try{if(navigator.audioSession)navigator.audioSession.type='playback';ac=new C();gn=ac.createGain();gn.gain.value=targetVol();
    ac.createMediaElementSource(au).connect(gn).connect(ac.destination);}catch(e){ac=gn=null;return;}}
  if(ac.state!=='running')ac.resume().catch(()=>{});};
 const getV=()=>gn?gn.gain.value:au.volume;
 const setV=v=>{v=Math.max(0,Math.min(1,v));if(gn)gn.gain.value=v;else au.volume=v;};
 const talking=()=>[...MEDIA].some(a=>!a.paused&&!a.ended&&!a.__hid&&a.src&&!a.src.startsWith('data:'));
 const targetVol=()=>(muted||hold)?0:(vol/100)*(talking()?0.2:1);
 const ramp=(to,ms=220)=>{cancelAnimationFrame(raf);const from=getV(),t0=performance.now();
  if(document.hidden||ms<=0||Math.abs(to-from)<0.005){setV(to);return;}
  const step=t=>{const k=Math.min(1,(t-t0)/ms);setV(from+(to-from)*k);if(k<1)raf=requestAnimationFrame(step);};
  raf=requestAnimationFrame(step);};
 const syncUI=()=>{const isMute=muted||vol===0;
  ctl.classList.toggle('muted',isMute);
  ctl.classList.toggle('playing',!isMute&&!au.paused);
  btn.setAttribute('aria-pressed',isMute?'false':'true');
  rng.value=String(vol);pct.textContent=vol+'%';};
 const tryPlay=()=>{if(muted||vol===0||document.hidden){au.pause();syncUI();return;}
  if(curSrc&&loadedSrc!==curSrc){au.src=curSrc;loadedSrc=curSrc;}
  setV(targetVol());
  const p=au.play();
  if(p&&p.then)p.then(()=>{needTap=false;syncUI();},()=>{needTap=true;syncUI();});
  else syncUI();};
 ['play','pause','ended'].forEach(ev=>au.addEventListener(ev,syncUI));
 window.__bgmDuck=()=>{if(!muted&&!au.paused)ramp(targetVol(),200);};
 // file names must match BGM/ exactly; no spaces (a space broke Track_11 / Track_107 in the preview, 02/12).
 // A file that fails to load is named in the console.
 au.addEventListener('error',()=>console.warn('BGM failed to load:',curSrc,au.error&&au.error.code));
 window.__bgmHold=on=>{hold=!!on;if(!hold&&!muted&&vol>0&&!document.hidden){if(au.paused&&!needTap)tryPlay();ramp(targetVol(),400);}else ramp(targetVol(),140);syncUI();};
 window.__bgmSync=id=>{const src=trackFor(id);if(src===curSrc){if(!muted&&au.paused&&!needTap)tryPlay();return;}
  curSrc=src;if(muted||vol===0){au.pause();syncUI();return;}tryPlay();};
 btn.addEventListener('click',()=>{if(skipClick){skipClick=0;return;}
  muted=!muted;if(!muted&&vol===0){vol=50;LS.set('ba_bgm_vol',50);}
  LS.set('ba_bgm_mute',muted?1:0);
  if(muted){au.pause();syncUI();}else tryPlay();});
 rng.addEventListener('input',()=>{vol=+rng.value;LS.set('ba_bgm_vol',vol);
  if(vol>0&&muted){muted=false;LS.set('ba_bgm_mute',0);}
  if(vol===0)au.pause();else if(au.paused)tryPlay();else setV(targetVol());
  syncUI();});
 // mobile one-handed: long-press (~350ms) opens the horizontal volume slider; tapping outside closes it
 let lp=0,skipClick=0;
 btn.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;
  lp=setTimeout(()=>{lp=0;skipClick=1;ctl.classList.toggle('open');},350);},{passive:true});
 ['pointerup','pointercancel','pointermove'].forEach(ev=>btn.addEventListener(ev,()=>{if(lp){clearTimeout(lp);lp=0;}},{passive:true}));
 document.addEventListener('pointerdown',e=>{if(!ctl.contains(e.target))ctl.classList.remove('open');},{passive:true});
 // unlock autoplay on first user interaction anywhere on the page (and, where volume is locked, build / wake the gain node)
 const unlock=e=>{if(e.type!=='pointerdown')gainOn();if(needTap&&!muted&&vol>0&&!document.hidden)tryPlay();};
 ['pointerdown','touchend','keydown','click'].forEach(t=>addEventListener(t,unlock,{capture:true,passive:true}));
 document.addEventListener('visibilitychange',()=>{if(document.hidden){au.pause();syncUI();}else{if(ac)gainOn();if(!muted&&vol>0&&!needTap)tryPlay();}});
 // safety net in case a voice clip finishes without firing pause/ended
 setInterval(()=>{if(!muted&&!au.paused&&MEDIA.size)window.__bgmDuck();},450);
 syncUI();
 window.__bgmSync(window.__scr||'home');
})();
// ===== "Kế hoạch UE của bạn" (owner 07/12/2026): a card at the top of the Kế hoạch UE screen, built ONLY from the visitor's
// roster (OWN = owned + UE, rget = stars). For every owned student of tier SS+ / SS / S whose UE is below the suggested stop:
//   stop = UEP (Schale Report, cross-checked, tier by tier) else GROW[n][2] (Game8 growth table); A / B–C are left out.
// Sorted by tier, then Schale Report before Game8, then the cheaper step first. Eleph / Eligma per step = UEC (Eligma = buying
// from an untouched shop). FARM = students whose eleph also come from Hard / raid coin shops (summary file 07/12, check in game):
// listed but kept out of the Eligma total. The rows that fit in the Eligma typed in the calculator (#eli) get a ✓.
// Tap a row = the student sheet (data-stu, same click handler as everywhere else).
{const host=document.querySelector('#ue .sec-head');
 if(host&&!document.getElementById('myue')){
  host.insertAdjacentHTML('afterend','<div class="card myue" id="myue"></div>');
  const box=document.getElementById('myue'),TN=['SS+','SS','S'];
  const FARM=new Set(['Aru','Iori','Hibiki','Tsubaki','Koharu','Maki']);
  const tierOf=n=>TIERG.findIndex(([a])=>a.some(x=>x[0]===n));
  const nf=v=>Number(v).toLocaleString('vi-VN');
  const goal=n=>UEP[n]?[UEP[n][0],'Schale Report']:(GROW[n]&&+GROW[n][2]>0?[+GROW[n][2],'JP']:null);
  const rows=()=>{const out=[];
   for(const n of Object.keys(OWN)){const t=tierOf(n);if(t<0||t>2)continue;const g=goal(n);if(!g)continue;
    const u=OWN[n]||0,[to,src]=g;if(u>=to)continue;const s5=rget(n).s<5;
    let e=0,m=0,c=0;for(let k=Math.max(u,1)+1;k<=to;k++){e+=UEC[k][0];m+=UEC[k][1];c+=UEC[k][2];}
    out.push({n,t,u,to,src,e,m,c,s5,farm:FARM.has(n)});}
   return out.sort((a,b)=>a.t-b.t||(a.src===b.src?0:a.src==='Schale Report'?-1:1)||a.m-b.m);};
  const draw=()=>{const L=rows(),el=document.getElementById('eli'),have=Math.max(0,el?+el.value||0:0);
   const head='<h3>Kế hoạch UE của bạn</h3><p class="sub">Tính từ roster của bạn: chỉ những em bạn có, tier SS+ → S, đang dưới mốc UE nên lên. Bấm một em để xem vì sao.</p>';
   if(!L.length){box.innerHTML=head+`<p class="mu-sum">${Object.keys(OWN).length?'Các em tier SS+ → S của bạn đã đủ mốc UE đề xuất. Eligma để dành cho học sinh mới.':'Roster đang trống: vào <a href="#roster">Roster</a> đánh dấu học sinh bạn có, danh sách sẽ tự hiện ở đây.'}</p>`;return;}
   let cum=0,fit=0,tE=0,tM=0,tC=0;
   const li=L.map(x=>{tE+=x.e;tC+=x.c;let ok='';
    if(!x.farm&&!x.s5){tM+=x.m;cum+=x.m;if(have&&cum<=have){ok=' ok';fit++;}}else if(!x.farm)tM+=x.m;
    const from=x.s5?'chưa 5★':x.u?`UE ${x.u}★`:'5★';
    const cost=!x.e?'<small>lên 5★ là có UE 1★</small>'
     :`${x.e} Eleph<small>${x.farm?'eleph farm được, không cần Eligma':`~${nf(x.m)} Eligma${x.s5?' + phần lên 5★':''}`}</small>`;
    return `<li class="mu${ok}" data-stu="${x.n}">${avImg(x.n,'av-s')}<span class="mu-n"><b>${x.n}</b><small>Tier ${TN[x.t]} · ${from} → UE ${x.to}★ · theo ${x.src}</small></span><span class="mu-c">${cost}</span></li>`;}).join('');
   const bud=have?`Bạn đang có <b>${nf(have)} Eligma</b>: đủ cho <b>${fit}</b> em đầu danh sách (dấu ✓).`
    :'Nhập số Eligma đang có ở <a href="#calc">Máy tính Eligma</a> bên dưới để xem đủ cho những em nào.';
   box.innerHTML=head+`<p class="mu-sum"><b>${L.length} em</b> cần nâng · tổng <b>${nf(tE)} Eleph</b> · khoảng <b>${nf(tM)} Eligma</b> · ${String(Math.round(tC*10)/10).replace('.',',')} triệu credit. ${bud}</p>
<ol class="mul">${li}</ol>
<p class="note">Mốc đề xuất: <b>Schale Report</b> = đã đối chiếu nhiều nguồn và đọc skill (đã cập nhật đủ SS+ → S); <b>Bảng JP</b> = mốc nuôi học sinh JP cho các em chưa đối chiếu. Eligma tính khi mua toàn bộ eleph ở shop chưa mua lần nào, có sẵn eleph thì tốn ít hơn. Em chưa 5★ cần thêm phần lên 5★ (tối đa 900 Eligma từ 3★).</p>`;};
  draw();const el=document.getElementById('eli');if(el)el.addEventListener('input',draw);addEventListener('load',draw);}}
// ===== Hồ sơ + "Vì sao mạnh" for the Global banner students (owner 07/12/2026), checked against bluearchive.wiki profiles.
// Banner list = data/live.js (24/11/2026 → 23/03/2027). Fills ONLY keys that are still empty, never overwrites existing data.
// BIO row: [JP name, reading, school, age, birthday d/m, height cm, hobbies, voice actor, intro]. bioOf strips the costume
// suffix, so 'Marina' also covers Marina (Qipao).
{const B={
 'Kotone':['淵上コトネ','Fuchigami Kotone','Odyssey',16,'16/10',171,'Lặn, đọc sách, liên lạc vô tuyến','Amane Yukari','Thành viên Câu lạc bộ Lặn của Học viện Hàng hải Odyssey. Mắt kém nên nhận ra mọi người qua âm thanh.'],
 'Kokoro':['渡海ココロ','Toumi Kokoro','Odyssey',16,'11/6',165,'Lặn, nấu ăn, hát (một mình)','Momose Sana','Thành viên Câu lạc bộ Lặn của Học viện Hàng hải Odyssey, cùng câu lạc bộ với Kotone.'],
 'Niya':['天地ニヤ','Amachi Niya','Hyakkiyako',17,'1/1',166,'Chiều chuộng đàn em, bày mưu','Ueda Kana','Thành viên Ban Âm Dương Hyakkiyako, cùng ban với Kaho và Chise.'],
 'Anna':['仁木アンナ','Niki Anna','Red Winter',16,'10/3',165,'Tái chế đồ, đóng khung bằng khen','Takamori Natsumi','Thành viên Đội Đặc nhiệm số 183 của Red Winter. Họ đọc giống Erina nhưng hai người không phải chị em.'],
 'Erina':['二木エリナ','Niki Erina','Red Winter',15,'8/2',165,'Nấu ăn, nhặt tạp chí thời trang','Hishikawa Hana','Thành viên Đội Đặc nhiệm số 183 của Red Winter, cùng đội với Anna và Rana.'],
 'Tsumugi':['椎名ツムギ','Shiina Tsumugi','Wildhunt',16,'11/3',162,'Đi lang thang, biểu diễn đường phố','Takada Sakie','Thành viên Hội Điều tra Huyền bí của Học viện Nghệ thuật Wildhunt, mê death metal và câu "Love and Peace".'],
 'Eri':['白尾エリ','Shirao Eri','Wildhunt',16,'31/10',158,'Bói tarot, đọc sách huyền bí','Imaizumi Riona','Thành viên Hội Điều tra Huyền bí của Học viện Nghệ thuật Wildhunt, mê bói bài và phép thuật.'],
 'Fuyu':['若狭フユ','Wakasa Fuyu','Wildhunt',16,'5/9',173,'Xem TV, độ đồ điện gia dụng','Juni Ryoko','Thành viên Cartel Mậu dịch Tự do của Học viện Nghệ thuật Wildhunt, cùng nhóm với Miyo và Ritsu.'],
 'Ritsu':['薄葉リツ','Usuba Ritsu','Wildhunt',15,'6/3',140,'Buôn lậu, khai thác đá','Seto Momoko','Thành viên Cartel Mậu dịch Tự do của Học viện Nghệ thuật Wildhunt, cùng nhóm với Miyo và Fuyu.'],
 'Manami':['雲類鷲マナミ','Uruwashi Manami','Wildhunt',17,'19/6',163,'Sưu tầm tác phẩm nghệ thuật','Uchida Maaya','Chủ tịch Hội đồng Nghệ thuật của Học viện Nghệ thuật Wildhunt.'],
 'Urara':['雲林院ウララ','Unrin’in Urara','Wildhunt',16,'28/7',158,'Sưu tầm kịch bản','Ōki Rio','Thành viên Hội đồng Nghệ thuật của Học viện Nghệ thuật Wildhunt, cùng hội với Manami.'],
 'Marina':['池倉マリナ','Ikekura Marina','Red Winter',16,'4/11',166,'Đi dạo, xung phong','Hirai Sachie','Thành viên Văn phòng Red Winter cùng Cherino và Tomoe. Hăng hái, lúc nào cũng muốn xông lên trước.']
 };
 const W={
 'Kotone':'Tank tự hồi máu: EX 2 cost hồi máu bản thân, nạp đạn ngay và đòn thường 120% tới lần nạp sau · Cứ 35 giây tăng damage EX của 3 đồng đội (tới 15,7%) · Đánh có 30% cơ hội giảm DEF mục tiêu (tới 12,3%) · UE: thêm Healing',
 'Kokoro':'EX 2 cost đổi qua lại 2 dạng: tăng damage EX của 1 đồng đội (tới 69,2%) rồi tăng damage đòn thường, Normal và Sub (tới 69,2%) · Lần đầu buff 1 Attacker thì hiệu ứng kéo dài gấp 3 · Normal giảm ATK địch tới 24,7% · UE: tăng thời gian buff',
 'Niya':'EX 4 cost giảm DEF địch trong vùng tới 33,3%, càng nhiều địch trong vùng càng đau · Normal giảm Crit DMG RES địch tới 22,5% · Sub: cả đội +20,2% hồi cost · UE: +0,5 cost tối đa',
 'Anna':'EX 6 cost đánh 1 mục tiêu tới 2.235%; đủ 4 Huân chương thì chắc chắn chí mạng · Cả đội hạ 8 địch được 1 Huân chương, mỗi cái +19,1% damage (tối đa 4) · Passive tăng tỉ lệ chí mạng, Sub cộng dồn hiệu quả đạn vàng · Mạnh ở màn nhiều lính, kém ở boss đứng một mình',
 'Erina':'EX 3 cost: khiên cho đồng đội trong vùng kèm Pudding tăng ATK tới 26,5% · Normal tăng ATK Striker tới 12,8% · Sub: cả đội +17,3% ATK · UE: +0,5 cost tối đa',
 'Tsumugi':'Tank có EX 3 cost đánh vùng tới 640% và gây Confusion tới 5 giây, đánh thêm vào lính nhỏ và vừa · Sau EX giảm damage nhận tới 33,6% · Cứ 40 giây tự hồi máu · UE: cộng nhiều HP',
 'Eri':'EX 5 cost đánh 1 mục tiêu tới 1.368%; hạ địch bằng EX thường thì tích Magical Charge, đủ 2 thì đòn sau mạnh hơn · Normal giảm Crit DMG RES địch tới 28% · Sub +49,2% hiệu quả đạn tím · Có Unique gear (thêm Crit DMG)',
 'Fuyu':'EX 2 cost giảm DEF 1 địch tới 47,2% trong 22 giây · Normal tăng tốc đánh đồng đội trong vùng tới 20% · UE: tăng thời gian debuff',
 'Ritsu':'EX 3 cost tăng tốc đánh 1 đồng đội tới 100% · Sub: cả đội +17,3% Crit DMG · Đồng đội chí mạng đủ 200 lần thì giảm DEF 1 địch tới 24,9% · UE: tăng thời gian buff, +0,5 cost tối đa',
 'Manami':'Tank có EX 4 cost xả hết đạn vào 1 địch, gom damage cả đội gây lên địch đó trong 10 giây rồi trả lại thành damage đạn tím (có giới hạn) · Hết đạn thì tự nạp và hồi máu · Trên 50% máu thì +50% ATK',
 'Urara':'EX 2 cost cho 1 đồng đội dùng vượt tới 5 cost (Cost Over) và +ATK tới 75,5% trong 25 giây · Sub: cả đội +17,3% ATK · Normal tạo khiên cho người ít máu nhất · UE: tăng thời gian buff, +0,5 cost tối đa'
 };
 if(typeof BIO==='object')for(const k in B)if(!BIO[k])BIO[k]=B[k];
 if(typeof WHY==='object')for(const k in W)if(!WHY[k])WHY[k]=W[k];}
// ===== bio1 (10/12/2026): the last 13 missing BIO profiles (14 students; Kikyou (Swimsuit) inherits Kikyou),
// checked against bluearchive.wiki profiles + Characters trivia list. Fields the game itself leaves blank
// (Shokuhou Misaki birthday/height, Saten Ruiko birthday, Shunling age/height) stay blank here too.
{const B={
 'Misaka Mikoto':['御坂美琴','Misaka Mikoto','Tokiwadai (collab Railgun)',14,'2/5',161,'Đọc tạp chí ở cửa hàng tiện lợi, sưu tầm đồ Gekota','Sato Rina','Học sinh Tokiwadai, một trong bảy Level 5 của Thành phố Học viện, năng lực điện từ được gọi là Railgun. Tính thẳng thắn, hay giúp người dù miệng nói không.'],
 'Shokuhou Misaki':['食蜂操祈','Shokuhou Misaki','Tokiwadai (collab Railgun)',14,'—','—','Uống trà, ăn đồ hữu cơ','Asakura Azumi','Học sinh Tokiwadai, thủ lĩnh phe phái lớn nhất trường, Level 5 với năng lực điều khiển tâm trí Mental Out — chỉ riêng Misaka Mikoto là cô không đọc được. Quý phái, thích trà và đồ ngọt.'],
 'Saten Ruiko':['佐天涙子','Saten Ruiko','Sakugawa (collab Railgun)',12,'—',160,'Mạt chược online, thử đồ ngọt','Itou Kanae','Học sinh Sakugawa, bạn thân của Uiharu Kazari. Level 0 không có năng lực nhưng trực giác nhạy, mê truyền thuyết đô thị và đồ ngọt.'],
 'Hatsune Miku':['初音ミク','Hatsune Miku','VOCALOID (collab)',16,'31/8',158,'Hát, nhảy','Fujita Saki','Ca sĩ ảo VOCALOID có hình thể thật nhờ công nghệ Kivotos để biểu diễn trực tiếp. Vui vẻ, năng động, có không ít fan thầm lặng khắp Kivotos.'],
 'Kikyou':['桐生キキョウ','Kiryuu Kikyou','Hyakkiyako',16,'8/8',160,'Chơi dây ayatori, đọc sách quân sự, tắm nắng','Komatsu Mikako','Tham mưu của Hội Giải quyết Hyakkaryouran Hyakkiyako. Trọng lý trí, quyết đoán với kẻ địch nhưng không bao giờ hy sinh an toàn của đồng đội.'],
 'Kirara':['夜桜キララ','Yozakura Kirara','Gehenna',16,'24/2',159,'Tán gẫu','Yamashita Nanami','Học sinh Gehenna phong cách gal, thân thiện đến mức bắt chuyện được với bất kỳ ai vừa gặp. Rất để ý hình ảnh của mình trên mạng xã hội.'],
 'Rei':['野正レイ','Nomasa Rei','Millennium',15,'9/8',159,'Xem thể thao, phân tích niên giám','Inagaki Konomi','Tay đập số 4 mê bóng chày, muốn cải tổ Câu lạc bộ Bóng chày Millennium vốn toàn dân nghiên cứu vật lý. Đang tập sự ở Bộ Huấn luyện Thể chất và hơi hối hận vì Sumire quá nghiêm.'],
 'Subaru':['梯スバル','Kakehashi Subaru','Arius',17,'9/3',166,'Thổi kèn harmonica','Amami Yurina','Học sinh Arius dễ gần, hay thổi harmonica biểu diễn theo yêu cầu của bạn bè. Mong Arius trở thành nơi ai cũng thấy vui vì được sống.'],
 'Rena':['衣斐レナ','Kinui Rena','Wildhunt',15,'21/9',152,'May trang phục, làm phụ kiện','Umezawa Megu','Học sinh năm nhất ngành thiết kế thời trang Wildhunt, mơ thành nhà thiết kế hàng đầu Kivotos. Bị xếp vào Hội Điều tra Huyền bí nên đành tham gia, là người duy nhất trong hội giữ lý trí và công khai phủ nhận chuyện huyền bí.'],
 'Shunling':['シュエリン','Shunling','Shanhaijing','Bí mật','5/2','Chưa đo','Ăn đồ ngọt','Itou Shizuka','Học sinh Lớp Mai Hoa Shanhaijing với lai lịch bí ẩn — hồ sơ ghi tuổi là "tuyệt mật". Nhỏ nhắn, mê đồ ngọt, và có mối liên hệ khó nói với Shun.'],
 'Minori':['安守ミノリ','Yasumori Minori','Red Winter',17,'14/7',158,'Đình công, biểu tình, xây dựng','Kikuchi Sayaka','Thủ lĩnh Đảng Lao động Red Winter, điều phối nhân công cho các công trình lớn. Nổi tiếng với giới chủ vì sẵn sàng dẫn đầu đình công, biểu tình khi có chút bất công.'],
 'Yakumo':['荒槇ヤクモ','Aramaki Yakumo','Red Winter',17,'18/5',144,'Lập đề án kinh doanh, phân tích tuyến đường sắt','Aono Riko','Học sinh năm ba, trưởng Bộ Xuất bản Red Winter kiêm tổng biên tập báo Gấu Đỏ. Nhỏ người nhưng tính toán đường sắt và đề án kinh doanh rất giỏi.'],
 'Rana':['古畑ラナ','Furuhata Rana','Red Winter',12,'13/6',135,'Đan len, leo núi đá','Iida Hikaru','Chuyên gia lập trình của Đội Đặc nhiệm số 183 Red Winter, vào đội vì hack phiếu trả lời trắc nghiệm kỳ thi đầu vào. Điềm tĩnh, hay hành động theo tò mò gây rắc rối, nhưng rất quý bạn bè và Sensei.']
 };
 if(typeof BIO==='object')for(const k in B)if(!BIO[k])BIO[k]=B[k];}
// ===== why2 (10/12/2026): "Vì sao mạnh" for the 32 SS/S/A students still missing one (batch 2 of the
// gradual fill Sensei approved). Kit numbers at max level, cross-checked SchaleDB / bluearchive.wiki /
// Joe / YuzuTrends usage; unverified UE details left out. Fill-only, never overwrites.
{const W={
 'Nagisa':'EX 3 cost giảm DEF địch giáp đỏ tới 40,2% trong 15 giây rồi đánh vùng 772% · Normal hồi máu đồng đội ít máu nhất, mạnh hơn nếu là học sinh Trinity · Sub: đồng đội đạn đỏ +24,2% Crit DMG · Đất dụng: raid giáp đỏ như Gregorius, vừa giảm DEF vừa hồi máu phụ',
 'Kisaki (Swimsuit)':'EX 2 cost giảm 1 cost cho EX kế tiếp của 3 Striker gần nhất, 2 lần EX sau thành 0 cost và tăng hồi cost cho bản thân · Normal giảm Crit RES địch tới 36% · Giảm cost diện rộng cho cả đội, hợp đội nhiều Striker EX đắt; vị trí đứng quyết định ai được giảm',
 'Satsuki':'EX 3 cost đánh 1 địch 1.653%, tiêu thêm tối đa 3 cost để tăng thêm tới 105% sát thương · Normal giảm Crit DMG RES địch tới 27,2% · Sub: cả đội +17,3% ATK · Special dealer đạn đỏ đơn mục tiêu cho raid giáp đỏ, UE4 +0,5 cost tối đa',
 'Rena':'EX 3 cost xoá debuff cho 1 đồng đội, toàn bộ Special +39,5% ATK và +34,8% Crit DMG trong 18 giây · Sub: bản thân và toàn bộ Special +30,6% Crit DMG thường trực · Trụ cột đội Special-DPS ở Geburah, Gregorius, ghép cặp với Nagusa (Swimsuit); đội Striker-DPS thường thì không hưởng',
 'Nagusa (Swimsuit)':'EX 3 cost: bản thân và toàn bộ Special +101% hiệu quả đạn đỏ trong 20 giây · Sub cộng thêm +49,6% hiệu quả đạn đỏ thường trực cho Special · Normal giảm Crit DMG RES địch nhiều máu nhất · Đi cùng Rena thành bộ đôi buff cho Special dealer đạn đỏ ở Geburah, Gregorius',
 'Yuzu (Armed)':'EX 4 cost giảm một nửa cost EX cho 1 đồng đội (tối đa 3 lần dùng), mỗi lần người đó dùng EX được +41,7% ATK · Normal giảm Crit RES địch tới 31,9% · Sub: cả đội +17,3% ATK · Giảm cost cho dealer EX đắt 6–7 cost, dùng nhiều ở Hod, Goz trong nhà',
 'Mutsuki (Dress)':'EX 6 cost đánh 1 địch tới 3.306% · Normal giảm Crit DMG RES địch trong vùng tới 26,7% · Sub: bản thân và toàn bộ Special +27,1% ATK · Special dealer đạn xanh đơn mục tiêu, burst Drum Crab; EX đắt nên cần giảm cost đi kèm',
 'Toki':'EX 2 cost vào thế Abi-Eshuh: +41,8% ATK, 3 lần EX trong thế mỗi lần 5 cost bắn laser xuyên 60% DEF, tia cuối tới 1.153% · Sát thương tăng dần theo lần bắn · Dealer đạn đỏ đơn mục tiêu xuyên DEF cho raid giáp đỏ, nhưng một chu trình tốn tới 17 cost',
 'Mutsuki (New Year)':'EX 2 cost đánh vùng vành khăn 302%, spam EX để tích tối đa 6 Imp, mỗi Imp +4,1% Crit DMG · Normal đánh đường thẳng, đủ 6 Imp thêm sát thương · AoE đạn xanh cost rẻ dọn lính đông; boss đơn lẻ tích Imp rất chậm',
 'Izuna (Swimsuit)':'EX 2 cost đánh 1 địch 804% và gắn Focused Assault 30 giây, ép cả đội dồn đánh mục tiêu đó · Normal giảm Crit DMG RES địch tới 38,9% gần như thường trực · Debuffer đạn xanh cho raid giáp xanh, đặc biệt Goz Phase 2',
 'Kazusa (Band)':'EX 3 cost tăng tốc đánh đồng minh quanh cô tới 35,9% trong 40 giây, bản thân tích Sugar Rush gây thêm sát thương phụ · UE: +49,4% hiệu quả đạn đỏ · Buffer tốc đánh cho đội đạn đỏ, cặp bài trùng với Yoshimi (Band) ở Fury of Set; đội bị đẩy tản là mất buff',
 'Noa (Pajamas)':'EX gắn Weakness Detection: mỗi lần đồng minh đánh trúng địch đó gây thêm sát thương phụ, tối đa 240 lần · Dùng EX dạng 5 cost hai lần để mở dạng 3 cost mạnh hơn kèm tăng hồi cost · Dealer đạn vàng đơn mục tiêu, mạnh khi đội đánh thường nhiều lần; khởi đầu tốn cost',
 'Eimi (Armed)':'EX 5 cost vào thế ngắm 30 giây: đòn thường 329%, phát thứ tư là đòn chí mạng chắc chắn 785% · Trong thế ngắm +61,1% hiệu quả đạn đỏ, buff tốc đánh đổi thành nhân sát thương · Sniper đạn đỏ đơn mục tiêu cho raid giáp đỏ địa hình đô thị',
 'Makoto':'Sub: cả đội +30,2% hiệu quả đạn vàng thường trực · Normal giảm DEF địch trong vùng tới 15,8% · EX 6 cost chỉ mạnh khi địch đông, đánh boss đơn lẻ rất phí · Giá trị nằm ở hào quang buff đội đạn vàng, không phải EX',
 'Kikyou (Swimsuit)':'EX 4 cost đặt võng 30 giây: đồng minh quanh võng +45,1% Crit DMG và +30,8% Crit · Sub: cả đội +17,3% Crit DMG thường trực · Buff chí mạng rất lớn cho đội đứng cụm một chỗ; võng bị phá hoặc đội phải di chuyển là mất buff',
 'Yakumo':'EX 4 cost gom tối đa 5 địch về một chỗ, làm chậm và có cơ hội choáng · Sub: cả đội +17,3% ATK · Gom đủ 4 địch thì buff Crit DMG cho đồng minh mạnh nhất · Đất dụng: PvP và raid cần kiểm soát lính như Kaiten FX, Shiro & Kuro Phase 1',
 'Neru (Bunny)':'Tank né đòn: Normal +41,9% né tránh gần như thường trực · EX 4 cost lao tới vị trí chọn, dựng khiên, gây sát thương vùng và khiêu khích 3 giây · Chủ yếu dùng PvP, raid rất hiếm; HP thấp, né đòn phụ thuộc may rủi',
 'Aru (New Year)':'EX 6 cost nảy đạn qua tối đa 11 địch, mỗi địch 340%, đồng đội hạ địch tích stack để hoàn lại cost · Dọn lính đạn vàng ở Chesed và màn đông quái · Boss đứng một mình thì không tích được stack, gần như mất hết kit',
 'Marina':'Tank PvP: HP xuống dưới 20% thì bất tử 22,8 giây, 1 lần mỗi trận · EX 3 cost đánh quạt và giảm hồi máu của địch tới 45,5% · Câu giờ hồi cost trong PvP trong nhà; raid hiếm dùng',
 'Chise (Swimsuit)':'EX 6 cost bắn lựu đạn tối đa 3 địch, choáng; mục tiêu đã dính khống chế thì sát thương và thời gian choáng gấp đôi · Normal choáng 1 địch, có Unique gear phụ trợ khống chế · Khống chế ngách cho Hod, Wakamo; cost đắt',
 'Kikyou':'EX 5 cost giảm DEF địch trong vùng chữ thập tới 28,1% trong 30 giây · Normal tăng hiệu quả đạn tím cho đồng minh đứng gần, càng đông người càng mạnh · Tích đủ 3 stack rồi dùng EX thì EX kế tiếp của đồng minh giảm 1 cost · Support đội đạn tím, đất dụng cũ Kurokage, Perorodzilla',
 'Ako (Dress)':'EX 5 cost buff Crit và Crit DMG cho đồng minh trong vùng, tới 57,5% Crit DMG trong 30 giây · Normal giảm DEF địch tới 24% · Gộp buff diện rộng và giảm DEF vào một slot Striker, hợp đội đông người như Fury of Set; cost 5 nặng cho đội hypercarry',
 'Kayoko (Dress)':'EX 5 cost đánh 1 địch 1.219% xuyên 64% DEF, đang ẩn mình thì chắc chắn chí mạng · Ẩn mình cho +63,8% Crit DMG nhưng ăn đòn là mất, chờ 10 giây không bị đánh mới hồi · DPS đạn vàng trị boss DEF cao như Binah đô thị, chỉ hợp raid ít sát thương diện rộng quét trúng cô',
 'Yoshimi (Band)':'EX 10 cost tự +112% ATK và tốc đánh trong 50 giây · Sát thương chính ở Normal: mỗi 10 đòn thường gây 966%, tăng theo stack Sugar Rush của cả đội · DPS chủ lực Fury of Set hệ đạn đỏ, đi cùng Kazusa (Band); ngoài Set cost 10 quá đắt',
 'Rei':'EX 4 cost đánh vùng 401% · Hạ đủ địch tích stack Out: đủ 3 stack EX kế tiếp chỉ còn 1 cost, kèm tăng tốc đánh · Dọn quái đông màn thường; boss đơn mục tiêu không tích được stack',
 'Minori':'EX 4 cost đánh vùng 878%, nạp thêm tối đa 3 cost để tăng tới 105% sát thương · Sub: cả đội +30,2% hiệu quả đạn đỏ · Special đạn đỏ AoE cho màn đông quái trong nhà; nạp đầy tốn 7 cost nên hiệu quả trên cost không cao',
 'Maki (Camp)':'EX 4 cost đánh 1 địch 1.642% xuyên khiên · Normal tự +53,2% hiệu quả đạn đỏ theo chu kỳ 45 giây · Sub: cả đội +17,3% Crit DMG · Ngách rõ nhất là Geburah, EX xuyên khiên phá cột băng',
 'Sumire (Part-Timer)':'EX 3 cost gắn Weakness Detection 20 giây: mỗi lần đồng minh đánh trúng địch đó gây thêm sát thương phụ, tối đa 240 lần · Sub: đồng minh đạn vàng +24,2% Crit DMG · Hợp đội đạn vàng đánh boss đơn mục tiêu nhiều hit nhanh',
 'Pina (Guide)':'EX 6 cost đánh 1 địch 2.280%, địch càng thấp máu càng đau, có buff Successful Guide thì mạnh thêm · Sub: cả đội +30,2% hiệu quả đạn đỏ · Special đạn đỏ đơn mục tiêu dự phòng; cost 6 rất đắt, raid hiện tại gần như không dùng',
 'Koyuki (Pajamas)':'EX 3 cost gỡ debuff cho 1 đồng minh, Striker cả đội +15,4% Crit DMG, gỡ thành công thì gấp ba thành 46,2% · Sub: cả đội +17,3% tốc đánh · Rất lời ở boss có debuff cần gỡ; không có debuff để gỡ thì yếu hơn buffer Crit DMG khác',
 'Saten Ruiko':'Học sinh collab tặng kèm: EX đánh vùng 847%, Normal buff ATK tăng dần tối đa 3 đồng minh · Sub: cả đội +17,3% ATK · Chủ yếu sưu tầm và dọn màn thường, raid không dùng',
 'Rana':'Triệu hồi xe tăng Puppy tự động đầu trận và mỗi 60 giây, không cần EX · EX 5 cost khi có Puppy thì nảy qua tối đa 8 địch · Sub: cả đội +17,3% ATK, UE4 +0,5 cost tối đa · Dọn quái đông; Puppy chiếm suất triệu hồi nên không ghép chung em triệu hồi khác'
 };
 if(typeof WHY==='object')for(const k in W)if(!WHY[k])WHY[k]=W[k];}
// ===== maint1 (23/12/2026): "Vì sao mạnh" for the 8 students with a current/upcoming Global
// banner who still had none (audit 23/12: Azusa (Racing) SS, Hasumi/Hifumi (Racing) S,
// Kasumi/Fubuki/Marina (Qipao) A, Moe (Swimsuit)/Kanna outside top A). Kit numbers and
// usage shares from BAN + data/usage.js 15/12/2026 already on the site; no new sources.
// Fill-only, never overwrites. 96 students (mostly old B-C) still have no WHY.
{const W={
 'Azusa (Racing)':'EX 4 cost gọi em ra sân cổ vũ 45 giây: hồi máu diện rộng, +22,2% ATK cho đồng đội quanh mình, cứ 12 giây cộng 91,8% hiệu quả đạn đỏ · Tự tăng hồi cost nên EX thực tế chỉ tốn khoảng 1,5 cost, buff duy trì gần như liên tục · Đất dụng đội đạn đỏ: Goz giáp đỏ 52,4% đội top JP dùng (48,5% tự có, 3,8% đi mượn), Nightmare Train 5,9% · Hàng limited tier SS, UE2 để buff không đứt quãng',
 'Hifumi (Racing)':'EX gốc 1.220%, mỗi lần Attacker đồng đội dùng EX em tích 1 tầng tăng damage, đủ 4 tầng thì mạnh gấp khoảng 3 lần (khoảng 3.663%) · Normal khiến địch giáp đỏ nhận thêm khoảng 15,8% damage · Mạnh nhất khi đi cùng DPS dùng EX nhiều như Hina (Dress) để đầy tầng nhanh, thiếu bạn đồng hành thì yếu hẳn · Nightmare Train 96,9% đội top JP dùng, Goz giáp đỏ gần như đội nào cũng có (31,8% tự có, 68,3% đi mượn) · Hàng limited tier S, đầu tư như DPS chủ lực',
 'Hasumi (Swimsuit)':'EX 5 cost bắn hình quạt rất dài 866% xuyên qua tank tới hàng sau, tầm 750, có vật cản che nên đứng sau khá an toàn · Càng trúng nhiều địch, Crit DMG của phát sau càng tăng · Đất chính là PvP, DPS hàng đầu ở JP; raid gần như không ai dùng (cao nhất Hod 0,2%) · Hàng limited tier S, chơi PvP thì nâng sao cao, UE1 đã có mặt rõ',
 'Kasumi (Swimsuit)':'Buffer slot Special cho đội đạn vàng: có mặt là cả đội +30,2% hiệu quả đạn vàng · EX 3 cost đánh 1 địch, địch giáp vàng thì gắn thêm 41% damage khắc hệ phải chịu trong 28 giây · Đất dụng hẹp mà rõ: Geburah giáp vàng 52,8% đội top JP dùng (22,1% tự có, 30,7% đi mượn), ngoài ra gần như không ai dùng · Hàng thường trực tier A, UE2 là mức dừng hợp lý',
 'Fubuki (Swimsuit)':'EX 4 cost đánh ba vòng tròn lồng nhau, vòng trong tới 1.102%, xuyên qua khiên địch · Sub Skill: cả đội +30,2% hiệu quả đạn đỏ · Đất dụng chính Geburah, EX xuyên khiên phá cột băng nhanh, Geburah giáp đỏ 6,3% đội top JP dùng · Hàng thường trực tier A',
 'Marina (Qipao)':'DPS đạn vàng gây Poison theo thời gian, damage không chí mạng nên không hợp buffer Crit như Ako, Himari · Đất dụng chính Chokmah giáp vàng ở Final Restriction Release (Tier JP xếp SS ở đó), PvP mức S · Raid thường gần như không ai dùng (cao nhất Hod 0,08%) · Hàng thường trực tier A',
 'Moe (Swimsuit)':'EX 6 cost dồn damage 1 mục tiêu tới 1.892% ATK, damage phụ lên địch quanh đó, Sub Skill cộng damage đánh địch cỡ lớn · Cost rất nặng nên nhịp EX chậm, DPS đạn tím khác rẻ cost và ổn định hơn · Raid JP gần như không ai dùng (cao nhất 0,01%) · Hàng thường trực, ngoài top tier A',
 'Kanna':'EX 3 cost đánh dấu 1 địch 15 giây, tích lại một phần damage đồng đội gây lên địch đó rồi nổ thêm · Sub Skill cộng ATK cho đồng đội đạn vàng · Slot Special thường dành buffer mạnh hơn nên đất dụng hẹp, raid JP cao nhất Geburah giáp vàng 0,3% · Hàng thường trực, không có trong bảng tier JP'
 };
 if(typeof WHY==='object')for(const k in W)if(!WHY[k])WHY[k]=W[k];}
// ===== maint2 (23/12/2026): Shimiko (Magical) joins the roster as RNEW (JP 09/12/2026,
// Global window 23/03/2027 in BAN; STAT/position/weapon from SchaleDB Id 10155 checked
// 23/12/2026: Dealer, Explosion, LightArmor, Main, Middle, AR weapon_icon_26004).
// WHY from the BAN review already on the site (Game8 S, Kamigame 8.5/10, Wikiru Kaiten
// phase 1); usage share not in yet, so no % is claimed.
// ===== im1 (23/12/2026): Ikumi/Mami WHY, JP day-one provisional, no usage % yet.
{const W={'Ikumi':'Tank giáp xanh kiêm giảm DEF miễn phí: dùng EX gắn tập trung hỏa lực 35 giây, địch giáp tím chịu thêm 11,7% sát thương đạn tím · Sub Skill 50% cơ hội giảm DEF địch, gặp Extra Large giảm tới 26,3% mà không tốn cost · Đất dụng dự kiến Yesod phase 2 (các bảng JP xếp SS); trong nhà S + giảm DEF miễn phí lên Extra Large cũng hợp Hieronymus trong nhà, chưa có dữ liệu mức sử dụng nên chưa khẳng định trụ cột Lunatic; chưa có mức sử dụng raid JP, đánh giá sơ bộ ngày đầu bản Nhật · Hàng thường trực tier S, verdict cân nhắc thiên về chờ lệch',
 'Mami':'DPS đạn tím đơn mục tiêu slot Special: EX 6 cost gây 3.547% sát thương 1 địch · Normal tăng 29% ATK cho đồng minh Special, Sub tăng 17,3% Crit DMG cả đội · Đất dụng dự kiến Tiphereth giáp tím và Kurokage, nhưng EX đắt và chiếm slot Special của buffer/healer; chưa có mức sử dụng raid JP, đánh giá sơ bộ ngày đầu bản Nhật · Hàng thường trực tier A, hiện yếu nhưng không phế nhờ ngách Tiphereth/Kurokage, verdict bỏ qua chờ lệch, UE2 là mốc dừng'};
 if(typeof WHY==='object')for(const k in W)if(!WHY[k])WHY[k]=W[k];}
{const W={'Shimiko (Magical)':'DPS đạn đỏ diện rộng, EX 4 cost gây 1.127% damage vòng tròn chỉ định mặt đất, thêm sát thương lên địch cỡ trung · Normal Skill giảm kháng Crit DMG của đồng đội quanh mình để tự tăng ATK, nên đứng gần đội thì cả hai cùng lời · Đất dụng chính là Kaiten phase 1 khi có người gom địch, Joint Firing Drill cũng dùng được; JP xếp S, Điểm JP 8,5/10, em thường trực nên không cần vội quay ngay đợt đầu'};
 if(typeof WHY==='object')for(const k in W)if(!WHY[k])WHY[k]=W[k];}
// ===== pkgI (01/01/2027): "Vì sao mạnh" đợt 1 — 48 of the 96 students still missing one,
// first half in page order (Hasumi (Track) -> Wakamo (Swimsuit)); 48 remain for đợt 2.
// Kit numbers at max level from data/skills.js (24/12/2026), usage shares from data/usage.js
// (29/12/2026), UE stop from the tier rows; no source names on the page face (web clean).
// Fill-only, never overwrites.
{const W={
 'Hasumi (Track)':'Dealer đạn xanh đơn mục tiêu: EX 3 cost gây 859% sát thương lên một địch, tiêu thêm tối đa 2 cost để mỗi cost cộng thêm 30% sát thương, Basic mỗi 25 giây bồi thêm 470% và Sub tăng 41,5% sát thương lên địch cỡ lớn · Đất dụng raid rất hẹp, cao nhất Perorodzilla chỉ 0,07% đội top dùng, Nightmare Train 0,06% · Kit thuần dồn một mục tiêu nhưng hệ số thua dealer đạn xanh đời mới, không có buff hay giảm DEF để giữ suất · UE3 là mốc dừng trên trang, Passive+ ở UE2 cộng 190 tỉ lệ chí mạng, chỉ nâng khi đã quyết dùng lâu dài',
 'Hifumi':'Support đạn vàng slot Striker: EX 5 cost gây 386% sát thương vùng tròn và triệu hồi thú bông Peroro có HP bằng 160% HP tối đa của Hifumi để hút đòn, Basic mỗi 35 giây giảm chính xác của một địch 32% trong 30 giây, Sub tăng hồi cost trong 5 giây sau EX · Đất dụng raid thấp, cao nhất Perorodzilla 0,71% đội top dùng, Hod 0,34% · Giá trị chính là vật triệu hồi đỡ đòn và hồi cost phụ, nhưng EX đắt 5 cost, buff thua support hiện tại · UE2 là mốc dừng, Passive+ cộng 6.840 HP tối đa giúp Peroro trâu hơn rõ rệt',
 'Mutsuki':'Dealer đạn đỏ diện rộng: EX 4 cost gây 778% sát thương lên địch trong 3 vùng tròn, Basic mỗi 20 giây đặt 3 quả mìn phía trước, mỗi quả nổ 635% nếu địch dẫm phải và tồn tại 15 giây · Đất dụng raid gần như không có, cao nhất Geburah giáp đỏ chỉ 0,04% đội top dùng · Mìn phụ thuộc địch tự bước vào nên sát thương thực tế rất thất thường, EX cũng không đủ hệ số để tranh suất dealer đạn đỏ ở raid · UE2 là mốc dừng trên trang, Passive+ cộng 434 ATK, chỉ đáng nâng nếu thích dùng dọn màn thường',
 'Midori':'Dealer đạn vàng đi cặp với Momoi: EX 3 cost bắn 5 phát vào tối đa 5 địch, mỗi phát 191%, có Momoi trong đội thì kèm độc 51,8% mỗi 4 giây trong 20 giây, Sub tăng tốc đánh 28,7% hoặc 34,4% khi đi cùng Momoi, Basic và gear hồi máu cho đồng đội ít máu nhất · Đất dụng raid thấp, cao nhất Hod 0,14% đội top dùng · Kit chia đều nhiều mục tiêu nên dồn boss yếu, lại bị khóa vào cặp song sinh mới phát huy hết · UE2 là mốc dừng, Passive+ cộng 190 tỉ lệ chí mạng',
 'Haruka':'Tank đạn đỏ giáp đỏ: EX 4 cost gây 1.560% sát thương vùng quạt, Basic mỗi 20 giây tăng DEF 36% trong 20 giây, Sub có 5% cơ hội khi chịu đòn tăng thêm 34,4% DEF trong 15 giây · Đất dụng raid có ngách nhỏ ở Drum Crab với 1,29% đội top dùng, Perorodzilla 0,43% · EX hệ số cao bất thường cho một tank nên vẫn có chỗ ở vài đội cần thêm sát thương vùng quạt, nhưng khả năng bảo vệ đồng đội gần như không có · UE2 là mốc dừng, Passive+ cộng 9.221 HP tối đa giúp trụ tuyến đầu tốt hơn',
 'Junko':'Dealer đạn vàng đánh đổi HP lấy sát thương: EX 5 cost gây 1.417% sát thương đường thẳng và tự mất 25,7% HP hiện tại, Sub tăng 1,7% đến 9,4% sát thương tùy HP đã mất, Basic cho bất tử 24,3 giây một lần khi HP xuống dưới 20% · Đất dụng raid thấp, cao nhất Hod 0,13% đội top dùng · Gear giúp hai lần EX sau khi bất tử giảm 4 cost, nhưng nhịp chơi tự làm mình yếu máu quá rủi ro và hệ số không bù nổi ở raid hiện tại · UE2 là mốc dừng, Passive+ cộng 304 né tránh',
 'Mari':'Support đạn xanh slot Special có ngách thật: EX chỉ 2 cost trao khiên bằng 328% sức hồi cho một đồng đội trong 20 giây và xóa một hiệu ứng bất lợi, Sub tăng 17,3% HP tối đa cho cả đội, gear mỗi 25 giây giảm DEF địch trong 3 vùng tròn 24,6% trong 15 giây · Đất dụng rõ nhất ở Drum Crab với 19% đội top dùng, Perorodzilla 4,23% · Khiên rẻ, xóa debuff và giảm DEF theo chu kỳ gói trong một slot Special nên vẫn giữ được chỗ ở đúng boss cần bảo vệ một mục tiêu · UE2 là mốc dừng, Passive+ cộng 190 tỉ lệ chí mạng',
 'Tsurugi':'Dealer đạn vàng giáp vàng cận chiến: EX 3 cost nạp đạn ngay, đổi đòn thường thành đánh 2 lần, gây 138% sát thương vùng quạt và tăng ATK 45,2% tới khi nạp đạn hai lần, hạ địch thì hồi máu và có 57% cơ hội nạp lại một viên đạn · Đất dụng raid thấp, cao nhất Hod 0,46% đội top dùng, Perorodzilla 0,25% · Kit càng hạ nhiều lính nhỏ càng lăn cầu tuyết, nhưng đánh boss đơn lẻ thì gần như mất hết cơ chế hồi đạn và hồi máu · UE1 là mốc dừng trên trang, không cần đầu tư sâu',
 'Airi':'Support đạn đỏ slot Special thiên về làm chậm địch: EX 5 cost gây 464% sát thương vùng tròn, tạo vùng giảm tốc di chuyển 22,8% và tốc đánh 26,2% trong 20 giây, Basic mỗi 25 giây giảm tốc đánh một địch 35,1%, Sub tăng tốc đánh cả đội 17,3% · Đất dụng raid gần như không có, mọi boss cao nhất chỉ 0,01% đội top dùng · Làm chậm địch nghe hữu ích nhưng EX quá đắt, buff tốc đánh cho đội cũng thua các support rẻ cost hơn nên không giữ được suất · UE1 là mốc dừng trên trang',
 'Yoshimi':'Dealer đạn vàng slot Special thiên về khống chế: EX 4 cost gây 353% sát thương vùng tròn, đẩy lùi và choáng địch 2,9 giây, Basic mỗi 25 giây gây 364% vùng tròn, Sub tăng sức khống chế của cả đội 17,3%, gear giảm kháng khống chế của địch 19,5% · Đất dụng raid thấp, cao nhất Hod 0,24% đội top dùng · Choáng diện rộng có ích ở màn nhiều lính, nhưng sát thương quá thấp cho một slot Special ở raid và khống chế cũng không đủ dài · UE1 là mốc dừng trên trang',
 'Momiji':'Dealer đạn tím giáp vàng: EX 4 cost gây 356% sát thương vùng tròn, Basic mỗi 30 giây tăng ATK 22,5% trong 20 giây, Sub tăng ATK 17,8% và nhân bán kính đòn thường lên 1,5 lần, gear cộng thêm tỉ lệ chí mạng 24,6% cùng chu kỳ · Đất dụng raid thấp, cao nhất Perorodzilla 0,14% đội top dùng, KAITEN giáp tím 0,07% · Đòn thường diện rộng giúp dọn lính ổn, nhưng EX hệ số thấp và không có cơ chế riêng để tranh suất dealer đạn tím ở raid · UE1 là mốc dừng trên trang',
 'Pina':'Dealer đạn vàng đứng yên xả đạn: EX 4 cost nạp đạn ngay, tăng ATK 46,6% và 5 đòn thường tiếp theo bỏ qua thời gian chờ trong 30 giây, Sub tăng tốc đánh 38,3% sau khi đứng yên 10 giây, Basic hồi máu lớn một lần khi HP xuống dưới 20% · Đất dụng raid gần như không có, cao nhất Hod chỉ 0,01% đội top dùng · Sát thương phụ thuộc đứng yên một chỗ và EX không gây sát thương trực tiếp, nên thua hẳn các dealer đạn vàng đời mới ở cả boss lẫn màn đông địch · UE1 là mốc dừng trên trang',
 'Chinatsu':'Healer slot Special: EX 4 cost hồi 342% sức hồi cho 1 đồng đội và gỡ 1 debuff, Basic mỗi 40 giây tăng 67% né tránh cho đồng đội ít HP nhất, Sub tăng 17,3% DEF toàn đội · Gear nâng Basic thành né tránh kèm hồi máu theo thời gian 18,2% sức hồi mỗi 4 giây, cứu một mục tiêu bị dồn sát thương khá tốt · Đất dụng raid hẹp nhưng có thật: Drum Crab 1,18% đội top dùng, Perorodzilla 0,73%, còn lại dưới 0,2% nên không phải lựa chọn mặc định · UE1 là mốc dừng, đủ dùng khi cần gỡ debuff kèm hồi đơn',
 'Chise':'Dealer đạn xanh slot Striker: EX 4 cost tạo vùng gây 106% sát thương mỗi giây trong 10 giây, Basic mỗi 25 giây đánh vùng 416% và Gear nâng lên 567%, Sub có 10% cơ hội gây thiêu đốt 102% mỗi 4 giây · Sát thương diện rộng theo thời gian hợp địch đứng yên hoặc đông quái, nhưng hệ số không còn nổi bật so với dealer đạn xanh đời mới · Usage raid rất thấp, cao nhất Perorodzilla 0,39% và Geburah giáp gốc 0,2% · UE1 là mốc dừng, chỉ nâng khi thích nhân vật hoặc cần dọn màn thường',
 'Hasumi':'Dealer đạn vàng đơn mục tiêu: EX 5 cost gây 1.091% sát thương, nạp đạn xong đòn kế tiếp tăng 95% tỉ lệ chí mạng, hạ gục địch thì nạp ngay và tăng Crit DMG, Gear kéo buff này lên 66,7% trong 26 giây · Kit tự vận hành tốt khi liên tục hạ địch nhỏ, nhưng gặp boss đơn lẻ không có mục tiêu phụ để kích hoạt thì nhịp sát thương tụt rõ · Usage raid gần như không có, cao nhất Hod 0,13% · UE1 là mốc dừng; UE2 mở Passive+ cộng 3.800 Crit DMG nhưng đất dụng quá hẹp nên không đáng ưu tiên',
 'Akari':'Dealer đạn đỏ slot Striker: EX 4 cost đánh vùng tròn 744%, Basic và Sub đều có 10% cơ hội tăng ATK thêm 73,6% và 65,5% khi đánh thường · Hai buff ATK cộng dồn giúp đòn thường đau hơn, nhưng kích hoạt phụ thuộc may rủi và EX diện rộng hệ số chỉ ở mức trung bình · Usage raid gần như bằng không, cao nhất Geburah giáp đỏ 0,04% · UE1 là mốc dừng, chủ yếu dùng dọn màn thường hoặc sưu tầm, không nên dồn tài nguyên',
 'Fuuka':'Healer slot Special: EX 5 cost dời tối đa 4 đồng đội tới vị trí chọn và hồi 207% sức hồi, Basic tăng 34,4% DEF cho đồng đội HP tối đa cao nhất, Sub tăng 17,3% kháng chí mạng toàn đội · Giá trị nằm ở đổi vị trí cả đội để né cơ chế hoặc gom đội hình, nhưng 5 cost rất đắt cho lượng hồi chỉ ở mức vừa · Usage raid rất thấp, cao nhất Nightmare Train và Geburah cùng 0,03% · UE1 là mốc dừng, chỉ đáng giữ cho tình huống cần di chuyển đội hình',
 'Ayane':'Healer slot Special: EX 4 cost hồi vùng 224% sức hồi, Basic tăng 29,4% kháng chí mạng trong vùng, Sub tăng 17,3% HP tối đa toàn đội · Gear là điểm đáng chú ý nhất: tăng 33,3% kháng chí mạng cho mọi Striker và thả tiếp tế tự hồi 118% sức hồi khi HP xuống từ 45% trở xuống · Dù kit hỗ trợ sinh tồn khá đầy đủ, usage raid vẫn gần như không có, cao nhất Perorodzilla và Hieronymus cùng 0,03% · UE1 là mốc dừng, không ưu tiên nâng cao',
 'Hanae':'Healer slot Special: EX 4 cost cấp hồi máu theo thời gian 102% sức hồi mỗi 4 giây trong 20 giây cho 1 đồng đội, Basic tăng 33,7% DEF cho đồng đội ít HP nhất, Sub tăng 17,3% Crit DMG toàn đội · Hồi đều tay và buff Crit DMG bị động là điểm cộng, nhưng hồi đơn theo thời gian khó cứu mục tiêu sắp gục và không gỡ được debuff · Usage raid thấp, cao nhất Hieronymus 0,12% và Geburah giáp đỏ 0,1% · UE1 là mốc dừng, chỉ dùng khi thiếu healer slot Special',
 'Shizuko':'Support đạn xanh slot Special: EX 3 cost dựng vật che chắn và tăng 21,3% chính xác cho đồng đội quanh đó trong 30 giây, Basic mỗi 25 giây giảm 18,3% ATK một địch, Gear nâng mức giảm lên 24,9% · Sub tăng 17,3% tỉ lệ chí mạng toàn đội nên vẫn có giá trị bị động, nhưng vật che chắn và buff chính xác chỉ hợp vài cơ chế cụ thể · Usage raid gần như không có, cao nhất Geburah giáp gốc và Perorodzilla cùng 0,03% · UE1 là mốc dừng, không nên đầu tư sâu',
 'Suzumi':'Support đạn đỏ slot Striker chuyên khống chế: EX 4 cost đánh vùng 518% và gây choáng 4,1 giây, Gear giúp Basic mỗi 25 giây gây 483% kèm choáng 3 giây, Sub gây thêm 52,3% sát thương lên địch đang bị khống chế · Đây là ngách rõ nhất trong nhóm: Hod có tới 37,4% đội top dùng nhờ choáng đều tay, trong khi các raid khác đều từ 0,04% trở xuống · Ngoài Hod, đất dụng rất hẹp nên verdict là giữ cho đúng boss cần khống chế · UE1 là mốc dừng, đủ cho vai trò gây choáng ở Hod',
 'Sumire':'Dealer đạn vàng slot Striker: EX 3 cost đánh quạt 1.410%, Basic mỗi 40 giây tự tăng 47,9% ATK, Gear nâng lên 52,2% ATK kèm 20,9% DEF, Sub tăng 25,5% DEF khi không bị khống chế · EX rẻ và hệ số cao, tự buff giúp sát thương ổn định, nhưng tầm quạt ngắn buộc đứng gần địch và giáp xanh khiến cô dễ bị đạn xanh khắc · Usage raid thấp, cao nhất Hieronymus 0,78% và Nightmare Train 0,14% · UE1 là mốc dừng, dùng tốt ở màn thường hơn raid',
 'Serika':'Dealer đạn đỏ slot Striker: EX chỉ 2 cost nạp đạn ngay, tăng 67,7% ATK và nhờ Sub tăng thêm 38,3% tốc độ đánh trong 30 giây, Basic mỗi 25 giây gây 425% và Gear nâng lên 638% · Chu trình tự buff rẻ cost, dễ duy trì, hợp người mới dọn màn, nhưng sát thương tổng vẫn thua dealer đạn đỏ chuyên raid · Usage raid thấp, cao nhất Drum Crab 0,52%, các raid khác từ 0,07% trở xuống · UE1 là mốc dừng, không cần nâng cao nếu đã có DPS chính',
 'Asuna (Bunny)':'Support đạn xanh slot Striker: EX 5 cost giảm 24,6% DEF địch trong vùng tròn suốt 40 giây kèm 438% sát thương, Sub tăng 38,3% tốc độ đánh sau EX, Gear giúp Basic tăng 40,2% ATK và tạo 1,35 cost · Giảm DEF diện rộng kéo dài là điểm mạnh thật, nhưng 5 cost đắt và nhiều debuffer rẻ hơn, mạnh hơn đã thay thế vai trò này · Usage raid rất thấp, cao nhất Perorodzilla 0,14% · UE1 là mốc dừng, chỉ giữ khi cần giảm DEF diện rộng giá rẻ về tài nguyên',
 'Kotori':'Support đạn vàng slot Striker: EX 4 cost dời tối đa 4 đồng đội tới vị trí chọn kèm khiên bằng 334% sức hồi trong 13 giây, Basic kèm gear gây 697% sát thương hình quạt với số đòn gấp đôi · Đất dụng rõ nhất là Geburah, cao nhất 2,08% đội top ở giáp gốc và 2,03% ở giáp vàng, ngoài đó gần như không ai dùng · Giá trị nằm ở dời đội tránh đòn và gom vị trí, nhưng cost 4 cùng khiên ngắn khiến em chỉ hợp tình huống cần di chuyển gấp · UE1 là mốc dừng, không cần dồn thêm cho một vai trò ngách',
 'Shimiko':'Support đạn đỏ slot Special: EX 3 cost dựng vật che chắn và tăng DEF đồng đội quanh nó thêm 26,2% trong 30 giây, Basic kèm gear cấp khiên 226% sức hồi cho hai người thấp máu nhất và tăng tốc đánh 33,6% · Raid gần như không có đất, cao nhất chỉ 0,01% đội top ở Drum Crab và Perorodzilla · Bộ kit phòng thủ nghe đầy đủ nhưng chiếm slot Special, khiên và DEF không đổi được thành sát thương hay buff tấn công cho đội · UE1 là mốc dừng, chỉ nâng khi thích nhân vật hoặc cần che chắn ở màn thường',
 'Haruna':'Dealer đạn xanh slot Striker: EX 3 cost bắn xuyên đường thẳng 887%, địch phía sau giảm dần sát thương, Basic gây 380% lên một địch và Sub tăng ATK 19,1% khi đứng yên · Đất dụng rất hẹp, cao nhất Perorodzilla 0,43% đội top, Geburah giáp gốc 0,25% · EX rẻ và hợp địch xếp hàng, nhưng hệ số không còn nổi bật, đứng yên mới có buff nên dễ mất hiệu quả khi phải né đòn · UE1 là mốc dừng, giữ vai trò dự phòng đạn xanh thay vì đầu tư sâu',
 'Hoshino':'Tank đạn vàng giáp vàng: EX 4 cost gây 697% hình quạt, đẩy lùi và choáng địch 1,4 giây, dùng EX còn nhận khiên 205% sức hồi; HP dưới 30% thì hồi theo thời gian, gear cho kích hoạt tối đa 2 lần · Ngách thật ở Perorodzilla 5,27% đội top và Hod 3,88%, Geburah giáp đỏ 1,26% · Em trụ tốt và khống chế được, nhưng sát thương cùng khả năng giữ đội không còn áp đảo các tank mới hơn · UE1 là mốc dừng hợp lý nếu cần tank cho hai raid trên',
 'Izuna':'Dealer đạn xanh slot Striker: EX 3 cost dời tới vị trí chọn, tăng tốc đánh 52,1% trong 30 giây và ATK 38,3%; cứ 6 đòn thường Basic nổ 845% diện tròn · Đất dụng cực rõ ở Drum Crab với 62,68% đội top dùng, trong khi raid khác cao nhất chỉ 0,5% ở Geburah giáp gốc · Nhịp đánh nhanh biến Basic thành nguồn sát thương chính, nhưng ngoài Drum Crab em gần như mất đất vì kit phụ thuộc đánh thường liên tục · Không đầu tư UE, giữ 3★ là đủ cho ngách của em',
 'Shun (Small)':'Dealer đạn đỏ slot Striker: EX 5 cost gây 803% lên một địch và bỏ qua 44% DEF, Basic kèm gear gây 346% cũng bỏ qua 44% DEF; sau EX ATK giảm 21,7% rồi tăng 65,7% ở pha sau · Raid gần như không dùng, cao nhất Drum Crab 0,04% đội top · Xuyên DEF nghe hợp boss trâu nhưng cost 5 đắt, nhịp tăng giảm ATK khó canh và hệ số tổng thể không đủ cạnh tranh · Không đầu tư UE, giữ 3★ và chỉ dùng khi thích nhân vật',
 'Kirino':'Support đạn đỏ slot Striker: EX 3 cost gây 540% diện tròn, tạo khói 20 giây giảm chính xác địch 30%; Basic kèm gear đánh địch xa nhất 338%, giảm chính xác 48,9% và nảy sang địch gần · Raid gần như không có đất, cao nhất Nightmare Train 0,04% đội top · Giảm chính xác và giảm hồi máu địch là hiệu ứng ngách, không giúp đội gây thêm sát thương nên khó giành slot Striker trong raid · Không đầu tư UE, giữ 3★ cho màn thường hoặc sưu tầm',
 'Nonomi':'Dealer đạn vàng slot Striker: EX 5 cost gây 821% hình quạt, Basic kèm gear tăng ATK 42,4% và chính xác 36,7% trong 20 giây, Sub gây thêm 12,8% lên địch cỡ lớn · Đất dụng rất thấp, cao nhất Hod 0,08% đội top và Nightmare Train 0,06% · Dọn địch đông ở màn thường ổn, nhưng EX đắt, hệ số vừa và không có giảm DEF hay buff đội nên raid gần như bỏ qua · Không đầu tư UE, giữ 3★ là đủ',
 'Mimori':'Support đạn xanh slot Striker: EX 3 cost dời tối đa 5 đồng đội tới vị trí chọn và tăng tốc đánh 28% trong 40 giây; Basic kèm gear hồi máu theo thời gian, tăng tốc đánh 20,4% và có thể nảy thêm đồng đội · Ngách lớn ở Geburah: 28,72% đội top ở giáp vàng, 25,57% ở giáp đỏ và 22,81% ở giáp gốc, ngoài đó gần như không dùng · Dời cả đội kèm tăng tốc đánh giải quyết đúng bài toán vị trí của Geburah, nhưng giá trị rơi mạnh ở raid khác · Không đầu tư UE, giữ 3★ vẫn làm tốt việc của em',
 'Airi (Band)':'Dealer đạn đỏ slot Striker: EX chỉ 2 cost tăng hiệu quả đạn đỏ 182% và nhận Sugar Rush 30 giây, cứ 12 đòn thường Basic gây 1.349% lên một địch; trong Sugar Rush còn có cơ hội giảm kháng sát thương chí mạng địch 24,4% · Đất dụng thấp, cao nhất Nightmare Train 0,36% đội top và Hieronymus 0,18% · EX rẻ giúp tự buff gần như liên tục, nhưng phải đánh thường đủ nhịp mới có sát thương lớn nên boss đổi pha hoặc khống chế sẽ làm hụt · Không đầu tư UE, giữ 3★',
 'Shiroko':'Dealer đạn đỏ slot Striker: EX 2 cost gây 760% lên một địch, Basic kèm gear gây 551% diện tròn mỗi 25 giây, đòn thường có cơ hội tăng tốc đánh 57,4% · Raid gần như không dùng, cao nhất Nightmare Train 0,13% đội top · Kit đơn giản, cost rẻ và dễ dùng đầu game, nhưng không giảm DEF, không buff đội và hệ số đã bị nhiều dealer đạn đỏ mới vượt qua · Không đầu tư UE, giữ 3★ cho màn thường và sưu tầm',
 'Asuna':'Dealer đạn xanh slot Striker: EX 2 cost lao về phía trước, tăng né tránh 43,4% lúc lao, tốc đánh 57,3% trong 30 giây và thêm 38,3% từ Sub; Basic kèm gear gây 511%, nhân tối đa 1,5 lần khi mục tiêu thấp máu · Đất dụng thấp, cao nhất Drum Crab 0,21% đội top, các raid khác quanh 0,03% · Nhịp đánh nhanh và EX rẻ là điểm mạnh, nhưng sát thương phụ thuộc đánh thường, lao lên trước cũng dễ vào vùng nguy hiểm · Không đầu tư UE, giữ 3★ là đủ',
 'Sena':'Support slot Special đạn xanh theo dạng T.S.: EX 4 cost triển khai xe cứu thương chiến thuật trong 50 giây, Basic mỗi 40 giây tăng 31,9% ATK cho đồng đội có ATK cao nhất trong 30 giây và Sub tăng 17,3% ATK cho mọi đồng đội · Đất dụng raid rất hẹp, cao nhất chỉ Perorodzilla 0,07% đội top dùng, các raid còn lại quanh 0,01% · Buff ATK diện rộng nghe ổn nhưng phải chiếm slot Special và chờ xe triển khai, thua các buffer gọn hơn nên gần như không có chỗ trong đội raid hiện tại · Giữ 3★, không đầu tư UE',
 'Juri':'Support slot Special đạn đỏ: EX 3 cost dịch chuyển tối đa 4 địch trong vùng tròn tới vị trí chọn, gắn độc 112% sát thương mỗi 4 giây trong 20 giây, Basic giảm 34,4% tốc đánh của địch ATK cao nhất và Sub tăng 17,3% HP tối đa cho cả đội · Đất dụng raid gần như không có, KAITEN giáp tím, Nightmare Train và Geburah giáp đỏ đều chỉ 0,01% đội top dùng · Gom và dời địch chỉ hữu ích ở màn đông quái cần kiểm soát vị trí, còn đánh boss thì độc và giảm tốc đánh không bù nổi một slot Special · Giữ 3★, không đầu tư UE',
 'Hare':'Support slot Special đạn đỏ: EX 4 cost gây 435% sát thương vùng tròn kèm choáng 3,5 giây, Basic giảm 50,7% hiệu quả nhận hồi máu của 1 địch, có gear thì giảm tới 67,6% trong 25 giây, Sub tăng 17,3% né tránh cho cả đội · Đất dụng raid rất thấp, cao nhất Hod 0,07% đội top dùng, còn lại chỉ khoảng 0,01% · Choáng và chặn hồi máu là ngách kiểm soát, nhưng hệ số EX thấp và slot Special thường cần buff hoặc hồi máu trực tiếp hơn nên hiếm khi được chọn · Giữ 3★, không đầu tư UE',
 'Mashiro':'Dealer slot Special đạn đỏ: EX 3 cost gây 664% sát thương lên 1 địch, 75% cơ hội gây thêm 716%, Basic gây 286% sát thương vùng tròn và Sub tăng 17,3% chính xác cho mọi đồng đội, gear còn cường hoá EX kế tiếp · Đất dụng rõ nhất ở Geburah giáp đỏ với 3,25% đội top dùng, Geburah giáp vàng 0,56%, các raid khác dưới 0,1% · Đây là ngách thật chứ không phải trụ cột: EX rẻ và dồn một mục tiêu tốt khi cần thêm sát thương đạn đỏ ở slot Special, nhưng phụ thuộc cơ hội nổ thêm và thua dealer chính · Giữ 3★, không đầu tư UE',
 'Renge':'Dealer đạn tím: EX 3 cost gây 501,5% sát thương vùng quạt kèm thiêu đốt 27,6% mỗi 4 giây trong 20 giây, Basic tăng 37,6% ATK khi có nhiệt huyết, gear nâng lên 41% và giúp EX bỏ qua 35% DEF mục tiêu trong trạng thái đó · Đất dụng raid gần như không có, cao nhất Nightmare Train và Perorodzilla cùng 0,03% đội top dùng · Kit tự buff và xuyên DEF nghe hợp boss giáp tím nhưng hệ số chưa đủ, lại phải chờ chu kỳ nhiệt huyết nên bị các dealer đạn tím ổn định hơn bỏ xa · Giữ 3★, không đầu tư UE',
 'Mina':'Support đạn đỏ đứng Striker: EX 3 cost gây 593% sát thương lên 1 địch và giảm 30,2% ATK, né tránh cùng chính xác của mục tiêu trong 50 giây, Basic sau mỗi 8 đòn thường gây 423% sát thương và tăng mạnh theo số debuff trên địch, tối đa 1.693% khi có từ 5 debuff · Đất dụng raid thấp, cao nhất Geburah giáp đỏ 0,21% đội top dùng · Giảm chỉ số địch kéo dài là điểm riêng, nhưng muốn Basic đau phải có đội gắn nhiều debuff trước, điều kiện quá kén so với hiệu quả nhận lại · Giữ 3★, không đầu tư UE',
 'Rumi':'Healer đạn đỏ: EX 4 cost ném cơm chiên hồi HP nảy tối đa 4 đồng đội, mục tiêu đầu và cuối hồi 223% sức hồi kèm xoá 1 debuff, hai mục tiêu giữa hồi 156%, Sub còn cho hồi máu theo thời gian 3,3% sức hồi mỗi 4 giây trong 60 giây · Đất dụng raid có ngách nhỏ ở Perorodzilla 2,35% đội top dùng, Geburah giáp đỏ 0,2% và Hieronymus 0,15% · Hồi máu nhiều mục tiêu kèm xoá debuff là lý do em còn xuất hiện, nhưng lượng hồi chưa áp đảo và vị trí nảy khó kiểm soát nên chỉ là lựa chọn dự phòng · Giữ 3★, không đầu tư UE',
 'Ichika':'Dealer đạn tím: EX 6 cost gây 1.380% sát thương vùng quạt, Basic mỗi 30 giây tăng 63,1% hiệu quả đạn tím trong 25 giây và Sub gây thêm 4,4% sát thương lên địch không núp sau vật che chắn · Đất dụng raid gần như không có, cao nhất Nightmare Train 0,02% đội top dùng, các raid còn lại khoảng 0,01% · EX đắt mà hệ số chỉ ở mức vừa, tự buff hiệu quả đạn tím cũng không cứu được nhịp ra chiêu chậm, nên thua rõ các dealer đạn tím cùng vai trò · Giữ 3★, không đầu tư UE',
 'Megu':'Dealer đạn đỏ: EX 5 cost gây 619% sát thương vùng quạt, tăng 19,2% ATK và bỏ qua thời gian chờ đòn thường trong 30 giây, Basic tạo vùng gây 34,1% sát thương mỗi giây trong 10 giây, Sub tự hồi HP khi địch bị đánh đủ 50 lần · Đất dụng raid rất thấp, cao nhất Nightmare Train 0,07% và Hieronymus 0,06% đội top dùng · Đánh thường liên tục và vùng sát thương hợp màn đông quái hơn boss, nhưng EX đắt, hệ số thấp và không có buff cho đội nên raid gần như không dùng · Giữ 3★, không đầu tư UE',
 'Kotori (Cheer Squad)':'Dealer đạn đỏ kiêm buff phụ: EX 3 cost gây 390% sát thương vùng quạt và đẩy lùi địch gần, Basic cứ khi đồng đội dùng EX đủ 5 lần thì tăng 21,8% tỉ lệ chí mạng cho đồng đội trong vùng tròn trong 30 giây, Sub tự tăng ATK tối đa 5 tầng khi buff được áp · Đất dụng raid thấp, cao nhất Nightmare Train 0,14% đội top dùng · Buff chí mạng theo nhịp EX của đội là ý tưởng hay, nhưng phải chờ tích đủ 5 lần, vùng buff cố định và sát thương bản thân thấp nên không cạnh tranh nổi slot Striker · Giữ 3★, không đầu tư UE',
 'Haruna (Track)':'Healer slot Special đạn tím: EX 3 cost dời tối đa 4 đồng đội trong vùng tròn tới vị trí chọn và hồi HP bằng 119% chỉ số hồi máu, Basic gây 306% sát thương lên tối đa 6 địch kèm giảm 11% DEF, gear nâng thành 362% và giảm 15% DEF, Sub tăng 17,3% ATK cả đội · Đất dụng raid rất thấp, cao nhất Geburah giáp vàng và Perorodzilla cùng 0,06% đội top dùng · Dời đội kèm hồi máu chỉ thật sự lời ở màn cần đổi vị trí, còn lượng hồi và giảm DEF đều nhỏ nên slot Special thường nhường cho buffer mạnh hơn · Giữ 3★, không đầu tư UE',
 'Wakamo (Swimsuit)':'Dealer đạn vàng: EX 5 cost gây 1.074% sát thương lên 1 địch, đòn cuối choáng 4,1 giây kèm đẩy lùi; Basic tích 3 cấp tăng ATK tới 99% nhưng tăng sát thương nhận vào, gear nâng ATK lên 135%, ở cấp 3 mọi đòn đều chắc chắn chí mạng, Sub gây thêm 98,1% sát thương lên địch dưới 30% HP · Đất dụng tập trung rõ ở Hod với 64,09% đội top dùng, raid khác đều dưới 0,1% · Chuyên gia Hod nhờ khống chế lâu và dồn sát thương cuối trận; ngoài Hod hầu như không có đất, càng đánh càng mỏng nên phải canh hồi máu · Giữ 3★, không đầu tư UE'
 };
 if(typeof WHY==='object')for(const k in W)if(!WHY[k])WHY[k]=W[k];}
// ===== pkgJ (01/01/2027): "Vì sao mạnh" đợt 2 — last 48 students (Akane (Bunny) -> Izumi
// (New Year)); with đợt 1 (pkgI) every student on the page now has a WHY.
// Kit numbers at max level from data/skills.js (24/12/2026), usage shares from data/usage.js
// (29/12/2026); all 48 sit at UE 0 on the page, so the UE line names the UE2 Passive+ instead.
// No source names on the page face (web clean). Fill-only, never overwrites.
{const W={
 'Akane (Bunny)':'Support đạn xanh slot Special: EX 3 cost đặt mìn tồn tại 90 giây, địch vào phạm vi là nổ 667% sát thương, Basic mỗi 30 giây gây 411% vùng tròn và Sub tăng 24,2% ATK cho mọi đồng đội đạn xanh · Đất dụng raid rất hẹp, cao nhất Geburah giáp gốc 0,45% đội top dùng, Perorodzilla 0,14% · Buff đạn xanh thường trực nghe hay nhưng không kèm giảm DEF hay hồi cost, mìn lại phụ thuộc địch tự bước vào nên thua các support đạn xanh đời mới · Trang không đặt mốc UE; UE2 mở Passive+ cộng 659 ATK, chỉ nâng khi đã quyết dùng lâu dài',
 'Izumi':'Dealer đạn đỏ tự hồi máu: EX 3 cost hồi HP bằng 254% sức hồi và tăng 38,4% tốc đánh trong 21 giây, Basic có 20% cơ hội sau đòn thường gây 523% sát thương một địch, trang bị yêu thích nâng đòn phụ đó lên 820% · Đất dụng raid thấp, cao nhất Drum Crab 0,41% đội top dùng · Tự trụ tốt nhưng sát thương phụ thuộc tỉ lệ kích hoạt và hệ số không đủ tranh suất dealer đạn đỏ ở raid hiện tại · Trang không đặt mốc UE; UE2 mở Passive+ cộng 1.900 sức hồi, chỉ đáng khi thích dùng dọn màn thường',
 'Junko (New Year)':'Dealer đạn xanh rẻ cost: EX chỉ 2 cost gây 653% sát thương vùng tròn, cứ 21 đòn thường Basic bồi 760% lên một địch và mỗi lần dùng Basic hay EX lại tăng 19,9% tỉ lệ chí mạng trong 20 giây · Đất dụng raid gần như không có, cao nhất Perorodzilla 0,07% đội top dùng · EX rẻ và đều tay nhưng hệ số thấp, không có buff hay giảm DEF để giữ suất trước dealer đạn xanh mới · Trang không đặt mốc UE; UE2 mở Passive+ cộng 2.660 tốc đánh, chỉ nâng nếu thích dùng',
 'Kaho':'Dealer đạn xanh dồn một mục tiêu: EX 5 cost gây 1.415% sát thương lên một địch, Basic mỗi 50 giây tăng 39,7% ATK trong 40 giây, trang bị yêu thích cho buff đó ngay từ đầu trận và nâng lên 45,5%, Sub gây thêm 10,4% sát thương khi buff còn hiệu lực · Đất dụng raid gần như không có, cao nhất Geburah giáp gốc 0,04% đội top dùng · Hệ số EX không tệ nhưng đắt 5 cost và nhịp buff chậm, thua dealer đạn xanh hiện tại cả sát thương lẫn tiện ích · Trang không đặt mốc UE; UE2 mở Passive+ cộng 557 ATK, không gấp',
 'Hifumi (Swimsuit)':'Dealer đạn vàng slot Special cưỡi xe: EX 10 cost triển khai Crusadie trong 50 giây kèm thêm 36,8% ATK của Hifumi, Basic mỗi 25 giây gây 302% vùng tròn, trang bị yêu thích đổi thành 3 vùng tròn, Sub tăng 17,3% tốc đánh cho cả đội · Đất dụng raid rất thấp, cao nhất Nightmare Train 0,06% đội top dùng · Xe triệu hồi vui mắt nhưng EX quá đắt, sát thương và buff tốc đánh đều không đủ bù một suất Special ở raid · Trang không đặt mốc UE; UE2 mở Passive+ cộng 630 ATK, chỉ nâng vì thích nhân vật',
 'Nodoka':'Support đạn đỏ slot Special chuyên chính xác: EX 3 cost tăng 47,9% chính xác cho đồng đội trong vùng tròn 30 giây, Basic mỗi 25 giây gây 421% và giảm 33,7% né tránh của một địch, Sub tăng 17,3% chính xác cả đội · Đất dụng raid gần như không có, chỉ Geburah giáp đỏ 0,01% đội top dùng · Chính xác chỉ thật sự cần ở vài cơ chế né tránh riêng, còn lại buff này không đổi thành sát thương hay sống sót nên rất khó giữ suất · Trang không đặt mốc UE; UE2 mở Passive+ cộng 304 chính xác, không gấp',
 'Shigure':'Dealer đạn đỏ diện rộng: EX 5 cost gây 681% sát thương hình chữ nhật kèm thiêu đốt 83,1% mỗi 4 giây trong 20 giây, Basic mỗi 60 giây tăng 50,2% ATK cho đồng đội ATK cao nhất nhưng giảm 27,5% chính xác của họ, trang bị yêu thích giảm mức phạt chính xác xuống còn 9,3% · Đất dụng raid gần như không có, cao nhất Nightmare Train và Geburah giáp đỏ cùng 0,03% đội top dùng · Buff ATK kèm phạt chính xác là đánh đổi khó chịu, EX đắt mà hệ số không nổi bật · Trang không đặt mốc UE; UE2 mở Passive+ cộng 591 ATK, chỉ nâng khi thích dùng',
 'Serika (New Year)':'Support đạn vàng slot Special: EX 3 cost gây 395% sát thương vành khuyên và giảm 27,7% Crit DMG của địch trong 30 giây, Basic mỗi 40 giây tăng 16,4% ATK cho đồng đội trong vùng tròn, Sub tăng 17,3% kháng sát thương chí mạng cả đội · Đất dụng raid thấp, cao nhất Nightmare Train 0,14% đội top dùng · Kit thiên về giảm sát thương nhận vào, hữu ích khi đội hay chết vì chí mạng nhưng buff ATK nhỏ và không có giảm DEF nên ít đất ở raid đua điểm · Trang không đặt mốc UE; UE2 mở Passive+ cộng 470 ATK, không gấp',
 'Hiyori':'Support đạn đỏ slot Special giảm DEF theo đội Arius: EX 3 cost gây 331% và giảm 30,1% DEF một địch trong 30 giây, đủ 3 học sinh Arius thì giảm tới 51,6%, Basic mỗi 40 giây bồi 409% kèm giảm thêm 10% DEF, Sub tăng 17,3% ATK cả đội · Đất dụng raid có ngách nhỏ, Hieronymus 1,98% và Nightmare Train 1,85% đội top dùng · Giảm DEF mức cao khi đủ đội Arius là điểm bán thật, nhưng bị khóa vào đội hình Arius nên ngoài ngách đó vẫn thua support giảm DEF phổ thông · Trang không đặt mốc UE; UE2 mở Passive+ cộng 3.800 Crit DMG, cân nhắc khi hay xếp đội Arius',
 'Saori':'Dealer đạn đỏ chắc chắn chí mạng: EX 4 cost gây 1.275% sát thương chắc chắn chí mạng lên một địch, Basic mỗi 25 giây tăng 24,8% Crit DMG rồi bồi 334% cũng chắc chắn chí mạng, Sub tăng tới 73,4% ATK khi đủ 4 học sinh Arius trong đội · Đất dụng raid có ngách nhỏ, Hieronymus 2,37% và Nightmare Train 2,1% đội top dùng · Chí mạng bảo đảm cho sát thương ổn định, nhưng phải đủ đội Arius mới đạt trần ATK, ngoài đội đó hệ số thua dealer đạn đỏ đời mới · Trang không đặt mốc UE; UE2 mở Passive+ cộng 2.660 tốc đánh, cân nhắc khi hay dùng đội Arius',
 'Umika':'Dealer đạn xanh triệu hồi pháo hoa: EX 3 cost gọi bệ phóng pháo hoa tồn tại 50 giây, tối đa 5 bệ cùng lúc, cứ 10 đòn thường Basic tăng ATK cho bản thân và ra lệnh mọi bệ khai hỏa, trang bị yêu thích cộng thêm 30,4% hiệu quả đạn xanh cho các bệ · Đất dụng raid gần như không có, cao nhất Nightmare Train 0,03% đội top dùng · Sát thương dồn vào vật triệu hồi cần thời gian dựng đội hình, raid đua điểm không chờ được nhịp đó · Trang không đặt mốc UE; UE2 mở Passive+ cộng 618 ATK, chỉ nâng vì thích cơ chế pháo hoa',
 'Saya':'Dealer đạn đỏ slot Special đánh vùng kéo dài: EX 6 cost tạo vùng tròn gây 239% sát thương mỗi giây trong 8 giây, Basic mỗi 20 giây giảm 12,1% tỉ lệ chí mạng của địch trong vùng kèm độc 69,3% mỗi 4 giây, Sub tăng 17,3% tỉ lệ chí mạng cả đội · Đất dụng raid gần như không có, cao nhất chỉ 0,01% đội top dùng · EX đắt 6 cost mà địch phải đứng yên trong vùng mới ăn đủ sát thương, boss raid hiếm khi cho điều kiện đó · Trang không đặt mốc UE; UE2 mở Passive+ cộng 443 ATK, không gấp',
 'Karin':'Dealer đạn vàng slot Special chuyên bắn địch khổng lồ: EX 4 cost gây 1.099% sát thương lên một địch, địch cực lớn nhận thêm 625%, trang bị yêu thích mở rộng phần sát thương cộng thêm đó sang cả địch cỡ lớn và cho Basic choáng chắc chắn 3,1 giây, Sub tăng 17,3% ATK cả đội · Đất dụng raid có ngách rất rõ, Geburah giáp vàng tới 57,06% đội top dùng · Đây là em giữ suất nhờ đúng cơ chế địch lớn, ngoài boss cỡ lớn và cực lớn thì hệ số trở lại bình thường · Trang không đặt mốc UE; UE2 mở Passive+ cộng 630 ATK, cân nhắc nếu hay đánh Geburah giáp vàng',
 'Misaki':'Dealer đạn đỏ đánh vùng kéo dài: EX 5 cost tạo 7 vùng tròn gây 14,3% sát thương mỗi 4 giây trong 48 giây, Basic mỗi 50 giây tăng 37,1% ATK trong 40 giây, trang bị yêu thích nâng buff lên 50,6% kèm 652 xuyên giáp, Sub gây thêm tới 10,3% sát thương tùy số hiệu ứng bất lợi trên địch · Đất dụng raid có ngách nhỏ, Hieronymus 1,16% đội top dùng · Sát thương trải mỏng theo thời gian và địch phải đứng trong vùng, đua điểm raid khó tận dụng hết · Trang không đặt mốc UE; UE2 mở Passive+ cộng 1.252 ATK, chỉ nâng khi thích dùng',
 'Moe':'Dealer đạn vàng slot Special khống chế diện rộng: EX 4 cost gây 489% sát thương hình chữ nhật kèm thiêu đốt 66,2% mỗi 4 giây, Basic mỗi 40 giây gây 160% lên tối đa 5 địch và choáng 1,6 giây, trang bị yêu thích kéo choáng lên 2,2 giây, Sub tăng 17,3% ATK cả đội · Đất dụng raid gần như không có, cao nhất Geburah giáp vàng 0,07% đội top dùng · Choáng diện rộng hợp dọn màn thường hơn raid, boss raid thường kháng khống chế nên giá trị rơi mạnh · Trang không đặt mốc UE; UE2 mở Passive+ cộng 454 ATK, không gấp',
 'Serika (Swimsuit)':'Dealer đạn xanh slot Special: EX 6 cost gây 1.210% sát thương vùng tròn, Basic mỗi 35 giây bồi 187% vùng tròn, Sub tăng 17,3% Crit DMG cho cả đội · Đất dụng raid thấp, cao nhất Geburah giáp gốc 0,76% đội top dùng, Perorodzilla 0,24% · Hệ số EX cao nhưng đắt 6 cost và không kèm giảm DEF hay buff riêng, thua dealer đạn xanh slot Special đời mới · Trang không đặt mốc UE; UE2 mở Passive+ cộng 721 ATK, chỉ nâng khi thích dùng',
 'Yukari':'Dealer đạn tím tích lời khấn nguyện: EX 7 cost gây 302% vùng tròn rồi tiêu lời khấn nguyện theo bội số 10, mỗi 10 lớp cộng 223% sát thương chí mạng chắc chắn, Basic mỗi 40 giây nhận 20 lớp và tăng 19,7% ATK, đồng đội tiêu cost cũng giúp tích lớp · Đất dụng raid gần như không có, cao nhất Nightmare Train 0,02% đội top dùng · Trần sát thương khi đủ 50 lớp không thấp nhưng EX quá đắt và cần thời gian tích, raid đua điểm không chờ được · Trang không đặt mốc UE; UE2 mở Passive+ cộng 586 ATK, chỉ nâng vì thích cơ chế',
 'Tsubaki (Guide)':'Support đạn vàng slot Special dựng vùng buff: EX 6 cost tạo vùng tròn 45 giây, đồng đội đứng trong vùng tăng 70,7% ATK, Basic mỗi 45 giây hồi HP cho đồng đội ít máu nhất và tăng kháng chí mạng cho họ, Sub tăng 17,3% ATK cả đội · Đất dụng raid gần như không có, cao nhất chỉ 0,01% đội top dùng · Buff ATK trong vùng nghe lớn nhưng đội phải đứng yên trong vùng và EX đắt 6 cost, support buff trực tiếp lên dealer vẫn gọn và mạnh hơn · Trang không đặt mốc UE; UE2 mở Passive+ cộng 1.337 sức hồi, không gấp',
 'Shiroko (Cycling)':'Dealer đạn xanh kèm giảm ATK địch: EX 4 cost gây 690% sát thương vùng tròn và giảm 50% ATK của địch trong 10 giây, Basic mỗi 40 giây gây 369% đường thẳng, Sub gây thêm 7,3% sát thương lên địch đang dính hiệu ứng bất lợi · Đất dụng raid có ngách nhỏ, Perorodzilla 4,06% đội top dùng · Giảm ATK địch giúp đội trụ qua đòn đau của boss, nhưng sát thương thuần thua dealer đạn xanh mới nên chỉ vào đội khi cần thêm sống sót · Trang không đặt mốc UE; UE2 mở Passive+ cộng 2.660 tốc đánh, cân nhắc khi hay đánh Perorodzilla',
 'Aris':'Dealer đạn xanh nạp năng lượng: EX 6 cost gây 591% sát thương đường thẳng, nạp cấp 1 nhân 1,5 lần, nạp đầy cấp 2 nhân 2 lần rồi đặt lại nạp, Basic mỗi 25 giây tăng 32,3% tỉ lệ chí mạng và tăng 1 cấp nạp, trang bị yêu thích cho sẵn 1 cấp nạp từ đầu trận · Đất dụng raid có ngách thật, Perorodzilla 15,14% đội top dùng · EX nạp đầy hệ số rất cao nhưng phải chờ Basic nạp đủ cấp mới bấm đáng, nhịp chậm khiến ngoài Perorodzilla khó giữ suất · Trang không đặt mốc UE; UE2 mở Passive+ cộng 960 ATK, cân nhắc nếu hay dùng ở Perorodzilla',
 'Chihiro':'Dealer đạn vàng slot Special chuyên choáng giáp vàng: EX chỉ 3 cost gây 412% sát thương lên một địch, địch giáp vàng bị choáng tới 7,5 giây, Basic mỗi 30 giây giảm 32,2% ATK của địch ATK cao nhất, Sub tăng 17,3% sức khống chế cả đội · Đất dụng raid có ngách rất rõ, Hod tới 42,02% đội top dùng · Giá trị nằm ở choáng dài đúng giáp vàng chứ không phải sát thương, gặp boss giáp vàng cần khống chế là em có suất, ngoài ra rất khó dùng · Trang không đặt mốc UE; UE2 mở Passive+ cộng 3.800 Crit DMG, cân nhắc nếu hay đánh Hod',
 'Nagusa':'Dealer đạn tím đánh địch còn nhiều máu: EX 4 cost gây 540% sát thương lên một địch, HP mục tiêu càng cao sát thương càng nhân lên tối đa 3 lần, cứ 12 đòn thường Basic tăng 57,8% hiệu quả đạn tím trong 21 giây, Sub tăng 57,4% tỉ lệ chí mạng khi dùng EX · Đất dụng raid gần như không có, cao nhất Drum Crab 0,03% đội top dùng · EX mạnh nhất ngay đầu trận rồi yếu dần khi boss mất máu, nhịp đó không hợp raid cần sát thương đều cả trận · Trang không đặt mốc UE; UE2 mở Passive+ cộng 3.800 Crit DMG, chỉ nâng khi thích dùng',
 'Koyuki':'Dealer đạn xanh ném bom ngẫu nhiên: EX 4 cost ném 1 trong 3 loại bom gây 398% đến 444% sát thương vùng tròn kèm tăng ATK bản thân tùy loại bom, Basic mỗi 30 giây gây 385% lên một địch và nảy sang tối đa 2 địch gần đó · Đất dụng raid gần như không có, cao nhất Perorodzilla 0,08% đội top dùng · Bom ngẫu nhiên làm sát thương thất thường, hệ số cũng không đủ cao để bù rủi ro ở raid đua điểm · Trang không đặt mốc UE; UE2 mở Passive+ cộng 792 ATK, chỉ nâng vì thích nhân vật',
 'Utaha (Cheer Squad)':'Dealer đạn xanh nâng cấp pháo: EX 5 cost nâng cấp Thundergun trong 90 giây, pháo gây 146% sát thương và đổi điều kiện kích hoạt Basic, Basic thường mỗi 30 giây gây 315% lên một địch, Sub gây thêm 9,7% sát thương lên địch đang dính hiệu ứng bất lợi · Đất dụng raid gần như không có, cao nhất chỉ 0,01% đội top dùng · Cần thời gian dựng pháo mới đạt sức mạnh, sát thương trần vẫn thua dealer đạn xanh hiện tại · Trang không đặt mốc UE; UE2 mở Passive+ cộng 2.660 tốc đánh, không gấp',
 'Izumi (Swimsuit)':'Support đạn đỏ khống chế bằng dừa: EX 4 cost ném dừa gây 532% sát thương và choáng 3,1 giây, dừa nảy sang tối đa 5 địch gần đó, Basic mỗi 35 giây tăng 38,4% ATK bản thân, trang bị yêu thích nâng lên 60,2%, đòn thường còn có 10% cơ hội choáng mục tiêu · Đất dụng raid thấp, cao nhất Hod 0,34% đội top dùng · Choáng nảy nhiều mục tiêu hợp dọn màn, boss raid kháng khống chế nên giá trị chính còn lại chỉ là sát thương vừa phải · Trang không đặt mốc UE; UE2 mở Passive+ cộng 950 Stability, không gấp',
 'Tsurugi (Swimsuit)':'Dealer đạn xanh đổi dạng đánh thường: EX 3 cost đổi dạng 30 giây, đòn thường đánh 2 lần và gây thêm 167% sát thương, Basic mỗi 35 giây gây 362% lên một địch và tăng 31,9% tốc đánh trong 30 giây · Đất dụng raid gần như không có, cao nhất Nightmare Train 0,03% đội top dùng · Sát thương dồn vào đòn thường trong cửa sổ đổi dạng, hệ số tổng vẫn thua dealer đạn xanh hiện tại · Trang không đặt mốc UE; UE2 mở Passive+ cộng 7.710 HP tối đa, chỉ nâng khi thích dùng',
 'Fubuki':'Dealer đạn vàng chuyên choáng: EX 4 cost tăng 69,4% ATK bản thân trong 46 giây, khi đạn còn 3 viên trở xuống Basic tiêu hết đạn gây 361% sát thương và choáng 2,5 giây, Sub tăng 33,5% ATK trong 10 giây mỗi khi đồng đội dùng EX · Đất dụng raid có ngách rất rõ, Hod tới 53,75% đội top dùng · Choáng đều đặn theo nhịp nạp đạn là lý do em giữ suất ở Hod, ngoài cơ chế cần khống chế đó sát thương thuần không nổi bật · Trang không đặt mốc UE; UE2 mở Passive+ cộng 190 tỉ lệ chí mạng, cân nhắc nếu hay đánh Hod',
 'Michiru':'Dealer đạn xanh theo đội Nhẫn thuật: EX 5 cost bắn pháo hoa gây 803% sát thương lên địch đầu tiên kèm thiêu đốt 194% mỗi 4 giây, Basic mỗi 30 giây tăng 40,6% ATK, trang bị yêu thích và Sub cộng thêm sức mạnh cho mỗi học sinh Câu lạc bộ Nghiên cứu Nhẫn thuật khác trong đội, tối đa 3 em · Đất dụng raid gần như không có, cao nhất Nightmare Train 0,02% đội top dùng · Trần sức mạnh khóa vào đội Nhẫn thuật, ngoài đội đó EX đắt mà hệ số chỉ ở mức trung bình · Trang không đặt mốc UE; UE2 mở Passive+ cộng 630 ATK, chỉ nâng khi xếp đội Nhẫn thuật',
 'Renge (Swimsuit)':'Dealer đạn tím tự buff: EX 3 cost gây 540% sát thương lên một địch, tiêu 1 cộng dồn áp lực nước thì cộng thêm 108%, Basic ngay đầu trận và mỗi 40 giây tăng 23,7% sát thương EX cùng 31,3% Crit DMG trong 33 giây, Sub tăng 65% hiệu quả đạn tím trong 16 giây sau EX · Đất dụng raid gần như không có, cao nhất Nightmare Train 0,05% đội top dùng · Tự buff đầy đủ nhưng hệ số EX thấp, thua dealer đạn tím đời mới cả khi buff còn hiệu lực · Trang không đặt mốc UE; UE2 mở Passive+ cộng 696 ATK, không gấp',
 'Cherino (Hot Spring)':'Dealer đạn đỏ slot Special cưỡi xe: EX 6 cost triển khai Purginator No. 1 trong 50 giây kèm thêm 17,1% ATK của Cherino, Basic mỗi 15 giây gây 259% vùng tròn, trang bị yêu thích thêm vùng sát thương kéo dài, Sub tăng 17,3% Crit DMG cả đội · Đất dụng raid gần như không có, cao nhất Geburah giáp đỏ 0,02% đội top dùng · Xe triệu hồi cần thời gian mới hoàn vốn 6 cost, sát thương và buff đều không đủ giữ suất Special ở raid · Trang không đặt mốc UE; UE2 mở Passive+ cộng 454 ATK, chỉ nâng vì thích nhân vật',
 'Saya (Casual)':'Dealer đạn vàng slot Special đánh vùng kéo dài: EX 5 cost tạo vùng chữ nhật gây 75,9% sát thương mỗi giây trong 20 giây, Basic mỗi 30 giây gây 389% vùng tròn, trang bị yêu thích thêm độc, Sub tăng 17,3% Crit DMG cả đội · Đất dụng raid thấp, cao nhất Geburah giáp vàng 0,69% đội top dùng · Địch phải đứng yên trong vùng mới ăn đủ sát thương, boss di chuyển là mất phần lớn giá trị EX · Trang không đặt mốc UE; UE2 mở Passive+ cộng 950 Stability, không gấp',
 'Azusa (Swimsuit)':'Dealer đạn xanh kèm lạnh giá: EX 5 cost gây 847% sát thương lên một địch và gắn lạnh giá 650% mỗi 4 giây trong 20 giây, Basic mỗi 35 giây tăng 40% Crit DMG trong 30 giây, mọi sát thương có 30% cơ hội giảm 15,3% DEF mục tiêu · Đất dụng raid thấp, cao nhất Geburah giáp gốc 0,34% đội top dùng · Tổng hệ số EX cộng lạnh giá không thấp, nhưng EX đắt và giảm DEF theo tỉ lệ kích hoạt nên thiếu ổn định trước dealer đạn xanh mới · Trang không đặt mốc UE; UE2 mở Passive+ cộng 482 ATK, chỉ nâng khi thích dùng',
 'Hina (Swimsuit)':'Dealer đạn đỏ rẻ cost đánh quạt: EX 3 cost gây 441% sát thương lên tối đa 5 địch trong vùng quạt và mỗi lần dùng EX tăng 16,5% ATK tới hết trận, cộng dồn tối đa 5 lần, Basic mỗi 20 giây gây 226% kèm choáng 2 giây, trang bị yêu thích nâng Basic lên 472% · Đất dụng raid có ngách nhỏ, Nightmare Train 1,25% đội top dùng · ATK cộng dồn theo số lần EX giúp cuối trận mạnh dần, nhưng khởi đầu yếu và hệ số EX thấp nên khó đua điểm raid · Trang không đặt mốc UE; UE2 mở Passive+ cộng 27 sức khống chế, cân nhắc khi hay đánh Nightmare Train',
 'Iori (Swimsuit)':'Dealer đạn đỏ kèm lạnh giá: EX 4 cost gây 880% sát thương vùng tròn, Basic mỗi 25 giây gây 297% lên một địch kèm lạnh giá 66,3% mỗi 4 giây, trang bị yêu thích thêm buff 24,8% ATK, mọi sát thương còn có 25% cơ hội gắn lạnh giá · Đất dụng raid thấp, cao nhất Hieronymus 0,7% và Nightmare Train 0,69% đội top dùng · Kit đều tay nhưng không có giảm DEF hay buff đội, hệ số thua dealer đạn đỏ hiện tại · Trang không đặt mốc UE; UE2 mở Passive+ cộng 801 ATK, chỉ nâng khi thích dùng',
 'Karin (Bunny)':'Dealer đạn xanh xuyên DEF: EX 7 cost gây 521% sát thương vùng quạt và bỏ qua 48% DEF của địch, Basic mỗi 25 giây gây 192% vùng tròn bỏ qua 32% DEF, trang bị yêu thích nâng Basic lên 262% bỏ qua 44% DEF kèm buff hiệu quả đạn xanh · Đất dụng raid có ngách nhỏ, Perorodzilla 1,28% đội top dùng · Xuyên DEF nghe mạnh trước boss giáp dày, nhưng EX quá đắt 7 cost và hệ số gốc thấp nên phần xuyên không bù nổi · Trang không đặt mốc UE; UE2 mở Passive+ cộng 785 ATK, cân nhắc khi hay đánh Perorodzilla',
 'Mari (Track)':'Healer đạn xanh slot Striker: EX 3 cost hồi HP bằng 318% sức hồi cho đồng đội quanh Mari, Basic mỗi 45 giây hồi cho bản thân và đồng đội DEF cao nhất kèm tăng 24,1% DEF cho cả hai, mục tiêu dưới 30% HP được hồi thêm 171% sức hồi · Đất dụng raid thấp, cao nhất Hieronymus 0,44% đội top dùng · Hồi máu vùng quanh mình buộc đội đứng gần nhau, healer slot Special vẫn gọn hơn nên em chỉ vào đội khi cần thêm sống sót ở tuyến trước · Trang không đặt mốc UE; UE2 mở Passive+ cộng 380 DEF, không gấp',
 'Misaka Mikoto':'Dealer đạn vàng bắn đường thẳng: EX 3 cost gây 1.034% sát thương lên địch trên một đường thẳng, Basic mỗi 50 giây gây 228% vùng tròn kèm điện giật 157% mỗi 4 giây trong 40 giây và tăng 21,4% ATK bản thân · Đất dụng raid gần như không có, cao nhất Hod 0,09% đội top dùng · Hệ số EX theo cost không tệ nhưng Basic hồi quá chậm và không có buff hay giảm DEF, thua dealer đạn vàng hiện tại · Trang không đặt mốc UE; UE2 mở Passive+ cộng 550 ATK, chỉ nâng vì thích nhân vật collab',
 'Shokuhou Misaki':'Support đạn đỏ gây hỗn loạn: EX 5 cost gây 1.468% sát thương lên địch được chọn và 2 địch gần nhất kèm hỗn loạn 7 giây, Basic mỗi 30 giây gây 604% vùng tròn, mỗi lần EX gây hỗn loạn lại tăng 36,7% DEF và né tránh bản thân · Đất dụng raid thấp, cao nhất Hod 0,21% đội top dùng · Hệ số EX cao bất thường cho support nhưng hỗn loạn ít giá trị trước boss raid, đắt 5 cost mà không buff hay giảm DEF cho đội · Trang không đặt mốc UE; UE2 mở Passive+ cộng 288 ATK, chỉ nâng vì thích nhân vật collab',
 'Kirara':'Dealer đạn tím đổi dạng: EX 4 cost đổi dạng 40 giây, gây thêm 28,9% sát thương bổ sung và tăng 51,4% ATK, Basic mỗi 30 giây gây 744% lên một địch, trang bị yêu thích gắn phát hiện điểm yếu để đồng đội đánh vào gây thêm sát thương theo ATK của Kirara · Đất dụng raid gần như không có, cao nhất chỉ 0,01% đội top dùng · Kit cần cửa sổ đổi dạng và đồng đội đánh nhanh mới phát huy, trần sát thương vẫn thua dealer đạn tím đời mới · Trang không đặt mốc UE; UE2 mở Passive+ cộng 3.800 Crit DMG, không gấp',
 'Subaru':'Dealer đạn xanh bắn tự động toàn phần: EX 4 cost chuyển chế độ bắn 10 giây, đòn thường gây 25,2% sát thương 4 lần và tăng 17,9% ATK, tích đủ 3 cộng dồn băng đạn thì đòn thường chắc chắn chí mạng, Sub trong chế độ này tăng thêm 31,9% ATK · Đất dụng raid thấp, cao nhất Drum Crab 0,15% đội top dùng · Sát thương dồn trong cửa sổ 10 giây và cần tích cộng dồn trước, nhịp dựng lâu khiến raid đua điểm khó tận dụng · Trang không đặt mốc UE; UE2 mở Passive+ cộng 3.800 Crit DMG, chỉ nâng khi thích dùng',
 'Shun (Swimsuit)':'Dealer đạn tím rút lại thẻ EX: EX 3 cost gây 1.195% sát thương lên một địch, nhận nụ hoa 9 giây và rút lại thẻ EX ngay, nụ hoa lớn lên mỗi 3 giây và lần EX tiếp theo tăng thêm 18,6% sát thương gây ra theo giai đoạn nụ hoa, Basic mỗi 40 giây bồi 711% · Đất dụng raid thấp, cao nhất Geburah giáp đỏ 0,17% đội top dùng · Hệ số EX theo cost rất cao, nhưng phải canh thời điểm nụ hoa và chiếm tay bài liên tục, đội raid hiện tại vẫn ưu tiên dealer ổn định hơn · Trang không đặt mốc UE; UE2 mở Passive+ cộng 49,4% hiệu quả đạn tím, cân nhắc nếu thích nhịp chơi rút thẻ',
 'Shunling (Swimsuit)':'Dealer đạn tím sinh cost đầu trận: Basic sinh 0,71 cost cho mỗi học sinh đồng đội được triển khai, tối đa tính 6 em, EX 5 cost gây 1.462% sát thương lên một địch nhưng mỗi lần dùng EX sau đó giảm 290% sát thương, cộng dồn tối đa 3 lần, Sub tăng 78,8% hiệu quả đạn tím khi dùng EX · Đất dụng raid rất rõ, KAITEN giáp gốc 47,51%, Goz giáp gốc 40,73% và Shiro & Kuro giáp tím 33,89% đội top dùng · Cost đầu trận cộng EX đầu tiên hệ số cao là gói mở màn mạnh, càng về cuối trận EX càng yếu nên giá trị nằm ở những giây đầu · Trang không đặt mốc UE; UE2 mở Passive+ cộng 988 ATK, cân nhắc nếu hay đánh các boss trên',
 'Hibiki (Cheer Squad)':'Dealer đạn đỏ sát thương kéo dài theo khoảng cách: EX 7 cost gây 140% vùng tròn kèm cổ vũ cuồng nhiệt 47,9% mỗi 4 giây trong 120 giây, Basic mỗi 40 giây tăng 22,5% ATK cho bản thân và đồng đội ATK cao nhất, Sub gây thêm sát thương nhân hệ số tới 2 lần khi địch ở xa · Đất dụng raid gần như không có, cao nhất chỉ 0,01% đội top dùng · EX quá đắt 7 cost, sát thương trải dài 120 giây không hợp raid đua điểm và phụ thuộc khoảng cách đứng · Trang không đặt mốc UE; UE2 mở Passive+ cộng 1.503 ATK nhưng giảm 11,2% Crit DMG, không gấp',
 'Mashiro (Swimsuit)':'Dealer đạn xanh slot Special giảm né tránh: EX 4 cost giảm 39,1% né tránh của một địch trong 30 giây đồng thời gây 1.025% sát thương lên địch đó, Basic mỗi 30 giây tăng 36% Crit DMG cho đồng đội ATK cao nhất, trang bị yêu thích cho EX chí mạng chắc chắn trong 25 giây sau Basic, Sub tăng 17,3% chính xác cả đội · Đất dụng raid có ngách nhỏ, Geburah giáp gốc 3,28% đội top dùng · Vừa gây sát thương vừa buff Crit DMG cho dealer chính là gói gọn, nhưng ngoài boss cần giảm né tránh vẫn thua support slot Special phổ thông · Trang không đặt mốc UE; UE2 mở Passive+ cộng 726 ATK, cân nhắc khi hay đánh Geburah',
 'Hatsune Miku':'Support đạn đỏ slot Special hồi máu và buff chí mạng: EX 5 cost hồi HP bằng 144% sức hồi cho đồng đội trong vùng tròn và triệu hồi bản thân tại tâm vùng 26 giây, Basic mỗi 30 giây tăng 37,7% tỉ lệ chí mạng cho đồng đội trong vùng, Sub tăng 17,3% hiệu quả nhận hồi máu cả đội · Đất dụng raid gần như không có, cao nhất chỉ 0,01% đội top dùng · Buff chí mạng theo vùng buộc đội đứng tụ lại, support buff trực tiếp lên dealer vẫn mạnh và gọn hơn · Trang không đặt mốc UE; UE2 mở Passive+ cộng 1.340 sức hồi, chỉ nâng vì thích nhân vật collab',
 'Hanae (Christmas)':'Healer đạn xanh slot Special hồi máu theo thời gian: EX 5 cost cấp phước lành đêm thánh cho đồng đội trong vùng tròn, cộng dồn tối đa 15 tầng tới hết trận, kèm hồi máu theo thời gian 60 giây, Basic mỗi 35 giây tăng 43,2% hiệu quả nhận hồi máu cho đồng đội ít máu nhất, Sub tăng 17,3% Crit DMG cả đội · Đất dụng raid gần như không có, cao nhất chỉ 0,01% đội top dùng · Hồi máu bền bỉ hợp trận dài, nhưng raid đua điểm cần buff sát thương hoặc giảm DEF ở suất Special hơn là thêm hồi máu · Trang không đặt mốc UE; UE2 mở Passive+ cộng 1.914 sức hồi, không gấp',
 'Hinata (Swimsuit)':'Dealer đạn đỏ slot Special xuyên DEF: EX 6 cost gây 911% sát thương vùng tròn và bỏ qua 80% DEF của địch, Basic mỗi 40 giây ném bóng nước 164% nảy tối đa 6 lần cũng bỏ qua 80% DEF, Sub tăng 17,3% ATK cả đội · Đất dụng raid thấp, cao nhất Geburah giáp đỏ 0,14% đội top dùng · Xuyên 80% DEF nghe mạnh trước boss giáp dày, nhưng EX đắt 6 cost và hệ số gốc không đủ cao để phần xuyên bù lại · Trang không đặt mốc UE; UE2 mở Passive+ cộng 49,4% hiệu quả đạn đỏ, chỉ nâng khi thích dùng',
 'Izumi (New Year)':'Support đạn đỏ slot Special hồi máu và buff chí mạng: EX 5 cost hồi HP bằng 144% sức hồi cho đồng đội trong vùng tròn và triệu hồi bản thân tại tâm vùng 30 giây, Basic mỗi 30 giây ném kagami mochi tăng 37,7% tỉ lệ chí mạng cho một đồng đội và nảy sang tối đa 6 đồng đội khác, Sub tăng 17,3% hiệu quả nhận hồi máu cả đội · Đất dụng raid gần như không có, cao nhất chỉ 0,01% đội top dùng · Buff chí mạng nảy nhiều người vui mắt, nhưng support buff trực tiếp lên dealer chính vẫn cho sát thương cao và ổn định hơn · Trang không đặt mốc UE; UE2 mở Passive+ cộng 1.349 sức hồi, không gấp'
 };
 if(typeof WHY==='object')for(const k in W)if(!WHY[k])WHY[k]=W[k];}
// ===== sti1 (owner 07/12/2026): stars drawn with the game's icons. Icons/badge/rp-star.png = student grade (1-5, yellow),
// rp-star-ue.png = UE stars (blue). Like the in-game student list, a Học sinh card shows the UE stars when UE is open, otherwise
// the grade stars; the student sheet (#gstar) shows both. Runs after gridCards / openStu and only rewrites their star markup.
// A missing icon file falls back to the old ★ character.
{const SI=(f,k)=>Array.from({length:k},()=>`<img class="sti" src="Icons/badge/${f}.png" alt="" draggable="false" onerror="this.replaceWith('★')">`).join('');
 const stars=(n,sheet)=>{if(!n||!(n in OWN))return '';const u=OWN[n]||0,s=rget(n).s;
  const g=`<span class="sti-g" title="Học sinh ${s}★" aria-label="${s} sao">${SI('rp-star',s)}</span>`,
   w=u?`<span class="sti-u" title="UE ${u}★" aria-label="UE ${u} sao">${SI('rp-star-ue',u)}</span>`:'';
  return sheet?g+w:(u?w:g);};
 document.querySelectorAll('#tier .scard').forEach(el=>{const us=el.querySelector('.us');if(!us)return;
  const h=stars(fBase(NAMEOF[el.dataset.n]||''),0);if(h){us.innerHTML=h;us.classList.add('usi');}});
 const gs=document.getElementById('gstar'),gt=document.getElementById('gmt');
 if(gs&&gt){const fix=()=>{const st=gs.querySelector('.st5:not(.sti5)');if(!st)return;const h=stars(fBase(gt.textContent.trim()),1);
   if(h)st.outerHTML=`<span class="st5 sti5">${h}</span>`;};
  new MutationObserver(fix).observe(gs,{childList:true});fix();}}
// ===== inv2 (owner 08/12/2026): "Kế hoạch UE" becomes "Kế hoạch Đầu tư", in ONE compact box (owner dislikes long pages; layout
// picked by the owner from an AntiGravity mock-up): header with the Eligma box, 3 tabs UE / Skill / Gear, filter chips
// Raid sắp tới (default) / SS+ / SS / S / Tất cả, one summary line, then a short list (2 lines per student, scrolls INSIDE the box).
// Tapping a student opens a small window with everything: why she matters, raids, UE + skill + gear gaps.
// Order (owner): students of the suggested teams of the coming raids first (TA, GA, FRR: open first, then by start date;
// team = BOSSES3 team + key students + opening cards), then the other owned students of tier SS+ → S in tier order. Targets:
//  - UE: UEP[n][0] (the "UE nên lên mấy sao" table); cost from UEC. The ✓ = affordable with the Eligma typed, top of the list first.
//  - skills: Game8 priority in GROW / G2 → SKLV (3 = EX 5 / skill 10, 2 = EX 4 / 7, 1 = EX 3 / 4); a skill 10 step needs a Secret Note.
//  - gear: GROW slot priority → EQLV (T8 / T9 / T10); G2 lists slots without priority → T9. Tiers come from Roster (ba_gear, gr1).
// The Eligma box writes into the old calculator's #eli (same saving). The old UE sections (#ue rules / prices, #steps with the
// Eligma + Pyroxene calculator) move into one closed "Xem thêm" fold under the box, nothing is deleted.
{const host=document.getElementById('ue');if(host&&!document.getElementById('invest'))try{
 const now=new Date(),TIERS=[SSP,SS,S,A,BC],TNM=['SS+','SS','S','A','B–C'],FLAT=TIERS.flat().map(x=>x[0]);
 const tierOf=n=>{const i=TIERS.findIndex(g=>g.some(x=>x[0]===n));return i<0?9:i;},rank=n=>{const i=FLAT.indexOf(n);return i<0?1e4:i;};
 const own=n=>n in OWN&&rget(n).o!==0;
 const GE=(()=>{try{const g=JSON.parse(localStorage.getItem('ba_gear')||'{}');return g&&typeof g==='object'?g:{};}catch(e){return {};}})();
 const skL=(i,pr)=>{const v=SKLV[i?1:0];return v&&v[pr]||0;};
 // coming raids
 const R=[];
 try{MODES.forEach(([m])=>{const b=pick(m,now);if(b&&now<=b.E)R.push({lab:m,b});});}catch(e){}
 try{const f=pick('FRR',now,FRR);if(f&&now<=f.E)R.push({lab:'FRR',b:f});}catch(e){}
 R.sort((x,y)=>(x.b.S>now)-(y.b.S>now)||x.b.S-y.b.S);
 R.forEach(r=>{const k=r.b.k||r.b.n,B=BOSSES3.find(x=>keyOf(x)===k);
  r.st=B?[...new Set([...(B.team?[...B.team[1],...B.team[2]]:[]),...(B.k||[]),...(B.op||[])].map(fBase))]:[];});
 const raidOf={};R.forEach((r,i)=>r.st.forEach(n=>{if(own(n))(raidOf[n]=raidOf[n]||[]).push(i);}));
 const inRaid=Object.keys(raidOf).sort((a,b)=>raidOf[a][0]-raidOf[b][0]||rank(a)-rank(b));
 const rest=Object.keys(OWN).filter(n=>own(n)&&!raidOf[n]&&tierOf(n)<=2).sort((a,b)=>rank(a)-rank(b));
 // what one student still lacks
 const need=n=>{const r=rget(n),x={ue:null,sk:[],gr:[],s:r.s};
  const p=UEP[n];x.hU=!!p;if(p){const t=p[0],u=OWN[n]||0;if(t>u){let e=0,g=0;for(let k=Math.max(u,1)+1;k<=t;k++){if(UEC[k]){e+=UEC[k][0];g+=UEC[k][1];}}x.ue={t,u,e,g,s5:r.s<5};}}
  const gs=GROW[n]?GROW[n][0]:G2[n]?G2[n][0]:null;x.hS=!!gs;
  if(gs)gs.forEach((pr,i)=>{if(!pr)return;const t=skL(i,pr),c=+r.k[i]||1;if(c<t)x.sk.push({i,c,t,sn:i>0&&t>=10});});
  const gq=GROW[n]?GROW[n][1].map(([k,pr])=>[k,parseInt(String(EQLV[pr]||'T9').slice(1),10)]):G2[n]&&G2[n][1]?G2[n][1].map(k=>[k,9]):null,gv=GE[n]||[];
  x.hG=!!gq;if(gq)gq.forEach(([k,t],i)=>{const c=+gv[i]||0;if(c<t)x.gr.push({i,k,c,t});});
  return x;};
 const SKS=['EX','N','P','S'],POOL=[...inRaid,...rest].map(n=>({n,t:tierOf(n),x:need(n)}));
 const slot=g=>EQ[g.k]?EQ[g.k][0]:'Ô '+(g.i+1);
 const rname=i=>`${R[i].lab} · ${R[i].b.n}`,rwhen=r=>now>=r.b.S?`còn ${days(r.b.E-now)} ngày`:'mở '+dshort(r.b.S);
 const rtag=n=>{const r=raidOf[n];return r?`<span class="inv-rt">${rname(r[0])}${r.length>1?' +'+(r.length-1):''}</span>`:'';};
 const ueTxt=x=>`${x.ue.s5?`${x.s}★ → 5★ → `:''}${x.ue.u?`UE ${x.ue.u}★`:'Chưa UE'} → UE ${x.ue.t}★`;
 const skTxt=x=>x.sk.map(s=>`${SKS[s.i]} ${s.c} → ${s.t}`).join(' · ');
 const grTxt=x=>x.gr.map(g=>`${slot(g)} ${g.c?'T'+g.c:'–'} → T${g.t}`).join(' · ');
 const TABS=[['ue','UE (Eligma)'],['sk','Skill'],['gr','Trang bị (Gear)']],
  CHIPS=[['raid','Raid sắp tới'],['0','SS+'],['1','SS'],['2','S'],['all','Tất cả']];
 let tab='ue',flt=inRaid.length?'raid':'all';
 const eliIn=document.getElementById('eli');
 const sec=document.createElement('section');sec.className='block';sec.id='invest';
 sec.innerHTML=`<div class="card inv">
  <div class="inv-hd"><div><div class="inv-k">Schale · Phòng Tài chính</div><h2>Kế hoạch Đầu tư</h2></div>
   <label class="inv-eli"><span>Eligma đang có</span><input type="number" min="0" step="1" inputmode="numeric" aria-label="Eligma đang có"></label></div>
  <p class="inv-note"></p>
  <div class="inv-bar"><div class="inv-zone"><div class="inv-zlab">Loại đầu tư</div><div class="inv-tabs" role="tablist">${TABS.map(([k,l])=>`<button type="button" role="tab" data-tab="${k}"><span class="tlab">${l}</span></button>`).join('')}</div></div>
   <div class="inv-zone"><div class="inv-zlab">Lọc theo</div><div class="inv-chips">${CHIPS.map(([k,l])=>`<button type="button" data-f="${k}"><span class="tlab">${l}</span></button>`).join('')}</div></div></div>
  <div class="inv-list"></div><p class="inv-done"></p></div>
 <details class="inv-more"><summary>Xem thêm: bảng giá UE, quy tắc chi Eligma, thứ tự nâng và máy tính Eligma</summary></details>`;
 host.parentNode.insertBefore(sec,host);
 const more=sec.querySelector('.inv-more');more.append(host);{const st=document.getElementById('steps');if(st)more.append(st);}
 // inv3 (owner): the screen always opens at the TOP (the Kế hoạch Đầu tư box) and "Xem thêm" stays CLOSED until the visitor taps it.
 // Cause: the lobby tile links to #ue (#calc from the top bar), which now sit inside the fold; the browser then auto-opens the
 // <details> for the link target and scrolls down to "Đầu tư UE thế nào cho đúng". Only a real tap on the summary may open it.
 {let tap=false;const sm=more.querySelector('summary'),scr=sec.closest('.screen')||sec.parentNode;
  ['pointerdown','keydown'].forEach(ev=>sm.addEventListener(ev,()=>{tap=true;}));
  more.addEventListener('toggle',()=>{if(more.open&&!tap)more.open=false;tap=false;});
  const top=()=>{more.open=false;for(let e=sec;e;e=e.parentElement)if(e.scrollTop)e.scrollTop=0;window.scrollTo(0,0);};
  const go=()=>{const id=decHash(location.hash.slice(1)),t=id&&document.getElementById(id);
   if(t&&scr.contains(t))[0,60,250,600].forEach(ms=>setTimeout(top,ms));};
  window.addEventListener('hashchange',go);go();}
 const $=s=>sec.querySelector(s),eli=$('.inv-eli input');eli.value=eliIn?eliIn.value:'';
 const render=()=>{
  sec.querySelectorAll('[data-tab]').forEach(b=>{const on=b.dataset.tab===tab;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on));});
  sec.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',b.dataset.f===flt));
  const L=flt==='raid'?POOL.filter(p=>raidOf[p.n]):flt==='all'?POOL:POOL.filter(p=>p.t===+flt);
  const has=p=>tab==='ue'?!!p.x.ue:tab==='sk'?p.x.sk.length>0:p.x.gr.length>0;
  const rel=p=>tab==='ue'?p.x.hU:tab==='sk'?p.x.hS:p.x.hG;
  const todo=L.filter(has),done=L.filter(p=>!has(p)&&rel(p));
  const bud=Math.max(0,Math.round(+eli.value||0));let left=bud,ok=0;
  todo.forEach(p=>{p.fit=false;if(tab==='ue'&&!p.x.ue.s5&&left>=p.x.ue.g){p.fit=true;left-=p.x.ue.g;ok++;}});
  const lab=CHIPS.find(c=>c[0]===flt)[1];let tail='';
  if(tab==='ue')tail=`Nâng được <b>${ok}</b> bước với <b>${fmt(bud)} Eligma</b> (dấu ✓)${ok?`, dư khoảng ${fmt(left)}`:''}.`;
  else if(tab==='sk'){const sn=todo.reduce((a,p)=>a+p.x.sk.filter(s=>s.sn).length,0);tail=`<b>${todo.length}</b> em còn thiếu skill${sn?` · cần <b>${sn}</b> Secret Note`:''}.`;}
  else{const ne=todo.reduce((a,p)=>a+p.x.gr.filter(g=>!g.c).length,0);tail=`<b>${todo.length}</b> em còn thiếu gear${ne?` · <b>${ne}</b> ô chưa nhập bậc (<a href="#roster">nhập ở Roster</a>)`:''}.`;}
  $('.inv-note').innerHTML=`<b>${lab}</b> · ${L.length} em. ${tail} Bấm từng em để xem chi tiết.`;
  $('.inv-list').innerHTML=todo.length?todo.map(p=>{const x=p.x;let sub,v;
   if(tab==='ue'){sub=ueTxt(x);v=x.ue.s5?`<b class="inv-pre">Cần 5★ trước</b><small>rồi ${fmt(x.ue.e)} Eleph</small>`:`<b>${fmt(x.ue.e)} Eleph${p.fit?' <i class="ok">✓</i>':''}</b><small>~${fmt(x.ue.g)} Eligma</small>`;}
   else if(tab==='sk'){const st=x.sk.reduce((a,s)=>a+s.t-s.c,0),sn=x.sk.filter(s=>s.sn).length;sub=skTxt(x);v=`<b>+${st} bậc</b><small>${sn?sn+' Secret Note':'sách thường'}</small>`;}
   else{const ne=x.gr.filter(g=>!g.c).length;sub=grTxt(x);v=`<b>${x.gr.length} ô</b><small>${ne?ne+' ô chưa nhập':'tới T'+Math.max(...x.gr.map(g=>g.t))}</small>`;}
   return `<button type="button" class="inv-r" data-i="${POOL.indexOf(p)}">${avImg(p.n,'av-s')}<span class="inv-l"><b>${p.n}</b><small>Tier ${TNM[p.t]||'–'}${rtag(p.n)?' · '+rtag(p.n):''} · ${sub}</small></span><span class="inv-v">${v}</span></button>`;}).join('')
   :`<p class="inv-empty">Nhóm này không còn em nào thiếu ${tab==='ue'?'UE':tab==='sk'?'skill':'gear'} ✓</p>`;
  const d=$('.inv-done'),dn=done.map(p=>p.n).join(', ');d.textContent=dn?'Đạt mốc ✓: '+dn:'';d.title=dn;};
 // detail window (native <dialog>, follows the light / dark theme through CSS)
 const dlg=document.createElement('dialog');dlg.className='inv-dlg';document.body.append(dlg);
 const show=p=>{const x=p.x,L=[];
  L.push(`<li class="ue"><i>UE</i><span>${x.ue?`${ueTxt(x)} · ${fmt(x.ue.e)} Eleph (~${fmt(x.ue.g)} Eligma)`:x.hU?'Đạt mốc ✓':'Không cần UE / chưa có mốc'}</span></li>`);
  L.push(`<li class="sk"><i>Skill</i><span>${x.sk.length?x.sk.map(s=>`${SKS[s.i]} ${s.c} → <b>${s.t}</b>${s.sn?' <em>Secret Note</em>':''}`).join(' · '):x.hS?'Đạt mốc ✓':'Chưa có thứ tự ưu tiên'}</span></li>`);
  L.push(`<li class="gr"><i>Gear</i><span>${x.gr.length?x.gr.map(g=>`${slot(g)} ${g.c?'T'+g.c:'<u>chưa nhập</u>'} → <b>T${g.t}</b>`).join(' · '):x.hG?'Đạt mốc ✓':'Chưa có ô ưu tiên'}</span></li>`);
  const why=typeof WHY==='object'&&WHY[p.n]?`<p class="inv-why">${WHY[p.n]}</p>`:'';
  const rs=(raidOf[p.n]||[]).map(i=>`<span class="inv-rt">${rname(i)}</span><small>${rwhen(R[i])}</small>`).join('');
  dlg.innerHTML=`<div class="inv-dh">${avImg(p.n,'av-s')}<div><b>${p.n}</b><small>Tier ${TNM[p.t]||'–'} · ${x.s}★${OWN[p.n]?' · UE '+OWN[p.n]+'★':''}</small></div><button type="button" class="inv-x" aria-label="Đóng">×</button></div>
   ${rs?`<p class="inv-dr">Dùng cho: ${rs}</p>`:''}${why}<ul>${L.join('')}</ul>
   <div class="inv-da"><button type="button" class="inv-go" data-a="stu">Mở hồ sơ</button><a class="inv-go" href="#roster">Sửa ở Roster</a></div>`;
  dlg.querySelector('.inv-x').onclick=()=>dlg.close();
  dlg.querySelector('[data-a="stu"]').onclick=()=>{dlg.close();if(typeof openStu==='function')openStu(p.n);};
  dlg.querySelector('a.inv-go').onclick=()=>dlg.close();
  if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');};
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
 sec.addEventListener('click',e=>{const t=e.target.closest('[data-tab],[data-f],.inv-r');if(!t)return;
  if(t.dataset.tab){tab=t.dataset.tab;render();}else if(t.dataset.f){flt=t.dataset.f;render();}else{const p=POOL[+t.dataset.i];if(p)show(p);}});
 eli.addEventListener('input',()=>{if(eliIn){eliIn.value=eli.value;eliIn.dispatchEvent(new Event('input',{bubbles:true}));eliIn.dispatchEvent(new Event('change',{bubbles:true}));}render();});
 if(eliIn)eliIn.addEventListener('input',()=>{if(eli.value!==eliIn.value){eli.value=eliIn.value;render();}});
 render();}catch(e){console.warn('[inv2]',e);}}
// ===== mbx1 (owner 09/12/2026): feedback MAILBOX in the lobby corner (#lobbyCast), in the changelog speaker's spot.
// While the newest changelog is unread the speaker stays (it wobbles, as before). Once it has been read (popup closed), the
// speaker fades out and the mailbox (Icons/badge/rp-mailbox.png) slides up into its place, shakes like something is being
// rummaged inside and shows the tag "Hòm thư góp ý ở đây" for a few seconds (hover / focus shows it again). Until the mailbox has
// been opened once, it gives a small shake every 30 s while the lobby is in front. Tap = a small card: "Viết góp ý / báo lỗi"
// opens the Google Form in a new tab (the "Phiên bản trang" box is pre-filled: changelog version read + site address) and
// "Xem changelog" brings the speaker back and opens the changelog (closing it slides the mailbox back again).
// Reduced-motion devices: no slide / shake. Lobby only (owner). The hook is the one-line REPLACE above, in the changelog close().
{const cast=document.getElementById('lobbyCast'),spk=cast&&cast.querySelector('.rpn');
 if(cast&&spk&&!document.getElementById('mbx'))try{
 const FORM='https://docs.google.com/forms/d/e/1FAIpQLScOuZp-xNFAVhgRLsF4ifJQby7pBdfTfAmnxUFgzo5IJL2fdQ/viewform?usp=pp_url&entry.483045716=';
 const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const ver=()=>{let v='';try{v=localStorage.getItem('ba_clog')||'';}catch(_){}return 'v'+(v||'?')+' · '+location.host;};
 const w=document.createElement('div');w.id='mbx';w.className='mbx';w.hidden=true;
 w.innerHTML=`<button type="button" class="rpn mbx-b" aria-haspopup="dialog" aria-expanded="false" aria-label="Hòm thư góp ý" title="Hòm thư góp ý"><img src="Icons/badge/rp-mailbox.png" alt="" draggable="false"></button>
  <span class="mbx-tag" aria-hidden="true">Hòm thư góp ý ở đây</span>
  <div class="mbx-pop" role="dialog" aria-label="Hòm thư góp ý" hidden><b>Hòm thư góp ý</b>
   <p>Thấy thông tin sai, đánh giá chưa hợp lý hay có ý tưởng mới? Sensei gửi cho Schale nhé, không cần đăng nhập.</p>
   <a class="mbx-go" target="_blank" rel="noopener">Viết góp ý / báo lỗi</a><button type="button" class="mbx-cl">Xem changelog</button></div>`;
 cast.appendChild(w);
 const b=w.querySelector('.mbx-b'),pop=w.querySelector('.mbx-pop'),go=w.querySelector('.mbx-go');
 // tag / card open towards the middle of the screen, whichever corner #lobbyCast sits in
 const side=()=>{const r=b.getBoundingClientRect();w.classList.toggle('lt',r.left+r.width/2>innerWidth/2);w.classList.toggle('up',r.top+r.height/2>innerHeight/2);};
 const SH=[{transform:'rotate(0)'},{transform:'rotate(-14deg) translateY(-2px)'},{transform:'rotate(11deg)'},{transform:'rotate(-9deg) translateY(-1px)'},
  {transform:'rotate(6deg)'},{transform:'rotate(-3deg)'},{transform:'rotate(0)'}];
 const shake=n=>{if(calm()||w.hidden||b.matches(':hover'))return;b.animate(SH,{duration:700,iterations:n||1,easing:'ease-in-out'});};
 let tt=0;const tagOn=ms=>{side();w.classList.add('tag');clearTimeout(tt);if(ms)tt=setTimeout(()=>w.classList.remove('tag'),ms);},
  tagOff=()=>{clearTimeout(tt);w.classList.remove('tag');};
 const KO='ba_mbx_open';let opened=false;try{opened=localStorage.getItem(KO)==='1';}catch(_){}
 const onHome=()=>{const h=document.getElementById('home');return !!h&&h.classList.contains('on')&&!document.hidden;};
 setInterval(()=>{if(!opened&&!w.hidden&&pop.hidden&&onHome())shake(1);},30000);
 const closePop=()=>{pop.hidden=true;b.setAttribute('aria-expanded','false');};
 // mbx2: the speaker .rpn is pinned (absolute / fixed) in the corner, so the mailbox button (same class) escaped #mbx and the
 // tag stayed behind, above it. Now #mbx itself takes the speaker's spot (read while the speaker is still shown) and the
 // button sits still inside it (ui.css mbx2), so the tag always opens right next to the icon.
 const pin=()=>{if(spk.style.display==='none')return;const cs=getComputedStyle(spk);
  if(cs.position==='absolute'||cs.position==='fixed'){w.style.position=cs.position;['top','left','zIndex'].forEach(k=>w.style[k]=cs[k]);w.style.right='';w.style.bottom='';} /* pkgC: copying computed right/bottom stretched #mbx into a transparent touch blocker over the lobby student */
  else{w.style.position='';['top','right','bottom','left','zIndex'].forEach(k=>w.style[k]='');}};
 const showMbx=anim=>{pin();document.body.appendChild(w);spk.style.display='none';w.hidden=false;side(); /* opt7: cluster lives on body so the right-edge fixed spot escapes .cast overflow */if(!anim)return;
  if(calm()){tagOn(4500);return;}
  const a=w.animate([{transform:'translateY(26px)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.32,.72,0,1)'});
  a.onfinish=()=>{shake(2);tagOn(4500);};};
 // called by the changelog's close() once the newest version counts as read
 window.__clogSeen=()=>{if(calm()||spk.style.display==='none'){showMbx(true);return;}
  const a=spk.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.6)'}],{duration:220,easing:'ease-in'});a.onfinish=()=>showMbx(true);};
 b.addEventListener('click',e=>{e.stopPropagation();if(!pop.hidden)return closePop();
  go.href=FORM+encodeURIComponent(ver());tagOff();side();pop.hidden=false;b.setAttribute('aria-expanded','true');
  if(!opened){opened=true;try{localStorage.setItem(KO,'1');}catch(_){}}});
 go.addEventListener('click',()=>closePop());
 w.querySelector('.mbx-cl').addEventListener('click',e=>{e.stopPropagation();closePop();w.hidden=true;spk.style.display='';spk.click();});
 b.addEventListener('mouseenter',()=>{});b.addEventListener('mouseleave',tagOff);
 b.addEventListener('focus',()=>{if(pop.hidden)tagOn(0);});b.addEventListener('blur',tagOff);
 document.addEventListener('click',e=>{if(!w.contains(e.target))closePop();});
 addEventListener('keydown',e=>{if(e.key==='Escape')closePop();});
 addEventListener('hashchange',closePop);addEventListener('resize',side);
 // start: newest changelog still unread = keep the speaker; already read = mailbox in place (no slide on every visit)
 showMbx(false); /* pkgE (audit 01): the corner cluster shows from the start; an unread changelog is a dot on its Changelog icon, not a reason to hide Góp ý/MomoCall/Người mới */
 }catch(e){console.warn('[mbx1]',e);}}

// ===== new1 (11/12/2026): newbie roadmap (#s-new) + lobby corner cluster next to the feedback mailbox.
// Owner's design: collapsed = feedback mailbox only; the arrow expands to show changelog + roadmap icons.
// Roadmap: 3 stages, numbered steps linking to existing screens, checkboxes remembered via LS.
// Fest selector article lives in stage 1 (ticket usable until 15/12/2026 08:59 VN; after that the step
// stays as history but the deadline line hides itself).
{const openD=new Set();
 // new15: steps 1-2 carry a student strip + a dropdown button; the panel groups the named students by
 // situation with avatar + one clear reason each. Custom rows, not nm(): nm() chips carry the owner's
 // UE / not-owned badge, which is wrong advice for a brand-new account.
 const nwRow=(n,note,cls='')=>`<div class="nw-row${cls?' '+cls:''}"><span class="nw-av" data-stu="${n}" role="button" tabindex="0" title="Xem hồ sơ ${n}">${avImg(n,'nw-ava')}</span><div class="nw-rt"><b class="stu" data-stu="${n}">${n}</b>${stuBd(n)}<p class="nostu">${note}</p></div></div>`;
 const nwGrp=(label,rows,note='')=>`<div class="nw-grp"><div class="nw-glab">${label}</div>${rows}${note?`<p class="nw-gnote nostu">${note}</p>`:''}</div>`;
 const nwDrop=(st,k)=>{const open=openD.has(k);
  return `<div class="nw-strip">${st[4].strip.map(n=>`<span class="nw-mini" data-stu="${n}" role="button" tabindex="0" title="Xem hồ sơ ${n}">${avImg(n,'nw-minia')}<small>${n}</small></span>`).join('')}</div><button type="button" class="nw-drop" data-k="${k}" aria-expanded="${open}" aria-controls="nw-d-${k}"><span>Xem chi tiết từng em</span><i aria-hidden="true"></i></button><div class="nw-detail" id="nw-d-${k}"${open?'':' hidden'}>${st[4].html}</div>`;};
 const NW=[
 {n:'Mới bắt đầu',steps:[
  ['Quay lại lượt hướng dẫn, ưu tiên Aru','Lượt quay x10 hướng dẫn được quay lại tối đa 10 lần, giữ kết quả tốt nhất. Ưu tiên Aru trước, kế đến Iori; đủ DPS rồi mới xét Ako, Iroha, Hibiki. Shun chỉ thật sự đáng giữ khi ra cùng Aru.','',null,
   {strip:['Aru','Iori','Ako','Iroha','Hibiki','Shun'],html:
    nwGrp('Lấy trước',
     nwRow('Aru','Ưu tiên số 1. Đầu game đi camp gặp nhiều giáp đỏ, Aru gánh sát thương diện rộng nên qua màn nhanh.')
     +nwRow('Iori','Ưu tiên kế tiếp sau Aru, bổ sung DPS để đội đầu game đủ sát thương.'))
    +nwGrp('Đủ DPS rồi mới xét',
     nwRow('Ako','Hỗ trợ buff sát thương cho DPS chủ lực. Chỉ lấy khi đội đã có DPS đứng sân.')
     +nwRow('Iroha','Bổ trợ sát thương cho đội, cũng chỉ xét sau khi đã đủ DPS.')
     +nwRow('Hibiki','Chọn khi đội thiếu sát thương diện rộng đạn xanh.'))
    +nwGrp('Trường hợp đặc biệt',
     nwRow('Shun','Một mình Shun không phải lựa chọn ưu tiên. Chỉ thật sự mạnh khi ra cùng Aru trong một lượt x10, nhờ buff cost đầu trận giúp Aru xả chiêu sớm.'),
     'Không ra cặp Aru + Shun cũng đừng reset tài khoản săn đội hình hoàn hảo: giữ kết quả tốt nhất trong 10 lần rồi chơi tiếp.')}],
  ['Có vé chọn học sinh Fest? Chọn theo roster của bạn',(Date.now()<Date.parse('2026-12-15T08:59:00+07:00')?'Vé kỷ niệm 5 năm chọn 1 trong 13 học sinh Fest, dùng tới 08:59 sáng 15/12/2026. ':'Vé kỷ niệm 5 năm đã hết hạn dùng 15/12/2026 nên bước này chỉ còn là tham khảo, không cần đánh dấu xong. Danh sách dưới đây là của đợt vé đó; đợt vé chọn sau có thể đổi học sinh. ')+'Roster trống: Hanako (Swimsuit) hoặc Rio. Đã có đội cơ bản và hướng tới raid: Rio và Nagisa (Swimsuit) ngang hàng đầu.','',null,
   {strip:['Hanako (Swimsuit)','Rio','Nagisa (Swimsuit)','Aris (Armed)','Kei','Wakamo','Shiroko*Terror','Mika (Swimsuit)'],html:
    nwGrp('Roster còn trống',
     nwRow('Hanako (Swimsuit)','Gánh cày ải và sát thương diện rộng, giúp qua màn đầu game nhanh. Đổi lại đây là lựa chọn cày ải, không phải trụ cột raid.')
     +nwRow('Rio','Dùng ngon ngay ở 3 sao, hỗ trợ được nhiều đội. Hợp cả khi mới bắt đầu lẫn khi hướng tới raid.'))
    +nwGrp('Đã có đội cơ bản, hướng tới raid',
     nwRow('Rio','Ngang hàng đầu với Nagisa (Swimsuit) ở nhóm này, dùng được ngay không cần chờ nâng sao.')
     +nwRow('Nagisa (Swimsuit)','Ngang hàng đầu với Rio ở nhóm này, đứng hạng 1 mức sử dụng raid JP.'))
    +nwGrp('Muốn quân bài hiếm dài hạn',
     nwRow('Aris (Armed)','Ít cơ hội lấy lại, khoảng tháng 11/2027 mới rerun. Chỉ chọn khi đội cơ bản đã ổn.')
     +nwRow('Kei','Ít cơ hội lấy lại, khoảng tháng 11/2027 mới rerun. Chỉ chọn khi đội cơ bản đã ổn.'))
    +nwGrp('Không ưu tiên dùng vé',
     nwRow('Wakamo','Ít đất raid hoặc tốn UE mới phát huy, vé nên dành cho em dùng được ngay.','avoid')
     +nwRow('Shiroko*Terror','Ít đất raid hoặc tốn UE mới phát huy, vé nên dành cho em dùng được ngay.','avoid')
     +nwRow('Mika (Swimsuit)','Ít đất raid hoặc tốn UE mới phát huy, vé nên dành cho em dùng được ngay.','avoid'),
     'Chọn trùng lấy 50 Eligma + 100 Eleph chỉ đáng khi đã có đủ các em trụ cột.')}],
  ['Giữ Pyroxene, xem banner trước khi chiêu mộ','Học sinh limited lỡ đợt này phải chờ khoảng một năm. Xem ai sắp tới và ai đáng chờ trước khi tiêu đá.','#banners','Xem Banner Global'],
  ['Dựng một đội đủ vai, đúng màu đạn','Một tank, DPS chủ lực, buffer và healer. Đạn khắc giáp quyết định đội có qua màn hay không.','#tier','Xem mục Học sinh'],
  ['Nâng tập trung một đội, biết điểm dừng','Dàn trải tài nguyên cho nhiều em là sai lầm tốn kém nhất đầu game. Nâng đội chính tới mốc ổn rồi mới mở rộng.','#ue','Xem Kế hoạch Đầu tư'],
  ['Ưu tiên việc hằng ngày và sự kiện','Nhiệm vụ, sự kiện và cửa hàng đổi quà cho tài nguyên đều đặn. Đừng bỏ lỡ chỉ vì mải cày map.','#tasks','Xem Nhiệm vụ'],
  ['Đủ mạnh rồi mới xem cơ chế boss','Raid là đích đến sau khi đội cơ bản đã ổn. Vào sớm chỉ tốn lượt và nản.','#teams','Xem Cơ chế boss']]},
 {n:'Đã có đội cơ bản',steps:[
  ['Mở rộng đội theo từng màu đạn','Raid đổi giáp theo mùa. Chuẩn bị DPS cho đạn đỏ, đạn xanh, đạn vàng và đạn tím thay vì một đội dùng mọi nơi.','#tier','Xem mục Học sinh'],
  ['Kiểm tra roster, tìm chỗ hổng','Thiếu buffer hay healer ở màu đạn nào thì banner sắp tới là nơi bổ sung, không phải quay theo cảm tính.','#roster','Mở Roster'],
  ['Đầu tư chiều sâu cho trụ cột raid','Em nào dùng ở nhiều boss thì nâng trước. Mức sử dụng raid cho biết ai là trụ cột thật.','#tier','Xem mức sử dụng',null,'u'],
  ['Đọc cơ chế boss mùa này','Đội gợi ý và điểm cần tránh nằm sẵn theo từng boss, đọc trước khi vào đánh.','#teams','Xem Cơ chế boss']]},
 {n:'Đang đánh raid',steps:[
  ['Xem đội gợi ý theo boss hiện tại','Đội mẫu theo độ khó, kèm học sinh chìa khóa không thay thế được.','#teams','Xem Cơ chế boss'],
  ['Đối chiếu mức sử dụng của top JP','Ai đang được dùng thật ở độ khó cao, tránh đầu tư theo tin đồn.','#tier','Xem mức sử dụng',null,'u'],
  ['Lên kế hoạch banner dài hạn','Tính Pyroxene tới banner limited quan trọng, tránh hụt đá đúng đợt cần.','#banners','Xem Banner Global'],
  ['PvP khi đã ổn định raid','Meta PvP đổi theo mùa, chỉ nên đầu tư riêng khi đội raid đã xong.','#pvp','Xem PvP']]}];
 const tabs=document.getElementById('nwTabs'),box=document.getElementById('nwSteps'),prog=document.getElementById('nwProg');
 if(tabs&&box){let stage=LS.get('ba_new_stage',0);if(!(stage>=0&&stage<NW.length))stage=0;
  const done=LS.get('ba_new_done',{});
  /* pkgE (audit 02): the Fest ticket step expired 15/12/2026 — reference only after that,
     excluded from the required count and from hiding the lobby icon */
  const festExp=(si,i)=>si===0&&i===1&&Date.now()>Date.parse('2026-12-15T08:59:00+07:00');
  const render=()=>{tabs.innerHTML=NW.map((d,i)=>`<button type="button" role="tab" aria-selected="${i===stage}" class="nw-tab${i===stage?' on':''}" data-i="${i}"><span class="tlab">${d.n}</span></button>`).join('');
   const d=NW[stage];let dn=0,req=0;
   box.className='nw-steps nw-n'+d.steps.length;
   box.innerHTML=d.steps.map((s,i)=>{const k=stage+'-'+i,exp=festExp(stage,i),ok=!exp&&!!done[k];if(!exp){req++;if(ok)dn++;}
    return `<div class="nw-step${ok?' done':''}${s[4]?' has-drop':''}${exp?' nw-exp':''}"><span class="nw-num">${i+1}</span><div class="nw-bd"><h3>${s[0]}</h3><p>${s[1]}</p>${s[4]?nwDrop(s,k):''}${s[2]?`<a class="nw-go go" href="${s[2]}"${s[5]?` data-mode="${s[5]}"`:''}><span>${s[3]}</span></a>`:''}</div>${exp?'<span class="nw-ref">Tham khảo</span>':`<button type="button" class="nw-chk" data-k="${k}" aria-label="${ok?'Bỏ đánh dấu':'Đánh dấu'} bước ${i+1}: ${s[0]}" aria-pressed="${ok}"><img src="Icons/badge/${ok?'rp-check':'rp-recheck'}.png" alt="" draggable="false"></button>`}</div>`}).join('');
   prog.textContent=dn===req?(stage===NW.length-1?'Xong hết cả ba giai đoạn rồi, Sensei giỏi lắm.':'Xong hết giai đoạn này rồi, Sensei giỏi lắm. Sang giai đoạn tiếp theo khi sẵn sàng nhé.'):`Đã xong ${dn}/${req} bước cần làm ở giai đoạn này.`;
   tabs.querySelectorAll('.nw-tab').forEach(b=>b.onclick=()=>{stage=+b.dataset.i;LS.set('ba_new_stage',stage);render();});
   box.querySelectorAll('.nw-chk').forEach(b=>b.onclick=()=>{done[b.dataset.k]=!done[b.dataset.k];LS.set('ba_new_done',done);render();if(window.__nwSync)window.__nwSync();});
   box.querySelectorAll('.nw-drop').forEach(b=>b.onclick=()=>{const k=b.dataset.k,p=document.getElementById('nw-d-'+k),open=p.hidden;
    p.hidden=!open;b.setAttribute('aria-expanded',String(open));open?openD.add(k):openD.delete(k);});};
  render();
  /* pkgE: a step link that promises raid usage switches the Học sinh mode before jumping;
     every step link remembers the reading spot so browser Back lands back on the step */
  box.addEventListener('click',e=>{const a=e.target.closest('.nw-go');if(!a)return;
   try{sessionStorage.setItem('ba_nw_y',String(scrollY));}catch(_){}
   if(a.dataset.mode==='u'&&typeof setStuMode==='function')setStuMode('u');});
  addEventListener('hashchange',()=>{if(location.hash!=='#s-new')return;let y=null;
   try{y=sessionStorage.getItem('ba_nw_y');sessionStorage.removeItem('ba_nw_y');}catch(_){}
   if(y!==null)requestAnimationFrame(()=>requestAnimationFrame(()=>scrollTo(0,+y)));});
  box.addEventListener('keydown',e=>{const t=e.target.closest('.nw-mini,.nw-av');
   if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openStu(t.dataset.stu);}});}
 // lobby corner cluster: arrow next to the mailbox expands changelog + roadmap icons (owner 11/12/2026)
 const mbx=document.getElementById('mbx');
 if(mbx&&!document.getElementById('nwCluster')){const c=document.createElement('span');c.id='nwCluster';c.className='nw-cluster';
  c.innerHTML=`<button type="button" class="nw-arrow" aria-expanded="false" aria-label="Mở thêm: MomoCall, Changelog và lộ trình người mới" title="MomoCall · Changelog · Người mới bắt đầu từ đâu">›<span class="nw-adot"></span></button><span class="nw-more" hidden><button type="button" class="rpn nw-ic" data-act="momo" aria-label="MomoCall: tin nhắn thoại học sinh" title="MomoCall"><img src="Icons/badge/rp-momocall.png" alt="" draggable="false"><span class="nw-rdot"></span><span class="nw-lab">MomoCall</span></button><button type="button" class="rpn nw-ic" data-act="clog" aria-label="Xem changelog" title="Changelog"><img src="Icons/badge/rp-notice.png" alt="" draggable="false"><span class="nw-lab">Changelog</span></button><a class="rpn nw-ic" href="#s-new" data-act="new" aria-label="Người mới bắt đầu từ đâu" title="Người mới bắt đầu từ đâu"><img src="Icons/badge/rp-book.png" alt="" draggable="false"><span class="nw-lab">Người mới</span></a></span>`;
  const mb=mbx.querySelector('.mbx-b');if(mb&&!mb.querySelector('.nw-lab')){const l=document.createElement('span');l.className='nw-lab';l.textContent='Góp ý';mb.appendChild(l);}
  mbx.appendChild(c);
  const arrow=c.querySelector('.nw-arrow'),more=c.querySelector('.nw-more');
  const setOpen=o=>{more.hidden=!o;mbx.classList.toggle('nw-open',o);arrow.setAttribute('aria-expanded',String(o));arrow.firstChild.textContent=o?'‹':'›';LS.set('ba_corner_open',o?1:0);window.__momoSync&&window.__momoSync();};
  setOpen(LS.get('ba_corner_open',0)===1);
  // new9 (12/12/2026): all 15 steps done = hide the roadmap icon from the corner cluster
  // (secondary entry: #s-new hash still opens it; unticking any step brings the icon back)
  const book=c.querySelector('[data-act="new"]');
  /* pkgE: unread-changelog dot on the cluster icon (the speaker that used to carry it
     now always yields its spot to the cluster) */
  const clogIc=c.querySelector('[data-act="clog"]');
  if(clogIc&&!clogIc.querySelector('.nw-rdot'))clogIc.insertAdjacentHTML('beforeend','<span class="nw-rdot clog-dot"></span>');
  window.__clogSync=()=>{const spk=document.querySelector('#lobbyCast .rpn'),un=!!(spk&&spk.classList.contains('new'));
   if(clogIc){clogIc.classList.toggle('clog-new',un);
    clogIc.setAttribute('aria-label',un?'Xem changelog: có bản mới chưa đọc':'Xem changelog');}};
  window.__clogSync();
  window.__nwSync=()=>{const dn=LS.get('ba_new_done',{});let all=true;
   NW.forEach((d,si)=>d.steps.forEach((_,i)=>{if(si===0&&i===1&&Date.now()>Date.parse('2026-12-15T08:59:00+07:00'))return;if(!dn[si+'-'+i])all=false;}));
   if(book)book.style.display=all?'none':'';
   arrow.setAttribute('aria-label',all?'Mở thêm: MomoCall và Changelog':'Mở thêm: MomoCall, Changelog và lộ trình người mới');};
  window.__nwSync();
  arrow.addEventListener('click',e=>{e.stopPropagation();setOpen(more.hidden);});
  
  more.querySelector('[data-act="clog"]').addEventListener('click',e=>{e.stopPropagation();
   // new11: open changelog anchored at this icon; do not swap mailbox/speaker (that opened from the
   // mailbox spot and shifted the whole cluster after closing)
   window.__clogAnchor=e.currentTarget;
   const spk=document.querySelector('#lobbyCast .rpn');if(spk)spk.click();});}
}

/* ===== mom1+mom2 (24-25/12/2026): MomoCall - daily voicemail unlock.
   UI copied from the in-game MomoTalk window (owner video 25/12): pink header,
   navy icon rail (students / unread with red count), list | chat two columns,
   heart badge, navy bubbles with the name above. Schale DESIGN wins where they
   clash: fixed bubble width + fixed 5-line caption frame (never scale with
   text), phone shows list OR chat full-width, tokens for light/dark.
   One student messages per day (02:00 VN reset = 04:00 JST), unlocking her
   next voicemail (normal 1-2, then bond 1-3). State in ba_momo; subtitles VI
   only (data/momocall.js, lazy-loaded); audio streams from Joe's CDN. Cluster
   icon rings while unread; a collapsed cluster shows the alert on its arrow
   instead of auto-expanding (owner decision). */
(function(){
 const IDS=[['tsurugi','Tsurugi'],['hifumi','Hifumi'],['aru','Aru'],['iori','Iori'],['hina','Hina'],
  ['shiroko','Shiroko'],['hoshino','Hoshino'],['karin','Karin'],['neru','Neru'],['hasumi','Hasumi'],
  ['kayoko','Kayoko'],['mutsuki','Mutsuki'],['ayane','Ayane'],['serika','Serika'],['nonomi','Nonomi'],
  ['akane','Akane'],['yuuka','Yuuka'],['suzumi','Suzumi'],['chinatsu','Chinatsu'],['haruka','Haruka'],['asuna','Asuna']];
 const TITLES=['MomoCall 1','MomoCall 2','MomoCall gắn kết 1','MomoCall gắn kết 2','MomoCall gắn kết 3'];
 const CDN='https://ba.cdn.nimblebun.works/v2/audio/voice/jp/';
 const body=document.getElementById('momoBody');if(!body)return;
 const normS=s=>{if(!s||typeof s!=='object')s={d:'',last:'',un:{},ur:{},ld:{},all:0};
  s.un=s.un||{};s.ur=s.ur||{};s.ld=s.ld||{};return s;};
 let S=normS(LS.get('ba_momo',null));
 /* pkgD (audit 16): two tabs across the 02:00 reset - never write a stale day over
    a newer one another tab already saved; adopt the newer state instead. */
 const save=()=>{const fresh=normS(LS.get('ba_momo',null));
  if(fresh.d&&S.d&&fresh.d>S.d){S=fresh;window.__momoSync&&window.__momoSync();return;}
  LS.set('ba_momo',S);};
 const dayKey=()=>{const t=new Date(Date.now()+7*3600e3-2*3600e3);return t.toISOString().slice(0,10);};
 const total=()=>IDS.reduce((s,x)=>s+(S.un[x[0]]||0),0);
 const unreadN=()=>S.all?0:IDS.filter(x=>S.ur[x[0]]).length;
 function ensureToday(){const today=dayKey();
  const fresh=normS(LS.get('ba_momo',null));
  if(fresh.d&&fresh.d>=S.d)S=fresh; /* another tab may have unlocked today already */
  if(S.d===today)return;
  let pool=IDS.filter(x=>(S.un[x[0]]||0)<5);
  const owned=pool.filter(x=>{try{return rget(x[1]).o===1;}catch(e){return false;}});
  if(owned.length)pool=owned;
  if(pool.length>1)pool=pool.filter(x=>x[0]!==S.last);
  S.d=today;
  if(pool.length){/* deterministic pick: two stale tabs racing the reset choose the
     same student from the same base state, so one day still unlocks one student */
   const seed=today+'|'+S.last+'|'+JSON.stringify(S.un);
   let h=0;for(let i=0;i<seed.length;i++)h=(h*31+seed.charCodeAt(i))>>>0;
   const pick=pool[h%pool.length][0];
   S.un[pick]=(S.un[pick]||0)+1;S.ur[pick]=1;S.ld[pick]=today;S.last=pick;}
  save();}
 ensureToday();
 const anyUnread=()=>unreadN()>0;
 window.__momoSync=()=>{const ic=document.querySelector('#nwCluster [data-act="momo"]'),
   ar=document.querySelector('#nwCluster .nw-arrow'),more=document.querySelector('#nwCluster .nw-more');
  if(ic)ic.classList.toggle('momo-ring',anyUnread());
  if(ar)ar.classList.toggle('momo-alert',anyUnread()&&more&&more.hidden);};
 /* ---- screen ---- */
 let dataP=null,cur=null,query='',tab='all',sortBy='recent',audio=null,playing=-1,partIdx=0,typeT=null;
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const av=n=>'Avatar_Collection/'+n+'.webp';
 const fmt=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
 const opened=id=>S.all?5:(S.un[id]||0);
 function loadData(){if(window.MOMO)return Promise.resolve(window.MOMO);
  if(!dataP)dataP=new Promise((res,rej)=>{const sc=document.createElement('script');
   sc.src='data/momocall.js?d=20261225-mom3p';sc.onload=()=>res(window.MOMO);
   sc.onerror=()=>{dataP=null;sc.remove();rej(new Error('momocall load'));}; /* pkgD: a failed load must be retryable */
   document.head.appendChild(sc);});
  return dataP;}
 function stopAudio(){if(audio){try{audio.pause();}catch(e){}audio=null;}playing=-1;window.__momoVoiceHold=false;}
 let rowAnim=true;
 function shell(data){
  body.innerHTML=`<div class="momo-win${cur?' chat-open':''}">
   <div class="momo-bar"><img src="Icons/badge/rp-momo-peach.png" alt=""><b>MomoTalk</b>
    <span class="momo-bar-sub">${S.all?'Đã mở hết 105/105 cuộc':'Đã mở '+total()+'/105 cuộc · tin mới lúc 2 giờ sáng'}</span>
    <button type="button" class="momo-all" id="momoAll">${S.all?'Mở dần':'Mở hết'}</button>
    <button type="button" class="momo-x" data-act="momo-close" aria-label="Đóng MomoTalk">✕</button></div>
   <div class="momo-cols">
    <nav class="momo-rail">
     <button type="button" data-tab="all" class="${tab==='all'?'on':''}" aria-label="Tất cả học sinh"><img src="Icons/badge/rp-momo-student.png" alt=""></button>
     <button type="button" data-tab="unread" class="${tab==='unread'?'on':''}" aria-label="Tin chưa đọc${unreadN()?', '+unreadN()+' tin':''}"><img src="Icons/badge/rp-momo-chat.png" alt="">${unreadN()?`<span class="momo-rail-n" aria-hidden="true">${unreadN()}</span>`:''}</button>
    </nav>
    <div class="momo-listpane">
     <div class="momo-lhead"><b id="momoLhead">${tab==='unread'?'Tin chưa đọc ('+unreadN()+')':'Học sinh (21)'}</b>
      <div class="momo-search"><img class="ic-l" src="Icons/badge/rp-search-navy.png" alt="" aria-hidden="true"><img class="ic-d" src="Icons/badge/rp-see-more.png" alt="" aria-hidden="true"><input id="momoQ" type="search" placeholder="Tìm" aria-label="Tìm học sinh" value="${esc(query)}"></div>
      <select id="momoSort" aria-label="Sắp xếp">
       <option value="recent"${sortBy==='recent'?' selected':''}>Tin mới</option>
       <option value="name"${sortBy==='name'?' selected':''}>Tên</option>
       <option value="opened"${sortBy==='opened'?' selected':''}>Đã mở</option></select></div>
     <div class="momo-list" id="momoList"></div>
    </div>
    <div class="momo-chatpane" id="momoChat"></div>
   </div></div>`;
  document.getElementById('momoAll').onclick=()=>{S.all=S.all?0:1;save();window.__momoSync();keepFocus(()=>shell(data));};
  body.querySelectorAll('.momo-rail button').forEach(b=>b.onclick=()=>{if(tab===b.dataset.tab)return;tab=b.dataset.tab;
   body.querySelectorAll('.momo-rail button').forEach(x=>x.classList.toggle('on',x===b));
   document.getElementById('momoLhead').textContent=tab==='unread'?'Tin chưa đọc ('+unreadN()+')':'Học sinh (21)';
   keepFocus(()=>renderList(data));});
  const q=document.getElementById('momoQ');
  q.addEventListener('input',()=>{query=q.value.trim().toLowerCase();keepFocus(()=>renderList(data));});
  document.getElementById('momoSort').onchange=e=>{sortBy=e.target.value;keepFocus(()=>renderList(data));};
  renderList(data);rowAnim=false;renderChat(data);
 }
 function renderList(data){
  const today=dayKey();
  let rows=IDS.map(x=>({id:x[0],name:x[1],k:opened(x[0]),ld:S.ld[x[0]]||'',ur:!!S.ur[x[0]]&&!S.all}))
   .filter(r=>(tab==='all'||r.ur)&&r.name.toLowerCase().includes(query));
  if(sortBy==='name')rows.sort((a,b)=>a.name.localeCompare(b.name));
  else if(sortBy==='opened')rows.sort((a,b)=>b.k-a.k||b.ld.localeCompare(a.ld));
  else rows.sort((a,b)=>b.ld.localeCompare(a.ld));
  let ri=0;const row=r=>`<button type="button" class="momo-row${r.k===0?' dim':''}${cur&&cur.id===r.id?' sel':''}" data-id="${r.id}" style="animation-delay:${rowAnim?Math.min(ri++,10)*35:0}ms${rowAnim?'':';animation:none'}">
    <img loading="lazy" src="${av(r.name)}" alt="">
    <span class="momo-tx"><b>${r.name}${r.ld===today&&r.k>0?' <span class="momo-today">Hôm nay</span>':''}</b>
    <small>${r.ur?'Tin nhắn mới · '+TITLES[r.k-1]:(r.k>0?TITLES[r.k-1]:'Chưa có tin nhắn nào')}</small></span>
    ${r.ur?'<span class="momo-urb">1</span>':`<span class="momo-heart">${r.k}/5</span>`}
   </button>`;
  const todayRows=rows.filter(r=>r.ld===today&&r.k>0),rest=rows.filter(r=>!(r.ld===today&&r.k>0));
  document.getElementById('momoList').innerHTML=
   (todayRows.length?'<div class="momo-sec">Tin mới hôm nay</div>'+todayRows.map(row).join(''):'')
   +(rest.length?(tab==='all'?'<div class="momo-sec">Tất cả học sinh</div>':'')+rest.map(row).join(''):'')
   +(!rows.length?(tab==='unread'
    ?'<div class="momo-empty"><span class="momo-empty-ic"><img src="Icons/badge/rp-momo-chat.png" alt=""></span><p>Không còn tin chưa đọc.</p><small>Tin mới đến lúc 2 giờ sáng mỗi ngày.</small><button type="button" class="momo-empty-btn" id="momoToAll">Xem tất cả học sinh</button></div>'
    :'<p class="momo-none">Không tìm thấy học sinh nào.</p>'):'');
  const toAll=document.getElementById('momoToAll');
  if(toAll)toAll.onclick=()=>body.querySelector('.momo-rail button[data-tab="all"]').click();
  body.querySelectorAll('.momo-row').forEach(b=>b.onclick=()=>{
   const stu=data.find(x=>x.id===b.dataset.id);if(!stu)return;
   if(S.ur[stu.id]){delete S.ur[stu.id];save();window.__momoSync();
    const rn=document.querySelector('.momo-rail-n');if(rn){const n=unreadN();if(n)rn.textContent=n;else rn.remove();const rb=body.querySelector('[data-tab="unread"]');if(rb)rb.setAttribute('aria-label','Tin chưa đọc'+(n?', '+n+' tin':''));}
    if(tab==='unread')document.getElementById('momoLhead').textContent='Tin chưa đọc ('+unreadN()+')';}
   cur=stu;body.querySelector('.momo-win').classList.add('chat-open');keepFocus(()=>{renderList(data);renderChat(data);},matchMedia('(max-width:900px)').matches?'#momoBack':'.momo-row.sel');});
 }
 function wave(){const hs=[10,16,22,14,24,18,11,20,15,23,12,17,21,13,19,10,16,22,14,18];
  return hs.map((h,j)=>`<i style="height:${h}px;animation-delay:${j*45}ms"></i>`).join('');}
 function renderChat(data){
  const pane=document.getElementById('momoChat');if(!pane)return;
  stopAudio();
  if(!cur){pane.innerHTML='<p class="momo-pick">Chọn một học sinh.</p>';return;}
  const stu=cur,k=opened(stu.id);
  pane.innerHTML=`<div class="momo-chead"><button type="button" class="momo-back" id="momoBack" aria-label="Về danh sách">‹</button>
   <img src="${av(stu.name)}" alt=""><b>${stu.name}</b><small>đã mở ${k}/5</small></div>
   <div id="momoMsgs"><div class="momo-msg"><img src="${av(stu.name)}" alt="">
    <div><div class="momo-nm">${stu.name}</div><div class="momo-typing"><i></i><i></i><i></i></div></div></div></div>`;
  document.getElementById('momoBack').onclick=()=>{const id=cur&&cur.id;cur=null;body.querySelector('.momo-win').classList.remove('chat-open');keepFocus(()=>{renderList(data);renderChat(data);},id?'.momo-row[data-id="'+id+'"]':null);};
  clearTimeout(typeT);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  typeT=setTimeout(()=>{
   const box=document.getElementById('momoMsgs');if(!box||cur!==stu)return;
   if(k===0){keepFocus(()=>{box.innerHTML=`<div class="momo-msg"><img src="${av(stu.name)}" alt="">
     <div class="momo-bcol"><div class="momo-nm">${stu.name}</div><div class="momo-bub grey">Chưa có tin nhắn nào. Chờ ${stu.name} nhắn cho Sensei nhé.</div></div></div>`;});return;}
   keepFocus(()=>{box.innerHTML=stu.calls.map((parts,i)=>{
    if(i>=k)return `<div class="momo-msg" style="animation-delay:${i*110}ms"><img src="${av(stu.name)}" alt="">
     <div class="momo-bcol"><div class="momo-nm">${stu.name}</div><div class="momo-bub grey">${TITLES[i]} · chưa mở</div></div></div>`;
    const dur=parts.reduce((s,p)=>s+p[1],0);
    return `<div class="momo-msg" style="animation-delay:${i*110}ms"><img src="${av(stu.name)}" alt="">
     <div class="momo-bcol"><div class="momo-nm">${stu.name}</div>
     <div class="momo-bub"><div class="momo-vt">
      <button type="button" class="momo-play" data-i="${i}" aria-label="Nghe ${TITLES[i]} của ${stu.name}">▶</button>
      <div class="momo-wave" id="momoWave${i}">${wave()}</div><small>${fmt(dur)}</small></div>
      <div class="momo-pbar"><i id="momoFill${i}"></i></div>
      <small class="momo-ct">${TITLES[i]}</small>
      <div id="momoCap${i}"><div class="momo-cap momo-cap-idle">Bấm phát để nghe, phụ đề hiện ở đây.</div></div>
     </div></div></div>`;}).join('');
   box.querySelectorAll('.momo-play').forEach(b=>b.onclick=()=>toggle(stu,+b.dataset.i));});
  },reduced?0:950);
 }
 function syncPlayUI(){body.querySelectorAll('.momo-play').forEach(b=>{const i=+b.dataset.i;
  b.textContent=playing===i?'❚❚':'▶';
  const w=document.getElementById('momoWave'+i);if(w)w.classList.toggle('playing',playing===i);});}
 function toggle(stu,i){if(playing===i){stopAudio();syncPlayUI();return;}
  stopAudio();window.__momoVoiceHold=true;window.__attendantMute&&window.__attendantMute();
  playing=i;partIdx=0;syncPlayUI();playPart(stu,i);}
 function playPart(stu,i){
  const parts=stu.calls[i],part=parts[partIdx];
  const cap=document.getElementById('momoCap'+i);
  if(cap)cap.innerHTML=`<div class="momo-cap">${esc(part[2])}</div>`;
  audio=new Audio(CDN+stu.id+'/'+part[0]+'.ogg');
  const tot=parts.reduce((s,p)=>s+p[1],0),before=parts.slice(0,partIdx).reduce((s,p)=>s+p[1],0);
  audio.ontimeupdate=()=>{const f=document.getElementById('momoFill'+i);
   if(f&&audio)f.style.width=Math.min(100,(before+audio.currentTime)/tot*100)+'%';};
  audio.onended=()=>{partIdx++;
   if(partIdx<parts.length&&playing===i)playPart(stu,i);
   else{const f=document.getElementById('momoFill'+i);if(f)f.style.width='100%';stopAudio();syncPlayUI();}};
  audio.onerror=()=>{if(cap)cap.innerHTML='<div class="momo-cap">Không tải được file thoại, Sensei kiểm tra mạng rồi bấm phát lại nhé.</div>';
   stopAudio();syncPlayUI();};
  const p=audio.play();if(p&&p.catch)p.catch(()=>{stopAudio();syncPlayUI();});
 }
 const pop=document.getElementById('momoPop');
 const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const atIcon=()=>{const ic=document.querySelector('#nwCluster [data-act="momo"]'),
   B=document.getElementById('momo');if(!ic||!B)return 'scale(.06)';
  const r=ic.getBoundingClientRect(),q=B.getBoundingClientRect();
  return `translate(${Math.round(r.left+r.width/2-q.left-q.width/2)}px,${Math.round(r.top+r.height/2-q.top-q.height/2)}px) scale(.06)`;};
 let introT=0,lastFocus=null,introFocusMoved=false;
 const focusables=()=>[...pop.querySelectorAll('button:not([disabled]),input,select,a[href],[tabindex]:not([tabindex="-1"])')]
  .filter(e=>e.getClientRects().length);
 /* a11y1b: a render that deletes the focused node must not drop focus out of
    the modal. Order: same control again -> preferred (selected row / back)
    -> active rail tab -> close button. */
 function keepFocus(fn,prefer){
  const a=document.activeElement;let sel=null;
  if(a&&pop.contains(a)){
   if(a.id)sel='#'+a.id;
   else if(a.dataset&&a.dataset.tab)sel='[data-tab="'+a.dataset.tab+'"]';
   else if(a.classList.contains('momo-row'))sel='.momo-row[data-id="'+a.dataset.id+'"]';
   else if(a.classList.contains('momo-play'))sel='.momo-play[data-i="'+a.dataset.i+'"]';
   else if(a.classList.contains('momo-x'))sel='.momo-x';}
  fn();
  if(!pop.classList.contains('on'))return;
  const now=document.activeElement;
  if(now&&pop.contains(now))return;
  const vis=e=>e&&e.getClientRects().length?e:null;
  const t=vis(sel&&body.querySelector(sel))||vis(prefer&&body.querySelector(prefer))
   ||vis(body.querySelector('.momo-rail button.on'))||vis(body.querySelector('.momo-x'));
  if(t)t.focus();}
 pop.tabIndex=-1;
 document.addEventListener('focusin',e=>{if(pop.classList.contains('intro')&&e.target!==pop)introFocusMoved=true;});
 addEventListener('storage',e=>{if(e.key!=='ba_momo'||!e.newValue)return;
  try{const fresh=normS(JSON.parse(e.newValue));
   if(fresh.d>=S.d){S=fresh;window.__momoSync();
    if(pop.classList.contains('on')&&window.MOMO&&playing<0)keepFocus(()=>shell(window.MOMO));}}catch(_){}});
 function openPop(){if(pop.classList.contains('on'))return;
  lastFocus=document.activeElement;ensureToday();window.__momoSync();rowAnim=true;
  loadData().then(data=>{shell(data);pop.classList.add('on');document.body.style.overflow='hidden';
   const B=document.getElementById('momo'),X=pop.querySelector('.momo-x');
   if(calm()){if(X)X.focus();return;}
   pop.classList.add('intro');introFocusMoved=false;
   const cols=pop.querySelector('.momo-cols');if(cols)cols.inert=true;
   pop.focus(); /* a11y1b: hold focus on the dialog while the intro header covers the content */
   B.animate([{transform:atIcon()},{transform:'none'}],
    {duration:500,easing:'cubic-bezier(.32,.72,0,1)'});
   pop.animate([{backgroundColor:'rgba(15,40,70,0)'},{backgroundColor:'rgba(15,40,70,.45)'}],{duration:300});
   clearTimeout(introT);introT=setTimeout(()=>{pop.classList.remove('intro');
    const c=pop.querySelector('.momo-cols');if(c)c.inert=false;
    if(X&&!introFocusMoved)X.focus();},1500);}) /* focus() can fail while #app is still visibility:hidden at boot */
   .catch(()=>{/* pkgD: say it on screen and offer a retry, no page reload needed */
    body.innerHTML=`<div class="momo-win"><div class="momo-bar"><img src="Icons/badge/rp-momo-peach.png" alt=""><b>MomoTalk</b>
     <span class="momo-bar-sub">Không tải được dữ liệu</span>
     <button type="button" class="momo-x" data-act="momo-close" aria-label="Đóng MomoTalk">✕</button></div>
     <div class="momo-cols" style="display:block"><div class="momo-empty"><p>Không tải được dữ liệu MomoCall.</p>
     <small>Kiểm tra mạng rồi thử lại, không cần tải lại trang.</small>
     <button type="button" class="momo-empty-btn" id="momoRetry">Thử lại</button></div></div></div>`;
    pop.classList.add('on');document.body.style.overflow='hidden';
    const rb=document.getElementById('momoRetry');if(rb){rb.focus();
     rb.onclick=()=>{rb.disabled=true;rb.textContent='Đang tải…';
      loadData().then(data=>{ensureToday();shell(data);window.__momoSync();
       const X=pop.querySelector('.momo-x');if(X)X.focus();})
      .catch(()=>{rb.disabled=false;rb.textContent='Thử lại';});};}});}
 function closePop(){if(!pop.classList.contains('on'))return;stopAudio();clearTimeout(introT);
  const B=document.getElementById('momo'),end=()=>{pop.classList.remove('on','intro');
   const c=pop.querySelector('.momo-cols');if(c)c.inert=false;
   document.body.style.overflow='';window.__momoSync();
   const icon=document.querySelector('#nwCluster [data-act="momo"]');
   const back=(lastFocus&&lastFocus!==document.body&&lastFocus.isConnected
    &&lastFocus.getClientRects().length&&(lastFocus.tabIndex>=0||lastFocus.matches('button,a[href],input,select')))?lastFocus
    :(icon&&icon.getClientRects().length?icon:document.querySelector('#nwCluster .nw-arrow'));
   lastFocus=null;if(back)back.focus();};
  if(calm())return end();
  const o={duration:220,easing:'ease-in',fill:'forwards'},
   a=B.animate([{transform:'none'},{transform:atIcon()}],o);
  pop.animate([{backgroundColor:'rgba(15,40,70,.45)'},{backgroundColor:'rgba(15,40,70,0)'}],o);
  a.onfinish=()=>{B.getAnimations().concat(pop.getAnimations()).forEach(x=>x.cancel());end();};}
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-act="momo"]'))openPop();
  else if(e.target.closest('[data-act="momo-close"]')||e.target===pop)closePop();});
 addEventListener('keydown',e=>{if(!pop.classList.contains('on'))return;
  if(e.key==='Escape'){closePop();return;}
  if(e.key!=='Tab')return;
  if(pop.classList.contains('intro')){e.preventDefault();pop.focus();return;}
  const f=focusables();if(!f.length)return;
  const i=f.indexOf(document.activeElement);
  if(i===-1){e.preventDefault();(e.shiftKey?f[f.length-1]:f[0]).focus();}
  else if(e.shiftKey&&i===0){e.preventDefault();f[f.length-1].focus();}
  else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}});
 if(location.hash==='#s-momo')openPop();
 window.__momoSync();
})();

/* ===== mot1: desktop motion (19/12/2026) =====
   Pane content in by direction, pill pop, PvP expand height. 240ms tempo
   approved by Sensei from the mockup. Tab2 retired the sliding thumb: every
   single-select bar (group A tab1 + group B tab2) cross-fades its segment
   background in CSS; only the pane stagger stays here. Entrance stagger must
   skip decorative absolute layers (.bpg portrait at fixed opacity .18) and
   never animate a whole panel block (reads as a flash). */
(function(){
  var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PANES='.ttabs,.gtabs .seg,.useg,.pvtabs,#s-new .nw-tabs,#bw,#uboss,#uarm,#bf,#rfil,.inv-tabs';
  function btns(track){return Array.prototype.filter.call(track.children,function(el){return el.tagName==='BUTTON'})}
  document.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    var track=b.parentElement;
    if(!track||!track.matches(PANES))return;
    var prev=track.querySelector(':scope>button.on');
    var list=btns(track),dir=prev?(list.indexOf(b)>=list.indexOf(prev)?1:-1):1;
    requestAnimationFrame(function(){paneMotion(track,dir)});
  },true);
  function stagger(els,dir,step,cap){
    if(reduced)return;
    Array.prototype.slice.call(els,0,cap).forEach(function(el,i){
      if(!el||el.offsetParent===null&&el.getClientRects().length===0)return;
      var cs=getComputedStyle(el);
      if(cs.position==='absolute'||cs.position==='fixed'||cs.pointerEvents==='none')return;
      el.animate([
        {opacity:.92,transform:'translateX('+(dir*8)+'px)'},
        {opacity:1,transform:'translateX(0)'}
      ],{duration:260,delay:Math.min(i*step,210),easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
    });
  }
  function paneMotion(track,dir){
    if(reduced)return;
    setTimeout(function(){
      if(track.classList.contains('pvtabs')){
        var p=document.querySelector('.pvpane.on');if(p)stagger(p.children,dir,34,8);
      }else if(track.closest('#gtabs')){
        var g=document.querySelector('#gm .gpane');if(g)stagger(g.children,dir,30,8);
      }else if(track.id==='ttabs'||track.id==='stumode'||track.closest('#s-stu')){
        stagger(document.querySelectorAll('#s-stu .scard'),dir,16,18);
      }else if(track.id==='bw'){
        var bc=document.getElementById('bcard');if(bc)stagger(bc.children,dir,34,8);
      }else if(track.classList.contains('inv-tabs')){
        stagger(document.querySelectorAll('#invest .inv-r'),dir,16,10);
      }else if(track.id==='bf'||track.closest('#s-boss')||track.closest('#teams')){
        stagger(document.querySelectorAll('#teams .bxc'),dir,26,12);
      }else{
        var sec=track.closest('.screen');
        if(sec)stagger(sec.querySelectorAll('.tk,.lc,.card,.armor,.metric,.calc-row,.ls'),dir,26,10);
      }
    },30);
  }
  document.addEventListener('click',function(e){
    if(reduced)return;
    var b=e.target.closest('.sfil .fb'); /* multi-select pills only: segment bars cross-fade, no pop */
    if(!b)return;
    requestAnimationFrame(function(){
      b.classList.remove('mot-pop');void b.offsetWidth;b.classList.add('mot-pop');
      setTimeout(function(){b.classList.remove('mot-pop')},240);
    });
  },true);
  document.addEventListener('click',function(e){
    if(reduced)return;
    var b=e.target.closest('.pvmore,.pvexp');if(!b)return;
    var target=b.classList.contains('pvmore')?b.parentElement.querySelector('.pvwhy'):b.nextElementSibling;
    if(!target)return;
    var h0=target.getBoundingClientRect().height;
    requestAnimationFrame(function(){
      var h1=target.getBoundingClientRect().height;
      if(Math.abs(h1-h0)<2)return;
      target.style.overflow='hidden';
      var a=target.animate([{height:h0+'px',opacity:.55},{height:h1+'px',opacity:1}],
        {duration:280,easing:'cubic-bezier(.22,1,.36,1)'});
      a.onfinish=function(){target.style.overflow=''};
    });
  },true);
})();
