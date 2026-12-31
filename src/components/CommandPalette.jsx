import {useEffect,useRef,useState} from 'react'
import {PORTFOLIO_SECTIONS,navigatePortfolio} from './portfolioNavigation.js'
import './portfolio-tools.css'
import {ARCHITECTURE_PRODUCT_NAME} from '../../gemini-proxy/architecture-project.mjs'

const PROJECTS=[
  {key:'project-atlas',label:'Atlas',description:'Independent enterprise DevOps platform',keywords:'atlas kubernetes platform local devops incident',target:'projects',project:'atlas',type:'Project'},
  {key:'project-archforge',label:ARCHITECTURE_PRODUCT_NAME,description:'Independent architecture builder with animated flows',keywords:'architecture diagram builder diagrammint diagram mint arch forge flow motion preview',target:'projects',project:'architecture-builder',type:'Project'},
  {key:'project-agenthiveq',label:'AgentHiveQ',description:'Independent AI agent workflow studio',keywords:'agenthiveq agents skills workflow approved',target:'projects',project:'agenthiveq',type:'Project'},
  {key:'project-modelfluxq',label:'ModelFluxQ',description:'Independent AI inference control plane',keywords:'modelfluxq model gateway evaluation quota',target:'projects',project:'modelfluxq',type:'Project'},
  {key:'project-irun',label:'IRUN',description:'Modular Agentic AIOps architecture experience',keywords:'irun aiops orchestration professional',target:'projects',project:'irun',type:'Project'},
  {key:'project-blueverse',label:'BlueVerse Tech',description:'Enterprise incident intelligence and knowledge systems',keywords:'blueverse rag knowledge agentic professional',target:'projects',project:'blueverse',type:'Project'},
  {key:'project-servicenow',label:'ServiceNow platform',description:'ITSM, integrations and administration experience',keywords:'servicenow platform itsm rest professional',target:'projects',project:'servicenow',type:'Project'},
  {key:'project-infra',label:'Enterprise infrastructure',description:'Reliability and infrastructure automation',keywords:'infrastructure nutanix servers windows linux automation',target:'projects',project:'infra',type:'Project'},
]
function SearchIcon(){
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.4 15.4 4.3 4.3"/></svg>
}
function ResultIcon({type}) {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {type==='Action'?<><path d="m13.5 2.5-8 11h6.2l-1.2 8 8-11h-6.2Z"/></>:type==='Project'?<><rect x="3.5" y="6" width="17" height="14" rx="2"/><path d="M8 6V4h8v2M4 12h16"/></>:<><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 8h6m-6 4h6m-6 4h4"/></>}
  </svg>
}
function findItems(options,query) {
  const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if(!terms.length)return options
  return options.map(item=>{
    const label=item.label.toLowerCase()
    const hay=[item.label,item.description,item.keywords,item.type].join(' ').toLowerCase()
    if(!terms.every(t=>hay.includes(t)))return null
    return {...item,score:terms.reduce((sum,t)=>sum+(label.startsWith(t)?3:label.includes(t)?2:1),0)}
  }).filter(Boolean).sort((a,b)=>b.score-a.score)
}
export default function CommandPalette({recruiter=false,onViewChange,onFullPortfolio,onThemeToggle,onMotionToggle,motionPaused=false,motionDisabled=false}) {
  const dialog=useRef(null),input=useRef(null),list=useRef(null),previousFocus=useRef(null),navigating=useRef(false),pendingFrame=useRef(null)
  const [query,setQuery]=useState(''),[active,setActive]=useState(0),[opened,setOpened]=useState(false)
  const actions=[
    {key:'action-chat',label:'Open Ask Abhinay chat',description:'Open the floating portfolio assistant',keywords:'chat ai ask assistant gemini',type:'Action',target:'assistant',chatMode:'chat'},
    {key:'action-terminal',label:'Terminal · Ask Abhinay',description:'Explore using safe simulated portfolio commands',keywords:'terminal shell console commands cli',type:'Action',target:'assistant',chatMode:'terminal'},
    ...(onViewChange?[{key:'action-recruiter',label:recruiter?'Switch to full portfolio':'Open recruiter view',description:recruiter?'Return to interactive portfolio':'Concise recruiter profile and resume',keywords:'recruiter resume profile view',type:'Action',recruiter:!recruiter}]:recruiter&&onFullPortfolio?[{key:'action-full',label:'Switch to full portfolio',description:'Return to interactive portfolio',keywords:'full home view',type:'Action',recruiter:false}]:[]),
    ...(onThemeToggle?[{key:'action-theme',label:'Switch light/dark theme',description:'Toggle the current color theme',keywords:'theme dark light display appearance color',type:'Action',callback:onThemeToggle}]:[]),
    ...(onMotionToggle&&!motionDisabled?[{key:'action-motion',label:motionPaused?'Resume animations':'Pause animations',description:'Change global motion preference',keywords:'animations motion accessibility pause reduce resume',type:'Action',callback:onMotionToggle}]:[])
  ]
  const sections=PORTFOLIO_SECTIONS.map(s=>({...s,key:'section-'+s.id,target:s.id,type:'Section'}))
  // Include all curated sections on initial render; their siblings may not yet have mounted.
  const items=findItems([...actions,...sections,...PROJECTS],query)
  const selected=items.length?items[Math.min(active,items.length-1)]:null
  function open(){
    const el=dialog.current
    if(!el||el.open||document.querySelector('dialog[open]'))return
    previousFocus.current=document.activeElement
    navigating.current=false
    setQuery('');setActive(0);el.showModal();setOpened(true)
    window.requestAnimationFrame(()=>input.current?.focus())
  }
  function close(restore=true){
    navigating.current=!restore
    if(dialog.current?.open)dialog.current.close()
    setOpened(false)
  }
  function onClosed(){
    setOpened(false)
    if(!navigating.current&&previousFocus.current?.isConnected)previousFocus.current.focus({preventScroll:true})
  }
  useEffect(()=>{
    const key=e=>{
      if((e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==='k'){
        if(e.repeat)return
        if(document.querySelector('dialog[open]')&&!dialog.current?.open)return
        e.preventDefault()
        if(dialog.current?.open)close();else open()
      }
    }
    window.addEventListener('keydown',key)
    window.addEventListener('portfolio:open-command-palette',open)
    return()=>{window.removeEventListener('keydown',key);window.removeEventListener('portfolio:open-command-palette',open);if(pendingFrame.current)window.cancelAnimationFrame(pendingFrame.current)}
  },[])
  useEffect(()=>{
    if(opened&&selected){
      const row=list.current?.querySelector('[aria-selected="true"]')
      row?.scrollIntoView({block:'nearest',behavior:'instant'})
    }
  },[opened,selected?.key])
  function goTo(item) {
    let attempts=0
    function route(){
      if(!document.getElementById(item.target)&&['atlas-lab','architecture','playground'].includes(item.target)&&document.getElementById('projects'))window.dispatchEvent(new CustomEvent('portfolio:select-project',{detail:'atlas'}))
      if(!document.getElementById(item.target)&&attempts++<45){
        pendingFrame.current=window.requestAnimationFrame(route)
        return
      }
      if(!navigatePortfolio(item.target))return
      if(item.project)window.dispatchEvent(new CustomEvent('portfolio:select-project',{detail:item.project}))
      if(item.chatMode)pendingFrame.current=window.requestAnimationFrame(()=>window.dispatchEvent(new CustomEvent('portfolio:open-chat',{detail:{mode:item.chatMode}})))
    }
    pendingFrame.current=window.requestAnimationFrame(route)
  }
  function select(item){
    if(!item)return
    if(item.callback){close();item.callback();return}
    if(typeof item.recruiter==='boolean'){
      close(false)
      if(onViewChange)onViewChange(item.recruiter);else if(!item.recruiter)onFullPortfolio?.()
      goTo({target:item.recruiter?'recruiter-profile':'top'});return
    }
    if(!item.target)return
    if(recruiter&&!document.getElementById(item.target)&&!(onViewChange||onFullPortfolio))return
    close(false)
    if(recruiter&&!document.getElementById(item.target)){
      if(onViewChange)onViewChange(false);else onFullPortfolio?.()
    }
    goTo(item)
  }
  function onInputKey(e){
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault()
      if(items.length)setActive(i=>(Math.min(i,items.length-1)+(e.key==='ArrowDown'?1:-1)+items.length)%items.length)
    }else if(e.key==='Enter'){
      e.preventDefault();select(selected)
    }
  }
  return <dialog ref={dialog} id="command-palette" className="cp-dialog" aria-labelledby="cp-title" onClose={onClosed} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===dialog.current)close()}}>
    <div className="cp-panel">
      <header className="cp-header"><div><span className="cp-overline">QUICK NAVIGATION</span><h2 id="cp-title">Command palette</h2></div><button type="button" className="cp-close" aria-label="Close command palette" onClick={()=>close()}>×</button></header>
      <div className="cp-search">
        <SearchIcon/><input ref={input} aria-label="Search portfolio commands" value={query} maxLength={150} placeholder="Find sections, projects, actions…" onChange={e=>{setQuery(e.target.value);setActive(0)}} onKeyDown={onInputKey} role="combobox" aria-expanded={opened} aria-autocomplete="list" aria-controls="cp-results" aria-activedescendant={selected?'cp-'+selected.key:undefined} autoComplete="off"/><kbd>ESC</kbd>
      </div>
      <div className="cp-result-count" aria-live="polite">{query.trim()?items.length+' matching '+(items.length===1?'command':'commands'):'Explore the portfolio'}</div>
      <div className="cp-results" id="cp-results" role="listbox" aria-label="Portfolio commands" ref={list}>
        {items.map((item,index)=><div key={item.key} role="option" tabIndex={-1} id={'cp-'+item.key} aria-selected={selected?.key===item.key} className="cp-result" onPointerEnter={e=>{if(e.pointerType==='mouse')setActive(index)}} onMouseDown={e=>e.preventDefault()} onClick={()=>select(item)}><span className="cp-item-icon"><ResultIcon type={item.type}/></span><span className="cp-item-copy"><strong>{item.label}</strong><small>{item.description}</small></span><span className="cp-type">{item.type}</span><span className="cp-enter" aria-hidden="true">↵</span></div>)}
        {!items.length&&<p className="cp-empty">No matching command. Try Atlas, terminal, skills or theme.</p>}
      </div>
      <footer className="cp-footer"><span><kbd>↑</kbd> <kbd>↓</kbd> select</span><span><kbd>↵</kbd> go</span><span><kbd>ESC</kbd> close</span><span className="cp-footer-tip"><kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>K</kbd></span></footer>
    </div>
  </dialog>
}
