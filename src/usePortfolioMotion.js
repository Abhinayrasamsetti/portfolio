import {useEffect} from 'react'

// The DOM remains fully readable at all times: reveal classes only animate already
// visible content; count-up overlays never change the underlying accessible value.
const revealSelector=[
  'main .section-heading','main .section-title','main .career-heading',
  '#experience .node','#experience .timeline','#career .career-role',
  '#career .career-metric','#career .career-record','#career .career-role-summary',
  '#skills .skill-panel','#about .skill-panel','#certifications .card',
  '#education .edu-row'
].join(',')
const countSelector='.fact-current strong,.career-metric-value'
const tiltSelector='.orbital-card,#projects .atlas-feature'
const trackedSelector=`${revealSelector},${countSelector},${tiltSelector}`

export default function usePortfolioMotion(paused,recruiter){
  useEffect(()=>{
    if(paused||recruiter)return
    const root=document.getElementById('root')
    if(!root)return
    const observed=new WeakSet()
    const reveals=new Set()
    const counted=new WeakSet()
    const tweens=new Map()
    const tilts=new Map()
    const pointerFine=window.matchMedia?.('(hover:hover) and (pointer:fine)').matches

    function stopCount(el){
      const animation=tweens.get(el)
      if(animation){cancelAnimationFrame(animation.frame);animation.overlay.remove()}
      tweens.delete(el)
      el.classList.remove('motion-counting')
      el.style.removeProperty('--motion-number-color')
    }
    function count(el){
      if(counted.has(el)||!el.isConnected)return
      counted.add(el)
      // Only unambiguous single numerical values; retain exact ranges/units untouched.
      const exact=el.textContent.trim()
      const match=exact.match(/^(\d+(?:\.\d+)?)(%?\+?)$/)
      if(!match)return
      const end=Number(match[1]),suffix=match[2],places=match[1].includes('.')?match[1].split('.')[1].length:0
      if(!end)return
      const color=getComputedStyle(el).color
      el.style.setProperty('--motion-number-color',color)
      el.classList.add('motion-counting')
      const overlay=document.createElement('span')
      overlay.className='motion-number-overlay'
      overlay.setAttribute('aria-hidden','true')
      const animatedText=document.createTextNode((Math.round(end*.42)).toFixed(places)+suffix)
      overlay.append(animatedText)
      el.append(overlay)
      const start=performance.now()
      const anim={frame:0,overlay};tweens.set(el,anim)
      function update(now){
        if(!el.isConnected||document.documentElement.dataset.motion==='paused'){stopCount(el);return}
        const t=Math.min(1,(now-start)/720)
        const eased=1-Math.pow(1-t,3)
        const v=end*(.42+.58*eased)
        animatedText.data=t>=1?exact:v.toFixed(places)+suffix
        if(t>=1){stopCount(el);return}
        anim.frame=requestAnimationFrame(update)
      }
      anim.frame=requestAnimationFrame(update)
    }
    function reveal(el){
      if(!el.matches(revealSelector))return
      reveals.add(el)
      el.classList.add('motion-in-view')
    }
    const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries){
        if(!isIntersecting)continue
        observer.unobserve(target)
        reveal(target)
        if(target.matches(countSelector))count(target)
      }
    },{threshold:.15}):null

    function bindTilt(el){
      if(!pointerFine||tilts.has(el))return
      let frame=0
      let point=null
      function reset(){
        if(frame)cancelAnimationFrame(frame)
        frame=0;point=null
        el.style.removeProperty('--motion-dx')
        el.style.removeProperty('--motion-dy')
        el.style.removeProperty('--motion-rx')
        el.style.removeProperty('--motion-ry')
        el.classList.remove('motion-reactive')
      }
      function move(evt){
        if(evt.pointerType!=='mouse'||document.documentElement.dataset.motion==='paused')return
        point={x:evt.clientX,y:evt.clientY}
        if(frame)return
        frame=requestAnimationFrame(()=>{
          frame=0;if(!point||!el.isConnected)return
          const rect=el.getBoundingClientRect()
          if(!rect.width||!rect.height)return
          const x=Math.max(-1,Math.min(1,2*(point.x-rect.left)/rect.width-1))
          const y=Math.max(-1,Math.min(1,2*(point.y-rect.top)/rect.height-1))
          el.classList.add('motion-reactive')
          el.style.setProperty('--motion-dx',`${x*7}px`)
          el.style.setProperty('--motion-dy',`${y*7}px`)
          el.style.setProperty('--motion-rx',`${-y*1.3}deg`)
          el.style.setProperty('--motion-ry',`${x*1.3}deg`)
        })
      }
      el.addEventListener('pointermove',move,{passive:true})
      el.addEventListener('pointerleave',reset)
      el.addEventListener('pointercancel',reset)
      tilts.set(el,()=>{reset();el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',reset);el.removeEventListener('pointercancel',reset)})
    }
    function register(el){
      if(observed.has(el))return
      observed.add(el)
      if(el.matches(tiltSelector))bindTilt(el)
      if(observer&&(el.matches(revealSelector)||el.matches(countSelector)))observer.observe(el)
    }
    root.querySelectorAll(trackedSelector).forEach(register)
    // Role/fact/case-study changes may mount distinct elements; only observe those.
    const changes=typeof MutationObserver==='function'?new MutationObserver(records=>{
      for(const record of records)for(const node of record.addedNodes){
        if(node.nodeType!==1)continue
        if(node.matches(trackedSelector))register(node)
        node.querySelectorAll(trackedSelector).forEach(register)
      }
      for(const [el,cleanup] of tilts)if(!el.isConnected){cleanup();tilts.delete(el)}
      for(const el of tweens.keys())if(!el.isConnected)stopCount(el)
      for(const el of reveals)if(!el.isConnected)reveals.delete(el)
    }):null
    changes?.observe(root,{childList:true,subtree:true})
    return()=>{
      observer?.disconnect()
      changes?.disconnect()
      for(const el of tweens.keys())stopCount(el)
      for(const cleanup of tilts.values())cleanup()
      for(const el of reveals)el.classList.remove('motion-in-view')
    }
  },[paused,recruiter])
}
