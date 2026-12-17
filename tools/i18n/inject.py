"""狐火夜行の英語辞書（tools/i18n/kitsune_en_*.tsv）を kitsune/index.html に埋めこむ。
build.py から自動で呼ばれる。訳を足すときは tsv に「日本語<TAB>英語」を1行足すだけ。
{0} などは、その部分に何が入ってもよい（中身もできるだけ訳される）。"""
import os,glob,json,re
T=os.path.dirname(os.path.abspath(__file__));K=os.path.join(T,'..','..','kitsune')
x={};t=[]
for f in sorted(glob.glob(os.path.join(T,'kitsune_en_*.tsv'))):
    for ln in open(f,encoding='utf8').read().split('\n'):
        if not ln.strip() or '\t' not in ln:continue
        ja,en=ln.split('\t',1);en='' if en=='∅' else en
        if re.search(r'\{\d+\}',ja):t.append([ja,en])
        else:x[ja]=en
p=os.path.join(K,'index.html');s=open(p,encoding='utf8').read()
a=s.index('/*I18N*/');b=s.index('/*I18N-END*/')
s=s[:a]+'/*I18N*/'+json.dumps({'x':x,'t':t},ensure_ascii=False,separators=(',',':'))+s[b:]
open(p,'w',encoding='utf8').write(s)
print('英語辞書',len(x)+len(t),'件')
