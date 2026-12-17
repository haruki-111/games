import os
D=os.path.dirname(os.path.abspath(__file__));R=os.path.join(D,'..','..')
rd=lambda f:open(os.path.join(D,f)).read()
html='''<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no">
<title>化かし鬼ごっこ</title><meta name="theme-color" content="#0b0710"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta property="og:title" content="化かし鬼ごっこ"><meta property="og:description" content="攻撃できない狐が、妖怪をだましてぶつけ合わせるアクション。">
<link rel="apple-touch-icon" href="../kitsune/icon-180.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap">
<style>
'''+rd('style.css')+'''</style></head>
<body><div id="wrap"><canvas id="cv"></canvas><button id="pz" class="btn g">II</button><div id="ov"></div></div>
<script>
'''+rd('../fuda/art.js')+rd('game.js')+rd('ui.js')+'''
try{navigator.serviceWorker&&navigator.serviceWorker.register('../sw.js').catch(()=>{})}catch(e){}
</script>
</body></html>
'''
os.makedirs(os.path.join(R,'bakashi'),exist_ok=True)
open(os.path.join(R,'bakashi','index.html'),'w').write(html)
print('bakashi/index.html',len(html))
