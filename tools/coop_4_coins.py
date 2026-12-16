import os
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kitsune')
p=os.path.join(K,'coop.html');s=open(p).read()
def R(a,b,c=1):
    global s
    n=s.count(a);assert n==c,(n,a[:80]);s=s.replace(a,b)
# クリアで小判（ふたりとも、1試合1回だけ）
R("const coopEnd=(win,sc,wv)=>{if(!G)return;G.win=!!win;","const coopEnd=(win,sc,wv)=>{if(!G)return;G.win=!!win;const cg=win&&!G.coinGot?clearCoin(G.D.id):0;if(cg){G.coinGot=1;addCoin(cg)}")
R("<div class=\"sc\">${fmt(G.score)}</div>\n <div class=\"stats\"><span>難易度<b>${stn(G)}</b>","<div class=\"sc\">${fmt(G.score)}</div>${coinLine(cg)}\n <div class=\"stats\"><span>難易度<b>${stn(G)}</b>")
open(p,'w').write(s)
