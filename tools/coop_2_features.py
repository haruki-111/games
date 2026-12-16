import os,re
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kitsune')
p=os.path.join(K,'coop.html')
s=open(p).read()
def R(a,b,c=1):
    global s
    n=s.count(a)
    assert n==c,(n,a[:80])
    s=s.replace(a,b)

# ---------- difficulty (about 2.2x of solo) ----------
R("const KAN=['','一'","/* ふたりプレイは1人用の約2.2倍の難しさ（弾の速さ×1.2、弾の数×1.53） */\nfor(const d of DIFFS.concat(DIFFS2)){d.spd*=1.2;d.dens*=1.53}\nconst KAN=['','一'")

# ---------- names + pair ranking ----------
R('<div class="dif"><button data-host="1">','<p class="ctl" style="margin:0 0 6px">あなたの名前（ランキングに出ます）</p><div class="f2" style="margin-bottom:12px"><input id="pn" maxlength="12" value="${esc(save.name||\'\')}" placeholder="なまえ" autocomplete="nickname" style="letter-spacing:0;font-size:18px"></div>\n <div class="dif"><button data-host="1">')
R('<p class="ctl" style="margin-top:16px"><a href="./" style="color:var(--jade)">ひとりで遊ぶ</a></p></div>`)};','<div class="row"><button class="btn g" data-crank="1">ふたりランキング</button></div>\n <p class="ctl" style="margin-top:16px"><a href="./" style="color:var(--jade)">ひとりで遊ぶ</a></p></div>`)};')
R("else if(b.dataset.host)netJoin(String(1000+Math.floor(R()*9000)),'host');","else if(b.dataset.host){if(needName())netJoin(String(1000+Math.floor(R()*9000)),'host')}\n else if(b.dataset.crank){RS=1;coopRank(0)}\n else if(b.dataset.crank2){RS=G?G.st:1;coopRank(+b.dataset.crank2)}\n else if(b.dataset.crt)coopRank(+b.dataset.crt);\n else if(b.dataset.cback){if(mode==='title')title();else if(G&&G.endHtml)showOv(G.endHtml)}")
R("else if(b.dataset.join){const c=","else if(b.dataset.join){if(!needName())return;const c=")
R("send({t:'hello',k:curSkin().id})","send({t:'hello',k:curSkin().id,n:save.name,pid:save.pid})")
R("if(!NET.peer){NET.peer=m.f;NET.pskin=m.k;snd(660,.2,'triangle',.05,990)}send({t:'welcome',k:curSkin().id,to:m.f});","if(!NET.peer){NET.peer=m.f;NET.pskin=m.k;NET.pname=String(m.n||'相方').slice(0,12);NET.ppid=m.pid;snd(660,.2,'triangle',.05,990)}send({t:'welcome',k:curSkin().id,n:save.name,to:m.f});")
R("if(!NET.peer){NET.peer=m.f;NET.pskin=m.k;clearInterval(NET.hello);","if(!NET.peer){NET.peer=m.f;NET.pskin=m.k;NET.pname=String(m.n||'相方').slice(0,12);clearInterval(NET.hello);")
R("txt('相方',Q.x,Q.y+34,10,'#b5a690','center')","txt((NET&&NET.pname)||'相方',Q.x,Q.y+34,10,'#b5a690','center')")
R(""" ${NET&&NET.role==='host'?`<div class="row"><button class="btn" data-again""",""" <div class="rke" id="rke">${NET&&NET.role==='host'?'':'ランキングの記録を待っています…'}</div>
 ${NET&&NET.role==='host'?`<div class="row"><button class="btn" data-again""")
R("""<div class="row"><button class="btn g" data-leave="1">部屋を出る</button></div></div>`);
 snd(win?520:200,1,'triangle',.06,win?1040:80)};""","""<div class="row"><button class="btn g" data-crank2="${G.di}">ランキング</button><button class="btn g" data-leave="1">部屋を出る</button></div></div>`);
 snd(win?520:200,1,'triangle',.06,win?1040:80);G.endHtml=ov.innerHTML;if(win)achGet('coop');if(NET&&NET.role==='host')coopSubmit()};
const needName=()=>{const i=$('pn'),v=((i&&i.value)||'').trim().slice(0,12);if(!v){if(i)i.focus();return false}save.name=v;store();return true};
const setRke=h=>{const el=$('rke');if(el)el.innerHTML=h;if(G&&ov.querySelector('#rke'))G.endHtml=ov.innerHTML};
const stn=g=>(g.st===2?'第二幕・':'')+g.D.name;
const coopSubmit=async()=>{const g=G,n=NET;if(!g||!n||!n.ppid||!n.pname||!save.name){setRke('ランキングには記録されませんでした');return}setRke('ランキングに記録しています…');
 try{await rpc('kitsune_coop_submit',{p_a:save.pid,p_b:n.ppid,p_diff:g.D.id,p_na:save.name,p_nb:n.pname,p_score:Math.round(g.score),p_wave:cl(g.wave,1,5),p_clear:!!g.win});
  const m=await rpc('kitsune_coop_myrank',{p_diff:g.D.id,p_a:save.pid,p_b:n.ppid}),r=m&&m[0];
  if(G!==g)return;if(r){setRke(`ふたりの${esc(stn(g))}の最高記録は <b>${esc(r.rank)}位</b> / ${esc(r.total)}組`);if(NET)NET.ev.push(['rk',r.rank,r.total])}else setRke('ランキングに記録しました')}
 catch(e){if(G!==g)return;const bad=String(e.message).includes('bad_name');setRke(bad?'名前が使えないため、ランキングに記録できませんでした':'ランキングに記録できませんでした');if(NET)NET.ev.push(['rk',0,bad?1:0])}};
const coopRank=async i=>{rkView=i;const head=body=>`<div class="scr rk-scr"><h2 class="big">ふたりランキング</h2><div class="tabs">${[1,2].map(k=>`<button data-crst="${k}" class="${RS===k?'on':''}">${k===1?'第一幕':'第二幕'}</button>`).join('')}</div><div class="tabs">${DL(RS).map((x,j)=>x.hide?'':`<button data-crt="${j}" class="${j===i?'on':''}">${x.name}</button>`).join('')}</div>${body}<div class="row"><button class="btn g" data-cback="1">もどる</button></div></div>`;
 showOv(head('<p class="rkm">読み込み中…</p>'));let body;
 try{const r=await rpc('kitsune_coop_top',{p_diff:DL(RS)[i].id,p_player:save.pid})||[];
  body=r.length?`<ol class="rk">${r.map(x=>`<li class="${x.me?'me':''}"><span class="p">${esc(x.rank)}</span><span class="nm">${esc(x.name1)} ＆ ${esc(x.name2)}<small>${x.cleared?'<b style="color:#58e6c0">クリア</b>':'第'+KAN[cl(+x.wave||1,1,15)]+'夜まで'}</small></span><span class="s">${esc((+x.score).toLocaleString())}</span></li>`).join('')}</ol>`:'<p class="rkm">まだ記録がありません。最初のふたりになろう。</p>'}
 catch(e){body='<p class="rkm">ランキングを読み込めませんでした。電波のよいところでもう一度開いてください。</p>'}
 if(rkView===i&&ov.querySelector('.rk-scr'))showOv(head(body))};""")
R(" case'end':coopEnd(!!v[1],v[2],v[3]);break}};"," case'end':coopEnd(!!v[1],v[2],v[3]);break;\n case'rk':setRke(v[1]?`ふたりの${esc(stn(G))}の最高記録は <b>${esc(v[1])}位</b> / ${esc(v[2])}組`:v[2]?'名前が使えないため、ランキングに記録できませんでした':'ランキングに記録できませんでした');break}};")
R("const coopEnd=(win,sc,wv)=>{if(!G)return;","const coopEnd=(win,sc,wv)=>{if(!G)return;G.win=!!win;")
R("<div class=\"stats\"><span>難易度<b>${G.D.name}</b></span>","<div class=\"stats\"><span>難易度<b>${stn(G)}</b></span>")

# ---------- pause ----------
R("const pause=re=>{if(NET)return;","const pause=re=>{if(NET){coopPause(true,true);return}")
R("else if(mode==='pause'){mode='play';hideOv()}","else if(mode==='pause'){if(NET)coopPause(false,true);else{mode='play';hideOv()}}",3)
R(" else if(b.dataset.resume){mode='play';hideOv()}"," else if(b.dataset.resume){if(NET)coopPause(false,true);else{mode='play';hideOv()}}")
R("const waitOv=","""const coopPause=(on,me)=>{if(!G||!NET)return;
 if(on){if(mode!=='play'||G.over)return;mode='pause';NET.paused=1;showOv(`<div class="scr"><h2 class="big">一時停止</h2><p class="ctl">${me?'ふたりとも止まっています':esc(NET.pname||'相方')+'が一時停止しました'}</p><div class="row"><button class="btn" data-resume="1">再開</button></div><div class="row"><button class="btn g" data-leave="1">部屋を出る</button></div></div>`)}
 else{if(mode!=='pause')return;mode='play';NET.paused=0;NET.last=performance.now();hideOv()}
 if(me)send({t:'pz',on:on?1:0})};
const waitOv=""")
R(" case'full':"," case'pz':coopPause(!!m.on,false);return;\n case'full':")
R("if(NET.started&&performance.now()-NET.last>2500)NET.lag=1;","if(NET.paused)NET.last=performance.now();if(NET.started&&performance.now()-NET.last>2500)NET.lag=1;")

# ---------- stage 2 in coop ----------
R("const coopStart=d=>{if(!NET||NET.role!=='host'||!NET.peer)return;send({t:'start',d,k:curSkin().id});newGame(d)};",
  "const coopStart=d=>{if(!NET||NET.role!=='host'||!NET.peer)return;if(TS===2&&!st2Ok())TS=1;send({t:'start',d,st:TS,k:curSkin().id});newGame(d,TS)};")
R("case'start':if(NET.role!=='guest')return;if(m.k)NET.pskin=m.k;newGameGuest(m.d);return;","case'start':if(NET.role!=='guest')return;if(m.k)NET.pskin=m.k;newGameGuest(m.d,m.st);return;")
R("const newGameGuest=d=>{au();document.body.classList.add('full');fsEnter();const D=DIFFS[d]||DIFFS[0];\n G={D,di:d,wave:0,",
  "const newGameGuest=(d,st)=>{au();document.body.classList.add('full');fsEnter();st=st===2?2:1;const D=DL(st)[d]||DL(st)[0];\n G={D,di:d,st,wave:0,")
a=s.index("const pickUp=id=>{");b=s.index("const guestWave=",a)
s=s[:a]+r'''const pickUp=id=>{const u=UPS().find(x=>x.id===id);if(!u||!G)return;
 if(!(NET&&u.id==='life'))u.f(G.P);G.P.lv[u.id]=(G.P.lv[u.id]||0)+1;G.P.inv=1.5;save.ups=save.ups||[];if(!save.ups.includes(u.id)){save.ups.push(u.id);store()}
 if(!NET)return nextWave();
 const more=(G.picksLeft||1)>1;if(more){G.picksLeft--;G.picks=null}
 if(NET.role==='guest'){NET.ev.push(['pick',id,more?0:1]);if(more)openUp(false,true);else waitOv('待っています','相方が加護を選ぶのを待っています…',false);return}
 if(u.id==='life')G.P.lives=Math.min(9,G.P.lives+1);if(more){openUp(false,true);return}G.hostPicked=1;tryNext()};
const tryNext=()=>{if(G.hostPicked&&G.guestPicked){G.hostPicked=G.guestPicked=0;nextWave()}else waitOv('待っています','相方が加護を選ぶのを待っています…',false)};
const hostGotPick=(id,last)=>{if(!G||!G.P2)return;const u=UPS().find(x=>x.id===id);if(!u)return;
 if(id==='life')G.P.lives=Math.min(9,G.P.lives+1);else u.f(G.P2);G.P2.lv[id]=(G.P2.lv[id]||0)+1;if(last){G.guestPicked=1;if(G.hostPicked)tryNext()}};
'''+s[b:]
R("else if(v[0]==='pick')hostGotPick(v[1])","else if(v[0]==='pick')hostGotPick(v[1],v[2]!==0)")
R("const guestWave=n=>{if(!G)return;G.wave=n;","const guestWave=n=>{if(!G)return;G.wave=n;G.P.shield=G.P.gofu||0;G.picksLeft=null;G.second=false;")
a=s.index("const chooseDiff=()=>{");b=s.index("const coopStart=",a)
s=s[:a]+r'''const chooseDiff=()=>{const lk=!st2Ok();if(TS===2&&lk)TS=1;showOv(`<div class="scr"><h2 class="big">相方が来た！</h2><p class="ctl">幕と難易度を選ぶと、ふたり同時に始まります</p>
 <div class="tabs" style="margin:0 0 10px"><button data-cst="1" class="${TS===1?'on':''}">第一幕</button><button data-cst="2" class="${TS===2?'on':''}" ${lk?'disabled':''}>第二幕${lk?' 🔒':''}</button></div>
 ${lk?'<p class="ctl" style="margin:-4px 0 10px">第二幕は、部屋を作った人が1人用で解放すると選べます</p>':''}
 <div class="dif">${DL(TS).map((d,i)=>d.hide?'':`<button data-d="${i}"><span class="n">${d.name}</span><span><b>${['ナミ','オニ','シュラ','ムゲン'][i]}</b><small>1人用の約2.2倍の難しさ・ふたりで命${d.lives+1}</small></span><span></span></button>`).join('')}</div>
 <div class="row"><button class="btn g" data-leave="1">部屋を出る</button></div></div>`)};
'''+s[b:]
R("<p>ふたりで第五夜のボス「大提灯」を倒せばクリア。ふたりで撃つぶん、敵は1.5倍かたくなっています。</p>",
  "<p>部屋を作った人が第一幕か第二幕を選べます（第二幕は、その人が1人用で解放していると選べます）。どちらも第五夜のボスを倒せばクリア。弾の速さは1.2倍、数は約1.5倍で、1人用の同じ難易度の約2.2倍の難しさです。敵も1.5倍かたくなっています。</p></div></li>\n    <li><span>順</span><div><b>ふたりランキング</b><p>ゲームが終わると、ふたりの名前の組で記録されます。幕と難易度ごとに、一番いい記録だけが残ります。</p>")
R('<p class="tips" style="margin-top:16px;padding:0">アプリを切り替えたり画面を消したりすると、通信が止まって相方との接続が切れることがあります。','<p class="tips" style="margin-top:16px;padding:0">右上の一時停止ボタンで、ふたり同時に止まります。どちらが押しても再開できます。アプリを切り替えると自動で一時停止しますが、長く離れると接続が切れることがあります。')
R("'ふたりで第五夜を越えた！'","'ふたりで'+(G.st===2?'第二幕の':'')+'第五夜を越えた！'")
open(p,'w').write(s)
print('extra ok')
