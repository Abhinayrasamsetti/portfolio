import {useEffect,useRef,useState} from 'react'
import {answerPortfolio} from './portfolioAssistantData.js'
import {navigatePortfolio,resolveSection,PORTFOLIO_SECTIONS} from './portfolioNavigation.js'
import './portfolio-tools.css'

const QUERIES={
  whoami:'What does Abhinay do?',
  skills:'What are his cloud and DevOps skills?',
  atlas:'What is Atlas?',
  experience:'What is his professional experience?',
  education:'What is his education?',
  certifications:'What certifications does he hold?',
  contact:'How can I contact him?',
  projects:'What projects has Abhinay built?',
}
const HELP=[
  ['help','List available simulated commands'],
  ['whoami','Read Abhinay’s professional profile'],
  ['skills','Explore the technical toolkit'],
  ['atlas','Inspect the independent Atlas project'],
  ['projects','View independent and professional projects'],
  ['experience','Read the professional timeline'],
  ['education','View academic background'],
  ['certifications','List credentials'],
  ['contact','Find the public contact section'],
  ['open <section>','Navigate to a portfolio section'],
  ['clear','Clear the terminal display'],
]
const START={id:0,kind:'welcome',text:'Welcome to the portfolio terminal. Type help to explore. This is a read-only browser simulation, not an operating-system shell.'}
const STORAGE='abhinay-portfolio-terminal-v1'
const SHORTCUTS=['help','whoami','atlas','skills','education','open architecture']
function commandResult(raw) {
  const cmd=raw.trim().toLowerCase()
  if(cmd==='help')return {kind:'help'}
  if(cmd==='clear')return {kind:'clear'}
  if(Object.prototype.hasOwnProperty.call(QUERIES,cmd)){
    const result=answerPortfolio(QUERIES[cmd])
    return {kind:'answer',title:result.title,text:result.text,details:result.details,
      links:(result.links||[]).filter(x=>x.href.startsWith('#')&&resolveSection(x.href))}
  }
  if(cmd.startsWith('open ')){
    const alias=cmd.slice(5).trim(),id=resolveSection(alias)
    const section=PORTFOLIO_SECTIONS.find(s=>s.id===id)
    return section?{kind:'navigate',text:'Opening '+section.label+'.',target:id,mode:alias.replace(/^#/,'')==='terminal'?'terminal':undefined}:
      {kind:'error',text:'Unknown destination. Try open projects, open architecture, open assistant or open career.'}
  }
  if(cmd==='open')return {kind:'error',text:'Usage: open <section>. Try open architecture or open career.'}
  return {kind:'error',text:'Command unavailable. Type help to see the supported portfolio commands. System commands are not executed.'}
}
function Entry({entry,onNavigate}) {
  return <div className={'pt-entry pt-'+entry.kind}>
    {entry.input&&<div className="pt-echo"><span>visitor@portfolio:</span><span className="pt-prompt-sign">~$</span> {entry.input}</div>}
    {entry.title&&<strong className="pt-answer-title">{entry.title}</strong>}
    {entry.text&&<p>{entry.text}</p>}
    {entry.details&&<p className="pt-extra">{entry.details}</p>}
    {entry.kind==='help'&&<><p>Available commands</p><dl className="pt-help-list">{HELP.map(([c,d])=><div key={c}><dt>{c}</dt><dd>{d}</dd></div>)}</dl><p className="pt-extra">Use ↑ or ↓ inside the command field to recall your history.</p></>}
    {entry.links?.length>0&&<div className="pt-output-links">{entry.links.map(link=><button type="button" onClick={()=>onNavigate(resolveSection(link.href))} key={link.href}>{link.label} <span aria-hidden="true">↗</span></button>)}</div>}
  </div>
}

function initialState(){
  try{
    const stored=JSON.parse(sessionStorage.getItem(STORAGE)||'null')
    if(!stored||!Array.isArray(stored.history)||!Array.isArray(stored.entries))return null
    const valid=raw=>typeof raw==='string'&&raw.length<=160&&!['error','clear'].includes(commandResult(raw).kind)
    const history=stored.history.filter(valid).slice(-80)
    const entries=stored.entries.filter(valid).slice(-60).map((input,i)=>({...commandResult(input),id:i+1,input}))
    return {history,entries:entries.length?[START,...entries]:[START]}
  }catch{return null}
}
export function usePortfolioTerminal(){
  const first=useRef(null)
  if(!first.current)first.current=initialState()||{history:[],entries:[START]}
  const [entries,setEntries]=useState(first.current.entries)
  const [input,setInput]=useState('')
  const [history,setHistory]=useState(first.current.history)
  const [historyIndex,setHistoryIndex]=useState(-1)
  const sequence=useRef(first.current.entries.at(-1)?.id||0),draft=useRef('')
  // Only allowlisted commands persist across a remount. Arbitrary pasted input
  // is not persisted to browser storage.
  useEffect(()=>{
    try{
      sessionStorage.setItem(STORAGE,JSON.stringify({
        history:history.filter(item=>!['error','clear'].includes(commandResult(item).kind)),
        entries:entries.filter(item=>item.input&&item.kind!=='error').map(item=>item.input)
      }))
    }catch{}
  },[history,entries])
  function run(raw=input) {
    const clean=String(raw).trim().slice(0,160)
    if(!clean)return null
    let result=commandResult(clean)
    setHistory(h=>[...h,clean].slice(-80))
    setHistoryIndex(-1);draft.current='';setInput('')
    if(result.kind==='clear'){
      setEntries([{id:++sequence.current,kind:'welcome',text:'Terminal cleared. Type help for available commands.'}])
      return result
    }
    if(result.kind==='navigate'&&!document.getElementById(result.target)){
      result={kind:'error',text:'This portfolio section is not available in the current view.'}
    }
    setEntries(prev=>[...prev,{...result,id:++sequence.current,input:clean}].slice(-60))
    return result
  }
  function recall(e) {
    if(e.key==='ArrowUp'&&history.length) {
      e.preventDefault()
      if(historyIndex<0)draft.current=input
      const n=historyIndex<0?history.length-1:Math.max(0,historyIndex-1)
      setHistoryIndex(n);setInput(history[n])
    }else if(e.key==='ArrowDown'&&historyIndex>=0){
      e.preventDefault()
      const n=historyIndex+1
      if(n>=history.length){setHistoryIndex(-1);setInput(draft.current)}
      else {setHistoryIndex(n);setInput(history[n])}
    }
  }
  return {entries,input,setInput,run,recall}
}
export default function PortfolioTerminal({controller,terminal,instanceId,instance='inline',visible=true,onNavigate}) {
  const model=controller||terminal
  const {entries,input,setInput,run,recall}=model
  const id=(instanceId||'pa-'+instance+'-terminal')+'-command'
  const list=useRef(null),field=useRef(null)
  useEffect(()=>{if(visible&&list.current)list.current.scrollTop=list.current.scrollHeight},[entries,visible])
  function navigate(target,options={}){
    if(!target)return
    if(onNavigate?.(target,options)===false)return
    // Give a closing modal a frame to remove inertness before focusing.
    window.requestAnimationFrame(()=>navigatePortfolio(target))
  }
  function execute(raw=input){
    const result=run(raw)
    if(result?.kind==='navigate'){
      if(result.target==='assistant'&&result.mode==='terminal'){
        // Already in Terminal mode; remain in the existing workspace.
        if(visible)field.current?.focus({preventScroll:true})
      }else navigate(result.target,{mode:result.mode})
    }else if(visible)field.current?.focus({preventScroll:true})
  }
  return <div className="pt-window pt-embedded" role="region" aria-label="Interactive portfolio terminal">
    <header className="pt-topbar"><div className="pt-window-dots" aria-hidden="true"><i/><i/><i/></div><span>abhinay.dev / read-only CLI</span><button type="button" className="pt-clear" onClick={()=>execute('clear')} aria-label="Clear terminal display">Clear <span aria-hidden="true">⌫</span></button></header>
    <div className="pt-log" ref={list} role="log" aria-live={visible?'polite':'off'} aria-label="Terminal output" tabIndex={0}>
      {entries.map(entry=><Entry key={entry.id} entry={entry} onNavigate={navigate}/>)}
    </div>
    <form className="pt-form" onSubmit={e=>{e.preventDefault();execute()}}>
      <label htmlFor={id} className="pt-input-label"><span>visitor@portfolio</span><b>~$</b></label>
      <input id={id} aria-label="Terminal command" autoComplete="off" autoCapitalize="off" spellCheck={false} ref={field} value={input} maxLength={160} placeholder="Type a command, e.g. help" onChange={e=>setInput(e.target.value)} onKeyDown={recall}/>
      <button type="submit" className="pt-run" disabled={!input.trim()}>Run <span aria-hidden="true">↵</span></button>
    </form>
    <div className="pt-shortcuts" aria-label="Suggested terminal commands"><span>TRY</span>{SHORTCUTS.map(c=><button key={c} type="button" onClick={()=>execute(c)}>{c}</button>)}</div>
    <footer className="pt-status"><span><i/> Browser-local session</span><span>NO SHELL · FILE ACCESS · NETWORK</span></footer>
  </div>
}
