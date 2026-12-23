import glob,base64
from playwright.sync_api import sync_playwright
import sys
logo=sys.argv[1]; b=lambda p,m:f'data:{m};base64,'+base64.b64encode(open(p,'rb').read()).decode()
F='/home/claude/fonts/node_modules/'
L=b(logo,'image/webp'); P=b('out/assets/c379563f0c.jpg','image/jpeg'); S=b(F+'@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2','font/woff2')
with sync_playwright() as p:
    br=p.chromium.launch()
    for n,px in [('apple-touch-icon.png',180),('favicon.png',96)]:
        g=br.new_page(viewport={'width':px,'height':px}); r=0 if px==180 else 20
        g.set_content(f'<body style="margin:0"><div style="width:{px}px;height:{px}px;border-radius:{r}px;background:#06140f;display:grid;place-items:center"><img src="{L}" style="width:78%"></div>'); g.wait_for_timeout(300); g.screenshot(path='brand/'+n,omit_background=True)
    g=br.new_page(viewport={'width':1200,'height':630})
    g.set_content(f'''<style>@font-face{{font-family:S;src:url({S})}}body{{margin:0;width:1200px;height:630px;background:radial-gradient(circle at 80% 30%,#0e3a2b,#06140f 60%);color:#f6f3ec;display:grid;grid-template-columns:1fr 490px;align-items:center;font-family:S}}.t{{padding-left:72px}}h1{{font-weight:400;font-size:84px;line-height:1;margin:26px 0 24px}}p{{font-size:35px;white-space:nowrap;line-height:1.25;margin:0;color:#bfe3cf}}.p{{width:430px;height:510px;border-radius:28px;object-fit:cover;object-position:50% 30%}}</style><div class="t"><img src="{L}" style="height:74px"><h1>Benjamin Antwi</h1><p>IT operations leader. Major incident manager.<br>AI manager. Reverend minister.</p></div><img class="p" src="{P}">'''); g.wait_for_timeout(500); g.screenshot(path='brand/og.jpg',type='jpeg',quality=88)
