import os
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kitsune')
p=os.path.join(K,'versus.html');s=open(p).read()
def R(a,b,c=1):
    global s
    n=s.count(a);assert n==c,(n,a[:80]);s=s.replace(a,b)
# 勝ったら小判10枚
R("if(win){save.vsw=(save.vsw||0)+1;achGet('vswin')}store();","if(win){save.vsw=(save.vsw||0)+1;achGet('vswin')}const cg=payCoin([[win?'勝ち':'参加',win?CN.vsWin:CN.vsLose]]);store();")
R("<p class=\"ctl\">${esc(reason)}</p>","<p class=\"ctl\">${esc(reason)}</p>${coinLine(cg)}")
open(p,'w').write(s)
