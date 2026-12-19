/* ===== 第三幕「深い森と山」 ===== */
const SUB4={nami:'深い森の妖怪たちに挑む',oni:'森の百鬼夜行',shura:'山が牙をむく夜',mugen:'山の神の怒りを越えろ。霊力は半分'};
const MUL4={nami:2,oni:3,shura:5.2,mugen:10};
const DIFFS4=DIFFS.map(d=>Object.assign({},d,{id:d.id+'3',sub:SUB4[d.id],spd:d.spd*1.06*1.06,dens:d.dens*1.07*1.06,mul:MUL4[d.id]}));
const BID4=[16,17,18];
BOSS[16]={name:'山姥',hp:480,ph:[1,.66,.33],r:32,sc:100000};
BOSS[17]={name:'大百足',hp:760,ph:[1,.66,.33],r:34,sc:200000};
BOSS[18]={name:'山の神',hp:1100,ph:[1,.75,.5,.25],r:36,sc:300000};
const K4N={wisp:'木霊',kappa:'烏天狗',kasa:'野衾',funa:'山彦',lantern:'化け狸',kurage:'大蝦蟇',kama:'送り狼',ei:'野槌'};
/* 怪：5つだけ。3晩に1回の夜に、ときどき起きる */
const EV6K=['flipH','flipV','spin','zoom','dark'];
const omen4=n=>n%3===0;
/* 敵の見た目 */
const SPR4={};
SPR4.wisp=(c,t)=>{const s=Math.sin(t*4)*1.5;c.fillStyle='rgba(170,255,190,.18)';c.beginPath();c.arc(0,0,15,0,TAU);c.fill();
 c.fillStyle='#eef7e6';c.beginPath();c.ellipse(0,1+s*.3,10,12,0,0,TAU);c.fill();
 c.fillStyle='#1a2418';c.beginPath();c.arc(-3.6,-1,1.9,0,TAU);c.arc(3.6,-1,1.9,0,TAU);c.fill();c.beginPath();c.ellipse(0,5,1.8,2.6+s*.4,0,0,TAU);c.fill()};
SPR4.kappa=(c,t)=>{const w=Math.sin(t*10)*6;c.fillStyle='#3d3d4e';
 for(const k of[-1,1]){c.beginPath();c.moveTo(k*5,-2);c.quadraticCurveTo(k*18,-8+w,k*22,4+w*.5);c.lineTo(k*8,6);c.fill()}
 c.beginPath();c.ellipse(0,3,7,10,0,0,TAU);c.fill();c.fillStyle='#c8302a';c.beginPath();c.arc(0,-6,5.5,0,TAU);c.fill();
 c.fillStyle='#f2c14e';c.beginPath();c.moveTo(-2,-5);c.lineTo(0,2);c.lineTo(2,-5);c.fill();c.fillStyle='#fff';c.fillRect(-4,-8,2,1.6);c.fillRect(2,-8,2,1.6);
 c.fillStyle='#e9e2cf';c.fillRect(-4,-12,8,2.4)};
SPR4.kasa=(c,t)=>{const w=Math.sin(t*6)*3;c.fillStyle='#8a5a34';c.beginPath();c.moveTo(-18,-2+w);c.quadraticCurveTo(0,-12,18,-2-w);c.lineTo(14,10);c.quadraticCurveTo(0,4,-14,10);c.closePath();c.fill();
 c.fillStyle='#b98352';c.beginPath();c.ellipse(0,0,6,8,0,0,TAU);c.fill();c.fillStyle='#1b120c';c.beginPath();c.arc(-2.5,-3,1.6,0,TAU);c.arc(2.5,-3,1.6,0,TAU);c.fill();
 c.strokeStyle='#5a3a20';c.lineWidth=2;c.beginPath();c.moveTo(0,8);c.quadraticCurveTo(4,16,0,20);c.stroke()};
SPR4.funa=(c,t)=>{const o=Math.sin(t*5)*1.2;c.fillStyle='#a9b0a4';c.beginPath();for(let i=0;i<14;i++){const a=i*TAU/14,r=i%2?11:14;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();
 c.fillStyle='#d6dccf';c.beginPath();c.arc(0,0,9,0,TAU);c.fill();c.fillStyle='#24221e';c.beginPath();c.arc(-3.5,-2.5,2,0,TAU);c.arc(3.5,-2.5,2,0,TAU);c.fill();
 c.beginPath();c.ellipse(0,4,4,2.6+o,0,0,TAU);c.fill();c.strokeStyle='rgba(214,220,207,.5)';c.lineWidth=1.2;for(const r of[17,21]){c.beginPath();c.arc(0,0,r+o*2,-.5,.5);c.stroke();c.beginPath();c.arc(0,0,r+o*2,Math.PI-.5,Math.PI+.5);c.stroke()}};
SPR4.lantern=(c,t)=>{const b=Math.sin(t*3)*1.2;c.fillStyle='#7a5232';c.beginPath();c.ellipse(0,4,15,14,0,0,TAU);c.fill();
 c.fillStyle='#e8d2a8';c.beginPath();c.ellipse(0,8+b*.3,9,8,0,0,TAU);c.fill();
 c.fillStyle='#7a5232';c.beginPath();c.arc(-9,-10,4,0,TAU);c.arc(9,-10,4,0,TAU);c.fill();
 c.fillStyle='#2a1a10';c.beginPath();c.ellipse(-5,-3,4,3,0,0,TAU);c.ellipse(5,-3,4,3,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-5,-3,1.3,0,TAU);c.arc(5,-3,1.3,0,TAU);c.fill();
 c.fillStyle='#5cc489';c.save();c.translate(0,-15+b);c.rotate(.4);c.beginPath();c.ellipse(0,0,4,7,0,0,TAU);c.fill();c.restore()};
SPR4.kurage=(c,t)=>{const p=1+Math.sin(t*3)*.06;c.save();c.scale(p,1/p);c.fillStyle='#4f7a3a';c.beginPath();c.ellipse(0,4,17,13,0,0,TAU);c.fill();
 c.fillStyle='#8fb56a';c.beginPath();c.ellipse(0,9,11,6,0,0,TAU);c.fill();c.fillStyle='#3a5a2a';for(const [x,y]of[[-9,0],[8,-2],[2,6],[-4,-6]]){c.beginPath();c.arc(x,y,2,0,TAU);c.fill()}
 c.fillStyle='#f2c14e';c.beginPath();c.arc(-7,-7,4,0,TAU);c.arc(7,-7,4,0,TAU);c.fill();c.fillStyle='#120d14';c.fillRect(-9,-7.6,4,1.4);c.fillRect(5,-7.6,4,1.4);c.restore()};
SPR4.kama=(c,t)=>{const w=Math.sin(t*12)*2;c.fillStyle='#6d6f78';c.beginPath();c.moveTo(-14,4);c.lineTo(-4,-8);c.lineTo(-6,-15);c.lineTo(0,-10);c.lineTo(6,-15);c.lineTo(4,-8);c.lineTo(14,4);c.lineTo(0,12);c.closePath();c.fill();
 c.fillStyle='#b7bac4';c.beginPath();c.moveTo(-5,4);c.lineTo(0,12);c.lineTo(5,4);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.moveTo(-8,-2);c.lineTo(-3,-3);c.lineTo(-4,0);c.fill();c.beginPath();c.moveTo(8,-2);c.lineTo(3,-3);c.lineTo(4,0);c.fill();
 c.strokeStyle='rgba(183,186,196,.5)';c.lineWidth=2;c.beginPath();c.moveTo(-16,8+w);c.lineTo(-24,10);c.moveTo(16,8-w);c.lineTo(24,10);c.stroke()};
SPR4.ei=(c,t)=>{c.fillStyle='#8c6b3e';c.beginPath();c.ellipse(0,0,16,9,Math.sin(t*4)*.15,0,TAU);c.fill();c.fillStyle='#b48c55';for(let i=-2;i<=2;i++){c.fillRect(i*6-1,-7,2,14)}
 c.fillStyle='#3a1c10';c.beginPath();c.ellipse(-10,2,4,3+Math.abs(Math.sin(t*5))*2,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-8,-4,1.6,0,TAU);c.fill()};
/* ボスの見た目 */
SPR.b16=(c,t)=>{const w=Math.sin(t*2);
 c.fillStyle='#e9e6dc';for(let i=0;i<11;i++){const a=Math.PI*(.05+i*.09),l=30+Math.sin(t*3+i)*6;c.beginPath();c.moveTo(0,-8);c.lineTo(Math.cos(a)*l*1.1,-8+Math.sin(a)*l);c.lineTo(Math.cos(a+.08)*(l-10),-8+Math.sin(a+.08)*(l-10));c.fill()}
 c.fillStyle='#5b3a2e';c.beginPath();c.moveTo(-20,6);c.lineTo(20,6);c.lineTo(26,34);c.lineTo(-26,34);c.fill();
 c.fillStyle='#a8836a';c.beginPath();c.ellipse(0,-6,13,15,0,0,TAU);c.fill();c.fillStyle='#e9e6dc';c.beginPath();c.ellipse(0,-18,15,7,0,Math.PI,TAU);c.fill();
 c.fillStyle='#ffd23f';c.beginPath();c.arc(-5,-7,2.4,0,TAU);c.arc(5,-7,2.4,0,TAU);c.fill();c.fillStyle='#120d14';c.beginPath();c.arc(-5,-7,1,0,TAU);c.arc(5,-7,1,0,TAU);c.fill();
 c.fillStyle='#6b1d18';c.beginPath();c.moveTo(-6,1);c.quadraticCurveTo(0,6,6,1);c.quadraticCurveTo(0,3,-6,1);c.fill();c.fillStyle='#fff';c.fillRect(-3,1,1.6,2.4);c.fillRect(1.6,1,1.6,2.4);
 c.save();c.translate(24,14);c.rotate(-.6+w*.3);c.fillStyle='#5a3a20';c.fillRect(-2,0,4,10);c.fillStyle='#d9dde3';c.beginPath();c.moveTo(-3,0);c.lineTo(-3,-20);c.quadraticCurveTo(5,-14,3,0);c.fill();c.restore()};
SPR.b17=(c,t)=>{c.lineCap='round';for(let i=7;i>=0;i--){const x=(i-3.5)*11,y=Math.sin(t*3+i*.8)*6+i*1.5;
  c.strokeStyle='#e8b04a';c.lineWidth=2;for(const k of[-1,1]){c.beginPath();c.moveTo(x,y);c.lineTo(x+k*2+Math.sin(t*10+i)*2,y+k*13);c.stroke()}
  c.fillStyle=i%2?'#7a1f16':'#9c2a1c';c.beginPath();c.ellipse(x,y,7.5,9,0,0,TAU);c.fill();c.fillStyle='#2b0f0b';c.fillRect(x-6,y-1,12,2)}
 const hx=-44,hy=Math.sin(t*3-.8)*6;c.fillStyle='#b8321f';c.beginPath();c.ellipse(hx,hy,10,10,0,0,TAU);c.fill();
 c.strokeStyle='#e8b04a';c.lineWidth=2.4;c.beginPath();c.moveTo(hx-6,hy-6);c.quadraticCurveTo(hx-18,hy-14,hx-14,hy-24);c.moveTo(hx-6,hy+6);c.quadraticCurveTo(hx-18,hy+14,hx-14,hy+24);c.stroke();
 c.fillStyle='#ffd23f';c.beginPath();c.arc(hx-3,hy-4,2.2,0,TAU);c.arc(hx-3,hy+4,2.2,0,TAU);c.fill();c.lineCap='butt'};
SPR.b18=(c,t)=>{const g=.5+.5*Math.sin(t*2);
 c.fillStyle='rgba(120,230,150,'+(.12+.08*g)+')';c.beginPath();c.arc(0,0,44,0,TAU);c.fill();
 c.strokeStyle='#d8c39a';c.lineWidth=3.5;c.lineCap='round';for(const k of[-1,1]){c.beginPath();c.moveTo(k*8,-18);c.lineTo(k*20,-36);c.lineTo(k*32,-42);c.moveTo(k*15,-28);c.lineTo(k*28,-28);c.moveTo(k*20,-36);c.lineTo(k*22,-50);c.stroke()}c.lineCap='butt';
 c.fillStyle='#2f6b45';c.beginPath();c.moveTo(-26,-4);c.quadraticCurveTo(-30,26,-14,36);c.lineTo(14,36);c.quadraticCurveTo(30,26,26,-4);c.fill();
 c.fillStyle='#5cc489';for(let i=0;i<6;i++){const x=-22+i*9;c.beginPath();c.ellipse(x,30+Math.sin(t*3+i)*2,5,8,0,0,TAU);c.fill()}
 c.fillStyle='#efe6cf';c.beginPath();c.ellipse(0,-6,14,18,0,0,TAU);c.fill();
 c.fillStyle='#120d14';c.beginPath();c.ellipse(0,4,7,5,0,0,TAU);c.fill();
 c.fillStyle='rgba(140,255,170,'+(.6+.4*g)+')';c.beginPath();c.ellipse(-6,-8,3.4,2.2,0,0,TAU);c.ellipse(6,-8,3.4,2.2,0,0,TAU);c.fill()};
/* ボスの攻撃（ビームなし） */
const upBoss4=(b,dt,x,y,T,dens)=>{
 if(b.boss===16){
  if(b.ph===0){if(b.cd<=0){b.cd=.14/dens;ring(x,y,2,95,T*1.7,'g',4)}if(b.cd2<=0){b.cd2=.9;fan(x,y,aim(x,y),3,.2,230,'w',4)}}
  else if(b.ph===1){if(b.cd<=0){b.cd=.07/dens;const s=R()<.5?1:-1;shot(14+R()*(W-28),-8,Math.PI/2,70+R()*40,'g',4,{turn:s*.5,tt:2.2})}if(b.cd2<=0){b.cd2=1.5;ring(x,y,dn(14),88,R()*TAU,'w',4.5)}}
  else{if(b.cd<=0){b.cd=.12/dens;ring(x,y,3,100,T*1.6,'g',4,{turn:.7,tt:1.2});ring(x,y,3,100,-T*1.6,'p',4,{turn:-.7,tt:1.2})}if(b.cd2<=0){b.cd2=1.2;const a=aim(x,y);for(const o of[-.22,0,.22])for(let i=0;i<5;i++)shot(x,y,a+o,240,'w',3.5,{dl:i*.04})}}}
 else if(b.boss===17){
  if(b.ph===0){if(b.cd<=0){b.cd=.13/dens;const i=Math.floor(R()*8),sx=x+(i-3.5)*11,sy=y+Math.sin(T*3+i*.8)*6;shot(sx,sy,Math.PI/2+(R()-.5)*.5,90+R()*30,'r',4)}if(b.cd2<=0){b.cd2=1.5;fan(x,y,aim(x,y),5,.6,165,'w',4)}}
  else if(b.ph===1){if(b.cd<=0){b.cd=.16/dens;const yy=60+R()*H*.5;shot(-6,yy,(R()-.5)*.2,120,'r',4);shot(W+6,60+R()*H*.5,Math.PI+(R()-.5)*.2,120,'r',4)}if(b.cd2<=0){b.cd2=1.6;ring(x,y,dn(16),80,R()*TAU,'w',4.5)}}
  else{if(b.cd<=0){b.cd=.85/dens;const o=R()*TAU,n=dn(12);for(let i=0;i<n;i++)shot3(x,y,o+i*TAU/n,105,'r',4.5,null,{bn:1})}if(b.cd2<=0){b.cd2=.5;fan(x,y,aim(x,y),3,.3,190,'w',4)}if(b.cd3<=0){b.cd3=.2/dens;shot(x+(R()-.5)*90,y,Math.PI*(.2+R()*.6),70+R()*50,'p',3.5)}}}
 else if(b.boss===18){
  const ant=(v,c)=>{for(let i=0;i<7;i++)shot(x,y,Math.PI/2+(i-3)*.34+Math.sin(T*1.1)*.4,v,c,4)};
  if(b.ph===0){if(b.cd<=0){b.cd=.26/dens;ant(115,'g')}if(b.cd2<=0){b.cd2=1.5;fan(x,y,aim(x,y),5,.5,170,'w',4)}}
  else if(b.ph===1){if(b.cd<=0){b.cd=1.1/dens;const n=dn(10);for(let i=0;i<n;i++){const a=i*TAU/n+T;shot3(x+Math.cos(a)*70,y+Math.sin(a)*55,a,0,'g',5,null,{eye:.8,ev:185})}}if(b.cd2<=0){b.cd2=.3/dens;shot(x+(R()-.5)*80,y,Math.PI*(.25+R()*.5),70+R()*50,'w',3.5)}}
  else if(b.ph===2){if(b.cd<=0){b.cd=.06/dens;shot(14+R()*(W-28),-8,Math.PI/2+(R()-.5)*.3,80+R()*50,'g',3.5,{turn:(R()<.5?1:-1)*.4,tt:2})}if(b.cd2<=0){b.cd2=1.3;for(const s of[-1,1])shot3(x+s*36,y,Math.PI/2+s*.9,90,'p',6,null,{hm:1.6})}}
  else{if(b.cd<=0){b.cd=1/dens;const o=R()*TAU;ring(x,y,dn(22),85,o,'g',4.5);ring(x,y,dn(22),60,o+.13,'w',4)}if(b.cd2<=0){b.cd2=.32/dens;ant(100,'p')}if(b.cd3<=0){b.cd3=.14/dens;shot(x,y,Math.PI*(.15+R()*.7),60+R()*60,'w',3.5)}}}};
/* 背景：深い森と山 */
const MT4=[];for(let i=0;i<14;i++)MT4.push({x:R()*W,y:R()*H,s:.6+R()*1.4,p:R()*TAU});
const drawBg4=t=>{const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1a14');g.addColorStop(.55,'#08120f');g.addColorStop(1,'#040806');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 cx.fillStyle='rgba(230,240,210,.07)';cx.beginPath();cx.arc(70,90,46,0,TAU);cx.fill();cx.fillStyle='#d9e2c4';cx.beginPath();cx.arc(70,90,24,0,TAU);cx.fill();
 cx.fillStyle='#13281e';cx.beginPath();cx.moveTo(0,250);cx.lineTo(70,170);cx.lineTo(130,220);cx.lineTo(210,140);cx.lineTo(290,215);cx.lineTo(W,180);cx.lineTo(W,H);cx.lineTo(0,H);cx.fill();
 cx.fillStyle='#0d1d16';cx.beginPath();cx.moveTo(0,320);cx.lineTo(90,260);cx.lineTo(170,310);cx.lineTo(250,250);cx.lineTo(W,300);cx.lineTo(W,H);cx.lineTo(0,H);cx.fill();
 const off=(t*60)%160;cx.fillStyle='rgba(20,46,32,.9)';
 for(let k=-1;k<5;k++){const y=k*160+off;for(const s of[-1,1]){const x=s<0?0:W;cx.beginPath();cx.moveTo(x,y-40);cx.lineTo(x+s*42,y+30);cx.lineTo(x+s*24,y+30);cx.lineTo(x+s*56,y+90);cx.lineTo(x,y+90);cx.fill()}}
 for(const m of MT4){const y=(m.y+t*12)%H,a=.35+.35*Math.sin(t*2+m.p);cx.fillStyle=`rgba(190,255,150,${a})`;cx.beginPath();cx.arc(m.x+Math.sin(t+m.p)*8,y,m.s*1.4,0,TAU);cx.fill()}};
