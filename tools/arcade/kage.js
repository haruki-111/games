/* ===== 影渡り ===== */
const KS=(()=>{
let S=null;
const LIGHT=0,SHADOW=1;
const COL=[{b:'#ffb347',e:'#ff8a3d',s:'#ffd36a'},{b:'#b48cff',e:'#7a4aa8',s:'#d0b0ff'}];
const ETY={
 drift:{hp:3,r:12,look:['oni','oni'],col:['#d9483a','#5a3a8a'],pts:100},
 spin:{hp:6,r:14,look:['chochin','skull'],col:['#f2a03a','#8a7aa8'],pts:200},
 sweep:{hp:4,r:12,look:['kasa','nue'],col:['#a83a5a','#4a3a6a'],pts:150},
 boss:{hp:120,r:30,look:['tengu','shuten'],col:['#d9483a','#4a2a6a'],pts:5000},
};
const reset=()=>{S=null};
const start=(di,D)=>{S={di,D,sp:[1,1.15,1.3][di],lives:[3,3,2][di],ml:[3,3,2][di],score:0,t:0,lv:1,lvT:0,fox:{x:W/2,y:H-110},inv:1.5,w:LIGHT,g:1,lock:0,swT:0,en:[],bul:[],shots:[],spawnT:1,fire:0,kills:0,graze:0,boss:null,bossDue:false};showBanner('一の刻',1200)};
const spawn=()=>{const r=Math.random(),w=Math.random()<.5?LIGHT:SHADOW;let k=r<.5?'drift':r<.75?'sweep':'spin';if(S.lv<2&&k==='spin')k='drift';const T=ETY[k];
 const e={k,w,x:k==='sweep'?(Math.random()<.5?-14:W+14):rand(30,W-30),y:k==='sweep'?rand(90,200):40,hp:Math.round(T.hp*(1+S.lv*.08)),r:T.r,t:0,fire:rand(.6,1.4),stopY:rand(110,240)};e.mhp=e.hp;e.vx=k==='sweep'?(e.x<0?1:-1)*70*S.sp:0;S.en.push(e)};
const spawnBoss=()=>{const T=ETY.boss;const hp=Math.round(T.hp*(1+S.lv*.12));S.boss={k:'boss',w:LIGHT,x:W/2,y:-30,hp,mhp:hp,r:T.r,t:0,fire:1.5,flip:6};S.en.push(S.boss);showBanner('主が来る',1500);snd(110,.8,'sawtooth',.05,60)};
const bullet=(e,a,v,w)=>S.bul.push({x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,w});
const hit=()=>{if(S.inv>0)return;S.lives--;S.inv=1.7;shake=12;snd(120,.45,'sawtooth',.06,50);S.bul=S.bul.filter(b=>hyp(b.x-S.fox.x,b.y-S.fox.y)>90);
 if(S.lives<=0){{S.dead=true;puff(S.fox.x,S.fox.y,'#fff7ea',26);const me=S;setTimeout(()=>{if(S===me)finish({score:S.score,stage:S.lv,cleared:false,title:'影に呑まれた',msg:`${kan(S.lv)}の刻で力尽きた`,stats:[['倒した妖怪',S.kills],['影すり',S.graze],['生きた時間',Math.floor(S.t)+'秒']]})},500)}}};
const toggle=()=>{if(!S||S.dead||S.lock>0)return;if(S.w===LIGHT&&S.g<.2){say(S.fox.x,S.fox.y-20,'影の力が足りない','#b48cff');return}
 const old=S.w;let gz=0;for(const b of S.bul)if(b.w===old&&hyp(b.x-S.fox.x,b.y-S.fox.y)<22)gz++;
 S.w=1-S.w;S.lock=.18;snd(S.w?300:600,.15,'sine',.05,S.w?150:1200);puff(S.fox.x,S.fox.y,COL[S.w].s,8,90);
 if(gz){const p=Math.round(60*gz*S.D.mul*(1+S.lv*.1));S.score+=p;S.graze+=gz;say(S.fox.x,S.fox.y-22,`影すり！ +${fmt(p)}`,'#ffb347',true)}};
const update=dt=>{if(!S||S.dead)return;S.t+=dt;S.lvT+=dt;if(S.inv>0)S.inv-=dt;if(S.lock>0)S.lock-=dt;
 if(S.lvT>=25&&!S.boss){S.lvT=0;S.lv++;if(S.lv%4===0)spawnBoss();else{showBanner(`${kan(S.lv)}の刻`,1100);snd(660,.3,'triangle',.05,990)}}
 // 影の力
 if(S.w===SHADOW){S.g-=dt/4.5;if(S.g<=0){S.g=0;S.w=LIGHT;S.lock=.3;say(S.fox.x,S.fox.y-20,'光に戻された','#ffd36a');snd(500,.2,'sine',.04,900)}}else S.g=Math.min(1,S.g+dt/3.5);
 // 出現
 if(!S.boss){S.spawnT-=dt;if(S.spawnT<=0){spawn();S.spawnT=rand(1.1,1.9)/Math.sqrt(1+(S.lv-1)*.22)/S.sp}}
 const bv=(120+S.lv*6)*S.sp;const f=S.fox;
 for(const e of S.en){e.t+=dt;const T=ETY[e.k];
  if(e.k==='drift'){e.y+=40*S.sp*dt;e.x+=Math.sin(e.t*1.3)*30*dt;e.fire-=dt;if(e.fire<=0){e.fire=1.6/S.sp;const a=Math.atan2(f.y-e.y,f.x-e.x);bullet(e,a,bv,e.w);if(S.lv>=3){bullet(e,a-.25,bv,e.w);bullet(e,a+.25,bv,e.w)}}}
  else if(e.k==='spin'){if(e.y<e.stopY)e.y+=60*dt;else{e.fire-=dt;if(e.fire<=0){e.fire=1.4/S.sp;const n=10+S.lv,o=e.t;for(let i=0;i<n;i++)bullet(e,i/n*Math.PI*2+o,bv*.75,e.w)}}if(e.t>12)e.y+=80*dt}
  else if(e.k==='sweep'){e.x+=e.vx*dt;e.fire-=dt;if(e.fire<=0){e.fire=.45/S.sp;bullet(e,Math.PI/2,bv*.9,e.w)}}
  else if(e.k==='boss'){if(e.y<120)e.y+=50*dt;e.x=W/2+Math.sin(e.t*.6)*100;e.flip-=dt;if(e.flip<=0){e.flip=5;e.w=1-e.w;puff(e.x,e.y,COL[e.w].s,30,200);snd(e.w?200:700,.3,'triangle',.05)}
   e.fire-=dt;if(e.fire<=0){e.fire=.9/S.sp;const ph=Math.floor(e.t/3)%3;if(ph===0){const n=16;for(let i=0;i<n;i++)bullet(e,i/n*Math.PI*2+e.t,bv*.8,e.w)}else if(ph===1){const a=Math.atan2(f.y-e.y,f.x-e.x);for(let i=-3;i<=3;i++)bullet(e,a+i*.13,bv,e.w)}else{for(let i=0;i<10;i++)bullet(e,Math.PI/2+(Math.random()-.5)*1.6,bv*rand(.7,1.1),Math.random()<.5?e.w:1-e.w)}}}}
 S.en=S.en.filter(e=>e.k==='boss'||(e.y<H+30&&e.x>-30&&e.x<W+30));
 // 撃つ（いまの世界の妖怪にだけ当たる）
 S.fire-=dt;if(S.fire<=0){S.fire=1/9;S.shots.push({x:f.x-5,y:f.y-12,w:S.w},{x:f.x+5,y:f.y-12,w:S.w})}
 for(const s of S.shots){s.y-=620*dt;for(const e of S.en){if(e.w!==s.w||e.dead)continue;if(Math.abs(s.x-e.x)<e.r&&Math.abs(s.y-e.y)<e.r){s.dead=1;e.hp--;if(e.hp<=0){e.dead=1;S.kills++;const p=Math.round(ETY[e.k].pts*S.D.mul*(1+S.lv*.15));S.score+=p;say(e.x,e.y-e.r,'+'+fmt(p),COL[e.w].s);puff(e.x,e.y,COL[e.w].b,e.k==='boss'?50:14,e.k==='boss'?260:140);snd(300,.18,'triangle',.05,700);
   if(e.k==='boss'){S.boss=null;S.lvT=0;S.lv++;shake=16;S.bul=[];showBanner('主を祓った！',1600);[523,659,784].forEach((q,i)=>setTimeout(()=>snd(q,.25,'triangle',.05),i*110))}}break}}}
 S.shots=S.shots.filter(s=>!s.dead&&s.y>40);S.en=S.en.filter(e=>!e.dead);
 // 弾
 for(const b of S.bul){b.x+=b.vx*dt;b.y+=b.vy*dt}S.bul=S.bul.filter(b=>b.x>-10&&b.x<W+10&&b.y>30&&b.y<H+10);
 for(const b of S.bul)if(b.w===S.w&&hyp(b.x-f.x,b.y-f.y)<4.5+3){hit();break}
 for(const e of S.en)if(e.w===S.w&&hyp(e.x-f.x,e.y-f.y)<e.r+4){hit();break}
 S.score+=2*S.D.mul*dt};
const move=(dx,dy)=>{if(!S)return;S.fox.x=clamp(S.fox.x+dx,12,W-12);S.fox.y=clamp(S.fox.y+dy,200,H-18)};
const BX=W-44,BY=H-50;
const tapAt=(x,y)=>{if(hyp(x-BX,y-BY)<36){toggle();return true}return false};
const bg=(t,w)=>{const g=c.createLinearGradient(0,0,0,H);if(w===SHADOW){g.addColorStop(0,'#0a0614');g.addColorStop(1,'#140a24')}else{g.addColorStop(0,'#2a1a14');g.addColorStop(1,'#1a1010')}c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle=w===SHADOW?'rgba(180,140,255,.05)':'rgba(255,180,100,.05)';for(let i=0;i<14;i++){const y=((t*40+i*60)%(H+60))-30;c.fillRect(0,y,W,2)}};
const draw=now=>{const t=now/1000;if(!S){bg(t,0);return}bg(t,S.w);
 for(const e of S.en){const on=e.w===S.w;const T=ETY[e.k];drawYokai(T.look[e.w],T.col[e.w],e.x,e.y,e.r,t,on?1:.22);if(on&&e.mhp>3){c.fillStyle='#120d14';c.fillRect(e.x-e.r,e.y-e.r-10,e.r*2,4);c.fillStyle=COL[e.w].s;c.fillRect(e.x-e.r,e.y-e.r-10,e.r*2*e.hp/e.mhp,4)}}
 for(const b of S.bul){const on=b.w===S.w;c.globalAlpha=on?1:.18;c.fillStyle=COL[b.w].b;c.beginPath();c.arc(b.x,b.y,on?5:4,0,Math.PI*2);c.fill();if(on){c.fillStyle='#fff';c.beginPath();c.arc(b.x,b.y,2,0,Math.PI*2);c.fill()}}c.globalAlpha=1;
 for(const s of S.shots){c.fillStyle=COL[s.w].s;c.fillRect(s.x-1.5,s.y-6,3,10)}
 const f=S.fox;if(!(S.inv>0&&Math.floor(t*14)%2)&&!S.dead){if(S.w===SHADOW){c.fillStyle='rgba(180,140,255,.25)';c.beginPath();c.arc(f.x,f.y,20,0,Math.PI*2);c.fill()}drawFoxAt(f.x,f.y,.6,t,1,S.w===SHADOW?'#3a2a5a':null);c.fillStyle='#fff';c.beginPath();c.arc(f.x,f.y,3,0,Math.PI*2);c.fill()}};
const hud=now=>{if(!S)return;c.fillStyle='#0b0710e8';c.fillRect(0,0,W,44);c.fillStyle='#b5a690';c.font='700 12px "Zen Kaku Gothic New",sans-serif';c.textAlign='left';c.fillText(`${kan(S.lv)}の刻・${S.D.n}`,10,16);c.fillStyle='#f3e9d2';c.font='18px "Dela Gothic One",sans-serif';c.fillText(fmt(S.score),10,38);
 c.fillStyle='#5a4a66';c.fillRect(W/2-6,8,3,11);c.fillRect(W/2+1,8,3,11);c.textAlign='center';c.fillStyle=S.w?'#d0b0ff':'#ffd36a';c.font='700 12px "Zen Kaku Gothic New",sans-serif';c.fillText(S.w?'影の世界':'光の世界',W/2,36);
 c.textAlign='right';for(let i=0;i<S.ml;i++)drawFoxAt(W-16-i*20,26,.4,0,i<S.lives?1:.25);
 // 影の力
 c.fillStyle='#2a1d34';c.fillRect(10,48,W-20,5);c.fillStyle=S.g<.2?'#ff5a7a':'#b48cff';c.fillRect(10,48,(W-20)*S.g,5);
 if(S.boss){c.fillStyle='#2a1d2c';c.fillRect(10,56,W-20,5);c.fillStyle=COL[S.boss.w].s;c.fillRect(10,56,(W-20)*S.boss.hp/S.boss.mhp,5)}
 drawBtn(BX,BY,32,S.w?'光へ':'影へ',S.lock<=0&&(S.w||S.g>=.2),S.w?'#a8721c':'#5a3a8a')};
const drawTitle=now=>{const t=now/1000;const w=Math.floor(t/2)%2;bg(t,w);drawFoxAt(W/2,H*.56,.95,t,1,w?'#3a2a5a':null)};
return{id:'kage',logo:'影<b>渡り</b>',sub:'光の世界と影の世界。<br>行き来して弾をすり抜け、妖怪を祓え。',diffSub:['命3つ','弾が速い','命2つ・弾がとても速い'],actionName:'光と影の切り替え',
 how:[['影','世界は<b>光</b>と<b>影</b>の2つ。右下のボタン（または2本目の指でタップ）で切り替える。'],['弾','<b>今いる世界の弾だけ</b>が当たる。うすく見える弾はすり抜ける。弾が迫ったら、反対の世界へ逃げこめ。'],['祓','狐は自動で撃つが、<b>今いる世界の妖怪にしか当たらない</b>。倒したい妖怪の世界に入る勇気がいる。'],['力','影の世界にいると上の<b>紫の棒</b>が減り、なくなると光に戻される。光にいると回復する。'],['すり','弾が当たる直前に世界を切り替えると「<b>影すり</b>」で大きな点。'],['主','4つ目の刻ごとに主が来る。主は<b>5秒ごとに光と影を行き来する</b>。']],
 stageName:n=>`${kan(n)}の刻`,start,update,draw,hud,drawTitle,move,tapAt,action:toggle,secondTap:toggle,reset,live:()=>!!S,_s:()=>S};
})();
boot(KS);
