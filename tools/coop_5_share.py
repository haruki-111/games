import os
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kitsune')
p=os.path.join(K,'coop.html');s=open(p).read()
def R(a,b,c=1):
    global s
    n=s.count(a);assert n==c,(n,a[:80]);s=s.replace(a,b)
# 結果をシェア（協力）
R(" mode=win?'clear':'over';bombB.classList.remove('on');\n showOv(`<div class=\"scr\"><h2 class=\"big\" style=\"color:${win?'#58e6c0':'#e8402a'}\">${win?'夜明け':'力尽きた…'}</h2><p class=\"ctl\">${win?'ふたりで'",
  " mode=win?'clear':'over';bombB.classList.remove('on');SHR={m:'coop',dn:G.D.name,st:G.st,sc:G.score,wv:G.wave,win:!!win,me:save.name||'',pt:NET&&NET.pname||''};\n showOv(`<div class=\"scr\"><h2 class=\"big\" style=\"color:${win?'#58e6c0':'#e8402a'}\">${win?'夜明け':'力尽きた…'}</h2><p class=\"ctl\">${win?'ふたりで'")
R(" <div class=\"rke\" id=\"rke\">${NET&&NET.role==='host'?'':'ランキングの記録を待っています…'}</div>"," <button class=\"btn shb\" data-share=\"1\">結果をシェア</button><div class=\"rke\" id=\"rke\">${NET&&NET.role==='host'?'':'ランキングの記録を待っています…'}</div>")
open(p,'w').write(s)
