import os,re
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kitsune')
p=os.path.join(K,'versus.html');s=open(p).read()
def R(a,b,c=1):
    global s
    n=s.count(a);assert n==c,(n,a[:80]);s=s.replace(a,b)
# 加護選びの制限時間（10秒）
R("const openUp=(re,second)=>{mode='up';","const openUp=(re,second)=>{mode='up';if(NET)VS.upT=10;")
R("const netTick=dt=>{if(!NET||!NET.ready||!NET.peer||!G||VS.done)return;","""const netTick=dt=>{if(!NET||!NET.ready||!NET.peer||!G||VS.done)return;
 if(mode==='up'&&VS.upT!=null){VS.upT-=dt;let el=document.getElementById('upt');if(!el){const sc=ov.querySelector('.scr');if(sc){sc.insertAdjacentHTML('afterbegin','<p class="ctl" id="upt" style="color:#ff8a70;font-weight:700;font-size:15px"></p>');el=document.getElementById('upt')}}
  if(el)el.textContent='あと'+Math.max(0,Math.ceil(VS.upT))+'秒で自動で選ばれます';
  if(VS.upT<=0){VS.upT=null;const bs=[...ov.querySelectorAll('[data-u]')];if(bs.length)bs[Math.floor(Math.random()*bs.length)].click()}}""")
R("<p>相手より先に第十五夜を越えても勝ちです。加護はそれぞれ自分で選び、選んでいる間も相手のゲームは進みます。</p>","<p>相手より先に第十五夜を越えても勝ちです。加護はそれぞれ自分で選びます。選べる時間は10秒で、過ぎると3枚からランダムに選ばれます。選んでいる間も相手のゲームは進みます。</p>")
# 勝利数ランキング
R("mode=win?'clear':'over';bombB.classList.remove('on');if(win){save.vsw=(save.vsw||0)+1;achGet('vswin')}store();",
  "mode=win?'clear':'over';bombB.classList.remove('on');if(win){save.vsw=(save.vsw||0)+1;achGet('vswin')}store();vsReport(win);")
R("if(live){save.vsw=(save.vsw||0)+1;store()}","if(live){save.vsw=(save.vsw||0)+1;store();vsReport(true)}")
R("const vsEnd=(win,reason,mine)=>{","""const vsReport=win=>{if(!save.name||!save.pid)return;rpc('kitsune_vs_result',{p_player:save.pid,p_name:save.name,p_win:!!win}).catch(()=>{})};
const vsRank=async()=>{const head=b=>`<div class="scr rk-scr"><h2 class="big">勝利数ランキング</h2>${b}<div class="row"><button class="btn g" data-leave="1">もどる</button></div></div>`;
 showOv(head('<p class="rkm">読み込み中…</p>'));let body;
 try{const r=await rpc('kitsune_vs_top',{p_player:save.pid})||[];
  body=r.length?`<ol class="rk">${r.map(x=>`<li class="${x.me?'me':''}"><span class="p">${esc(x.rank)}</span><span class="nm">${esc(x.name)}<small>${esc(x.games)}戦・勝率${x.games?Math.round(x.wins/x.games*100):0}%</small></span><span class="s">${esc(x.wins)}勝</span></li>`).join('')}</ol>`:'<p class="rkm">まだ記録がありません。最初の勝者になろう。</p>'}
 catch(e){body='<p class="rkm">ランキングを読み込めませんでした。電波のよいところでもう一度開いてください。</p>'}
 if(mode==='title'&&ov.querySelector('.rk-scr'))showOv(head(body))};
const vsEnd=(win,reason,mine)=>{""")
R("""<p class="ctl" style="margin-top:16px"><a href="./" style="color:var(--jade)">ひとりで遊ぶ</a>　<a href="coop.html" style="color:var(--jade)">ふたりで協力</a></p></div>`)};""",
  """<div class="row"><button class="btn g" data-vrank="1">勝利数ランキング</button></div>
 <p class="ctl" style="margin-top:16px"><a href="./" style="color:var(--jade)">ひとりで遊ぶ</a>　<a href="coop.html" style="color:var(--jade)">ふたりで協力</a></p></div>`)};""")
R(" else if(b.dataset.leave)title();"," else if(b.dataset.leave)title();\n else if(b.dataset.vrank)vsRank();")
R("<p>相手より先に第十五夜を越えても勝ちです。","<p>勝つと、勝利数ランキングに載ります（勝った数と勝率）。相手より先に第十五夜を越えても勝ちです。")
open(p,'w').write(s)
