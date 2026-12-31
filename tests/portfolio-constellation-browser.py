"""Exact live-entry browser test of the four direct navigation nodes and retained destinations."""
from playwright.sync_api import sync_playwright,expect
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from tempfile import TemporaryDirectory
import os,threading
root=Path(__file__).resolve().parents[1]/'dist'
count=0
def ck(v,msg):
 global count
 assert v,msg
 count+=1;print('PASS',msg,flush=True)
with TemporaryDirectory() as td:
 (Path(td)/'portfolio').symlink_to(root,target_is_directory=True)
 srv=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=td));threading.Thread(target=srv.serve_forever,daemon=True).start()
 base=f'http://127.0.0.1:{srv.server_port}/portfolio/'
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.environ['CHROME'],args=['--no-sandbox','--disable-dev-shm-usage'])
  for w,h,motion in [(1440,960,'no-preference'),(390,844,'reduce'),(320,568,'reduce')]:
   pg=browser.new_page(viewport={'width':w,'height':h},color_scheme='light',reduced_motion=motion,is_mobile=w<500,has_touch=w<500)
   errs=[];out=[];bad=[]
   pg.on('pageerror',lambda e:errs.append(str(e)))
   pg.on('response',lambda r:bad.append(r.url) if r.status>=400 and r.url.startswith(base) else None)
   pg.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) or r.request.url.startswith(('data:','blob:')) else (out.append(r.request.url),r.abort()))
   pg.goto(base)
   card=pg.locator('.constellation-v2');nodes=card.locator('.constellation-product-links a');dest=card.locator('.constellation-destinations a');paths=card.locator('.orbit-product-lines > g')
   ck(nodes.count()==dest.count()==paths.count()==4,f'{w} four direct product paths plus four existing destinations')
   ck(len(set(paths.evaluate_all("els=>els.map(e=>getComputedStyle(e.querySelector('.orbit-product-track')).stroke)")))==4,f'{w} four differentiated path colors')
   for i in range(4):
    r=nodes.nth(i).bounding_box()
    ck(r['width']>=80 and r['height']>=48,f'{w} product node {i+1} legible touch target')
    for j in range(i+1,4):
     z=nodes.nth(j).bounding_box()
     ck(not(r['x']<z['x']+z['width'] and r['x']+r['width']>z['x'] and r['y']<z['y']+z['height'] and r['y']+r['height']>z['y']),f'{w} nodes {i+1}/{j+1} unobstructed')
   card.scroll_into_view_if_needed()
   if motion=='no-preference':
    pg.wait_for_function("document.querySelector('.constellation-v2').dataset.orbitActive==='true'")
    pulse=card.locator('.orbit-product-pulse').first;first=pulse.evaluate('e=>getComputedStyle(e).strokeDashoffset');pg.wait_for_timeout(250);ck(first!=pulse.evaluate('e=>getComputedStyle(e).strokeDashoffset'),f'{w} colored path pulses genuinely travel')
    pg.get_by_role('checkbox',name='Pause motion').click() if pg.get_by_role('checkbox',name='Pause motion').count() else pg.get_by_role('button',name='Pause motion').click()
    ck(card.get_attribute('data-orbit-active')=='false' and pulse.evaluate('e=>getComputedStyle(e).animationName')=='none',f'{w} global pause disables orbital motion')
    pg.get_by_role('button',name='Resume motion').click();card.scroll_into_view_if_needed()
   else:ck(card.get_attribute('data-orbit-active')=='false' and card.locator('.orbit-product-pulse').first.evaluate('e=>getComputedStyle(e).animationName')=='none',f'{w} reduced motion static')
   keys=['atlas','diagrammint','agenthiveq','modelfluxq'];ids=['atlas','architecture-builder','agenthiveq','modelfluxq']
   for i,(key,ident) in enumerate(zip(keys,ids)):
    n=nodes.nth(i);n.focus();ck(card.get_attribute('data-highlight')==key and paths.nth(i).get_attribute('data-highlighted')=='true',f'{w} keyboard focus highlights exact {key} path')
    n.press('Enter');expect(pg.locator('#case-tab-'+ident)).to_have_attribute('aria-selected','true')
    ck(pg.locator('#case-panel-'+ident+' .guided-product-demo').is_visible() and pg.locator('#atlas-lab').count()==(1 if key=='atlas' else 0),f'{w} direct {key} opens its guided project')
    if motion=='no-preference':pg.wait_for_function("document.querySelector('.constellation-v2').dataset.orbitActive==='false'")
    pg.locator('#top').scroll_into_view_if_needed()
   for name,target in [('Selected Work','#projects'),('Atlas lab','#atlas-lab'),('Architecture','#architecture'),('Career impact','#career')]:
    link=card.locator('.constellation-destinations').get_by_role('link',name=name,exact=False)
    link.click();expect(pg.locator(target)).to_be_visible()
    ck(pg.evaluate('location.hash')==target,f'{w} retained {name} navigation')
    if target in ['#atlas-lab','#architecture']:ck(pg.locator('#case-tab-atlas').get_attribute('aria-selected')=='true',f'{w} {name} restores Atlas selection')
    pg.locator('#top').scroll_into_view_if_needed()
   ck(pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),f'{w} no horizontal overflow')
   ck(not errs and not out and not bad,f'{w} zero browser/local/external network errors')
   pg.close()
  browser.close()
 srv.shutdown()
print('TOTAL',count)
