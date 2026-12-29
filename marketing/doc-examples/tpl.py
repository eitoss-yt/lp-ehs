import sys
items=[
 dict(k='bpa', chip='BPA規制｜食品接触材', t1='BPA規制の適合宣言書', t2='必須6項目の書き方', t3='日英の記入例付き', s='規則 (EU) 2024/3190 の宣言書を、記入例で解説', pills=['資料 8ページ','日英記入例'],
      btag='EU BPA REGULATION ｜ DECLARATION', bh1='BPAを使っていなくても、', bh2a='', bh2='宣言書は', bh2b='必要です。', bsub='必須6項目の解説と<b>日英の記入例</b>を1冊に', bpills=['2026年12月版','必須6項目','日英記入例'], circle=('6','必須項目','附属書III'), btn='記入例を<br>ダウンロード →'),
 dict(k='bat', chip='EU電池規則｜適合宣言書', t1='EU電池規則の', t2='適合宣言書の書き方', t3='附属書IXの8項目と記入例', s='型式・適用規格・署名欄を、日英の記入例で解説', pills=['資料 8ページ','電池パスポート対応表'],
      btag='EU BATTERY REGULATION ｜ DECLARATION', bh1='EU電池規則の適合宣言書、', bh2a='', bh2='型式・規格・署名欄は', bh2b='大丈夫？', bsub='<b>日英の記入例</b>と電池パスポートの入力準備を1冊に', bpills=['2026年12月版','必須8項目','日英記入例'], circle=('8','必須項目','附属書IX'), btn='記入例を<br>ダウンロード →'),
 dict(k='mach', chip='EU機械規則｜適合宣言書', t1='EU機械規則の適合宣言書', t2='どこまで直す？', t3='新旧対照と記入例', s='2027年1月20日の適用に向けた更新ガイド', pills=['資料 8ページ','新旧対照表'],
      btag='EU MACHINERY REGULATION ｜ DECLARATION', bh1='EU機械規則、2027年1月に適用。', bh2a='', bh2='宣言書は', bh2b='直しましたか。', bsub='<b>新旧対照表</b>・修正ポイント・日英の記入例を1冊に', bpills=['2026年12月版','新旧対照表','日英記入例'], circle=('2027','1.20','適用開始'), btn='更新ガイドを<br>ダウンロード →'),
]
FONT='font-family:"Noto Sans JP","Noto Sans CJK JP",sans-serif'
for it in items:
    k=it['k']
    eye=f'''<!doctype html><html><head><meta charset="utf-8"><style>
html,body{{margin:0;width:1280px;height:720px;overflow:hidden;{FONT}}}
body{{position:relative;background:linear-gradient(120deg,#f3f8f9 0%,#e6f1f3 55%,#d9ebee 100%)}}
.grid{{position:absolute;inset:0;background-image:linear-gradient(rgba(16,104,120,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(16,104,120,.07) 1px,transparent 1px);background-size:32px 32px}}
.blob{{position:absolute;right:-170px;top:-80px;width:690px;height:880px;border-radius:50%;background:radial-gradient(circle at 40% 45%,#2f97ad 0%,#0b4e5b 72%)}}
.l{{position:absolute;left:72px;top:96px;width:640px}}
.chip{{display:inline-block;background:#0b4e5b;color:#fff;font-weight:700;font-size:22px;letter-spacing:.04em;padding:8px 20px;border-radius:999px}}
.t{{margin-top:28px;color:#0b4e5b;font-weight:900;font-size:52px;line-height:1.34;white-space:nowrap}}
.t .b{{color:#1f7f92}}
.s{{margin-top:24px;font-size:23px;font-weight:700;color:#374151}}
.pills{{display:flex;gap:12px;margin-top:22px}}
.pills div{{background:#fff;color:#0b4e5b;font-weight:700;font-size:20px;padding:8px 18px;border-radius:12px;box-shadow:0 3px 10px rgba(11,78,91,.12)}}
img{{position:absolute;box-shadow:0 22px 48px rgba(4,30,36,.45),0 3px 8px rgba(4,30,36,.25)}}
.p{{left:930px;top:140px;width:310px;transform:rotate(6deg)}}
.c{{left:740px;top:70px;width:360px;outline:4px solid #fff}}
.free{{position:absolute;left:650px;top:548px;width:118px;height:118px;border-radius:50%;background:#e8a13d;color:#fff;font-weight:900;font-size:24px;line-height:1.25;display:flex;align-items:center;justify-content:center;text-align:center;box-shadow:0 10px 24px rgba(0,0,0,.25)}}
</style></head><body><div class="grid"></div><div class="blob"></div>
<div class="l"><div class="chip">{it['chip']}</div>
<div class="t">{it['t1']}<br>{it['t2']}<br><span class="b">{it['t3']}</span></div>
<div class="s">{it['s']}</div>
<div class="pills">{''.join(f'<div>{p}</div>' for p in it['pills'])}</div></div>
<img class="p" src="{k}-inner.png"><img class="c" src="{k}-cover.png"><div class="free">無料<br>資料</div></body></html>'''
    open(f'{k}-eye.html','w').write(eye)
    c=it['circle']
    bn=f'''<!doctype html><html><head><meta charset="utf-8"><style>
html,body{{margin:0;width:1080px;height:300px;overflow:hidden;{FONT}}}
body{{position:relative;background:linear-gradient(110deg,#f6fafb 0%,#e8f2f4 100%)}}
.circ{{position:absolute;left:34px;top:84px;width:132px;height:132px;border-radius:50%;background:#fff;border:2px solid #c9dce1;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#0e4b5a}}
.circ b{{font-size:{30 if len(c[0])>2 else 40}px;font-weight:900;line-height:1}} .circ span{{font-size:14px;font-weight:700;margin-top:6px}} .circ i{{font-style:normal;font-size:13px;margin-top:2px;color:#3a4a51}}
.l{{position:absolute;left:184px;top:40px;width:470px}}
.tag{{font-size:13px;font-weight:700;letter-spacing:.12em;color:#1f7f92}}
.h{{margin-top:12px;font-size:26px;font-weight:900;line-height:1.38;color:#0e4b5a;white-space:nowrap}} .h em{{font-style:normal;color:#1f7f92}}
.sub{{margin-top:12px;font-size:17px;color:#3a4a51}} .sub b{{color:#1f7f92}}
.pills{{display:flex;gap:10px;margin-top:14px}} .pills div{{background:#fff;border:1.5px solid #c9dce1;border-radius:999px;padding:6px 16px;font-size:15px;font-weight:700;color:#0e4b5a}}
.pg2{{position:absolute;left:684px;top:46px;width:160px;box-shadow:0 8px 20px rgba(0,0,0,.18)}}
.pg1{{position:absolute;left:642px;top:32px;width:164px;box-shadow:0 10px 24px rgba(0,0,0,.22)}}
.free{{position:absolute;left:600px;top:196px;width:56px;height:56px;border-radius:50%;background:#a8834a;color:#fff;font-weight:900;font-size:16px;display:flex;align-items:center;justify-content:center}}
.btn{{position:absolute;right:34px;top:94px;width:200px;height:112px;border-radius:16px;background:#1f7f92;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}}
.btn small{{font-size:14px;opacity:.9}} .btn b{{font-size:21px;line-height:1.35;margin-top:4px}}
</style></head><body>
<div class="circ"><b>{c[0]}</b><span>{c[1]}</span><i>{c[2]}</i></div>
<div class="l"><div class="tag">{it['btag']}</div>
<div class="h">{it['bh1']}<br><em>{it['bh2']}</em>{it['bh2b']}</div>
<div class="sub">{it['bsub']}</div>
<div class="pills">{''.join(f'<div>{p}</div>' for p in it['bpills'])}</div></div>
<img class="pg2" src="{k}-inner.png"><img class="pg1" src="{k}-cover.png"><div class="free">無料</div>
<div class="btn"><small>全8ページ・PDF</small><b>{it['btn']}</b></div>
</body></html>'''
    open(f'{k}-bnr.html','w').write(bn)
