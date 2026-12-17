/* ===== 鏡の狐 ===== */
const KG=(()=>{
const TOP=48,MID=340,BOT=H-8; // 上の世界 TOP..MID-4 / 下の世界 MID+4..BOT
const MODES=[{k:'ue',n:'上下の鏡',d:'上の狐は上下さかさま'},{k:'onaji',n:'同じ動き',d:'上の狐も同じ向きに動く'},{k:'sakasa',n:'さかさ鏡',d:'上の狐は上下も左右もさかさま'}];
let S=null;
const topPos=(x,y,m)=>{const ly=y-MID;if(m==='ue')return[x,MID-ly];if(m==='onaji')return[x,TOP+(y-MID-4)];return[W-x,MID-ly]};
const reset=()=>{S=null};
const start=(di,D)=>{S={di,D,sp:[1,1.2,1.4][di],lives:[3,3,2][di],ml:[3,3,2][di],score:0,t:0,lv:1,lvT:0,fox:{x:W/2,y:MID+150},inv:1.5,obj:[],orbs:[],spawn:[1,1],orbT:1.5,mode:0,modeT:0,warn:0,chain:0,chainT:0,lastOrb:[-9,-9],both:0,got:0};showBanner('第一の鏡',1300)};
const mode=()=>MODES[S.mode].k;
const half=s=>s===0?[TOP,MID-4]:[MID+4,BOT];
// s=0 上 / 1 下。どちらも「外側の端」から「鏡（真ん中）」に向かって来る
const spawnHaz=s=>{const [a,b]=half(s);const dir=s===0?1:-1,edge=s===0?a+6:b-6;const v=(58+S.lv*8)*S.sp;const r=Math.random();
 if(r<.5){S.obj.push({s,k:'fall',x:rand(16,W-16),y:edge,vx:0,vy:dir*v*rand(.85,1.2),r:9})}
 else if(r<.68){const fromL=Math.random()<.5;S.obj.push({s,k:'side',x:fromL?-10:W+10,y:rand(a+20,b-20),vx:(fromL?1:-1)*v*1.2,vy:0,r:9})}
 else if(r<.86&&S.lv>=2&&!S.obj.some(o=>o.k==='wall')){const gap=rand(60,W-60),gw=Math.max(66,104-S.lv*3);for(let x=14;x<W;x+=26)if(Math.abs(x-gap)>gw/2)S.obj.push({s,k:'wall',x,y:edge,vx:0,vy:dir*v*.8,r:9})}
 else if(S.lv>=3){S.obj.push({s,k:'oni',x:rand(30,W-30),y:edge,vx:0,vy:0,r:11,life:6})}
 else S.obj.push({s,k:'fall',x:rand(16,W-16),y:edge,vx:0,vy:dir*v,r:9})};
const spawnOrb=()=>{for(const s of[0,1]){const [a,b]=half(s);if(Math.random()<.8)S.orbs.push({s,x:rand(24,W-24),y:rand(a+26,b-26),t:5})}};
const hit=()=>{if(S.inv>0)return;S.lives--;S.inv=1.6;shake=12;snd(120,.45,'sawtooth',.06,50);S.chain=0;if(S.lives<=0){{S.dead=true;const me=S;setTimeout(()=>{if(S===me)finish({score:S.score,stage:S.lv,cleared:false,title:'鏡が割れた',msg:`第${kan(S.lv)}の鏡で力尽きた`,stats:[['生きた時間',Math.floor(S.t)+'秒'],['両取り',S.both],['集めた狐火',S.got]]})},500)}}};
const update=dt=>{if(!S||S.dead)return;S.t+=dt;S.lvT+=dt;S.score+=10*S.D.mul*dt*(1+S.lv*.1);
 if(S.lvT>=20){S.lvT=0;S.lv++;showBanner(`第${kan(S.lv)}の鏡`,1200);snd(660,.3,'triangle',.05,990)}
 S.modeT+=dt;if(S.modeT>=16&&!S.warn){S.warn=2;snd(880,.15,'square',.03)}if(S.warn>0){S.warn-=dt;if(S.warn<=0){S.warn=0;S.modeT=0;let m;do{m=Math.floor(Math.random()*3)}while(m===S.mode);S.mode=m;showBanner(MODES[m].n,1200);snd(523,.25,'triangle',.05,1046);S.inv=Math.max(S.inv,.6)}}
 if(S.inv>0)S.inv-=dt;if(S.chainT>0){S.chainT-=dt;if(S.chainT<=0)S.chain=0}
 for(const s of[0,1]){S.spawn[s]-=dt;if(S.spawn[s]<=0){spawnHaz(s);S.spawn[s]=rand(1.2,2)/Math.sqrt(1+(S.lv-1)*.25)/Math.sqrt(S.sp)}}
 S.orbT-=dt;if(S.orbT<=0){spawnOrb();S.orbT=rand(1.6,2.4)}
 const f=S.fox,tp=topPos(f.x,f.y,mode());const pos=[tp,[f.x,f.y]];
 for(const o of S.obj){if(o.k==='oni'){const [px,py]=pos[o.s];const dx=px-o.x,dy=py-o.y,d=hyp(dx,dy)||1,v=55*S.sp;o.vx=dx/d*v;o.vy=dy/d*v;o.life-=dt}o.x+=o.vx*dt;o.y+=o.vy*dt}
 S.obj=S.obj.filter(o=>{const [a,b]=half(o.s);return !(o.life!=null&&o.life<=0)&&o.x>-20&&o.x<W+20&&o.y>a-14&&o.y<b+14});
 for(const o of S.obj){const [px,py]=pos[o.s];if(hyp(o.x-px,o.y-py)<o.r+5){hit();o.y=-999;break}}
 for(const o of S.orbs){o.t-=dt;const [px,py]=pos[o.s];if(!o.got&&hyp(o.x-px,o.y-py)<16){o.got=1;S.got++;S.chain=S.chainT>0?S.chain+1:1;S.chainT=2.2;S.lastOrb[o.s]=S.t;
  let pts=Math.round(100*(1+.2*(S.chain-1))*S.D.mul);const other=S.lastOrb[1-o.s];if(S.t-other<.6){pts*=3;S.both++;say(W/2,MID-8,'両取り！ ×3','#ffb347',true);snd(1046,.25,'triangle',.05,1568)}else snd(780+S.chain*30,.12,'triangle',.04,1100)
  S.score+=pts;say(o.x,o.y-12,'+'+fmt(pts),'#f2c14e');puff(o.x,o.y,'#ffd36a',8)}}
 S.orbs=S.orbs.filter(o=>!o.got&&o.t>0)};
const move=(dx,dy)=>{if(!S)return;S.fox.x=clamp(S.fox.x+dx,12,W-12);S.fox.y=clamp(S.fox.y+dy,MID+16,BOT-12)};
const bgHalf=(a,b,col,t)=>{const g=c.createLinearGradient(0,a,0,b);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);c.fillStyle=g;c.fillRect(0,a,W,b-a);c.strokeStyle='rgba(255,255,255,.04)';for(let y=a;y<b;y+=24){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}};
const drawWorld=t=>{bgHalf(TOP,MID-4,['#1a1030','#2a1a40'],t);bgHalf(MID+4,BOT,['#2a1a20','#1a1016'],t);
 const g=c.createLinearGradient(0,MID-4,0,MID+4);g.addColorStop(0,'#9fd4ff');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#9fd4ff');c.fillStyle=g;c.fillRect(0,MID-3,W,6);
 if(S&&S.warn>0){c.fillStyle=`rgba(255,255,255,${.25+.25*Math.sin(t*30)})`;c.fillRect(0,MID-8,W,16)}};
const draw=now=>{const t=now/1000;drawWorld(t);if(!S)return;
 for(const o of S.orbs){c.globalAlpha=Math.min(1,o.t);c.fillStyle='#ffd36a';c.shadowColor='#ffb347';c.shadowBlur=12;c.beginPath();c.arc(o.x,o.y,7+Math.sin(t*6)*1.2,0,Math.PI*2);c.fill();c.shadowBlur=0;c.globalAlpha=1}
 for(const o of S.obj){if(o.k==='oni')drawYokai('oni','#d9483a',o.x,o.y,o.r,t,Math.min(1,o.life));else{c.fillStyle=o.k==='wall'?'#ff6a8a':'#7ac8ff';c.beginPath();c.arc(o.x,o.y,o.r,0,Math.PI*2);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(o.x,o.y,3,0,Math.PI*2);c.fill()}}
 const f=S.fox,tp=topPos(f.x,f.y,mode());const blink=S.inv>0&&Math.floor(t*14)%2;
 if(!blink){drawFoxAt(f.x,f.y,.55,t,1);c.save();c.translate(tp[0],tp[1]);if(mode()!=='onaji'){c.scale(1,-1)}drawFoxAt(0,0,.55,t,1,'#9fd4ff');c.restore()}
 c.fillStyle='#fff';c.beginPath();c.arc(f.x,f.y,2.5,0,Math.PI*2);c.arc(tp[0],tp[1],2.5,0,Math.PI*2);c.fill()};
const hud=now=>{if(!S)return;c.fillStyle='#0b0710e8';c.fillRect(0,0,W,44);c.fillStyle='#b5a690';c.font='700 12px "Zen Kaku Gothic New",sans-serif';c.textAlign='left';c.fillText(`第${kan(S.lv)}の鏡・${S.D.n}`,10,16);c.fillStyle='#f3e9d2';c.font='18px "Dela Gothic One",sans-serif';c.fillText(fmt(S.score),10,38);
 c.textAlign='center';c.fillStyle=S.warn>0?'#ffb347':'#9fd4ff';c.font='700 12px "Zen Kaku Gothic New",sans-serif';c.fillText(S.warn>0?'鏡が変わる！':MODES[S.mode].n,W/2,36);c.fillStyle='#5a4a66';c.fillRect(W/2-6,8,3,11);c.fillRect(W/2+1,8,3,11);
 c.textAlign='right';for(let i=0;i<S.ml;i++)drawFoxAt(W-16-i*20,26,.4,0,i<S.lives?1:.25);
 if(S.chain>=2){c.textAlign='left';c.fillStyle='#f2c14e';c.font='700 12px sans-serif';c.fillText(S.chain+'連',W-120,40)}};
const drawTitle=now=>{const t=now/1000;drawWorld(t);const x=W/2+Math.sin(t)*80,y=MID+130+Math.cos(t*1.3)*50;drawFoxAt(x,y,.8,t,1);c.save();c.translate(x,MID-(y-MID));c.scale(1,-1);drawFoxAt(0,0,.8,t,1,'#9fd4ff');c.restore()};
return{id:'kagami',logo:'鏡の<b>狐</b>',sub:'1本の指で、鏡写しの2匹を同時に動かす。<br>上と下、両方の妖怪をよけろ。',diffSub:['命3つ','速い','命2つ・とても速い'],actionName:'なし',
 how:[['鏡','画面の真ん中は鏡。<b>下の狐を動かすと、上の狐も鏡写しに動く</b>。上と下の両方で、妖怪や弾をよける。'],['変','16秒ごとに<b>鏡の向きが変わる</b>（上下の鏡・同じ動き・さかさ鏡）。光ったら変わる合図。変わった瞬間は少しだけ無敵。'],['火','<b>狐火</b>を取ると点。上と下の狐火を<b>ほぼ同時に取る</b>と「両取り」で3倍。'],['壁','すきまの空いた<b>弾の壁</b>は、上と下ですきまの場所がちがう。両方のすきまを同時に通れる場所を探せ。'],['点','20秒ごとに次の鏡へ。どこまで生き残れるかの勝負。']],
 stageName:n=>`第${kan(n)}の鏡`,start,update,draw,hud,drawTitle,move,reset,live:()=>!!S,_s:()=>S};
})();
boot(KG);
