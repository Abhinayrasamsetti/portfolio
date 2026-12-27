import assert from 'node:assert/strict'

// Runs in an existing isolated Chromium page with all provider traffic
// blocked or mocked by the caller. No real camera/microphone/model request.
export async function characterMotionBrowser(page,base,{paused=false}={}){
 await page.goto(base+'?motion-test=1#assistant',{waitUntil:'domcontentloaded'})
 await page.evaluate(()=>window.scrollTo({top:document.querySelector('.pa-shell').getBoundingClientRect().top+scrollY-65,behavior:'instant'}))
 const inline=page.locator('#pa-inline-workspace-chat-panel')
 const state=async(panel,key,val)=>page.waitForFunction(({selector,key,val})=>document.querySelector(selector+' .pa-composer-perch')?.dataset[key]===val,{selector:'#'+await panel.getAttribute('id'),key,val})
 await state(inline,'rigActive',String(!paused))
 const checkWall=async panel=>{
  const g=await panel.evaluate(e=>{
   const input=e.querySelector('.pa-inputrow input').getBoundingClientRect(),wall=e.querySelector('.pa-brick-extension').getBoundingClientRect()
   return {top:Math.abs(wall.top-input.top),bottom:Math.abs(wall.bottom-input.bottom),right:input.left-wall.right,width:document.documentElement.scrollWidth<=innerWidth+1}
  })
  assert(g.top<=2&&g.bottom<=2&&g.right>=7&&g.right<=10.5&&g.width,JSON.stringify(g))
 }
 const checkCaret=async panel=>{
  const field=panel.locator('.pa-inputrow input'),perch=panel.locator('.pa-composer-perch')
  const text='How does Atlas correlate alerts across Kubernetes, infrastructure and cloud services?'
  await field.fill(text);await field.press('End')
  if(paused){assert.equal(await perch.getAttribute('data-rig-active'),'false');return}
  await state(panel,'caretIndex',String(text.length))
  const end=await perch.evaluate(e=>({progress:Number(e.dataset.gazeProgress),x:parseFloat(e.style.getPropertyValue('--pa-gaze-x'))}))
  await field.press('Home');await state(panel,'caretIndex','0')
  const start=await perch.evaluate(e=>({progress:Number(e.dataset.gazeProgress),x:parseFloat(e.style.getPropertyValue('--pa-gaze-x'))}))
  assert(end.progress>start.progress&&end.x<start.x,JSON.stringify({end,start}))
  await field.press('ArrowRight');await state(panel,'caretIndex','1')
  await field.evaluate(e=>{e.setSelectionRange(5,12,'backward');e.dispatchEvent(new Event('select',{bubbles:true}))})
  await state(panel,'caretIndex','5')
  await field.press('End');await field.press('Backspace');await state(panel,'caretIndex',String(text.length-1))
  await checkWall(panel)
 }
 await checkCaret(inline)
 if(!paused){
  const perch=inline.locator('.pa-composer-perch')
  await page.evaluate(()=>{const el=document.querySelector('#pa-inline-workspace-chat-panel .pa-composer-perch');window.__blinkStates=[];window.__blinkWatch=new MutationObserver(()=>window.__blinkStates.push(el.dataset.blink));window.__blinkWatch.observe(el,{attributes:true,attributeFilter:['data-blink']})})
  await page.waitForFunction(()=>window.__blinkStates.includes('half')&&window.__blinkStates.includes('closed')&&window.__blinkStates.includes('open'),null,{timeout:9000})
  await page.evaluate(()=>window.__blinkWatch.disconnect())
  const leg=inline.locator('.pa-rig-leg-0')
  assert.equal(await leg.evaluate(e=>getComputedStyle(e).animationName),'pa-rig-leg-swing')
  // Inspect the intermittent animation's own keyframes instead of assuming
  // a continuously swinging leg during a resting interval.
  const motion=await leg.evaluate(e=>e.getAnimations()[0]?.effect.getKeyframes().map(k=>k.transform))
  assert(motion?.some(t=>t.includes('1.6deg')),'Independent lower-leg animation has a bounded micro-motion keyframe')
  await inline.locator('.pa-inputrow input').fill('hello')
  await inline.locator('.pa-inputrow input').press('Enter')
  await state(inline,'gesture','wave')
  assert.match(await inline.locator('.pa-character-rig > image').getAttribute('href'),/assistant-character\/answering\.webp$/)
  assert.equal(await inline.locator('.pa-character-gesture').count(),0,'Never switch whole model to a new face')
  await state(inline,'gesture','thumbs-up')
  assert(await inline.locator('.pa-rig-thumb-patch').isVisible())
  assert.match(await inline.locator('.pa-character-rig > image').getAttribute('href'),/assistant-character\/answering\.webp$/)
  await page.waitForTimeout(1300)
 }else{
  assert.equal(await inline.locator('.pa-character-rig').evaluate(e=>getComputedStyle(e).opacity),'0')
 }
 await page.evaluate(()=>window.dispatchEvent(new CustomEvent('portfolio:open-chat',{detail:{mode:'chat'}})))
 const modal=page.locator('#pa-modal-workspace-chat-panel')
 await modal.waitFor({state:'visible'})
 await state(modal,'rigActive',String(!paused))
 await state(inline,'rigActive','false')
 await checkCaret(modal)
 await checkWall(modal)
 await page.getByRole('dialog',{name:'Ask Abhinay'}).getByRole('tab',{name:'Terminal'}).click()
 assert.equal(await modal.locator('.pa-character-rig').count(),0,'Terminal unmounts the motion rig')
 await page.getByRole('dialog',{name:'Ask Abhinay'}).getByRole('tab',{name:'Chat'}).click()
 await state(modal,'rigActive',String(!paused))
 await page.getByRole('dialog',{name:'Ask Abhinay'}).getByRole('button',{name:'Close chat'}).click()
 await modal.waitFor({state:'hidden'})
 return 'caret start/end, selection and backspace, blink sequence, independent leg swing, wrist-only wave/thumb gestures, face preservation, wall geometry, hidden/terminal cleanup; reduced motion static'
}
