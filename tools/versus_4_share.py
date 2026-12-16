import os
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kitsune')
p=os.path.join(K,'versus.html');s=open(p).read()
def R(a,b,c=1):
    global s
    n=s.count(a);assert n==c,(n,a[:80]);s=s.replace(a,b)
# 結果をシェア（対戦）
R("store();vsReport(win);","store();vsReport(win);SHR={m:'vs',dn:G.D.name,st:G.st||1,sc:G.score,wv:G.wave,win:!!win,me:save.name||'',pt:NET&&NET.pname||''};")
R("<span>通算<b>${save.vsw||0}勝</b></span></div>","<span>通算<b>${save.vsw||0}勝</b></span></div>\n <button class=\"btn shb\" data-share=\"1\">結果をシェア</button>")
open(p,'w').write(s)
