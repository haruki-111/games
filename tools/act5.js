/* ===== 第四幕「砂の夜」 ===== */
const SUB5={nami:'月の砂漠をわたる',oni:'砂の百鬼夜行',shura:'砂嵐が牙をむく夜',mugen:'蜃気楼の果てを越えろ。霊力は半分'};
const MUL5={nami:2.5,oni:3.5,shura:6.5,mugen:12.5};
const DIFFS5=DIFFS.map(d=>Object.assign({},d,{id:d.id+'4',sub:SUB5[d.id],spd:d.spd*1.06*1.06*1.06,dens:d.dens*1.07*1.06*1.06,mul:MUL5[d.id]}));
const BID5=[19,20,21];
BOSS[19]={name:'砂かけ婆',hp:520,ph:[1,.66,.33],r:32,sc:120000};
BOSS[20]={name:'大蠍',hp:820,ph:[1,.66,.33],r:34,sc:240000};
BOSS[21]={name:'蜃',hp:1200,ph:[1,.75,.5,.25],r:36,sc:360000};
const K5N={wisp:'砂ぼうず火',kappa:'砂かけ婆',kasa:'風の精',funa:'砂蛇',lantern:'砂坊主',kurage:'骨駱駝',kama:'大蠍の子',ei:'砂鯨の子'};
/* 新しい怪 */
const EV7=[{k:'sand',n:'砂嵐',d:'砂が吹いて、弾が横に流される'},{k:'mirage',n:'蜃気楼',d:'にせの弾がゆらゆら見える'}];
const omen5=n=>n%2===0;
const SANDP=[];for(let i=0;i<70;i++)SANDP.push({x:R()*W,y:R()*H,l:6+R()*16,v:.7+R()*.6});
const act5Over=()=>{const sd=evOn('sand');if(sd){const q=evQ(sd),d=G.sdd||1;cx.fillStyle=`rgba(196,160,98,${.22*q})`;cx.fillRect(0,0,W,H);
  cx.strokeStyle=`rgba(232,206,150,${.55*q})`;cx.lineWidth=1.4;cx.beginPath();for(const p of SANDP){const x=((p.x+d*G.t*260*p.v)%W+W)%W,y=(p.y+G.t*20)%H;cx.moveTo(x,y);cx.lineTo(x-d*p.l,y+2)}cx.stroke()}
 const mg=evOn('mirage')||G.en.some(e=>e.boss===21&&e.ph>=2);if(mg){const q=mg===true?1:evQ(mg);let i=0;cx.globalAlpha=.5*q;
  for(const b of G.eb){if(b.dl>0)continue;if(++i>90)break;const ox=Math.sin(G.t*1.6+i*1.7)*16,oy=Math.cos(G.t*1.3+i*2.3)*12;cx.fillStyle=COL[b.c][0];cx.beginPath();cx.arc(b.x+ox+(i%2?14:-14),b.y+oy,b.r,0,TAU);cx.fill()}cx.globalAlpha=1}};
/* 敵の見た目 */
const SPR5={};
SPR5.wisp=(c,t)=>{const f=Math.sin(t*9)*2;c.fillStyle='rgba(255,170,80,.2)';c.beginPath();c.arc(0,0,15,0,TAU);c.fill();
 c.fillStyle='#ff9a3c';c.beginPath();c.moveTo(0,-15-f);c.quadraticCurveTo(11,-2,8,6);c.quadraticCurveTo(0,13,-8,6);c.quadraticCurveTo(-11,-2,0,-15-f);c.fill();
 c.fillStyle='#ffe08a';c.beginPath();c.ellipse(0,3,5,6,0,0,TAU);c.fill();c.fillStyle='#3a1a08';c.beginPath();c.arc(-2.4,2,1.3,0,TAU);c.arc(2.4,2,1.3,0,TAU);c.fill()};
SPR5.kappa=(c,t)=>{const h=Math.abs(Math.sin(t*5))*3;c.translate(0,-h);c.fillStyle='#7a5a3a';c.beginPath();c.moveTo(-12,14);c.lineTo(0,-4);c.lineTo(12,14);c.fill();
 c.fillStyle='#d9c7a8';c.beginPath();c.arc(0,-7,7,0,TAU);c.fill();c.fillStyle='#eeeae0';c.beginPath();c.ellipse(0,-12,9,4,0,Math.PI,TAU);c.fill();
 c.fillStyle='#2a1a10';c.fillRect(-4,-8,2.4,1.4);c.fillRect(1.6,-8,2.4,1.4);c.fillStyle='#c9a46a';c.beginPath();c.arc(11,2,4,0,TAU);c.fill();
 c.fillStyle='rgba(230,200,140,.7)';for(let i=0;i<4;i++){c.beginPath();c.arc(14+i*3,-2+Math.sin(t*8+i)*3,1.2,0,TAU);c.fill()}c.translate(0,h)};
SPR5.kasa=(c,t)=>{c.strokeStyle='rgba(220,240,255,.8)';c.lineWidth=2.4;c.lineCap='round';for(let i=0;i<3;i++){c.beginPath();const o=Math.sin(t*6+i)*3;c.moveTo(-16,-6+i*6+o);c.quadraticCurveTo(-4,-12+i*6,6,-6+i*6-o);c.quadraticCurveTo(14,0+i*6,8,4+i*6);c.stroke()}c.lineCap='butt';
 c.fillStyle='#eaf6ff';c.beginPath();c.arc(-6,-4,5,0,TAU);c.fill();c.fillStyle='#24405a';c.beginPath();c.arc(-8,-5,1.2,0,TAU);c.arc(-4,-5,1.2,0,TAU);c.fill()};
SPR5.funa=(c,t)=>{for(let i=5;i>=0;i--){const x=-i*5,y=Math.sin(t*6-i*.9)*4;c.fillStyle=i%2?'#b88a4a':'#d2a35c';c.beginPath();c.arc(x,y,6-i*.5,0,TAU);c.fill()}
 c.fillStyle='#d2a35c';c.beginPath();c.ellipse(6,Math.sin(t*6)*4,8,6,0,0,TAU);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.arc(8,Math.sin(t*6)*4-2,1.6,0,TAU);c.fill();
 c.strokeStyle='#c8302a';c.lineWidth=1.2;c.beginPath();c.moveTo(13,Math.sin(t*6)*4);c.lineTo(18,Math.sin(t*6)*4+(Math.sin(t*20)>0?2:-2));c.stroke()};
SPR5.lantern=(c,t)=>{const w=Math.sin(t*3)*1.5;c.fillStyle='#c79a5a';c.beginPath();c.moveTo(-16,14);c.quadraticCurveTo(-14,-14,0,-16);c.quadraticCurveTo(14,-14,16,14);c.closePath();c.fill();
 c.fillStyle='#a77c42';for(let i=0;i<5;i++){c.beginPath();c.arc(-12+i*6,14+w*.3,3,0,TAU);c.fill()}
 c.fillStyle='#1c1008';c.beginPath();c.ellipse(-5,-3,2.6,3.6,0,0,TAU);c.ellipse(5,-3,2.6,3.6,0,0,TAU);c.fill();c.beginPath();c.ellipse(0,6,4,2+Math.abs(w),0,0,TAU);c.fill()};
SPR5.kurage=(c,t)=>{const s=Math.sin(t*4);c.strokeStyle='#efe6d2';c.lineWidth=2.4;c.lineCap='round';
 c.beginPath();c.moveTo(-12,0);c.quadraticCurveTo(-6,-12,0,-2);c.quadraticCurveTo(6,-12,12,0);c.stroke();
 for(const [x,o] of[[-10,s],[-4,-s],[4,s],[10,-s]]){c.beginPath();c.moveTo(x,2);c.lineTo(x+o*3,14);c.stroke()}
 c.beginPath();c.moveTo(12,0);c.lineTo(16,-10);c.stroke();c.fillStyle='#efe6d2';c.beginPath();c.ellipse(19,-12,5,3.4,.3,0,TAU);c.fill();
 c.fillStyle='#ff9a3c';c.beginPath();c.arc(20,-13,1.2,0,TAU);c.fill();c.lineWidth=1.4;for(let i=-8;i<=8;i+=4){c.beginPath();c.moveTo(i,-3);c.lineTo(i,3);c.stroke()}c.lineCap='butt'};
SPR5.kama=(c,t)=>{const w=Math.sin(t*8)*2;c.fillStyle='#3d2a1e';c.beginPath();c.ellipse(0,4,8,10,0,0,TAU);c.fill();
 c.strokeStyle='#3d2a1e';c.lineWidth=2;for(const k of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(k*6,i*5);c.lineTo(k*14,i*5+4+w*k);c.stroke()}
 c.fillStyle='#5a3e2a';for(const k of[-1,1]){c.beginPath();c.ellipse(k*11,-8,5,3.4,k*.5,0,TAU);c.fill()}
 c.strokeStyle='#5a3e2a';c.lineWidth=3;c.beginPath();c.moveTo(0,14);c.quadraticCurveTo(10,22,4,-14-w);c.stroke();c.fillStyle='#e8402a';c.beginPath();c.arc(4,-15-w,2.6,0,TAU);c.fill();
 c.fillStyle='#ffd23f';c.beginPath();c.arc(-2.5,0,1.3,0,TAU);c.arc(2.5,0,1.3,0,TAU);c.fill()};
SPR5.ei=(c,t)=>{const s=Math.sin(t*4);c.fillStyle='#8a7a5a';c.beginPath();c.ellipse(0,0,17,9,s*.08,0,TAU);c.fill();
 c.fillStyle='#d8c9a0';c.beginPath();c.ellipse(2,4,12,4,0,0,Math.PI);c.fill();
 c.fillStyle='#8a7a5a';c.beginPath();c.moveTo(-15,0);c.lineTo(-24,-7+s*3);c.lineTo(-22,0);c.lineTo(-24,7-s*3);c.fill();
 c.fillStyle='#1c1408';c.beginPath();c.arc(10,-2,1.6,0,TAU);c.fill();c.fillStyle='rgba(232,206,150,.8)';for(let i=0;i<3;i++){c.beginPath();c.arc(4+i*2,-11-((t*20+i*4)%8),1.4,0,TAU);c.fill()}};
for(const k in SPR5)SPR['s5'+k]=SPR5[k];
/* ボスの見た目 */
SPR.b19=(c,t)=>{const w=Math.sin(t*2);c.fillStyle='#6b4a2e';c.beginPath();c.moveTo(-24,34);c.lineTo(-14,0);c.lineTo(14,0);c.lineTo(24,34);c.fill();
 c.fillStyle='#d9c7a8';c.beginPath();c.ellipse(0,-10,14,15,0,0,TAU);c.fill();c.fillStyle='#f2efe6';c.beginPath();c.ellipse(0,-22,17,8,0,Math.PI,TAU);c.fill();
 for(let i=0;i<7;i++){c.beginPath();c.ellipse(-14+i*4.6,-20+Math.sin(t*3+i)*1.5,3,6,0,0,TAU);c.fill()}
 c.fillStyle='#2a1a10';c.beginPath();c.ellipse(-5,-11,2.4,1.4,0,0,TAU);c.ellipse(5,-11,2.4,1.4,0,0,TAU);c.fill();c.strokeStyle='#2a1a10';c.lineWidth=1.4;c.beginPath();c.moveTo(-5,-2);c.quadraticCurveTo(0,1,5,-2);c.stroke();
 c.fillStyle='#c9a46a';c.beginPath();c.ellipse(-20,8,8,10,0,0,TAU);c.fill();c.fillStyle='#a77c42';c.fillRect(-26,0,12,3);
 c.save();c.translate(20,4);c.rotate(-.8+w*.5);c.fillStyle='#d9c7a8';c.beginPath();c.arc(0,0,4,0,TAU);c.fill();c.fillStyle='rgba(232,206,150,.85)';for(let i=0;i<8;i++){c.beginPath();c.arc(6+i*3,-2+Math.sin(t*9+i)*4,1.6,0,TAU);c.fill()}c.restore()};
SPR.b20=(c,t)=>{const w=Math.sin(t*3)*3;c.fillStyle='#4a2a1a';c.beginPath();c.ellipse(0,6,18,22,0,0,TAU);c.fill();
 c.strokeStyle='#4a2a1a';c.lineWidth=3;for(const k of[-1,1])for(let i=0;i<4;i++){c.beginPath();c.moveTo(k*14,-4+i*7);c.lineTo(k*30,i*7+w*k);c.lineTo(k*34,8+i*7);c.stroke()}
 c.fillStyle='#6b3a22';for(const k of[-1,1]){c.save();c.translate(k*24,-22);c.rotate(k*(.3+Math.sin(t*4)*.15));c.beginPath();c.ellipse(0,0,8,12,0,0,TAU);c.fill();c.fillStyle='#2a140c';c.beginPath();c.moveTo(-2,-12);c.lineTo(0,-2);c.lineTo(2,-12);c.fill();c.restore()}
 c.strokeStyle='#6b3a22';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(0,26);c.quadraticCurveTo(26,40,16,-6);c.quadraticCurveTo(10,-24,0,-30+w);c.stroke();c.lineCap='butt';
 c.fillStyle='#e8402a';c.beginPath();c.moveTo(-4,-30+w);c.lineTo(0,-40+w);c.lineTo(4,-30+w);c.fill();
 c.fillStyle='#ffd23f';for(const x of[-6,-2,2,6]){c.beginPath();c.arc(x,-8,1.6,0,TAU);c.fill()}};
SPR.b21=(c,t)=>{const o=.5+.5*Math.sin(t*1.5);
 c.fillStyle='rgba(200,230,255,.12)';for(let i=0;i<3;i++){c.beginPath();c.ellipse(0,-30-i*10,40+i*12,10+i*4,0,0,TAU);c.fill()}
 c.fillStyle='rgba(255,240,200,.35)';for(let i=0;i<4;i++){const x=-30+i*20;c.fillRect(x,-60-Math.sin(t*2+i)*4,6,24)}
 c.fillStyle='#cfc2b0';c.beginPath();c.moveTo(-34,8);c.quadraticCurveTo(0,-30-o*10,34,8);c.closePath();c.fill();
 c.strokeStyle='#a8977e';c.lineWidth=2;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*8,8);c.lineTo(i*5,-14-o*6);c.stroke()}
 c.fillStyle='#bfae94';c.beginPath();c.moveTo(-34,8);c.quadraticCurveTo(0,30,34,8);c.closePath();c.fill();
 c.fillStyle='#ffe7f0';c.beginPath();c.arc(0,4,9,0,TAU);c.fill();c.fillStyle='rgba(255,200,230,'+(.5+.5*o)+')';c.beginPath();c.arc(0,4,5,0,TAU);c.fill()};
/* ボスの攻撃（ビームなし） */
const upBoss5=(b,dt,x,y,T,dens)=>{
 if(b.boss===19){
  if(b.ph===0){if(b.cd<=0){b.cd=.5/dens;const a=aim(x,y);for(let i=0;i<9;i++)shot(x+18,y+4,a+(R()-.5)*.7,90+R()*90,'w',3.5)}if(b.cd2<=0){b.cd2=1.6;ring(x,y,dn(14),80,R()*TAU,'r',4.5)}}
  else if(b.ph===1){if(b.cd<=0){b.cd=1.25/dens;const g=R()*(W-110)+20;for(let xx=10;xx<W;xx+=22)if(xx<g||xx>g+80)shot(xx,-6,Math.PI/2,85,'w',4)}if(b.cd2<=0){b.cd2=.9;fan(x,y,aim(x,y),3,.25,200,'r',4)}}
  else{if(b.cd<=0){b.cd=.1/dens;ring(x,y,2,90,T*2.2,'w',4,{turn:1,tt:.8})}if(b.cd2<=0){b.cd2=.55/dens;const a=aim(x,y);for(let i=0;i<7;i++)shot(x,y,a+(R()-.5)*.6,110+R()*70,'r',3.5)}}}
 else if(b.boss===20){
  const claws=(c)=>{for(const k of[-1,1])fan(x+k*24,y-10,aim(x+k*24,y-10),3,.3,175,c,4)};
  const sting=()=>{const a=aim(x,y-30);for(let i=0;i<7;i++)shot(x,y-30,a,250,'p',4,{dl:i*.05})};
  if(b.ph===0){if(b.cd<=0){b.cd=.9/dens;claws('r')}if(b.cd2<=0){b.cd2=1.7;sting()}}
  else if(b.ph===1){if(b.cd<=0){b.cd=1.1/dens;const o=R()*TAU;ring(x,y,dn(18),130,o,'g',4.5,{acc:-110,max:130});}if(b.cd2<=0){b.cd2=1.1;sting()}if(b.cd3<=0){b.cd3=.5/dens;claws('w')}}
  else{if(b.cd<=0){b.cd=.85/dens;claws('r');sting()}if(b.cd2<=0){b.cd2=1.3/dens;ring(x,y,dn(20),75,R()*TAU,'g',4.5)}if(b.cd3<=0){b.cd3=.16/dens;shot(x+(R()-.5)*70,y+20,Math.PI*(.2+R()*.6),70+R()*40,'w',3.5)}}}
 else if(b.boss===21){
  const pearl=()=>{const sx=20+R()*(W-40),sy=40+R()*H*.35;fx(sx,sy,'#ffe7f0',8,60);ring(sx,sy,dn(10),70,R()*TAU,'p',4.5)};
  if(b.ph===0){if(b.cd<=0){b.cd=.9/dens;pearl()}if(b.cd2<=0){b.cd2=1.4;fan(x,y,aim(x,y),5,.5,160,'w',4)}}
  else if(b.ph===1){if(b.cd<=0){b.cd=1.1/dens;const n=dn(12);for(let i=0;i<n;i++){const a=i*TAU/n+T;shot3(x+Math.cos(a)*60,y+Math.sin(a)*45,a,0,'p',5,null,{eye:.9,ev:175})}}if(b.cd2<=0){b.cd2=.28/dens;shot(x+(R()-.5)*80,y,Math.PI*(.25+R()*.5),70+R()*50,'w',3.5)}}
  else if(b.ph===2){if(b.cd<=0){b.cd=.13/dens;ring(x,y,3,95,T*1.5,'c',4,{turn:.6,tt:1.2})}if(b.cd2<=0){b.cd2=1.5;for(const s of[-1,1])shot3(x+s*30,y,Math.PI/2+s*.8,90,'p',6,null,{hm:1.6})}}
  else{if(b.cd<=0){b.cd=1/dens;pearl();pearl()}if(b.cd2<=0){b.cd2=.9/dens;const o=R()*TAU;ring(x,y,dn(20),80,o,'w',4.5)}if(b.cd3<=0){b.cd3=.15/dens;shot(x,y,Math.PI*(.15+R()*.7),60+R()*60,'c',3.5)}}}};
/* 敵の動きと撃ち方 */
const act5Enemy=(e,dt)=>{const dens=G.D.dens,n=G.wave,P=G.P;e.t+=dt;e.cd-=dt;e.hf-=dt;
 const on=()=>e.x>8&&e.x<W-8&&e.y>8&&e.y<H*.66;
 if(!e.i5){e.i5=1;e.cd=.6+R()*.6;
  if(e.k==='kappa'){e.x0=e.x}
  if(e.k==='kama'){e.ty=70+R()*110;e.st=0}
  if(e.k==='ei'){e.y0=60+R()*120}
  if(e.k==='lantern'){e.x=40+R()*(W-80);e.y=e.ty=60+R()*170;e.up=0;e.t=0}}
 switch(e.k){
 case'wisp':e.y+=62*dt;e.x=e.x0+Math.sin(e.t*2.6)*26;
  if(e.cd<=0&&on()){e.cd=1.6/dens;fan(e.x,e.y,aim(e.x,e.y),n>=6?3:1,.25,135,'r',4)}
  e.tr=(e.tr||0)-dt;if(e.tr<=0&&on()){e.tr=.32/dens;shot(e.x,e.y,Math.PI/2+(R()-.5)*.4,35,'w',3.5,{acc:30,max:90})}
  if(e.y>H+30)e.dead=2;break;
 case'kappa':{const hop=Math.abs(Math.sin(e.t*2.4));e.y+=(40+hop*70)*dt;e.x=e.x0+Math.sin(e.t*1.2)*30;
  if(e.cd<=0&&on()){e.cd=1.7/dens;const a=aim(e.x,e.y),k=n>=6?10:7;for(let i=0;i<k;i++)shot(e.x,e.y,a+(R()-.5)*.75,80+R()*80,'w',3.5)}
  if(e.y>H+30)e.dead=2;break}
 case'kasa':e.x+=e.s*105*dt;e.y=e.y0+Math.sin(e.t*3)*18;
  if(e.cd<=0&&e.x>10&&e.x<W-10){e.cd=.75/dens;const a=Math.PI/2-e.s*.5;for(const o of(n>=6?[-.2,0,.2]:[-.12,.12]))shot(e.x,e.y,a+o,95,'c',4,{turn:e.s*.9,tt:1.1})}
  if(e.t>1&&(e.x<-40||e.x>W+40))e.dead=2;break;
 case'funa':e.x+=e.s*70*dt;e.y=e.y0+Math.sin(e.t*3.4)*22;
  if(e.cd<=0&&e.x>10&&e.x<W-10){e.cd=1.1/dens;const a=Math.atan2(Math.cos(e.t*3.4)*22*3.4,e.s*70);for(const s of[-1,1])shot(e.x,e.y,a+s*Math.PI/2,90,'g',4);if(n>=6)shot(e.x,e.y,aim(e.x,e.y),150,'w',4)}
  if(e.t>1&&(e.x<-40||e.x>W+40))e.dead=2;break;
 case'lantern':{const cyc=e.t%3.2;e.up=cyc<.5?cyc/.5:cyc<2.6?1:cyc<3.1?1-(cyc-2.6)/.5:0;e.y=e.ty+(1-e.up)*14;
  if(cyc>=3.1&&!e.mv){e.mv=1;if(e.t>9){e.dead=2;break}e.x=40+R()*(W-80);e.ty=60+R()*170;fx(e.x,e.ty+10,'#d2a35c',10,70)}if(cyc<3.1)e.mv=0;
  if(cyc>.5&&cyc<.6&&!e.rg){e.rg=1;ring(e.x,e.y,dn(n>=6?16:12),40,R()*TAU,'w',4.5,{acc:70,max:150});snd(180,.12,'sine',.03,120)}if(cyc>1)e.rg=0;
  break}
 case'kurage':e.x+=e.s*32*dt;if(e.t<1.2)e.y+=(e.ty-e.y)*Math.min(1,dt*3);
  if(e.cd<=0&&e.x>14&&e.x<W-14){e.cd=1.5/dens;for(const o of[-24,0,24])shot(e.x+o,e.y+10,Math.PI/2,70,'r',6.5,{acc:25,max:120})}
  if(e.t>1.2&&(e.x<-50||e.x>W+50))e.dead=2;break;
 case'kama':if(e.st===0){e.y+=(e.ty-e.y)*Math.min(1,dt*2.5);if(e.t>1.2){e.st=1;e.wu=.6}}
  else if(e.st===1){e.wu-=dt;if(e.wu<=0){e.st=2;const a=aim(e.x,e.y);for(let i=0;i<(n>=6?7:5);i++)shot(e.x,e.y,a,230,'p',4,{dl:i*.05});e.cd=1.6/dens}}
  else{e.cd-=0;if(e.cd<=0){e.st=1;e.wu=.6}if(e.t>7)e.y-=90*dt}
  if(e.t>7&&e.y<-40)e.dead=2;break;
 case'ei':{e.x+=e.s*95*dt;const j=Math.max(0,Math.sin(e.t*2.2));e.y=e.y0-j*40;
  if(e.cd<=0&&j>.9&&e.x>10&&e.x<W-10){e.cd=1.3/dens;for(let i=0;i<(n>=6?9:6);i++){const s=i%2?1:-1;shot(e.x,e.y,-Math.PI/2+s*(.2+R()*.5),110+R()*40,'c',4,{turn:-s*2.4,tt:1.3})}}
  if(e.t>.5&&(e.x<-40||e.x>W+40))e.dead=2;break}
 }};
/* 大蠍の子が尾をふり上げたときの光 */
const act5Warn=()=>{for(const e of G.en)if(e.k==='kama'&&e.st===1){cx.globalAlpha=.5+.5*Math.sin(G.t*30);cx.strokeStyle='#ff5a3c';cx.lineWidth=2;cx.beginPath();cx.arc(e.x,e.y,16,0,TAU);cx.stroke();cx.globalAlpha=1}};
/* 背景：月の砂漠 */
const DUN5=[];for(let i=0;i<30;i++)DUN5.push({x:R()*W,y:R()*H*.45,s:R()*1.2+.3});
const drawBg5=t=>{const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#141238');g.addColorStop(.5,'#2a2148');g.addColorStop(.75,'#5a4236');g.addColorStop(1,'#3a2a20');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 cx.fillStyle='rgba(255,250,230,.7)';for(const s of DUN5){cx.globalAlpha=.3+.5*Math.abs(Math.sin(t+s.x));cx.fillRect(s.x,s.y,s.s,s.s)}cx.globalAlpha=1;
 cx.fillStyle='rgba(255,240,200,.08)';cx.beginPath();cx.arc(280,80,50,0,TAU);cx.fill();cx.fillStyle='#f3e6c4';cx.beginPath();cx.arc(280,80,26,0,TAU);cx.fill();
 cx.fillStyle='#3e2e3a';cx.beginPath();cx.moveTo(40,300);cx.lineTo(95,230);cx.lineTo(150,300);cx.fill();cx.beginPath();cx.moveTo(130,300);cx.lineTo(165,258);cx.lineTo(200,300);cx.fill();
 const dune=(base,amp,col,sp,ph)=>{cx.fillStyle=col;cx.beginPath();cx.moveTo(0,H);for(let x=0;x<=W;x+=12)cx.lineTo(x,base+Math.sin((x+t*sp)*.018+ph)*amp+Math.sin((x+t*sp)*.041+ph*2)*amp*.4);cx.lineTo(W,H);cx.fill()};
 dune(300,14,'#4a3428',6,0);dune(380,18,'#5e4330',12,1.3);dune(470,20,'#6e4f36',20,2.1);dune(560,16,'#5a3f2b',30,.7);
 cx.fillStyle='rgba(232,206,150,.25)';for(let i=0;i<24;i++){const x=((i*53+t*40)%W),y=(i*97+t*15)%H;cx.fillRect(x,y,2,1)}};
