"""Turns preview.html (one file, every page) into the real site in out/. Usage: python3 build.py preview.html <old site folder> out"""
import re,sys,os,base64,hashlib,shutil,html
src,old,out=sys.argv[1:4]
s=open(src).read()
shutil.rmtree(out,ignore_errors=True); os.makedirs(out+'/assets')
css=re.search(r'<style>(.*?)</style>',s,re.S).group(1)
a=s.index('<script type="module">')+len('<script type="module">'); js=s[a:s.rindex('</script>')]
def one(x,y):
    global js
    assert js.count(x)==1,(js.count(x),x[:60]); js=js.replace(x,y)
names={}
def img(m):
    b=base64.b64decode(m.group(2)); h=hashlib.sha256(b).hexdigest()[:10]; f=f'/assets/{h}.{"jpg" if m.group(1)=="jpeg" else m.group(1)}'
    open(out+f,'wb').write(b); return f
pat=r'data:image/(jpeg|webp|png);base64,([A-Za-z0-9+/=]+)'
js=re.sub(pat,img,js); css=re.sub(pat,img,css)
i=js.index('wn=t=>{{'); j=js.index(',n3="modulepreload"',i); js=js[:i]+'wn=t=>t'+js[j:]
i=js.index('function bb(){'); j=js.index('Vf[D2.dataset.page||"home"];',i)
js=js[:i]+'function bb(){ee.useEffect(()=>{const r=location.hash&&document.getElementById(location.hash.slice(1));r&&r.scrollIntoView()},[]);return v.jsx(Vf[D2.dataset.page||"home"]||ag,{})}'+js[j:]
one('"ai-lab":vb,','')
def put(t,e):
    f=f'/assets/site-{hashlib.sha256(t.encode()).hexdigest()[:10]}.{e}'; open(out+f,'w').write(t); return f
J,C=put(js,'js'),put(css,'css')
P={'':('home','Ben Antwi — IT Operations Leader, Major Incident Manager & AI Manager','PMP-certified IT operations leader: global 24/7 operations, major incident management, disaster recovery, audit readiness and practical AI. Founder and CEO of Ramah Solutions, and an ordained Reverend minister.'),
'expertise/':('expertise',None,None),'experience/':('experience',None,None),'ministry/':('ministry',None,None),'about/':('about',None,None),
'ventures/':('ventures',None,'Ramah Solutions and the ventures Ben Antwi is building in the United States and Ghana: BA Bids, KepThat, BNI CAMs, Ramah AI RISE, GhanaAlert, Ayekoo and PassMate.')}
def page(path,title,desc,name):
    t=open(f'{old}/{path}').read()
    if title:
        o=re.search(r'<title>(.*?)</title>',t).group(1); t=t.replace(o,title.replace('&','&amp;'))
    if desc:
        o=re.search(r'name="description" content="([^"]*)"',t).group(1); t=t.replace(o,desc)
    t=re.sub(r'<script type="module"[^>]*></script>',f'<script type="module" crossorigin src="{J}"></script>',t)
    t=re.sub(r'<link rel="stylesheet" crossorigin[^>]*>',f'<link rel="stylesheet" crossorigin href="{C}">',t).replace('incident commander and AI builder','incident commander and AI manager').replace('incident commander and AI manager','major incident manager, AI manager and Reverend minister')
    t=t.replace('/og.jpg','/og-2.jpg').replace('<link rel="icon" href="/favicon.svg" type="image/svg+xml" />','<link rel="icon" href="/favicon.png" type="image/png" />')
    assert 'favicon.png' in t and 'og-2.jpg' in t
    assert f'data-page="{name}"' in t and J in t and C in t
    os.makedirs(os.path.dirname(f'{out}/{path}') or out,exist_ok=True); open(f'{out}/{path}','w').write(t)
for d,(n,t,x) in P.items(): page(d+'index.html',t,x,n)
page('404.html',None,None,'404')
for d,to in {'ai-lab':'/','impact':'/#results'}.items():
    os.makedirs(f'{out}/{d}'); open(f'{out}/{d}/index.html','w').write(f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Ben Antwi</title><meta name="robots" content="noindex"><link rel="canonical" href="https://benantwi.com/"><meta http-equiv="refresh" content="0; url={to}"><script>location.replace("{to}")</script></head><body><a href="{to}">Go to benantwi.com</a></body></html>\n')
for f in ['CNAME','.nojekyll','robots.txt','portrait.jpg']: shutil.copy(f'{old}/{f}',f'{out}/{f}')
for f,g in [('favicon.png','favicon.png'),('apple-touch-icon.png','apple-touch-icon.png'),('og.jpg','og-2.jpg'),('og.jpg','og.jpg')]: shutil.copy(f'{os.path.dirname(os.path.abspath(__file__))}/brand/{f}',f'{out}/{g}')
open(out+'/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>https://benantwi.com/{d}</loc></url>\n' for d in P)+'</urlset>\n')
