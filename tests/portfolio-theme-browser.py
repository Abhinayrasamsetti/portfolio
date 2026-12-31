"""Regression: original light/dark retained, no optional palette, consistent project surface, dynamic year."""
from playwright.sync_api import sync_playwright,expect
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial
from tempfile import TemporaryDirectory
import os,threading,re
root=Path(__file__).resolve().parents[1]/'dist'
count=0
def ck(value,label):
 global count
 assert value,label
 count+=1;print('PASS',label,flush=True)
def contrast(fg,bg):
 def lum(s):
  v=[float(x)/255 for x in re.findall(r'[\d.]+',s)[:3]]
  return sum(c*k for c,k in zip([(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in v],[.2126,.7152,.0722]))
 a,b=sorted([lum(fg),lum(bg)],reverse=True);return (a+.05)/(b+.05)
with TemporaryDirectory() as td:
 (Path(td)/'portfolio').symlink_to(root,target_is_directory=True)
 srv=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=td));threading.Thread(target=srv.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{srv.server_port}/portfolio/'
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.environ['CHROME'],args=['--no-sandbox'])
  for w,h in [(1440,900),(390,844),(320,568)]:
   ctx=b.new_context(viewport={'width':w,'height':h},color_scheme='dark',reduced_motion='reduce');p=ctx.new_page();errors=[]
   p.on('pageerror',lambda e:errors.append(str(e)));p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) or r.request.url.startswith(('data:','blob:')) else r.abort())
   year_edge=__import__('datetime').datetime(2026,12,31,23,59,57)
   p.clock.install(time=year_edge-__import__('datetime').timedelta(minutes=1))
   p.clock.pause_at(year_edge)
   p.goto(url);p.wait_for_function("document.documentElement.dataset.theme==='dark'")
   ck('© 2026' in p.locator('.footer-meta').inner_text(),f'{w} year at first open')
   p.clock.fast_forward(4000);expect(p.locator('.footer-meta')).to_contain_text('© 2027');ck(True,f'{w} year boundary refresh without reload')
   ck(p.locator('#portfolio-palette,.footer-palette').count()==0 and p.evaluate("!document.documentElement.hasAttribute('data-palette')"),f'{w} monochrome UI/state removed')
   for theme in ['dark','light']:
    if theme=='light':
     p.locator('.nav button[aria-label*="theme" i],.nav button[aria-label*="light" i],.nav button[aria-label*="dark" i]').first.click();p.wait_for_function("document.documentElement.dataset.theme==='light'")
    properties=[]
    for id in ['atlas','architecture-builder','agenthiveq','modelfluxq']:
     p.locator('#case-tab-'+id).click();panel=p.locator('#case-panel-'+id+' .independent-project')
     css=panel.evaluate("e=>({bg:getComputedStyle(e).backgroundColor,fg:getComputedStyle(e).color,border:getComputedStyle(e).borderColor,heading:getComputedStyle(e.querySelector('h3')).fontSize,padding:getComputedStyle(e).padding})")
     properties.append(css)
     ck(contrast(css['fg'],css['bg'])>=4.5 and p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),f'{w} {theme} {id} readable without overflow')
    ck(all(x==properties[0] for x in properties),f'{w} {theme} four outer styles identical')
   p.reload();p.wait_for_function("document.documentElement.dataset.theme==='light'")
   ck(p.evaluate("localStorage.getItem('portfolio-theme')==='light'"),f'{w} original brightness persists')
   ck('© 2027' in p.locator('.footer-meta').inner_text(),f'{w} fresh 2027 date correct')
   ck(not errors,f'{w} no browser errors');ctx.close()
  b.close()
 srv.shutdown()
print('TOTAL',count)
