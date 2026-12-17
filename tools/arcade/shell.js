/* ===== 3つのゲームで共通の土台（画面・操作・音・世界ランキング） ===== */
const W=360,H=640;
const cv=document.getElementById('cv'),c=cv.getContext('2d');
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const KAN=['','一','二','三','四','五','六','七','八','九','十'];const kan=n=>n<=10?KAN[n]:String(n);
const fmt=n=>Math.floor(n).toLocaleString('ja-JP');
const rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot;
const DIFF=[{id:'nami',n:'並',mul:1},{id:'shura',n:'修羅',mul:2},{id:'mugen',n:'無間',mul:4}];
let GAME=null,mode='title',shake=0;
let save={best:{},stage:{},clear:{},mute:0,runs:0};
const SKEY=()=>'arcade-'+GAME.id+'-v1';
const store=()=>{try{localStorage.setItem(SKEY(),JSON.stringify(save))}catch(e){}};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}
/* 音 */
let AC=null;const au=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==='suspended')AC.resume()};
const snd=(f,d,type,v,f2)=>{if(save.mute||!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,AC.currentTime);if(f2)o.frequency.exponentialRampToValueAtTime(f2,AC.currentTime+d);g.gain.setValueAtTime(v||.04,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)};
/* 狐の絵 */
const drawFoxAt=(x,y,s,t,alpha,col)=>{c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=alpha==null?1:alpha;const b=Math.sin(t*6)*1.2;c.translate(0,b);const body=col||'#fff7ea',mark=col?'#120d14':'#e8402a';
 for(let i=0;i<3;i++){const a=-.6+i*.6+Math.sin(t*5+i)*.12;c.save();c.translate(0,14);c.rotate(a);c.fillStyle=col?col:'#f6ecd2';c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(-13,-26,0,-38);c.quadraticCurveTo(13,-26,6,0);c.fill();c.fillStyle=mark;c.beginPath();c.moveTo(-3,-29);c.quadraticCurveTo(0,-38,3,-29);c.fill();c.restore()}
 c.fillStyle=body;c.beginPath();c.ellipse(0,8,13,16,0,0,Math.PI*2);c.fill();c.beginPath();c.moveTo(-15,-8);c.lineTo(-12,-28);c.lineTo(-4,-15);c.lineTo(4,-15);c.lineTo(12,-28);c.lineTo(15,-8);c.quadraticCurveTo(0,10,-15,-8);c.fill();
 c.fillStyle=mark;c.fillRect(-9,-8,6,2.2);c.fillRect(3,-8,6,2.2);c.fillRect(-1.2,-14,2.4,5);c.restore()};
const drawYokai=(look,col,x,y,r,t,alpha)=>{c.save();c.translate(x,y);c.scale(r/34,r/34);if(alpha!=null)c.globalAlpha=alpha;(LOOK[look]||LOOK.oni)(c,col,t);c.restore()};
const parts=[];const puff=(x,y,col,n,sp)=>{for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=rand(30,sp||140);parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:rand(.3,.6),col,r:rand(1.5,3.5)})}};
const texts=[];const say=(x,y,t,col,big)=>texts.push({x,y,t,col:col||'#fff7ea',life:.9,big:!!big});
const stepFx=dt=>{for(const p of parts){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.92;p.vy*=.92}for(let i=parts.length-1;i>=0;i--)if(parts[i].t<=0)parts.splice(i,1);for(const t of texts){t.life-=dt;t.y-=22*dt}for(let i=texts.length-1;i>=0;i--)if(texts[i].life<=0)texts.splice(i,1);if(shake>0)shake=Math.max(0,shake-40*dt)};
const drawFx=()=>{for(const p of parts){c.globalAlpha=Math.min(1,p.t*3);c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,Math.PI*2);c.fill()}c.globalAlpha=1;
 for(const t of texts){c.globalAlpha=Math.min(1,t.life*2);c.fillStyle=t.col;c.font=(t.big?'16px "Dela Gothic One"':'700 12px "Zen Kaku Gothic New"')+',sans-serif';c.textAlign='center';c.strokeStyle='#120d14';c.lineWidth=3;c.strokeText(t.t,t.x,t.y);c.fillText(t.t,t.x,t.y)}c.globalAlpha=1};
let banner=null;const showBanner=(t,ms)=>{banner={t,until:performance.now()+(ms||1500)}};
const drawBanner=now=>{if(banner&&now<banner.until){c.globalAlpha=Math.min(1,(banner.until-now)/300);c.fillStyle='#f3e9d2';c.font='26px "Dela Gothic One",sans-serif';c.textAlign='center';c.strokeStyle='#120d14';c.lineWidth=6;c.strokeText(banner.t,W/2,H*.42);c.fillText(banner.t,W/2,H*.42);c.globalAlpha=1}};
/* ボタン（キャンバスの中） */
const drawBtn=(x,y,r,label,on,fill,ring)=>{c.save();c.translate(x,y);c.globalAlpha=.92;c.fillStyle=on?fill:'#2a2232';c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();if(ring!=null&&ring<1){c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.moveTo(0,0);c.arc(0,0,r,-Math.PI/2,-Math.PI/2+Math.PI*2*ring);c.fill()}c.strokeStyle=on?'#fff7ea':'#5a4a66';c.lineWidth=2;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke();c.globalAlpha=1;c.fillStyle='#fff';c.font='700 13px "Zen Kaku Gothic New",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(label,0,1);c.textBaseline='alphabetic';c.restore()};
/* 入力：なぞった分だけ動く */
let drag=null;const keys={};
const toLogic=(px,py)=>{const r=cv.getBoundingClientRect();return[(px-r.left)/r.width*W,(py-r.top)/r.height*H]};
cv.addEventListener('pointerdown',e=>{au();if(mode!=='play')return;const [x,y]=toLogic(e.clientX,e.clientY);if(y<44){pause();return}if(GAME.tapAt&&GAME.tapAt(x,y))return;
 if(drag&&drag.id!==e.pointerId){if(GAME.secondTap)GAME.secondTap();return}drag={id:e.pointerId,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id||mode!=='play')return;const r=cv.getBoundingClientRect(),k=W/r.width*1.3;GAME.move((e.clientX-drag.x)*k,(e.clientY-drag.y)*k);drag.x=e.clientX;drag.y=e.clientY});
const endDrag=e=>{if(drag&&e.pointerId===drag.id)drag=null};cv.addEventListener('pointerup',endDrag);cv.addEventListener('pointercancel',endDrag);
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1;if((e.key===' '||e.key.toLowerCase()==='x')&&mode==='play'){GAME.action&&GAME.action();e.preventDefault()}if(e.key==='p'||e.key==='Escape'){if(mode==='play')pause();else if(mode==='pause')resume()}});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});
const keyMove=dt=>{const kx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0),ky=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0);if(kx||ky){const s=(keys.shift?120:240)*dt/Math.hypot(kx,ky);GAME.move(kx*s,ky*s)}};
/* 世界ランキング */
const SB='https://izitjkpbmqvmcxpuetyp.supabase.co/rest/v1/rpc/',SK='sb_publishable_9vM0npdzhWsdng9epUaImg_HhWTOqBj';
const rpc=async(f,body)=>{const r=await fetch(SB+f,{method:'POST',headers:{apikey:SK,'Content-Type':'application/json'},body:JSON.stringify(body)});if(!r.ok){let m='';try{m=(await r.json()).message||''}catch(e){}throw new Error(m||('http '+r.status))}const t=await r.text();return t?JSON.parse(t):null};
const uuid=()=>{try{if(crypto.randomUUID)return crypto.randomUUID()}catch(e){}const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20)};
let RD=0,lastRes=null;
const showRank=async di=>{RD=di;const D=DIFF[di];showOv(`<div class="scr"><h2>世界ランキング</h2><div class="tabs">${DIFF.map((d,i)=>`<button data-rk="${i}" class="${i===di?'on':''}">${d.n}</button>`).join('')}</div><div class="rlist" id="rl"><p class="ctl">読みこみ中…</p></div><button class="btn g" data-title="1">もどる</button></div>`);
 try{const L=await rpc('arcade_top',{p_game:GAME.id,p_diff:D.id,p_player:save.pid})||[];if(RD!==di||!$('rl'))return;
  $('rl').innerHTML=L.length?L.map(r=>`<div class="rr${r.me?' me':''}"><span class="rn">${r.rank}</span><span class="nm">${esc(r.name)}${r.cleared?'<i>制覇</i>':''}</span><span class="sv">${fmt(r.score)}<small>${GAME.stageName(r.stage)}</small></span></div>`).join(''):'<p class="ctl">まだ記録がありません。一番乗りのチャンス！</p>';
  if(!L.some(r=>r.me)){const m=await rpc('arcade_myrank',{p_game:GAME.id,p_diff:D.id,p_player:save.pid});if(m&&m[0]&&$('rl'))$('rl').insertAdjacentHTML('beforeend',`<p class="ctl">あなたは ${m[0].rank}位 / ${m[0].total}人</p>`)}}
 catch(e){if($('rl'))$('rl').innerHTML='<p class="ctl">ランキングを読みこめませんでした。電波のよいところでもう一度。</p>'}};
const submitRank=async r=>{const el=$('rk');if(!el)return;if(!save.name){el.innerHTML=`<p class="ctl">名前を入れると世界ランキングに載ります</p><div class="nmrow"><input id="nmi" maxlength="10" placeholder="なまえ（10文字まで）"><button class="btn" data-nm="1">載せる</button></div>`;return}
 el.innerHTML='<p class="ctl">ランキングに送っています…</p>';
 try{await rpc('arcade_submit',{p_game:GAME.id,p_player:save.pid,p_diff:r.D.id,p_name:save.name,p_score:Math.floor(r.score),p_stage:r.stage,p_clear:!!r.cleared});const m=await rpc('arcade_myrank',{p_game:GAME.id,p_diff:r.D.id,p_player:save.pid});
  if($('rk'))$('rk').innerHTML=`<p class="ctl" style="color:#58e6c0;font-weight:700">世界ランキング ${m&&m[0]?m[0].rank+'位 / '+m[0].total+'人':'に記録しました'}</p><button class="lnk" data-rk="${r.di}">ランキングを見る</button>`}
 catch(e){const msg=String(e.message||'');if(msg.includes('bad_name')){save.name='';store();submitRank(r);setTimeout(()=>{if($('rk'))$('rk').insertAdjacentHTML('afterbegin','<p class="ctl" style="color:#ff8a6a">その名前は使えません。別の名前にしてください。</p>')},50)}
  else if($('rk'))$('rk').innerHTML='<p class="ctl">ランキングに記録できませんでした（電波が弱いか、記録がおかしいと判断されました）。</p>'}};
/* 画面 */
const ov=$('ov');const showOv=h=>{ov.innerHTML=h;ov.classList.add('on');ov.scrollTop=0};const hideOv=()=>ov.classList.remove('on');
const title=()=>{mode='title';GAME.reset&&GAME.reset();
 showOv(`<div class="scr"><div class="logo">${GAME.logo}</div><p class="sub">${GAME.sub}</p>
 <div class="dif">${DIFF.map((d,i)=>`<button data-d="${i}"><span class="n">${d.n}</span><span><small>${GAME.diffSub[i]}・点×${d.mul}</small></span><span class="b">${save.best[d.id]?'最高 '+fmt(save.best[d.id])+'<br>'+(save.clear[d.id]?'<i>制覇</i>':GAME.stageName(save.stage[d.id]||1)):'未挑戦'}</span></button>`).join('')}</div>
 <button class="btn g" data-rk="0" style="margin-top:12px">世界ランキング</button>
 <div class="row"><button class="btn g" data-how="1">遊び方</button><button class="btn g" data-mute="1">音 ${save.mute?'オフ':'オン'}</button></div>
 <p class="ctl">遊んだ回数 ${save.runs}</p></div>`)};
const how=()=>showOv(`<div class="scr page"><h2>遊び方</h2>${GAME.how.map(([k,t])=>`<div class="hw"><b>${k}</b><p>${t}</p></div>`).join('')}<p class="ctl">上の帯をタップで一時停止。PCは矢印キーで移動、スペースキーで${GAME.actionName||'技'}。</p><button class="btn" data-title="1">もどる</button></div>`);
let DI=0;
const start=di=>{au();DI=di;save.runs++;store();parts.length=0;texts.length=0;hideOv();mode='play';GAME.start(di,DIFF[di])};
const finish=r=>{if(mode==='end')return;mode='end';const D=DIFF[DI];r.D=D;r.di=DI;const nb=r.score>(save.best[D.id]||0);if(nb)save.best[D.id]=r.score;save.stage[D.id]=Math.max(save.stage[D.id]||0,r.stage);if(r.cleared)save.clear[D.id]=1;store();
 if(r.cleared){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,.3,'triangle',.05),i*130))}else snd(200,.8,'triangle',.06,60);lastRes=r;
 setTimeout(()=>{showOv(`<div class="scr"><h2 class="big" style="color:${r.cleared?'#58e6c0':'#e8402a'}">${r.title}</h2><p class="ctl">${r.msg}</p><div class="sc">${fmt(r.score)}</div>${nb?'<p class="ctl" style="color:#f2c14e;font-weight:700">自己最高！</p>':''}
  <div class="stats"><span>難易度<b>${D.n}</b></span>${(r.stats||[]).map(([k,v])=>`<span>${k}<b>${v}</b></span>`).join('')}</div><div id="rk" class="rk"></div>
  <div class="row"><button class="btn" data-d="${DI}">もう一度</button><button class="btn g" data-title="1">タイトル</button></div></div>`);submitRank(r)},r.cleared?700:900)};
const pause=()=>{if(mode!=='play')return;mode='pause';showOv(`<div class="scr"><h2>一時停止</h2><button class="btn" data-resume="1">つづける</button><button class="btn g" data-quit="1">やめてタイトルへ</button></div>`)};
const resume=()=>{hideOv();mode='play';last=performance.now()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pause()});
ov.addEventListener('click',e=>{au();const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.d!=null)start(+d.d);else if(d.title)title();else if(d.how)how();else if(d.mute){save.mute=save.mute?0:1;store();title()}
 else if(d.rk!=null)showRank(+d.rk);else if(d.nm){const v=($('nmi').value||'').trim().slice(0,10);if(!v)return;save.name=v;store();if(lastRes)submitRank(lastRes)}
 else if(d.resume)resume();else if(d.quit)title();else if(GAME.onButton)GAME.onButton(d)});
/* ループ */
const fit=()=>{const k=Math.min(innerWidth/W,innerHeight/H);cv.style.width=W*k+'px';cv.style.height=H*k+'px';const dpr=Math.min(2,devicePixelRatio||1);cv.width=W*k*dpr;cv.height=H*k*dpr;$('wrap').style.width=W*k+'px';$('wrap').style.height=H*k+'px'};
addEventListener('resize',fit);
let last=0,acc=0;
const frame=now=>{requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;
 if(mode==='play'){acc+=dt;while(acc>=1/60){keyMove(1/60);GAME.update(1/60);stepFx(1/60);acc-=1/60;if(mode!=='play')break}}else acc=0;
 const k=parseFloat(cv.style.width)/W,dpr=Math.min(2,devicePixelRatio||1);c.setTransform(k*dpr,0,0,k*dpr,0,0);
 c.save();if(shake>0&&mode==='play')c.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
 if(mode==='title'||!GAME.live())GAME.drawTitle(now);else{GAME.draw(now);drawFx()}c.restore();if(GAME.live()&&mode!=='title'){GAME.hud&&GAME.hud(now);drawBanner(now)}};
const boot=g=>{GAME=g;try{const o=JSON.parse(localStorage.getItem(SKEY()));if(o)save=Object.assign(save,o)}catch(e){}
 if(!save.pid){save.pid=uuid();store()}if(!save.name){try{const k=JSON.parse(localStorage.getItem('kitsunebi-yako-v1'));if(k&&k.name){save.name=k.name;store()}}catch(e){}}
 fit();last=performance.now();requestAnimationFrame(frame);title()};
