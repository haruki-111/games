/* ===== 百鬼合戦 画面 ===== */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='hyakki-kassen-v1';
let SV={deck:DEFDECK.slice(),name:'',mute:0,rec:{cpu:[[0,0],[0,0],[0,0]],net:[0,0]},lv:1,tut:0};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o)SV=Object.assign(SV,o)}catch(e){}
try{const f=JSON.parse(localStorage.getItem('kitsunebi-yako-v1'));if(!SV.name&&f&&f.name)SV.name=f.name}catch(e){}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}};
if(!Array.isArray(SV.deck)||SV.deck.length!==8||SV.deck.some(k=>!UN[k]))SV.deck=DEFDECK.slice();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}

/* ---------- 音 ---------- */
let AC=null;const au=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==='suspended')AC.resume()};
const snd=(f,d,type,v,f2)=>{if(SV.mute||!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,AC.currentTime);if(f2)o.frequency.exponentialRampToValueAtTime(f2,AC.currentTime+d);g.gain.setValueAtTime(v||.04,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)};
let sndT=0;const sfx=(k)=>{const n=performance.now();if(k==='hit'){if(n-sndT<70)return;sndT=n;snd(180,.08,'square',.02,90)}else if(k==='drop')snd(330,.15,'triangle',.05,660);else if(k==='boom')snd(90,.45,'sawtooth',.06,40);else if(k==='tw'){snd(120,.8,'sawtooth',.07,30)}else if(k==='win'){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,.25,'triangle',.05),i*120))}else if(k==='lose'){[392,330,262].forEach((f,i)=>setTimeout(()=>snd(f,.3,'triangle',.05),i*160))}else if(k==='no')snd(140,.12,'square',.03)};

/* ---------- 絵：札のアイコン ---------- */
const drawSpell=(c,k,t)=>{if(k==='hibi'){for(let i=3;i>=0;i--){const f=Math.sin(t*8+i)*3;c.fillStyle=['#fff3a0','#ffb347','#ff6a3d','#c0281a'][i];c.beginPath();c.moveTo(-18-i*5,14);c.quadraticCurveTo(-20-i*5,-10-i*4,f,-34-i*4);c.quadraticCurveTo(20+i*5,-10-i*4,18+i*5,14);c.arc(0,14,18+i*5,0,Math.PI);c.fill()}}
 else{c.strokeStyle='#ffe066';c.lineWidth=7;c.lineJoin='round';c.beginPath();c.moveTo(8,-40);c.lineTo(-10,-4);c.lineTo(6,-4);c.lineTo(-8,36);c.lineTo(18,-10);c.lineTo(2,-10);c.lineTo(16,-40);c.closePath();c.fillStyle='#fff7c2';c.fill();c.stroke()}};
const iconCache={};
const cardIcon=k=>{if(iconCache[k])return iconCache[k];const cv=document.createElement('canvas');cv.width=cv.height=96;const c=cv.getContext('2d');c.translate(48,52);c.scale(.82,.82);const u=UN[k];if(u.spell)drawSpell(c,k,.3);else(LOOK[u.look]||LOOK.oni)(c,u.col,.3);return iconCache[k]=cv.toDataURL()};
const cardHTML=(k,o={})=>{const u=UN[k];return `<div class="kc${o.cls?' '+o.cls:''}" ${o.attr||''}><b class="cost">${u.c}</b><img src="${cardIcon(k)}" alt=""><span>${esc(u.n)}</span></div>`};
const statLine=k=>{const u=UN[k];if(u.spell)return `範囲 ${u.rad}・ダメージ ${u.dmg}${u.stun?'・しびれ'+u.stun+'秒':''}`;const sp=u.spd>=1.7?'とても速い':u.spd>=1.3?'速い':u.spd>=.95?'ふつう':u.spd>0?'遅い':'動かない';
 return `HP ${u.hp}${u.cnt>1?'×'+u.cnt:''}・攻撃 ${u.dmg}・${u.rng>1.5?'遠くから':'近くで'}・${sp}・${u.tg==='build'?'建物だけ狙う':u.air?'空も攻撃':'地上だけ攻撃'}${u.fly?'・空を飛ぶ':''}`};

/* ---------- 画面の切り替え ---------- */
const view=h=>{$('ui').innerHTML=h;$('ui').classList.add('on')};
const hideUI=()=>$('ui').classList.remove('on');
let G=null; // 試合中の状態 {M, me, cpu, net}
const title=()=>{G=null;netLeave();stopLoop();$('game').classList.remove('on');
 view(`<div class="scr"><div class="logo">百鬼<b>合戦</b></div><p class="sub">ひゃっきかっせん ── 妖怪を呼び出して城を落とせ</p>
 <div class="cards8">${SV.deck.map(k=>cardHTML(k)).join('')}</div>
 <button class="btn" data-cpu="1">CPUと戦う</button>
 <div class="row"><button class="btn g" data-host="1">部屋を作る</button><button class="btn g" data-join="1">合言葉で入る</button></div>
 <div class="row"><button class="btn g" data-deck="1">手札を組む</button><button class="btn g" data-how="1">遊び方</button></div>
 <p class="ctl">名前 <input id="nm" maxlength="10" value="${esc(SV.name)}" placeholder="なまえ"></p>
 <p class="ctl">CPU 勝ち ${SV.rec.cpu.map((r,i)=>CPUL[i].n+' '+r[0]).join('・')}　友だち ${SV.rec.net[0]}勝${SV.rec.net[1]}敗　<button class="lnk" data-mute="1">音 ${SV.mute?'オフ':'オン'}</button></p></div>`);
 const nm=$('nm');nm.addEventListener('change',()=>{SV.name=nm.value.trim().slice(0,10);store()})};
const showCpuSel=()=>view(`<div class="scr"><h2>CPUと戦う</h2><p class="ctl">強さを選ぶ</p>
 ${CPUL.map((l,i)=>`<button class="btn ${i===1?'':'g'}" data-lv="${i}">${l.n}<small>${['はじめての人むけ','ちゃんと考えてくる','手ごわい。霊力のたまりも速い'][i]}　勝ち ${SV.rec.cpu[i][0]}・負け ${SV.rec.cpu[i][1]}</small></button>`).join('')}
 <button class="btn g" data-title="1">もどる</button></div>`);
const showHow=()=>view(`<div class="scr page"><h2>遊び方</h2>
 <p>3分間で、相手の<b>城</b>を落とし合う対戦です。下が自分の陣、上が相手の陣です。</p>
 <p><b>霊力</b>（下の紫の棒）は時間でたまります。手札の妖怪を<b>タップして選び、戦場をタップ</b>すると、そこに呼び出せます（自分の陣の中だけ。術はどこでも）。札から戦場へ<b>なぞって</b>出すこともできます。</p>
 <p>呼び出した妖怪は勝手に進んで戦います。左右の<b>櫓</b>を落とすと<b>星1つ</b>、真ん中の<b>天守</b>を落とすと<b>星3つ</b>でその場で勝ち。時間切れのときは星の多いほうの勝ちです。同じなら1分の延長戦。</p>
 <p>残り1分になると霊力のたまり方が<b>2倍</b>になります。</p>
 <p>櫓を落とすと、その側は相手の陣の奥まで妖怪を出せるようになります。</p>
 <h3>コツ</h3><p>・硬い妖怪（赤鬼・牛鬼など）を先に出し、うしろから遠くを撃つ妖怪で支えると強い。<br>・空を飛ぶ妖怪は、空も攻撃できる妖怪（河童・雪女など）でしか倒せない。<br>・霊力を10のまま放っておくと、たまらずにもったいない。<br>・相手が出した妖怪に、相性のいい妖怪をぶつけて「安く守る」と、次の攻めで有利になる。</p>
 <h3>妖怪たち</h3>${Object.keys(UN).map(k=>`<div class="unit">${cardHTML(k)}<div><b>${esc(UN[k].n)}</b><small>${esc(UN[k].d)}<br>${statLine(k)}</small></div></div>`).join('')}
 <button class="btn g" data-title="1">もどる</button></div>`);
let dsel=SV.deck.slice();
const showDeck=()=>{const avg=dsel.length?(dsel.reduce((a,k)=>a+UN[k].c,0)/dsel.length).toFixed(1):'-';
 view(`<div class="scr page"><h2>手札を組む</h2><p class="ctl">8枚えらぶ（${dsel.length}/8）　平均の霊力 ${avg}</p>
 <div class="pick">${Object.keys(UN).map(k=>cardHTML(k,{cls:dsel.includes(k)?'on':'',attr:`data-dk="${k}"`})).join('')}</div>
 <p class="ctl" id="dinfo">札をタップすると、えらぶ／はずす</p>
 <div class="row"><button class="btn" data-dsave="1" ${dsel.length!==8?'disabled':''}>これで決める</button><button class="btn g" data-dreset="1">はじめの手札</button></div><button class="btn g" data-title="1">もどる</button></div>`)};

/* ---------- 試合 ---------- */
const cv=$('cv'),cx=cv.getContext('2d');let TS=20,OX=0,OY=0,raf=0,acc=0,lastT=0,selH=-1,dragH=-1,ghost=null,emotes=[],eff=[],shakeT=0,banner=null;
const resize=()=>{const W=innerWidth,H=innerHeight;const handH=Math.min(170,Math.max(140,H*.2)),topH=44;const ts=Math.min(W/AW,(H-handH-topH)/AH);TS=ts;
 const dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.round(AW*ts*dpr);cv.height=Math.round(AH*ts*dpr);cv.style.width=AW*ts+'px';cv.style.height=AH*ts+'px';cx.setTransform(dpr,0,0,dpr,0,0);
 iconCache2={}};
addEventListener('resize',()=>{if(G)resize()});
let iconCache2={};
const V=(x,y)=>G&&G.me===1?[AW-x,AH-y]:[x,y]; // 0の目線 → 画面
const toWorld=(px,py)=>{const x=px/TS,y=py/TS;return G&&G.me===1?[AW-x,AH-y]:[x,y]};
const startMatch=(opt)=>{au();const me=opt.me||0;
 G={M:opt.M,me,cpu:opt.cpu||null,net:opt.net||null,lv:opt.lv,oppName:opt.oppName||'相手',over:false,prev:new Map(),t0:performance.now(),guest:!!opt.guest,snap:null,psnap:null,sAt:0};
 hideUI();$('game').classList.add('on');resize();selH=-1;emotes=[];eff=[];banner={t:'開戦！',until:performance.now()+1400};renderHand();startLoop();sfx('drop')};
const startCpu=lv=>{SV.lv=lv;store();const others=Object.keys(UN);const r=mkRnd(Date.now());
 const deck=(()=>{const pool=others.slice();for(let i=pool.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
  const pick=[];const want=[['aka','gasha','ushi'],['kappa','yuki','onibi','tengu','nue'],['hibi','rai'],['koni','itachi','hitotsume','kasa']];want.forEach(w=>{const k=w.find(x=>pool.includes(x)&&!pick.includes(x));if(k)pick.push(k)});for(const k of pool){if(pick.length>=8)break;if(!pick.includes(k))pick.push(k)}return pick})();
 const M=newMatch([SV.deck,deck],{seed:Date.now()&0xffffff,manaMul:[1,CPUL[lv].mul]});startMatch({M,me:0,cpu:mkCpu(1,lv),lv,oppName:'CPU '+CPUL[lv].n})};
const startLoop=()=>{stopLoop();lastT=performance.now();acc=0;const f=now=>{raf=requestAnimationFrame(f);const dt=Math.min(.25,(now-lastT)/1000);lastT=now;if(G&&!G.guest&&!G.over&&!G.paused){acc+=dt;while(acc>=DT){acc-=DT;tick()}}draw(now);};raf=requestAnimationFrame(f)};
const stopLoop=()=>{cancelAnimationFrame(raf);raf=0};
const tick=()=>{const M=G.M;for(const u of M.units)G.prev.set(u.id,[u.x,u.y]);if(G.cpu)cpuTick(M,G.cpu);step(M);
 if(G.cpu){const td=M.fx.find(f=>f.e==='twdie');if(td&&Math.random()<.7)emote(1,td.s===1?['しまった！','やるな！'][Math.random()*2|0]:['ナイス！','まだまだ！'][Math.random()*2|0]);if(M.t>1&&M.t<1.15)emote(1,'よろしく！')}
 const fx=M.fx;M.fx=[];handleFx(fx);
 if(G.net)netSendState(fx);
 renderHand();if(M.over)finish()};
const handleFx=fx=>{for(const f of fx){if(f.e==='atk'){eff.push({k:'atk',x:f.x,y:f.y,tx:f.tx,ty:f.ty,rg:f.rg,s:f.s,c:f.k==='tw'?(f.s===G.me?'#9fd4ff':'#ff9a8a'):(UN[f.k]?UN[f.k].col:'#fff'),t:performance.now()});sfx('hit')}
 else if(f.e==='boom'){eff.push({k:'boom',x:f.x,y:f.y,r:f.r,c:UN[f.k].col,t:performance.now()});sfx('boom');shakeT=performance.now()+250}
 else if(f.e==='die'){eff.push({k:'puff',x:f.x,y:f.y,t:performance.now()})}
 else if(f.e==='twdie'){eff.push({k:'tw',x:f.x,y:f.y,t:performance.now()});sfx('tw');shakeT=performance.now()+500;banner={t:f.s===G.me?'櫓が落とされた…':'櫓を落とした！',until:performance.now()+1500};if(f.k==='K')banner.t=f.s===G.me?'天守が落ちた…':'天守を落とした！'}
 else if(f.e==='drop'){eff.push({k:'drop',x:f.x,y:f.y,s:f.s,t:performance.now()});if(f.s!==G.me)sfx('drop')}
 else if(f.e==='cast'){eff.push({k:'cast',x:f.x,y:f.y,s:f.s,kk:f.k,t:performance.now()})}}};
/* 描く */
const RIV='#2a5a8a';
const drawGround=()=>{const W=AW*TS,H=AH*TS;cx.fillStyle='#2a2236';cx.fillRect(0,0,W,H);
 for(let y=0;y<AH;y++)for(let x=0;x<AW;x++)if((x+y)%2){cx.fillStyle='#2e263b';cx.fillRect(x*TS,y*TS,TS,TS)}
 const ry=(RIVER-1)*TS;cx.fillStyle=RIV;cx.fillRect(0,ry,W,TS*2);cx.fillStyle='rgba(159,212,255,.18)';const t=performance.now()/1000;for(let i=0;i<14;i++){const x=((i*97+t*30)%(W+40))-20;cx.fillRect(x,ry+TS*(.3+(i%3)*.5),TS*1.2,2)}
 for(const b of BRIDGES){const [bx]=V(b,0);cx.fillStyle='#8a5a30';cx.fillRect((bx-1.1)*TS,ry-TS*.3,TS*2.2,TS*2.6);cx.fillStyle='#6a4020';for(let i=0;i<6;i++)cx.fillRect((bx-1.1)*TS,ry-TS*.3+i*TS*.45,TS*2.2,2);cx.fillStyle='#e8402a';cx.fillRect((bx-1.25)*TS,ry-TS*.4,TS*.25,TS*2.8);cx.fillRect((bx+1)*TS,ry-TS*.4,TS*.25,TS*2.8)}
 // 自分の陣の線
 cx.strokeStyle='rgba(243,233,210,.08)';cx.setLineDash([4,6]);cx.beginPath();cx.moveTo(0,(RIVER+1)*TS);cx.lineTo(W,(RIVER+1)*TS);cx.stroke();cx.setLineDash([])};
const drawPlaceArea=k=>{if(!k)return;const M=G.M;cx.fillStyle='rgba(88,230,192,.13)';for(let y=0;y<AH;y++)for(let x=0;x<AW;x++){const [wx,wy]=toWorld((x+.5)*TS,(y+.5)*TS);if(canPlace(M,G.me,k,wx,wy))cx.fillRect(x*TS,y*TS,TS,TS)}
 if(!UN[k].spell){cx.fillStyle='rgba(232,64,42,.10)';for(let y=0;y<AH;y++)for(let x=0;x<AW;x++){const [wx,wy]=toWorld((x+.5)*TS,(y+.5)*TS);if(!canPlace(M,G.me,k,wx,wy))cx.fillRect(x*TS,y*TS,TS,TS)}}};
const drawTower=t=>{const [x,y]=V(t.x,t.y);const px=x*TS,py=y*TS,mine=t.s===G.me,K=t.k==='K',sz=t.r*TS;
 if(t.hp<=0){cx.fillStyle='#3a3040';cx.beginPath();cx.ellipse(px,py,sz,sz*.6,0,0,Math.PI*2);cx.fill();cx.fillStyle='#55485a';for(let i=0;i<5;i++){cx.fillRect(px-sz*.6+i*sz*.3,py-sz*.2+(i%2)*sz*.2,sz*.22,sz*.18)}return}
 cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(px,py+sz*.55,sz*1.05,sz*.35,0,0,Math.PI*2);cx.fill();
 cx.fillStyle='#8a8090';cx.fillRect(px-sz*.85,py-sz*.1,sz*1.7,sz*.75);cx.fillStyle='#a89cae';cx.fillRect(px-sz*.85,py-sz*.1,sz*1.7,sz*.15);
 cx.fillStyle='#f3e9d2';cx.fillRect(px-sz*.6,py-sz*.75,sz*1.2,sz*.7);cx.fillStyle='#2a1a12';cx.fillRect(px-sz*.12,py-sz*.45,sz*.24,sz*.4);
 const roof=mine?'#2f6fbf':'#c0392b';cx.fillStyle=roof;cx.beginPath();cx.moveTo(px-sz*1.05,py-sz*.7);cx.quadraticCurveTo(px,py-sz*1.35,px+sz*1.05,py-sz*.7);cx.lineTo(px+sz*.7,py-sz*.95);cx.lineTo(px-sz*.7,py-sz*.95);cx.fill();
 if(K){cx.fillStyle='#f3e9d2';cx.fillRect(px-sz*.4,py-sz*1.4,sz*.8,sz*.5);cx.fillStyle=roof;cx.beginPath();cx.moveTo(px-sz*.75,py-sz*1.35);cx.quadraticCurveTo(px,py-sz*1.9,px+sz*.75,py-sz*1.35);cx.fill();cx.fillStyle='#f2c14e';cx.beginPath();cx.arc(px,py-sz*1.75,sz*.12,0,Math.PI*2);cx.fill();
  if(!t.on){cx.fillStyle='rgba(18,13,20,.55)';cx.font=`700 ${Math.max(9,TS*.55)}px sans-serif`;cx.textAlign='center';cx.fillText('zz',px+sz*.9,py-sz*1.5)}}
 const bw=sz*2.1,bh=Math.max(4,TS*.28),by=py-(K?sz*2.15:sz*1.45);cx.fillStyle='#120d14';cx.fillRect(px-bw/2-1,by-1,bw+2,bh+2);cx.fillStyle=mine?'#58b8ff':'#ff5a5a';cx.fillRect(px-bw/2,by,bw*t.hp/t.mhp,bh);
 cx.fillStyle='#fff';cx.font=`700 ${Math.max(8,TS*.42)}px sans-serif`;cx.textAlign='center';cx.fillText(Math.ceil(t.hp),px,by-2)};
const unitPos=(u,a)=>{const p=G.prev.get(u.id);if(!p||G.guest&&!G.psnap)return[u.x,u.y];return[p[0]+(u.x-p[0])*a,p[1]+(u.y-p[1])*a]};
const drawUnit=(u,a,now)=>{const d=UN[u.k];if(!d||u.spell)return;const [wx,wy]=unitPos(u,a);const [x,y]=V(wx,wy);const px=x*TS,py=y*TS,rr=u.r*TS,mine=u.s===G.me;
 const fly=u.fly,lift=fly?TS*.6+Math.sin(now/300+u.id)*TS*.12:0;
 cx.fillStyle=mine?'rgba(88,184,255,.45)':'rgba(255,90,90,.45)';cx.strokeStyle=mine?'#58b8ff':'#ff5a5a';cx.lineWidth=2;cx.beginPath();cx.ellipse(px,py+rr*.7,rr*1.35,rr*.5,0,0,Math.PI*2);cx.fill();cx.stroke();
 cx.save();cx.translate(px,py-lift);if(u.dep>0)cx.globalAlpha=.45;const sc=rr*3.2/80;cx.scale(sc,sc);(LOOK[d.look]||LOOK.oni)(cx,d.col,now/1000+u.id*.7);cx.restore();
 if(u.slow>0){cx.fillStyle='rgba(159,212,255,.35)';cx.beginPath();cx.arc(px,py-lift,rr*1.1,0,Math.PI*2);cx.fill()}
 if(u.stun>0){cx.fillStyle='#ffe066';for(let i=0;i<3;i++){const a2=now/200+i*2.1;cx.beginPath();cx.arc(px+Math.cos(a2)*rr*.8,py-lift-rr*1.1+Math.sin(a2)*rr*.3,Math.max(1.5,TS*.1),0,Math.PI*2);cx.fill()}}
 {const bw=Math.max(TS*.9,rr*2),bh=Math.max(3,TS*.16),by=py-lift-rr*1.75;cx.fillStyle='#120d14';cx.fillRect(px-bw/2-1,by-1,bw+2,bh+2);cx.fillStyle=mine?'#58b8ff':'#ff5a5a';cx.fillRect(px-bw/2,by,bw*Math.max(0,u.hp)/u.mhp,bh)}};
const drawEff=now=>{eff=eff.filter(e=>now-e.t<900);for(const e of eff){const age=Math.max(0,(now-e.t)/1000);const [x,y]=V(e.x,e.y);const px=x*TS,py=y*TS;
 if(e.k==='atk'){const [tx,ty]=V(e.tx,e.ty);if(e.rg){if(age>.3)continue;const q=age/.3;cx.fillStyle=e.c;cx.beginPath();cx.arc(px+(tx*TS-px)*q,py-TS*.3+(ty*TS-py)*q,Math.max(2,TS*.16),0,Math.PI*2);cx.fill()}else{if(age>.18)continue;cx.strokeStyle='#fff7ea';cx.lineWidth=2;cx.beginPath();cx.arc(tx*TS,ty*TS-TS*.2,TS*.45,age*20,age*20+1.6);cx.stroke()}}
 else if(e.k==='boom'){if(age>.55)continue;cx.globalAlpha=1-age/.55;cx.fillStyle=e.c;cx.beginPath();cx.arc(px,py,e.r*TS*Math.min(1,age*4),0,Math.PI*2);cx.fill();cx.globalAlpha=1}
 else if(e.k==='cast'){const u=UN[e.kk];if(age>u.delay)continue;cx.strokeStyle=u.col;cx.lineWidth=2;cx.setLineDash([5,4]);cx.beginPath();cx.arc(px,py,u.rad*TS,0,Math.PI*2);cx.stroke();cx.setLineDash([])}
 else if(e.k==='puff'){if(age>.5)continue;cx.fillStyle=`rgba(243,233,210,${.5-age})`;for(let i=0;i<5;i++){const a=i*1.26;cx.beginPath();cx.arc(px+Math.cos(a)*age*TS*2,py+Math.sin(a)*age*TS*2,TS*.25,0,Math.PI*2);cx.fill()}}
 else if(e.k==='tw'){cx.fillStyle=`rgba(255,179,71,${.8-age})`;cx.beginPath();cx.arc(px,py,TS*3*age+TS,0,Math.PI*2);cx.fill()}
 else if(e.k==='drop'){if(age>.4)continue;cx.strokeStyle=e.s===G.me?'#9fd4ff':'#ff9a8a';cx.lineWidth=2;cx.beginPath();cx.arc(px,py,TS*(.4+age*3),0,Math.PI*2);cx.stroke()}}};
const fmtT=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const draw=now=>{if(!G)return;const M=G.M;const a=G.guest?Math.min(1,(now-G.sAt)/100):Math.min(1,acc/DT);
 cx.save();if(shakeT>now){cx.translate((Math.random()-.5)*6,(Math.random()-.5)*6)}
 drawGround();const sk=selH>=0?M.hand[G.me][selH]:dragH>=0?M.hand[G.me][dragH]:null;if(sk&&!G.over)drawPlaceArea(sk);
 const items=[...M.tw.map(t=>({y:V(t.x,t.y)[1],t})),...M.units.filter(u=>!u.spell).map(u=>({y:V(...unitPos(u,a))[1]+(u.fly?50:0),u}))].sort((p,q)=>p.y-q.y);
 for(const it of items){if(it.t)drawTower(it.t);else drawUnit(it.u,a,now)}
 for(const sp of M.units.filter(u=>u.spell)){const [x,y]=V(sp.x,sp.y);const d=UN[sp.k];cx.strokeStyle=d.col;cx.lineWidth=2;cx.setLineDash([5,4]);cx.beginPath();cx.arc(x*TS,y*TS,d.rad*TS,0,Math.PI*2);cx.stroke();cx.setLineDash([])}
 drawEff(now);
 if(ghost&&sk){const [gx,gy]=[ghost[0],ghost[1]];const [wx,wy]=toWorld(gx,gy);const ok=canPlace(M,G.me,sk,wx,wy);cx.globalAlpha=.6;const d=UN[sk];if(d.spell){cx.strokeStyle=ok?d.col:'#ff5a5a';cx.lineWidth=3;cx.beginPath();cx.arc(gx,gy,d.rad*TS,0,Math.PI*2);cx.stroke()}else{cx.save();cx.translate(gx,gy);const sc=(d.r*TS*2.4)/80;cx.scale(sc,sc);(LOOK[d.look]||LOOK.oni)(cx,ok?d.col:'#ff5a5a',0);cx.restore()}cx.globalAlpha=1}
 cx.restore();
 // 上の表示
 const rem=M.t<M.dur?M.dur-M.t:M.dur+M.ot-M.t;$('tm').textContent=(M.t>=M.dur?'延長 ':'')+fmtT(rem);$('tm').classList.toggle('x2',M.t>=M.dur-60);
 $('cr').innerHTML=`<span class="me">★${M.crowns[G.me]}</span><span class="op">★${M.crowns[1-G.me]}</span>`;
 const mana=M.mana[G.me];$('mf').style.width=(mana/10*100)+'%';$('mn').textContent=Math.floor(mana);
 // 吹き出し
 const eb=$('emo');eb.innerHTML=emotes.filter(e=>now<e.until).map(e=>`<div class="emo ${e.s===G.me?'me':'op'}">${esc(e.txt)}</div>`).join('');
 const bn=$('bn');if(banner&&now<banner.until){bn.textContent=banner.t;bn.classList.add('on')}else bn.classList.remove('on');
 if(M.t>=M.dur-60&&M.t<M.dur-59.8&&!G.x2shown){G.x2shown=1;banner={t:'霊力2倍！',until:now+1400}}
 if(M.t>=M.dur&&!G.otshown&&!M.over){G.otshown=1;banner={t:'延長戦！ 先に落とせば勝ち',until:now+1800}}};
/* 手札 */
let lastHand='';
const renderHand=()=>{if(!G)return;const M=G.M,me=G.me;const key=M.hand[me].join(',')+'|'+M.next[me]+'|'+Math.floor(M.mana[me])+'|'+selH;if(key===lastHand)return;lastHand=key;
 $('hand').innerHTML=M.hand[me].map((k,i)=>cardHTML(k,{cls:(i===selH?'sel ':'')+(M.mana[me]<UN[k].c?'no':''),attr:`data-h="${i}"`})).join('')+`<div class="nx"><small>次</small>${M.next[me]?cardHTML(M.next[me]):''}</div>`};
const tryDeploy=(hi,px,py)=>{if(!G||G.over)return false;const M=G.M,k=M.hand[G.me][hi];if(!k)return false;const [wx,wy]=toWorld(px,py);
 if(M.mana[G.me]<UN[k].c){sfx('no');flash('霊力が足りない');return false}
 if(!canPlace(M,G.me,k,wx,wy)){sfx('no');flash('そこには出せない');return false}
 if(G.guest){netSend({t:'d',h:hi,x:+wx.toFixed(2),y:+wy.toFixed(2),k});selH=-1;lastHand='';renderHand();sfx('drop');return true}
 if(deploy(M,G.me,hi,wx,wy)){sfx('drop');selH=-1;lastHand='';renderHand();const fx=M.fx;M.fx=[];handleFx(fx);if(G.net)netSendState(fx);return true}return false};
let flashT=0;const flash=t=>{const el=$('fl');el.textContent=t;el.classList.add('on');clearTimeout(flashT);flashT=setTimeout(()=>el.classList.remove('on'),900)};
const emote=(s,txt)=>{emotes.push({s,txt,until:performance.now()+2200});emotes=emotes.slice(-4);if(G&&G.net&&s===G.me)netSend({t:'e',x:txt})};
const EMO=['よろしく！','やるな！','しまった！','まだまだ！','ナイス！','ありがとう！'];
/* 試合の終わり */
const finish=()=>{if(G.over)return;G.over=true;const M=G.M,o=M.over;const win=o.w===G.me,draw=o.w<0;
 if(G.cpu){SV.rec.cpu[G.lv][win?0:1]+=draw?0:1}else if(G.net&&!draw)SV.rec.net[win?0:1]++;store();
 sfx(win?'win':draw?'tw':'lose');selH=-1;
 setTimeout(()=>{if(!G)return;view(`<div class="scr"><h2 class="big" style="color:${win?'#58e6c0':draw?'#f2c14e':'#e8402a'}">${win?'勝ち！':draw?'引き分け':'負け…'}</h2>
  <p class="ctl">${o.why==='king'?(win?'天守を落とした！':'天守を落とされた'):o.why==='draw'?'星も城の残りも同じだった':o.why==='hp'?'星が同じなので、城の残りの多さで決着':'星の数で決着'}</p>
  <div class="crowns"><div><b>${esc(SV.name||'あなた')}</b><span>${'★'.repeat(M.crowns[G.me])||'－'}</span></div><div><b>${esc(G.oppName)}</b><span>${'★'.repeat(M.crowns[1-G.me])||'－'}</span></div></div>
  ${G.cpu?`<button class="btn" data-again="1">もう一度</button><button class="btn g" data-cpu="1">強さを変える</button>`:G.net&&G.net.role==='host'?`<button class="btn" data-rematch="1">もう一度（相手も始まる）</button>`:G.net?'<p class="ctl">部屋を作った人が「もう一度」を押すと始まります</p>':''}
  <button class="btn g" data-title="1">タイトルへ</button></div>`)},1300)};

/* ---------- タッチ ---------- */
const canvasXY=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>{if(!G||G.over)return;au();if(selH>=0){const [x,y]=canvasXY(e);tryDeploy(selH,x,y)}});
cv.addEventListener('pointermove',e=>{if(selH>=0&&e.pointerType==='mouse'){ghost=canvasXY(e)}});
let dragStart=null;
$('hand').addEventListener('pointerdown',e=>{const c=e.target.closest('[data-h]');if(!c||!G||G.over)return;au();const h=+c.dataset.h;dragH=h;dragStart=[e.clientX,e.clientY];ghost=null;try{c.releasePointerCapture&&c.releasePointerCapture(e.pointerId)}catch(_){}});
addEventListener('pointermove',e=>{if(dragH<0||!dragStart)return;if(Math.hypot(e.clientX-dragStart[0],e.clientY-dragStart[1])>12){const r=cv.getBoundingClientRect();ghost=[e.clientX-r.left,e.clientY-r.top-TS*1.2];selH=-1}});
addEventListener('pointerup',e=>{if(dragH<0)return;const h=dragH;dragH=-1;const r=cv.getBoundingClientRect();
 if(ghost){const g=ghost;ghost=null;if(g[1]>=0&&g[1]<=r.height)tryDeploy(h,g[0],g[1]);lastHand='';renderHand();return}
 ghost=null;selH=selH===h?-1:h;lastHand='';renderHand()});
document.addEventListener('click',e=>{au();const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.title){title();return}if(d.cpu){showCpuSel();return}if(d.lv!=null){startCpu(+d.lv);return}if(d.again){startCpu(G?G.lv:SV.lv);return}
 if(d.how){showHow();return}if(d.deck){dsel=SV.deck.slice();showDeck();return}
 if(d.mute){SV.mute=SV.mute?0:1;store();title();return}
 if(d.dsave){if(dsel.length===8){SV.deck=dsel.slice();store();title()}return}if(d.dreset){dsel=DEFDECK.slice();showDeck();return}
 if(d.host){netHost();return}if(d.join){showJoin();return}if(d.jgo){const v=($('code').value||'').replace(/\D/g,'');if(v.length===4)netJoinRoom(v);else $('jm').textContent='4けたの数字を入れてください';return}
 if(d.rematch){netRematch();return}
 if(d.menu){showMenu();return}if(d.mclose){$('menu').classList.remove('on');if(G&&G.cpu)G.paused=false;return}
 if(d.emo!=null){emote(G.me,EMO[+d.emo]);$('menu').classList.remove('on');if(G&&G.cpu)G.paused=false;return}
 if(d.surr){$('menu').classList.remove('on');if(G&&!G.over){if(G.guest){netSend({t:'sur'});G.M.over={w:1-G.me,why:'king'};finish()}else{G.M.over={w:1-G.me,why:'king'};G.M.crowns[1-G.me]=3;if(G.net)netSendState([]);finish()}}return}
});
$('ui').addEventListener('click',e=>{const c=e.target.closest('[data-dk]');if(!c)return;const k=c.dataset.dk;const i=dsel.indexOf(k);if(i>=0)dsel.splice(i,1);else if(dsel.length<8)dsel.push(k);showDeck();$('dinfo').innerHTML=`<b>${esc(UN[k].n)}</b>（霊力${UN[k].c}）<br>${esc(UN[k].d)}<br>${statLine(k)}`});
const showMenu=()=>{const m=$('menu');m.innerHTML=`<div class="mbox"><p class="ctl">ひとこと</p><div class="emos">${EMO.map((t,i)=>`<button class="mini" data-emo="${i}">${t}</button>`).join('')}</div><button class="btn g" data-surr="1">降参する</button><button class="btn" data-mclose="1">もどる</button></div>`;m.classList.add('on');if(G&&G.cpu)G.paused=true};
