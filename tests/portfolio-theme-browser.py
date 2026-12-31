from pathlib import Path
import functools,http.server,threading,os,re,sys
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1]/'dist'
class H(http.server.SimpleHTTPRequestHandler):
 def translate_path(self,path):
  if path.startswith('/portfolio/'):path=path[len('/portfolio'):]
  return super().translate_path(path)
 def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(root)));threading.Thread(target=srv.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(srv.server_port)+'/portfolio/'
checks=[]
def ck(v,label):
 assert v,label
 checks.append(label);print('PASS',label,flush=True)
def prop(page,sel,p):
 return page.locator(sel).first.evaluate('(e,p)=>getComputedStyle(e)[p]',p)
def neutral(c):
 v=re.findall(r'[\d.]+',c);return len(v)>=3 and float(v[0])==float(v[1])==float(v[2])
def contrast(fg,bg):
 def lum(s):
  v=[float(x)/255 for x in re.findall(r'[\d.]+',s)[:3]]
  return sum(c*k for c,k in zip([(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in v],[.2126,.7152,.0722]))
 a,b=sorted([lum(fg),lum(bg)],reverse=True);return (a+.05)/(b+.05)
samples=[('body','color'),('body','backgroundColor'),('.nav','backgroundColor'),('.hero','backgroundImage'),('.hero h1 span','color'),('.footer','backgroundColor')]
def snapshot(p):return [prop(p,s,k) for s,k in samples]
def mode(page,palette,theme):page.wait_for_function("([p,t])=>document.documentElement.dataset.palette===p&&document.documentElement.dataset.theme===t",arg=[palette,theme])
def setup(ctx):
 page=ctx.new_page();page.route('**/*',lambda route:route.continue_() if route.request.url.startswith(url) or route.request.url.startswith(('data:','blob:')) else route.abort());return page
with sync_playwright() as pw:
 executable=os.environ.get('CHROME') or os.environ.get('ATLAS_CHROMIUM')
 browser=pw.chromium.launch(**({'executable_path':executable} if executable else {}),args=['--no-sandbox'])
 for w,h in [(1440,900),(390,844),(320,720)]:
  ctx=browser.new_context(viewport={'width':w,'height':h},color_scheme='dark',reduced_motion='reduce',device_scale_factor=1)
  p=setup(ctx);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(url,wait_until='domcontentloaded');mode(p,'original','dark')
  sel=p.get_by_label('Switch theme',exact=True);sel.wait_for();orig_dark=snapshot(p)
  ck(sel.input_value()=='original' and p.locator('footer#contact #portfolio-palette').count()==1 and p.locator('.nav #portfolio-palette').count()==0,f'{w} original default, footer-only selector')
  ck(p.evaluate("localStorage.getItem('portfolio-palette')===null"),f'{w} no palette storage on open')
  for theme in ('dark','light'):
   sel.select_option('monochrome');mode(p,'monochrome',theme)
   ck(all(neutral(prop(p,s,k)) for s,k in samples if k!='backgroundImage'),f'{w} monochrome {theme} neutral sampled surfaces')
   ck(contrast(prop(p,'body','color'),prop(p,'body','backgroundColor'))>=4.5,f'{w} {theme} body text contrast >=4.5')
   ck(contrast(prop(p,'#portfolio-palette','color'),prop(p,'#portfolio-palette','backgroundColor'))>=4.5,f'{w} {theme} selector contrast >=4.5')
   ck(contrast(prop(p,'.footer-palette label','color'),prop(p,'.footer','backgroundColor'))>=4.5,f'{w} {theme} footer label contrast >=4.5')
   ck(p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),f'{w} {theme} no horizontal overflow')
   sel.scroll_into_view_if_needed();r=sel.bounding_box()
   ck(sel.evaluate('e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}'),f'{w} {theme} selector not covered by floating chat')
   ck(p.evaluate("localStorage.getItem('portfolio-palette')===null"),f'{w} {theme} choosing monochrome writes no persistent palette')
   ck(p.evaluate("document.documentElement.dataset.motion==='paused'"),f'{w} {theme} reduced motion remains paused')
   if theme=='dark':
    p.locator('.nav .theme-toggle').click();mode(p,'monochrome','light');ck(sel.input_value()=='monochrome',f'{w} sun/moon changes brightness only')
   else:
    sel.focus();sel.press('Home');sel.press('Enter');mode(p,'original','light');ck(sel.input_value()=='original',f'{w} native keyboard returns Original')
  orig_light=snapshot(p)
  sel.select_option('monochrome');mode(p,'monochrome','light')
  p.reload(wait_until='domcontentloaded');mode(p,'original','light');ck(sel.input_value()=='original' and snapshot(p)==orig_light,f'{w} reload original-light exact same styles')
  ck(p.evaluate("localStorage.getItem('portfolio-theme')==='light'&&localStorage.getItem('portfolio-palette')===null"),f'{w} brightness persists only')
  sel.select_option('monochrome');mode(p,'monochrome','light')
  q=setup(ctx);q.goto(url,wait_until='domcontentloaded');mode(q,'original','light');ck(q.get_by_label('Switch theme',exact=True).input_value()=='original',f'{w} new tab always Original with existing light brightness')
  q.close()
  # A preexisting old preview key, if any, must not activate monochrome on open.
  p.evaluate("localStorage.setItem('portfolio-palette','monochrome')");p.reload(wait_until='domcontentloaded');mode(p,'original','light');ck(sel.input_value()=='original',f'{w} stale preference ignored on reload')
  p.evaluate("localStorage.removeItem('portfolio-palette')")
  p.locator('.nav .theme-toggle').click();mode(p,'original','dark');ck(snapshot(p)==orig_dark,f'{w} Original-dark exact sampled styles restored')
  sel.select_option('monochrome');mode(p,'monochrome','dark')
  p.locator('.nav .recruiter-toggle').click();p.locator('.recruiter-sheet').wait_for();ck(p.locator('html').get_attribute('data-palette')=='monochrome',f'{w} in-page recruiter navigation preserves chosen palette and no overflow')
  ck(p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),f'{w} recruiter no overflow')
  p.evaluate("window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))");mode(p,'original','dark');ck(p.locator('.recruiter-sheet').count()==1,f'{w} persisted re-entry resets palette (synthetic lifecycle event)')
  p.reload(wait_until='domcontentloaded');mode(p,'original','dark');ck(p.locator('.recruiter-sheet').count()==1,f'{w} recruiter fresh open Original preserves dark')
  ck(not errors,f'{w} no uncaught JS errors')
  ctx.close()
 browser.close()
srv.shutdown();srv.server_close()
print('PASS COUNT',len(checks))
