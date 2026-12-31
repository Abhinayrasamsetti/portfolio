// Browser-only speech fixture. Never uses a real microphone or vendor recognition.
import assert from 'node:assert/strict'
export async function speechBrowser(page,base,{paused=false}={}){
  await page.addInitScript(()=>{
    const unsupported=new URL(location.href).searchParams.has('speech-unsupported')
    window.__voiceQA={count:0,start:0,stop:0,abort:0,instance:null}
    class MockRecognition{
      constructor(){window.__voiceQA.count++;window.__voiceQA.instance=this}
      start(){window.__voiceQA.start++;this.onstart?.({})}
      stop(){window.__voiceQA.stop++}
      abort(){window.__voiceQA.abort++}
    }
    Object.defineProperty(window,'SpeechRecognition',{value:unsupported?undefined:MockRecognition,configurable:true})
    Object.defineProperty(window,'webkitSpeechRecognition',{value:undefined,configurable:true})
  })
  await page.goto(base+'?speech-test=1#assistant',{waitUntil:'domcontentloaded'})
  // A hash-only navigation would not install addInitScript on an existing page.
  // Never touch the real browser recognition API if injection did not run.
  await page.waitForFunction(()=>window.__voiceQA&&typeof window.SpeechRecognition==='function')
  await page.evaluate(()=>window.scrollTo({top:document.querySelector('.pa-shell').getBoundingClientRect().top+scrollY-65,behavior:'instant'}))
  const inline=page.locator('#pa-inline-workspace-chat-panel')
  const i=inline.locator('.pa-inputrow input')
  const mic=inline.getByRole('button',{name:'Start voice input'})
  await mic.waitFor()
  await page.waitForFunction(()=>!document.querySelector('#pa-inline-workspace-chat-panel .pa-mic')?.disabled)
  assert(await mic.isEnabled())
  const geometry=async panel=>{
    let g
    for(let attempt=0;attempt<15;attempt++){
    await panel.locator('.pa-inputrow input').scrollIntoViewIfNeeded()
    g=await panel.evaluate(el=>{
      const rect=el.getBoundingClientRect(),input=el.querySelector('.pa-inputrow input').getBoundingClientRect()
      const strip=el.querySelector('.pa-fact-strip'),composer=el.querySelector('.pa-form'),log=el.querySelector('.pa-log')
      const row=el.querySelector('.pa-inputrow').getBoundingClientRect(),scene=el.querySelector('.pa-character-scene').getBoundingClientRect(),wall=el.querySelector('.pa-brick-extension').getBoundingClientRect(),statusText=el.querySelector('.pa-perch-hint > span:first-of-type')?.getBoundingClientRect(),dots=el.querySelector('.pa-companion-activity')?.getBoundingClientRect()
      return {width:document.documentElement.scrollWidth<=innerWidth+1,composer:input.bottom<=rect.bottom+1&&input.bottom<=innerHeight+1&&composer.getBoundingClientRect().bottom<=rect.bottom+1,readable:!strip.getClientRects().length||strip.querySelector('.pa-fact-text').scrollWidth<=strip.querySelector('.pa-fact-text').clientWidth+1,log:Math.round(log.getBoundingClientRect().height),perch:Math.abs((row.top-scene.top)/scene.height-.655)<=.035&&(row.left-scene.left-scene.width*.814)>=7&&(row.left-scene.left-scene.width*.814)<=10.5&&!el.querySelector('.pa-perch-ledge')&&Math.abs(wall.top-input.top)<=1.5&&Math.abs(wall.bottom-input.bottom)<=1.5&&(input.left-wall.right)>=7&&(input.left-wall.right)<=10.5&&(!dots||!statusText||dots.left>=statusText.right),deltas:{coping:(row.top-scene.top)/scene.height-.655,joint:scene.left+scene.width*.814-row.left,wallTop:wall.top-input.top,wallBottom:wall.bottom-input.bottom,wallRight:wall.right-input.left,dotGap:dots&&statusText?dots.left-statusText.right:null}}
    })
    if(g.width&&g.composer&&g.readable&&g.log>=40&&g.perch)return g
    await page.waitForTimeout(40)
    }
    assert(g.width&&g.composer&&g.readable&&g.log>=40&&g.perch,JSON.stringify(g))
    return g
  }
  const initial=await inline.locator('.pa-user').count()
  assert.equal(await inline.locator('.pa-form .pa-character').count(),1)
  await page.waitForFunction(()=>Array.from(document.querySelectorAll('#pa-inline-workspace-chat-panel .pa-character img')).filter(i=>i.naturalWidth===512&&i.naturalHeight===512).length===6)
  await geometry(inline)
  assert.equal(await inline.locator('.pa-explorer button').count(),8)
  if(!await inline.locator('.pa-chat-tools').evaluate(el=>el.open))await inline.locator('.pa-chat-tools summary').click()
  await inline.getByRole('button',{name:'Explore Cooking'}).click()
  assert.equal(await i.inputValue(),'Does Abhinay enjoy cooking?')
  assert.equal(await inline.locator('.pa-user').count(),initial,'Explorer must never submit')
  if(paused) assert.equal(await inline.locator('.pa-explorer-core').evaluate(el=>getComputedStyle(el,'::after').animationName),'none')
  await i.fill('Tell me')
  await mic.click()
  await inline.getByRole('button',{name:'Stop voice input'}).waitFor()
  assert.equal(await inline.locator('.pa-mic').getAttribute('data-listening'),'true')
  assert(await inline.locator('.pa-wave').isVisible())
  if(paused)assert.equal(await inline.locator('.pa-wave i').first().evaluate(el=>getComputedStyle(el).animationName),'none')
  await page.evaluate(()=>window.__voiceQA.instance.onresult({resultIndex:0,results:[Object.assign([{transcript:'about Nutanix'}],{isFinal:false})]}))
  await inline.locator('.pa-interim').waitFor()
  assert.match(await inline.locator('.pa-interim').textContent(),/about Nutanix/)
  assert.equal(await i.inputValue(),'Tell me')
  assert.equal(await inline.locator('.pa-mic').getAttribute('data-transcribing'),'true')
  await geometry(inline)
  await page.evaluate(()=>{const r={resultIndex:0,results:[Object.assign([{transcript:'about Nutanix'}],{isFinal:true})]};window.__voiceQA.instance.onresult(r);window.__voiceQA.instance.onresult(r)})
  await page.waitForFunction(()=>document.querySelector('#pa-inline-workspace-chat-panel .pa-inputrow input')?.value==='Tell me about Nutanix')
  assert.equal(await i.inputValue(),'Tell me about Nutanix')
  assert.equal(await inline.locator('.pa-user').count(),initial,'Voice draft must not auto-submit')
  await inline.getByRole('button',{name:'Stop voice input'}).click()
  await page.evaluate(()=>window.__voiceQA.instance.onend?.({}))
  await inline.getByRole('button',{name:'Start voice input'}).waitFor()
  assert.equal(await inline.locator('.pa-wave').count(),0)
  assert.equal(await page.evaluate(()=>window.__voiceQA.stop),1)
  // Explicit Ask is the only submit path; a local technology answer is not a model call.
  await i.press('Enter')
  await page.waitForFunction(n=>document.querySelectorAll('#pa-inline-workspace-chat-panel .pa-user').length>n,initial)
  const user=inline.locator('.pa-user').last()
  assert.match(await user.textContent(),/Tell me about Nutanix/)
  assert(await user.evaluate(el=>el.classList.contains('pa-arriving')))
  if(paused)assert.equal(await user.evaluate(el=>getComputedStyle(el).animationName),'none')
  else assert.equal(await user.evaluate(el=>getComputedStyle(el).animationName),'pa-send-arrive')
  assert.match(await inline.locator('.pa-guide').last().textContent(),/20 Nutanix hosts/)
  assert(await inline.locator('.pa-guide').last().evaluate(el=>el.classList.contains('pa-arriving')))
  await geometry(inline)
  // Opening modal during a second session stops the hidden inline microphone.
  await inline.getByRole('button',{name:'Start voice input'}).click()
  await page.locator('.pa-header-open').click()
  const dialog=page.getByRole('dialog',{name:'Ask Abhinay'});await dialog.waitFor()
  const modal=dialog.locator('#pa-modal-workspace-chat-panel')
  assert.equal(await page.evaluate(()=>window.__voiceQA.abort),1)
  assert.equal(await page.evaluate(()=>window.__voiceQA.instance.onresult===null),true)
  assert.equal(await modal.locator('.pa-user.pa-arriving').count(),0,'History must not replay on modal open')
  // The shared draft accepts final transcripts without auto-send; cap safely.
  const mi=modal.locator('.pa-inputrow input')
  assert.equal(await modal.locator('.pa-form .pa-character').count(),1)
  // Current modal intentionally starts with tools collapsed. Open before selecting.
  if(!await modal.locator('.pa-chat-tools').evaluate(el=>el.open))await modal.locator('.pa-chat-tools summary').click()
  await modal.getByRole('button',{name:'Explore Acting'}).click()
  assert.equal(await mi.inputValue(),'Does Abhinay act?')
  assert.equal(await modal.locator('.pa-user').count(),initial+1,'Explorer must not add a turn')
  await mi.fill('x'.repeat(395))
  await modal.getByRole('button',{name:'Start voice input'}).click()
  await page.evaluate(()=>window.__voiceQA.instance.onresult({resultIndex:0,results:[Object.assign([{transcript:'a long transcript'}],{isFinal:true})]}))
  await page.waitForFunction(()=>document.querySelector('#pa-modal-workspace-chat-panel .pa-inputrow input')?.value.length===400)
  assert.equal((await mi.inputValue()).length,400)
  const sent=await modal.locator('.pa-user').count()
  await modal.getByRole('button',{name:'Cancel voice input'}).click()
  assert.equal(await modal.locator('.pa-wave').count(),0)
  assert.equal(await modal.locator('.pa-user').count(),sent)
  // Permission error is graceful; typed input remains usable.
  await mi.fill('typed fallback')
  await modal.getByRole('button',{name:'Start voice input'}).click()
  await page.evaluate(()=>window.__voiceQA.instance.onerror?.({error:'not-allowed'}))
  await modal.locator('.pa-speech-summary').filter({hasText:/permission was denied/i}).waitFor()
  assert.match(await modal.locator('.pa-speech-summary').textContent(),/permission was denied/i)
  assert.equal(await mi.inputValue(),'typed fallback')
  await geometry(modal)
  await modal.getByRole('button',{name:'Start voice input'}).click()
  await page.evaluate(()=>window.__voiceQA.instance.onresult({resultIndex:0,results:[Object.assign([{transcript:'some interim text'}],{isFinal:false})]}))
  await geometry(modal)
  await dialog.getByRole('tab',{name:'Terminal'}).click()
  assert.equal(await dialog.locator('.pa-mic').count(),0)
  await dialog.getByRole('tab',{name:'Chat'}).click()
  await modal.getByRole('button',{name:'Start voice input'}).waitFor()
  assert.equal(await page.evaluate(()=>window.__voiceQA.instance.onresult===null),true,'Terminal switch must abort active recognition')
  assert.equal(await modal.locator('.pa-wave').count(),0)
  await modal.getByRole('button',{name:'Start voice input'}).click()
  await dialog.getByRole('button',{name:'Close chat'}).click()
  assert.equal(await page.evaluate(()=>window.__voiceQA.instance.onresult===null),true,'Modal close must abort recognition')
  assert.equal(await inline.locator('.pa-wave').count(),0)
  // Unsupported feature simulation; same browser, no access to a real mic.
  await page.goto(base+'?speech-unsupported=1#assistant',{waitUntil:'domcontentloaded'})
  await inline.getByRole('button',{name:'Start voice input'}).waitFor()
  assert(await inline.getByRole('button',{name:'Start voice input'}).isDisabled())
  assert.match(await inline.locator('.pa-form-note').textContent(),/Voice unavailable/i)
  await i.fill('typed question')
  assert.equal(await i.inputValue(),'typed question')
  assert.equal(await page.evaluate(()=>window.__voiceQA.start),0)
  return 'Explorer: eight topic nodes, editable selection only, seated composer mascot, six decoded poses with integrated illustrated brick wall and input-connected equal-height brick wall and nonoverlapping activity dots; mock microphone: draft, interim/final, cap, dedup, stop/cancel/error/unsupported, modal/terminal cleanup, composer geometry, entry motion; no real audio'
}
