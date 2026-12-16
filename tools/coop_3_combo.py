import os,re
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kitsune')
p=os.path.join(K,'coop.html');s=open(p).read()
def R(a,b,c=1):
    global s
    n=s.count(a);assert n==c,(n,a[:80]);s=s.replace(a,b)
# 加護選びの合図に夜の番号をのせる
R("if(NET&&NET.role==='host'&&!re&&!second)NET.ev.push(['up']);","if(NET&&NET.role==='host'&&!re&&!second)NET.ev.push(['up',G.wave]);")
R(" case'up':if(mode==='play'){G.eb=[];openUp()}break;"," case'up':if(mode==='play'){if(v[1])G.wave=v[1];G.eb=[];openUp()}break;")
# 合体結界
R("cancel(true);G.flash=.8;G.ring=0;G.ringAt=remote===true&&G.P2?G.P2:G.P;",
  "cancel(true);G.flash=.8;G.ring=0;G.ringAt=remote===true&&G.P2?G.P2:G.P;\n if(NET&&NET.role==='host'&&G.P2&&G.P2.on&&Math.hypot(G.P.x-G.P2.x,G.P.y-G.P2.y)<48){G.combo=1;G.P.inv=Math.max(G.P.inv,3);const bb=Math.round(5000*G.D.mul);G.score+=bb;pop(W/2,H*.4+30,'+'+bb,'#f2c14e');G.shake=.6;NET.ev.push(['combo']);achGet('combo');snd(330,1,'sawtooth',.06,990)}")
R(" case'up':"," case'combo':G.combo=1;if(G.ring==null){G.ring=0;G.ringAt=G.P}G.P.inv=Math.max(G.P.inv,3);G.shake=.6;achGet('combo');snd(330,1,'sawtooth',.06,990);break;\n case'up':")
R("txt(G.meter>=100?'結界 準備よし':'霊力'","if(G.P2&&G.P2.on&&G.meter>=100&&!G.over){const near=Math.hypot(G.P.x-G.P2.x,G.P.y-G.P2.y)<48;txt(near?'重なっている！今なら合体結界':'2匹を重ねて結界で合体技',W/2,H-30,11,near?'#f2c14e':'#b5a690','center')}\n txt(G.meter>=100?'結界 準備よし':'霊力'")
R("<li><span>共</span><div><b>命と霊力はふたりで共有</b><p>どちらかが被弾すると共有の命が減ります。結界はどちらが使っても画面の弾が全部消えます。加護はそれぞれ自分で選びます。</p></div></li>",
  "<li><span>共</span><div><b>命と霊力はふたりで共有</b><p>どちらかが被弾すると共有の命が減ります。結界はどちらが使っても画面の弾が全部消えます。加護はそれぞれ自分で選びます。</p></div></li>\n    <li><span>合</span><div><b>合体結界</b><p>2匹の狐を重ねた状態で結界を使うと「合体結界」。敵へのダメージが3倍になり、ボーナス点も入ります。霊力が満タンのときは、画面の下に合図が出ます。</p></div></li>")
open(p,'w').write(s)
