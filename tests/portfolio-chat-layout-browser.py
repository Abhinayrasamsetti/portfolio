from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
import threading,tempfile,os
# Build with VITE_PORTFOLIO_GEMINI_PROXY_URL set to a permitted public or mock URL.
# The intercepted ReadableStream is synthetic. No Gemini API call is made.
root=Path(tempfile.mkdtemp());(root/'portfolio').symlink_to((Path(__file__).resolve().parents[1]/'dist').resolve(),target_is_directory=True)
srv=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=root));threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{srv.server_port}/portfolio/'
count=0
def ck(v,desc):
 global count
 assert v,desc
 count+=1;print('PASS',desc,flush=True)
def box_inside(p,sel):
 r=p.locator(sel).bounding_box();return r is not None and r['y']>=-1 and r['y']+r['height']<=p.viewport_size['height']+1
def message_start(p,log):
 return p.locator(log).evaluate('e=>{const a=e.querySelector(".pa-guide:last-child");if(!a)return false;const r=e.getBoundingClientRect(),t=a.querySelector("h4").getBoundingClientRect();return t.top>=r.top-4&&t.bottom<=r.bottom+2}')
def ask(p,field,q):
 p.locator(field).fill(q);p.locator(field).press('Enter')
 p.wait_for_timeout(300)
def panel_height(p,sel):
 return round(p.locator(sel).bounding_box()['height'])
mock="""(() => {const orig=window.fetch;window.__mockRequests=0;window.fetch=(url,options)=>{if(!String(url).includes('abhinay-portfolio-gemini-proxy.invalid')&&!String(url).includes('abhinay-portfolio-gemini.rasamsettiabhinay125.workers.dev/ask'))return orig(url,options);window.__mockRequests++;const answer='BEGIN VISIBLE: Software Engineer 1 / Implementation Architect. '+Array.from({length:27},(_,i)=>'Point '+(i+1)+': Customer-specific architecture, incident evidence and governed implementation.').join('\\n')+'\\nEND OF LONG ANSWER';const bytes=new TextEncoder().encode(JSON.stringify({mode:'gemini',answer}));let cursor=0;return Promise.resolve(new Response(new ReadableStream({pull(c){if(cursor>=bytes.length){c.close();return}return new Promise(done=>setTimeout(()=>{c.enqueue(bytes.slice(cursor,cursor+210));cursor+=210;done()},35))}}),{headers:{'Content-Type':'application/json'}}));}})()"""
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
 for w,h in [(1440,900),(1280,720),(390,844),(360,640),(320,568)]:
  pg=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce',is_mobile=w<500,has_touch=w<500)
  errs=[];remote=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('**/*',lambda route:route.continue_() if route.request.url.startswith(url) or route.request.url.startswith('data:') else (remote.append(route.request.url),route.abort()))
  pg.add_init_script(mock);pg.goto(url)
  ck(pg.locator('#career').count()==1 and pg.locator('.timeline .node').count()==0,f'{w} single career section')
  ck('Implementation Architect' in pg.locator('#career-role-detail h3').inner_text() and 'Software Engineer 1' not in pg.locator('#career-role-detail h3').inner_text(),f'{w} current role')
  ck('customer-specific integrations and handover' in pg.locator('.hero-summary').inner_text(),f'{w} hero copy')
  if w in (1440,390):
   # unique previous role responsibilities survive the merge
   pg.locator('#career .career-responsibilities summary').click()
   ck('Confluence' in pg.locator('#career-role-detail').inner_text(),f'{w} unique architecture responsibilities')
   pg.get_by_role('button',name='ServiceNow Administrator',exact=False).first.click();pg.locator('#career .career-responsibilities summary').click()
   ck('Client Scripts' in pg.locator('#career-role-detail').inner_text(),f'{w} unique ServiceNow responsibilities')
   pg.get_by_role('button',name='Infrastructure Engineer',exact=False).first.click();pg.locator('#career .career-responsibilities summary').click()
   ck('Qualys' in pg.locator('#career-role-detail').inner_text(),f'{w} unique infrastructure responsibilities')
  pg.locator('#pa-title').scroll_into_view_if_needed()
  ask(pg,'#pa-input','What is your experience?')
  ck(panel_height(pg,'#pa-log')>=205,f'{w} inline transcript >=205px ({panel_height(pg,"#pa-log")})')
  ck(pg.locator('#pa-log .pa-guide').last.inner_text().find('Implementation Architect')>=0,f'{w} local guide role')
  ck(message_start(pg,'#pa-log'),f'{w} inline answer begins visibly')
  pg.locator('.pa-header-open').click();pg.wait_for_timeout(150)
  ck(box_inside(pg,'#pa-modal-input'),f'{w} floating composer fully within viewport')
  minH=145 if h<650 else 260 if h<=720 else 350
  ck(panel_height(pg,'#pa-modal-log')>=minH,f'{w} floating transcript ({panel_height(pg,"#pa-modal-log")})')
  # Focusable scroll region, Enter submit, topic/facts disclosure, terminal switch.
  pg.locator('#pa-modal-log').focus();pg.locator('#pa-modal-log').press('End');pg.locator('#pa-modal-log').press('Home')
  pg.locator('#pa-modal-workspace-chat-panel .pa-log-jump').click()
  ck(message_start(pg,'#pa-modal-log'),f'{w} latest answer jump')
  if w in (1280,390):
   panel=pg.locator('#pa-modal-workspace-chat-panel')
   panel.locator('.pa-chat-tools summary').click()
   ck(panel.get_by_role('button',name='Explore Cooking').is_visible(),f'{w} optional topic explorer')
   before=panel.locator('.pa-fact-text').inner_text();panel.get_by_role('button',name='Next Abhinay fact').click();ck(panel.locator('.pa-fact-text').inner_text()!=before,f'{w} fact controls preserved')
   panel.get_by_role('button',name='Explore Cooking').click();ck(pg.locator('#pa-modal-input').input_value()=='Does Abhinay enjoy cooking?',f'{w} topics fill draft')
   panel.get_by_role('switch',name='Enable AI assistance').click()
   ask(pg,'#pa-modal-input','How would his professional experience fit a platform engineering role?')
   pg.locator('#pa-modal-log .pa-guide').last.get_by_text('AI-assisted answer').wait_for(timeout=6000)
   ck(pg.evaluate('window.__mockRequests===1'),f'{w} chunked response mocked, no real Gemini')
   ck(message_start(pg,'#pa-modal-log'),f'{w} long answer start visible')
   ck('BEGIN VISIBLE: Implementation Architect.' in pg.locator('#pa-modal-log .pa-guide').last.inner_text() and 'Software Engineer 1' not in pg.locator('#pa-modal-log .pa-guide').last.inner_text(),f'{w} complete answer begins with corrected title')
   pg.locator('#pa-modal-log').focus();pg.locator('#pa-modal-log').press('End');pg.wait_for_timeout(100)
   ck(pg.locator('#pa-modal-log').evaluate('e=>e.scrollTop+e.clientHeight>=e.scrollHeight-3'),f'{w} keyboard scroll to long answer end')
   ck('END OF LONG ANSWER' in pg.locator('#pa-modal-log .pa-guide').last.inner_text(),f'{w} long answer end present')
   pg.locator('#pa-modal-workspace-chat-panel .pa-log-jump').click();ck(message_start(pg,'#pa-modal-log'),f'{w} latest answer restores beginning')
   pg.screenshot(path=f'/tmp/portfolio-chatfix-{w}.png')
   pg.locator('#pa-modal-workspace-terminal-tab').click();ck(pg.locator('#pa-modal-workspace-terminal-panel').is_visible(),f'{w} terminal retained')
   pg.locator('#pa-modal-workspace-chat-tab').click();ck(pg.locator('#pa-modal-input').is_visible(),f'{w} chat restored')
  if w==390:
   pg.set_viewport_size({'width':390,'height':400});pg.wait_for_timeout(200);ck(box_inside(pg,'#pa-modal-input'),'mobile keyboard-height simulation composer visible');ck(panel_height(pg,'#pa-modal-log')>=65,'mobile keyboard-height simulation transcript usable')
   pg.set_viewport_size({'width':390,'height':844})
  pg.get_by_role('button',name='Close chat').click();pg.locator('.recruiter-toggle').click()
  ck(pg.locator('.recruiter-credentials li').count()==5,f'{w} recruiter credentials')
  for issuer,n in [('Google',1),('LTIMindtree',3),('Anthropic',1)]:
   ck(pg.locator('.recruiter-issuer').filter(has_text='Issued by '+issuer).count()==n,f'{w} issuer {issuer}')
  ck('Software Engineer 1' not in pg.locator('#recruiter-profile').inner_text(),f'{w} recruiter current role')
  ck(pg.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),f'{w} no horizontal overflow')
  ck(not errs,f'{w} no JS errors: {errs}');ck(not remote,f'{w} no external requests')
  if w in (1440,390):pg.screenshot(path=f'/tmp/portfolio-recruiter-{w}.png',full_page=True)
  pg.close()
 print('TOTAL',count,flush=True);b.close()
srv.shutdown()
