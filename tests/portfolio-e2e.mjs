import { characterMotionBrowser } from './portfolio-motion-browser.mjs'
import { speechBrowser } from './portfolio-speech-browser.mjs'
// Portable one-shot validation. Tests the production React/Vite entry at its
// GitHub Pages base path. All browser AI traffic is mocked unless an explicit
// optional live endpoint is supplied; no deploy, secrets, or paid API calls.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { spawnSync } from 'node:child_process'
import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { mkdtemp, rm, readdir, readFile, stat, writeFile, mkdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, resolve, relative, extname, sep } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { setTimeout as delay } from 'node:timers/promises'

const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..')
const require=createRequire(import.meta.url)
const MOCK='https://portfolio-gemini-mock.invalid/ask'
const SOURCE=process.argv.slice(2)
const options={}
for(let i=0;i<SOURCE.length;i++){
  const flag=SOURCE[i]
  if(flag==='--skip-browser') options.skipBrowser=true
  else if(flag==='--smart-chat-only') options.smartChatOnly=true
  else if(['--playwright-module','--browser-executable','--report','--live-endpoint','--live-origin'].includes(flag)){
    if(!SOURCE[i+1]||SOURCE[i+1].startsWith('--')) throw new Error('Missing value for '+flag)
    options[flag.slice(2)]=SOURCE[++i]
  }else throw new Error('Unknown option '+flag)
}
const started=new Date().toISOString()
const results=[]
function report(name,status,details=''){
  const entry={name,status,details}
  results.push(entry)
  console.log((status==='PASS'?'[PASS]':status==='FAIL'?'[FAIL]':'[SKIP]')+' '+name+(details?' — '+details:''))
}
async function check(name,fn){
  try{const details=await fn();report(name,'PASS',typeof details==='string'?details:'');return true}
  catch(e){report(name,'FAIL',String(e?.message||e).replace(/\s+/g,' ').slice(0,550));return false}
}
const must=async(name,fn)=>{
  if(!await check(name,fn))throw new Error(name+' failed')
}
function runNode(args,extraEnv={}){
  const p=spawnSync(process.execPath,args,{cwd:ROOT,env:{...process.env,...extraEnv},stdio:'inherit'})
  if(p.error)throw p.error
  assert.equal(p.status,0,'Node command exit code')
}
async function verifyUnit(){
  const files=[]
  for(const folder of ['tests','gemini-proxy']){
    for(const file of await readdir(resolve(ROOT,folder)))if(file.endsWith('.test.mjs'))files.push(resolve(ROOT,folder,file))
  }
  assert(files.length>=2,'Expected at least the existing assistant and Worker regression tests')
  runNode(['--test',...files])
  return files.length+' regression test files'
}
async function build(temp,name,proxy){
  const dist=resolve(temp,name)
  runNode([resolve(ROOT,'node_modules/vite/bin/vite.js'),'build','--outDir',dist,'--emptyOutDir'],{
    // These are public build flags only. Do not read, copy or modify .env files.
    VITE_PORTFOLIO_GEMINI_PROXY_URL:proxy,
    VITE_PORTFOLIO_RESUME_URL:''
  })
  const html=await readFile(resolve(dist,'index.html'),'utf8')
  assert.match(html,/\/portfolio\/assets\//,'GitHub Pages base path missing')
  const jsFiles=(await readdir(resolve(dist,'assets'))).filter(f=>f.endsWith('.js'))
  assert(jsFiles.length>0,'Missing build output')
  const js=(await Promise.all(jsFiles.map(f=>readFile(resolve(dist,'assets',f),'utf8')))).join('\n')
  assert.equal(js.includes(MOCK),Boolean(proxy),'Proxy build isolation')
  assert(!/AIza[A-Za-z0-9_-]{30,}/.test(js),'Possible API key in browser bundle')
  assert(!js.includes('gemini-proxy/worker.mjs'),'Worker source bundled into browser')
  return dist
}

const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.webp':'image/webp','.woff2':'font/woff2','.woff':'font/woff','.pdf':'application/pdf','.jpg':'image/jpeg','.jpeg':'image/jpeg'}
async function serve(dist){
  const server=createServer(async(req,res)=>{
    try{
      const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
      if(path==='/portfolio'){res.writeHead(302,{Location:'/portfolio/'}).end();return}
      if(!path.startsWith('/portfolio/')){res.writeHead(404).end();return}
      const rel=path.slice('/portfolio/'.length)||'index.html'
      const file=resolve(dist,rel)
      if(relative(dist,file).split(sep).includes('..')){res.writeHead(403).end();return}
      const info=await stat(file)
      if(!info.isFile())throw new Error('Not a file')
      res.writeHead(200,{'Content-Type':MIME[extname(file)]||'application/octet-stream','Content-Length':info.size,'Cache-Control':'no-store'})
      if(req.method==='HEAD')res.end()
      else createReadStream(file).pipe(res)
    }catch{res.writeHead(404).end()}
  })
  await new Promise((resolveListen,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolveListen)})
  const origin='http://127.0.0.1:'+server.address().port
  return{base:origin+'/portfolio/',origin,close:()=>new Promise(r=>server.close(r))}
}
async function playwright(){
  if(options['playwright-module']){
    return await import(pathToFileURL(resolve(options['playwright-module'])).href)
  }
  try{return require('playwright')}
  catch {throw new Error('Playwright not installed. Use tools/Verify-Portfolio.ps1 or supply --playwright-module.')}
}
async function waitFor(page,predicate,arg){
  await page.waitForFunction(predicate,arg,{timeout:30000})
}
async function visible(locator){await locator.waitFor({state:'visible',timeout:30000})}
async function selectButton(locator){await visible(locator);await locator.evaluate(el=>el.click())}
async function clickFast(locator){await visible(locator);await locator.evaluate(el=>el.click())}
function lastAnswer(scope){return scope.locator('.pa-guide:not(.pa-pending)').last()}
async function waitText(locator,re){
  await visible(locator)
  await locator.page().waitForFunction(({selector,pattern})=>{
    const element=document.querySelectorAll(selector);const el=element[element.length-1];return el&&new RegExp(pattern,'i').test(el.textContent)
  },{selector:'dialog[open] .pa-guide:not(.pa-pending)',pattern:re.source},{timeout:30000})
}
async function goHash(page,base,id){
  await page.goto(base+'#'+id,{waitUntil:'domcontentloaded'})
  await visible(page.locator('#'+id))
  assert.equal(new URL(page.url()).hash,'#'+id)
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow')
}
async function guard(page,origin,mode){
  const errors=[],failed=[],requests=[]
  const unexpected=[]
  page.on('pageerror',e=>errors.push(String(e.message||e)))
  page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)failed.push(String(r.status())+' '+new URL(r.url()).pathname)})
  let responseKind='success'
  await page.route('**/*',async route=>{
    const request=route.request(),url=request.url()
    if(url.startsWith(origin+'/')){await route.continue();return}
    if(url===MOCK&&mode==='mock'){
      const cors={'access-control-allow-origin':origin,'access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type','cache-control':'no-store'}
      if(request.method()==='OPTIONS'){await route.fulfill({status:204,headers:cors});return}
      const record={method:request.method(),data:request.postDataJSON(),hasKey:!!request.headers()['x-goog-api-key'],authorization:!!request.headers().authorization}
      requests.push(record)
      const kind=responseKind
      if(kind==='network'){await delay(1600);await route.abort('failed');return}
      if(kind==='slow'){await delay(6000);try{await route.fulfill({status:200,headers:cors,contentType:'application/json',body:JSON.stringify({mode:'gemini',answer:'Mock late result'})})}catch{}return}
      await delay(kind==='success'?2200:1600)
      if(kind==='quota'){await route.fulfill({status:429,headers:cors,contentType:'application/json',body:'{"error":{"code":"RATE_LIMITED"}}'});return}
      if(kind==='invalid'){await route.fulfill({status:200,headers:cors,contentType:'application/json',body:'{"mode":"wrong","answer":"Invalid mock payload"}'});return}
      await route.fulfill({status:200,headers:cors,contentType:'application/json',body:JSON.stringify({mode:'gemini',answer:/cook/i.test(record.data?.question||'')?'Mock Gemini: I love cooking and trying different cuisines.':'Mock Gemini: Atlas is an independent local Kubernetes lab.'})})
      return
    }
    if(/^https?:/.test(url))unexpected.push(new URL(url).origin)
    await route.abort()
  })
  return{errors,failed,requests,unexpected,setResponse:kind=>{responseKind=kind}}
}

async function basics(page,site,theme,paused,mobile){
  await page.goto(site.base,{waitUntil:'domcontentloaded'})
  await waitFor(page,()=>document.documentElement.dataset.motion)
  assert.equal(await page.locator('html').getAttribute('data-theme'),theme)
  assert.equal(await page.locator('html').getAttribute('data-motion'),paused?'paused':'active')
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow')
  for(const id of ['top','projects','atlas-lab','architecture','playground','experience','career','skills','certifications','about','education','assistant','contact'])
    assert.equal(await page.locator('#'+id).count(),1,'Missing or duplicate section '+id)
  assert.match(await page.locator('#education').textContent(),/Manipal University Jaipur/)
  assert.match(await page.locator('#education').textContent(),/Kakinada/)
  const target=theme==='dark'?'Switch to light theme':'Switch to dark theme'
  await selectButton(page.getByRole('button',{name:target}))
  assert.equal(await page.locator('html').getAttribute('data-theme'),theme==='dark'?'light':'dark')
  await page.reload({waitUntil:'domcontentloaded'})
  assert.equal(await page.locator('html').getAttribute('data-theme'),theme==='dark'?'light':'dark')
  const motion=page.locator('.orbit-motion-toggle')
  if(await motion.isEnabled()){
    await clickFast(motion)
    assert.equal(await page.locator('html').getAttribute('data-motion'),paused?'active':'paused')
    await clickFast(motion)
    assert.equal(await page.locator('html').getAttribute('data-motion'),paused?'paused':'active')
  }else assert.match(await motion.textContent(),/Motion reduced/)
  if(mobile){
    const menu=page.getByRole('button',{name:'Open menu'})
    await selectButton(menu)
    await visible(page.locator('#navigation'))
    await page.keyboard.press('Escape')
    assert.equal(await page.getByRole('button',{name:'Open menu'}).getAttribute('aria-expanded'),'false')
  }
  await goHash(page,site.base,'education')
  await goHash(page,site.base,'playground')
  return 'all deep sections, exact education, theme persistence, motion and responsive layout'
}
async function recruiter(page,site){
  await page.goto(site.base,{waitUntil:'domcontentloaded'})
  const button=page.locator('.nav .recruiter-toggle')
  await selectButton(button)
  await visible(page.locator('#recruiter-profile'))
  assert.equal(new URL(page.url()).searchParams.get('view'),'recruiter')
  assert.match(await page.locator('#recruiter-profile').textContent(),/Manipal University Jaipur/)
  await page.reload({waitUntil:'domcontentloaded'})
  await visible(page.locator('#recruiter-profile'))
  const pdf=page.getByRole('button',{name:'Save profile as PDF'})
  await visible(pdf)
  await page.evaluate(()=>{window.__qaPrintCount=0;window.print=()=>{window.__qaPrintCount++}})
  await selectButton(pdf)
  assert.equal(await page.evaluate(()=>window.__qaPrintCount),1)
  await selectButton(page.locator('.nav .recruiter-toggle'))
  await visible(page.locator('#top'))
  assert.equal(new URL(page.url()).searchParams.get('view'),null)
  return 'deep recruiter URL, public print action, return to full portfolio'
}
async function palette(page,site){
  await page.goto(site.base,{waitUntil:'domcontentloaded'})
  await visible(page.locator('.nav'))
  await page.keyboard.press('Control+k')
  const dialog=page.getByRole('dialog',{name:'Command palette'})
  await visible(dialog)
  const input=dialog.getByRole('combobox',{name:'Search portfolio commands'})
  await input.fill('no-such-command-987')
  assert.match(await dialog.textContent(),/No matching command/)
  await input.fill('architecture playground')
  assert(await dialog.getByRole('option').count()>0)
  await input.press('ArrowDown')
  await input.press('Enter')
  await waitFor(page,()=>location.hash==='#playground')
  await dialog.waitFor({state:'hidden',timeout:30000})
  await selectButton(page.getByRole('button',{name:/Open command palette/}))
  await visible(dialog)
  await input.fill('blueverse')
  await selectButton(dialog.getByRole('option').filter({hasText:'BlueVerse Tech'}).first())
  await waitFor(page,()=>location.hash==='#projects')
  assert.equal(await page.locator('#case-tab-blueverse').getAttribute('aria-selected'),'true')
  await selectButton(page.getByRole('button',{name:/Open command palette/}))
  await visible(dialog)
  await page.keyboard.press('Escape')
  await dialog.waitFor({state:'hidden',timeout:30000})
  return 'keyboard + button entry, search/no result, routing to playground/project, Escape'
}
async function portfolioCases(page,site){
  await goHash(page,site.base,'projects')
  const section=page.locator('#projects'),tabs=section.locator('.case-study-tabs [role=tab]')
  assert.equal(await tabs.count(),8)
  await clickFast(tabs.first())
  assert.equal(await section.locator('.guided-product-demo').count(),1)
  assert.equal(await page.locator('#atlas-lab').count(),1)
  await clickFast(page.locator('#atlas-lab').getByRole('button',{name:'Observe signals'}))
  await tabs.first().focus()
  await page.keyboard.press('ArrowRight')
  assert.equal(await tabs.nth(1).getAttribute('aria-selected'),'true')
  for(let i=1;i<8;i++){
    await clickFast(tabs.nth(i))
    assert.equal(await tabs.nth(i).getAttribute('aria-selected'),'true')
    assert.equal(await section.locator('.case-study-block').count(),4)
    for(const id of ['atlas-lab','architecture','playground'])assert.equal(await page.locator('#'+id).count(),0)
  }
  await clickFast(tabs.first())
  assert.equal(await page.locator('#atlas-lab .atlaslab-map>li[data-state=done]').count(),0)
  assert.equal(await page.locator('#playground [role=switch][aria-checked=true]').count(),4)
  await goHash(page,site.base,'career')
  const career=page.locator('#career')
  assert.equal(await career.locator('.career-role').count(),4)
  await clickFast(career.locator('.career-role').nth(2))
  assert.match(await career.locator('#career-role-detail').textContent(),/950\+/)
  await clickFast(career.getByRole('button',{name:'Certifications'}))
  assert.match(await career.locator('#career-content').textContent(),/Google Cloud Associate Cloud Engineer/)
  await clickFast(career.getByRole('button',{name:'Recognition'}))
  assert.match(await career.locator('#career-content').textContent(),/Spotlight/)
  return 'eight project tabs, Atlas-only unmount/reset, keyboard selection and career dashboard'
}
async function incidents(page,site,paused){
  await goHash(page,site.base,'atlas-lab')
  const lab=page.locator('#atlas-lab')
  for(const [title,outcome] of [['Failed deployment','healthy'],['Latency spike','unhealthy'],['Crash loop','healthy']]){
    await clickFast(lab.getByRole('button',{name:new RegExp(title)}))
    await clickFast(lab.getByRole('button',{name:'Observe signals'}))
    assert.equal(await lab.locator('.atlaslab-signal').count(),5)
    await lab.locator('.atlaslab-topology').scrollIntoViewIfNeeded()
    await waitFor(page,()=>document.querySelector('.atlaslab-topology')?.dataset.visible==='true')
    const packet=await lab.locator('.atlaslab-map>li[data-flow=moving] .atlaslab-map-wire i').first().evaluate(e=>({display:getComputedStyle(e).display,animation:getComputedStyle(e).animationName}))
    assert(paused?packet.display==='none':packet.animation.startsWith('atlaslab-packet'),'Incorrect motion state')
    await clickFast(lab.getByRole('button',{name:'Correlate signals'}))
    assert.equal(await lab.locator('.atlaslab-signal .matched').count(),3)
    assert.equal(await lab.locator('.atlaslab-signal .unmatched').count(),2)
    await clickFast(lab.getByRole('button',{name:'Review recommendations'}))
    const approve=lab.getByRole('button',{name:'Approve sample runbook'})
    assert(await approve.isDisabled())
    await lab.getByRole('checkbox').check()
    assert(await approve.isEnabled())
    await clickFast(approve)
    await lab.getByRole('combobox').selectOption(outcome)
    await clickFast(lab.getByRole('button',{name:'Verify recovery'}))
    assert.equal(await lab.locator('.atlaslab-map>li').last().getAttribute('data-state'),outcome==='healthy'?'done':'warning')
    assert.match(await lab.locator('.atlaslab-result').textContent(),outcome==='healthy'?/incident closed/:/incident remains open/)
    assert.equal(await lab.locator('.atlaslab-log li').count(),5)
    await clickFast(lab.getByRole('button',{name:'Reset demo'}))
    assert.equal(await lab.locator('.atlaslab-map>li[data-state=done]').count(),0)
  }
  return 'all three incidents, 3 of 5 exact matches, human gate, healthy/unhealthy verification, reset, motion'
}
async function architecture(page,site,paused,exhaustive){
  await goHash(page,site.base,'architecture')
  const section=page.locator('#architecture'),nodes=section.locator('.archx-node')
  assert.equal(await nodes.count(),9)
  for(const i of exhaustive?[0,1,2,3,4,5,6,7,8]:[0,4,8]){
    await clickFast(nodes.nth(i))
    await section.locator('.archx-selected-trace').scrollIntoViewIfNeeded()
    await waitFor(page,()=>document.querySelector('.archx-selected-trace')?.dataset.visible==='true')
    const animation=await section.locator('.archx-trace-draw').first().evaluate(el=>getComputedStyle(el).animationName)
    assert.equal(animation,paused?'none':'archx-draw')
    await clickFast(section.getByRole('button',{name:'Data flow'}))
    await visible(section.locator('.archx-io'))
    await clickFast(section.getByRole('button',{name:'Scope & limits'}))
    assert.match(await section.locator('.archx-inspector').textContent(),/Engineering boundary/)
  }
  const play=page.locator('#playground'),switches=play.getByRole('switch')
  assert.equal(await switches.count(),4)
  const states=exhaustive?Array.from({length:16},(_,i)=>i):[15,7,11,13,14,0]
  for(const mask of states){
    await clickFast(play.getByRole('button',{name:'Reset baseline'}))
    for(let i=0;i<4;i++) if(!(mask&(1<<i))) await clickFast(switches.nth(i))
    const telemetry=!!(mask&1),db=!!(mask&2),ai=!!(mask&4),op=!!(mask&8)
    const expected=[telemetry,telemetry&&db,telemetry&&db&&ai,telemetry&&db&&op,telemetry&&db]
    for(let i=0;i<5;i++)assert.equal(await play.locator('.archx-play-outcome').nth(i).getAttribute('data-ready'),String(expected[i]),'mask '+mask+' capability '+i)
    assert.equal(await play.locator('.archx-play-summary').getAttribute('data-ready'),String(telemetry&&db&&op))
  }
  await clickFast(play.getByRole('button',{name:'Reset baseline'}))
  assert.equal(await play.getByRole('switch',{checked:true}).count(),4)
  return (exhaustive?'all 9':'3 representative')+' components, data flow/scope, '+states.length+' dependency configurations, reset'
}

async function waitMascot(page,value,modal=true,observeTurn=false){
  const panel=modal?'#pa-modal-workspace-chat-panel':'#pa-inline-workspace-chat-panel'
  try{
    await waitFor(page,({panel,value,observeTurn})=>
      document.querySelector(panel+' .pa-character')?.getAttribute('data-character-state')===value ||
      (observeTurn&&window.__qaMascotStates?.includes(value)),{panel,value,observeTurn})
  }catch(e){
    const actual=await page.evaluate(panel=>({
      current:document.querySelector(panel+' .pa-character')?.getAttribute('data-character-state'),
      observed:window.__qaMascotStates||[],
    }),panel).catch(()=>({}))
    throw new Error('Mascot state '+value+' was not reached. Current/observed: '+JSON.stringify(actual),{cause:e})
  }
}
// Record actual DOM state transitions for the current mocked turn. A state is
// still asserted, but brief transitions cannot be missed by slow test polling.
async function beginMascotObservation(page){
  await page.evaluate(()=>{
    window.__qaMascotObserver?.disconnect()
    const character=document.querySelector('#pa-modal-workspace-chat-panel .pa-character')
    if(!character) throw new Error('Mascot unavailable')
    window.__qaMascotStates=[character.getAttribute('data-character-state')]
    window.__qaMascotTypingObserved=character.getAttribute('data-character-typing')==='true'
    window.__qaMascotObserver=new MutationObserver(records=>{
      for(const record of records){
        if(record.attributeName==='data-character-state'&&record.oldValue)window.__qaMascotStates.push(record.oldValue)
        if(record.attributeName==='data-character-typing'&&record.oldValue==='true')window.__qaMascotTypingObserved=true
      }
      window.__qaMascotStates.push(character.getAttribute('data-character-state'))
      if(character.getAttribute('data-character-typing')==='true')window.__qaMascotTypingObserved=true
    })
    window.__qaMascotObserver.observe(character,{attributes:true,attributeOldValue:true,attributeFilter:['data-character-state','data-character-typing']})
  })
}
async function askLocal(page,dialog,question,pattern){
  const input=dialog.locator('#pa-modal-input')
  const count=await dialog.locator('.pa-guide:not(.pa-pending)').count()
  await input.click()
  await input.fill(question)
  await waitMascot(page,'reading')
  await input.press('Enter')
  try{await waitFor(page,({pattern,count})=>{
    const all=document.querySelectorAll('dialog[open] .pa-guide:not(.pa-pending)')
    return all.length>count&&new RegExp(pattern,'i').test(all[all.length-1]?.textContent||'')
  },{pattern:pattern.source,count})}catch(e){throw new Error('Local question mismatch: '+question+'; expected '+pattern+'; actual '+(await lastAnswer(dialog).textContent()).slice(0,240),{cause:e})}
  assert.match(await lastAnswer(dialog).textContent(),pattern)
}
async function localChat(page,site,guarded,paused){
  await page.goto(site.base,{waitUntil:'domcontentloaded'})
  const launcher=page.getByRole('button',{name:'Open Ask Abhinay chat'})
  await selectButton(launcher)
  const dialog=page.getByRole('dialog',{name:'Ask Abhinay'})
  await visible(dialog)
  await waitMascot(page,'idle')
  assert(await dialog.getByRole('switch',{name:'Enable AI assistance'}).isDisabled())
  await askLocal(page,dialog,'What is his education?',/Manipal University Jaipur/)
  assert.match(await lastAnswer(dialog).textContent(),/Kakinada/)
  await waitMascot(page,'answering')
  await askLocal(page,dialog,'does abhinay know how to draw architectures',/designing and presenting/)
  await askLocal(page,dialog,'What is his salary?',/not.*verified|don.t have .*verified|not in this portfolio/i)
  await waitMascot(page,'unsure')
  assert.equal(guarded.requests.length,0,'Local guide must not call proxy')
  if(paused){
    const state=await dialog.locator('.pa-character').evaluate(el=>[el,...el.querySelectorAll('*')].some(x=>getComputedStyle(x).animationName!=='none'))
    assert.equal(state,false,'Mascot animation active in reduced/paused mode')
  }
  await selectButton(dialog.getByRole('tab',{name:'Terminal'}))
  const terminal=dialog.getByRole('region',{name:'Interactive portfolio terminal'})
  await visible(terminal)
  const cmd=terminal.getByRole('textbox',{name:'Terminal command'})
  const log=terminal.getByRole('log',{name:'Terminal output'})
  await cmd.fill('help');await cmd.press('Enter')
  assert.match(await log.textContent(),/Available commands/)
  await cmd.fill('education');await cmd.press('Enter')
  assert.match(await log.textContent(),/Manipal University Jaipur/)
  await cmd.press('ArrowUp');assert.equal(await cmd.inputValue(),'education')
  await cmd.press('ArrowDown');assert.equal(await cmd.inputValue(),'')
  await cmd.fill('rm -rf /');await cmd.press('Enter')
  assert.match(await log.textContent(),/System commands are not executed/)
  await selectButton(dialog.getByRole('tab',{name:'Chat'}))
  assert.match(await dialog.getByRole('log',{name:'Portfolio conversation'}).textContent(),/Manipal University Jaipur/)
  await selectButton(dialog.getByRole('tab',{name:'Terminal'}))
  assert.match(await log.textContent(),/Available commands/)
  await cmd.fill('open architecture');await cmd.press('Enter')
  await waitFor(page,()=>location.hash==='#architecture')
  await dialog.waitFor({state:'hidden',timeout:30000})
  await selectButton(launcher)
  await visible(dialog)
  assert.match(await dialog.getByRole('log',{name:'Terminal output'}).textContent(),/Opening Architecture explorer/)
  await selectButton(dialog.getByRole('button',{name:'Clear terminal display'}))
  assert.match(await dialog.getByRole('log',{name:'Terminal output'}).textContent(),/Terminal cleared/)
  await selectButton(dialog.getByRole('tab',{name:'Chat'}))
  await selectButton(dialog.getByRole('button',{name:'Clear floating conversation'}))
  assert.match(await dialog.getByRole('log',{name:'Portfolio conversation'}).textContent(),/Ask me about the work/)
  await page.keyboard.press('Escape')
  await dialog.waitFor({state:'hidden',timeout:30000})
  assert.equal(guarded.requests.length,0)
  return 'local-only responses, mascot, unsupported/private questions, shared chat/terminal history, safe commands, recall/navigation/clear'
}
async function geminiMock(page,site,guarded){
  await page.goto(site.base,{waitUntil:'domcontentloaded'})
  const launcher=page.getByRole('button',{name:'Open Ask Abhinay chat'})
  await selectButton(launcher)
  const dialog=page.getByRole('dialog',{name:'Ask Abhinay'})
  await visible(dialog)
  const input=dialog.locator('#pa-modal-input')
  await askLocal(page,dialog,'What is Atlas?',/independent/)
  await askLocal(page,dialog,'worked with virtualization?',/Let.s explore this with AI/)
  assert.match(await lastAnswer(dialog).textContent(),/Enable AI assistance above and ask again/)
  assert.equal(guarded.requests.length,0)
  const gemini=dialog.getByRole('switch',{name:'Enable AI assistance'})
  assert(await gemini.isEnabled())
  assert.equal(await gemini.getAttribute('aria-checked'),'false')
  await gemini.click()
  assert.equal(await gemini.getAttribute('aria-checked'),'true')
  for(const [q,pattern] of [['Do you know how nutanix works ?',/20 Nutanix hosts/],['What is Atlas?',/independent/],['does he know how to act',/I.m an actor/i],['do you like cookng?',/I love cooking/i],['Which acting films did Abhinay act in?',/Movie details are not listed in this portfolio/],['What certifications does he hold?',/Google Cloud Associate Cloud Engineer/],['What is his salary?',/not.*verified|don.t have .*verified/i],['Who is the president of India?',/not.*verified|don.t have .*verified/i]]) await askLocal(page,dialog,q,pattern)
  assert.equal(guarded.requests.length,0,'Known and restricted questions remain local when assistance is on')
  assert.match(await dialog.textContent(),/Free-tier|public portfolio facts/i)
  const submit=async question=>{
    // Real focus + keyboard typing, not a synthetic mode-button DOM click or
    // polling after an instantaneous bulk fill. Verify live draft reaction.
    await beginMascotObservation(page)
    await input.click()
    await input.focus()
    // Wait for focus/listening after any prior response's brief reaction.
    await waitMascot(page,'reading',true,true)
    await input.fill('')
    await input.pressSequentially(question,{delay:5})
    await waitMascot(page,'reading',true,true)
    assert.equal(await page.evaluate(()=>window.__qaMascotTypingObserved),true,'Mascot did not react to typing')
    // Start a new observation epoch so previous-answer states cannot satisfy
    // response checks for this request.
    await beginMascotObservation(page)
    await input.press('Enter')
    await visible(dialog.locator('.pa-pending'))
    assert.match(await dialog.locator('.pa-pending').textContent(),/This question needs a more tailored answer.*reviewing your public portfolio context/s)
    await waitMascot(page,'thinking',true,true)
  }
  guarded.setResponse('success')
  await submit('does he know how to cook ? - provide ai response')
  await waitMascot(page,'searching',true,true)
  await waitFor(page,()=>document.querySelector('dialog[open] .pa-pending')===null)
  assert.match(await lastAnswer(dialog).textContent(),/Mock Gemini: I love cooking/)
  assert.equal(guarded.requests[0].data.contextTopic,'interests')
  assert(!/provide ai response/i.test(guarded.requests[0].data.question))
  assert.match(await lastAnswer(dialog).textContent(),/AI-assisted · Gemini/)
  await waitMascot(page,'answering',true,true)
  for(const [kind,expected] of [['quota',/rate limit/i],['invalid',/could not be verified/i],['network',/temporarily unavailable/i]]){
    guarded.setResponse(kind)
    await submit('How does RAG work and what was his ServiceNow experience?')
    await waitFor(page,()=>document.querySelector('dialog[open] .pa-pending')===null)
    assert.match(await lastAnswer(dialog).textContent(),expected)
    assert.match(await lastAnswer(dialog).textContent(),/Here.s what the portfolio can verify/)
    await waitMascot(page,'unsure',true,true)
  }
  guarded.setResponse('slow')
  await submit('Compare Atlas and IRUN')
  await waitMascot(page,'searching',true,true)
  await selectButton(dialog.getByRole('button',{name:'Cancel Gemini response'}))
  await waitFor(page,()=>document.querySelector('dialog[open] .pa-pending')===null)
  assert.match(await lastAnswer(dialog).textContent(),/cancelled/i)
  assert.match(await lastAnswer(dialog).textContent(),/Here.s what the portfolio can verify/)
  await waitMascot(page,'unsure',true,true)
  assert.equal(guarded.requests.length,5,'One mock request per opt-in question')
  for(const request of guarded.requests){
    assert.equal(request.method,'POST')
    assert.equal(request.hasKey,false)
    assert.equal(request.authorization,false)
    assert(typeof request.data?.question==='string')
    assert(Object.keys(request.data).every(k=>['question','contextTopic'].includes(k)))
  }
  // A genuinely new tab begins local even when the public endpoint is configured.
  await page.reload({waitUntil:'domcontentloaded'})
  await selectButton(launcher); await visible(dialog)
  assert.equal(await dialog.getByRole('switch',{name:'Enable AI assistance'}).getAttribute('aria-checked'),'false')
  await page.keyboard.press('Escape')
  return 'opt-in, typing/thinking/searching/answering/unsure, success and quota/bad response/network/cancel fallbacks; no real API'
}
async function browserRun(local,mockSite){
  const mod=await playwright()
  const chromium=mod.chromium||mod.default?.chromium
  assert(chromium,'Chromium launcher missing')
  const executable=options['browser-executable']
  const args=executable&&process.platform==='linux'?['--no-sandbox','--disable-dev-shm-usage']:[]
  const launch=()=>chromium.launch({headless:true,...(executable?{executablePath:resolve(executable),args}:{})})
    for(const [label,width,height,theme,paused,reduced] of [
      ['Desktop active',1440,960,'light',false,'no-preference'],
      ['Mobile paused',390,844,'dark',true,'no-preference'],
      ['Narrow reduced motion',320,720,'light',true,'reduce'],
    ]){
      const browser=await launch()
      const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:reduced,colorScheme:theme})
      page.setDefaultTimeout(30000)
      await page.addInitScript(({theme,paused,reduced})=>{
        if(localStorage.getItem('portfolio-theme')===null)localStorage.setItem('portfolio-theme',theme)
        if(localStorage.getItem('portfolio-motion-paused')===null)localStorage.setItem('portfolio-motion-paused',String(paused&&reduced!=='reduce'))
      },{theme,paused,reduced})
      const guarded=await guard(page,local.origin,'local')
      try{
        if(!options.smartChatOnly)await check(label+' / navigation, theme, motion',()=>basics(page,local,theme,paused,width<500))
        if(width!==320&&!options.smartChatOnly){
          await check(label+' / recruiter',()=>recruiter(page,local))
          await check(label+' / command palette',()=>palette(page,local))
          await check(label+' / project and career details',()=>portfolioCases(page,local))
        }
        if(!options.smartChatOnly)await check(label+' / Atlas incident lifecycle',()=>incidents(page,local,paused))
        if(!options.smartChatOnly)await check(label+' / architecture and dependencies',()=>architecture(page,local,paused,width===1440))
        await check(label+' / unified local chat and terminal',()=>localChat(page,local,guarded,paused))
        await check(label+' / speech and send motion',()=>speechBrowser(page,local.base,{paused}))
        await check(label+' / caret-aware character rig',()=>characterMotionBrowser(page,local.base,{paused}))
        await check(label+' / browser integrity',()=>{
          assert.deepEqual(guarded.errors,[],'JavaScript runtime errors')
          assert.deepEqual(guarded.failed,[],'Failed local resources')
          assert.deepEqual(guarded.unexpected,[],'Unexpected outbound requests')
          assert.deepEqual(guarded.requests,[])
          assert(page.url().startsWith(local.base))
          return 'no console errors, local HTTP failures, or unintended outbound requests'
        })
      }finally{await browser.close()}
    }
    for(const [label,width,height,theme] of [['Mock Gemini desktop',1440,960,'light'],['Mock Gemini mobile',390,844,'dark']]){
      const browser=await launch()
      const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'no-preference',colorScheme:theme})
      page.setDefaultTimeout(30000)
      const guarded=await guard(page,mockSite.origin,'mock')
      try{
        await check(label+' / response states and fallback',()=>geminiMock(page,mockSite,guarded))
        await check(label+' / browser integrity',()=>{
          assert.deepEqual(guarded.errors,[])
          assert.deepEqual(guarded.failed,[])
          assert.deepEqual(guarded.unexpected,[])
          return 'all remote responses intercepted; no real Gemini requests'
        })
      }finally{await browser.close()}
    }
}
async function liveCheck(){
  const endpoint=options['live-endpoint']
  if(!endpoint){report('Optional live Gemini health','SKIP','Not requested; no real provider request');return}
  const url=new URL(endpoint),origin=options['live-origin']||'https://abhinayrasamsetti.github.io'
  const originUrl=new URL(origin)
  assert(url.protocol==='https:'&&url.pathname.endsWith('/ask')&&!url.search&&!url.hash&&!url.username&&!url.password,'Live endpoint must be HTTPS /ask without credentials or query')
  assert(originUrl.protocol==='https:'&&originUrl.origin===origin,'Live origin must be the exact HTTPS portfolio origin')
  const r=await fetch(url,{method:'POST',headers:{'content-type':'application/json','origin':origin},body:JSON.stringify({question:'What is Atlas?',contextTopic:'atlas'}),redirect:'error',cache:'no-store',signal:AbortSignal.timeout(16000)})
  assert.equal(r.status,200,'Live endpoint HTTP '+r.status+' (no retries; 429 may mean free quota exhausted)')
  assert.equal(r.headers.get('access-control-allow-origin'),origin,'CORS did not permit the specified portfolio origin')
  const data=await r.json()
  assert.equal(data.mode,'gemini')
  assert(typeof data.answer==='string'&&data.answer.trim().length>0,'No answer returned')
  return 'one public question; valid response and CORS, no retry'
}

const temp=await mkdtemp(resolve(tmpdir(),'abhinay-portfolio-qa-'))
let local,mockSite
try{
  await must('Offline unit regression tests',verifyUnit)
  let localDist,mockDist
  await must('Default local-only production build',async()=>{localDist=await build(temp,'local','');return 'isolated build, no configured proxy or API key'})
  await must('Optional mock-Gemini production build',async()=>{mockDist=await build(temp,'mock',MOCK);return 'isolated build, public mock URL only'})
  if(options.skipBrowser){
    report('Chromium end-to-end browser verification','SKIP','Explicitly requested --skip-browser; not a complete E2E pass')
  }else{
    local=await serve(localDist);mockSite=await serve(mockDist)
    await check('Chromium browser runner',()=>browserRun(local,mockSite))
  }
  if(options['live-endpoint'])await check('Optional live Gemini health (explicit)',liveCheck)
  else await liveCheck()
}catch(e){
  if(!results.some(r=>r.status==='FAIL')) report('Verification setup','FAIL',String(e?.message||e))
}finally{
  await Promise.all([local?.close(),mockSite?.close()].filter(Boolean))
  await rm(temp,{recursive:true,force:true}).catch(()=>{})
}
const reportObject={started,finished:new Date().toISOString(),results,counts:Object.fromEntries(['PASS','FAIL','SKIP'].map(s=>[s,results.filter(r=>r.status===s).length])),realProviderRequests:options['live-endpoint']?'At most one explicit health request':'None'}
console.log('\nPORTFOLIO VERIFICATION:',JSON.stringify(reportObject.counts))
if(options.report){
  const output=resolve(options.report)
  await mkdir(dirname(output),{recursive:true})
  await writeFile(output,JSON.stringify(reportObject,null,2)+'\n')
  console.log('Report:',output)
}
if(reportObject.counts.FAIL)process.exitCode=1
