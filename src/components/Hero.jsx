import {useEffect,useState,useRef} from 'react'
import './hero-orbit.css'
import ExperienceClock from './ExperienceClock.jsx'

const facts=[
  {value:'99.9%',title:'Infrastructure SLA',detail:'950+ enterprise servers',link:'#career'},
  {value:'5+',title:'Enterprise engagements',detail:'Customer-facing delivery',link:'#career'},
  {value:'60%+',title:'Manual effort reduction',detail:'Contributed to AI-assisted workflows',link:'#career'},
  {value:'900+',title:'ServiceNow users',detail:'Platform administration',link:'#career'}
]
const destinations=[
  {key:'work',label:'Selected work',sub:'Atlas & DiagramMint',href:'#projects',num:'01'},
  {key:'lab',label:'Atlas lab',sub:'Try the incident flow',href:'#atlas-lab',num:'02'},
  {key:'architecture',label:'Architecture',sub:'Explore system layers',href:'#architecture',num:'03'},
  {key:'career',label:'Career impact',sub:'View professional work',href:'#career',num:'04'}
]
// Deterministic latitude-longitude projection, no external assets or rendering engine.
const points=Array.from({length:460},(_,i)=>{
  const y=1-2*(i+.5)/460
  const rr=Math.sqrt(1-y*y)
  const theta=i*Math.PI*(3-Math.sqrt(5))
  const x=rr*Math.cos(theta),z=rr*Math.sin(theta)
  return {x:300+x*143,y:219+y*143,z,r:z>0?1.45:.9,opacity:z>0?.36+z*.5:.08}
}).sort((p,q)=>p.z-q.z)
const stars=Array.from({length:36},(_,i)=>({x:((i*127+43)%590)+5,y:((i*197+61)%390)+8,r:i%5===0?1.5:.8,o:.12+(i%4)*.08}))
const bgStars=Array.from({length:42},(_,i)=>({x:(i*163+73)%1440,y:(i*101+41)%750,r:i%7===0?2:1.2}))

function ConstellationBackdrop(){
  return <svg className="orbit-background" viewBox="0 0 1440 750" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g stroke="currentColor" strokeWidth=".65" fill="none">
      {bgStars.map((p,i)=>{const next=bgStars[(i+5)%bgStars.length];return Math.hypot(next.x-p.x,next.y-p.y)<410?<path key={i} d={`M${p.x} ${p.y}L${next.x} ${next.y}`}/>:null})}
    </g>
    {bgStars.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={p.r} fill="currentColor"/>)}
  </svg>
}
function OrbitalAtlas(){
  return <div className="orbital-card">
    <div className="orbital-top"><span><i/> ARCHITECTURE / CONSTELLATION</span><span>INTERACTIVE MAP</span></div>
    <div className="orbital-stage">
      <svg className="orbital-svg" viewBox="0 0 600 438" aria-hidden="true">
        <defs>
          <radialGradient id="orb-core-a"><stop offset="0%" stopColor="#317f78" stopOpacity=".56"/><stop offset="58%" stopColor="#143943" stopOpacity=".55"/><stop offset="100%" stopColor="#091c2c" stopOpacity=".3"/></radialGradient>
          <radialGradient id="orb-aura-a"><stop offset="35%" stopColor="#73e8cf" stopOpacity="0"/><stop offset="68%" stopColor="#41bcaa" stopOpacity=".11"/><stop offset="100%" stopColor="#2fbaaa" stopOpacity="0"/></radialGradient>
          <linearGradient id="orb-ring-a"><stop stopColor="#6cf0c8" stopOpacity=".04"/><stop offset="47%" stopColor="#8af9d5" stopOpacity=".85"/><stop offset="100%" stopColor="#6cf0c8" stopOpacity=".03"/></linearGradient>
          <filter id="orb-glow-a" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        {stars.map((s,i)=><circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={s.o} fill="#a1ebdc"/>)}
        <circle cx="300" cy="219" r="211" fill="url(#orb-aura-a)"/>
        <g stroke="#426773" fill="none" opacity=".4">
          <path d="M0 219H600M300 0V438" strokeDasharray="3 8"/>
          <circle cx="300" cy="219" r="193" strokeDasharray="1 7"/>
          <circle cx="300" cy="219" r="167"/>
        </g>
        <g fill="none" stroke="#345d69" strokeWidth="1.1">
          <path d="M35 99H93L158 149"/><path d="M565 99H507L442 149"/><path d="M35 339H93L160 289"/><path d="M565 339H507L440 289"/>
        </g>
        <g className="orbit-telemetry" fill="none" stroke="#89fbd9" strokeWidth="1.8" strokeDasharray="5 46">
          <path d="M35 99H93L158 149"/><path d="M565 99H507L442 149"/><path d="M35 339H93L160 289"/><path d="M565 339H507L440 289"/>
        </g>
        <circle cx="300" cy="219" r="146" fill="url(#orb-core-a)" stroke="#81e4d3" strokeOpacity=".55" strokeWidth="1.2"/>
        <g className="orb-point-cloud">
          {points.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={p.r} opacity={p.opacity} fill="#84efcd"/>)}
          <g stroke="#9af1de" strokeOpacity=".13" fill="none" strokeWidth=".7">
            <ellipse cx="300" cy="219" rx="68" ry="144"/><ellipse cx="300" cy="219" rx="115" ry="144"/><ellipse cx="300" cy="219" rx="142" ry="55"/>
          </g>
        </g>
        <g className="orbital-ring" fill="none" stroke="url(#orb-ring-a)" strokeWidth="1.3">
          <ellipse cx="300" cy="219" rx="209" ry="73" transform="rotate(-23 300 219)"/>
          <ellipse cx="300" cy="219" rx="194" ry="61" transform="rotate(55 300 219)"/>
        </g>
        <g className="orbiting-signal">
          <circle cx="493" cy="219" r="3" fill="#aefee6" filter="url(#orb-glow-a)"/>
        </g>
        <g className="orbiting-signal reverse-orbit">
          <circle cx="133" cy="219" r="2.5" fill="#8bc9f6" filter="url(#orb-glow-a)"/>
        </g>
        <circle cx="300" cy="219" r="48" fill="#102e37" stroke="#9aefda" strokeOpacity=".85"/>
        <path d="M273 218l27-19 27 19-27 19zm0-14 27-19 27 19-27 19z" fill="none" stroke="#abffea" strokeWidth="1.6" filter="url(#orb-glow-a)"/>
        <text x="300" y="252" fill="#ccefe5" textAnchor="middle" fontSize="9.5" letterSpacing="1.8">ORCHESTRATE</text>
        <text x="300" y="418" fill="#6d9d9f" textAnchor="middle" fontSize="10" letterSpacing="2.2">SIGNALS  /  CONTEXT  /  ACTION</text>
      </svg>
      <div className="orbital-links" aria-label="Explore connected areas of the portfolio">
        {destinations.map(d=><a key={d.key} href={d.href} className={`orbital-link orbit-${d.key}`}><span className="orbit-index"><i/>{d.num}</span><strong>{d.label}</strong><small>{d.sub}</small><span className="orbit-arrow" aria-hidden="true">→</span></a>)}
      </div>
    </div>
    <div className="orbital-bottom"><span><i/> SYSTEM THINKING</span><span>SELECT A NODE TO EXPLORE</span></div>
  </div>
}
function FactStrip({paused}){
  const [active,setActive]=useState(0)
  const [interacting,setInteracting]=useState(false)
  const strip=useRef(null)
  useEffect(()=>{
    if(paused||interacting)return
    const id=window.setInterval(()=>setActive(i=>(i+1)%facts.length),4600)
    return()=>window.clearInterval(id)
  },[paused,interacting])
  const fact=facts[active]
  return <div className="orbit-facts" ref={strip} onMouseEnter={()=>setInteracting(true)} onMouseLeave={()=>{if(!strip.current?.contains(document.activeElement))setInteracting(false)}} onFocus={()=>setInteracting(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setInteracting(false)}}>
    <div className="fact-strip-label"><span><i/> PROFESSIONAL IMPACT</span><small>SELECT A HIGHLIGHT</small></div>
    <a className="fact-current" href={fact.link} key={fact.title}><strong>{fact.value}</strong><span><b>{fact.title}</b><small>{fact.detail}</small></span><span className="fact-current-arrow" aria-hidden="true">→</span></a>
    <div className="fact-tabs" aria-label="Select professional impact highlight">{facts.map((f,i)=><button type="button" key={f.title} className={i===active?'selected':''} aria-pressed={i===active} aria-label={`Show ${f.value} ${f.title}`} onClick={()=>setActive(i)}><b>{f.value}</b><span>{f.title}</span></button>)}</div>
  </div>
}
export default function Hero({onRecruiter,motionPaused,motionDisabled,onMotionToggle}){
  function ask(){
    window.dispatchEvent(new CustomEvent('portfolio:open-chat'))
  }
  return <header id="top" className="hero orbital-hero" tabIndex="-1">
    <ConstellationBackdrop/>
    <div className="wrap orbital-wrap">
      <div className="orbit-status"><span><i/> SYSTEMS · RELIABILITY · AUTOMATION</span><button type="button" className="orbit-motion-toggle" aria-pressed={motionPaused} disabled={motionDisabled} title={motionDisabled?'Motion reduced by your system preference':undefined} onClick={onMotionToggle}><span className={motionPaused?'orbit-play-icon':'orbit-pause-icon'} aria-hidden="true"/>{motionDisabled?'Motion reduced':motionPaused?'Resume motion':'Pause motion'}</button></div>
      <ExperienceClock/>
      <div className="hero-grid orbital-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="online-dot"/> HYDERABAD, INDIA <span className="tiny-divider"/> IMPLEMENTATION ARCHITECT</div>
          <h1>Engineering<br/> <span>systems that<br/> stay up.</span></h1>
          <p className="hero-name">Jagadeeswar Abhinay Rasamsetti</p>
          <p className="hero-summary">I design and deliver enterprise AIOps, infrastructure automation and cloud platforms, from discovery and architecture design to implementation with customer-specific integrations and handover.</p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary orbit-ask" onClick={ask}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 2v5m0 10v5M2 12h5m10 0h5M5 5l4 4m6 6 4 4M5 19l4-4m6-6 4-4"/><circle cx="12" cy="12" r="4"/></svg> Ask Abhinay <span>→</span></button>
            <a className="btn btn-ghost" href="#projects">Explore work <span>→</span></a>
            <button type="button" className="hero-recruiter-text" onClick={onRecruiter}>Recruiter view →</button>
          </div>
          <div className="hero-tags"><span>Agentic AIOps</span><span>Platform Engineering</span><span>ServiceNow</span></div>
        </div>
        <OrbitalAtlas/>
      </div>
      <FactStrip paused={motionPaused}/>
    </div>
  </header>
}
