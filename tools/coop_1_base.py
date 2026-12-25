import os,re
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kitsune')
import re
p=os.path.join(K,'coop.html')
s=open(p).read()
def R(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(n,a[:70])
    s=s.replace(a,b)

# ---------- head / page ----------
R('<title>狐火夜行（きつねびやこう）｜和風弾幕シューティング</title>','<title>狐火夜行 ふたり｜和風弾幕シューティング</title>')
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
R('<link rel="manifest" href="manifest.json">\n','')
R('<p>百鬼の夜を、15夜くぐり抜けろ</p>','<p>ふたりで百鬼夜行に挑む</p>')
a=s.index('<main>');b=s.index('</main>')+len('</main>')
s=s[:a]+'''<main>
  <h2>ふたりで遊ぶ</h2>
  <ul class="how">
    <li><span>作</span><div><b>ひとりが部屋を作る</b><p>4ケタの合言葉が出るので、友だちに伝えます。</p></div></li>
    <li><span>入</span><div><b>もうひとりが合言葉を入れる</b><p>つながったら、部屋を作った人が難易度を選んで始めます。</p></div></li>
    <li><span>共</span><div><b>命と霊力はふたりで共有</b><p>どちらかが被弾すると共有の命が減ります。結界はどちらが使っても画面の弾が全部消えます。加護はそれぞれ自分で選びます。</p></div></li>
    <li><span>五</span><div><b>第一夜〜第五夜まで</b><p>ふたりで第五夜のボス「大提灯」を倒せばクリア。ふたりで撃つぶん、敵は1.5倍かたくなっています。</p></div></li>
  </ul>
  <p class="tips" style="margin-top:16px;padding:0">アプリを切り替えたり画面を消したりすると、通信が止まって相方との接続が切れることがあります。<br><a href="./" style="color:var(--jade)">ひとりで遊ぶ（全15夜・ランキングあり）</a></p>
  <div id="zk" hidden></div>
</main>'''+s[b:]
R('#pz2{position:absolute;','.f2{display:flex;gap:6px}.f2 input{flex:1;min-height:48px;border-radius:12px;border:1px solid var(--line);background:#120d14;color:var(--ink);font:inherit;font-size:22px;letter-spacing:.3em;text-align:center}\n.code{font-family:"Dela Gothic One",sans-serif;font-size:56px;letter-spacing:.12em;color:var(--jade);margin:6px 0}\n#pz2{position:absolute;')
R('<script>\n{\nconst W=360','<script src="supabase.js"></script>\n<script>\n{\nconst W=360')

# ---------- game hooks ----------
R("let G=null,mode='title',bgT=0,stars=[];","let G=null,mode='title',bgT=0,stars=[];let NET=null,SBC=null;const COOP_WAVES=5;")
R("const saveRun=()=>{","const saveRun=()=>{return;")
R("const spawn=e=>{","const spawn=e=>{G.eid=(G.eid||0)+1;")
R("G.en.push({k:'b'+e.id,","G.en.push({id:G.eid,k:'b'+e.id,")
R("hp=B.hp*(1+(G.D.dens-1)*.5);","hp=B.hp*(1+(G.D.dens-1)*.5)*1.5;")
R("const d=KD[e.k],hm=1+G.wave*.09,o={k:e.k,","const d=KD[e.k],hm=(1+G.wave*.09)*1.5,o={id:G.eid,k:e.k,")
R("tt:o.tt||99,dl:o.dl||0,t:0,g:0})};","tt:o.tt||99,dl:o.dl||0,t:0,g:0});if(NET&&NET.role==='host'){const b=G.eb[G.eb.length-1];NET.ev.push(['b',Math.round(b.x*10)/10,Math.round(b.y*10)/10,Math.round(b.a*1000)/1000,Math.round(b.v*10)/10,b.c,b.r,Math.round(b.acc*10)/10,Math.round(b.max),b.turn,b.tt,b.dl])}};")
R("const aim=(x,y)=>Math.atan2(G.P.y-y,G.P.x-x);","const aim=(x,y)=>{let T=G.P;const Q=G.P2;if(Q&&Q.on&&Math.hypot(Q.x-x,Q.y-y)<Math.hypot(T.x-x,T.y-y))T=Q;return Math.atan2(T.y-y,T.x-x)};")
R("}G.eb=[]};","}G.eb=[];if(NET&&NET.role==='host')NET.ev.push(['c'])};")
R("const bomb=()=>{if(mode!=='play'||!G||G.meter<100||G.over)return;G.meter=0;G.bombs=(G.bombs||0)+1;G.P.inv=Math.max(G.P.inv,1.6+1.2*(G.P.kek||0));cancel(true);G.flash=.8;G.ring=0;",
  "const bomb=remote=>{if(mode!=='play'||!G||G.meter<100||G.over)return;\n if(NET&&NET.role==='guest'){NET.ev.push(['bomb']);G.meter=0;G.P.inv=Math.max(G.P.inv,1.6);G.eb=[];G.flash=.8;G.ring=0;G.ringAt=G.P;snd(520,.8,'sine',.08,90);return}\n if(NET&&NET.role==='host')NET.ev.push(['bomb',remote===true?1:0]);G.meter=0;if(remote!==true)G.P.inv=Math.max(G.P.inv,1.6+1.2*(G.P.kek||0));cancel(true);G.flash=.8;G.ring=0;G.ringAt=remote===true&&G.P2?G.P2:G.P;")
a=s.index("const hit=()=>{");b=s.index("else saveRun()};",a)+len("else saveRun()};")
s=s[:a]+'''const hit=()=>{const P=G.P;if(P.shield>0){P.shield--;P.inv=1.5;G.eb=G.eb.filter(b=>Math.hypot(b.x-P.x,b.y-P.y)>110);fx(P.x,P.y,'#f2c14e',24,140);pop(P.x,P.y-24,'護符','#f2c14e');snd(880,.3,'triangle',.06,440);if(NET&&NET.role==='host')NET.ev.push(['cn',Math.round(P.x),Math.round(P.y)]);return}G.chain=0;G.noMiss=false;P.inv=2.4;G.shake=.5;G.flash=.4;fx(P.x,P.y,curSkin().f1,30,160);snd(160,.5,'square',.07,40);
 G.eb=G.eb.filter(b=>Math.hypot(b.x-P.x,b.y-P.y)>130);
 if(NET&&NET.role==='guest'){NET.ev.push(['hit',Math.round(P.x),Math.round(P.y)]);return}
 if(NET)NET.ev.push(['cn',Math.round(P.x),Math.round(P.y)]);
 P.lives--;G.hits=(G.hits||0)+1;if(P.lives<=0){G.over=1.4;bombB.classList.remove('on')}};
const remoteHit=(x,y)=>{const P=G.P;G.chain=0;G.noMiss=false;G.eb=G.eb.filter(b=>Math.hypot(b.x-x,b.y-y)>130);NET.ev.push(['cn',x,y]);fx(x,y,'#ffffff',24,140);snd(160,.4,'square',.05,40);
 P.lives--;if(P.lives<=0&&!G.over){G.over=1.4;bombB.classList.remove('on')}};'''+s[b:]
# step
R("const step=dt=>{if(G.st>=3)dt=act3Pre(dt);G.t+=dt;","const step=dt=>{if(G.st>=3)dt=act3Pre(dt);G.t+=dt;if(G.P2){const Q=G.P2;if(Q.tx!=null){Q.x+=(Q.tx-Q.x)*Math.min(1,dt*14);Q.y+=(Q.ty-Q.y)*Math.min(1,dt*14)}}")
R(" G.qt+=dt;while(G.q.length&&G.q[0].t<=G.qt)spawn(G.q.shift());"," if(!NET||NET.role==='host'){G.qt+=dt;while(G.q.length&&G.q[0].t<=G.qt)spawn(G.q.shift())}")
R(" for(const e of G.en){upEnemy(e,dt)}",""" if(NET&&G.P2&&G.P2.on&&!G.over){const Q=G.P2;Q.cd-=dt;if(Q.cd<=0){Q.cd=Q.rate||.11;const n=Q.shot||1;for(let i=0;i<n;i++){const o=i-(n-1)/2;G.pb.push({x:Q.x+o*7,y:Q.y-12,vx:o*38,vy:-560,d:Q.dmg||1,h:0,p2:1,pc:Q.pierce||0,cr:Q.crit||0})}}
  if(Q.home>0){Q.hcd-=dt;if(Q.hcd<=0){Q.hcd=.5/(1+.35*(Q.home-1));for(const s of[-1,1])G.pb.push({x:Q.x+s*10,y:Q.y,vx:s*150,vy:-120,d:(Q.dmg||1)*1.6,h:1,l:2,p2:1,cr:Q.crit||0})}}}
 if(!NET||NET.role==='host'){for(const e of G.en){upEnemy(e,dt)}}else{for(const e of G.en){e.t+=dt;e.pt=(e.pt||0)+dt;e.hf-=dt;if(e.tx!=null){e.x+=(e.tx-e.x)*Math.min(1,dt*10);e.y+=(e.ty-e.y)*Math.min(1,dt*10)}}}""")
R("if(!b.g&&d<b.r+gr){b.g=1;","if(!b.g&&d<b.r+gr){b.g=1;if(NET)NET.g++;")
R("e.hp-=dm;e.hf=.05;if(R()<.3)fx(s.x,s.y,'#ffe3d8',1,60);if(e.hp<=0)kill(e);break}",
  "const own=!NET||NET.role==='host';if(own)e.hp-=dm;e.hf=.05;if(R()<.3)fx(s.x,s.y,'#ffe3d8',1,60);if(own&&e.hp<=0)kill(e);break}")
R("if(G.P.crit&&R()<.15*G.P.crit)","if(s.cr&&R()<.15*s.cr)")
R("G.pb.push({x:P.x+o*7,y:P.y-12,vx:o*38,vy:-560,d:P.dmg,h:0,pc:P.pierce||0})","G.pb.push({x:P.x+o*7,y:P.y-12,vx:o*38,vy:-560,d:P.dmg,h:0,pc:P.pierce||0,cr:P.crit||0})")
R("G.pb.push({x:P.x+s*10,y:P.y,vx:s*150,vy:-120,d:P.dmg*1.6,h:1,l:2})","G.pb.push({x:P.x+s*10,y:P.y,vx:s*150,vy:-120,d:P.dmg*1.6,h:1,l:2,cr:P.crit||0})")
R("if(!G.tut&&!G.over&&!G.q.length&&!G.en.length){","if((!NET||NET.role==='host')&&!G.tut&&!G.over&&!G.q.length&&!G.en.length){")
R("if(G.wave>=15)end(true);else openUp()","if(G.wave>=(NET?COOP_WAVES:15))end(true);else openUp()")
# drawing
R("{const k=curSkin();for(const s of G.pb){if(s.h){","{const k0=curSkin(),k1=pskin();for(const s of G.pb){const k=s.p2?k1:k0;if(s.h){")
R("const drawP=()=>{const P=G.P;if(G.over)return;","const drawP=()=>{const P=G.P;if(G.over)return;\n if(G.P2&&G.P2.on){const Q=G.P2;cx.globalAlpha=.8;cx.save();cx.translate(Q.x,Q.y);SPR.fox(cx,G.t,pskin());cx.restore();cx.globalAlpha=1;txt('相方',Q.x,Q.y+34,10,'#b5a690','center')}")
R("txt(G.score.toLocaleString(),10,22,18);","txt(G.score.toLocaleString(),10,22,18);if(NET&&NET.lag)txt('通信が不安定…',W/2,H*.3,13,'#ff8a70','center');")
# waves / upgrades
R("G.stage='play';G.picks=null;mode='play';hideOv();bombB.classList.add('on');saveRun()};","G.stage='play';G.picks=null;mode='play';hideOv();bombB.classList.add('on');if(NET&&NET.role==='host')NET.ev.push(['wave',G.wave])};")
R(" G.picks=pick.map(u=>u.id);G.stage='up';saveRun();"," G.picks=pick.map(u=>u.id);G.stage='up';if(NET&&NET.role==='host'&&!re&&!second)NET.ev.push(['up']);")
import re as _re
_m=_re.search(r" else if\(b\.dataset\.u\)\{.*?else nextWave\(\)\}",s);assert _m;s=s[:_m.start()]+" else if(b.dataset.u)pickUp(b.dataset.u);"+s[_m.end():]
R(" if(b.dataset.d)newGame(+b.dataset.d,TS);"," if(b.dataset.d)coopStart(+b.dataset.d);\n else if(b.dataset.cst){TS=+b.dataset.cst;chooseDiff()}\n else if(b.dataset.crst){RS=+b.dataset.crst;coopRank(rkView<0?0:rkView)}")
R(" else if(b.dataset.again)newGame(+b.dataset.again,G?G.st:TS);",""" else if(b.dataset.again)coopStart(+b.dataset.again);
 else if(b.dataset.host)netJoin(String(1000+Math.floor(R()*9000)),'host');
 else if(b.dataset.join){const c=($('code').value||'').replace(/\\D/g,'');if(c.length!==4){$('code').focus();return}netJoin(c,'guest')}
 else if(b.dataset.leave)title();
 else if(b.dataset.cdsel)chooseDiff();""")
R("const end=win=>{if(G&&G.prac)return pracEnd(win);clearRun();","const end=win=>{if(NET){coopEnd(win);return}if(G&&G.prac)return pracEnd(win);clearRun();")
R("const pause=re=>{","const pause=re=>{if(NET)return;")
R("const newGame=(d,st,tut)=>{au();if(!tut)clearRun();document.body.classList.add('full');fsEnter();st=st===5?5:st===4?4:st===3?3:st===2?2:1;const D=DL(st)[d];",
  "const newGame=(d,st,tut)=>{au();if(!tut)clearRun();document.body.classList.add('full');fsEnter();st=st===5?5:st===4?4:st===3?3:st===2?2:1;const D=DL(st)[d];G=null;")
R("  P:{x:W/2,y:H-90,r:2.6,lives:D.lives,inv:2,shot:1,rate:.11,dmg:1,home:0,mg:D.mg||1,gr:1,cd:0,hcd:0,lv:{}}};\n nextWave()};",
  "  P:{x:W/2,y:H-90,r:2.6,lives:D.lives,inv:2,shot:1,rate:.11,dmg:1,home:0,mg:D.mg||1,gr:1,cd:0,hcd:0,lv:{}}};\n if(NET){G.P.x=W/2-40;G.P.lives=D.lives+1;G.P2={on:1,x:W/2+40,y:H-90,tx:W/2+40,ty:H-90,r:2.6,shot:1,rate:.11,dmg:1,home:0,mg:D.mg||1,gr:1,cd:0,hcd:0,lv:{}};NET.started=true;NET.last=performance.now()}\n nextWave()};")

# title replaced
a=s.index("const title=()=>{");b=s.index("const openUp=",a)
s=s[:a]+'''const title=()=>{document.body.classList.remove('full');fsExit();mode='title';G=null;bombB.classList.remove('on');netLeave();
 showOv(`<div class="scr"><div class="logo dg">狐火<b>夜行</b></div><p class="sub">ふたりで百鬼夜行に挑む（第一夜〜第五夜）</p>
 <div class="dif"><button data-host="1"><span class="n">作</span><span><b>部屋を作る</b><small>合言葉を友だちに教える</small></span><span></span></button></div>
 <p class="ctl" style="margin:12px 0 6px">友だちの部屋に入る</p>
 <div class="f2"><input id="code" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="合言葉" autocomplete="off"><button class="btn" data-join="1">入る</button></div>
 <p class="ctl" style="margin-top:16px"><a href="./" style="color:var(--jade)">ひとりで遊ぶ</a></p></div>`)};
'''+s[b:]

# ---------- network ----------
net=r'''
/* ---------- ふたりプレイ（通信） ---------- */
const pskin=()=>SKINS.find(x=>x.id===(NET&&NET.pskin))||SKINS[0];
const waitOv=(h,m,leave=true)=>showOv(`<div class="scr"><h2 class="big">${h}</h2><p class="ctl">${m}</p>${leave?'<div class="row"><button class="btn g" data-leave="1">部屋を出る</button></div>':''}</div>`);
const send=o=>{if(NET&&NET.ready){o.f=NET.cid;try{NET.tx(o)}catch(e){}}};
const netLeave=()=>{if(!NET)return;const n=NET;try{send({t:'bye'})}catch(e){}clearInterval(n.hello);setTimeout(()=>{try{n.close&&n.close()}catch(e){}},200);NET=null};
const netFail=msg=>{if(!NET)return;NET=null;waitOv('つながらない',msg||'通信できませんでした。電波のよいところでもう一度試してください。')};
const netJoin=(code,role)=>{au();netLeave();
 NET={role,code,cid:Math.random().toString(36).slice(2,9),ev:[],g:0,peer:null,last:performance.now(),ready:false,started:false,tick:0,pskin:null};
 const me=NET;waitOv(role==='host'?'部屋を作っています…':'さがしています…','合言葉 '+code);
 const onMsg=m=>{if(NET!==me||!m||m.f===me.cid)return;if(me.peer&&m.f!==me.peer){if(m.t==='hello'&&me.role==='host')send({t:'full',to:m.f});return}if(m.to&&m.to!==me.cid)return;me.last=performance.now();me.lag=0;recv(m)};
 if(location.hash==='#local'){const bc=new BroadcastChannel('kc-'+code);bc.onmessage=e=>onMsg(e.data);me.tx=o=>bc.postMessage(o);me.close=()=>bc.close();me.ready=true;setTimeout(()=>netReady(me),30);return}
 try{if(!window.supabase)throw new Error('no lib');
  if(!SBC)SBC=window.supabase.createClient('https://izitjkpbmqvmcxpuetyp.supabase.co',SK,{realtime:{params:{eventsPerSecond:40}}});
  const ch=SBC.channel('kitsune-coop-'+code,{config:{broadcast:{self:false,ack:false}}});
  ch.on('broadcast',{event:'m'},({payload})=>onMsg(payload));
  me.ch=ch;me.tx=o=>ch.send({type:'broadcast',event:'m',payload:o});me.close=()=>{try{SBC.removeChannel(ch)}catch(e){}};
  const to=setTimeout(()=>{if(NET===me&&!me.ready)netFail()},10000);
  ch.subscribe(st=>{if(NET!==me)return;if(st==='SUBSCRIBED'){clearTimeout(to);if(!me.ready){me.ready=true;netReady(me)}}else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'){clearTimeout(to);netFail()}})}
 catch(e){netFail()}};
const netReady=me=>{if(NET!==me)return;
 if(me.role==='host'){showOv(`<div class="scr"><h2 class="big">部屋ができた</h2><p class="ctl">この合言葉を友だちに伝えてください</p><div class="code">${me.code}</div><p class="ctl">相方を待っています…</p><div class="row"><button class="btn g" data-leave="1">部屋を出る</button></div></div>`);return}
 let n=0;const hi=()=>{if(NET!==me||me.peer){clearInterval(me.hello);return}if(++n>6){clearInterval(me.hello);netFail('部屋が見つかりませんでした。合言葉を確かめてください。');return}send({t:'hello',k:curSkin().id})};
 hi();me.hello=setInterval(hi,1500)};
const chooseDiff=()=>{showOv(`<div class="scr"><h2 class="big">相方が来た！</h2><p class="ctl">難易度を選ぶと、ふたり同時に始まります</p>
 <div class="dif">${DIFFS.map((d,i)=>d.hide?'':`<button data-d="${i}"><span class="n">${d.name}</span><span><b>${['ナミ','オニ','シュラ','ムゲン'][i]}</b><small>${d.sub}・ふたりで命${d.lives+1}</small></span><span></span></button>`).join('')}</div>
 <div class="row"><button class="btn g" data-leave="1">部屋を出る</button></div></div>`)};
const coopStart=d=>{if(!NET||NET.role!=='host'||!NET.peer)return;send({t:'start',d,k:curSkin().id});newGame(d)};
const newGameGuest=d=>{au();document.body.classList.add('full');fsEnter();const D=DIFFS[d]||DIFFS[0];
 G={D,di:d,wave:0,t:0,score:0,chain:0,meter:0,eb:[],pb:[],en:[],fx:[],tx:[],q:[],qt:0,wend:null,banner:0,noMiss:true,shake:0,flash:0,over:0,gs:0,
  P:{x:W/2+40,y:H-90,r:2.6,lives:D.lives+1,inv:2,shot:1,rate:.11,dmg:1,home:0,mg:D.mg||1,gr:1,cd:0,hcd:0,lv:{}},
  P2:{on:1,x:W/2-40,y:H-90,tx:W/2-40,ty:H-90,shot:1,home:0,rate:.11,dmg:1,cd:0,hcd:0}};
 NET.started=true;NET.last=performance.now();mode='play';hideOv();bombB.classList.add('on')};
const pickUp=id=>{const u=UP.find(x=>x.id===id);if(!u||!G)return;
 if(!(NET&&u.id==='life'))u.f(G.P);G.P.lv[u.id]=(G.P.lv[u.id]||0)+1;G.P.inv=1.5;
 if(!NET)return nextWave();
 if(NET.role==='guest'){NET.ev.push(['pick',id]);waitOv('待っています','相方が加護を選ぶのを待っています…',false);return}
 if(u.id==='life')G.P.lives=Math.min(9,G.P.lives+1);G.hostPicked=1;tryNext()};
const tryNext=()=>{if(G.hostPicked&&G.guestPicked){G.hostPicked=G.guestPicked=0;nextWave()}else waitOv('待っています','相方が加護を選ぶのを待っています…',false)};
const hostGotPick=id=>{if(!G||!G.P2)return;const u=UP.find(x=>x.id===id);if(!u)return;
 if(id==='life')G.P.lives=Math.min(9,G.P.lives+1);else u.f(G.P2);G.P2.lv[id]=(G.P2.lv[id]||0)+1;G.guestPicked=1;if(G.hostPicked)tryNext()};
const guestWave=n=>{if(!G)return;G.wave=n;G.eb=[];G.en=[];G.banner=2.4;G.noMiss=true;mode='play';hideOv();bombB.classList.add('on');G.P.inv=Math.max(G.P.inv,1.5)};
const coopEnd=(win,sc,wv)=>{if(!G)return;
 if(NET&&NET.role==='host'){if(win)G.score+=Math.round(5000*G.P.lives*G.D.mul);NET.ev.push(['end',win?1:0,G.score,G.wave])}else if(sc!=null){G.score=sc;G.wave=wv}
 mode=win?'clear':'over';bombB.classList.remove('on');
 showOv(`<div class="scr"><h2 class="big" style="color:${win?'#58e6c0':'#e8402a'}">${win?'夜明け':'力尽きた…'}</h2><p class="ctl">${win?'ふたりで第五夜を越えた！':'第'+KAN[G.wave]+'夜で倒れた'}</p><div class="sc">${fmt(G.score)}</div>
 <div class="stats"><span>難易度<b>${G.D.name}</b></span><span>到達<b>第${KAN[G.wave]}夜</b></span></div>
 ${NET&&NET.role==='host'?`<div class="row"><button class="btn" data-again="${G.di}">もう一度</button><button class="btn g" data-cdsel="1">難易度を変える</button></div>`:'<p class="ctl" style="margin-top:12px">部屋を作った人が「もう一度」を押すと始まります</p>'}
 <div class="row"><button class="btn g" data-leave="1">部屋を出る</button></div></div>`);
 snd(win?520:200,1,'triangle',.06,win?1040:80)};
const gEv=v=>{switch(v[0]){
 case'b':G.eb.push({x:v[1],y:v[2],a:v[3],v:v[4],c:v[5],r:v[6],acc:v[7],max:v[8],turn:v[9],tt:v[10],dl:v[11],t:0,g:0});break;
 case'c':for(const b of G.eb)if(R()<.35)G.fx.push({x:b.x,y:b.y,vx:0,vy:-40,l:.5,m:.5,c:COL[b.c][0]});G.eb=[];break;
 case'cn':G.eb=G.eb.filter(b=>Math.hypot(b.x-v[1],b.y-v[2])>130);if(Math.hypot(v[1]-G.P.x,v[2]-G.P.y)>40)fx(v[1],v[2],'#ffffff',20,120);break;
 case'bomb':if(!v[1]){G.eb=[];G.flash=.8;G.ring=0;G.ringAt=G.P2;snd(520,.8,'sine',.06,90)}break;
 case'up':if(mode==='play'){G.eb=[];openUp()}break;
 case'wave':guestWave(v[1]);break;
 case'end':coopEnd(!!v[1],v[2],v[3]);break}};
const recv=m=>{
 switch(m.t){
 case'hello':if(NET.role!=='host')return;if(!NET.peer){NET.peer=m.f;NET.pskin=m.k;snd(660,.2,'triangle',.05,990)}send({t:'welcome',k:curSkin().id,to:m.f});if(!NET.started)chooseDiff();return;
 case'welcome':if(NET.role!=='guest')return;if(!NET.peer){NET.peer=m.f;NET.pskin=m.k;clearInterval(NET.hello);snd(660,.2,'triangle',.05,990);waitOv('つながった！','部屋を作った人が難易度を選ぶのを待っています…')}return;
 case'full':if(NET.role==='guest'&&!NET.peer){clearInterval(NET.hello);netFail('その部屋はもういっぱいです。')}return;
 case'start':if(NET.role!=='guest')return;if(m.k)NET.pskin=m.k;newGameGuest(m.d);return;
 case'bye':{const was=NET;NET=null;try{was.close&&was.close()}catch(e){}if(G){mode='over';bombB.classList.remove('on')}waitOv('相方が部屋を出ました','またあとで遊びましょう。',false);setTimeout(()=>{if(!NET)ov.insertAdjacentHTML('beforeend','')},0);
  ov.querySelector('.scr').insertAdjacentHTML('beforeend','<div class="row"><button class="btn" data-leave="1">タイトルへ</button></div>');return}
 case's':if(NET.role!=='guest'||!G)return;{const Q=G.P2;Q.tx=m.p[0];Q.ty=m.p[1];Q.shot=m.p[2];Q.home=m.p[3];
  G.score=m.s;G.chain=m.c;G.meter=m.m;G.P.lives=m.l;
  for(const v of m.ev||[])gEv(v);
  if(!G)return;const ids=new Set();
  for(const a of m.e||[]){ids.add(a[0]);let e=G.en.find(x=>x.id===a[0]);
   if(!e){const bo=a[1][0]==='b'?+a[1][1]:0;e={id:a[0],k:a[1],x:a[2],y:a[3],t:0,pt:a[6],hf:0,boss:bo,r:bo?BOSS[bo].r:(KD[a[1]]||{r:12}).r,name:bo?BOSS[bo].name:'',phs:bo?BOSS[bo].ph:null,hp:a[4]};G.en.push(e);
    if(bo){snd(110,1.2,'sawtooth',.05,55);if(!save.seen[bo]){save.seen[bo]=1;store()}}}
   if(a[4]<e.hp)e.hf=.05;e.tx=a[2];e.ty=a[3];e.hp=a[4];e.max=a[5];if(Math.abs(e.pt-a[6])>.3)e.pt=a[6]}
  for(const e of G.en)if(!ids.has(e.id)){e.dead=1;if(e.y>-10&&e.y<H+10&&e.x>-10&&e.x<W+10){fx(e.x,e.y,e.boss?'#e8402a':'#ffe3d8',e.boss?90:14,e.boss?240:110);snd(e.boss?90:220,e.boss?1.4:.2,e.boss?'sawtooth':'triangle',.04,e.boss?30:60);if(e.boss){G.shake=.8;G.flash=1}}}
  G.en=G.en.filter(e=>!e.dead)}return;
 case'g':if(NET.role!=='host'||!G||!G.P2)return;{const Q=G.P2;Q.tx=m.p[0];Q.ty=m.p[1];
  if(m.g&&mode==='play'&&!G.over){G.meter=Math.min(100,G.meter+1.5*(Q.mg||1)*m.g);G.score+=Math.round(20*G.D.mul)*m.g}
  for(const v of m.ev||[]){if(v[0]==='hit'){if(mode==='play'&&!G.over)remoteHit(v[1],v[2])}else if(v[0]==='bomb'){if(mode==='play'&&!G.over){G.meter=100;bomb(true)}}else if(v[0]==='pick')hostGotPick(v[1])}}return}};
const netTick=dt=>{if(!NET||!NET.ready||!NET.peer)return;
 if(NET.started&&performance.now()-NET.last>2500)NET.lag=1;
 if(NET.started&&performance.now()-NET.last>9000&&!NET.lost){NET.lost=1;const was=NET;NET=null;try{was.close&&was.close()}catch(e){}if(G){mode='over';bombB.classList.remove('on')}
  showOv('<div class="scr"><h2 class="big">接続が切れました</h2><p class="ctl">相方との通信が途切れました。</p><div class="row"><button class="btn" data-leave="1">タイトルへ</button></div></div>');return}
 if(!G)return;NET.tick+=dt;if(NET.tick<1/12)return;NET.tick=0;
 if(NET.role==='host')send({t:'s',p:[Math.round(G.P.x),Math.round(G.P.y),G.P.shot,G.P.home],e:G.en.map(e=>[e.id,e.k,Math.round(e.x),Math.round(e.y),Math.round(e.hp*10)/10,Math.round(e.max),Math.round((e.pt||0)*100)/100]),s:G.score,c:G.chain,m:Math.round(G.meter*10)/10,l:G.P.lives,w:G.wave,ev:NET.ev});
 else send({t:'g',p:[Math.round(G.P.x*10)/10,Math.round(G.P.y*10)/10],g:NET.g,ev:NET.ev});
 NET.ev=[];NET.g=0};
addEventListener('pagehide',()=>{if(NET)send({t:'bye'})});
'''
R("/* ---------- ランキング（Supabase） ---------- */",net+"\n/* ---------- ランキング（Supabase） ---------- */")
R(" try{draw()}catch(err){console.error(err)}};"," try{netTick(dt)}catch(err){console.error(err)}\n try{draw()}catch(err){console.error(err)}};")
R("window.KB={","window.KB={get NET(){return NET},")
open(p,'w').write(s)
print('ok')
