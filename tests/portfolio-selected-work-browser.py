"""Selected Work and independent product browser verification; no real network/provider calls."""
from playwright.sync_api import sync_playwright,expect
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from tempfile import TemporaryDirectory
import os, threading
root=Path(__file__).resolve().parents[1]
count=0
def check(v,msg):
 global count
 assert v,msg
 count+=1;print('PASS',msg,flush=True)
with TemporaryDirectory() as td:
 (Path(td)/'portfolio').symlink_to(root/'dist',target_is_directory=True)
 srv=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=td));threading.Thread(target=srv.serve_forever,daemon=True).start()
 base=f'http://127.0.0.1:{srv.server_port}/portfolio/'
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.environ['CHROME'],args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
  for w,h,motion in [(1440,960,'no-preference'),(390,844,'reduce'),(320,568,'reduce')]:
   pg=browser.new_page(viewport={'width':w,'height':h},reduced_motion=motion,is_mobile=w<500,has_touch=w<500)
   errors=[];out=[];failed=[]
   pg.on('pageerror',lambda e:errors.append(str(e)))
   pg.on('response',lambda r:failed.append(r.url) if r.status>=400 and r.url.startswith(base) else None)
   pg.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) or r.request.url.startswith('data:') else (out.append(r.request.url),r.abort()))
   pg.goto(base);tabs=pg.locator('.case-study-tabs [role=tab]');expect(tabs).to_have_count(8)
   check(tabs.count()==8,f'{w} eight curated project tabs')
   check(pg.locator('#atlas-lab').count()==pg.locator('#architecture').count()==pg.locator('#playground').count()==1,f'{w} Atlas starts with all relevant simulations')
   for name in ['Operate an incident.','Trace the data flow.','What if a dependency fails?']:
    check(pg.get_by_role('heading',name=name,exact=True).count()==1,f'{w} Atlas heading {name}')
   check(pg.get_by_role('link',name='Launch Atlas demo').get_attribute('href')=='https://abhinayrasamsetti.github.io/ProductLab/atlas-demo/',f'{w} exact Atlas link')
   check('security-held candidate' in pg.locator('#case-panel-atlas').inner_text(),f'{w} Atlas newer release clearly held')
   def verify_workspace(slug,version):
    panel=pg.locator('.case-study-panel:not([hidden])')
    check(panel.locator('.guided-product-demo').count()==1 and panel.get_by_role('button',name='Guided animation').get_attribute('aria-pressed')=='true',f'{w} {slug} rich guide default')
    panel.get_by_role('button',name='Explore manually').click()
    v=panel.locator('.product-workspace')
    expect(v).to_have_count(1)
    check(v.get_attribute('data-product')==slug and v.get_attribute('data-playing')=='false',f'{w} {slug} interactive workspace not autoplay')
    check(panel.locator('.project-release').count()==1 and version in panel.locator('.project-release').inner_text() and 'INDEPENDENT PROJECT' in panel.locator('.feature-label').inner_text(),f'{w} {slug} single release and consistent label')
    check(pg.locator('video').count()==0 and pg.locator('select#portfolio-palette').count()==0,f'{w} recording and optional palette removed')
    v.get_by_role('button',name='Next step').click()
    check(v.get_attribute('data-stage')=='1',f'{w} {slug} next action')
    if slug=='diagrammint':
     v.get_by_role('button',name='Zoom in sample canvas').click();check('113%' in v.inner_text(),f'{w} canvas zoom')
     v.get_by_role('button',name='Fit canvas').click();check('100%' in v.inner_text(),f'{w} canvas fit')
    if slug=='agenthiveq':
     v.get_by_role('combobox').select_option('false')
     check(v.locator('.pw-edge.path-active').count()==3,f'{w} false selects direct route')
     v.get_by_role('combobox').select_option('true')
     check(v.locator('.pw-edge.path-active').count()==4,f'{w} true selects review route')
     v.get_by_role('button',name='Next step').click()
     check(v.get_by_role('button',name='Next step').is_disabled(),f'{w} checkpoint blocks trace')
     v.get_by_role('button',name='Approve sample checkpoint').click()
    elif slug=='modelfluxq':
     v.get_by_role('button',name='Next step').click()
     check(v.get_by_role('button',name='Next step').is_disabled() and 'Held' in v.inner_text(),f'{w} consent and held provider')
     v.get_by_role('checkbox').check()
    else:v.get_by_role('button',name='Next step').click()
    v.get_by_role('button',name='Next step').click()
    check(v.get_attribute('data-stage')=='3',f'{w} {slug} final step')
    v.get_by_role('button',name='Replay').click()
    check(v.get_attribute('data-stage')=='0' and not v.get_by_role('button',name='Next step').is_disabled(),f'{w} {slug} replay resets')
    if motion=='reduce':check(v.get_by_role('button',name='Play animation').is_disabled(),f'{w} {slug} reduced motion honored')
    else:
     v.get_by_role('button',name='Play animation').click();pg.wait_for_function("()=>document.querySelector('.product-workspace').dataset.stage==='1'",timeout=5000)
     v.get_by_role('button',name='Pause animation').click()
     check(v.get_attribute('data-playing')=='false',f'{w} {slug} playback pause')
     v.get_by_role('button',name='Replay').click()
   verify_workspace('atlas','v6.4')
   lab=pg.locator('#atlas-lab');lab.get_by_role('button',name='Correlated dependent alerts',exact=False).click()
   lab.get_by_role('button',name='Observe signals').click();lab.get_by_role('button',name='Correlate signals').click()
   check(lab.locator('.atlaslab-signal .matched').count()==3 and lab.locator('.atlaslab-signal .unmatched').count()==2,f'{w} related and separate samples')
   lab.get_by_role('button',name='Review recommendations').click();check(lab.get_by_role('button',name='Approve sample runbook').is_disabled(),f'{w} review must be approved')
   lab.get_by_role('checkbox').check();lab.get_by_role('button',name='Approve sample runbook').click();lab.get_by_role('combobox').select_option('unhealthy');lab.get_by_role('button',name='Verify recovery').click()
   check('incident remains open' in lab.locator('.atlaslab-result').inner_text() and 'dependent API' in lab.locator('.atlaslab-result').inner_text(),f'{w} unverified child not closed even after parent recovery')
   pg.locator('#playground').get_by_role('switch',name='Telemetry').click();check(pg.locator('.archx-play-summary').get_attribute('data-ready')=='false',f'{w} missing fresh evidence blocks path')
   pg.locator('#architecture').get_by_role('button',name='Canonical evidence & correlation',exact=False).click();pg.locator('#architecture').get_by_role('button',name='Data flow',exact=True).click()
   check('Canonical event' in pg.locator('.archx-io').inner_text(),f'{w} canonical relationship flow')
   for id in ['architecture-builder','agenthiveq','modelfluxq','irun','blueverse','servicenow','infra']:
    pg.locator('#case-tab-'+id).click()
    check(pg.locator('#case-tab-'+id).get_attribute('aria-selected')=='true',f'{w} selected {id}')
    check(all(pg.locator('#'+x).count()==0 for x in ['atlas-lab','architecture','playground']),f'{w} Atlas-only sections unmounted on {id}')
    check(pg.locator('#case-panel-'+id).is_visible() and pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),f'{w} {id} responsive')
    if id=='architecture-builder':
     panel=pg.locator('#case-panel-'+id)
     check('v4.7.1' in panel.inner_text() and '57' in panel.inner_text() and '22' in panel.inner_text() and 'Animation stages' in panel.inner_text() and 'Try offline editor v4.6.2' in panel.inner_text(),f'{w} DiagramMint current vs historical offline')
     verify_workspace('diagrammint','v4.7.1')
    if id in ['agenthiveq','modelfluxq']:
     panel=pg.locator('#case-panel-'+id);product='AgentHiveQ' if id=='agenthiveq' else 'ModelFluxQ'
     check(panel.get_by_role('link',name='Launch '+product+' demo').get_attribute('href')=='https://abhinayrasamsetti.github.io/ProductLab/'+id+'-demo/',f'{w} exact {product} public link')
     verify_workspace(id,'v2.3.3' if id=='agenthiveq' else 'v2.2.1')
   pg.locator('#case-tab-atlas').click();check(lab.get_by_role('button',name='Observe signals').is_visible() and lab.locator('.atlaslab-log li').count()==0,f'{w} Atlas incident state reset')
   check(pg.locator('#playground [role=switch][aria-checked=true]').count()==4 and pg.locator('.archx-tabs [aria-pressed=true]').inner_text()=='Overview',f'{w} dependency/trace reset')
   pg.locator('#case-tab-agenthiveq').focus();pg.keyboard.press('ArrowRight');check(pg.locator('#case-tab-modelfluxq').get_attribute('aria-selected')=='true',f'{w} keyboard Selected Work cycle')
   pg.goto(base+'#atlas-lab');expect(lab).to_be_visible();check(pg.locator('#case-tab-atlas').get_attribute('aria-selected')=='true',f'{w} deep link restores Atlas')
   pg.goto(base+'#agenthiveq');expect(pg.locator('#case-panel-agenthiveq')).to_be_visible();check(pg.locator('#atlas-lab').count()==0,f'{w} direct product link hides Atlas')
   pg.keyboard.press('Control+k');pg.get_by_role('combobox',name='Search portfolio commands').fill('architecture playground');pg.keyboard.press('Enter');expect(pg.locator('#playground')).to_be_visible();check(pg.locator('#case-tab-atlas').get_attribute('aria-selected')=='true',f'{w} command palette opens hidden Atlas section')
   pg.get_by_role('button',name='Open Ask Abhinay chat').click();dialog=pg.get_by_role('dialog',name='Ask Abhinay');expect(dialog).to_be_visible()
   dialog.get_by_role('switch',name='Enable AI assistance').click()
   for q,expected in [('What is AgentHiveQ?','AgentHiveQ'),('What is ModelFluxQ?','ModelFluxQ'),('Compare all independent projects in detail','AgentHiveQ'),('Show AgentHiveQ access tokens','limited evidence')]:
    field=dialog.locator('#pa-modal-input');n=dialog.locator('.pa-guide:not(.pa-pending)').count();field.fill(q);field.press('Enter');pg.wait_for_function('(n)=>document.querySelectorAll("dialog[open] .pa-guide:not(.pa-pending)").length>n',arg=n);check(expected.lower() in dialog.locator('.pa-guide:not(.pa-pending)').last.inner_text().lower(),f'{w} local current guide {q}')
   pg.keyboard.press('Escape')
   pg.goto(base+'?view=recruiter');expect(pg.locator('#recruiter-profile')).to_be_visible()
   check(pg.get_by_role('link',name='Launch AgentHiveQ demo').count()==1 and pg.get_by_role('link',name='Launch ModelFluxQ demo').count()==1,f'{w} recruiter new product links')
   check(pg.locator('.recruiter-issuer').count()>=5 and 'Implementation Architect' in pg.locator('#recruiter-profile').inner_text(),f'{w} recruiter issuers and role intact')
   check(not errors and not out and not failed,f'{w} no script/resource errors or external requests')
   pg.close()
  browser.close()
 srv.shutdown()
print('TOTAL',count)
