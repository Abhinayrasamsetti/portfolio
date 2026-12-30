"""Browser regression: full résumé-derived responsibility points and compact disclosure.
Usage: build portfolio, then CHROME=/path/to/chromium python tests/portfolio-career-responsibilities-browser.py
No remote AI or connector calls.
"""
from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import os, threading, tempfile
root=Path(tempfile.mkdtemp())
(root/'portfolio').symlink_to(Path(__file__).resolve().parents[1]/'dist', target_is_directory=True)
srv=ThreadingHTTPServer(('127.0.0.1',0), partial(SimpleHTTPRequestHandler,directory=root))
threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{srv.server_port}/portfolio/'
count=0
def ck(v,desc):
 global count
 assert v,desc
 count+=1
 print('PASS',desc,flush=True)
roles=[
 ('Implementation Architect',14,3,['5+ enterprise engagements','IRUN and BlueVerse Tech','MCP Servers','OpenSearch-backed RAG','CMDB topology','assignment-group and assignee','Ansible AWX','review boards','60%+','Spotlight Awards']),
 ('ServiceNow Administrator',6,2,['900+ active users','20–30 requirements','Client Scripts','OAuth 2.0','MID Server','validate behavior']),
 ('Infrastructure Engineer',13,3,['950+','99.9%','2,000 users','L2/L3','SCCM','BigFix','Qualys','OS hardening','Selenium','one hour','1–2 hours','200–300 Linux servers','beta/product tester']),
 ('Associate Software Engineer',2,1,['structured enterprise infrastructure training','High Availability / Disaster Recovery'])
]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w,h in [(1440,900),(390,844),(320,568)]:
  pg=b.new_page(viewport={'width':w,'height':h},is_mobile=w<500,has_touch=w<500,reduced_motion='reduce')
  errors=[];remote=[]
  pg.on('pageerror',lambda e:errors.append(str(e)))
  pg.route('**/*',lambda route:route.continue_() if route.request.url.startswith(url) or route.request.url.startswith('data:') else (remote.append(route.request.url),route.abort()))
  pg.goto(url+'#career')
  ck(pg.locator('#career h2').inner_text()=='Impact over time.',f'{w} existing dashboard')
  ck(pg.locator('.career-role').count()==4,f'{w} four roles')
  total=0
  for name,n,groups,phrases in roles:
   pg.get_by_role('button',name=name,exact=False).first.click()
   detail=pg.locator('.career-responsibilities')
   ck(not detail.evaluate('e=>e.open'),f'{w} {name} starts collapsed')
   ck(detail.locator('summary').inner_text().endswith(f'{n} points'),f'{w} {name} count label')
   detail.locator('summary').focus()
   detail.locator('summary').press('Enter')
   ck(detail.evaluate('e=>e.open'),f'{w} {name} keyboard expansion')
   ck(detail.locator('li').count()==n,f'{w} {name} all {n} points')
   ck(detail.locator('.career-responsibility-group').count()==groups,f'{w} {name} thematic groups')
   body=detail.inner_text()
   for phrase in phrases:ck(phrase in body,f'{w} {name} coverage: {phrase}')
   ck(pg.locator('#career-role-detail h3').inner_text() in [name,'Automation Infrastructure Engineer'],f'{w} correct title')
   ck(pg.locator('#career-role-detail').get_by_text('Documented impact',exact=True).is_visible(),f'{w} impact preserved')
   ck(pg.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),f'{w} no horizontal overflow')
   total+=n
   if w in (1440,390) and name=='Implementation Architect':
    detail.locator('summary').scroll_into_view_if_needed();pg.screenshot(path=f'/tmp/portfolio-career-{w}.png')
   detail.locator('summary').press('Space')
   ck(not detail.evaluate('e=>e.open'),f'{w} {name} keyboard collapse')
  ck(total==35,f'{w} 35 résumé points total')
  # Earlier fixes retained
  pg.get_by_role('button',name='Certifications',exact=True).first.click()
  ck(pg.locator('.career-record').count()==5,f'{w} credentials preserved')
  pg.get_by_role('button',name='Career timeline',exact=True).click()
  ck(pg.locator('.career-role').count()==4,f'{w} career view switch')
  pg.locator('.pa-launcher').click()
  pg.locator('#pa-modal-input').fill('What is your experience?');pg.locator('#pa-modal-input').press('Enter')
  pg.wait_for_timeout(220)
  ck('Implementation Architect' in pg.locator('#pa-modal-log .pa-guide').last.inner_text(),f'{w} local chat retained')
  ck(pg.locator('#pa-modal-log').bounding_box()['height']>=145,f'{w} output area retained')
  ck(pg.locator('#pa-modal-input').bounding_box()['y']+pg.locator('#pa-modal-input').bounding_box()['height']<=h+1,f'{w} composer visible')
  pg.get_by_role('button',name='Close chat').click()
  pg.locator('.recruiter-toggle').click()
  ck(pg.locator('.recruiter-issuer').count()==5,f'{w} recruiter issuer fix retained')
  ck(not errors,f'{w} no JS errors')
  ck(not remote,f'{w} no external requests')
  pg.close()
 b.close()
 print('TOTAL',count)
srv.shutdown()
