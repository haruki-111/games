import os,re
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kitsune')
import re
src=os.path.join(K,'index.html')
dst=os.path.join(K,'versus.html')
s=open(src).read()
def R(a,b,c=1):
    global s
    n=s.count(a)
    assert n==c,(n,a[:80])
    s=s.replace(a,b)

# ---------- page ----------
R('<title>狐火夜行（きつねびやこう）｜和風弾幕シューティング</title>','<title>狐火夜行 対戦｜和風弾幕シューティング</title>')
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
R('<link rel="manifest" href="manifest.json">\n','')
R('<p>百鬼の夜を、15夜くぐり抜けろ</p>','<p>ふたりで、おじゃま弾を送り合う</p>')
a=s.index('<main>');b=s.index('</main>')+len('</main>')
s=s[:a]+'''<main>
  <h2>送り合い対戦</h2>
  <ul class="how">
    <li><span>作</span><div><b>ひとりが部屋を作り、もうひとりが合言葉で入る</b><p>部屋を作った人が幕と難易度を選ぶと、ふたり同時に始まります。出てくる敵の並びは、ふたりとも同じです。</p></div></li>
    <li><span>送</span><div><b>おじゃま弾を送る</b><p>敵を倒す（ボスは大量）、連鎖25ごと、かすり25回ごと、結界を使うと、相手の画面に紫の「おじゃま弾」が降ります。</p></div></li>
    <li><span>殺</span><div><b>相殺できる</b><p>相手から届いたおじゃまは、画面の上に紫の点でたまり、少したってから降ってきます。その前に自分が送ると、打ち消し合います。</p></div></li>
    <li><span>勝</span><div><b>先に命が尽きたほうの負け</b><p>相手より先に第十五夜を越えても勝ちです。加護はそれぞれ自分で選び、選んでいる間も相手のゲームは進みます。</p></div></li>
  </ul>
  <p class="tips" style="margin-top:16px;padding:0">右上の一時停止ボタンで、ふたり同時に止まります。<br><a href="./" style="color:var(--jade)">ひとりで遊ぶ</a>　<a href="coop.html" style="color:var(--jade)">ふたりで協力</a></p>
  <div id="zk" hidden></div>
</main>'''+s[b:]
R('#pz2{position:absolute;','.f2{display:flex;gap:6px}.f2 input{flex:1;min-height:48px;border-radius:12px;border:1px solid var(--line);background:#120d14;color:var(--ink);font:inherit;font-size:22px;letter-spacing:.3em;text-align:center}\n.code{font-family:"Dela Gothic One",sans-serif;font-size:56px;letter-spacing:.12em;color:var(--jade);margin:6px 0}\n#pz2{position:absolute;')
R('<script>\n{\nconst W=360','<script src="supabase.js"></script>\n<script>\n{\nconst W=360')

# ---------- core hooks ----------
R("const COL={","const COL={v:['#b48cff','#f3ecff'],")
R("let G=null,mode='title',bgT=0,stars=[];","let G=null,mode='title',bgT=0,stars=[];let NET=null,SBC=null;const VS={out:0,in:0,inT:0,dropT:0,seed:0,op:null,tick:0,st:0};")
R("const saveRun=()=>{","const saveRun=()=>{return;")
R("const buildWave=n=>{const q=[];let t=1.4;","const buildWave=n=>{const R=NET&&VS.seed?rnd32(VS.seed*97+n+(G&&G.st===2?5000:0)):Math.random;const q=[];let t=1.4;")
R("G.score+=s;G.chain++;","G.score+=s;G.chain++;if(NET){VS.out+=e.boss?14:(e.k==='lantern'||e.k==='kurage'||e.k==='kasa'||e.k==='funa')?2:1;if(G.chain%25===0)VS.out+=3}")
R("if(!b.g&&d<b.r+gr){b.g=1;G.grz=(G.grz||0)+1;","if(!b.g&&d<b.r+gr){b.g=1;G.grz=(G.grz||0)+1;if(NET&&G.grz%25===0)VS.out++;")
R("G.meter=0;G.bombs=(G.bombs||0)+1;","G.meter=0;G.bombs=(G.bombs||0)+1;if(NET){VS.out+=4;VS.in=Math.max(0,VS.in-4)}")
R("const end=win=>{if(G&&G.prac)return pracEnd(win);clearRun();G.win=!!win;","const end=win=>{if(NET){vsEnd(win,win?'相手より先に十五夜を越えた！':'命が尽きた…',true);return}clearRun();G.win=!!win;")
R("const pause=re=>{","const pause=re=>{if(NET){vsPause(true,true);return}")
R("else if(mode==='pause'){mode='play';hideOv()}","else if(mode==='pause'){if(NET)vsPause(false,true);else{mode='play';hideOv()}}",3)
R(" else if(b.dataset.resume){mode='play';hideOv()}"," else if(b.dataset.resume){if(NET)vsPause(false,true);else{mode='play';hideOv()}}")
R(" if(b.dataset.d)newGame(+b.dataset.d,TS);"," if(b.dataset.d)vsStart(+b.dataset.d);\n else if(b.dataset.vst){TS=+b.dataset.vst;chooseDiff()}\n else if(b.dataset.host){if(needName())netJoin(String(1000+Math.floor(Math.random()*9000)),'host')}\n else if(b.dataset.join){if(!needName())return;const c=($('code').value||'').replace(/\\D/g,'');if(c.length!==4){$('code').focus();return}netJoin(c,'guest')}\n else if(b.dataset.leave)title();\n else if(b.dataset.cdsel)chooseDiff();")
R(" else if(b.dataset.again)newGame(+b.dataset.again,G?G.st:TS);"," else if(b.dataset.again)vsStart(+b.dataset.again);")
# step: drop ojama
R("const step=dt=>{if(G.st>=3)dt=act3Pre(dt);G.t+=dt;","const step=dt=>{if(G.st>=3)dt=act3Pre(dt);G.t+=dt;if(NET&&!G.over)vsStep(dt);")
# HUD
R("txt((G.st===5?'肆・':G.st===4?'参・':G.st===3?'特1・':G.st===2?'弐・':'')+'第'+KAN[G.wave]+'夜',W-10,22,15,'#f3e9d2','right');if(G.st>=3)act3Hud();","""txt((G.st===2?'弐・':'')+'第'+KAN[G.wave]+'夜',W-10,22,15,'#f3e9d2','right');
 if(NET&&VS.op){const o=VS.op;txt('相手 '+(NET.pname||''),W-54,40,11,'#b5a690','right');txt('命'+o.l+'・'+fmt(o.s)+'・第'+KAN[cl(o.w||1,1,15)]+'夜',W-54,54,11,o.l<=1?'#ff8a70':'#f3e9d2','right')}
 if(NET&&VS.in>0){const n=Math.min(30,Math.ceil(VS.in));cx.fillStyle='rgba(180,140,255,.18)';cx.fillRect(8,58,n*9+8,12);cx.fillStyle='#b48cff';for(let i=0;i<n;i++){cx.beginPath();cx.arc(16+i*9,64,3.4,0,TAU);cx.fill()}txt('おじゃま '+Math.ceil(VS.in)+(VS.inT>0?'（あと'+VS.inT.toFixed(1)+'秒）':''),12,84,11,'#b48cff')}""")

# ---------- title ----------
a=s.index("const title=()=>{");b=s.index("const openUp=",a)
s=s[:a]+r'''const title=()=>{document.body.classList.remove('full');fsExit();mode='title';G=null;bombB.classList.remove('on');netLeave();
 showOv(`<div class="scr"><div class="logo dg">狐火<b>夜行</b></div><p class="sub">送り合い対戦（${save.vsw||0}勝）</p>
 <p class="ctl" style="margin:0 0 6px">あなたの名前</p><div class="f2" style="margin-bottom:12px"><input id="pn" maxlength="12" value="${esc(save.name||'')}" placeholder="なまえ" autocomplete="nickname" style="letter-spacing:0;font-size:18px"></div>
 <div class="dif"><button data-host="1"><span class="n">作</span><span><b>部屋を作る</b><small>合言葉を相手に教える</small></span><span></span></button></div>
 <p class="ctl" style="margin:12px 0 6px">相手の部屋に入る</p>
 <div class="f2"><input id="code" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="合言葉" autocomplete="off"><button class="btn" data-join="1">入る</button></div>
 <p class="ctl" style="margin-top:16px"><a href="./" style="color:var(--jade)">ひとりで遊ぶ</a>　<a href="coop.html" style="color:var(--jade)">ふたりで協力</a></p></div>`)};
'''+s[b:]

# ---------- network + versus logic ----------
net=r'''
/* ---------- 送り合い対戦（通信） ---------- */
const waitOv=(h,m,leave=true)=>showOv(`<div class="scr"><h2 class="big">${h}</h2><p class="ctl">${m}</p>${leave?'<div class="row"><button class="btn g" data-leave="1">部屋を出る</button></div>':''}</div>`);
const needName=()=>{const i=$('pn'),v=((i&&i.value)||'').trim().slice(0,12);if(!v){if(i)i.focus();return false}save.name=v;store();return true};
const send=o=>{if(NET&&NET.ready){o.f=NET.cid;try{NET.tx(o)}catch(e){}}};
const netLeave=()=>{if(!NET)return;const n=NET;try{send({t:'bye'})}catch(e){}clearInterval(n.hello);setTimeout(()=>{try{n.close&&n.close()}catch(e){}},200);NET=null};
const netFail=msg=>{if(!NET)return;NET=null;waitOv('つながらない',msg||'通信できませんでした。電波のよいところでもう一度試してください。')};
const netJoin=(code,role)=>{au();netLeave();
 NET={role,code,cid:Math.random().toString(36).slice(2,9),peer:null,last:performance.now(),ready:false,started:false};
 const me=NET;waitOv(role==='host'?'部屋を作っています…':'さがしています…','合言葉 '+code);
 const onMsg=m=>{if(NET!==me||!m||m.f===me.cid)return;if(me.peer&&m.f!==me.peer){if(m.t==='hello'&&me.role==='host')send({t:'full',to:m.f});return}if(m.to&&m.to!==me.cid)return;me.last=performance.now();recv(m)};
 if(location.hash==='#local'){const bc=new BroadcastChannel('kv-'+code);bc.onmessage=e=>onMsg(e.data);me.tx=o=>bc.postMessage(o);me.close=()=>bc.close();me.ready=true;setTimeout(()=>netReady(me),30);return}
 try{if(!window.supabase)throw new Error('no lib');
  if(!SBC)SBC=window.supabase.createClient('https://izitjkpbmqvmcxpuetyp.supabase.co',SK,{realtime:{params:{eventsPerSecond:20}}});
  const ch=SBC.channel('kitsune-vs-'+code,{config:{broadcast:{self:false,ack:false}}});
  ch.on('broadcast',{event:'m'},({payload})=>onMsg(payload));
  me.tx=o=>ch.send({type:'broadcast',event:'m',payload:o});me.close=()=>{try{SBC.removeChannel(ch)}catch(e){}};
  const to=setTimeout(()=>{if(NET===me&&!me.ready)netFail()},10000);
  ch.subscribe(st=>{if(NET!==me)return;if(st==='SUBSCRIBED'){clearTimeout(to);if(!me.ready){me.ready=true;netReady(me)}}else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'){clearTimeout(to);netFail()}})}
 catch(e){netFail()}};
const netReady=me=>{if(NET!==me)return;
 if(me.role==='host'){showOv(`<div class="scr"><h2 class="big">部屋ができた</h2><p class="ctl">この合言葉を相手に伝えてください</p><div class="code">${me.code}</div><p class="ctl">相手を待っています…</p><div class="row"><button class="btn g" data-leave="1">部屋を出る</button></div></div>`);return}
 let n=0;const hi=()=>{if(NET!==me||me.peer){clearInterval(me.hello);return}if(++n>6){clearInterval(me.hello);netFail('部屋が見つかりませんでした。合言葉を確かめてください。');return}send({t:'hello',n:save.name,k:curSkin().id})};
 hi();me.hello=setInterval(hi,1500)};
const chooseDiff=()=>{const lk=!st2Ok();if(TS===2&&lk)TS=1;showOv(`<div class="scr"><h2 class="big">${esc(NET&&NET.pname||'相手')} が来た！</h2><p class="ctl">幕と難易度を選ぶと、ふたり同時に始まります</p>
 <div class="tabs" style="margin:0 0 10px"><button data-vst="1" class="${TS===1?'on':''}">第一幕</button><button data-vst="2" class="${TS===2?'on':''}" ${lk?'disabled':''}>第二幕${lk?' 🔒':''}</button></div>
 <div class="dif">${DL(TS).map((d,i)=>d.hide?'':`<button data-d="${i}"><span class="n">${d.name}</span><span><b>${['ナミ','オニ','シュラ','ムゲン'][i]}</b><small>${d.sub}・命${d.lives}</small></span><span></span></button>`).join('')}</div>
 <div class="row"><button class="btn g" data-leave="1">部屋を出る</button></div></div>`)};
const vsReset=()=>{VS.out=0;VS.in=0;VS.inT=0;VS.dropT=0;VS.op=null;VS.tick=0;VS.st=0;VS.done=false};
const vsStart=d=>{if(!NET||NET.role!=='host'||!NET.peer)return;if(TS===2&&!st2Ok())TS=1;const seed=1+Math.floor(Math.random()*1e6);send({t:'start',d,st:TS,seed,k:curSkin().id});vsBegin(d,TS,seed)};
const vsBegin=(d,st,seed)=>{vsReset();VS.seed=seed;NET.started=true;NET.last=performance.now();newGame(d,st)};
const vsPause=(on,me)=>{if(!G||!NET||VS.done)return;
 if(on){if(mode!=='play'&&mode!=='up')return;if(mode==='up'){if(me)return}VS.pm=mode;mode='pause';NET.paused=1;showOv(`<div class="scr"><h2 class="big">一時停止</h2><p class="ctl">${me?'ふたりとも止まっています':esc(NET.pname||'相手')+'が一時停止しました'}</p><div class="row"><button class="btn" data-resume="1">再開</button></div><div class="row"><button class="btn g" data-leave="1">部屋を出る</button></div></div>`)}
 else{if(mode!=='pause')return;NET.paused=0;NET.last=performance.now();if(VS.pm==='up'){openUp(true)}else{mode='play';hideOv()}}
 if(me)send({t:'pz',on:on?1:0})};
const vsStep=dt=>{if(VS.in>0){VS.inT-=dt;if(VS.inT<=0){VS.dropT-=dt;if(VS.dropT<=0){VS.dropT=.28;const n=Math.min(VS.in,2);VS.in-=n;
  for(let i=0;i<n*3;i++){const x=20+Math.random()*(W-40),a=Math.atan2(G.P.y+10,G.P.x-x)+(Math.random()-.5)*.5;shot(x,-8,a,95+Math.random()*40,'v',5)}snd(300,.08,'square',.02)}}}};
const vsEnd=(win,reason,mine)=>{if(!G||VS.done)return;VS.done=true;if(mine)send({t:win?'cleared':'dead',s:G.score,w:G.wave});
 mode=win?'clear':'over';bombB.classList.remove('on');if(win){save.vsw=(save.vsw||0)+1;achGet('vswin')}store();
 showOv(`<div class="scr"><h2 class="big" style="color:${win?'#58e6c0':'#e8402a'}">${win?'勝ち！':'負け…'}</h2><p class="ctl">${esc(reason)}</p>
 <div class="stats"><span>あなた<b>${fmt(G.score)}</b></span><span>${esc(NET&&NET.pname||'相手')}<b>${VS.op?fmt(VS.op.s):'-'}</b></span><span>到達<b>第${KAN[G.wave]}夜</b></span><span>通算<b>${save.vsw||0}勝</b></span></div>
 ${NET&&NET.role==='host'?`<div class="row"><button class="btn" data-again="${G.di}">もう一度</button><button class="btn g" data-cdsel="1">難易度を変える</button></div>`:'<p class="ctl" style="margin-top:12px">部屋を作った人が「もう一度」を押すと始まります</p>'}
 <div class="row"><button class="btn g" data-leave="1">部屋を出る</button></div></div>`);snd(win?520:200,1,'triangle',.06,win?1040:80)};
const recv=m=>{switch(m.t){
 case'hello':if(NET.role!=='host')return;if(!NET.peer){NET.peer=m.f;NET.pname=String(m.n||'相手').slice(0,12);snd(660,.2,'triangle',.05,990)}send({t:'welcome',n:save.name,to:m.f});if(!NET.started)chooseDiff();return;
 case'welcome':if(NET.role!=='guest')return;if(!NET.peer){NET.peer=m.f;NET.pname=String(m.n||'相手').slice(0,12);clearInterval(NET.hello);snd(660,.2,'triangle',.05,990);waitOv('つながった！',esc(NET.pname)+' が幕と難易度を選ぶのを待っています…')}return;
 case'full':if(NET.role==='guest'&&!NET.peer){clearInterval(NET.hello);netFail('その部屋はもういっぱいです。')}return;
 case'start':if(NET.role!=='guest')return;vsBegin(m.d,m.st,m.seed);return;
 case'atk':if(!G||VS.done)return;VS.in+=m.n;VS.inT=Math.max(VS.inT,1.5);return;
 case'st':VS.op={l:m.l,s:m.s,w:m.w};return;
 case'dead':if(G&&!VS.done){if(VS.op)VS.op.s=m.s;vsEnd(true,esc(NET.pname||'相手')+'の命が尽きた！',false)}return;
 case'cleared':if(G&&!VS.done){if(VS.op)VS.op.s=m.s;vsEnd(false,esc(NET.pname||'相手')+'が先に十五夜を越えた',false)}return;
 case'pz':vsPause(!!m.on,false);return;
 case'bye':{const was=NET;NET=null;try{was.close&&was.close()}catch(e){}const live=G&&!VS.done;if(G){VS.done=true;mode='over';bombB.classList.remove('on')}
  if(live){save.vsw=(save.vsw||0)+1;store()}waitOv(live?'相手が部屋を出ました':'相手が部屋を出ました',live?'不戦勝です。':'またあとで遊びましょう。',false);ov.querySelector('.scr').insertAdjacentHTML('beforeend','<div class="row"><button class="btn" data-leave="1">タイトルへ</button></div>');return}}};
const netTick=dt=>{if(!NET||!NET.ready||!NET.peer||!G||VS.done)return;
 if(NET.paused)NET.last=performance.now();
 if(NET.started&&performance.now()-NET.last>9000&&!NET.lost){NET.lost=1;VS.done=true;const was=NET;NET=null;try{was.close&&was.close()}catch(e){}mode='over';bombB.classList.remove('on');
  showOv('<div class="scr"><h2 class="big">接続が切れました</h2><p class="ctl">相手との通信が途切れました。</p><div class="row"><button class="btn" data-leave="1">タイトルへ</button></div></div>');return}
 VS.tick+=dt;VS.st+=dt;
 if(VS.tick>=.8){VS.tick=0;if(VS.out>0){const c=Math.min(VS.out,VS.in);VS.out-=c;VS.in-=c;if(VS.in<=0)VS.inT=0;const n=Math.floor(VS.out);if(n>0){VS.out-=n;send({t:'atk',n})}}}
 if(VS.st>=.5){VS.st=0;send({t:'st',l:G.P.lives,s:G.score,w:G.wave})}};
addEventListener('pagehide',()=>{if(NET)send({t:'bye'})});
'''
R("/* ---------- ランキング（Supabase） ---------- */",net+"\n/* ---------- ランキング（Supabase） ---------- */")
R(" try{draw()}catch(err){console.error(err)}};"," try{netTick(dt)}catch(err){console.error(err)}\n try{draw()}catch(err){console.error(err)}};")
R("window.KB={","window.KB={get NET(){return NET},VS,")
open(dst,'w').write(s)
print('versus built')
