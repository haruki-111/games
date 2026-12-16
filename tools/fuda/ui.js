/* ===== 狐札 画面 ===== */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const RKEY='kitsunefuda-run-v1',MKEY='kitsunefuda-v1';
let S=null,M={runs:0,wins:0,asc:0,best:0,seen:{},tut:0,mute:0,bestFl:0};
try{const m=JSON.parse(localStorage.getItem(MKEY));if(m)M=Object.assign(M,m)}catch(e){}
const saveM=()=>{try{localStorage.setItem(MKEY,JSON.stringify(M))}catch(e){}};
const saveRun=()=>{try{if(S&&S.phase!=='win'&&S.phase!=='dead')localStorage.setItem(RKEY,JSON.stringify(S));else localStorage.removeItem(RKEY)}catch(e){}};
const loadRun=()=>{try{return JSON.parse(localStorage.getItem(RKEY))}catch(e){return null}};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}
const KANCH=['','一','二','三'],CHN=['','山の麓','霧の竹林','鬼ヶ城'];
const TYPN={atk:'攻',def:'守',skl:'術',pow:'祈',cur:'呪'};
const RARN={s:'',n:'並',r:'上',sr:'極',c:''};
const STK={str:['気','#e8402a'],dex:['守','#58b8ff'],weak:['萎','#b48cff'],vuln:['怯','#ff8a3d'],burn:['火','#ffb347'],thorn:['棘','#4fa36a'],frail:['脆','#b48cff']};

/* ---------- 音 ---------- */
let AC=null;const au=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==='suspended')AC.resume()};
const snd=(f,d,type,v,f2)=>{if(M.mute||!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,AC.currentTime);if(f2)o.frequency.exponentialRampToValueAtTime(f2,AC.currentTime+d);g.gain.setValueAtTime(v||.05,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)};
const SFX={card:()=>snd(520,.08,'triangle',.04,780),hit:()=>snd(160,.15,'square',.05,70),blk:()=>snd(300,.12,'sine',.05,500),ehit:()=>snd(110,.22,'sawtooth',.05,55),buff:()=>snd(440,.2,'triangle',.04,880),burn:()=>snd(240,.18,'sawtooth',.03,480),win:()=>{snd(523,.2,'triangle',.05);setTimeout(()=>snd(659,.2,'triangle',.05),120);setTimeout(()=>snd(784,.35,'triangle',.05),240)},die:()=>snd(200,.6,'triangle',.05,60),coin:()=>snd(1200,.12,'square',.03,1600)};

/* ---------- 共通部品 ---------- */
const cardHTML=(c,o={})=>{const d=CARDS[c.id],k=cardCost(c);const desc=esc(cardDesc(c)).replace(/\n/g,'<br>');
 return `<div class="card t-${d.t} r-${d.r}${c.u?' up':''}${o.cls?' '+o.cls:''}" ${o.attr||''}><div class="cc">${k==='X'?'X':k}</div><div class="cn">${esc(cardName(c))}</div><div class="ct">${TYPN[d.t]||''}${RARN[d.r]?'・'+RARN[d.r]:''}</div><div class="cd">${desc}</div></div>`};
const chips=st=>Object.entries(st||{}).filter(([k,v])=>v&&STK[k]).map(([k,v])=>`<span class="chip" style="--c:${STK[k][1]}" data-tip="${STN[k]}：${STD[k]}">${STK[k][0]}${v}</span>`).join('');
const relicHTML=id=>{const r=RELICS[id];return `<button class="relic r-${r.r}" data-tip="${esc(r.n)}：${esc(r.d.replace(/\n/g,'　'))}">${esc(r.n[0])}</button>`};
let tipT=0;const tip=(t)=>{const el=$('tip');el.textContent=t;el.classList.add('on');clearTimeout(tipT);tipT=setTimeout(()=>el.classList.remove('on'),2600)};
const topBar=()=>S?`<div class="top"><span class="hp">HP <b>${S.hp}</b>/${S.mhp}</span><span class="gold">小判 <b>${S.gold}</b></span><span class="fl">${KANCH[S.ch]}章 ${Math.min(S.fl,8)}/8</span><button class="mini" data-deck="1">札 ${S.deck.length}</button><button class="mini" data-menu="1">≡</button></div><div class="relics">${S.relics.map(relicHTML).join('')}</div>`:'';
const view=html=>{$('app').innerHTML=html};

/* ---------- タイトル ---------- */
const title=()=>{S=null;const r=loadRun();
 view(`<div class="title"><div class="logo">狐<b>札</b></div><p class="sub">きつねふだ ── 札で百鬼を祓う旅</p>
 <canvas id="tfox" width="160" height="160"></canvas>
 ${r?`<button class="btn" data-cont="1">つづきから<small>${KANCH[r.ch]}章 ${r.fl}/8・HP ${r.hp}/${r.mhp}${r.asc?'・段位'+r.asc:''}</small></button>`:''}
 <button class="btn ${r?'g':''}" data-new="1">はじめから</button>
 ${M.asc>0?`<div class="asc"><span>段位</span>${Array.from({length:M.asc+1},(_,i)=>`<button class="ab${i===(M.selAsc||0)?' on':''}" data-asc="${i}">${i}</button>`).join('')}</div><p class="ctl">${(M.selAsc||0)?'段位'+(M.selAsc)+'：'+ASC.slice(1,(M.selAsc||0)+1).join('・'):'段位0：ふつうの難しさ'}</p>`:''}
 <div class="row"><button class="btn g" data-how="1">遊び方</button><button class="btn g" data-book="1">札帳</button><button class="btn g" data-rec="1">記録</button></div>
 <p class="ctl"><button class="lnk" data-mute="1">音 ${M.mute?'オフ':'オン'}</button></p></div>`);
 animFox('tfox')};
let animId=0;const animFox=id=>{const n=++animId;const f=()=>{const cv=$(id);if(!cv||n!==animId)return;paintFox(cv,performance.now()/1000);requestAnimationFrame(f)};f()};
const showHow=()=>view(`<div class="page"><h2>遊び方</h2>
 <p>山を越え、竹林を抜け、鬼ヶ城の酒呑童子を祓う旅です。全3章、各章8つの場所を進み、最後に「主」と戦います。</p>
 <h3>戦い</h3><p>毎ターン札を5枚引き、<b>霊力</b>（左下の数字）を使って札を出します。札の左上の数字が必要な霊力です。</p>
 <p>札を<b>タップで選び、もう一度タップ</b>で使います。敵をねらう札は、選んでから<b>敵をタップ</b>します。</p>
 <p>敵の頭の上の印は、<b>次にしてくること</b>です。<span class="ib a">攻</span>は攻撃（数字がダメージ）、<span class="ib d">守</span>は結界をはる、<span class="ib b">強</span>は自分を強くする、<span class="ib x">呪</span>はこちらを弱らせる。</p>
 <p><b>結界</b>はダメージを防ぎます。次の自分のターンで消えます。</p>
 <h3>札の種類</h3><p><b>攻</b>：攻撃　<b>守</b>：結界　<b>術</b>：いろいろな術　<b>祈</b>：使うと戦いの間ずっと効く</p><p>「燃え尽きる」札は、その戦いではもう使えません。</p>
 <h3>状態</h3><p>${Object.keys(STN).filter(k=>k!=='thorn').map(k=>`<span class="chip" style="--c:${STK[k][1]}">${STK[k][0]}</span> ${STN[k]}：${STD[k]}`).join('<br>')}</p>
 <h3>道の選び方</h3><p><b>妖怪</b>：ふつうの戦い　<b>強敵</b>：強いが御守がもらえる　<b>祠</b>：休むか札を強化　<b>よろず屋</b>：札や御守を買う・札を捨てる　<b>？</b>：何かが起きる</p>
 <p>札を増やしすぎると、強い札を引きにくくなります。いらない札はとらない勇気も大事です。</p>
 <button class="btn" data-title="1">もどる</button></div>`);
const showBook=()=>{const all=Object.values(CARDS).filter(c=>c.r!=='c');const seen=all.filter(c=>M.seen[c.id]).length;
 view(`<div class="page"><h2>札帳 ${seen}/${all.length}</h2><p class="ctl">旅で見かけた札が載ります。</p><div class="grid">${all.map(c=>M.seen[c.id]?cardHTML({id:c.id,u:0}):`<div class="card unk"><div class="cn">？？？</div><div class="ct">${RARN[c.r]||'初'}</div></div>`).join('')}</div><button class="btn" data-title="1">もどる</button></div>`)};
const showRec=()=>view(`<div class="page"><h2>記録</h2><div class="stats"><span>旅<b>${M.runs}回</b></span><span>祓い終えた<b>${M.wins}回</b></span><span>最高到達<b>${M.bestFl?KANCH[Math.ceil(M.bestFl/8)]+'章'+((M.bestFl-1)%8+1)+'/8':'-'}</b></span><span>開いた段位<b>${M.asc}</b></span></div>
 <p class="ctl">酒呑童子を祓うと、次の段位が開きます（最大${ASC.length-1}）。</p><button class="btn" data-title="1">もどる</button></div>`);

/* ---------- 旅の開始・各画面 ---------- */
const markSeen=cs=>{let ch=false;cs.forEach(c=>{if(!M.seen[c.id]){M.seen[c.id]=1;ch=true}});if(ch)saveM()};
const startNew=()=>{const asc=Math.min(M.selAsc||0,M.asc);S=newRun((Date.now()^Math.floor(Math.random()*1e9))>>>0,asc);M.runs++;saveM();markSeen(S.deck);saveRun();render()};
const render=()=>{if(!S){title();return}const p=S.phase;
 if(p==='map')showMap();else if(p==='fight')showFight();else if(p==='reward')showReward();else if(p==='rest')showRest();else if(p==='shop')showShop();else if(p==='event')showEvent();else if(p==='bossrelic')showBossRelic();else if(p==='win'||p==='dead')showEnd()};
const NODEI={fight:['妖','#e8402a','妖怪と戦う'],elite:['強','#c58bff','強敵。勝てば御守'],rest:['祠','#58e6c0','休む・札の強化'],shop:['店','#f2c14e','札や御守を買う'],event:['？','#58b8ff','何かが起きる'],boss:['主','#ff5a7a','この章の主']};
const showMap=()=>{const dots=Array.from({length:8},(_,i)=>`<span class="dot${i+1<S.fl?' done':i+1===S.fl?' now':''}">${i===7?'主':i+1}</span>`).join('');
 view(`${topBar()}<div class="page"><h2>${KANCH[S.ch]}章　${CHN[S.ch]}</h2><div class="path">${dots}</div>${S.chHeal?`<p class="ctl" style="color:#58e6c0">章のはじめにHPが${S.chHeal}回復した</p>`:''}
 <p class="ctl">次に進む場所を選ぶ</p><div class="nodes">${S.choices.map((t,i)=>`<button class="node" data-node="${i}" style="--c:${NODEI[t][1]}"><span class="ni">${NODEI[t][0]}</span><span><b>${NODE[t]}</b><small>${NODEI[t][2]}</small></span></button>`).join('')}</div></div>`);S.chHeal=0};
/* 戦い */
let sel=-1,busy=false,eAnim=0;
const enemyHTML=(F,i)=>{const e=F.en[i],d=EN[e.id];if(e.hp<=0)return `<div class="en dead" data-ei="${i}"><canvas width="220" height="220" data-ec="${i}"></canvas></div>`;const it=intentOf(S,F,i);
 const ib=it?[it.atk?`<span class="ib a">攻${it.a}${it.h>1?'×'+it.h:''}</span>`:'',it.def?'<span class="ib d">守</span>':'',it.buf?'<span class="ib b">強</span>':'',it.deb?'<span class="ib x">呪</span>':''].join(''):'';
 return `<div class="en${d.boss?' boss':d.elite?' elite':''}" data-ei="${i}"><div class="intent" data-tip="次の行動：${esc(it?it.n:'')}">${ib}</div><canvas width="220" height="220" data-ec="${i}"></canvas><div class="enm">${esc(e.n)}</div>
 <div class="bar"><i style="width:${e.hp/e.mhp*100}%"></i><span>${e.hp}/${e.mhp}</span>${e.blk?`<em>${e.blk}</em>`:''}</div><div class="chips">${chips(e.st)}</div></div>`};
const showFight=(fxList)=>{const F=S.F;const n=F.en.length;
 view(`${topBar()}<div class="fight"><div class="ens n${n}">${F.en.map((e,i)=>enemyHTML(F,i)).join('')}</div>
 <div class="me"><canvas id="fox" width="140" height="140"></canvas><div class="mebox"><div class="bar me"><i style="width:${S.hp/S.mhp*100}%"></i><span>${S.hp}/${S.mhp}</span>${F.p.blk?`<em>${F.p.blk}</em>`:''}</div><div class="chips">${chips(F.p.st)}</div></div></div>
 <div class="hint" id="hint">${sel>=0?hintText():(F.turn===1&&!M.tut?'札をタップして選ぶ':'')}</div>
 <div class="hand" id="hand">${F.hand.map((c,i)=>cardHTML(c,{cls:(canPlay(S,i)?'':'no')+(i===sel?' sel':''),attr:`data-ci="${i}"`})).join('')}</div>
 <div class="ctrl"><div class="orb"><b>${F.p.en}</b><small>霊力</small></div><button class="mini" data-pile="draw">山 ${F.draw.length}</button><button class="mini" data-pile="disc">捨 ${F.disc.length}</button>${F.exh.length?`<button class="mini" data-pile="exh">燃 ${F.exh.length}</button>`:''}<button class="btn end" data-end="1" ${busy?'disabled':''}>ターン終了</button></div></div>`);
 layoutHand();startEAnim();if(fxList)playFx(fxList)};
const hintText=()=>{const c=S.F.hand[sel];if(!c)return '';return needsTarget(c)&&alive(S.F).length>1?'ねらう敵をタップ':'もう一度タップで使う'};
const layoutHand=()=>{const h=$('hand');if(!h)return;const cs=h.children,n=cs.length,W=h.clientWidth,cw=82;const ov=n>1?Math.min(cw+4,(W-cw)/(n-1)):0;
 for(let i=0;i<n;i++){cs[i].style.left=(n>1?(W-(cw+(n-1)*ov))/2+i*ov:(W-cw)/2)+'px';cs[i].style.zIndex=i===sel?50:i}};
const startEAnim=()=>{const id=++eAnim;const f=()=>{if(id!==eAnim||!S||S.phase!=='fight'||!S.F)return;const t=performance.now()/1000;
 document.querySelectorAll('canvas[data-ec]').forEach(cv=>{const e=S.F.en[+cv.dataset.ec];if(!e)return;const d=EN[e.id];if(e.hp<=0){cv.getContext('2d').clearRect(0,0,cv.width,cv.height);return}paintEnemy(cv,d.look,d.col,t+(+cv.dataset.ec)*1.3)});
 const fc=$('fox');if(fc)paintFox(fc,t,hurtT>performance.now());requestAnimationFrame(f)};f()};
let hurtT=0;
const posOf=t=>{const el=t==='p'?document.querySelector('.me canvas'):document.querySelector(`.en[data-ei="${t}"] canvas`);if(!el)return null;const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.4}};
const floatTxt=(t,txt,col)=>{const p=posOf(t);if(!p)return;const d=document.createElement('div');d.className='flt';d.textContent=txt;d.style.color=col;d.style.left=Math.max(70,Math.min(innerWidth-70,p.x))+'px';d.style.top=p.y+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),900)};
const shake=t=>{const el=t==='p'?document.querySelector('.me'):document.querySelector(`.en[data-ei="${t}"]`);if(!el)return;el.classList.remove('shk');void el.offsetWidth;el.classList.add('shk')};
const playFx=list=>{let dl=0;list.forEach(f=>{setTimeout(()=>{
  if(f.k==='hit'){if(f.n>0){floatTxt(f.t,'-'+f.n,f.t==='p'?'#ff5a5a':'#fff7ea');shake(f.t);if(f.t==='p'){hurtT=performance.now()+250;SFX.ehit()}else SFX.hit()}else if(f.b){floatTxt(f.t,'防いだ','#58b8ff');SFX.blk()}}
  else if(f.k==='blk'){floatTxt(f.t,'結界+'+f.n,'#58b8ff');SFX.blk()}
  else if(f.k==='st'){const s=STK[f.s];floatTxt(f.t,(s?STN[f.s]:'')+(f.n>0?'+':'')+f.n,s?s[1]:'#fff');f.s==='burn'?SFX.burn():SFX.buff()}
  else if(f.k==='heal'){floatTxt(f.t,(f.m||'回復')+'+'+f.n,'#58e6c0')}
  else if(f.k==='die'){SFX.die()}
  else if(f.k==='act'){const el=document.querySelector(`.en[data-ei="${f.t}"]`);if(el){const b=document.createElement('div');b.className='say';b.textContent=f.n;el.appendChild(b);setTimeout(()=>b.remove(),900)}}
 },dl);dl+=f.k==='act'?60:110})};
const afterAction=async(fxl)=>{markSeen(S.F?S.F.hand:[]);saveRun();
 if(S.phase==='fight'){showFight(fxl);if(!M.tut&&S.F.turn===1&&S.F.cardsTurn>=1){M.tut=1;saveM()}}
 else{if(S.F)showFight(fxl);busy=true;await sleep(700);busy=false;onLeaveFight()}};
const onLeaveFight=()=>{if(S.phase==='dead'){endRun(false);return}if(S.phase==='reward'){SFX.win()}render()};
const tapCard=ci=>{if(busy)return;const F=S.F,c=F.hand[ci];if(!c)return;
 if(sel!==ci){sel=ci;SFX.card();showFight();if(!canPlay(S,ci)){$('hint').textContent=CARDS[c.id].t==='cur'?'この札は使えない':'霊力が足りない'}return}
 if(!canPlay(S,ci))return;if(needsTarget(c)&&alive(F).length>1){$('hint').textContent='ねらう敵をタップ';return}
 doPlay(ci,needsTarget(c)?F.en.findIndex(e=>e.hp>0):null)};
const doPlay=(ci,ti)=>{sel=-1;if(playCard(S,ci,ti)){SFX.card();afterAction(S.F?S.F.fx.slice():[])}else showFight()};
const tapEnemy=ei=>{if(busy||sel<0)return;const c=S.F.hand[sel];if(!c||!canPlay(S,sel))return;if(S.F.en[ei].hp<=0)return;doPlay(sel,needsTarget(c)?ei:null)};
const doEndTurn=async()=>{if(busy||!S.F||S.F.over)return;busy=true;sel=-1;
 const steps=[];const ok=endTurnA(S);steps.push({s:JSON.stringify(S),fx:S.F.fx.slice()});
 if(ok){for(let i=0;i<S.F.en.length;i++){if(S.F.en[i].hp<=0)continue;enemyAct(S,i);steps.push({s:JSON.stringify(S),fx:S.F.fx.slice()});if(S.F.over)break}
  if(!S.F.over){endTurnB(S);steps.push({s:JSON.stringify(S),fx:[],last:1})}}
 const fin=S;saveRun();
 for(const st of steps){S=JSON.parse(st.s);if(st.last)busy=false;if(S.phase==='fight'||S.F)showFight(st.fx);if(!st.last)await sleep(st.fx.length?560:120)}
 S=fin;busy=false;if(S.phase==='fight'){markSeen(S.F.hand);showFight()}else{await sleep(400);onLeaveFight()}};
/* 報酬 */
const showReward=()=>{const R=S.R;markSeen(R.cards);
 view(`${topBar()}<div class="page"><h2 style="color:#58e6c0">祓った！</h2><p class="ctl" style="color:#f2c14e">小判 +${R.gold}${R.heal?`　HP +${R.heal}`:''}</p>${R.relic?`<p class="ctl">御守「<b style="color:#f2c14e">${esc(RELICS[R.relic].n)}</b>」を手に入れた<br><small>${esc(RELICS[R.relic].d)}</small></p>`:''}
 <h3>札を1枚もらう</h3><div class="grid big">${R.cards.map((c,i)=>cardHTML(c,{attr:`data-rw="${i}"`})).join('')}</div>
 <button class="btn g" data-rw="-1">札をとらない</button></div>`)};
/* 祠 */
const showRest=()=>{const no=has(S,'sakazuki');view(`${topBar()}<div class="page"><h2>祠</h2><p class="ctl">静かな祠で、ひと息つける。</p>
 <div class="nodes"><button class="node" data-rest="heal" ${no||S.hp>=S.mhp?'disabled':''} style="--c:#58e6c0"><span class="ni">休</span><span><b>休む</b><small>${no?'酒呑の盃のせいで休めない':'HPを'+restHeal(S)+'回復'}</small></span></button>
 <button class="node" data-rest="up" style="--c:#f2c14e"><span class="ni">鍛</span><span><b>札を強化</b><small>札を1枚選んで強くする</small></span></button></div></div>`)};
let pickMode=null;
const showPicker=(mode,titleTxt,filter)=>{pickMode=mode;const list=S.deck.map((c,i)=>({c,i})).filter(o=>!filter||filter(o.c));
 view(`${topBar()}<div class="page"><h2>${titleTxt}</h2>${mode==='up'?'<p class="ctl">タップすると強化後の札を確認できる</p>':''}<div class="grid">${list.map(o=>cardHTML(o.c,{attr:`data-pk="${o.i}"`})).join('')}</div><button class="btn g" data-pkback="1">もどる</button></div>`)};
const confirmUp=i=>{const c=S.deck[i];view(`${topBar()}<div class="page"><h2>強化しますか？</h2><div class="cmp">${cardHTML(c)}<span>→</span>${cardHTML({id:c.id,u:1})}</div><div class="row"><button class="btn" data-upok="${i}">強化する</button><button class="btn g" data-upng="1">選び直す</button></div></div>`)};
/* よろず屋 */
const showShop=(msg)=>{const sh=S.shop;markSeen(sh.cards.map(x=>x.c));
 view(`${topBar()}<div class="page"><h2>よろず屋</h2><p class="ctl">「いらっしゃい。小判があれば何でも売るよ」</p>
 <div class="grid">${sh.cards.map((it,i)=>`<div class="shopit${it.sold?' sold':''}">${cardHTML(it.c,{attr:it.sold?'':`data-buy="${i}"`})}<span class="pr${S.gold<it.p?' ng':''}">${it.sold?'売り切れ':it.p+'枚'}</span></div>`).join('')}</div>
 <div class="srel">${sh.rel.map((it,i)=>`<button class="node${it.sold?' sold':''}" data-buyr="${i}" ${it.sold||S.gold<it.p?'disabled':''} style="--c:#f2c14e"><span class="ni">${esc(RELICS[it.id].n[0])}</span><span><b>${esc(RELICS[it.id].n)}　${it.sold?'売り切れ':it.p+'枚'}</b><small>${esc(RELICS[it.id].d)}</small></span></button>`).join('')}
 <button class="node" data-rm="1" ${sh.removed||S.gold<S.removeCost?'disabled':''} style="--c:#e8402a"><span class="ni">捨</span><span><b>札を1枚捨てる　${sh.removed?'済み':S.removeCost+'枚'}</b><small>山札から札を取り除く</small></span></button></div>
 <p class="ctl" style="color:#f2c14e">${msg||''}</p><button class="btn" data-leave="1">店を出る</button></div>`)};
/* 出来事 */
const showEvent=()=>{const E=EVENTS[S.ev.k];
 view(`${topBar()}<div class="page"><h2>${esc(E.t)}</h2><p class="evt">${esc(E.d)}</p>${S.ev.res?`<p class="evt res">${esc(S.ev.res)}</p><button class="btn" data-evnext="1">先へ進む</button>`:
 `<div class="nodes">${E.o.map((o,i)=>`<button class="node" data-ev="${i}" ${o.ok&&!o.ok(S)?'disabled':''} style="--c:#58b8ff"><span><b>${esc(o.l)}</b></span></button>`).join('')}</div>`}</div>`)};
/* 主の御守 */
const showBossRelic=()=>view(`${topBar()}<div class="page"><h2 style="color:#ff5a7a">主を祓った</h2><p class="ctl">主の御守を1つ選ぶ。次の章へ進むと、HPが少し回復する。</p><div class="nodes">${S.bossRelics.map((id,i)=>`<button class="node" data-br="${i}" style="--c:#ff5a7a"><span class="ni">${esc(RELICS[id].n[0])}</span><span><b>${esc(RELICS[id].n)}</b><small>${esc(RELICS[id].d).replace(/\n/g,'<br>')}</small></span></button>`).join('')}</div></div>`);
/* 終わり */
const endRun=win=>{const fl=(S.ch-1)*8+S.fl;M.bestFl=Math.max(M.bestFl||0,fl);let unlock=false;if(win){M.wins++;if(S.asc>=M.asc&&M.asc<ASC.length-1){M.asc=S.asc+1;unlock=true}}saveM();S._unlock=unlock;S.phase=win?'win':'dead';saveRun();showEnd()};
const showEnd=()=>{const win=S.phase==='win';const st=S.stats;
 view(`<div class="page end"><h2 class="big" style="color:${win?'#58e6c0':'#e8402a'}">${win?'百鬼を祓い終えた':'旅はここで終わった'}</h2>
 <p class="ctl">${win?'酒呑童子は消え、山に朝が来た。':`${KANCH[S.ch]}章 ${S.fl}/8 で倒れた`}${S.asc?'（段位'+S.asc+'）':''}</p>${S._unlock?`<p class="ctl" style="color:#f2c14e;font-weight:700">段位${M.asc}が開いた！</p>`:''}
 <div class="stats"><span>倒した妖怪<b>${st.kills}</b></span><span>強敵<b>${st.elites}</b></span><span>使った札<b>${st.cards}</b></span><span>与えたダメージ<b>${st.dmg}</b></span><span>札の枚数<b>${S.deck.length}</b></span><span>御守<b>${S.relics.length}</b></span></div>
 <div class="grid">${S.deck.map(c=>cardHTML(c)).join('')}</div><button class="btn" data-title="1">タイトルへ</button></div>`);
 try{localStorage.removeItem(RKEY)}catch(e){}};
/* 札を見る */
const showPile=(k)=>{const F=S.F;let list,ttl;if(k==='deck'){list=S.deck;ttl='持っている札'}else if(k==='draw'){list=F.draw.slice().sort((a,b)=>a.id<b.id?-1:1);ttl='山札（順番は秘密）'}else if(k==='disc'){list=F.disc;ttl='捨て札'}else{list=F.exh;ttl='燃え尽きた札'}
 const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="mbox"><h2>${ttl} ${list.length}</h2><div class="grid">${list.map(c=>cardHTML(c)).join('')||'<p class="ctl">なし</p>'}</div><button class="btn g" data-mclose="1">とじる</button></div>`;document.body.appendChild(m)};
const showMenu=()=>{const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="mbox"><h2>メニュー</h2><button class="btn g" data-mhow="1">遊び方</button><button class="btn g" data-mmute="1">音 ${M.mute?'オフ':'オン'}</button><button class="btn g" data-mquit="1">タイトルへ（旅は保存されます）</button><button class="btn g" data-giveup="1" style="color:#ff8a6a">この旅をあきらめる</button><button class="btn" data-mclose="1">とじる</button></div>`;document.body.appendChild(m)};

/* ---------- タップ ---------- */
document.addEventListener('click',e=>{au();const t=e.target;const tp=t.closest('[data-tip]');
 const b=t.closest('button,[data-ci],[data-ei],[data-rw],[data-pk],[data-buy]');
 if(tp&&!(b&&(b.dataset.ci!=null||b.dataset.rw!=null||b.dataset.pk!=null||b.dataset.buy!=null||b.dataset.ei!=null&&sel>=0))){tip(tp.dataset.tip);return}
 if(!b){if(sel>=0&&S&&S.phase==='fight'&&!t.closest('.hand')){sel=-1;showFight()}return}
 const d=b.dataset;
 if(d.mclose!=null){b.closest('.modal').remove();return}
 if(d.mhow){b.closest('.modal').remove();showHow();const back=document.querySelector('[data-title]');if(back){back.removeAttribute('data-title');back.dataset.back='1'}return}
 if(d.back){render();return}
 if(d.mmute){M.mute=M.mute?0:1;saveM();b.textContent='音 '+(M.mute?'オフ':'オン');return}
 if(d.mquit){b.closest('.modal').remove();saveRun();title();return}
 if(d.giveup){if(b.dataset.sure){b.closest('.modal').remove();endRun(false);return}b.dataset.sure=1;b.textContent='本当にあきらめる？（もう一度タップ）';return}
 if(d.title){title();return}
 if(d.new){startNew();return}
 if(d.cont){S=loadRun();if(!S){title();return}if(S.phase==='win'||S.phase==='dead'){title();return}render();return}
 if(d.asc!=null){M.selAsc=+d.asc;saveM();title();return}
 if(d.how){showHow();return}if(d.book){showBook();return}if(d.rec){showRec();return}
 if(d.mute){M.mute=M.mute?0:1;saveM();title();return}
 if(d.deck){showPile('deck');return}if(d.menu){showMenu();return}
 if(!S)return;
 if(d.node!=null){chooseNode(S,+d.node);sel=-1;saveRun();if(S.phase==='fight'){markSeen(S.F.hand);SFX.buff()}render();return}
 if(d.ci!=null){tapCard(+d.ci);return}
 if(d.ei!=null){tapEnemy(+d.ei);return}
 if(d.end){doEndTurn();return}
 if(d.pile){showPile(d.pile);return}
 if(d.rw!=null){takeReward(S,+d.rw<0?null:+d.rw);if(S.phase==='win'){SFX.win();endRun(true);return}saveRun();render();return}
 if(d.rest==='heal'){doRest(S,'heal');saveRun();render();return}
 if(d.rest==='up'){showPicker('up','強化する札を選ぶ',c=>!c.u&&CARDS[c.id].t!=='cur');return}
 if(d.pk!=null){const i=+d.pk;if(pickMode==='up')confirmUp(i);else if(pickMode==='rm'){removeCard(S,i);SFX.coin();saveRun();showShop('札を捨てた')}else if(pickMode&&pickMode.ev!=null){doEvent(S,pickMode.ev,i);saveRun();showEvent()}return}
 if(d.upok!=null){doRest(S,'up',+d.upok);SFX.buff();saveRun();render();return}
 if(d.upng){showPicker('up','強化する札を選ぶ',c=>!c.u&&CARDS[c.id].t!=='cur');return}
 if(d.pkback){render();return}
 if(d.buy!=null){if(buyCard(S,+d.buy)){SFX.coin();saveRun();showShop('毎度あり')}else showShop('小判が足りない');return}
 if(d.buyr!=null){if(buyRelic(S,+d.buyr)){SFX.coin();saveRun();showShop('毎度あり')}return}
 if(d.rm){showPicker('rm','捨てる札を選ぶ');return}
 if(d.leave){leaveShop(S);saveRun();render();return}
 if(d.ev!=null){const o=EVENTS[S.ev.k].o[+d.ev];if(o.pickCard){showPicker({ev:+d.ev},'札を選ぶ',c=>CARDS[c.id].t!=='cur'||true);return}doEvent(S,+d.ev);saveRun();showEvent();return}
 if(d.evnext){leaveEvent(S);saveRun();render();return}
 if(d.br!=null){takeBossRelic(S,+d.br);saveRun();render();return}
});
addEventListener('resize',()=>{if(S&&S.phase==='fight')layoutHand()});
title();
