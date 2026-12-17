"""狐火夜行の「ふたりで協力」「送り合い対戦」のページを、1人用（kitsune/index.html）から作り直す。

ゲームを直すときは kitsune/index.html だけを直して、このスクリプトを実行する:
    python3 tools/build.py
すると kitsune/coop.html と kitsune/versus.html が自動で作り直される。
（coop.html / versus.html を直接編集しないこと。次のビルドで上書きされる）
"""
import os,shutil,subprocess,sys
T=os.path.dirname(os.path.abspath(__file__))
K=os.path.join(T,'..','kitsune')
def run(name):
    r=subprocess.run([sys.executable,os.path.join(T,name)],capture_output=True,text=True)
    if r.returncode:
        print(r.stdout,r.stderr);raise SystemExit('失敗: '+name)
shutil.copy(os.path.join(K,'index.html'),os.path.join(K,'coop.html'))
for n in ['coop_1_base.py','coop_2_features.py','coop_3_combo.py','coop_4_coins.py','coop_5_share.py']:run(n)
for n in ['versus_1_base.py','versus_2_features.py','versus_3_coins.py','versus_4_share.py']:run(n)
shutil.copy(os.path.join(K,'index.html'),os.path.join(K,'sanmaku.html'))
run('act3_1_base.py')
print('coop.html・versus.html・sanmaku.html（第三幕）を作り直しました')
