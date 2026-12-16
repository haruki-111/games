import os
D=os.path.dirname(os.path.abspath(__file__));R=os.path.join(D,'..','..')
rd=lambda f:open(os.path.join(D,f)).read()
html='''<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>狐札（きつねふだ）</title>
<meta name="theme-color" content="#120d14"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta property="og:title" content="狐札（きつねふだ）"><meta property="og:description" content="札で百鬼を祓う、和風カードバトル。">
<link rel="apple-touch-icon" href="../kitsune/icon-180.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap">
<style>
'''+rd('style.css')+'''</style></head>
<body><div id="app"></div><div id="tip"></div>
<script>
'''+rd('logic.js').split("if(typeof module!=='undefined')")[0]+rd('art.js')+rd('ui.js')+'''
try{navigator.serviceWorker&&navigator.serviceWorker.register('../sw.js').catch(()=>{})}catch(e){}
</script>
</body></html>
'''
os.makedirs(os.path.join(R,'fuda'),exist_ok=True)
open(os.path.join(R,'fuda','index.html'),'w').write(html)
print('fuda/index.html を作りました',len(html))
