import os,sys
D=os.path.dirname(os.path.abspath(__file__));R=os.path.join(D,'..','..')
rd=lambda f:open(os.path.join(D,f)).read()
META={'toki':('時の狐','倒れるたびに、過去の自分が仲間になる弾幕アクション。'),'kagami':('鏡の狐','1本の指で、鏡写しの2匹の狐を同時に動かす。'),'kage':('影渡り','光と影の世界を行き来して、弾幕をすり抜けるアクション。')}
for g in (sys.argv[1:] or META):
    t,desc=META[g]
    html=f'''<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no">
<title>{t}</title><meta name="theme-color" content="#0b0710"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta property="og:title" content="{t}"><meta property="og:description" content="{desc}">
<link rel="apple-touch-icon" href="../kitsune/icon-180.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap">
<style>
'''+rd('style.css')+'''</style></head>
<body><div id="wrap"><canvas id="cv"></canvas><div id="ov"></div></div>
<script>
'''+rd('../fuda/art.js')+rd('shell.js')+rd(g+'.js')+'''
try{navigator.serviceWorker&&navigator.serviceWorker.register('../sw.js').catch(()=>{})}catch(e){}
</script>
</body></html>
'''
    os.makedirs(os.path.join(R,g),exist_ok=True)
    open(os.path.join(R,g,'index.html'),'w').write(html)
    print(g,len(html))
