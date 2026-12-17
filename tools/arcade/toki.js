/* ===== 時の狐 ===== */
const TK=(()=>{
const LOOPT=30*60,MAXL=5,SH=7; // 30秒、5回まで、7フレームごとに撃つ
const BOSSES=[['hitotsume','#e6c9a0','一つ目小僧'],['chochin','#f2a03a','化け提灯'],['kappa','#4fa36a','河童'],['yuki','#dff6ff','雪女'],['nue','#b0853a','鵺'],['tengu','#d9483a','大天狗'],['ibaraki','#c03a3a','茨木童子'],['shuten','#b02a2a','酒呑童子']];
let S=null;
const hash=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const bossPos=f=>{const t=f/60;return[W/2+Math.sin(t*.55)*110,112+Math.sin(t*.9)*14]};
// 弾の出し方（フレーム番号だけで決まる＝毎回同じ）
const emit=(f,st,dm,out)=>{const [bx,by]=bossPos(f);const sp=v=>v*(1+(st-1)*.05)*(.9+.1*dm);
 const ring=(every,n,v,rot)=>{if(f%Math.max(6,Math.round(every/dm))===0){const k=Math.round(n*dm);for(let i=0;i<k;i++){const a=i/k*Math.PI*2+rot;out.push([bx,by,Math.cos(a)*sp(v),Math.sin(a)*sp(v),0])}}};
 const spiral=(every,arms,w,v)=>{if(f%Math.max(2,Math.round(every/dm))===0)for(let i=0;i<arms;i++){const a=f*w+i/arms*Math.PI*2;out.push([bx,by,Math.cos(a)*sp(v),Math.sin(a)*sp(v),1])}};
 const fan=(every,n,spread,v)=>{if(f%Math.max(8,Math.round(every/dm))===0){const k=Math.round(n*Math.sqrt(dm));for(let i=0;i<k;i++){const a=Math.PI/2+(i/(k-1)-.5)*spread;out.push([bx,by,Math.cos(a)*sp(v),Math.sin(a)*sp(v),2])}}};
 const rain=(every,v)=>{if(f%Math.max(3,Math.round(every/dm))===0){const x=20+hash(f+st*1000)*(W-40);out.push([x,48,0,sp(v)*(.8+hash(f*3)*.4),3])}};
 const curtain=(every,v)=>{if(f%Math.round(every/Math.sqrt(dm))===0){const gap=W/2+Math.sin(f/90)*120;for(let x=10;x<W;x+=22)if(Math.abs(x-gap)>34)out.push([x,48,0,sp(v),4])}};
 const ph=Math.floor(f/480)%2; // 8秒ごとに型が変わる
 switch(st){
  case 1:ring(52,12,110,f*.01);if(ph)fan(70,5,.9,130);break;
  case 2:spiral(7,2,.13,120);ring(90,10,90,0);break;
  case 3:fan(42,7,1.0,150);rain(16,140);break;
  case 4:curtain(80,110);spiral(10,2,-.09,100);break;
  case 5:ring(38,14,135,(f%76?0:.2));if(ph)fan(50,7,1.2,160);else rain(12,150);break;
  case 6:spiral(5,3,.11,140);if(ph)rain(10,160);else ring(70,12,120,0);break;
  case 7:ring(46,16,130,f*.02);ring(46,16,95,-f*.02+.1);if(ph)curtain(90,120);break;
  default:if(ph){spiral(5,3,.12,150);fan(60,9,1.3,170)}else{ring(40,18,140,f*.015);curtain(85,130);rain(14,150)}}};
const hpOf=st=>200+st*70;
const reset=()=>{S=null};
const start=(di,D)=>{S={di,D,dm:[1,1.25,1.5][di],st:0,score:0,totalLoops:0,dealt:0,f:0,loop:1,rec:[],fox:{x:W/2,y:H-90},bul:[],shots:[],hp:0,mhp:0,state:'play',rw:0,flash:0};nextStage()};
const nextStage=()=>{S.st++;S.loop=1;S.rec=[];beginLoop();S.state='intro';S.rw=1.2;showBanner(`第${kan(S.st)}の主　${BOSSES[S.st-1][2]}`,1700)};
const beginLoop=()=>{S.f=0;S.bul=[];S.shots=[];S.mhp=hpOf(S.st);S.hp=S.mhp;S.fox.x=W/2;S.fox.y=H-90;S.cur=new Float32Array(LOOPT*2);S.state='play'};
const endLoop=(died)=>{ // 今回の動きを記録して巻き戻す
 if(S.state!=='play')return;const len=S.f;S.rec.push({p:S.cur,len,died});S.totalLoops++;
 if(died){puff(S.fox.x,S.fox.y,'#fff7ea',24);snd(120,.5,'sawtooth',.06,50);shake=12}else snd(400,.4,'triangle',.05,200);
 if(S.loop>=MAXL){S.state='over';{const me=S;setTimeout(()=>{if(S===me)finish({score:S.score,stage:S.st,cleared:false,title:'時が尽きた',msg:`第${kan(S.st)}の主 ${BOSSES[S.st-1][2]} を倒せなかった`,stats:[['倒した主',S.st-1],['使った巻き戻し',S.totalLoops]]})},400)};return}
 S.loop++;S.state='rewind';S.rw=1.4;showBanner(`巻き戻し…　過去の自分 ${S.rec.length}匹`,1400)};
const winStage=()=>{const bonus=Math.round((10000*S.st*(MAXL+1-S.loop)/MAXL+ (LOOPT-S.f)/60*200)*S.D.mul);S.score+=bonus;S.state='won';S.rw=2;const [bx,by]=bossPos(S.f);puff(bx,by,BOSSES[S.st-1][1],60,260);shake=16;
 say(W/2,H*.5,`${S.loop}回目で撃破！ +${fmt(bonus)}`,'#ffb347',true);[523,659,784].forEach((f,i)=>setTimeout(()=>snd(f,.25,'triangle',.05),i*110));
 S.totalLoops+=0};
const shootFrom=(x,y,ghost)=>{S.shots.push({x,y:y-12,g:ghost})};
const update=dt=>{if(!S)return;
 if(S.state==='intro'||S.state==='rewind'){S.rw-=dt;if(S.rw<=0){if(S.state==='rewind')beginLoop();S.state='play'}return}
 if(S.state==='won'){S.rw-=dt;S.bul.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt});if(S.rw<=0){if(S.st>=8){S.state='over';finish({score:S.score,stage:8,cleared:true,title:'時を制した',msg:'八の主をすべて倒した！',stats:[['使った巻き戻し',S.totalLoops]]})}else nextStage()}return}
 if(S.state!=='play')return;
 const f=S.f;const fx=S.fox;S.cur[f*2]=fx.x;S.cur[f*2+1]=fx.y;
 // 弾を出す・動かす
 const out=[];emit(f,S.st,S.dm,out);for(const o of out)S.bul.push({x:o[0],y:o[1],vx:o[2],vy:o[3],k:o[4]});
 for(const b of S.bul){b.x+=b.vx*dt;b.y+=b.vy*dt}S.bul=S.bul.filter(b=>b.x>-10&&b.x<W+10&&b.y>30&&b.y<H+10);
 // 撃つ（自分と過去の自分）
 if(f%SH===0){shootFrom(fx.x,fx.y,0);for(const r of S.rec)if(f<r.len)shootFrom(r.p[f*2],r.p[f*2+1],1)}
 for(const r of S.rec)if(f===r.len&&r.died)puff(r.p[f*2-2],r.p[f*2-1],'#9fd4ff',14);
 const [bx,by]=bossPos(f);
 for(const s of S.shots){s.y-=600*dt;if(!s.dead&&s.y<by+26&&s.y>by-30&&Math.abs(s.x-bx)<34){s.dead=true;S.hp--;S.dealt++;S.score+=Math.round(10*S.D.mul);if(S.hp%10===0)snd(700+Math.random()*80,.04,'square',.015)}}
 S.shots=S.shots.filter(s=>!s.dead&&s.y>40);
 if(S.hp<=0){winStage();return}
 // 当たり判定（核は小さい）
 for(const b of S.bul)if(hyp(b.x-fx.x,b.y-fx.y)<(b.k===3||b.k===4?6:5)+3.2){endLoop(true);return}
 S.f++;if(S.f>=LOOPT)endLoop(false)};
const move=(dx,dy)=>{if(!S)return;S.fox.x=clamp(S.fox.x+dx,12,W-12);S.fox.y=clamp(S.fox.y+dy,170,H-18)};
const RBX=W-44,RBY=H-50;
const tapAt=(x,y)=>{if(S&&S.state==='play'&&hyp(x-RBX,y-RBY)<34){endLoop(false);return true}return false};
const action=()=>{if(S&&S.state==='play')endLoop(false)};
const bg=t=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a1028');g.addColorStop(1,'#0e0a18');c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle='rgba(180,140,255,.07)';c.lineWidth=1;for(let i=0;i<8;i++){c.beginPath();c.arc(W/2,H*.45,60+i*55+((t*20)%55),0,Math.PI*2);c.stroke()}};
const draw=now=>{const t=now/1000;bg(t);if(!S)return;const f=S.f;
 // 主
 if(S.state!=='won'||S.rw>1.6){const [bx,by]=bossPos(f);const B=BOSSES[S.st-1];drawYokai(B[0],B[1],bx,by,34,t)}
 // 過去の自分
 S.rec.forEach((r,i)=>{if(f<r.len){const x=r.p[f*2],y=r.p[f*2+1];drawFoxAt(x,y,.55,t+i,.45,'#9fd4ff');c.fillStyle='#9fd4ff';c.font='700 10px sans-serif';c.textAlign='center';c.fillText(i+1,x,y+22)}});
 for(const s of S.shots){c.fillStyle=s.g?'#9fd4ff':'#ffd36a';c.fillRect(s.x-1.5,s.y-6,3,10)}
 if(S.state==='play'||S.state==='won'){drawFoxAt(S.fox.x,S.fox.y,.6,t,1);c.fillStyle='#fff';c.beginPath();c.arc(S.fox.x,S.fox.y,3,0,Math.PI*2);c.fill()}
 const cols=['#ff7a9a','#ffb347','#c58bff','#ff6a5a','#9fe3ff'];
 for(const b of S.bul){c.fillStyle=cols[b.k];c.beginPath();c.arc(b.x,b.y,b.k===3||b.k===4?6:5,0,Math.PI*2);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(b.x,b.y,2,0,Math.PI*2);c.fill()}
 if(S.state==='rewind'){c.fillStyle=`rgba(120,80,200,${.35*Math.sin((1.4-S.rw)/1.4*Math.PI)})`;c.fillRect(0,0,W,H);c.strokeStyle='rgba(200,180,255,.5)';c.lineWidth=3;for(let i=0;i<5;i++){c.beginPath();c.arc(W/2,H/2,40+i*60+(S.rw*200)%60,0,Math.PI*2);c.stroke()}}};
const hud=now=>{if(!S)return;c.fillStyle='#0b0710e8';c.fillRect(0,0,W,44);c.fillStyle='#b5a690';c.font='700 12px "Zen Kaku Gothic New",sans-serif';c.textAlign='left';c.fillText(`第${kan(S.st)}の主・${S.D.n}`,10,16);
 c.fillStyle='#f3e9d2';c.font='18px "Dela Gothic One",sans-serif';c.fillText(fmt(S.score),10,38);
 c.textAlign='right';c.fillStyle='#b5a690';c.font='700 11px "Zen Kaku Gothic New",sans-serif';c.fillText('巻き戻し',W-10,16);for(let i=0;i<MAXL;i++){c.fillStyle=i<S.loop-1?'#5a4a66':i===S.loop-1?'#ffd36a':'#9fd4ff';c.beginPath();c.arc(W-14-i*16,30,5,0,Math.PI*2);c.fill()}
 c.fillStyle='#5a4a66';c.fillRect(W/2-6,10,3,11);c.fillRect(W/2+1,10,3,11);
 // 主のHPと時間
 c.fillStyle='#2a1d2c';c.fillRect(10,48,W-20,6);c.fillStyle='#ff5a7a';c.fillRect(10,48,(W-20)*Math.max(0,S.hp)/S.mhp,6);
 c.fillStyle='#2a1d2c';c.fillRect(10,57,W-20,3);c.fillStyle='#9fd4ff';c.fillRect(10,57,(W-20)*(1-S.f/LOOPT),3);
 drawBtn(RBX,RBY,30,'巻戻',S.state==='play','#6a4aa8')};
const drawTitle=now=>{const t=now/1000;bg(t);for(let i=0;i<4;i++)drawFoxAt(W/2+Math.cos(t*.7+i*1.6)*90,H*.55+Math.sin(t*.7+i*1.6)*40,.7,t+i,.4,'#9fd4ff');drawFoxAt(W/2,H*.55,.9,t,1)};
return{id:'toki',logo:'時の<b>狐</b>',sub:'倒れるたびに時が巻き戻り、<br>さっきの自分が仲間になって一緒に戦う。',diffSub:['弾が少なめ','弾が多い','弾幕の嵐'],actionName:'巻き戻し',
 how:[['時','主との戦いは30秒。倒れるか時間切れになると、<b>時が巻き戻る</b>。'],['身','巻き戻すと、<b>さっきの自分の動き</b>がそのまま「過去の自分」として残り、<b>一緒に主を撃ってくれる</b>（狐は自動で撃つ）。'],['策','主の弾は毎回<b>まったく同じ</b>。1回目は右で撃ち続け、2回目は左から…と作戦を重ねて、過去の自分たちと一緒に倒す。'],['戻','右下の<b>巻戻</b>で、好きなときに自分から巻き戻せる。うまく撃てたところで止めると、過去の自分は倒れずに消える。'],['点','巻き戻しは1体の主につき5回まで。<b>少ない回数</b>で倒すほど大きな点。全8体の主を倒せば制覇。']],
 stageName:n=>n>=8?'第八の主':`第${kan(n)}の主`,start,update,draw,hud,drawTitle,move,tapAt,action,reset,live:()=>!!S,_s:()=>S};
})();
boot(TK);
