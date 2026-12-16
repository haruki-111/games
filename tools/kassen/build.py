import os
D=os.path.dirname(os.path.abspath(__file__));R=os.path.join(D,'..','..')
rd=lambda f:open(os.path.join(D,f)).read()
strip=lambda s:'\n'.join(l for l in s.split('\n') if not l.startswith("if(typeof module"))
art=rd('../fuda/art.js')
html='''<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no">
<title>百鬼合戦</title><meta name="theme-color" content="#120d14"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta property="og:title" content="百鬼合戦"><meta property="og:description" content="妖怪を呼び出して城を落とし合う、リアルタイム対戦。">
<link rel="apple-touch-icon" href="../kitsune/icon-180.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700;900&display=swap">
<style>
'''+rd('style.css')+'''</style></head>
<body>
<div id="game"><div id="top"><button class="mini" data-menu="1">≡</button><div id="cr"></div><div id="tm">3:00</div><span style="width:44px"></span></div>
<div id="cvw"><canvas id="cv"></canvas></div>
<div id="bottom"><div id="mb"><span id="mn">5</span><div id="mf"></div></div><div id="hand"></div></div></div>
<div id="emo"></div><div id="bn"></div><div id="fl"></div><div id="menu"></div><div id="ui"></div>
<script src="../kitsune/supabase.js"></script>
<script>
'''+strip(rd('sim.js'))+strip(rd('ai.js'))+art+rd('ui.js')+rd('net.js')+'''
title();
try{navigator.serviceWorker&&navigator.serviceWorker.register('../sw.js').catch(()=>{})}catch(e){}
</script>
</body></html>
'''
os.makedirs(os.path.join(R,'kassen'),exist_ok=True)
open(os.path.join(R,'kassen','index.html'),'w').write(html)
print('kassen/index.html を作りました',len(html))
