/* ===== 化かし鬼ごっこ ===== */
const W=360,H=640,TOP=58,BOT=H-10,L=10,R=W-10;
const cv=document.getElementById('cv'),c=cv.getContext('2d');
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const KAN=['','一','二','三','四','五','六','七','八','九','十','十一','十二'];
const fmt=n=>Math.floor(n).toLocaleString('ja-JP');
const rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot;
const KEY='bakashi-v1';
let save={best:{},night:{},clear:{},mute:0,runs:0,kills:0,tut:0};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o)save=Object.assign(save,o)}catch(e){}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}

/* ---------- 難易度 ---------- */
const DIFF=[{id:'nami',n:'並',sub:'まずはここから',spd:1,cnt:1,lives:4,mul:1},{id:'shura',n:'修羅',sub:'妖怪が速く、多い',spd:1.16,cnt:1.3,lives:3,mul:2.5},{id:'mugen',n:'無間',sub:'命2つ。本当に鬼',spd:1.32,cnt:1.6,lives:2,mul:5}];
const NIGHTS=12,BOSS={4:'ushi',8:'tengu',12:'shuten'};

/* ---------- 妖怪 ---------- */
// m:重さ hp kos:ぶつかりで受けるダメージの倍率
const ET={
 oni:{n:'小鬼',r:11,m:1,hp:1,spd:86,acc:260,lunge:250,look:'oni',col:'#d9483a',pts:100},
 inoshi:{n:'猪鬼',r:13,m:1.6,hp:2,spd:70,acc:200,look:'ushioni',col:'#8a4a2a',pts:150,dash:420},
 kappa:{n:'河童',r:11,m:1,hp:1,spd:70,acc:220,look:'kappa',col:'#4fa36a',pts:150,shoot:2.4},
 onibi:{n:'鬼火',r:9,m:.6,hp:1,spd:115,acc:300,look:'wisp',col:'#58b8ff',pts:120,bomb:1},
 nyudo:{n:'大入道',r:20,m:4,hp:3,spd:44,acc:120,look:'hitotsume',col:'#c9a0a0',pts:300,heavy:1},
 itachi:{n:'鎌鼬',r:9,m:.6,hp:1,spd:140,acc:420,lunge:320,look:'itachi',col:'#c9c2b0',pts:120,zig:1},
 yuki:{n:'雪女',r:11,m:1,hp:1,spd:60,acc:180,look:'yuki',col:'#dff6ff',pts:200,ice:1},
 ushi:{n:'牛鬼',r:26,m:7,hp:10,spd:62,acc:160,look:'ushioni',col:'#6a3a8a',pts:3000,dash:470,boss:1},
 tengu:{n:'大天狗',r:24,m:7,hp:10,spd:70,acc:160,look:'tengu',col:'#d9483a',pts:5000,boss:1,fly:1,dash:400},
 shuten:{n:'酒呑童子',r:28,m:9,hp:20,spd:40,acc:120,look:'shuten',col:'#b02a2a',pts:8000,boss:1},
};
const UNLOCK=[[1,'oni'],[2,'inoshi'],[3,'kappa'],[5,'onibi'],[6,'nyudo'],[7,'itachi'],[9,'yuki']];

/* ---------- 化かしの術（強化） ---------- */
const UPS={
 decoyLong:{n:'長い分身',d:'分身が長く残る（+1.5秒）',max:3},
 decoyBoom:{n:'爆ぜる分身',d:'分身が消えるとき爆発して、まわりの妖怪を倒す',max:1},
 decoyTwo:{n:'二つ身',d:'分身を2回までためておける',max:1},
 decoyCd:{n:'早化け',d:'分身の待ち時間が短くなる（-20%）',max:3},
 frost:{n:'霜の足あと',d:'分身の場所に氷が広がり、妖怪がすべる',max:1},
 lure:{n:'誘い香',d:'分身に向かう妖怪が速くなり、ぶつかりが強くなる',max:2},
 reflect:{n:'鬼火返し',d:'外れた妖怪の弾が、一度だけはね返る',max:1},
 shock:{n:'衝撃波',d:'3連鎖ごとに、まわりの妖怪をはじき飛ばす',max:1},
 combo:{n:'連鎖の灯',d:'連鎖が続く時間が長くなる',max:2},
 tail:{n:'九本目の尾',d:'命が1つ増える',max:2},
 small:{n:'小さな体',d:'狐の当たり判定が小さくなる',max:1},
 refund:{n:'霊力回収',d:'妖怪を倒すと分身の待ち時間が0.6秒縮む',max:2},
 anger:{n:'怒らせ上手',d:'妖怪が少し速くなるが、点数が1.25倍',max:2},
 hirari:{n:'ひらり',d:'妖怪をギリギリでかわすと分身の待ち時間が縮む',max:1},
};

/* ---------- 状態 ---------- */
let G=null,mode='title',last=0,shake=0,flashT=0;
const newRun=di=>{const D=DIFF[di];return{di,D,night:0,score:0,lives:D.lives,mlives:D.lives,ups:{},kills:0,best:0,maxCombo:0,t:0,fox:{x:W/2,y:H*.72,r:8.5,inv:0,vx:0,vy:0},en:[],bul:[],ice:[],pil:[],dec:[],fx:[],txt:[],combo:0,comboT:0,cd:0,charges:1,spawnQ:[],spawnT:0,nightT:0,clearT:0,hirariT:0,bossDone:false}};
const U=k=>G.ups[k]||0;
const decoyMax=()=>1+U('decoyTwo');
const decoyCdMax=()=>7*Math.pow(.8,U('decoyCd'));
const spdMul=()=>G.D.spd*(1+.08*U('anger'));
const scoreMul=()=>G.D.mul*Math.pow(1.25,U('anger'));

/* ---------- 夜の準備 ---------- */
const layoutPillars=n=>{const P=[];const pats=[[[.25,.35],[.75,.35],[.25,.7],[.75,.7]],[[.5,.3],[.2,.55],[.8,.55],[.5,.8]],[[.3,.45],[.7,.45],[.5,.65]],[[.2,.3],[.8,.3],[.5,.5],[.2,.75],[.8,.75]],[[.35,.4],[.65,.4],[.35,.72],[.65,.72]],[[.5,.42],[.25,.62],[.75,.62]]];
 const p=pats[(n-1)%pats.length];for(const [x,y] of p)P.push({x:L+(R-L)*x,y:TOP+(BOT-TOP)*y,r:15});return P};
const startNight=()=>{G.night++;G.en=[];G.bul=[];G.ice=[];G.dec=[];G.fx=[];G.pil=layoutPillars(G.night);G.nightT=0;G.clearT=0;G.combo=0;G.comboT=0;G.charges=decoyMax();G.cd=0;
 const f=G.fox;f.x=W/2;f.y=H*.8;f.inv=1.5;
 const n=G.night,boss=BOSS[n];const types=UNLOCK.filter(u=>u[0]<=n).map(u=>u[1]);
 const total=Math.round((5+n*1.9)*G.D.cnt*(boss?.55:1));G.spawnQ=[];
 for(let i=0;i<total;i++){let t=types[Math.floor(Math.random()*types.length)];if(i<3&&n<=2)t='oni';if(t==='nyudo'&&Math.random()<.5)t='oni';G.spawnQ.push(t)}
 if(n===1)G.spawnQ.splice(3,0,'inoshi');
 if(boss){spawnAt(boss,W/2,TOP+60,true);G.bossT=4}
 G.spawnT=1.2;G.banner={t:boss?`第${KAN[n]}夜　${ET[boss].n}`:`第${KAN[n]}夜`,until:performance.now()+1600};mode='play'};
const spawnAt=(k,x,y,now)=>{const T=ET[k];const e={k,x,y,vx:0,vy:0,r:T.r,m:T.m,hp:T.hp,mhp:T.hp,st:'chase',t:0,hitT:0,warn:now?0:.8,fire:rand(1,T.shoot||3),zig:Math.random()*6,fuse:0,id:Math.random()};G.en.push(e);return e};
const spawnEdge=k=>{const s=Math.floor(Math.random()*4);let x,y;if(s===0){x=rand(L+20,R-20);y=TOP+14}else if(s===1){x=rand(L+20,R-20);y=BOT-14}else if(s===2){x=L+14;y=rand(TOP+30,BOT-30)}else{x=R-14;y=rand(TOP+30,BOT-30)}
 if(hyp(x-G.fox.x,y-G.fox.y)<120){x=W-x;y=TOP+BOT-y}spawnAt(k,x,y)};

/* ---------- 入力 ---------- */
let drag=null;const keys={};
const toLogic=(px,py)=>{const r=cv.getBoundingClientRect();return[(px-r.left)/r.width*W,(py-r.top)/r.height*H]};
cv.addEventListener('pointerdown',e=>{au();if(mode!=='play')return;const [x,y]=toLogic(e.clientX,e.clientY);
 if(hyp(x-SKX,y-SKY)<38){useDecoy();return}
 if(y<TOP-6){pause();return}
 drag={id:e.pointerId,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id||mode!=='play')return;const r=cv.getBoundingClientRect(),k=W/r.width*1.3;const f=G.fox;
 f.x=clamp(f.x+(e.clientX-drag.x)*k,L+f.r,R-f.r);f.y=clamp(f.y+(e.clientY-drag.y)*k,TOP+f.r,BOT-f.r);drag.x=e.clientX;drag.y=e.clientY});
const endDrag=e=>{if(drag&&e.pointerId===drag.id)drag=null};cv.addEventListener('pointerup',endDrag);cv.addEventListener('pointercancel',endDrag);
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1;if((e.key===' '||e.key==='x')&&mode==='play'){useDecoy();e.preventDefault()}if(e.key==='p'||e.key==='Escape'){if(mode==='play')pause();else if(mode==='pause')resume()}});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});
const SKX=W-46,SKY=H-52;
const useDecoy=()=>{if(G.charges<=0)return;G.charges--;if(G.cd<=0)G.cd=decoyCdMax();const f=G.fox;G.dec.push({x:f.x,y:f.y,t:2.5+1.5*U('decoyLong'),mt:2.5+1.5*U('decoyLong')});
 if(U('frost'))G.ice.push({x:f.x,y:f.y,r:52,t:7});snd(660,.15,'triangle',.05,330);puff(f.x,f.y,'#f6ecd2',10)};

/* ---------- 効果 ---------- */
const puff=(x,y,col,n)=>{for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=rand(30,140);G.fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:rand(.3,.6),col,r:rand(1.5,3.5)})}};
const say=(x,y,t,col,big)=>G.txt.push({x,y,t,col:col||'#fff7ea',life:.9,big:!!big});
let AC=null;const au=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==='suspended')AC.resume()};
const snd=(f,d,type,v,f2)=>{if(save.mute||!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,AC.currentTime);if(f2)o.frequency.exponentialRampToValueAtTime(f2,AC.currentTime+d);g.gain.setValueAtTime(v||.04,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)};
let bonkT=0;const bonk=()=>{const n=performance.now();if(n-bonkT<50)return;bonkT=n;snd(rand(140,200),.12,'square',.04,60)};

/* ---------- ダメージと得点 ---------- */
const kill=(e,why)=>{if(e.dead)return;e.dead=true;const T=ET[e.k];G.kills++;save.kills++;
 G.combo=G.comboT>0?G.combo+1:1;G.comboT=1.8+.8*U('combo');G.maxCombo=Math.max(G.maxCombo,G.combo);
 const cm=1+.25*(G.combo-1);const pts=Math.round(T.pts*cm*scoreMul());G.score+=pts;
 say(e.x,e.y-e.r-4,G.combo>=2?`${G.combo}連鎖 +${fmt(pts)}`:`+${fmt(pts)}`,G.combo>=5?'#ffb347':G.combo>=3?'#f2c14e':'#fff7ea',G.combo>=3);
 puff(e.x,e.y,T.col,T.boss?40:14);snd(300+Math.min(12,G.combo)*60,.18,'triangle',.05,600+Math.min(12,G.combo)*90);shake=Math.max(shake,T.boss?14:4);
 if(U('refund'))G.cd=Math.max(0,G.cd-.6*U('refund'));
 if(U('shock')&&G.combo%3===0){shockwave(G.fox.x,G.fox.y)}
 if(T.bomb&&!e.boomed)explode(e);
 if(T.boss){G.bossDone=true;G.score+=Math.round(T.pts*scoreMul());say(W/2,H*.4,`${T.n}を化かした！`,'#ffb347',true);G.en.forEach(o=>{if(o!==e&&!o.dead){kill(o,'boss')}})}};
const hurt=(e,d,why)=>{if(e.dead||e.hitT>0&&why!=='boom')return;const T=ET[e.k];e.hp-=d;e.hitT=.25;bonk();
 if(e.hp<=0)kill(e,why);else{puff(e.x,e.y,'#fff7ea',5);if(T.boss){say(e.x,e.y-e.r-6,'効いた！','#ffb347');shake=Math.max(shake,6)}}};
const explode=(e)=>{e.boomed=true;const R0=62;G.fx.push({ring:1,x:e.x,y:e.y,r:R0,t:.35,col:'#58b8ff'});snd(90,.4,'sawtooth',.06,40);shake=Math.max(shake,8);
 for(const o of G.en)if(o!==e&&!o.dead&&hyp(o.x-e.x,o.y-e.y)<R0+o.r)hurt(o,2,'boom');
 const f=G.fox;if(hyp(f.x-e.x,f.y-e.y)<R0*.8)hitFox()};
const shockwave=(x,y)=>{G.fx.push({ring:1,x,y,r:110,t:.4,col:'#f2c14e'});for(const o of G.en){if(o.dead)continue;const dx=o.x-x,dy=o.y-y,d=hyp(dx,dy)||1;if(d<120){const p=380/ (o.m);o.vx+=dx/d*p;o.vy+=dy/d*p;o.flung=.5}}};
const hitFox=()=>{const f=G.fox;if(f.inv>0)return;G.lives--;f.inv=1.8;shake=14;flashT=performance.now()+180;snd(120,.4,'sawtooth',.07,50);G.combo=0;G.comboT=0;
 for(const o of G.en){const dx=o.x-f.x,dy=o.y-f.y,d=hyp(dx,dy)||1;if(d<90){o.vx+=dx/d*260;o.vy+=dy/d*260}}
 G.bul=G.bul.filter(b=>hyp(b.x-f.x,b.y-f.y)>80);
 if(G.lives<=0)gameOver()};

/* ---------- 更新 ---------- */
const targetOf=e=>{let best=G.fox,bd=hyp(G.fox.x-e.x,G.fox.y-e.y);for(const d of G.dec){const dd=hyp(d.x-e.x,d.y-e.y);if(dd<300&&dd<bd+120){best=d;bd=dd}}return best};
const isFly=e=>ET[e.k].fly&&!(e.k==='tengu'&&e.st!=='chase');
const onIce=(x,y)=>G.ice.some(i=>hyp(i.x-x,i.y-y)<i.r);
const update=dt=>{const f=G.fox;G.t+=dt;G.nightT+=dt;
 // 狐（キー操作）
 let kx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0),ky=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0);if(kx||ky){const s=(keys.shift?120:240)*dt/Math.hypot(kx,ky);f.x=clamp(f.x+kx*s,L+f.r,R-f.r);f.y=clamp(f.y+ky*s,TOP+f.r,BOT-f.r)}
 f.r=U('small')?6.5:8.5;
 for(const p of G.pil){const dx=f.x-p.x,dy=f.y-p.y,d=hyp(dx,dy)||1;if(d<p.r+f.r){f.x=p.x+dx/d*(p.r+f.r);f.y=p.y+dy/d*(p.r+f.r)}}
 if(f.inv>0)f.inv-=dt;
 // 分身
 if(G.charges<decoyMax()){G.cd-=dt;if(G.cd<=0){G.charges++;G.cd=G.charges<decoyMax()?decoyCdMax():0;snd(880,.1,'sine',.03)}}
 for(const d of G.dec){d.t-=dt;if(d.t<=0){if(U('decoyBoom')){G.fx.push({ring:1,x:d.x,y:d.y,r:70,t:.35,col:'#f2c14e'});snd(110,.35,'sawtooth',.05,50);for(const o of G.en)if(!o.dead&&hyp(o.x-d.x,o.y-d.y)<70+o.r)hurt(o,ET[o.k].boss?1:2,'boom')}puff(d.x,d.y,'#8fd860',8)}}
 G.dec=G.dec.filter(d=>d.t>0);
 G.ice.forEach(i=>i.t-=dt);G.ice=G.ice.filter(i=>i.t>0);
 if(G.comboT>0){G.comboT-=dt;if(G.comboT<=0)G.combo=0}
 // 出現
 G.spawnT-=dt;const cap=7+G.night;
 if(G.spawnT<=0&&G.spawnQ.length&&G.en.filter(e=>!e.dead).length<cap){const n=Math.min(G.spawnQ.length,1+Math.floor(Math.random()*Math.min(3,1+G.night/3)));for(let i=0;i<n;i++)spawnEdge(G.spawnQ.shift());G.spawnT=rand(2.2,3.6)/Math.sqrt(G.D.cnt)}
 // 救済：最後の1〜2体が長引いたら猪鬼が助けに来る
 if(G.nightT>35&&!BOSS[G.night]&&G.en.length&&!G.spawnQ.length){if(!G.en.some(e=>e.k==='inoshi'&&!e.dead))spawnEdge('inoshi');if(G.en.length<=2){spawnEdge('oni');spawnEdge('oni')}G.nightT=22}
 // ボスの手下
 const boss=G.en.find(e=>ET[e.k].boss&&!e.dead);
 if(boss){G.bossT-=dt;if(G.bossT<=0){G.bossT=boss.k==='ushi'?6:boss.k==='tengu'?5:5.5;const pool=boss.k==='ushi'?['oni','oni','inoshi']:boss.k==='tengu'?['inoshi','kappa','oni']:['oni','onibi','inoshi','kappa'];const n=boss.k==='ushi'?2:3;for(let i=0;i<n&&G.en.filter(e=>!e.dead).length<cap+2;i++)spawnEdge(pool[Math.floor(Math.random()*pool.length)])}}
 // 妖怪
 const sm=spdMul();
 for(const e of G.en){if(e.dead)continue;const T=ET[e.k];if(e.warn>0){e.warn-=dt;continue}e.t+=dt;if(e.hitT>0)e.hitT-=dt;if(e.flung>0)e.flung-=dt;
  const tg=targetOf(e),dx=tg.x-e.x,dy=tg.y-e.y,d=hyp(dx,dy)||1;const lureK=tg!==G.fox?1+.25*U('lure'):1;const ice=!isFly(e)&&onIce(e.x,e.y);
  let ax=0,ay=0,maxS=T.spd*sm*lureK*(ice?1.4:1),acc=T.acc*(ice?.3:1);
  if(e.k==='tengu'&&e.st==='chase'&&(e.sw=(e.sw==null?4:e.sw)-dt)>0){const want=170,k2=d>want+30?1:d<want-30?-1:0;ax=dx/d*k2+(-dy/d)*.8;ay=dy/d*k2+(dx/d)*.8;e.fire-=dt;if(e.fire<=0){e.fire=2.2;for(const o of[-.28,0,.28]){const a=Math.atan2(dy,dx)+o,s=170*sm;G.bul.push({x:e.x,y:e.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,own:e,t:0,wind:1,bounce:0})}snd(400,.2,'triangle',.04,200)}}
  else if(T.dash){ // 突進
   if(e.st==='chase'){ax=dx/d;ay=dy/d;if((d<(T.boss?260:210)||e.k==='tengu')&&e.t>1){e.st='wind';e.t=0;e.ax=dx/d;e.ay=dy/d}}
   else if(e.st==='wind'){e.vx*=.85;e.vy*=.85;const a2=Math.atan2(dy,dx),a1=Math.atan2(e.ay,e.ax);if(e.t<.3){e.ax=Math.cos(a1+(a2-a1)*.2);e.ay=Math.sin(a1+(a2-a1)*.2)}if(e.t>(T.boss?.95:.85)/Math.sqrt(G.D.spd)){e.st='dash';e.t=0;const s=T.dash*sm;e.vx=e.ax*s;e.vy=e.ay*s;snd(220,.2,'sawtooth',.03,440)}}
   else if(e.st==='dash'){if(e.t>(T.boss?1.2:1.1)){e.st='chase';e.t=0;e.sw=6}}
   else if(e.st==='stun'){e.vx*=.8;e.vy*=.8;if(e.t>(T.boss?2.2:1.2)){e.st='chase';e.t=0;e.sw=6}}
   if(e.st==='chase'){maxS=T.spd*sm*lureK}}
  else if(T.shoot||T.ice){const want=T.ice?170:130;const k2=d>want+30?1:d<want-30?-1:0;ax=dx/d*k2+(-dy/d)*.6;ay=dy/d*k2+(dx/d)*.6;
   if(T.shoot){e.fire-=dt;if(e.fire<=0&&d<330){e.fire=T.shoot*rand(.85,1.15);const s=190*sm;G.bul.push({x:e.x,y:e.y,vx:dx/d*s,vy:dy/d*s,own:e,t:0,bounce:U('reflect')});snd(520,.08,'sine',.03,300)}}
   if(T.ice){e.fire-=dt;if(e.fire<=0){e.fire=4.5;G.ice.push({x:tg.x+rand(-30,30),y:tg.y+rand(-30,30),r:48,t:8});snd(900,.2,'sine',.03,1400)}}}
  else if(e.k==='shuten'){ax=dx/d;ay=dy/d;e.fire-=dt;if(e.fire<=0){e.fire=2.6;G.bul.push({jug:1,x:e.x,y:e.y,tx:tg.x,ty:tg.y,t:0,T:1.1,own:e});snd(300,.3,'triangle',.04,150)}}
  else if(T.lunge&&e.st!=='chase'){ // 飛びかかり
   if(e.st==='aim'){e.vx*=.8;e.vy*=.8;if(e.t>.32){e.st='lunge';e.t=0;const s=T.lunge*sm;const l=hyp(e.lx-e.x,e.ly-e.y)||1;e.vx=(e.lx-e.x)/l*s;e.vy=(e.ly-e.y)/l*s}}
   else if(e.st==='lunge'){if(e.t>.42){e.st='rec';e.t=0}}
   else if(e.st==='rec'){e.vx*=.88;e.vy*=.88;if(e.t>.5){e.st='chase';e.t=0}}}
  else{ax=dx/d;ay=dy/d;if(T.zig){const z=Math.sin(e.t*7+e.zig);ax+=-dy/d*z*.9;ay+=dx/d*z*.9}
   if(T.lunge&&d<(e.k==='itachi'?95:80)&&e.t>.8){e.st='aim';e.t=0;e.lx=tg.x;e.ly=tg.y}}
  if(T.bomb&&e.fuse>0){e.fuse-=dt;if(e.fuse<=0){kill(e,'boom');continue}}
  if(T.bomb&&!e.fuse&&d<e.r+12+(tg.r||8)){e.fuse=.55}
  if(e.st!=='dash'&&e.st!=='stun'&&e.st!=='aim'&&e.st!=='lunge'&&e.st!=='rec'&&!(e.flung>0)){const al=hyp(ax,ay)||1;e.vx+=ax/al*acc*dt;e.vy+=ay/al*acc*dt;const sp=hyp(e.vx,e.vy);if(sp>maxS){const k3=ice?.995:.9;e.vx*=Math.max(maxS/sp,k3);e.vy*=Math.max(maxS/sp,k3)}}
  if(e.flung>0){e.vx*=.97;e.vy*=.97}
  e.x+=e.vx*dt;e.y+=e.vy*dt;
  // 壁
  let wall=false;if(e.x<L+e.r){e.x=L+e.r;e.vx=Math.abs(e.vx)*.4;wall=true}if(e.x>R-e.r){e.x=R-e.r;e.vx=-Math.abs(e.vx)*.4;wall=true}if(e.y<TOP+e.r){e.y=TOP+e.r;e.vy=Math.abs(e.vy)*.4;wall=true}if(e.y>BOT-e.r){e.y=BOT-e.r;e.vy=-Math.abs(e.vy)*.4;wall=true}
  if(wall&&e.st==='dash'){e.st='stun';e.t=0;hurt(e,T.boss?1:2,'wall');shake=Math.max(shake,T.boss?10:5);puff(e.x,e.y,'#cfc4d6',10)}
  else if(wall&&e.flung>0&&!T.boss)hurt(e,1,'wall');
  // 石灯籠
  if(!isFly(e))for(const p of G.pil){const px=e.x-p.x,py=e.y-p.y,pd=hyp(px,py)||1;if(pd<p.r+e.r){const nx=px/pd,ny=py/pd,vn=-(e.vx*nx+e.vy*ny);e.x=p.x+nx*(p.r+e.r);e.y=p.y+ny*(p.r+e.r);
   if(e.st==='dash'){e.st='stun';e.t=0;e.vx=nx*80;e.vy=ny*80;hurt(e,T.boss?1:2,'pillar');shake=Math.max(shake,T.boss?12:6);puff(p.x,p.y,'#cfc4d6',12);p.hit=.2}
   else if(e.st==='lunge'){hurt(e,1,'pillar');e.st='rec';e.t=0;e.vx=nx*90;e.vy=ny*90;p.hit=.2;shake=Math.max(shake,4)}
   else if(vn>(T.heavy?9999:72)*Math.max(1,sm*.9)&&!T.boss){hurt(e,1,'pillar');e.vx=nx*120;e.vy=ny*120;p.hit=.2}
   else{const vt=e.vx*-ny+e.vy*nx;e.vx=-ny*vt+nx*Math.max(0,-vn)*0;e.vy=nx*vt}}}
 }
 // 妖怪どうしのぶつかり
 const A=G.en.filter(e=>!e.dead&&e.warn<=0);
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j];if(a.dead||b.dead)continue;if(isFly(a)!==isFly(b))continue;const dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy),m=a.r+b.r;if(d>=m||d<.01)continue;
  const nx=dx/d,ny=dy/d,cl=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;const Ta=ET[a.k],Tb=ET[b.k];
  // 押し戻し
  const ov=(m-d),wa=b.m/(a.m+b.m),wb=a.m/(a.m+b.m);a.x-=nx*ov*wa;a.y-=ny*ov*wa;b.x+=nx*ov*wb;b.y+=ny*ov*wb;
  const thr=70*Math.max(1,sm*.9);
  if(cl>0){const dashA=a.st==='dash',dashB=b.st==='dash';
   const lgA=a.st==='lunge',lgB=b.st==='lunge';
   if(dashA||dashB||lgA||lgB||cl>thr||a.flung>0||b.flung>0){
    const dmgTo=(x,o,dashO)=>{const Tx=ET[x.k];if(Tx.boss)return (dashO||ET[o.k].heavy||ET[o.k].boss)?1:0;if(Tx.heavy)return dashO||ET[o.k].heavy||ET[o.k].boss||cl>200?1:0;return dashO?2:1};
    const da=dmgTo(a,b,dashB),db=dmgTo(b,a,dashA);
    if(dashA&&!Tb.boss){/* 突進は止まらない */}else if(dashA){a.st='stun';a.t=0}
    if(dashB&&!Ta.boss){}else if(dashB){b.st='stun';b.t=0}
    if(lgA){a.st='rec';a.t=0}if(lgB){b.st='rec';b.t=0}
    if(da)hurt(a,da,'bump');if(db)hurt(b,db,'bump');
    G.fx.push({spark:1,x:(a.x+b.x)/2,y:(a.y+b.y)/2,t:.18});if(Ta.bomb&&!a.fuse)a.fuse=.2;if(Tb.bomb&&!b.fuse)b.fuse=.2}
   if(!(a.st==='dash'&&!Tb.boss)&&!(b.st==='dash'&&!Ta.boss)){const jn=(1+.5)*cl/(1/a.m+1/b.m);a.vx-=jn/a.m*nx;a.vy-=jn/a.m*ny;b.vx+=jn/b.m*nx;b.vy+=jn/b.m*ny}}}
 // 弾
 for(const b of G.bul){b.t+=dt;
  if(b.jug){if(b.t>=b.T){b.dead=true;const R0=58;G.fx.push({ring:1,x:b.tx,y:b.ty,r:R0,t:.35,col:'#ff6a3d'});snd(90,.4,'sawtooth',.06,40);shake=Math.max(shake,8);for(const o of G.en)if(!o.dead&&hyp(o.x-b.tx,o.y-b.ty)<R0+o.r)hurt(o,ET[o.k].boss?1:2,'boom');if(hyp(f.x-b.tx,f.y-b.ty)<R0*.75)hitFox()}continue}
  b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.x<L||b.x>R||b.y<TOP||b.y>BOT){if(b.bounce>0){b.bounce--;if(b.x<L||b.x>R)b.vx*=-1;else b.vy*=-1;b.x=clamp(b.x,L,R);b.y=clamp(b.y,TOP,BOT);b.own=null}else b.dead=true;continue}
  for(const p of G.pil)if(hyp(b.x-p.x,b.y-p.y)<p.r){if(b.bounce>0){b.bounce--;const nx=(b.x-p.x)/p.r,ny=(b.y-p.y)/p.r,vn=b.vx*nx+b.vy*ny;b.vx-=2*vn*nx;b.vy-=2*vn*ny;b.own=null}else b.dead=true}
  if(b.dead)continue;
  for(const o of G.en){if(o.dead||o===b.own&&b.t<.6||o.warn>0)continue;if(hyp(o.x-b.x,o.y-b.y)<o.r+3){hurt(o,1,'shot');b.dead=true;break}}
  if(!b.dead&&hyp(f.x-b.x,f.y-b.y)<f.r+3){b.dead=true;hitFox()}}
 G.bul=G.bul.filter(b=>!b.dead);
 // 狐と妖怪
 for(const e of G.en){if(e.dead||e.warn>0)continue;const d=hyp(e.x-f.x,e.y-f.y);if(d<e.r+f.r-1)hitFox();
  else if(d<e.r+f.r+12&&hyp(e.vx,e.vy)>90&&!e.hir){e.hir=1;G.score+=Math.round(10*scoreMul());say(f.x,f.y-14,'ひらり','#9fd4ff');if(U('hirari'))G.cd=Math.max(0,G.cd-.8)}else if(d>e.r+f.r+40)e.hir=0}
 G.en=G.en.filter(e=>!e.dead);
 // 効果
 for(const p of G.fx){p.t-=dt;if(p.vx!=null){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.92;p.vy*=.92}}G.fx=G.fx.filter(p=>p.t>0);
 for(const t of G.txt){t.life-=dt;t.y-=22*dt}G.txt=G.txt.filter(t=>t.life>0);
 for(const p of G.pil)if(p.hit>0)p.hit-=dt;
 if(shake>0)shake=Math.max(0,shake-40*dt);
 // 夜明け
 if(mode==='play'&&!G.spawnQ.length&&!G.en.length&&(!BOSS[G.night]||G.bossDone)){G.clearT+=dt;if(G.clearT>1.2)nightClear()}};
