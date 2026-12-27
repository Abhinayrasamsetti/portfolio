import {useEffect,useState} from 'react'
import {ARCHITECTURE_PRODUCT_NAME} from '../../gemini-proxy/architecture-project.mjs'
import './archforge-promo.css'
const scenes=[
 {title:'01 / From requirements',headline:'Start with the system, not the canvas.',detail:'Describe a customer-facing service and its data flow. The local assistant turns explicit flows into a draft.'},
 {title:'02 / Editable architecture',headline:'Make the design your own.',detail:'Inspect the gateway, API, database and async worker. Adjust components, ports, labels and groups.'},
 {title:'03 / Show the flow',headline:'Bring the request journey to life.',detail:'Use color-coded motion steps to explain API traffic, database access and asynchronous events.'},
 {title:'04 / Present and share',headline:'Tell the architecture story.',detail:'Preview a sequence and export the diagram as an editable .arch file or animated SVG/HTML.'}
]
const paths=['M117 160H206','M302 160H390','M488 160H563','M439 210V274H563']
const nodes=[{x:25,y:108,w:94,label:'Customers',sub:'HTTPS',icon:'M-8 1a8 8 0 1 1 16 0a8 8 0 1 1 -16 0M-16 22q0-12 16-12t16 12'},
{x:206,y:108,w:96,label:'Gateway',sub:'API edge',icon:'M-13-8H13V13H-13ZM-7-2H7M-7 4H7M-2 10H7'},
{x:390,y:108,w:98,label:'Order API',sub:'Service',icon:'M-7-9L-16 0l9 9M7-9l9 9-9 9M1-14l-2 28'},
{x:563,y:108,w:112,label:'PostgreSQL',sub:'Data tier',icon:'M-16-8c0-10 32-10 32 0v20c0 10-32 10-32 0zM-16-8c0 10 32 10 32 0M-16 2c0 10 32 10 32 0'},
{x:563,y:239,w:112,label:'Event worker',sub:'Async jobs',icon:'M-14-12H14V-2H-14ZM-14 4H14V14H-14ZM-9-7H-6M-9 9H-6'}]
export default function ArchForgePromo(){
 const reduced=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='paused'
 const [paused,setPaused]=useState(reduced),[step,setStep]=useState(0),[inView,setInView]=useState(false)
 const [host,setHost]=useState(null)
 useEffect(()=>{if(!host)return;const observer=new IntersectionObserver(entries=>setInView(entries[0].isIntersecting),{threshold:.25});observer.observe(host);return()=>observer.disconnect()},[host])
 useEffect(()=>{if(paused||!inView)return;const timer=setInterval(()=>setStep(n=>(n+1)%scenes.length),4400);return()=>clearInterval(timer)},[paused,inView])
 useEffect(()=>{const media=window.matchMedia?.('(prefers-reduced-motion: reduce)');const stop=()=>{if(reduced())setPaused(true)};media?.addEventListener?.('change',stop);const o=new MutationObserver(stop);o.observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});return()=>{media?.removeEventListener?.('change',stop);o.disconnect()}},[])
 const current=scenes[step],active=!paused&&inView
 return <div className="af-promo" ref={setHost} data-step={step} data-active={active} aria-label={ARCHITECTURE_PRODUCT_NAME+' animated product walkthrough'}>
   <div className="af-promo-bar"><span><i/> {ARCHITECTURE_PRODUCT_NAME.toUpperCase()} / PRODUCT WALKTHROUGH</span><span>ILLUSTRATIVE USE CASE</span></div>
   <div className="af-promo-stage">
     <div className="af-promo-copy" key={step}>
       <small>{current.title}</small><h4>{current.headline}</h4><p>{current.detail}</p>
       {step===0?<div className="af-prompt"><b>Prompt</b><span>Customers → Gateway → Order API → PostgreSQL<br/>Order API → Event worker</span></div>:step===3?<div className="af-output"><span>.ARCH</span><span>SVG</span><span>HTML</span></div>:<div className="af-output"><span>HTTP</span><span>DATA</span><span>EVENTS</span></div>}
     </div>
     <svg className="af-promo-diagram" viewBox="0 0 710 350" role="img" aria-label="Example e-commerce request flows: customers, gateway, order API, database and asynchronous event worker">
       <defs><pattern id="af-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#284d5a" strokeOpacity=".42" strokeWidth=".7"/></pattern><marker id="af-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#71c4b9"/></marker></defs>
       <rect x="0" y="0" width="710" height="350" rx="15" fill="#0c2632"/><rect x="0" y="0" width="710" height="350" rx="15" fill="url(#af-grid)"/>
       <rect x="185" y="67" width="510" height="266" rx="14" stroke="#476d78" strokeDasharray="6 6" fill="#1a48501c"/>
       <text x="199" y="88" fill="#96b6bd" fontSize="11" letterSpacing="1.3">APPLICATION BOUNDARY</text>
       {paths.map((d,i)=><g key={d}><path d={d} fill="none" stroke="#71c4b9" strokeWidth="2" markerEnd="url(#af-arrow)"/><path className={'af-flow af-flow-'+i} d={d} fill="none" stroke={i===3?'#bca5ff':'#91ffdb'} strokeWidth="4" strokeLinecap="round" strokeDasharray="9 25" style={{animationDelay:(i*.28)+'s'}}/></g>)}
       {nodes.map((n,i)=><g className={'af-node af-node-'+i} key={n.label} transform={`translate(${n.x} ${n.y})`}><rect width={n.w} height="100" rx="10" fill="#163744" stroke={i===2?'#81e8c8':'#4e7c87'} strokeWidth="1.5"/><path d={n.icon} transform={`translate(${n.w/2} 30)`} fill="none" stroke={i===3?'#b9c9ff':'#9ef0db'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><text x={n.w/2} y="68" fill="#eefcf8" textAnchor="middle" fontSize="13" fontWeight="650">{n.label}</text><text x={n.w/2} y="86" fill="#94b5bc" textAnchor="middle" fontSize="11">{n.sub}</text></g>)}
       <text x="148" y="147" fill="#acc5c9" fontSize="10">HTTPS</text><text x="329" y="147" fill="#acc5c9" fontSize="10">REST</text><text x="520" y="147" fill="#acc5c9" fontSize="10">SQL</text><text x="455" y="266" fill="#c6b5fb" fontSize="10">ASYNC</text>
       {step===1&&<rect x="385" y="103" width="108" height="110" rx="12" fill="none" stroke="#a8ffdd" strokeWidth="2" strokeDasharray="4 4"/>}
     </svg>
   </div>
   <div className="af-promo-controls"><div className="af-promo-steps" aria-label="Walkthrough scenes">{scenes.map((s,i)=><button key={s.title} type="button" aria-pressed={step===i} onClick={()=>{setStep(i);setPaused(true)}}>{s.title}</button>)}</div><div className="af-play-controls"><button type="button" onClick={()=>setPaused(p=>!p)}>{paused?'▶ Play':'⏸ Pause'}</button><button type="button" onClick={()=>{setStep(0);setPaused(true)}}>↺ Restart</button></div></div>
 </div>
}
