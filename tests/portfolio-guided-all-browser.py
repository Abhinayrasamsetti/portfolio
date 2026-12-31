"""Exact production-browser checks of the four default illustrated walkthroughs."""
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
def seek(pg,d,ms):
 d.get_by_role('slider',name='Scenario timeline').fill(str(ms))
 pg.wait_for_function("n=>Math.abs(Number(document.querySelector('.guided-product-demo').dataset.time)-n)<10",arg=ms)
def exact(d,text):return d.get_by_text(text,exact=True).count()>0
with TemporaryDirectory() as td:
 (Path(td)/'portfolio').symlink_to(root,target_is_directory=True)
 srv=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=td));threading.Thread(target=srv.serve_forever,daemon=True).start()
 base=f'http://127.0.0.1:{srv.server_port}/portfolio/'
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.environ['CHROME'],args=['--no-sandbox','--disable-dev-shm-usage'])
  for w,h,motion in [(1440,960,'no-preference'),(390,844,'reduce'),(320,568,'reduce')]:
   pg=browser.new_page(viewport={'width':w,'height':h},color_scheme='light',reduced_motion=motion,is_mobile=w<500,has_touch=w<500)
   errors=[];out=[];failed=[]
   pg.on('pageerror',lambda e:errors.append(str(e)))
   pg.on('response',lambda r:failed.append(r.url) if r.status>=400 and r.url.startswith(base) else None)
   pg.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) or r.request.url.startswith(('data:','blob:')) else (out.append(r.request.url),r.abort()))
   pg.goto(base)
   for product,variant,version in [('atlas','atlas','v6.4'),('architecture-builder','architecture','v4.7.1'),('agenthiveq','agenthiveq','v2.3.3'),('modelfluxq','modelfluxq','v2.2.1')]:
    pg.locator('#case-tab-'+product).click();panel=pg.locator('#case-panel-'+product);d=panel.locator('.guided-product-demo')
    expect(d).to_have_count(1)
    ck(d.get_attribute('data-variant')==variant and panel.locator('.project-release').count()==1 and version in panel.locator('.project-release').inner_text(),f'{w} {product} one precise release and default rich guide')
    ck(panel.locator('.product-workspace').count()==0 and d.locator('.guide-tabs [role=tab]').count()==4 and d.locator('.guide-chapters button').count()>=4,f'{w} {product} four scenarios and clickable action chapters')
    ck(pg.locator('video,#portfolio-palette,.footer-palette').count()==0 and pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),f'{w} {product} no recordings, optional theme or overflow')
    ck(pg.locator('#atlas-lab').count()==(1 if product=='atlas' else 0),f'{w} {product} Atlas-only sections correctly scoped')
    d.scroll_into_view_if_needed()
    if motion=='no-preference':
     pg.wait_for_function("document.querySelector('.guided-product-demo').dataset.active==='true'")
     a=d.locator('[data-guide-cursor] > g').last.get_attribute('transform')
     pg.wait_for_timeout(650)
     ck(d.locator('[data-guide-cursor] > g').last.get_attribute('transform')!=a,f'{w} {product} actual cursor moves')
     d.get_by_role('button',name='Pause animation').click();stamp=d.get_attribute('data-time');pg.wait_for_timeout(400)
     ck(stamp==d.get_attribute('data-time') and d.get_attribute('data-active')=='false',f'{w} {product} pause freezes exact frame')
    else:ck(d.get_attribute('data-active')=='false' and d.get_by_role('button',name='Pause animation').is_disabled(),f'{w} {product} reduced motion remains static')
    tabs=d.locator('.guide-tabs [role=tab]')
    tabs.first.focus();pg.keyboard.press('ArrowRight');ck(tabs.nth(1).get_attribute('aria-selected')=='true',f'{w} {product} keyboard scene navigation')
    for i in range(4):
     tabs.nth(i).click()
     ck(tabs.nth(i).get_attribute('aria-selected')=='true',f'{w} {product} scene {i+1} selectable')
     d.locator('.guide-chapters button').last.click()
     ck(d.locator('.guide-chapters [aria-current=step]').count()==1 and d.locator('.guide-chapters [aria-current=step]').inner_text()==d.locator('.guide-chapters button').last.inner_text(),f'{w} {product} scene {i+1} exact final chapter synchronizes')
     ck(d.get_attribute('data-active')=='false',f'{w} {product} manual seek pauses')
    if product=='atlas':
     tabs.nth(1).click();seek(pg,d,8000);ck(d.locator('[data-guide-panel=atlas-assist]').count()==1,f'{w} Atlas old rich Assist scene preserved')
     seek(pg,d,11000);ck(d.locator('[data-guide-panel=approval]').count()==1,f'{w} Atlas approval scene preserved')
    if product=='architecture-builder':
     tabs.nth(0).click();seek(pg,d,14500);ck(exact(d,'PostgreSQL'),f'{w} DiagramMint exact populated canvas')
     tabs.nth(2).click();seek(pg,d,7700);ck(d.locator('path[stroke="#00b48e"]').count()>=3,f'{w} DiagramMint moving architecture paths')
    if product=='agenthiveq':
     tabs.nth(0).click();seek(pg,d,2100);before=d.locator('[data-ai-typing]').text_content();seek(pg,d,3900);after=d.locator('[data-ai-typing]').text_content()
     ck(before!=after and 'Service issue summary' in after,f'{w} AgentHiveQ progressively typed workflow')
     seek(pg,d,11500);ck(d.locator('[data-ai-node]').count()==5 and d.locator('[data-ai-pulse]').count()>=3,f'{w} AgentHiveQ constructed graph and flowing edges')
     tabs.nth(1).click();seek(pg,d,4000);ck(exact(d,'SKILL.md') and d.get_by_text('scope: local summary only',exact=False).count()>=1,f'{w} AgentHiveQ typed reviewed skill descriptor')
     seek(pg,d,12500);ck(exact(d,'✓ Pin version 03'),f'{w} AgentHiveQ reviewed revision pinned')
     tabs.nth(2).click();seek(pg,d,9000);before=d.locator('[data-ai-pulse]').count();ck(before==3 and d.locator('[data-ai-edge=held]').count()==1,f'{w} AgentHiveQ only review path active before approval')
     seek(pg,d,12600);ck(d.locator('[data-ai-pulse]').count()==before+1 and exact(d,'✓ Sample approval recorded'),f'{w} AgentHiveQ downstream path only after approval')
     tabs.nth(3).click();seek(pg,d,13000);ck(exact(d,'✓ Trace reviewed') and exact(d,'Alternative route: skipped'),f'{w} AgentHiveQ provenance trace')
    if product=='modelfluxq':
     tabs.nth(0).click();seek(pg,d,2100);before=d.locator('[data-ai-typing]').text_content();seek(pg,d,3900);after=d.locator('[data-ai-typing]').text_content()
     ck(before!=after and 'Summarize sample telemetry.' in after,f'{w} ModelFluxQ typed sample prompt')
     seek(pg,d,9000);ck(d.locator('[data-ai-pulse]').count()==2 and d.locator('[data-ai-edge=held]').count()==1,f'{w} ModelFluxQ only eligible local route moves')
     tabs.nth(1).click();seek(pg,d,9500);ck(exact(d,'EXTERNAL · HELD') and exact(d,'Fallback: none · credentials: none'),f'{w} ModelFluxQ held policy and fallback')
     tabs.nth(2).click();seek(pg,d,7500);ck(d.locator('[data-ai-panel=sample-consent]').get_by_text('✓',exact=True).count()==0 and not exact(d,'Illustration only, not a quality score or live benchmark.'),f'{w} ModelFluxQ no comparison before consent')
     seek(pg,d,12500);ck(d.locator('[data-ai-panel=sample-consent]').get_by_text('✓',exact=True).count()==1 and exact(d,'Illustration only, not a quality score or live benchmark.'),f'{w} ModelFluxQ comparison after explicit sample consent')
     tabs.nth(3).click();seek(pg,d,13000);ck(exact(d,'72 / 100') and exact(d,'No paid fallback'),f'{w} ModelFluxQ fictional usage/trace')
    d.get_by_role('button',name='Restart scenario').click();ck(int(d.get_attribute('data-time'))<600,f'{w} {product} replay resets layout')
    if motion=='no-preference':
     # Last scene end advances and loops to first; use timeline seek then play.
     tabs.nth(3).click();max_t=int(d.get_by_role('slider').get_attribute('max'));seek(pg,d,max_t-150)
     d.get_by_role('button',name='Play animation').click();pg.wait_for_function("document.querySelector('.guided-product-demo').dataset.scene==='0'",timeout=4000)
     ck(True,f'{w} {product} automatic tour wraps last to first')
     pg.locator('#contact').scroll_into_view_if_needed();pg.wait_for_function("document.querySelector('.guided-product-demo').dataset.active==='false'")
     ck(True,f'{w} {product} offscreen animation stops')
    d.get_by_role('button',name='Expand tour').click();expanded=pg.locator('.guided-product-demo');ck(expanded.get_attribute('role')=='dialog' and expanded.get_attribute('data-expanded')=='true',f'{w} {product} expanded tour')
    pg.keyboard.press('Escape');expect(d).to_have_attribute('data-expanded','false');ck(True,f'{w} {product} Escape closes without trapping scroll')
    panel.get_by_role('button',name='Explore manually').click();ck(panel.locator('.guided-product-demo').count()==0 and panel.locator('.product-workspace').count()==1,f'{w} {product} manual mode unmounts animation')
    panel.get_by_role('button',name='Guided animation').click();ck(panel.locator('.product-workspace').count()==0 and d.get_attribute('data-scene')=='0',f'{w} {product} returning to guided resets first scene')
    ck(pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),f'{w} {product} no horizontal clipping')
   ck(not errors and not out and not failed,f'{w} zero script errors, failed local resources or external requests')
   pg.close()
  browser.close()
 srv.shutdown()
print('TOTAL',count)
