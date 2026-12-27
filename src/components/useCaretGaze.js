import { useEffect, useRef } from 'react'

const clamp=(value,low,high)=>Math.max(low,Math.min(high,value))

export function activeCaret(start,end,direction) {
  return direction==='backward'?start:end
}

// The input is single-line. Progress is the visible insertion position,
// including horizontal text scrolling, not the number of words typed.
export function caretGaze({textWidth=0,scrollLeft=0,viewportWidth=1,direction='ltr'}={}) {
  const width=Math.max(1,Number(viewportWidth)||1)
  const visible=direction==='rtl'?width-textWidth+Math.abs(scrollLeft):textWidth-scrollLeft
  const progress=clamp(visible/width,0,1)
  const eased=Math.sqrt(progress)
  // Raw art looks left. Its mirrored screen representation looks right.
  return {progress,x:1-4.5*eased,y:.25-.8*eased}
}

function actualCaret(input,ctx) {
  const style=getComputedStyle(input)
  const index=activeCaret(input.selectionStart??0,input.selectionEnd??0,input.selectionDirection)
  const before=input.value.slice(0,index)
  ctx.font=[style.fontStyle,style.fontWeight,style.fontSize,style.fontFamily].join(' ')
  if('fontKerning' in ctx)ctx.fontKerning=style.fontKerning
  const letter=Number.parseFloat(style.letterSpacing)||0
  if('letterSpacing' in ctx)ctx.letterSpacing=letter+'px'
  const textWidth=ctx.measureText(before).width+('letterSpacing' in ctx?0:Math.max(0,Array.from(before).length-1)*letter)
  const viewportWidth=input.clientWidth-(Number.parseFloat(style.paddingLeft)||0)-(Number.parseFloat(style.paddingRight)||0)
  return {index,...caretGaze({textWidth,scrollLeft:input.scrollLeft,viewportWidth,direction:style.direction})}
}

export function useCaretGaze({field,companion,visible,motionPaused,question,characterState,lastPrompt}) {
  const refresh=useRef(()=>{})
  const refreshGesture=useRef(()=>{})
  const currentState=useRef(characterState)
  const prompt=useRef(lastPrompt)
  prompt.current=lastPrompt
  const greeted=useRef(false)
  currentState.current=characterState
  useEffect(()=>{
    const input=field.current,el=companion.current
    if(!input||!el)return
    const ctx=document.createElement('canvas').getContext('2d')
    if(!ctx)return
    let frame=0,timer=0,gestureTimer=0,idleTimer=0,intersecting=typeof IntersectionObserver==='undefined',disposed=false
    const media=window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const allowed=()=>!disposed&&visible&&!motionPaused&&!media?.matches&&intersecting&&document.visibilityState==='visible'
    const write=()=>{
      frame=0
      if(!allowed())return
      const focused=document.activeElement===input
      el.dataset.gazeFocused=String(focused)
      if(focused&&(el.dataset.gesture==='wave'||el.dataset.gesture==='foot-swing')){clearTimeout(gestureTimer);el.dataset.gesture='none'}
      if(!focused)return
      const {index,progress,x,y}=actualCaret(input,ctx)
      el.style.setProperty('--pa-gaze-x',x.toFixed(3)+'px')
      el.style.setProperty('--pa-gaze-y',y.toFixed(3)+'px')
      el.dataset.gazeProgress=progress.toFixed(4)
      el.dataset.caretIndex=String(index)
    }
    const schedule=()=>{if(!frame&&allowed())frame=requestAnimationFrame(write)}
    const blink=()=>{
      if(!allowed())return
      el.dataset.blink='half'
      timer=setTimeout(()=>{
        if(!allowed())return
        el.dataset.blink='closed'
        timer=setTimeout(()=>{
          if(!allowed())return
          el.dataset.blink='half'
          timer=setTimeout(()=>{if(allowed()){el.dataset.blink='open';arm()}},62)
        },95)
      },48)
    }
    function arm(){clearTimeout(timer);if(allowed())timer=setTimeout(blink,3000+Math.random()*2400)}
    function showGesture(name,ms,next){
      if(!allowed())return
      clearTimeout(gestureTimer)
      el.dataset.gesture=name
      gestureTimer=setTimeout(()=>{el.dataset.gesture='none';next?.()},ms)
    }
    function idleGesture(){
      clearTimeout(idleTimer)
      if(!allowed()||currentState.current!=='idle'||document.activeElement===input)return
      idleTimer=setTimeout(()=>{
        if(allowed()&&currentState.current==='idle'&&document.activeElement!==input)showGesture('foot-swing',650,idleGesture)
      },9500+Math.random()*3500)
    }
    function stateGesture(){
      clearTimeout(gestureTimer);clearTimeout(idleTimer);el.dataset.gesture='none'
      if(!allowed())return
      if(currentState.current==='idle'){
        if(!greeted.current&&document.activeElement!==input){greeted.current=true;showGesture('wave',850,idleGesture)}
        else idleGesture()
      }else if(currentState.current==='answering'){
        // A real answer has already arrived; these are decorative reactions.
        const greeting=/^(hi|hello|hey|good (morning|evening|afternoon))\b/i.test(prompt.current||'')
        showGesture(greeting?'wave':'explain',700,()=>{if(currentState.current==='answering')showGesture('thumbs-up',760)})
      }
    }

    function sync(){
      const active=allowed()
      el.dataset.rigActive=String(active)
      if(!active){
        clearTimeout(timer);clearTimeout(gestureTimer);clearTimeout(idleTimer);if(frame)cancelAnimationFrame(frame);frame=0
        el.dataset.blink='open';el.dataset.gazeFocused='false';el.dataset.gesture='none'
      }else{schedule();arm();stateGesture()}
    }
    const events=['focus','blur','input','keydown','keyup','click','select','scroll','pointerup']
    for(const event of events)input.addEventListener(event,schedule)
    const selection=()=>{if(document.activeElement===input)schedule()}
    document.addEventListener('selectionchange',selection)
    document.addEventListener('visibilitychange',sync)
    media?.addEventListener?.('change',sync)
    let observer
    if(typeof IntersectionObserver!=='undefined'){
      observer=new IntersectionObserver(([entry])=>{intersecting=entry.isIntersecting;sync()},{threshold:[0,.01]})
      observer.observe(el)
    }
    refresh.current=schedule
    refreshGesture.current=stateGesture
    sync()
    return ()=>{
      disposed=true;clearTimeout(timer);clearTimeout(gestureTimer);clearTimeout(idleTimer);if(frame)cancelAnimationFrame(frame);observer?.disconnect()
      for(const event of events)input.removeEventListener(event,schedule)
      document.removeEventListener('selectionchange',selection)
      document.removeEventListener('visibilitychange',sync)
      media?.removeEventListener?.('change',sync)
      el.dataset.rigActive='false';el.dataset.blink='open';el.dataset.gazeFocused='false';el.dataset.gesture='none'
      refresh.current=()=>{};refreshGesture.current=()=>{}
    }
  },[field,companion,visible,motionPaused])
  useEffect(()=>{refresh.current()},[question])
  useEffect(()=>{refreshGesture.current()},[characterState])
}
