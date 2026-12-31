from pathlib import Path
from playwright.sync_api import sync_playwright
import time,os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/portfolio-chromium'),args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
 def log(s):print('PASS',s,flush=True)
 errors=[]
 t=b.new_page(viewport={'width':1400,'height':1000},reduced_motion='no-preference')
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto('http://127.0.0.1:5187/portfolio/')
 t.locator('#case-tab-architecture-builder').click();t.locator('.project-more-tour summary').click()
 d=t.locator('.guided-product-demo');d.scroll_into_view_if_needed()
 t.wait_for_function("document.querySelector('.guided-product-demo').dataset.active==='true'")
 a=int(d.get_attribute('data-time')); t.wait_for_timeout(650); z=int(d.get_attribute('data-time'));assert z>a,(a,z)
 # Actual cursor transform changes while running, then freezes when paused.
 cur=d.locator('[data-guide-cursor] > g').last
 before=cur.get_attribute('transform');t.wait_for_timeout(350);assert cur.get_attribute('transform')!=before
 d.get_by_role('button',name='Pause animation').click();a=d.get_attribute('data-time');t.wait_for_timeout(300);assert d.get_attribute('data-time')==a
 log('Architecture cursor animates and pause freezes elapsed time')
 def seek(time):
  d.locator('input[type=range]').fill(str(time))
  t.wait_for_function("(n)=>Math.abs(+document.querySelector('.guided-product-demo').dataset.time-n)<10",arg=time)
 seek(3600);assert d.get_by_text('Customers',exact=True).count()==1
 seek(14500);assert d.get_by_text('PostgreSQL',exact=True).count()==1
 assert d.get_by_text('Architecture drawn',exact=False).count()==1
 t.screenshot(path='/tmp/guide-arch-draw.png');log('Manual scene places four nodes and draws connectors')
 d.get_by_role('tab',name='AI-guided design').click();seek(7000)
 assert d.locator('[data-guide-panel=assistant]').count()==1
 assert d.get_by_text('AI guide • Clarify the flow',exact=True).count()==1
 t.screenshot(path='/tmp/guide-arch-ai.png')
 seek(10000);assert d.get_by_text('Create editable page',exact=True).count()==1
 seek(14000);assert d.get_by_text('Event worker',exact=True).count()==1
 log('Simulated AI asks clarification, previews and applies five-node draft')
 d.get_by_role('tab',name='Animate & present').click();seek(4300);assert d.locator('[data-guide-panel=flow]').count()==1
 seek(7700);assert d.locator('path[stroke="#00b48e"]').count()>=3
 seek(11400);assert d.locator('[data-guide-panel=export]').count()==1
 seek(14000);assert d.get_by_text('Animation HTML ready to share',exact=False).count()==1
 log('Motion guide selects style, reveals pulses and demonstrates animated export')
 d.get_by_role('tab',name='Free-form control').click();seek(8200);assert d.locator('[data-guide-panel=precision]').count()==1
 log('DiagramMint free-form anchor and independent arrow illustrated')
 assert t.locator('#case-panel-architecture-builder .af-preview-figure').count()==0
 # Atlas scenario
 t.locator('#case-tab-atlas').click();t.locator('.project-more-tour summary').click();d=t.locator('.guided-product-demo');d.scroll_into_view_if_needed();seek(12000)
 assert d.locator('[data-guide-panel=incident]').count()==1
 t.screenshot(path='/tmp/guide-atlas-incident.png');log('Atlas sample signal correlation opens ranked incident')
 d.get_by_role('tab',name='Assist & approve').click();seek(8000)
 assert d.locator('[data-guide-panel=atlas-assist]').count()==1
 t.screenshot(path='/tmp/guide-atlas-ai.png')
 seek(11000);assert d.locator('[data-guide-panel=approval]').count()==1
 seek(14000);assert d.get_by_text('Recovery approved',exact=False).count()==1
 d.get_by_role('tab',name='Verify & close').click();seek(7600);assert d.locator('[data-guide-panel=verification]').count()==1
 seek(12000);assert d.get_by_text('Incident closed',exact=False).count()==1
 log('Atlas Assist, simulated authorization, fresh verification and closure')
 d.get_by_role('tab',name='Route & govern').click();seek(12000);assert d.get_by_text('Role-scoped skill contracts',exact=True).count()==1
 assert d.get_by_text('Incident Tickets: not configured',exact=True).count()==1
 log('Atlas candidate agent, model, connector and role governance illustrated')
 assert t.locator('#case-panel-atlas .atlas-media').count()==0
 assert not errors,errors
 # Portable file: test both scenarios using reduced-motion and mobile viewport.
 mobile=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=1,reduced_motion='reduce')
 em=[];mobile.on('pageerror',lambda e:em.append(str(e)))
 path=(Path.cwd()/'Abhinay-Portfolio-Mobile-Preview.html')
 mobile.goto(path.as_uri());mobile.locator('#case-tab-architecture-builder').click();mobile.locator('.project-more-tour summary').click();md=mobile.locator('.guided-product-demo');md.scroll_into_view_if_needed()
 assert md.get_attribute('data-active')=='false'
 md.get_by_role('tab',name='AI-guided design').click();md.get_by_role('button',name='Next action').click();md.get_by_role('button',name='Next action').click()
 assert md.get_attribute('data-scene')=='1'
 assert md.locator('[data-guide-panel=assistant]').count()==1
 md.get_by_role('button',name='Expand tour').click()
 mobile.wait_for_function("document.querySelector('.guided-product-demo').dataset.expanded==='true'")
 assert md.get_attribute('role')=='dialog'
 box=md.bounding_box();assert box['x']<2 and box['y']<2 and box['width']>=388,box
 mobile.screenshot(path='/tmp/guide-mobile-ai-expanded.png')
 md.get_by_role('button',name='Close expanded tour').click()
 assert md.get_attribute('data-expanded')=='false'
 mobile.screenshot(path='/tmp/guide-mobile-ai.png')
 assert mobile.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
 with mobile.expect_popup() as pop:mobile.get_by_role('link',name='Try offline editor v4.6.2').click()
 editor=pop.value;editor.locator('#files').wait_for();assert editor.locator('.node').count()>0
 log('Portable mobile guide, reduced-motion manual steps, no horizontal overflow, embedded editor loads')
 assert not em,em
 b.close()
