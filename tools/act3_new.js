/* ===== 第三幕の新しい攻撃（ビーム・分裂・機雷など） ===== */
/* ビーム：{x,y,a,len,w,t,warn,on,sw(回る速さ),src(ついていく敵),c} */
const beam=(o)=>{G.bm=G.bm||[];G.bm.push(Object.assign({t:0,warn:.8,on:.4,w:14,len:900,sw:0,c:'#ffe066'},o));snd(1400,.12,'square',.015,1800)};
const bmHit=(z,px,py,pad)=>{const dx=Math.cos(z.a),dy=Math.sin(z.a);const qx=px-z.x,qy=py-z.y;const u=cl(qx*dx+qy*dy,0,z.len);const ex=z.x+dx*u-px,ey=z.y+dy*u-py;return Math.hypot(ex,ey)<z.w/2+pad};
const upBeams=dt=>{if(!G.bm||!G.bm.length)return;const P=G.P;
 for(const z of G.bm){z.t+=dt;if(z.src){if(z.src.dead){z.dead=1;continue}z.x=z.src.x;z.y=z.src.y}
  if(z.t>=z.warn)z.a+=z.sw*dt;else if(z.track)z.a+=z.sw*0;
  if(z.t>z.warn+z.on){z.dead=1;continue}
  if(z.t>=z.warn&&!G.over&&!G.tut){
   if(P.inv<=0&&bmHit(z,P.x,P.y,P.r)){hit();z.dead=1;break}
   if(bmHit(z,P.x,P.y,P.r+14)){G.meter=Math.min(100,G.meter+10*dt*P.mg);G.score+=Math.round(60*dt*G.D.mul)}}}
 G.bm=G.bm.filter(z=>!z.dead)};
const drawBeams=()=>{if(!G.bm)return;for(const z of G.bm){const ex=z.x+Math.cos(z.a)*z.len,ey=z.y+Math.sin(z.a)*z.len;
 if(z.t<z.warn){const q=z.t/z.warn;cx.globalAlpha=.25+.45*q*(.5+.5*Math.sin(G.t*30));cx.strokeStyle=z.c;cx.lineWidth=1.5+2*q;cx.setLineDash([8,6]);cx.beginPath();cx.moveTo(z.x,z.y);cx.lineTo(ex,ey);cx.stroke();cx.setLineDash([])}
 else{const q=1-Math.max(0,(z.t-z.warn-z.on+.12)/.12);cx.globalAlpha=Math.max(0,q);cx.lineCap='round';cx.strokeStyle=z.c;cx.lineWidth=z.w*1.6;cx.globalAlpha=Math.max(0,q)*.35;cx.beginPath();cx.moveTo(z.x,z.y);cx.lineTo(ex,ey);cx.stroke();
  cx.globalAlpha=Math.max(0,q);cx.lineWidth=z.w;cx.beginPath();cx.moveTo(z.x,z.y);cx.lineTo(ex,ey);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=z.w*.35;cx.beginPath();cx.moveTo(z.x,z.y);cx.lineTo(ex,ey);cx.stroke();cx.lineCap='butt'}}
 cx.globalAlpha=1;
 for(const b of G.eb){if(b.mine){const q=Math.min(1,b.t/b.mine);cx.strokeStyle='rgba(190,120,255,'+(.3+.5*q)+')';cx.lineWidth=1.5;cx.beginPath();cx.arc(b.x,b.y,b.r+4+6*(1-q)+Math.sin(G.t*20)*q*1.5,0,TAU);cx.stroke()}
  else if(b.split&&b.t>b.split-.3){cx.strokeStyle='#fff';cx.lineWidth=1.2;cx.beginPath();cx.arc(b.x,b.y,b.r+3,0,TAU);cx.stroke()}}};
/* 弾の変化（act3Bul から呼ぶ） */
const act3Bul2=(b,dt)=>{
 if(b.back&&!b.bk2&&b.t>b.back){b.bk2=1;b.a=aim(b.x,b.y);b.v*=.85;snd(900,.03,'triangle',.008)}
 if(b.life&&b.t>b.life){b.dead=1;if(R()<.6)G.fx.push({x:b.x,y:b.y,vx:0,vy:-20,l:.3,m:.3,c:COL[b.c][0]});return 2}
 if(b.mine){b.v*=Math.pow(.25,dt);if(b.t>b.mine){b.dead=1;const n=b.mn||dn(10),o=R()*TAU;for(let i=0;i<n;i++)shot(b.x,b.y,o+i*TAU/n,105,'p',4);snd(300,.12,'square',.02,120);return 2}}
 if(b.split&&b.t>b.split){b.dead=1;const n=b.sn||dn(8),o=R()*TAU;for(let i=0;i<n;i++)shot(b.x,b.y,o+i*TAU/n,b.sv||120,b.sc||'w',3.5);snd(1100,.05,'triangle',.012);return 2}
 if(b.bnY&&b.y>H-6&&b.a>0&&b.a<Math.PI){b.a=-b.a;b.bnY--;b.y=H-6}
 return 0};
/* 第三幕の敵の撃ち方（元の撃ち方のかわり） */
const act3Enemy=(e,dt)=>{if(e.c3===undefined)e.c3=.7+R()*.8;e.c3-=dt;if(e.c3>0||e.y<10||e.y>H*.62||e.x<0||e.x>W)return;const dens=G.D.dens,x=e.x,y=e.y,n=G.wave;
 switch(e.k){
 case'wisp':e.c3=1.7/dens;{const a=aim(x,y);for(const o of n>=6?[-.5,0,.5]:[-.35,.35])shot3(x,y,a+o,150,'p',4,null,{back:.9})}break;
 case'kappa':e.c3=2.8/dens;if((G.bm||[]).filter(z=>z.thunder).length<2)beam({x:cl(G.P.x+(R()-.5)*30,10,W-10),y:-10,a:Math.PI/2,len:H+40,w:16,warn:.9,on:.3,c:'#ffe066',thunder:1});break;
 case'kasa':e.c3=3.4/dens;if(!(G.bm||[]).some(z=>z.src===e)){const s=x<W/2?1:-1;beam({src:e,x,y,a:Math.PI/2-s*.75,sw:s*.95,len:430,w:9,warn:.6,on:1.5,c:'#f6f1e4'})}break;
 case'funa':e.c3=2/dens;shot3(x,y,aim(x,y),95,'r',7,null,{split:.95,sn:dn(8),sv:120,sc:'r'});break;
 case'lantern':e.c3=1.9/dens;ring(x,y,dn(10),85,R()*TAU,'r',4.5,{turn:.9,tt:2.4});break;
 case'kurage':e.c3=2.6/dens;shot3(x,y,Math.PI/2+(R()-.5)*.8,110,'p',6.5,null,{mine:1.6,mn:dn(10)});break;
 case'kama':e.c3=2.3/dens;for(const s of[-1,1])shot3(x,y,Math.PI/2+s*.6,115,'c',5,null,{hm:2.2,life:3.6});break;
 case'ei':e.c3=1.8/dens;fan(x,y,Math.PI/2,3,.9,135,'w',5,{});for(let i=G.eb.length-3;i<G.eb.length;i++)if(G.eb[i]){G.eb[i].bn=3;G.eb[i].bnY=1}break;
 default:e.c3=2/dens;shot(x,y,aim(x,y),130,'b',4)}};
/* 第三幕の道の流れ */
const BID3=[[10,11,7],[12,13,8],[14,15,9]];
const NIGHT3=['flipH','dark','flipV','wind'];
/* 中ボス（道ごとに2体）と最後のボスの新しい攻撃 */
BOSS[10]={name:'水鏡',hp:430,ph:[1,.5],r:32,sc:240000};BOSS[11]={name:'合わせ鏡',hp:650,ph:[1,.66,.33],r:34,sc:320000};
BOSS[12]={name:'朧車',hp:460,ph:[1,.5],r:34,sc:240000};BOSS[13]={name:'土蜘蛛',hp:700,ph:[1,.66,.33],r:36,sc:320000};
BOSS[14]={name:'舞首',hp:480,ph:[1,.5],r:32,sc:240000};BOSS[15]={name:'火車',hp:760,ph:[1,.66,.33],r:36,sc:320000};
BOSS[7].hp=1050;BOSS[7].ph=[1,.75,.5,.25];BOSS[7].sc=480000;BOSS[8].hp=1150;BOSS[8].ph=[1,.75,.5,.25];BOSS[8].sc=480000;BOSS[9].hp=1300;BOSS[9].ph=[1,.8,.6,.4,.2];BOSS[9].sc=560000;
const upBoss3b=(b,dt,x,y,T,dens)=>{const P=G.P;
 if(b.boss===10){
  if(b.ph===0){if(b.cd<=0){b.cd=1/dens;for(const px of[x-70,x+70])fan(px,y,aim(px,y),3,.4,150,'c',4)}if(b.cd2<=0){b.cd2=2.6;for(const bx of[P.x,W-P.x])beam({x:cl(bx,10,W-10),y:-10,a:Math.PI/2,len:H+40,w:15,warn:.9,on:.3,c:'#bfe6ff'})}}
  else{if(b.cd<=0){b.cd=1.1/dens;for(const s of[-1,1])shot3(W/2+s*(W/2-x+60),y,aim(x,y),90,'c',7,null,{split:.9,sn:dn(8),sv:115,sc:'c'})}if(b.cd2<=0){b.cd2=1.6;ring(x,y,dn(12),80,R()*TAU,'w',4.5,{turn:.8,tt:2})}}}
 else if(b.boss===11){
  if(b.ph===0){if(b.cd<=0){b.cd=3.6;for(const s of[-1,1])beam({x:W/2+s*120,y,a:Math.PI/2-s*.8,sw:s*.7,len:520,w:10,warn:.8,on:1.6,c:'#dff6ff'})}if(b.cd2<=0){b.cd2=.9/dens;fan(x,y,aim(x,y),3,.3,160,'w',4)}}
  else if(b.ph===1){if(b.cd<=0){b.cd=1/dens;const n=dn(9),o=R()*TAU;for(let i=0;i<n;i++)shot3(x,y,o+i*TAU/n,120,'c',5,null,{bn:3})}if(b.cd2<=0){b.cd2=1.3;shot(x,y,aim(x,y),200,'w',4);shot(W-x,y,aim(W-x,y),200,'w',4)}}
  else{if(b.cd<=0){b.cd=1.6/dens;for(const s of[-1,1])shot3(W/2+s*(60+R()*100),y,Math.PI/2,90,'p',6.5,null,{mine:1.4,mn:dn(9)})}if(b.cd2<=0){b.cd2=2.4;for(const bx of[P.x,W-P.x])beam({x:cl(bx,10,W-10),y:-10,a:Math.PI/2,len:H+40,w:15,warn:.85,on:.3,c:'#bfe6ff'})}}}
 else if(b.boss===12){
  if(b.ph===0){if(b.cd<=0){b.cd=1.3/dens;ring(x,y,dn(12),85,T,'r',4.5,{turn:1,tt:2.2});ring(x,y,dn(12),85,-T,'r',4.5,{turn:-1,tt:2.2})}if(b.cd2<=0){b.cd2=1/dens;const a=aim(x,y);for(const o of[-.4,0,.4])shot3(x,y,a+o,160,'p',4,null,{back:.85})}}
  else{if(b.cd<=0){b.cd=2.2;for(let i=0;i<3;i++)beam({x:cl(30+R()*(W-60),10,W-10),y:-10,a:Math.PI/2,len:H+40,w:16,warn:.95,on:.3,c:'#ffb070'})}if(b.cd2<=0){b.cd2=.7/dens;fan(x,y,aim(x,y),5,.7,140,'r',4)}}}
 else if(b.boss===13){
  if(b.ph===0){if(b.cd<=0){b.cd=1.2/dens;for(let i=0;i<3;i++)shot3(40+R()*(W-80),y,Math.PI/2+(R()-.5)*.4,120,'p',6.5,null,{mine:1.3+R()*.6,mn:dn(8)})}if(b.cd2<=0){b.cd2=.8/dens;shot(x,y,aim(x,y),190,'w',4)}}
  else if(b.ph===1){if(b.cd<=0){b.cd=1.2/dens;for(const s of[-1,-.5,.5,1])shot3(x+s*30,y,Math.PI/2+s*.7,105,'c',5,null,{hm:2,life:3.4})}if(b.cd2<=0){b.cd2=1.5;ring(x,y,dn(14),80,R()*TAU,'r',4.5,{turn:.7,tt:2})}}
  else{if(b.cd<=0){b.cd=3.4;for(const s of[-1,1])beam({x:W/2+s*150,y:20,a:Math.PI/2+s*.55,sw:-s*.6,len:700,w:10,warn:.8,on:1.6,c:'#ff8a70'})}if(b.cd2<=0){b.cd2=1.3/dens;shot3(x,y,aim(x,y),90,'r',7,null,{split:.8,sn:dn(9),sv:120,sc:'r'})}}}
 else if(b.boss===14){
  if(b.ph===0){if(b.cd<=0){b.cd=.18/dens;const a=T*2.2;for(let i=0;i<3;i++)shot3(x,y,a+i*TAU/3,120,'w',4,null,{back:1.1})}if(b.cd2<=0){b.cd2=1.8;fan(x,y,aim(x,y),5,.6,150,'r',4)}}
  else{if(b.cd<=0){b.cd=1.1/dens;shot3(x,y,aim(x,y),95,'w',7,null,{split:.85,sn:dn(9),sv:115,sc:'w'})}if(b.cd2<=0){b.cd2=1/dens;fan(x,y,Math.PI/2,5,1.4,130,'r',5);for(let i=G.eb.length-5;i<G.eb.length;i++)if(G.eb[i]){G.eb[i].bn=3;G.eb[i].bnY=1}}}}
 else if(b.boss===15){
  if(b.ph===0){if(b.cd<=0){b.cd=1/dens;for(const s of[-1,1])shot3(x+s*40,y,Math.PI/2+s*.8,110,'r',5.5,null,{hm:2.2,life:3.6})}if(b.cd2<=0){b.cd2=1.4;ring(x,y,dn(14),85,R()*TAU,'r',4.5,{turn:.9,tt:2.2})}}
  else if(b.ph===1){if(b.cd<=0){b.cd=3.2;const s=R()<.5?1:-1;beam({src:b,x,y,a:Math.PI/2-s*1.1,sw:s*1.1,len:620,w:11,warn:.7,on:2,c:'#ff7a2a'})}if(b.cd2<=0){b.cd2=1.5/dens;for(let i=0;i<2;i++)shot3(40+R()*(W-80),y,Math.PI/2,100,'p',6.5,null,{mine:1.4,mn:dn(9)})}}
  else{if(b.cd<=0){b.cd=2;for(const bx of[P.x,P.x+(R()<.5?-90:90)])beam({x:cl(bx,10,W-10),y:-10,a:Math.PI/2,len:H+40,w:16,warn:.85,on:.3,c:'#ffb070'})}if(b.cd2<=0){b.cd2=1.1/dens;shot3(x,y,aim(x,y),90,'r',7,null,{split:.8,sn:dn(9),sv:125,sc:'r'})}}}
 /* 最後のボスの追加の段階 */
 else if(b.boss===7&&b.ph===3){if(b.cd<=0){b.cd=3.4;for(const s of[-1,1])beam({x:W/2+s*130,y,a:Math.PI/2-s*.8,sw:s*.75,len:560,w:10,warn:.75,on:1.6,c:'#dff6ff'})}if(b.cd2<=0){b.cd2=.9/dens;const o=R()*TAU;for(const px of[x-110,x,x+110])ring(px,y,dn(9),82,o,'c',4.5)}}
 else if(b.boss===8&&b.ph===3){if(b.cd<=0){b.cd=1.8;beam({x:cl(P.x,10,W-10),y:-10,a:Math.PI/2,len:H+40,w:18,warn:.8,on:.3,c:'#ff5a7a'})}if(b.cd2<=0){b.cd2=1.3/dens;const n=dn(10);for(let i=0;i<n;i++){const a=i*TAU/n+T;shot3(x+Math.cos(a)*70,y+Math.sin(a)*60,a,0,'r',5,null,{eye:.8,ev:190})}}}
 else if(b.boss===9&&b.ph===4){if(b.cd<=0){b.cd=2.8;for(const s of[-1,1])beam({src:b,x,y,a:Math.PI/2-s*.9,sw:s*.8,len:620,w:10,warn:.7,on:1.8,c:'#ffe08a'})}if(b.cd2<=0){b.cd2=1.4/dens;const n=dn(8);for(let i=0;i<n;i++){const a=i*TAU/n+T;shot3(x+Math.cos(a)*70,y+Math.sin(a)*55,a,0,'r',5,null,{eye:.8,ev:185})}}if(b.cd3<=0){b.cd3=1.2/dens;const n=dn(7),o=R()*TAU;for(let i=0;i<n;i++)shot3(x,y,o+i*TAU/n,115,'w',5,null,{bn:2})}}
 else return false;return true};
/* 中ボスの絵 */
SPR.b10=(c,t)=>{c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,40,30,7,0,0,TAU);c.fill();c.fillStyle='#8aa6c2';c.beginPath();c.arc(0,0,32,0,TAU);c.fill();c.fillStyle='#cfe9ff';c.beginPath();c.arc(0,0,26,0,TAU);c.fill();
 c.strokeStyle='rgba(120,180,230,.7)';c.lineWidth=1.5;for(let i=0;i<3;i++){c.beginPath();c.arc(0,0,(t*14+i*9)%26,0,TAU);c.stroke()}c.fillStyle='#1a2a44';c.beginPath();c.ellipse(0,0,10,6+Math.sin(t*3)*1.5,0,0,TAU);c.fill();c.fillStyle='#9fd4ff';c.beginPath();c.arc(0,0,3.5,0,TAU);c.fill()};
SPR.b11=(c,t)=>{c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,40,40,8,0,0,TAU);c.fill();for(const s of[-1,1]){c.save();c.translate(s*20,0);c.rotate(s*.15*Math.sin(t*1.5));c.fillStyle='#6a5a3a';c.fillRect(-15,-34,30,62);c.fillStyle='#dfeefa';c.fillRect(-11,-30,22,54);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(-9+s*3,-26,4,46);c.restore()}
 c.fillStyle='#1a1030';c.beginPath();c.arc(-20,-6,3,0,TAU);c.arc(20,-6,3,0,TAU);c.fill();c.strokeStyle='#ff5a7a';c.lineWidth=1.5;c.beginPath();c.arc(0,6,6,.2,Math.PI-.2);c.stroke()};
SPR.b12=(c,t)=>{c.fillStyle='rgba(200,200,230,.25)';c.beginPath();c.arc(-18,10,22,0,TAU);c.arc(18,12,20,0,TAU);c.fill();c.save();c.rotate(t*1.5);c.strokeStyle='#5a3a22';c.lineWidth=5;c.beginPath();c.arc(0,0,28,0,TAU);c.stroke();c.lineWidth=2.5;for(let i=0;i<8;i++){const a=i*TAU/8;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*27,Math.sin(a)*27);c.stroke()}c.restore();
 c.fillStyle='#e8e0f0';c.beginPath();c.arc(0,0,15,0,TAU);c.fill();c.fillStyle='#2a1030';c.beginPath();c.ellipse(-5,-3,3,4,0,0,TAU);c.ellipse(5,-3,3,4,0,0,TAU);c.fill();c.beginPath();c.ellipse(0,7,4,3+Math.sin(t*4),0,0,TAU);c.fill()};
SPR.b13=(c,t)=>{c.strokeStyle='#3a2a2a';c.lineWidth=4;for(const s of[-1,1])for(let i=0;i<4;i++){const a=-.9+i*.6,w=Math.sin(t*5+i)*4;c.beginPath();c.moveTo(s*14,0);c.lineTo(s*(30+i*2),-10+i*9+w);c.lineTo(s*(40+i*2),8+i*10+w);c.stroke()}
 c.fillStyle='#4a2a2a';c.beginPath();c.ellipse(0,8,22,18,0,0,TAU);c.fill();c.fillStyle='#c84a2a';c.beginPath();c.ellipse(0,10,12,9,0,0,TAU);c.fill();c.fillStyle='#2a1a1a';c.beginPath();c.arc(0,-12,14,0,TAU);c.fill();c.fillStyle='#ff3b3b';for(const [ex,ey] of[[-6,-15],[6,-15],[-3,-9],[3,-9]]){c.beginPath();c.arc(ex,ey,2.2,0,TAU);c.fill()}};
SPR.b14=(c,t)=>{for(let i=0;i<3;i++){const a=t*1.6+i*TAU/3,x=Math.cos(a)*22,y=Math.sin(a)*12;c.fillStyle='#1a1018';c.beginPath();c.arc(x,y-3,13,Math.PI,0);c.fill();c.fillStyle='#f0dcc8';c.beginPath();c.arc(x,y,10,0,TAU);c.fill();c.fillStyle='#1a1018';c.beginPath();c.arc(x-3.5,y-1,1.6,0,TAU);c.arc(x+3.5,y-1,1.6,0,TAU);c.fill();c.strokeStyle='#e8402a';c.lineWidth=1.5;c.beginPath();c.arc(x,y+3,3,.2,Math.PI-.2);c.stroke();c.strokeStyle='rgba(255,140,90,.5)';c.beginPath();c.moveTo(x,y+10);c.quadraticCurveTo(x+Math.sin(t*4+i)*8,y+20,x,y+28);c.stroke()}};
SPR.b15=(c,t)=>{for(let i=0;i<12;i++){const a=i*TAU/12+t*2;c.fillStyle=i%2?'#ff7a2a':'#ffc04a';c.beginPath();c.arc(Math.cos(a)*30,Math.sin(a)*30,6+Math.sin(t*10+i)*2,0,TAU);c.fill()}c.fillStyle='#2a1a1a';c.beginPath();c.arc(0,0,24,0,TAU);c.fill();
 c.fillStyle='#3a2a2a';c.beginPath();c.moveTo(-18,-12);c.lineTo(-12,-30);c.lineTo(-4,-16);c.moveTo(18,-12);c.lineTo(12,-30);c.lineTo(4,-16);c.fill();c.fillStyle='#ffd34a';c.beginPath();c.ellipse(-8,-2,4,5,0,0,TAU);c.ellipse(8,-2,4,5,0,0,TAU);c.fill();c.fillStyle='#1a0a0a';c.fillRect(-9,-6,2,8);c.fillRect(7,-6,2,8);c.strokeStyle='#ffd34a';c.lineWidth=1.5;c.beginPath();c.moveTo(-5,9);c.lineTo(0,12);c.lineTo(5,9);c.stroke()};
