/* ===== 描画と画面 ===== */
const drawFoxAt=(x,y,s,t,alpha,leaf)=>{c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=alpha==null?1:alpha;const b=Math.sin(t*6)*1.2;c.translate(0,b);
 for(let i=0;i<3;i++){const a=-.6+i*.6+Math.sin(t*5+i)*.12;c.save();c.translate(0,14);c.rotate(a);c.fillStyle='#f6ecd2';c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(-13,-26,0,-38);c.quadraticCurveTo(13,-26,6,0);c.fill();c.fillStyle='#e8402a';c.beginPath();c.moveTo(-3,-29);c.quadraticCurveTo(0,-38,3,-29);c.fill();c.restore()}
 c.fillStyle='#fff7ea';c.beginPath();c.ellipse(0,8,13,16,0,0,Math.PI*2);c.fill();c.beginPath();c.moveTo(-15,-8);c.lineTo(-12,-28);c.lineTo(-4,-15);c.lineTo(4,-15);c.lineTo(12,-28);c.lineTo(15,-8);c.quadraticCurveTo(0,10,-15,-8);c.fill();
 c.fillStyle='#e8402a';c.fillRect(-9,-8,6,2.2);c.fillRect(3,-8,6,2.2);c.fillRect(-1.2,-14,2.4,5);
 if(leaf){c.fillStyle='#4fa36a';c.beginPath();c.ellipse(0,-24,6,3,-.5,0,Math.PI*2);c.fill()}
 c.restore()};
const drawBg=()=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a1220');g.addColorStop(1,'#241a2a');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='#2c2132';for(let y=TOP;y<BOT;y+=32)for(let x=L;x<R;x+=32)if(((x+y)/32|0)%2)c.fillRect(x,y,32,Math.min(32,BOT-y));
 c.strokeStyle='#5a3a2a';c.lineWidth=4;c.strokeRect(L-2,TOP-2,R-L+4,BOT-TOP+4);c.strokeStyle='#e8402a55';c.lineWidth=1;c.strokeRect(L+3,TOP+3,R-L-6,BOT-TOP-6)};
const drawPillar=p=>{const k=p.hit>0?2:0;c.save();c.translate(p.x+(Math.random()-.5)*k,p.y+(Math.random()-.5)*k);c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,p.r*.7,p.r*1.05,p.r*.45,0,0,Math.PI*2);c.fill();
 c.fillStyle='#8a8090';c.beginPath();c.arc(0,0,p.r,0,Math.PI*2);c.fill();c.fillStyle='#a89cae';c.beginPath();c.arc(0,-2,p.r*.72,0,Math.PI*2);c.fill();c.fillStyle='#ffb347';c.globalAlpha=.6+.3*Math.sin(performance.now()/300+p.x);c.beginPath();c.arc(0,-2,p.r*.32,0,Math.PI*2);c.fill();c.restore()};
const drawEnemy=(e,t)=>{const T=ET[e.k];c.save();c.translate(e.x,e.y);
 if(e.warn>0){c.globalAlpha=.5+.5*Math.sin(t*20);c.strokeStyle='#ff5a5a';c.lineWidth=2;c.beginPath();c.arc(0,0,e.r+4,0,Math.PI*2);c.stroke();c.restore();return}
 if(e.st==='wind'){c.strokeStyle=`rgba(255,90,90,${.35+.35*Math.sin(t*30)})`;c.lineWidth=e.r*1.2;c.beginPath();c.moveTo(0,0);c.lineTo(e.ax*230,e.ay*230);c.stroke()}
 if(e.st==='aim'){c.fillStyle='#ff5a5a';c.font='bold 16px sans-serif';c.textAlign='center';c.fillText('!',0,-e.r-8);c.strokeStyle='rgba(255,90,90,.45)';c.lineWidth=2;c.setLineDash([3,4]);c.beginPath();c.moveTo(0,0);c.lineTo(e.lx-e.x,e.ly-e.y);c.stroke();c.setLineDash([])}
 if(e.st==='dash'||e.st==='lunge'){c.fillStyle='rgba(255,90,90,.25)';for(let i=1;i<4;i++){c.beginPath();c.arc(-e.vx*.02*i,-e.vy*.02*i,e.r*(1-i*.15),0,Math.PI*2);c.fill()}}
 c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,e.r*.8,e.r,e.r*.35,0,0,Math.PI*2);c.fill();
 if(isFly(e))c.translate(0,-6+Math.sin(t*3)*2);
 const s=e.r/34;c.scale(s,s);if(e.hitT>.15){c.globalAlpha=.6}(LOOK[T.look]||LOOK.oni)(c,T.col,t+e.id*9);c.globalAlpha=1;
 if(e.st==='stun'){c.fillStyle='#ffe066';for(let i=0;i<3;i++){const a=t*6+i*2.1;c.beginPath();c.arc(Math.cos(a)*22,-38+Math.sin(a)*6,4,0,Math.PI*2);c.fill()}}
 if(T.bomb&&e.fuse>0){c.fillStyle=`rgba(255,255,255,${.5+.5*Math.sin(t*40)})`;c.beginPath();c.arc(0,0,32,0,Math.PI*2);c.fill()}
 c.restore();
 if(e.mhp>1){const bw=e.r*2,by=e.y-e.r-(T.fly?14:8);c.fillStyle='#120d14';c.fillRect(e.x-bw/2-1,by-1,bw+2,5);c.fillStyle=T.boss?'#ff5a7a':'#ffb347';c.fillRect(e.x-bw/2,by,bw*e.hp/e.mhp,3)}};
const drawHUD=now=>{c.fillStyle='#120d14ee';c.fillRect(0,0,W,TOP-6);
 c.fillStyle='#b5a690';c.font='700 12px "Zen Kaku Gothic New",sans-serif';c.textAlign='left';c.fillText(`第${KAN[G.night]}夜・${G.D.n}`,12,18);
 c.fillStyle='#f3e9d2';c.font='22px "Dela Gothic One",sans-serif';c.fillText(fmt(G.score),12,44);
 c.textAlign='right';for(let i=0;i<G.mlives;i++){c.globalAlpha=i<G.lives?1:.2;drawFoxAt(W-18-i*22,30,.45,0,i<G.lives?1:.25)}c.globalAlpha=1;
 if(G.combo>=2){c.textAlign='center';c.fillStyle=G.combo>=5?'#ffb347':'#f2c14e';c.font='18px "Dela Gothic One",sans-serif';c.fillText(`${G.combo}連鎖`,W/2,44);c.fillStyle='#f2c14e55';c.fillRect(W/2-40,48,80*clamp(G.comboT/(1.8+.8*U('combo')),0,1),3)}
 const left=G.spawnQ.length+G.en.length;c.textAlign='center';c.fillStyle='#b5a690';c.font='700 11px "Zen Kaku Gothic New",sans-serif';c.fillText(BOSS[G.night]&&!G.bossDone?'主を化かせ':`のこり ${left}`,W/2,18);c.fillStyle='#5a4a66';c.fillRect(W/2+44,8,3,11);c.fillRect(W/2+50,8,3,11);
 // 分身ボタン
 const ready=G.charges>0;c.save();c.translate(SKX,SKY);c.globalAlpha=.92;c.fillStyle=ready?'#2f9a7a':'#2a2232';c.beginPath();c.arc(0,0,32,0,Math.PI*2);c.fill();
 if(G.charges<decoyMax()&&G.cd>0){c.fillStyle='rgba(88,230,192,.35)';c.beginPath();c.moveTo(0,0);c.arc(0,0,32,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-G.cd/decoyCdMax()));c.fill()}
 c.strokeStyle=ready?'#58e6c0':'#5a4a66';c.lineWidth=2.5;c.beginPath();c.arc(0,0,32,0,Math.PI*2);c.stroke();c.globalAlpha=1;drawFoxAt(0,2,.55,now/1000,ready?1:.4,true);
 c.fillStyle='#fff';c.font='700 11px "Zen Kaku Gothic New",sans-serif';c.textAlign='center';c.fillText('分身'+(decoyMax()>1?' '+G.charges:''),0,28);c.restore()};
const draw=now=>{const t=now/1000;c.save();if(shake>0)c.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);drawBg();
 for(const i of G.ice){c.fillStyle=`rgba(159,212,255,${.18*Math.min(1,i.t)})`;c.beginPath();c.arc(i.x,i.y,i.r,0,Math.PI*2);c.fill();c.strokeStyle=`rgba(223,246,255,${.4*Math.min(1,i.t)})`;c.lineWidth=1;c.stroke()}
 for(const b of G.bul)if(b.jug){const q=Math.min(1,b.t/b.T);c.strokeStyle=`rgba(255,106,61,${.4+.4*q})`;c.lineWidth=2;c.setLineDash([4,4]);c.beginPath();c.arc(b.tx,b.ty,58*(.4+.6*q),0,Math.PI*2);c.stroke();c.setLineDash([])}
 const items=[...G.pil.map(p=>({y:p.y,p})),...G.en.map(e=>({y:e.y,e})),...G.dec.map(d=>({y:d.y,d})),{y:G.fox.y,f:1}].sort((a,b)=>a.y-b.y);
 for(const it of items){if(it.p)drawPillar(it.p);else if(it.e)drawEnemy(it.e,t);else if(it.d){const d=it.d;drawFoxAt(d.x,d.y,.62,t,.35+.35*Math.min(1,d.t/.6),true);c.strokeStyle='rgba(143,216,96,.5)';c.lineWidth=1.5;c.beginPath();c.arc(d.x,d.y,16,0,Math.PI*2*d.t/d.mt);c.stroke()}
  else{const f=G.fox;if(!(f.inv>0&&Math.floor(t*14)%2)){c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(f.x,f.y+10,10,4,0,0,Math.PI*2);c.fill();drawFoxAt(f.x,f.y,.62,t,1);c.fillStyle='#ffffffcc';c.beginPath();c.arc(f.x,f.y,2.2,0,Math.PI*2);c.fill()}}}
 for(const b of G.bul){if(b.jug){const q=Math.min(1,b.t/b.T),x=b.own?b.own.x+(b.tx-b.own.x)*q:b.tx,y=(b.own?b.own.y+(b.ty-b.own.y)*q:b.ty)-Math.sin(q*Math.PI)*90;c.fillStyle='#8a5a30';c.beginPath();c.ellipse(x,y,7,9,0,0,Math.PI*2);c.fill();c.fillStyle='#f6ecd2';c.fillRect(x-4,y-2,8,4);continue}
  c.fillStyle=b.wind?'#f3e9d2':b.own?'#58b8ff':'#f2c14e';c.beginPath();c.arc(b.x,b.y,b.wind?5:4,0,Math.PI*2);c.fill();c.fillStyle='#ffffff99';c.beginPath();c.arc(b.x-1,b.y-1,1.5,0,Math.PI*2);c.fill()}
 for(const p of G.fx){if(p.ring){const q=1-p.t/.4;c.strokeStyle=p.col;c.globalAlpha=Math.max(0,p.t/.4);c.lineWidth=4;c.beginPath();c.arc(p.x,p.y,p.r*Math.min(1,q*1.6),0,Math.PI*2);c.stroke();c.globalAlpha=1}
  else if(p.spark){c.fillStyle='#fff7ea';c.globalAlpha=p.t/.18;for(let i=0;i<6;i++){const a=i*1.05;c.fillRect(p.x+Math.cos(a)*10*(1-p.t/.18)*2-1.5,p.y+Math.sin(a)*10*(1-p.t/.18)*2-1.5,3,3)}c.globalAlpha=1}
  else{c.fillStyle=p.col;c.globalAlpha=Math.min(1,p.t*3);c.beginPath();c.arc(p.x,p.y,p.r,0,Math.PI*2);c.fill();c.globalAlpha=1}}
 for(const tx of G.txt){c.globalAlpha=Math.min(1,tx.life*2);c.fillStyle=tx.col;c.font=(tx.big?'16px "Dela Gothic One"':'700 12px "Zen Kaku Gothic New"')+',sans-serif';c.textAlign='center';c.strokeStyle='#120d14';c.lineWidth=3;c.strokeText(tx.t,tx.x,tx.y);c.fillText(tx.t,tx.x,tx.y);c.globalAlpha=1}
 c.restore();drawHUD(now);
 if(G.banner&&now<G.banner.until){c.globalAlpha=Math.min(1,(G.banner.until-now)/300);c.fillStyle='#f3e9d2';c.font='30px "Dela Gothic One",sans-serif';c.textAlign='center';c.strokeStyle='#120d14';c.lineWidth=6;c.strokeText(G.banner.t,W/2,H*.42);c.fillText(G.banner.t,W/2,H*.42);c.globalAlpha=1}
 if(flashT>now){c.fillStyle='rgba(232,64,42,.25)';c.fillRect(0,0,W,H)}};

/* ---------- 世界ランキング ---------- */
const SB='https://izitjkpbmqvmcxpuetyp.supabase.co/rest/v1/rpc/',SK='sb_publishable_9vM0npdzhWsdng9epUaImg_HhWTOqBj';
const rpc=async(f,body)=>{const r=await fetch(SB+f,{method:'POST',headers:{apikey:SK,'Content-Type':'application/json'},body:JSON.stringify(body)});if(!r.ok){let m='';try{m=(await r.json()).message||''}catch(e){}throw new Error(m||('http '+r.status))}const t=await r.text();return t?JSON.parse(t):null};
const uuid=()=>{try{if(crypto.randomUUID)return crypto.randomUUID()}catch(e){}const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20)};
if(!save.pid){save.pid=uuid();store()}
if(!save.name){try{const k=JSON.parse(localStorage.getItem('kitsunebi-yako-v1'));if(k&&k.name){save.name=k.name;store()}}catch(e){}}
let RD=0;
const showRank=async(di)=>{RD=di;const D=DIFF[di];showOv(`<div class="scr"><h2>世界ランキング</h2><div class="tabs">${DIFF.map((d,i)=>`<button data-rk="${i}" class="${i===di?'on':''}">${d.n}</button>`).join('')}</div><div class="rlist" id="rl"><p class="ctl">読みこみ中…</p></div><button class="btn g" data-title="1">もどる</button></div>`);
 try{const L=await rpc('bakashi_top',{p_diff:D.id,p_player:save.pid})||[];if(RD!==di||!$('rl'))return;
  $('rl').innerHTML=L.length?L.map(r=>`<div class="rr${r.me?' me':''}"><span class="rn">${r.rank}</span><span class="nm">${esc(r.name)}${r.cleared?'<i>夜明け</i>':''}</span><span class="sv">${fmt(r.score)}<small>第${KAN[r.night]||r.night}夜</small></span></div>`).join(''):'<p class="ctl">まだ記録がありません。一番乗りのチャンス！</p>';
  if(!L.some(r=>r.me)){const m=await rpc('bakashi_myrank',{p_diff:D.id,p_player:save.pid});if(m&&m[0]&&$('rl'))$('rl').insertAdjacentHTML('beforeend',`<p class="ctl">あなたは ${m[0].rank}位 / ${m[0].total}人</p>`)}}
 catch(e){if($('rl'))$('rl').innerHTML='<p class="ctl">ランキングを読みこめませんでした。電波のよいところでもう一度。</p>'}};
const submitRank=async(r)=>{const el=$('rk');if(!el)return;if(!save.name){el.innerHTML=`<p class="ctl">名前を入れると世界ランキングに載ります</p><div class="nmrow"><input id="nmi" maxlength="10" placeholder="なまえ（10文字まで）"><button class="btn" data-nm="1">載せる</button></div>`;return}
 el.innerHTML='<p class="ctl">ランキングに送っています…</p>';
 try{await rpc('bakashi_submit',{p_player:save.pid,p_diff:r.D.id,p_name:save.name,p_score:Math.floor(r.score),p_night:r.night,p_clear:r.win});const m=await rpc('bakashi_myrank',{p_diff:r.D.id,p_player:save.pid});
  if($('rk'))$('rk').innerHTML=`<p class="ctl" style="color:#58e6c0;font-weight:700">世界ランキング ${m&&m[0]?m[0].rank+'位 / '+m[0].total+'人':'に記録しました'}</p><button class="lnk" data-rk="${r.di}">ランキングを見る</button>`}
 catch(e){const msg=String(e.message||'');if(msg.includes('bad_name')){save.name='';store();if($('rk')){submitRank(r);$('rk').insertAdjacentHTML('afterbegin','<p class="ctl" style="color:#ff8a6a">その名前は使えません。別の名前にしてください。</p>')}}
  else if($('rk'))$('rk').innerHTML='<p class="ctl">ランキングに記録できませんでした（電波が弱いか、記録がおかしいと判断されました）。</p>'}};
let lastRes=null;
/* ---------- 画面 ---------- */
const ov=$('ov');const showOv=h=>{ov.innerHTML=h;ov.classList.add('on');ov.scrollTop=0};const hideOv=()=>ov.classList.remove('on');
const title=()=>{mode='title';G=null;
 showOv(`<div class="scr"><div class="logo">化かし<br><b>鬼ごっこ</b></div><p class="sub">狐は攻撃できない。<br>妖怪をだまして、ぶつけ合わせて倒せ。</p>
 <div class="dif">${DIFF.map((d,i)=>`<button data-d="${i}"><span class="n">${d.n}</span><span><small>${d.sub}・命${d.lives}・点×${d.mul}</small></span><span class="b">${save.best[d.id]?'最高 '+fmt(save.best[d.id])+'<br>'+(save.clear[d.id]?'<i>夜明け済</i>':'第'+KAN[save.night[d.id]||1]+'夜まで'):'未挑戦'}</span></button>`).join('')}</div>
 <button class="btn g" data-rk="0" style="margin-top:12px">世界ランキング</button>
 <div class="row"><button class="btn g" data-how="1">遊び方</button><button class="btn g" data-mute="1">音 ${save.mute?'オフ':'オン'}</button></div>
 <p class="ctl">倒した妖怪 ${fmt(save.kills)}体・遊んだ回数 ${save.runs}</p></div>`)};
const how=()=>showOv(`<div class="scr page"><h2>遊び方</h2>
 <div class="hw"><b>動</b><p>画面のどこでもなぞると狐が動く（指を置いた場所に飛ぶのではなく、なぞった分だけ動く）。PCは矢印キー・Shiftでゆっくり。上の帯をタップで一時停止。</p></div>
 <div class="hw"><b>化</b><p>狐は攻撃できない。妖怪どうしを<b>勢いよくぶつけ</b>たり、<b>石灯籠</b>や<b>壁</b>に突っこませたり、<b>河童の弾</b>をほかの妖怪に当てさせて倒す。</p></div>
 <div class="hw"><b>身</b><p>右下の<b>分身</b>をタップすると、その場に分身を置ける。妖怪は分身に向かうので、<b>群れの真ん中に分身を置く</b>と大混乱。PCはスペースキー。</p></div>
 <div class="hw"><b>跳</b><p>小鬼や鎌鼬は、近づくと「<b>！</b>」を出して<b>飛びかかって</b>くる。ギリギリでかわせば、勢いあまってほかの妖怪や石灯籠に激突する。</p></div>
 <div class="hw"><b>猪</b><p><b>猪鬼</b>は赤い線の向きにまっすぐ突進する。線の先に妖怪の群れや石灯籠が来るように誘うのがコツ。突進は妖怪をまとめてはね飛ばす。</p></div>
 <div class="hw"><b>連</b><p>続けて倒すと<b>連鎖</b>で点が増える。ギリギリでかわす「ひらり」でも点が入る。</p></div>
 <div class="hw"><b>主</b><p>第四夜・第八夜・第十二夜には主が出る。主は手下をぶつけるだけでは倒れにくい。突進の向きや、投げてくる物をうまく使え。</p></div>
 <p class="ctl">夜を越えるたびに「化かしの術」を1つ選べる。全十二夜を越えれば夜明け。</p>
 <button class="btn" data-title="1">もどる</button></div>`);
const start=di=>{au();G=newRun(di);save.runs++;store();hideOv();startNight()};
const nightClear=()=>{const nb=Math.round(500*G.night*G.D.mul);G.score+=nb;
 if(G.night>=NIGHTS){finish(true);return}
 mode='up';const opts=Object.keys(UPS).filter(k=>U(k)<UPS[k].max);for(let i=opts.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[opts[i],opts[j]]=[opts[j],opts[i]]}
 const pick=opts.slice(0,3);snd(523,.2,'triangle',.05);setTimeout(()=>snd(784,.3,'triangle',.05),140);
 showOv(`<div class="scr"><h2 class="big" style="color:#58e6c0">第${KAN[G.night]}夜を越えた</h2><p class="ctl">夜越えの点 +${fmt(nb)}　いま ${fmt(G.score)}</p><p class="ctl">化かしの術をひとつ選ぶ</p>
 <div class="ups">${pick.map(k=>`<button data-up="${k}"><b>${UPS[k].n}${U(k)?' Lv'+(U(k)+1):''}</b><small>${UPS[k].d}</small></button>`).join('')}</div>
 ${Object.keys(G.ups).length?`<p class="ctl">持っている術：${Object.entries(G.ups).map(([k,v])=>UPS[k].n+(v>1?'×'+v:'')).join('・')}</p>`:''}</div>`)};
const takeUp=k=>{G.ups[k]=(G.ups[k]||0)+1;if(k==='tail'){G.mlives++;G.lives++}hideOv();startNight()};
const gameOver=()=>finish(false);
const finish=win=>{if(mode==='end')return;mode='end';const D=G.D;const nb=G.score>(save.best[D.id]||0);if(nb)save.best[D.id]=G.score;save.night[D.id]=Math.max(save.night[D.id]||0,G.night);if(win)save.clear[D.id]=1;store();
 if(win){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,.3,'triangle',.05),i*130))}else snd(200,.8,'triangle',.06,60);
 setTimeout(()=>showOv(`<div class="scr"><h2 class="big" style="color:${win?'#58e6c0':'#e8402a'}">${win?'夜明け':'化けの皮がはがれた'}</h2><p class="ctl">${win?'十二夜すべての妖怪を化かしきった！':'第'+KAN[G.night]+'夜で力尽きた'}</p>
 <div class="sc">${fmt(G.score)}</div>${nb?'<p class="ctl" style="color:#f2c14e;font-weight:700">自己最高！</p>':''}
 <div class="stats"><span>難易度<b>${D.n}</b></span><span>倒した妖怪<b>${G.kills}</b></span><span>最大連鎖<b>${G.maxCombo}</b></span><span>術<b>${Object.values(G.ups).reduce((a,b)=>a+b,0)}</b></span></div>
 <div id="rk" class="rk"></div>
 <div class="row"><button class="btn" data-d="${G.di}">もう一度</button><button class="btn g" data-title="1">タイトル</button></div></div>`),win?600:900);lastRes={D,di:G.di,score:G.score,night:G.night,win};setTimeout(()=>submitRank(lastRes),win?650:950)};
const pause=()=>{if(mode!=='play')return;mode='pause';showOv(`<div class="scr"><h2>一時停止</h2><button class="btn" data-resume="1">つづける</button><button class="btn g" data-quit="1">やめてタイトルへ</button></div>`)};
const resume=()=>{hideOv();mode='play';last=performance.now()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pause()});
ov.addEventListener('click',e=>{au();const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.d!=null)start(+d.d);else if(d.title)title();else if(d.how)how();else if(d.mute){save.mute=save.mute?0:1;store();title()}
 else if(d.rk!=null)showRank(+d.rk);
 else if(d.nm){const v=($('nmi').value||'').trim().slice(0,10);if(!v)return;save.name=v;store();if(lastRes)submitRank(lastRes)}
 else if(d.up)takeUp(d.up);else if(d.resume)resume();else if(d.quit)title()});
$('pz').addEventListener('click',()=>{if(mode==='play')pause()});

/* ---------- ループ ---------- */
const fit=()=>{const k=Math.min(innerWidth/W,innerHeight/H);cv.style.width=W*k+'px';cv.style.height=H*k+'px';const dpr=Math.min(2,devicePixelRatio||1);cv.width=W*k*dpr;cv.height=H*k*dpr;c.setTransform(k*dpr,0,0,k*dpr,0,0);
 $('wrap').style.width=W*k+'px';$('wrap').style.height=H*k+'px'};
addEventListener('resize',fit);fit();
let acc=0;
const frame=now=>{requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;
 if(G&&mode==='play'){acc+=dt;while(acc>=1/60){update(1/60);acc-=1/60;if(mode!=='play')break}}
 const k=parseFloat(cv.style.width)/W;const dpr=Math.min(2,devicePixelRatio||1);c.setTransform(k*dpr,0,0,k*dpr,0,0);
 if(G)draw(now);else{drawBg();const t=now/1000;for(let i=0;i<5;i++){const a=t*.6+i*1.25;c.save();c.translate(W/2+Math.cos(a)*120,H/2+Math.sin(a)*170);c.scale(.5,.5);LOOK[['oni','kappa','wisp','itachi','ushioni'][i]](c,['#d9483a','#4fa36a','#58b8ff','#c9c2b0','#8a4a2a'][i],t+i);c.restore()}drawFoxAt(W/2,H/2,.9,t,1)}};
last=performance.now();requestAnimationFrame(frame);title();
