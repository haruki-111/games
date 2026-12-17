"""第三幕のページ kitsune/sanmaku.html を、1人用（index.html）のコピーから作る。"""
import os
T=os.path.dirname(os.path.abspath(__file__));K=os.path.join(T,'..','kitsune')
p=os.path.join(K,'sanmaku.html');s=open(p).read()
def R(a,b,c=1):
    global s
    n=s.count(a);assert n==c,(n,a[:90]);s=s.replace(a,b)
# 非公開ページ
R('<title>狐火夜行（きつねびやこう）｜和風弾幕シューティング</title>','<title>狐火夜行 第三幕</title><meta name="robots" content="noindex">')
R('<link rel="canonical" href="https://haruki-111.github.io/games/kitsune/">\n','')
R("const RUN='kitsunebi-run-v1';","const RUN='kitsunebi-run3-v1';")
R("let TS=1,RS=1;","let TS=3,RS=1;")
# 難易度・加護・ボス
R("const DL=st=>st===2?DIFFS2:DIFFS;","const DL=st=>st===3?DIFFS3:st===2?DIFFS2:DIFFS;")
R("const UPS=()=>G&&G.st===2?UP.concat(UP2):UP;","const UPS=()=>G&&G.st===3?UP.concat(UP2,UP3):G&&G.st===2?UP.concat(UP2):UP;")
R("const newGame=(d,st,tut)=>{au();if(!tut)clearRun();document.body.classList.add('full');fsEnter();st=st===2?2:1;","const newGame=(d,st,tut)=>{au();if(!tut)clearRun();document.body.classList.add('full');fsEnter();st=st===3?3:st===2?2:1;")
R("G.picksLeft=(G.st===2&&[4,5,9,10,14].includes(G.wave))?2:1","G.picksLeft=(G.st>=2&&[4,5,9,10,14].includes(G.wave))?2:1")
R("q.push({t:2.2,k:'boss',id:n/5+(G.st===2?3:0)});","q.push({t:2.2,k:'boss',id:n/5+(G.st===3?6:G.st===2?3:0)});")
R(" if(G.st===2)for(const e of q)if(K2[e.k])e.k=K2[e.k];"," if(G.st===2)for(const e of q)if(K2[e.k])e.k=K2[e.k];\n if(G.st===3)for(const e of q)if(K2[e.k]&&R()<.5)e.k=K2[e.k];")
R("const B=BOSS[e.id],hp=B.hp*(1+(G.D.dens-1)*.5);","const B=BOSS[e.id],hp=B.hp*(1+(G.D.dens-1)*.5)*(G.st===3&&G.di===0?1:G.st===3&&G.di===2?1:1);")
R("const d=KD[e.k],hm=1+G.wave*.09,","const d=KD[e.k],hm=(1+G.wave*.09)*(G.st===3?(G.di===0?1.45:G.di===2?1.35:1.45):1),")
R("if(G.st===2&&!save.seen[e.k]){save.seen[e.k]=1;store();drawZukan()}};","if(G.st===2&&!save.seen[e.k]){save.seen[e.k]=1;store();drawZukan()}};\n/*ACT3*/")
s=s.replace("/*ACT3*/",open(os.path.join(T,'act3.js')).read())
R("\n b.cd-=dt};","\n else if(b.boss>=7)upBoss3(b,dt,x,y,T,dens);\n b.cd-=dt};")
# 動き・弾・かすり・被弾
R("const step=dt=>{G.t+=dt;","const step=dt=>{if(G.st===3)dt=act3Pre(dt);G.t+=dt;")
R("pc:P.pierce||0})}}","pc:P.pierce||0})}if(G.st===3)act3Fire(P)}")
R("  if(d<b.r*.72+pr&&P.inv<=0&&!G.tut){hit();break}","  if(G.st===3){const r3=act3Bul(b,d,dt);if(r3===1){hit();break}if(r3===2)continue}\n  if(d<b.r*.72+pr&&P.inv<=0&&!G.tut){hit();break}")
R("if(G.gs<=0){G.gs=.06;snd(1400,.03,'square',.012)}}}","if(G.gs<=0){G.gs=.06;snd(1400,.03,'square',.012)}if(G.st===3)act3Graze(b)}}")
R("let dm=s.d;","let dm=s.d*(G.P.hik&&G.meter>=100?1.3:1)*(s.r3&&e.boss?.3:1);")
R("const kill=e=>{e.dead=1;const s=Math.round(e.sc*mult()*G.D.mul);","const kill=e=>{e.dead=1;const s=Math.round(e.sc*mult()*G.D.mul*(1+.2*(G.P.kin||0)));")
R(" G.eb=G.eb.filter(b=>Math.hypot(b.x-P.x,b.y-P.y)>130);\n if(P.lives<=0)"," G.eb=G.eb.filter(b=>Math.hypot(b.x-P.x,b.y-P.y)>(P.kag?230:130));if(P.kag){P.inv+=1.2;pop(P.x,P.y-24,'陽炎','#ffb347')}\n if(P.lives<=0)")
# 描画
R("(G&&G.st===2&&mode!=='title'||mode==='title'&&TS===2?drawBg2:drawBg)(t);","document.body.classList.toggle('moon',mode==='title');if(G&&G.st===3&&mode!=='title')act3View();(G&&G.st===3&&mode!=='title'||mode==='title'?drawBg3:G&&G.st===2&&mode!=='title'?drawBg2:drawBg)(t);")
R("SPR[e.k](cx,e.t);","(G.st===3&&SPR3[e.k]||SPR[e.k])(cx,e.t);")
R(" drawP();\n"," drawP();if(G.st===3)act3Draw();\n")
R(" if(G.flash>0){cx.fillStyle=`rgba(255,240,220,${G.flash*.35})`;"," if(G.st===3)act3Over();\n if(G.flash>0){cx.fillStyle=`rgba(255,240,220,${G.flash*.35})`;")
R("txt((G.st===2?'弐・':'')+'第'+KAN[G.wave]+'夜',W-10,22,15,'#f3e9d2','right');","txt((G.st===3?'参・':G.st===2?'弐・':'')+'第'+KAN[G.wave]+'夜',W-10,22,15,'#f3e9d2','right');if(G.st===3)act3Hud();")
R("const songFor=w=>(w%5===0?3:w<5?0:w<10?1:2)+(G&&G.st===2?4:0);","const songFor=w=>(w%5===0?3:w<5?0:w<10?1:2)+(G&&G.st>=2?4:0);")
# 指の動き（画面が反転しているときは見た目どおりに動く）
R("P.x=cl(P.x+(e.clientX-drag.x)*k,8,W-8);P.y=cl(P.y+(e.clientY-drag.y)*k,24,H-14)","P.x=cl(P.x+(e.clientX-drag.x)*k*(G.ix||1),8,W-8);P.y=cl(P.y+(e.clientY-drag.y)*k*(G.iy||1),24,H-14)")
# タイトルとランキング
R("const title=()=>{document.body.classList.remove('full');fsExit();mode='title';G=null;bombB.classList.remove('on');","const title=()=>{document.body.classList.remove('full');fsExit();mode='title';G=null;bombB.classList.remove('on');if(TS===3){title3();return}")
R("const renderEnd=()=>{const el=$('rke');if(!el||!G)return;rkView=-1;","const renderEnd=()=>{const el=$('rke');if(!el||!G)return;rkView=-1;if(G.st===3){el.innerHTML='第三幕は自分だけの記録です';return}")
# 小判
R("const dKey=id=>String(id).replace(/2$/,'')","const dKey=id=>/^san\\d$/.test(String(id))?'san':String(id).replace(/2$/,'')")
R("night:{nami:1,oni:2,shura:2,mugen:3}","night:{nami:1,oni:2,shura:2,mugen:3,san:4}")
R("clr:{nami:20,oni:35,shura:50,mugen:120}","clr:{nami:20,oni:35,shura:50,mugen:120,san:200}")
R("clr2:{nami:30,oni:50,shura:70,mugen:150}","clr2:{nami:30,oni:50,shura:70,mugen:150,san:200}")
R("window.KB={SPR,BFX,SKINS,drawBombFx,loadRun,","window.KB={SPR,BFX,SKINS,drawBombFx,loadRun,step,UPS,get mode(){return mode},")
open(p,'w').write(s)
