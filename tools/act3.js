/* ===== 第三幕（非公開ページ sanmaku.html だけに入る） ===== */
const DIFFS3=[
 {id:'san1',name:'三面鏡',yomi:'サンメンキョウ',sub:'三つの鏡が、もうひとりの自分を映す',spd:1.2,dens:1.45,lives:2,mul:5.5},
 {id:'san2',name:'百鬼騒乱',yomi:'ヒャッキソウラン',sub:'天地がひっくり返る、怪異だらけの夜',spd:1.22,dens:1.5,lives:2,mul:5.5},
 {id:'san4',name:'百鬼夜宴',yomi:'ヒャッキヤエン',sub:'怪が二つ重なる、宴の夜',spd:1.18,dens:1.38,lives:2,mul:5.5}];
const UP3=[
 {id:'uts',k:'写',n:'写し身',d:'小さな分身が横について一緒に撃つ（重ねると両側に）',max:2,f:P=>P.uts=(P.uts||0)+1},
 {id:'kae',k:'返',n:'返し火',d:'かすった弾が、ときどき敵を追う狐火になって返る',max:2,f:P=>P.kae=(P.kae||0)+1},
 {id:'rai',k:'雷',n:'雷光',d:'ときどき近くの敵に雷が落ちる（重ねると本数が増える）',max:2,f:P=>P.rai=(P.rai||0)+1},
 {id:'kz',k:'風',n:'狐の風',d:'すぐ近くの弾を、少しだけ押しのける',max:2,f:P=>P.kz=(P.kz||0)+1},
 {id:'kag',k:'炎',n:'陽炎',d:'被弾したとき、まわりの弾を大きく消して長く無敵になる',max:1,f:P=>P.kag=1},
 {id:'kin',k:'金',n:'金の毛',d:'得点が20%増える',max:3,f:P=>P.kin=(P.kin||0)+1},
 {id:'hik',k:'光',n:'霊光',d:'霊力が満タンのあいだ、攻撃力が30%上がる',max:1,f:P=>P.hik=1},
 {id:'mika',k:'月',n:'三日月',d:'ななめ前にもショットが飛ぶ',max:2,f:P=>P.mika=(P.mika||0)+1}];
BOSS[7]={name:'雲外鏡',hp:680,ph:[1,.66,.33],r:34};BOSS[8]={name:'百々目鬼',hp:1000,ph:[1,.66,.33],r:32};BOSS[9]={name:'九尾',hp:1250,ph:[1,.75,.5,.25],r:36};
const EV4=[{k:'mir',n:'鏡写し',d:'鏡の分身が現れる'},{k:'narrow',n:'狭まる夜',d:'左右から闇がせまる'},{k:'rain',n:'狐の嫁入り',d:'空から弾が降ってくる'},{k:'big',n:'膨れ弾',d:'弾が大きくふくらむ'}];
const EVG={flipV:'c',flipH:'c',inv:'c',dark:'s',zoom:'s',spin:'s',fast:'t',slow:'t',wind:'f',narrow:'f',big:'b',rain:'b',mir:'m'};
const evOn=k=>G&&G.st===3&&G.di>=1&&G.evs?G.evs.find(e=>e.k===k):null;const evQ=e=>Math.max(0,Math.min(1,e.t/.45,(e.T-e.t)/.45));
const MIRN=['左右鏡','三つ身','天地鏡'];
const EV3=[{k:'flipV',n:'天地逆転',d:'空と地がひっくり返った'},{k:'flipH',n:'左右反転',d:'右と左が入れかわった'},{k:'inv',n:'あべこべ',d:'動きが逆になる'},{k:'dark',n:'闇夜',d:'まわりしか見えない'},{k:'fast',n:'早回し',d:'時が速く流れる'},{k:'slow',n:'ゆるり',d:'時がゆっくり流れる'},{k:'wind',n:'神風',d:'強い風が吹く'},{k:'spin',n:'回る夜',d:'夜がぐるぐる回る'},{k:'zoom',n:'大写し',d:'狐に近づいて見える'}];
/* 鏡の分身 */
const wrapX=x=>{x=((x%W)+W)%W;return cl(x,8,W-8)};
const clones3=P=>{if(!G||G.st!==3||G.over)return[];if(G.di===2){if(!evOn('mir'))return[];return [[W-P.x,P.y,1]].filter((c,i)=>!((G.brk||[])[i]>0))}if(G.di!==0)return[];const m=G.mir||0;let a;
 if(m===0)a=[[W-P.x,P.y,1]];else if(m===1)a=[[wrapX(P.x+W/3),P.y,1],[wrapX(P.x-W/3),P.y,1]];else a=[[P.x,cl(H-P.y,30,H-30),-1]];
 return a.filter((c,i)=>!((G.brk||[])[i]>0))};
/* 毎フレームのはじめ */
const act3Pre=dt=>{if(G.over||G.tut)return dt;const P=G.P;
 if(G.di===0){G.mirT=(G.mirT||0)+dt;if(G.mirT>13&&!G.mirW){G.mirW=1;snd(880,.15,'square',.03)}if(G.mirT>15){G.mirT=0;G.mirW=0;let m;do{m=Math.floor(R()*3)}while(m===G.mir);G.mir=m;G.brk=[];G.ev3n={n:MIRN[m],d:['左右に映る','三匹に増える','上に、さかさまに映る'][m],t:1.6};P.inv=Math.max(P.inv,.7);snd(523,.3,'triangle',.05,1046)}}
 if(G.di>=1){G.evT=(G.evT||0)+dt;G.evs=G.evs||[];for(const e of G.evs)e.t+=dt;const n0=G.evs.length;G.evs=G.evs.filter(e=>e.t<e.T);if(G.evs.length<n0){G.evT=0;if(!evOn('mir'))G.brk=[]}
  const mx=G.di===1?1:(G.wave>=4?2:1),gap=G.wave===1?4:G.evs.length?3.5:(G.di===1?3:2.5);
  if(G.evs.length<mx&&G.evT>gap){const pool=(G.di===1?EV3:EV3.concat(EV4)).filter(e=>e.k!==(G.lastEv||'')&&!G.evs.some(a=>EVG[a.k]===EVG[e.k]));const e=pool[Math.floor(R()*pool.length)];
   G.evs.push({k:e.k,t:0,T:7});G.lastEv=e.k;G.evT=0;if(e.k==='mir')G.brk=[];G.ev3n={n:'怪：'+e.n,d:e.d,t:1.8};snd(330,.4,'sawtooth',.04,660);P.inv=Math.max(P.inv,.5)}
  G.ix=1;G.iy=1;for(const e of G.evs){const k=e.k;if(k==='flipH'||k==='inv')G.ix=-1;if(k==='flipV'||k==='inv')G.iy=-1}
  let dm=1;for(const e of G.evs){const k=e.k,q=evQ(e);
   if(k==='fast')dm*=1.35;if(k==='slow')dm*=.62;
   if(k==='wind'){G.wd=Math.sin(G.t*.7)>0?1:-1;P.x=cl(P.x+G.wd*55*dt,8,W-8)}
   if(k==='narrow'){const l=75*q;P.x=cl(P.x,8+l,W-8-l)}
   if(k==='rain'&&q>.6){G.rnT=(G.rnT||0)-dt;if(G.rnT<=0){G.rnT=.17/G.D.dens*1.3;shot(16+R()*(W-32),-6,Math.PI/2+(R()-.5)*.25,80+R()*55,'b',4)}}}
  dt*=dm}
 if(G.brk)for(let i=0;i<G.brk.length;i++)if(G.brk[i]>0){G.brk[i]-=dt;if(G.brk[i]<=0)snd(1046,.2,'triangle',.04,1568)}
 if(G.ev3n)G.ev3n.t-=dt;return dt};
/* 撃つときの追加 */
const act3Fire=P=>{const n=P.shot;
 for(const [x,y,dir] of clones3(P))for(let i=0;i<n;i++){const o=i-(n-1)/2;G.pb.push({x:x+o*7,y:y-12*dir,vx:o*38,vy:-560*dir,d:P.dmg*.8,h:0,pc:P.pierce||0})}
 if(P.uts){for(const s of(P.uts>1?[-1,1]:[-1]))G.pb.push({x:P.x+s*22,y:P.y+2,vx:0,vy:-560,d:P.dmg*.7,h:0,pc:0})}
 if(P.mika)for(let k=1;k<=P.mika;k++)for(const s of[-1,1])G.pb.push({x:P.x+s*6,y:P.y-8,vx:s*(120+k*60),vy:-520,d:P.dmg*.7,h:0,pc:0});
 if(P.rai){G.rc=(G.rc||0)+1;if(G.rc%5===0){const ts=G.en.filter(e=>!e.dead&&e.y>-10&&!(e.boss&&(e.t<2.2||e.pt<1.3))).map(e=>[e,Math.hypot(e.x-P.x,e.y-P.y)]).filter(a=>a[1]<260).sort((a,b)=>a[1]-b[1]).slice(0,P.rai);
  for(const [e] of ts){e.hp-=P.dmg*4;e.hf=.08;G.bolts=(G.bolts||[]).concat([{x:P.x,y:P.y-10,tx:e.x,ty:e.y,l:.14}]);if(e.hp<=0&&!e.dead)kill(e)}if(ts.length)snd(1200,.08,'sawtooth',.02,300)}}};
/* 弾ごとの追加（1=被弾、2=この弾はとばす） */
const act3Bul=(b,d,dt)=>{const P=G.P;
 if(b.bn>0&&(b.x<5||b.x>W-5)){b.a=Math.PI-b.a;b.bn--;b.x=cl(b.x,5,W-5)}
 if(b.eye&&!b.aimed&&b.t>b.eye){b.aimed=1;b.a=aim(b.x,b.y);b.v=b.ev}
 if(b.hm&&b.t<b.hm){let da=aim(b.x,b.y)-b.a;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;b.a+=cl(da,-1.5*dt,1.5*dt)}
 if(evOn('wind'))b.x+=G.wd*28*dt;
 if(G.di===2){const bg=evOn('big');if(bg&&!b.bg){b.bg=1;b.r*=1.55}else if(!bg&&b.bg===1){b.bg=2;b.r/=1.55}}
 if(P.kz&&d<34+10*P.kz&&d>1){const k=70*P.kz*dt/d;b.x+=(b.x-P.x)*k;b.y+=(b.y-P.y)*k}
 if(P.inv<=0&&!G.over&&(G.di===0||evOn('mir'))){const m=G.di===2?0:G.mir||0,all=m===0?[[W-P.x,P.y]]:m===1?[[wrapX(P.x+W/3),P.y],[wrapX(P.x-W/3),P.y]]:[[P.x,cl(H-P.y,30,H-30)]];G.brk=G.brk||[];
  for(let i=0;i<all.length;i++){if(G.brk[i]>0)continue;const [x,y]=all[i];if(Math.hypot(b.x-x,b.y-y)<b.r*.72+P.r){G.brk[i]=5;b.dead=1;G.chain=0;G.meter=Math.max(0,G.meter-35);G.noMiss=false;fx(x,y,'#dff6ff',26,150);pop(x,y-20,'鏡が割れた','#9fd4ff');snd(1500,.25,'square',.04,300);G.shake=.25;return 2}}}
 return 0};
/* かすったとき */
const act3Graze=b=>{const P=G.P;const ret=P.kae&&R()<.2*P.kae;if(!ret)return;b.dead=1;G.ret=(G.ret||0)+1;
 G.pb.push({x:b.x,y:b.y,vx:(R()-.5)*120,vy:-160,d:P.dmg*(.5+.3*(P.kae||0)),h:1,l:2.6,r3:1});if(R()<.5)G.fx.push({x:b.x,y:b.y,vx:0,vy:-40,l:.35,m:.35,c:'#ffd36a'})};
/* 画面のゆがみ（百鬼騒乱） */
const act3View=()=>{if(G.di<1||!G.evs)return;for(const ev of G.evs){const k=ev.k,t=ev.t,q=evQ(ev);
 if(k==='flipV'){const s=Math.cos(Math.PI*q);cx.translate(0,H/2);cx.scale(1,s);cx.translate(0,-H/2)}
 else if(k==='flipH'){const s=Math.cos(Math.PI*q);cx.translate(W/2,0);cx.scale(s,1);cx.translate(-W/2,0)}
 else if(k==='spin'){cx.translate(W/2,H/2);cx.rotate(Math.sin(t*.8)*.42*q);cx.translate(-W/2,-H/2)}
 else if(k==='zoom'){const z=1+.38*q,P=G.P;cx.translate(P.x,P.y);cx.scale(z,z);cx.translate(-P.x,-P.y)}}};
/* 分身・鏡・雷などを描く */
const act3Draw=()=>{const P=G.P;
 if((G.di===0||evOn('mir'))&&!G.over){const m=G.di===2?0:G.mir||0,blink=G.mirW?(.4+.4*Math.sin(G.t*30)):.25;cx.strokeStyle=`rgba(200,235,255,${blink})`;cx.lineWidth=2;cx.setLineDash([6,6]);cx.beginPath();
  if(m===0){cx.moveTo(W/2,0);cx.lineTo(W/2,H)}else if(m===1){cx.moveTo(W/3,0);cx.lineTo(W/3,H);cx.moveTo(2*W/3,0);cx.lineTo(2*W/3,H)}else{cx.moveTo(0,H/2);cx.lineTo(W,H/2)}cx.stroke();cx.setLineDash([]);
  const al=P.inv>0&&Math.floor(G.t*20)%2?.25:.72;for(const [x,y,dir] of clones3(P)){cx.save();cx.globalAlpha=al;cx.translate(x,y);if(dir<0)cx.scale(1,-1);SPR.fox(cx,G.t+1);cx.restore();cx.globalAlpha=1;cx.fillStyle='#9fd4ff';cx.beginPath();cx.arc(x,y,P.r+1.6,0,TAU);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,P.r,0,TAU);cx.fill()}}
 if(P.uts&&!G.over){for(const s of(P.uts>1?[-1,1]:[-1])){cx.save();cx.globalAlpha=.6;cx.translate(P.x+s*22,P.y+4);cx.scale(.5,.5);SPR.fox(cx,G.t+2);cx.restore()}cx.globalAlpha=1}
 const B=G.en.find(e=>e.boss===7&&e.ph===2);if(B){for(const s of[-1,1]){cx.save();cx.globalAlpha=.4;cx.translate(B.x+s*110,B.y);SPR.b7(cx,B.t);cx.restore()}cx.globalAlpha=1}};
const act3Over=()=>{if(G.bolts){cx.strokeStyle='#fff7c2';cx.lineWidth=2.5;for(const z of G.bolts){cx.globalAlpha=z.l/.14;cx.beginPath();cx.moveTo(z.x,z.y);for(let i=1;i<6;i++){const q=i/6;cx.lineTo(z.x+(z.tx-z.x)*q+(R()-.5)*18,z.y+(z.ty-z.y)*q)}cx.lineTo(z.tx,z.ty);cx.stroke();z.l-=1/60}cx.globalAlpha=1;G.bolts=G.bolts.filter(z=>z.l>0)}
 const nw=evOn('narrow');if(nw){const l=75*evQ(nw);cx.fillStyle='rgba(8,4,14,.92)';cx.fillRect(-60,-60,l+60,H+120);cx.fillRect(W-l,-60,l+60,H+120);cx.fillStyle='#ff5a7a';for(let y=-20;y<H+20;y+=18){const o=Math.sin(G.t*4+y*.05)*3;cx.beginPath();cx.moveTo(l,y);cx.lineTo(l+7+o,y+9);cx.lineTo(l,y+18);cx.moveTo(W-l,y);cx.lineTo(W-l-7-o,y+9);cx.lineTo(W-l,y+18);cx.fill()}}
 const dk=evOn('dark');if(dk){const P=G.P,q=evQ(dk);const g=cx.createRadialGradient(P.x,P.y,40,P.x,P.y,120);g.addColorStop(0,'rgba(5,3,10,0)');g.addColorStop(1,`rgba(5,3,10,${.93*q})`);cx.fillStyle=g;cx.fillRect(-50,-50,W+100,H+100);
  cx.globalAlpha=.32*q;for(const b of G.eb){cx.fillStyle=COL[b.c][0];cx.fillRect(b.x-1.5,b.y-1.5,3,3)}cx.globalAlpha=1}};
const act3Hud=()=>{if(G.di===0)txt('鏡：'+MIRN[G.mir||0]+(G.mirW?'（変わる！）':''),W-10,40,11,G.mirW?'#ffb347':'#9fd4ff','right');
 if(G.di>=1&&G.evs)G.evs.forEach((ev,i)=>{const e=EV3.concat(EV4).find(x=>x.k===ev.k);txt('怪：'+e.n+' '+Math.max(0,Math.ceil(ev.T-ev.t)),W-10,40+i*14,11,'#ff8a70','right')});
 if(G.ev3n&&G.ev3n.t>0){cx.globalAlpha=Math.min(1,G.ev3n.t*2);cx.font='26px "Dela Gothic One",sans-serif';cx.textAlign='center';cx.fillStyle='#0b0710';cx.fillText(G.ev3n.n,W/2+2,H*.32+2);cx.fillStyle='#ffb347';cx.fillText(G.ev3n.n,W/2,H*.32);txt(G.ev3n.d,W/2,H*.32+24,13,'#f3e9d2','center');cx.globalAlpha=1}};
/* 背景：月の都への天の道 */
const drawBg3=t=>{const r=G&&mode!=='title'?G.di:3;
 const PL=[['#0b1632','#22355a','#dff0ff','rgba(200,230,255,'],['#220a26','#40122e','#ffb0c0','rgba(255,170,200,'],['#1c1232','#3e2614','#ffe08a','rgba(255,225,160,'],['#0e0c26','#2c1c3e','#fff1c4','rgba(240,225,255,']][r];
 const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,PL[0]);g.addColorStop(1,PL[1]);cx.fillStyle=g;cx.fillRect(0,0,W,H);
 cx.fillStyle='#fff';for(const s of stars){cx.globalAlpha=.25+.3*Math.sin(t*2+s.x);cx.fillRect(s.x,(s.y+t*s.v*.25)%H,s.s,s.s)}cx.globalAlpha=1;
 const mx=W-96,my=128,gl=cx.createRadialGradient(mx,my,40,mx,my,130);gl.addColorStop(0,PL[3]+'.28)');gl.addColorStop(1,PL[3]+'0)');cx.fillStyle=gl;cx.fillRect(mx-140,my-140,280,280);
 cx.fillStyle=PL[2];cx.beginPath();cx.arc(mx,my,56,0,TAU);cx.fill();cx.fillStyle='rgba(0,0,0,.08)';for(const[ox,oy,rr]of[[-26,-14,11],[22,6,8],[18,-30,5]]){cx.beginPath();cx.arc(mx+ox,my+oy,rr,0,TAU);cx.fill()}
 cx.fillStyle='rgba(10,6,20,.55)';const px=mx-6,py=my+40;cx.fillRect(px-3,py-34,6,34);for(let i=0;i<3;i++){const w=22-i*6,y=py-8-i*11;cx.beginPath();cx.moveTo(px-w,y);cx.lineTo(px+w,y);cx.lineTo(px+w*.6,y-6);cx.lineTo(px-w*.6,y-6);cx.fill()}cx.fillRect(px-30,py-4,60,4);
 const ph=(t*.33)%1;if(ph<.22){const q=ph/.22,x=W+20-q*W*.9,y=30+q*170;const sg=cx.createLinearGradient(x,y,x+70,y-13);sg.addColorStop(0,'rgba(255,255,255,.9)');sg.addColorStop(1,'rgba(255,255,255,0)');cx.strokeStyle=sg;cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+70,y-13);cx.stroke()}
 if(r===0){cx.fillStyle='rgba(220,240,255,.12)';for(let i=0;i<10;i++){const y=(i*71+t*40)%(H+20)-10,x=(i*97)%W;cx.save();cx.translate(x,y);cx.rotate(t*.8+i);cx.fillRect(-6,-1,12,2);cx.fillRect(-1,-6,2,12);cx.restore()}}
 if(r===1){cx.fillStyle='rgba(255,120,160,.10)';for(let i=0;i<9;i++){const y=(i*83+t*55)%(H+30)-15,x=(i*61+Math.sin(t+i)*20+W)%W;cx.beginPath();cx.ellipse(x,y,5,3,t+i,0,TAU);cx.fill()}}
 if(r===2||r===3){for(let i=0;i<8;i++){const y=H+20-((i*97+t*26)%(H+60)),x=(i*53+Math.sin(t*.8+i)*14+20)%W;cx.fillStyle='rgba(255,150,70,.18)';cx.beginPath();cx.arc(x,y,9,0,TAU);cx.fill();cx.fillStyle='rgba(255,190,110,.55)';cx.fillRect(x-3,y-5,6,9)}}
 for(let k=0;k<3;k++){const v=16+k*16,y0=((t*v)+k*240)%(H+160)-80;cx.fillStyle=PL[3]+(.05+k*.03)+')';
  for(let j=0;j<5;j++){const x=((j*90+k*45)%(W+80))-40;cx.beginPath();cx.ellipse(x,y0,46,15,0,0,TAU);cx.ellipse(x+26,y0-9,28,13,0,0,TAU);cx.ellipse(x-24,y0-5,24,11,0,0,TAU);cx.fill()}}
 const cg=cx.createLinearGradient(0,H-90,0,H);cg.addColorStop(0,PL[3]+'0)');cg.addColorStop(1,PL[3]+'.16)');cx.fillStyle=cg;cx.fillRect(0,H-90,W,90)};
/* 第三幕の妖怪（空の妖怪）。動きはもとの妖怪と同じで、見た目だけ入れかえ */
const SPR3={};
const K3N={wisp:'天邪鬼',kappa:'雷獣',kasa:'一反木綿',funa:'以津真天',lantern:'輪入道',kurage:'鵺',kama:'青鷺火',ei:'玉兎'};
SPR3.wisp=(c,t)=>{const b=Math.sin(t*6)*1.5;c.fillStyle='#6b2f7a';c.beginPath();c.arc(0,b,11,0,TAU);c.fill();c.fillStyle='#f2c14e';c.beginPath();c.moveTo(-3,-9+b);c.lineTo(0,-19+b);c.lineTo(3,-9+b);c.fill();c.fillStyle='#ffe066';c.beginPath();c.arc(-4,-1+b,2.6,0,TAU);c.arc(4,-1+b,2.6,0,TAU);c.fill();c.fillStyle='#1a0a1e';c.beginPath();c.arc(-4,-1+b,1.2,0,TAU);c.arc(4,-1+b,1.2,0,TAU);c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.arc(0,3+b,4,.2,Math.PI-.2);c.stroke()};
SPR3.kappa=(c,t)=>{c.fillStyle='#2e4a86';c.beginPath();for(let i=0;i<14;i++){const a=i*TAU/14,r=i%2?10:14;c.lineTo(Math.cos(a)*r,Math.sin(a)*r*.9)}c.closePath();c.fill();c.fillStyle='#bfe6ff';c.beginPath();c.arc(0,1,7,0,TAU);c.fill();c.fillStyle='#1a1030';c.beginPath();c.arc(-3,0,1.6,0,TAU);c.arc(3,0,1.6,0,TAU);c.fill();if(Math.sin(t*9)>0){c.strokeStyle='#ffe066';c.lineWidth=2;c.beginPath();c.moveTo(11,-13);c.lineTo(5,-5);c.lineTo(11,-4);c.lineTo(4,5);c.stroke()}};
SPR3.kasa=(c,t)=>{c.fillStyle='#f6f1e4';c.beginPath();c.moveTo(-9,-14);c.lineTo(9,-14);for(let i=1;i<=6;i++){const o=Math.sin(t*5-i*.8)*i*1.3;c.lineTo(8-i*.7+o,-14+i*5)}for(let i=6;i>=1;i--){const o=Math.sin(t*5-i*.8)*i*1.3;c.lineTo(-8+i*.7+o,-14+i*5)}c.closePath();c.fill();c.fillStyle='#1a1030';c.fillRect(-5,-10,3,2);c.fillRect(2,-10,3,2)};
SPR3.funa=(c,t)=>{const w=Math.sin(t*10)*6;c.fillStyle='#3a1f2a';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-12,-6-w,-21,-2-w);c.quadraticCurveTo(-10,5,0,4);c.quadraticCurveTo(10,5,21,-2-w);c.quadraticCurveTo(12,-6-w,0,0);c.fill();c.fillStyle='#c8402a';c.beginPath();c.moveTo(-3,6);c.lineTo(0,17);c.lineTo(3,6);c.fill();c.fillStyle='#e8d4b8';c.beginPath();c.arc(0,-2,6,0,TAU);c.fill();c.fillStyle='#1a0a10';c.fillRect(-3.5,-3.5,2,1.6);c.fillRect(1.5,-3.5,2,1.6);c.fillStyle='#f2c14e';c.beginPath();c.moveTo(-1.5,0);c.lineTo(0,3);c.lineTo(1.5,0);c.fill()};
SPR3.lantern=(c,t)=>{for(let i=0;i<10;i++){const a=i*TAU/10+t*3;c.fillStyle=i%2?'#ff7a2a':'#ffc04a';c.beginPath();c.arc(Math.cos(a)*16,Math.sin(a)*16,4+Math.sin(t*12+i)*1.5,0,TAU);c.fill()}c.strokeStyle='#5a3a22';c.lineWidth=4;c.beginPath();c.arc(0,0,14,0,TAU);c.stroke();c.lineWidth=2;for(let i=0;i<6;i++){const a=i*TAU/6+t*3;c.beginPath();c.moveTo(Math.cos(a)*9,Math.sin(a)*9);c.lineTo(Math.cos(a)*13,Math.sin(a)*13);c.stroke()}c.fillStyle='#d9a070';c.beginPath();c.arc(0,0,9,0,TAU);c.fill();c.fillStyle='#1a0a0a';c.beginPath();c.arc(-3,-2,1.6,0,TAU);c.arc(3,-2,1.6,0,TAU);c.fill();c.strokeStyle='#1a0a0a';c.lineWidth=1.5;c.beginPath();c.moveTo(-4,3);c.lineTo(4,3);c.stroke()};
SPR3.kurage=(c,t)=>{c.fillStyle='rgba(40,20,60,.75)';c.beginPath();c.arc(-8,7,9,0,TAU);c.arc(8,7,9,0,TAU);c.arc(0,10,10,0,TAU);c.fill();c.fillStyle='#d8a040';c.beginPath();c.ellipse(1,2,13,9,0,0,TAU);c.fill();c.strokeStyle='#2a1a10';c.lineWidth=2;for(const x of[-5,0,5,10]){c.beginPath();c.moveTo(x,-5);c.lineTo(x-1,9);c.stroke()}c.strokeStyle='#4a8a3a';c.lineWidth=3;c.beginPath();c.moveTo(13,2);c.quadraticCurveTo(21,-4+Math.sin(t*4)*4,18,-13);c.stroke();c.fillStyle='#4a8a3a';c.beginPath();c.arc(18,-13,3,0,TAU);c.fill();c.fillStyle='#8a5a3a';c.beginPath();c.arc(-9,-6,7.5,0,TAU);c.fill();c.fillStyle='#f0d0b0';c.beginPath();c.arc(-9,-5,4.8,0,TAU);c.fill();c.fillStyle='#ff3b3b';c.beginPath();c.arc(-11,-6,1.3,0,TAU);c.arc(-7,-6,1.3,0,TAU);c.fill()};
SPR3.kama=(c,t)=>{const g=c.createRadialGradient(0,0,2,0,0,17);g.addColorStop(0,'rgba(140,220,255,.85)');g.addColorStop(1,'rgba(140,220,255,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,17,0,TAU);c.fill();const w=Math.sin(t*12)*5;c.fillStyle='#eaf8ff';c.beginPath();c.moveTo(-2,0);c.lineTo(-15,-4-w);c.lineTo(-4,3);c.lineTo(4,3);c.lineTo(15,-4-w);c.lineTo(2,0);c.fill();c.beginPath();c.ellipse(0,2,3,6,0,0,TAU);c.fill();c.strokeStyle='#eaf8ff';c.lineWidth=1.5;c.beginPath();c.moveTo(0,-3);c.quadraticCurveTo(3,-8,0,-10);c.stroke();c.fillStyle='#f2c14e';c.beginPath();c.moveTo(0,-11);c.lineTo(-6,-10);c.lineTo(0,-9);c.fill()};
SPR3.ei=(c,t)=>{c.fillStyle='rgba(220,220,255,.35)';c.beginPath();c.ellipse(0,13,15,4,0,0,TAU);c.fill();c.fillStyle='#fffaf0';c.beginPath();c.ellipse(-4,-13,2.8,8,-.2,0,TAU);c.ellipse(4,-13,2.8,8,.2,0,TAU);c.fill();c.beginPath();c.arc(0,-1,9,0,TAU);c.fill();c.beginPath();c.arc(0,7,7,0,TAU);c.fill();c.fillStyle='#ff9ab0';c.beginPath();c.ellipse(-4,-13,1,5,-.2,0,TAU);c.ellipse(4,-13,1,5,.2,0,TAU);c.fill();c.fillStyle='#e8402a';c.beginPath();c.arc(-3,-2,1.5,0,TAU);c.arc(3,-2,1.5,0,TAU);c.fill();c.save();c.translate(10,3);c.rotate(Math.sin(t*6)*.6-.3);c.fillStyle='#8a5a2a';c.fillRect(-1,-11,2,11);c.fillRect(-4,-15,8,5);c.restore()};
/* 大妖怪の絵 */
SPR.b7=(c,t)=>{c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,40,34,8,0,0,TAU);c.fill();c.fillStyle='#8a6a2a';c.beginPath();c.arc(0,0,36,0,TAU);c.fill();c.fillStyle='#c9a24a';c.beginPath();c.arc(0,0,32,0,TAU);c.fill();
 const g=c.createRadialGradient(-8,-10,4,0,0,28);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#8fb8d8');c.fillStyle=g;c.beginPath();c.arc(0,0,27,0,TAU);c.fill();
 c.fillStyle='#120d14';c.beginPath();c.ellipse(0,2,11,8+Math.sin(t*2)*2,0,0,TAU);c.fill();c.fillStyle='#e8402a';c.beginPath();c.arc(Math.sin(t)*3,2,4,0,TAU);c.fill();
 c.strokeStyle='#c9a24a';c.lineWidth=3;for(let i=0;i<8;i++){const a=i*TAU/8+t*.3;c.beginPath();c.moveTo(Math.cos(a)*36,Math.sin(a)*36);c.lineTo(Math.cos(a)*44,Math.sin(a)*44);c.stroke()}};
SPR.b8=(c,t)=>{c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,40,34,8,0,0,TAU);c.fill();c.fillStyle='#5a2a4a';c.beginPath();c.ellipse(0,4,34,36,0,0,TAU);c.fill();c.fillStyle='#f6ecd2';c.beginPath();c.moveTo(-14,-30);c.lineTo(-8,-48);c.lineTo(-2,-30);c.moveTo(14,-30);c.lineTo(8,-48);c.lineTo(2,-30);c.fill();
 for(let i=0;i<11;i++){const a=i*2.4,r=8+(i%4)*7,x=Math.cos(a)*r,y=Math.sin(a)*r*1.05;const bl=Math.sin(t*3+i)>.92?.2:1;c.fillStyle='#fff7ea';c.beginPath();c.ellipse(x,y,5,4*bl,0,0,TAU);c.fill();c.fillStyle='#e8402a';c.beginPath();c.arc(x,y,2*bl,0,TAU);c.fill()}};
SPR.b9=(c,t)=>{for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.32+Math.sin(t*1.5+i)*.06;c.save();c.rotate(a+Math.PI/2);c.fillStyle='#fff3d6';c.beginPath();c.moveTo(-7,6);c.quadraticCurveTo(-16,-34,0,-62);c.quadraticCurveTo(16,-34,7,6);c.fill();c.fillStyle='#f2c14e';c.beginPath();c.moveTo(-4,-48);c.quadraticCurveTo(0,-62,4,-48);c.fill();c.restore()}
 c.fillStyle='#fffdf0';c.beginPath();c.ellipse(0,10,22,26,0,0,TAU);c.fill();c.beginPath();c.moveTo(-24,-10);c.lineTo(-18,-40);c.lineTo(-6,-22);c.lineTo(6,-22);c.lineTo(18,-40);c.lineTo(24,-10);c.quadraticCurveTo(0,16,-24,-10);c.fill();
 c.fillStyle='#e8402a';c.fillRect(-14,-12,9,3);c.fillRect(5,-12,9,3);c.fillRect(-2,-22,4,8);c.fillStyle='#f2c14e';c.beginPath();c.arc(0,-28,3,0,TAU);c.fill()};
/* 大妖怪の弾 */
const shot3=(x,y,a,v,c,r,o,ex)=>{shot(x,y,a,v,c,r,o);Object.assign(G.eb[G.eb.length-1],ex)};
const upBoss3=(b,dt,x,y,T,dens)=>{
 if(b.boss===7){
  if(b.ph===0){if(b.cd<=0){b.cd=.12/dens;const a=T*1.9;shot(x,y,a,105,'c',4.5);shot(x,y,Math.PI-a,105,'w',4.5)}if(b.cd2<=0){b.cd2=1.7;fan(x,y,aim(x,y),5,.6,160,'b',4)}}
  else if(b.ph===1){if(b.cd<=0){b.cd=.75/dens;const o=R()*TAU,n=dn(9);for(let i=0;i<n;i++)shot3(x,y,o+i*TAU/n,110,'p',5,null,{bn:2})}if(b.cd2<=0){b.cd2=1.1;shot(x,y,aim(x,y),200,'w',4);shot(W-x,y,aim(W-x,y),200,'w',4)}}
  else{if(b.cd<=0){b.cd=.95/dens;const o=R()*TAU;for(const px of[x-110,x,x+110])ring(px,y,dn(11),82,o,'c',4.5)}if(b.cd2<=0){b.cd2=.42;fan(x,y,aim(x,y),3,.22,190,'w',4)}}}
 else if(b.boss===8){
  if(b.ph===0){if(b.cd<=0){b.cd=1.25/dens;const n=dn(8);for(let i=0;i<n;i++){const a=i*TAU/n+T;shot3(x+Math.cos(a)*62,y+Math.sin(a)*62,a,0,'r',5,null,{eye:.75,ev:190})}}if(b.cd2<=0){b.cd2=.28/dens;shot(x+(R()-.5)*80,y,Math.PI*(.25+R()*.5),70+R()*50,'g',3.5)}}
  else if(b.ph===1){if(b.cd<=0){b.cd=.2/dens;shot3(20+R()*(W-40),40+R()*190,Math.PI/2,0,'r',5,null,{eye:.95,ev:165})}if(b.cd2<=0){b.cd2=1.5;ring(x,y,dn(14),85,R()*TAU,'p',4.5)}}
  else{if(b.cd<=0){b.cd=.12/dens;ring(x,y,3,100,T*1.5,'g',4,{turn:.5,tt:1.4})}if(b.cd2<=0){b.cd2=1.7;const n=dn(10);for(let i=0;i<n;i++){const a=i*TAU/n;shot3(x+Math.cos(a)*80,y+Math.sin(a)*60,a,0,'r',5,null,{eye:.8,ev:200})}}}}
 else if(b.boss===9){
  const tails=(v,c)=>{for(let i=0;i<9;i++)shot(x,y,Math.PI/2+(i-4)*.3+Math.sin(T*1.2)*.45,v,c,4)};
  if(b.ph===0){if(b.cd<=0){b.cd=.24/dens;tails(115,'w')}if(b.cd2<=0){b.cd2=1.6;fan(x,y,aim(x,y),5,.5,170,'r',4)}}
  else if(b.ph===1){if(b.cd<=0){b.cd=.55/dens;for(const s of[-1,1])shot3(x+s*30,y,Math.PI/2+s*.9,92,'r',6,null,{hm:1.8})}if(b.cd2<=0){b.cd2=1.3;ring(x,y,dn(14),78,R()*TAU,'w',4.5)}}
  else if(b.ph===2){if(b.cd<=0){b.cd=.9/dens;const o=R()*TAU;ring(x,y,dn(20),88,o,'p',4.5);ring(x,y,dn(20),62,o+.15,'w',4)}if(b.cd2<=0){b.cd2=1;const a=aim(x,y);for(const o of[-.3,0,.3])for(let i=0;i<7;i++)shot(x,y,a+o,250,'r',3.5,{dl:i*.04})}}
  else{if(b.cd<=0){b.cd=.34/dens;tails(100,'w')}if(b.cd2<=0){b.cd2=1.2;for(const s of[-1,1])shot3(x+s*40,y,Math.PI/2+s,90,'r',6,null,{hm:1.6})}if(b.cd3<=0){b.cd3=.16/dens;shot(x,y,Math.PI*(.15+R()*.7),60+R()*60,'p',3.5)}}}};
/* 第三幕のタイトル */
const title3=()=>{const o=loadRun();
 showOv(`<div class="scr"><div class="logo dg">狐火<b>夜行</b></div><p class="sub" style="margin-bottom:6px"><b style="color:#ffb347;font-size:18px">第三幕</b>　三つの夜道</p><p class="ctl" style="margin:0 0 12px">どれも修羅と無間のあいだの難しさ。全十五夜、主は第五・十・十五夜。<br>加護は第二幕よりさらに増え、ボスの前後は2つ選べる。</p>
 ${o&&o.st===3?`<button class="btn" data-cont="1" style="width:100%;min-height:56px;margin:0 0 12px;font-size:17px">つづきから　<small style="font-weight:400">${DIFFS3[o.di].name}・第${KAN[o.wave]}夜・${fmt(o.score)}点</small></button>`:''}
 <div class="dif">${[1,0,2].map((i,j)=>{const d=DIFFS3[i];return `<button data-d="${i}" style="grid-template-columns:1fr auto;padding:14px 16px"><span><b>${d.name}</b><small>${d.sub}・命${d.lives}</small></span><span class="b">${save.best[d.id]?'最高 '+fmt(save.best[d.id])+'<br>'+((save.clear||{})[d.id]?'踏破':'第'+KAN[save.wave[d.id]||1]+'夜まで'):'未挑戦'}</span></button>`}).join('')}</div>
 <div class="row" style="margin:12px 0"><button class="btn g" data-ach="1">実績</button><button class="btn g" data-skins="1">スキン</button><button class="btn gbtn" data-gacha="1">みくじ<small>小判 ${save.coin||0}</small></button></div>
 <p class="ctl">第三幕は自分だけの記録です（世界ランキングには載りません）<br><a href="index.html" style="color:var(--jade)">第一幕・第二幕へ</a></p></div>`)};
