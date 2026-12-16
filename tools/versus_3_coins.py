import os
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kitsune')
p=os.path.join(K,'versus.html');s=open(p).read()
def R(a,b,c=1):
    global s
    n=s.count(a);assert n==c,(n,a[:80]);s=s.replace(a,b)
# 勝ったら小判10枚
R("if(win){save.vsw=(save.vsw||0)+1;achGet('vswin')}store();","if(win){save.vsw=(save.vsw||0)+1;achGet('vswin');addCoin(10)}store();")
R("<p class=\"ctl\">${esc(reason)}</p>","<p class=\"ctl\">${esc(reason)}</p>${win?coinLine(10):''}")
open(p,'w').write(s)
