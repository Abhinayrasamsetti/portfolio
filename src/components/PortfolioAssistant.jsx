import {publicAsset} from './publicAsset.js'
import { useEffect, useMemo, useRef, useState } from 'react'
import { referencesForTopic } from './portfolioAssistantData.js'
import { routePortfolioQuestion } from './portfolioSmartRouting.js'
import { askGemini, PROXY_URL, MAX_QUESTION, MAX_ANSWER, REQUEST_TIMEOUT_MS } from './portfolioGeminiClient.js'
import { usePortfolioSpeech } from './usePortfolioSpeech.js'
import { useCaretGaze } from './useCaretGaze.js'
import PortfolioCharacterRig from './PortfolioCharacterRig.jsx'
import PortfolioTerminal, {usePortfolioTerminal} from './PortfolioTerminal.jsx'
import './portfolio-assistant.css'

const STORAGE = 'abhinay-portfolio-assistant-v1'
const INITIAL = {
  id:'welcome', role:'assistant', topic:'welcome', title:'Ask me about the work.',
  text:'Explore Abhinay’s professional journey, technical expertise and independent Atlas project. Start with a question from the suggestions or ask your own.',
  links:[], mode:'local',
}
const EXPLORER_TOPICS = [
  ['Architecture','Can Abhinay design and present architectures?', 'M3 12h4m6 0h4M7 8V4h6v4m-6 8v4h6v-4M7 8h6v8H7z'],
  ['AIOps','What is his AIOps experience?', 'M3 12h3l3-7 3 14 3-7h6'],
  ['Atlas','What is Atlas?', 'M12 3 3 8v8l9 5 9-5V8zM3 8l9 5 9-5m-9 5v8'],
  ['Career','What does Abhinay do?', 'M4 8h16v12H4zM9 8V4h6v4M4 13h16'],
  ['Skills','What are his cloud and DevOps skills?', 'm8 6-5 6 5 6m8-12 5 6-5 6m-2-15-4 18'],
  ['Acting','Does Abhinay act?', 'M4 4h16v16H4zM4 8h16M8 4v4m5-4v4m5-4v4'],
  ['Cooking','Does Abhinay enjoy cooking?', 'M5 12h14l-2 7H7zm2 0V8m5 4V5m5 7V8'],
  ['Education','What is his education?', 'm2 8 10-5 10 5-10 5zm4 2v7l6 3 6-3v-7'],
]
const currentRoleCopy = value => String(value || '').replace(/Software Engineer\s*1(?:\s*(?:[·/–—-]\s*)?Implementation Architect)?/gi, 'Implementation Architect')
const validEntry = e => e && typeof e.text === 'string' && ['assistant','user'].includes(e.role)
function initialHistory() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE) || 'null')
    if (Array.isArray(saved) && saved.length && saved.every(validEntry)) {
      return saved.slice(-32).map((e,index) => e.role === 'user'
        ? {id:'saved-'+index, role:'user', text:String(e.text).slice(0,MAX_QUESTION)}
        : {id:'saved-'+index,role:'assistant', title:currentRoleCopy(e.title ?? 'Portfolio guide').slice(0,160),
           text:currentRoleCopy(e.text).slice(0,MAX_ANSWER), details:currentRoleCopy(e.details || '').slice(0,1600),
           topic:String(e.topic || ''), links:referencesForTopic(e.topic,e.links),
           mode:e.mode === 'gemini' ? 'gemini' : 'local', note:String(e.note || '').slice(0,180)})
    }
  } catch { /* storage disabled or invalid history */ }
  return [INITIAL]
}
function GuideIcon({className}) {
  return <svg className={className} viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 14.5a9.8 9.8 0 0 1 19.6 0v3.2c0 5.1-4.2 8.9-9.8 8.9H7.2l1.7-4.5A8.6 8.6 0 0 1 5 15.8Z"/>
    <path d="M10.2 16.1h.1m9 0h.1" strokeWidth="3.2"/><path d="M11.5 19.7c1.8 2.2 4.5 2.2 6.3 0M25 3.5v7m-3.5-3.5h7"/>
  </svg>
}
const CHARACTER_STATES={
  idle:{label:'Ready to chat',hint:'Ask me anything about Abhinay’s work.'},
  reading:{label:'Listening',hint:'Go ahead, compose your question.'},
  thinking:{label:'Thinking',hint:'Considering your question.'},
  searching:{label:'Waiting for a response',hint:'The configured proxy is still processing.'},
  answering:{label:'Answer ready',hint:'The answer is in the conversation.'},
  unsure:{label:'Limited answer',hint:'Check the guide’s note and source links.'},
}
function AssistantCharacter({state='idle',compact=false,visible=true,typing=false,prefix}) {
  const [loaded,setLoaded]=useState({})
  const current=CHARACTER_STATES[state]?state:'idle'
  const active=CHARACTER_STATES[current]
  const displayed=loaded[current]?current:loaded.idle?'idle':null
  return <div className={'pa-character'+(compact?' pa-character-compact':'')} data-character-state={current} data-character-visible={visible?'true':'false'} data-character-typing={current==='reading'&&typing?'true':'false'} aria-hidden="true">
    <div className="pa-character-scene">
      <div className="pa-character-halo"/>
      <span className="pa-character-spark pa-character-spark-a"/><span className="pa-character-spark pa-character-spark-b"/>
      <span className="pa-character-page pa-character-page-a"/><span className="pa-character-page pa-character-page-b"/>
      <div className="pa-character-figure">
        <div className="pa-character-fallback" hidden={Boolean(displayed)}><GuideIcon/></div>
        {Object.keys(CHARACTER_STATES).map(pose=><img key={pose} src={publicAsset('assistant-character/'+pose+'.webp')} alt="" draggable={false} decoding="async" loading="eager"
          data-active={displayed===pose?'true':'false'} onLoad={()=>setLoaded(previous=>previous[pose]?previous:{...previous,[pose]:true})}
          onError={()=>setLoaded(previous=>previous[pose]?{...previous,[pose]:false}:previous)}/>)}
        {displayed&&<PortfolioCharacterRig key={displayed} pose={displayed} prefix={prefix+'-rig'} source={publicAsset('assistant-character/'+displayed+'.webp')}/>}


      </div>
      <div className="pa-character-shadow"/>
    </div>
    <div className="pa-character-caption"><span className="pa-character-state-dot"/><div><strong>{active.label}</strong><small>{active.hint}</small></div></div>
  </div>
}
/* Extend the same illustrated brick face below the character without scaling
   the body or feet. The cropped patch comes from the approved idle artwork. */
function BrickWallExtension({prefix}) {
  const id=prefix+'-brick-pattern'
  const source=publicAsset('assistant-character/idle.webp')
  return <svg className="pa-brick-extension" viewBox="0 0 320 238" preserveAspectRatio="none" aria-hidden="true">
    <defs><pattern id={id} width="100" height="70" patternUnits="userSpaceOnUse">
      <svg width="100" height="70" viewBox="303 380 100 70" preserveAspectRatio="none">
        <image href={source} x="0" y="0" width="512" height="512"/>
      </svg>
    </pattern></defs>
    <rect x="3" y="0" width="314" height="235" rx="4" fill={'url(#'+id+')'} stroke="#813f2d" strokeWidth="6"/>
  </svg>
}
function AbhinayExplorer({onPrompt,pending,inputId,question}) {
  return <section className="pa-explorer" aria-label="Abhinay Explorer">
    <div className="pa-explorer-intro">
      <span className="pa-explorer-core" aria-hidden="true"><span>AB</span><i/></span>
      <div><strong>Abhinay Explorer</strong><small>Pick a topic. Make the question yours.</small></div>
    </div>
    <div className="pa-explorer-nodes">
      {EXPLORER_TOPICS.map(([label,prompt,path])=>
        <button key={label} type="button" disabled={pending} aria-label={'Explore '+label}
          aria-controls={inputId} aria-pressed={question===prompt} onClick={()=>onPrompt(prompt)} title={prompt}>
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg>
          <span>{label}</span>
        </button>)}
    </div>
  </section>
}
function WorkspaceSwitch({prefix,workspace,onWorkspace,pending}) {
  const tabs=[['chat','Chat'],['terminal','Terminal']]
  function handleKey(e,index){
    if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return
    e.preventDefault()
    const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(index+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length
    const id=tabs[next][0]
    onWorkspace(id)
    document.getElementById(prefix+'-'+id+'-tab')?.focus({preventScroll:true})
  }
  return <div className="pa-workspace-tabs" role="tablist" aria-label="Ask Abhinay workspace">
    {tabs.map(([id,label],index)=><button type="button" key={id} id={prefix+'-'+id+'-tab'}
      role="tab" aria-selected={workspace===id} aria-controls={prefix+'-'+id+'-panel'}
      tabIndex={workspace===id?0:-1} onClick={()=>onWorkspace(id)} onKeyDown={e=>handleKey(e,index)}>
      {id==='chat'?<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 9.5a6.5 6.5 0 1 1 6.5 6.5H4l1.3-3.3A6.5 6.5 0 0 1 3 9.5Z"/><path d="M7 9.5h.1m3 0h.1m3 0h.1" strokeLinecap="round" strokeWidth="2"/></svg>:<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="2" y="3.5" width="16" height="13" rx="2"/><path d="m5 7 3 3-3 3m5 0h4"/></svg>}
      {label}{id==='chat'&&pending&&<span className="pa-workspace-pending" aria-label="Response pending"/>}
    </button>)}
  </div>
}
function SmartConsent({aiConsent,onConsent,pending,prefix,onClear}) {
  return <div className="pa-mode pa-smart-consent">
    <div className="pa-mode-options">
      <span className="pa-smart-label">Smart answers · local first</span>
      <button type="button" role="switch" aria-label="Enable AI assistance" aria-checked={aiConsent} disabled={!PROXY_URL||pending} onClick={()=>onConsent(!aiConsent)} aria-describedby={prefix+'-mode-info'} className="pa-ai-switch"><span className="pa-switch-track" aria-hidden="true"/><span>AI assistance <strong>{aiConsent?'On':'Off'}</strong></span></button>
      {onClear&&<button type="button" className="pa-clear-compact" onClick={onClear} aria-label="Clear conversation">Clear</button>}
    </div>
    <p id={prefix+'-mode-info'} className="pa-mode-info">
      {!PROXY_URL ? 'AI assistance unavailable. All answers stay local.' : 'Optional: only complex public questions go to Gemini. Free-tier content may improve Google products; avoid private or confidential data.'}
    </p>
  </div>
}
function Message({message,onSource,arriving=false}) {
  const arrivalClass=arriving?' pa-arriving':''
  if (message.role==='user') return <div className={'pa-msg pa-user'+arrivalClass}><span className="pa-msg-label">You</span><p>{message.text}</p></div>
  return <article className={'pa-msg pa-guide'+arrivalClass}>
    <span className="pa-msg-label">{message.mode==='gemini'?'AI-assisted · Gemini':message.topic==='unknown'?'Portfolio guidance · limited evidence':'Verified portfolio'}</span>
    {message.note && <p className="pa-answer-note">{message.note}</p>}
    {message.title&&<h4 className="pa-reveal-title">{message.title}</h4>}
    <p className="pa-reveal-text">{message.text}</p>
    {message.details && <p className="pa-reveal-details">{message.details}</p>}
    {message.links?.length>0 && <div className="pa-sources"><span>Portfolio references</span><div>
      {message.links.map(item => /^https:\/\//.test(item.href)
        ? <a key={item.href} href={item.href} target="_blank" rel="noreferrer">{item.label}</a>
        : <a key={item.href} href={item.href} onClick={onSource}>{item.label}</a>
      )}
    </div></div>}
  </article>
}
// Short, approved public facts; no data fetch or model call. Shared between
// inline and floating chat, and intentionally outside the live conversation log.
const ABHINAY_FACTS = [
  'Led technical delivery across 5+ enterprise engagements.',
  'Supported 20 Nutanix hosts and 950+ servers in his infrastructure role.',
  'Administers a ServiceNow instance serving 900+ active users.',
  'Built Atlas as an independent local Kubernetes and AIOps lab.',
  'Published a 100-day LinkedIn networking series.',
  'Abhinay describes himself as an actor and enjoys singing.',
  'Enjoys anime, gaming, and learning about game development.',
  'Enjoys cooking and exploring cuisines from different cultures.',
  'Volunteered with NSS during college; not a current role.',
  'Enjoys psychology and mystery books, travel and learning about people.',
]

function FactStrip({factIndex, factPaused, motionPaused, onFactPause, onFactNext, visible}) {
  return <aside className="pa-fact-strip" aria-label="Did you know about Abhinay?" data-fact-visible={visible?'true':'false'} data-fact-autoplay={!factPaused&&!motionPaused?'true':'false'}>
    <div className="pa-fact-copy">
      <span className="pa-fact-label"><span className="pa-fact-dot" aria-hidden="true"/> Did you know? <span className="pa-fact-count" aria-hidden="true">{factIndex+1}/{ABHINAY_FACTS.length}</span></span>
      <p key={factIndex} className="pa-fact-text">{ABHINAY_FACTS[factIndex]}</p>
    </div>
    <div className="pa-fact-controls">
      <button type="button" aria-label={factPaused?'Resume automatic facts':'Pause automatic facts'} aria-pressed={factPaused} disabled={motionPaused} title={motionPaused?'Automatic facts paused by motion settings':factPaused?'Resume facts':'Pause facts'} onClick={onFactPause}>
        {factPaused||motionPaused?<svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="m7 4 9 6-9 6z"/></svg>:<svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M5 4h3v12H5zm7 0h3v12h-3z"/></svg>}
      </button>
      <button type="button" aria-label="Next Abhinay fact" title="Next fact" onClick={onFactNext}><svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 10h11m-4-5 5 5-5 5"/></svg></button>
    </div>
  </aside>
}

function ChatBody({prefix,history,aiConsent,onConsent,question,setQuestion,pending,send,reset,cancel,onSource,isModal=false,visible=true,characterState,typing,onComposerFocus,onComposerBlur,onComposerType,factIndex,factPaused,motionPaused,onFactPause,onFactNext,speech,speechEnabled}) {
  const log=useRef(null)
  const field=useRef(null)
  const perch=useRef(null)
  const [toolsOpen,setToolsOpen]=useState(()=>!isModal&&window.innerWidth>760&&window.innerHeight>=850)
  const followLatest=useRef(true)
  const visibleBefore=useRef(false)
  const lastMessage=useRef(null)
  useCaretGaze({field,companion:perch,visible,motionPaused,question,characterState,lastPrompt:[...history].reverse().find(m=>m.role==='user')?.text||''})
  useEffect(()=>{
    const input=field.current, wall=perch.current
    if(!input||!wall)return
    function syncWall(){
      const inputRect=input.getBoundingClientRect(), wallRect=wall.getBoundingClientRect()
      if(inputRect.height>0&&wallRect.width>0){
        // Dialog entrance can temporarily scale both elements. Convert the
        // measured offset to layout units, rather than persisting that visual scale.
        const scale=wall.offsetHeight>0?wallRect.height/wall.offsetHeight:1
        wall.style.setProperty('--pa-wall-top',((inputRect.top-wallRect.top)/(scale||1))+'px')
        wall.style.setProperty('--pa-wall-height',input.offsetHeight+'px')
      }
    }
    syncWall()
    if(typeof ResizeObserver==='undefined'){
      window.addEventListener('resize',syncWall)
      return ()=>window.removeEventListener('resize',syncWall)
    }
    const observer=new ResizeObserver(syncWall)
    observer.observe(input)
    observer.observe(wall)
    return ()=>observer.disconnect()
  },[visible])
  // Only new entries animate. Full text is inserted once in the live log;
  // previous turns never replay a typewriter animation on dialog reopen.
  const previous=useRef(history)
  const newEntries=useMemo(()=>new Set(history.filter(m=>!previous.current.includes(m))),[history,visible])
  useEffect(()=>{previous.current=history},[history,visible])
  const promptId=prefix==='pa-inline'?'pa-log':'pa-modal-log'
  const inputId=prefix==='pa-inline'?'pa-input':'pa-modal-input'
  function jumpToLatest(startOfAnswer=true) {
    const area=log.current
    if(!area)return
    const answer=area.querySelector('.pa-guide:not(.pa-pending):last-child')
    if(startOfAnswer&&answer&&answer.getBoundingClientRect().height>area.clientHeight*.78){
      area.scrollTop+=answer.getBoundingClientRect().top-area.getBoundingClientRect().top-12
    }else area.scrollTop=area.scrollHeight
  }
  useEffect(()=>{
    const becameVisible=visible&&!visibleBefore.current
    const newest=history.at(-1)
    const changed=newest?.id!==lastMessage.current
    visibleBefore.current=visible
    lastMessage.current=newest?.id
    if(!visible||!log.current||(!becameVisible&&!changed&&!pending))return
    if(becameVisible)followLatest.current=true
    if(!followLatest.current)return
    const frame=requestAnimationFrame(()=>jumpToLatest(!pending&&newest?.role==='assistant'))
    return ()=>cancelAnimationFrame(frame)
  },[history,pending,visible])
  function onLogScroll() {
    const area=log.current
    if(area)followLatest.current=area.scrollHeight-area.scrollTop-area.clientHeight<48
  }
  function onLogKey(e) {
    if(e.target!==e.currentTarget||!['Home','End','PageUp','PageDown'].includes(e.key))return
    e.preventDefault()
    const area=e.currentTarget
    const top=e.key==='Home'?0:e.key==='End'?area.scrollHeight:area.scrollTop+(e.key==='PageDown'?1:-1)*area.clientHeight*.85
    area.scrollTo({top,behavior:'instant'})
  }
  function selectTopic(prompt) {
    setQuestion(prompt)
    if(isModal||window.innerHeight<850||window.innerWidth<761)setToolsOpen(false)
    field.current?.focus({preventScroll:true})
  }
  const showSpeechStatus=speech.listening||(speech.status&&!/^(Ready for voice input|Voice input is not supported)/.test(speech.status)&&!(speech.status.startsWith('Transcript added')&&!question.trim()))
  const companionLabel=characterState==='reading'?'Ready for your question':CHARACTER_STATES[characterState]?.label||'Ready to chat'
  const form=<form className="pa-form" onSubmit={e=>{e.preventDefault();followLatest.current=true;if(isModal||window.innerHeight<850||window.innerWidth<761)setToolsOpen(false);send(question)}}>
    <div className="pa-composer-perch" ref={perch} aria-hidden="true"><BrickWallExtension prefix={prefix}/><AssistantCharacter state={characterState} compact visible={visible} typing={typing} prefix={prefix}/></div>
    <div className="pa-composer-controls">
    {!showSpeechStatus&&<span className="pa-perch-hint" aria-hidden="true"><i className="pa-companion-status-dot"/><span>{companionLabel}</span>{(typing||pending)&&<span className="pa-companion-activity" data-active={visible?'true':'false'}><i/><i/><i/></span>}</span>}
    <label htmlFor={inputId} className="pa-visually-hidden">Ask about Abhinay’s portfolio</label>
    <div className="pa-inputrow">
      <input id={inputId} ref={field} value={question} maxLength={MAX_QUESTION} placeholder="Ask about Abhinay or Atlas…" onFocus={()=>{onComposerFocus(prefix);if(!isModal)requestAnimationFrame(()=>{const input=field.current;if(input&&input.getBoundingClientRect().bottom>window.innerHeight-16)input.scrollIntoView({block:'nearest',behavior:'instant'})})}} onBlur={()=>onComposerBlur(prefix)} onChange={e=>{setQuestion(e.target.value);onComposerType(prefix)}} autoComplete="off"/>
      <button type="button" className="pa-mic" aria-label={speech.listening?'Stop voice input':'Start voice input'} aria-pressed={speech.listening} data-listening={speech.listening?'true':'false'} data-transcribing={speech.transcribing?'true':'false'} disabled={!speech.supported||pending||!visible||!speechEnabled} title={speech.supported?'Voice input (browser recognition)':'Voice input unavailable in this browser'} onClick={()=>speech.listening?speech.stop():speech.start()}>
        {speech.listening?<svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="10" height="10" rx="1.5"/></svg>:<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><rect x="7.3" y="2.3" width="5.4" height="10.4" rx="2.7"/><path d="M4.7 10a5.3 5.3 0 0 0 10.6 0M10 15.3V18m-2.8 0h5.6"/></svg>}
      </button>
      {pending
        ? <button type="button" className="pa-stop" onClick={cancel} aria-label="Cancel Gemini response">Cancel</button>
        : <button type="submit" disabled={!question.trim()}>Ask <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5"/></svg></button>}
    </div>
    {showSpeechStatus&&<div className="pa-speech-status" data-listening={speech.listening?'true':'false'} data-transcribing={speech.transcribing?'true':'false'}><span role="status" aria-live={visible?"polite":"off"} className="pa-speech-summary">{speech.listening&&<span className="pa-wave" aria-hidden="true"><i/><i/><i/><i/></span>}{speech.status||'Listening…'}</span>{speech.listening&&<button type="button" className="pa-speech-cancel" aria-label="Cancel voice input" onClick={speech.cancel}>Cancel</button>}{speech.interim&&<span className="pa-interim" aria-live="off" title={speech.interim}>{speech.interim}</span>}</div>}
    <span className="pa-form-note">{speech.supported?'Browser voice may process audio online. No recording stored; edit draft and press Ask.':'Voice unavailable in this browser. Type your question; conversation stays in this tab.'}</span>
    </div>
  </form>
  return <div className={'pa-chat'+(isModal?' pa-modal-chat':'')}>
    <details className="pa-chat-tools" open={toolsOpen} onToggle={e=>setToolsOpen(e.currentTarget.open)}>
      <summary>Explore topics &amp; facts <span title={ABHINAY_FACTS[factIndex]}>{ABHINAY_FACTS[factIndex]}</span></summary>
      <AbhinayExplorer onPrompt={selectTopic} pending={pending} inputId={inputId} question={question}/>
      <FactStrip {...{factIndex,factPaused,motionPaused,onFactPause,onFactNext,visible:visible&&toolsOpen}}/>
    </details>
    <SmartConsent aiConsent={aiConsent} onConsent={onConsent} pending={pending} prefix={prefix} onClear={!isModal?()=>{reset();field.current?.focus()}:undefined}/>
    <div className="pa-log-toolbar"><span>Conversation</span><button type="button" className="pa-log-jump" onClick={()=>{followLatest.current=true;jumpToLatest(!pending)}} aria-controls={promptId}>Latest answer ↓</button></div>
    <div id={promptId} className="pa-log" ref={log} role="log" aria-label="Portfolio conversation" aria-live={visible?'polite':'off'} aria-relevant="additions" onScroll={onLogScroll} onKeyDown={onLogKey} tabIndex={0}>
      {history.map(m=><Message key={m.id} message={m} onSource={onSource} arriving={visible && newEntries.has(m) && m.id!=='welcome'}/>)}
      {pending && <div className="pa-msg pa-guide pa-pending" role="status"><span className="pa-msg-label">AI-assisted · reviewing</span><div className="pa-thinking"><i aria-hidden="true"/><i aria-hidden="true"/><i aria-hidden="true"/><span>This question needs a more tailored answer. Ask Abhinay’s AI assistant is reviewing your public portfolio context…</span></div></div>}
    </div>
    {form}
  </div>
}
const LAUNCHER_GREETINGS=[
  {text:'Hi! Want to know more about me?',pose:'wave'},
  {text:'Curious about DiagramMint? Ask me how it works.',pose:'explain'},
  {text:'Want to explore Atlas with me?',pose:'thumbs-up'},
  {text:'Ask me about my experience and skills.',pose:'wave'},
]
function LauncherGreeting({visible,motionPaused,onOpen}) {
  const [index,setIndex]=useState(0)
  const [dismissed,setDismissed]=useState(false)
  const [reduced,setReduced]=useState(()=>Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches))
  useEffect(()=>{
    const media=window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const update=()=>setReduced(Boolean(media?.matches))
    media?.addEventListener?.('change',update)
    return ()=>media?.removeEventListener?.('change',update)
  },[])
  useEffect(()=>{
    if(!visible||dismissed||motionPaused||reduced)return
    const timer=setInterval(()=>{if(document.visibilityState==='visible')setIndex(i=>(i+1)%LAUNCHER_GREETINGS.length)},6000)
    return ()=>clearInterval(timer)
  },[visible,dismissed,motionPaused,reduced])
  if(!visible||dismissed)return null
  const greeting=LAUNCHER_GREETINGS[index]
  return <aside className="pa-launcher-greeting" data-greeting-index={index} aria-label="Portfolio guide greeting">
    <button type="button" className="pa-greeting-open" aria-label="Start a conversation with Abhinay's portfolio guide" onClick={onOpen}>
      <span className="pa-greeting-avatar" aria-hidden="true"><img key={greeting.pose} src={publicAsset('assistant-character/motions/'+greeting.pose+'.webp')} alt="" draggable={false} decoding="async"/></span>
      <span className="pa-greeting-text" key={index}>{greeting.text}</span>
    </button>
    <button className="pa-greeting-dismiss" type="button" aria-label="Dismiss portfolio greeting" title="Dismiss greeting" onClick={()=>setDismissed(true)}>×</button>
  </aside>
}
export default function PortfolioAssistant({motionPaused=false}) {
  const [history,setHistory]=useState(initialHistory)
  const [question,setQuestion]=useState('')
  const [aiConsent,setAiConsent]=useState(false)
  const [pending,setPending]=useState(false)
  const [open,setOpen]=useState(false)
  const [inlineInView,setInlineInView]=useState(false)
  const [voiceInlineVisible,setVoiceInlineVisible]=useState(false)
  const [workspace,setWorkspace]=useState('chat')
  const speechEnabled=workspace==='chat'&&!pending&&(open||voiceInlineVisible)
  const speech=usePortfolioSpeech({enabled:speechEnabled,onFinal:transcript=>setQuestion(previous=>{
    const addition=String(transcript||'').trim()
    if(!addition)return previous
    return (previous.trimEnd()+(previous.trim()?' ':'')+addition).slice(0,MAX_QUESTION)
  })})
  const [factIndex,setFactIndex]=useState(0)
  const [factPaused,setFactPaused]=useState(false)
  function advanceFact(){setFactIndex(i=>(i+1)%ABHINAY_FACTS.length)}
  useEffect(()=>{
    if(motionPaused||factPaused||workspace!=='chat'||(!open&&!inlineInView))return
    const tick=()=>{if(document.visibilityState==='visible')advanceFact()}
    const timer=setInterval(tick,5500)
    return ()=>clearInterval(timer)
  },[motionPaused,factPaused,workspace,open,inlineInView])

  const [composerFocus,setComposerFocus]=useState('')
  const [typing,setTyping]=useState(false)
  const typingTimer=useRef(null)
  const [characterPhase,setCharacterPhase]=useState(null)
  const characterTimers=useRef({change:null,release:null})
  const characterState=characterPhase || (composerFocus||speech.listening?'reading':'idle')
  function clearCharacterTimers(){
    clearTimeout(characterTimers.current.change)
    clearTimeout(characterTimers.current.release)
    characterTimers.current={change:null,release:null}
  }
  function showAnswerCharacter(outcome,instantLocal=false){
    clearCharacterTimers()
    function finish(){
      setCharacterPhase(outcome)
      characterTimers.current.release=setTimeout(()=>setCharacterPhase(null),1900)
    }
    if(instantLocal){
      // The answer is inserted immediately. This is a brief reaction, not a
      // simulated loading wait or an assertion that a model ran.
      setCharacterPhase('thinking')
      characterTimers.current.change=setTimeout(finish,220)
    }else finish()
  }
  function onComposerFocus(prefix){setComposerFocus(prefix)}
  function stopTyping(){clearTimeout(typingTimer.current);setTyping(false)}
  function onComposerType(prefix){
    setComposerFocus(prefix);setTyping(true)
    clearTimeout(typingTimer.current)
    typingTimer.current=setTimeout(()=>setTyping(false),900)
  }
  function onComposerBlur(prefix){setComposerFocus(previous=>previous===prefix?'':previous);stopTyping()}
  useEffect(()=>{
    if(workspace!=='chat'){setComposerFocus('');stopTyping()}
  },[workspace])
  const terminal=usePortfolioTerminal()
  const dialog=useRef(null)
  const launcher=useRef(null)
  const inlineLauncher=useRef(null)
  const shellRef=useRef(null)
  useEffect(()=>{
    const target=dialog.current,viewport=window.visualViewport
    if(!open||!target)return
    const sync=()=>{
      const h=viewport?.height||window.innerHeight
      const top=viewport?.offsetTop||0
      target.style.setProperty('--pa-visible-height',Math.round(h)+'px')
      target.style.setProperty('--pa-keyboard-offset',Math.max(0,Math.round(window.innerHeight-h-top))+'px')
      target.dataset.compactHeight=String(h<480)
    }
    sync()
    viewport?.addEventListener('resize',sync)
    viewport?.addEventListener('scroll',sync)
    window.addEventListener('resize',sync)
    return ()=>{viewport?.removeEventListener('resize',sync);viewport?.removeEventListener('scroll',sync);window.removeEventListener('resize',sync)}
  },[open])
  useEffect(()=>{
    if(!shellRef.current||typeof IntersectionObserver==='undefined')return
    const observer=new IntersectionObserver(([entry])=>setInlineInView(entry.intersectionRatio>=.55),{threshold:[0,.55,1]})
    observer.observe(shellRef.current)
    return ()=>observer.disconnect()
  },[])
  // Observe the actual inline composer, not the launcher’s 55% shell
  // threshold: a visible microphone must be actionable even on a narrow screen.
  useEffect(()=>{
    if(workspace!=='chat'){setVoiceInlineVisible(false);return}
    const composer=shellRef.current?.querySelector('.pa-inline-chat-panel .pa-form')
    if(!composer||typeof IntersectionObserver==='undefined')return
    const observer=new IntersectionObserver(([entry])=>setVoiceInlineVisible(entry.isIntersecting&&entry.intersectionRatio>0),{threshold:[0,.01,1]})
    observer.observe(composer)
    return ()=>observer.disconnect()
  },[workspace])
  const previousFocus=useRef(null)
  const restoreFocus=useRef(true)
  const request=useRef(null)
  const nextMessage=useRef(0)
  const makeEntry=(role,message)=>({id:'turn-'+(++nextMessage.current),role,...message})
  const lastTopic=[...history].reverse().find(m=>m.role==='assistant'&&m.topic&&!['welcome','unknown','thanks'].includes(m.topic))?.topic || ''

  useEffect(()=>{
    try {sessionStorage.setItem(STORAGE,JSON.stringify(history.slice(-32)))} catch { /* no storage */ }
  },[history])
  useEffect(()=>()=>{
    clearCharacterTimers()
    clearTimeout(typingTimer.current)
    if (request.current) {
      const active=request.current
      request.current=null
      clearTimeout(active.timer)
      active.controller.abort()
    }
  },[])
  function openChat(event) {
    speech.cancel()
    const selection=event?.detail?.mode
    if(selection==='chat'||selection==='terminal')setWorkspace(selection)
    if (!dialog.current) return
    if(dialog.current.open){
      if(selection==='chat'||selection==='terminal')requestAnimationFrame(()=>document.getElementById('pa-modal-workspace-'+selection+'-tab')?.focus({preventScroll:true}))
      return
    }
    previousFocus.current=document.activeElement
    restoreFocus.current=true
    dialog.current.showModal()
    setOpen(true)
    requestAnimationFrame(()=>dialog.current?.querySelector('.pa-dialog-close')?.focus({preventScroll:true}))
  }
  useEffect(()=>{
    const openTerminal=()=>openChat({detail:{mode:'terminal'}})
    window.addEventListener('portfolio:open-chat',openChat)
    window.addEventListener('portfolio:open-terminal',openTerminal)
    return ()=>{window.removeEventListener('portfolio:open-chat',openChat);window.removeEventListener('portfolio:open-terminal',openTerminal)}
  },[])
  function closeChat(shouldRestore=true) {
    speech.cancel()
    if (dialog.current?.open) {
      restoreFocus.current=shouldRestore
      dialog.current.close()
    }
  }
  function terminalNavigate(target,options,floating=false){
    if(target==='assistant'){
      // The terminal is already inside this workspace; switching surfaces is
      // local, so avoid closing/re-opening the dialog or navigating a dead anchor.
      const next=options?.mode==='terminal'?'terminal':'chat'
      setWorkspace(next)
      requestAnimationFrame(()=>document.getElementById((floating?'pa-modal':'pa-inline')+'-workspace-'+next+'-tab')?.focus({preventScroll:true}))
      return false
    }
    if(floating)closeChat(false)
  }
  function onDialogClose() {
    speech.cancel()
    setOpen(false)
    if(restoreFocus.current) {
      const visibleTarget=element=>element?.isConnected&&element.getClientRects().length>0
      const target=visibleTarget(previousFocus.current)?previousFocus.current:visibleTarget(inlineLauncher.current)?inlineLauncher.current:launcher.current
      requestAnimationFrame(()=>target?.focus({preventScroll:true}))
    }
  }
  function trapFocus(e) {
    if(e.key!=='Tab')return
    const elements=[...dialog.current.querySelectorAll('button:not(:disabled):not([tabindex="-1"]),a[href],input:not(:disabled),summary,[tabindex="0"]')].filter(el=>el.getClientRects().length)
    if(!elements.length) return
    const first=elements[0],last=elements.at(-1),current=document.activeElement
    if(e.shiftKey&&(current===first||!dialog.current.contains(current))){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&(current===last||!dialog.current.contains(current))){e.preventDefault();first.focus()}
  }
  function append(response) {
    const entry=makeEntry('assistant',response)
    setHistory(previous=>[...previous,entry].slice(-32))
  }
  function reset() {
    speech.cancel()
    if(request.current){
      const active=request.current
      request.current=null
      clearTimeout(active.timer)
      active.controller.abort()
    }
    setPending(false)
    clearCharacterTimers()
    stopTyping()
    setCharacterPhase(null)
    setQuestion('')
    setHistory([INITIAL])
  }
  function cancel() {
    if(request.current){
      request.current.reason='cancelled'
      request.current.controller.abort()
    }
  }
  function send(value) {
    const text=String(value||'').trim().slice(0,MAX_QUESTION)
    if(!text||request.current) return
    speech.cancel()
    const decision=routePortfolioQuestion(text,lastTopic,{consent:aiConsent,proxyAvailable:!!PROXY_URL})
    const local=decision.answer
    stopTyping()
    setQuestion('')
    if(decision.route!=='gemini'){
      const userEntry=makeEntry('user',{text})
      const guideEntry=makeEntry('assistant',{...local,title:decision.reason==='consent-off'&&decision.note&&local.topic==='unknown'?'Let’s explore this with AI':local.title,mode:'local',note:decision.note || ''})
      setHistory(previous=>[...previous,userEntry,guideEntry].slice(-32))
      showAnswerCharacter(local.topic==='unknown'?'unsure':'answering',true)
      return
    }
    const userEntry=makeEntry('user',{text})
    setHistory(previous=>[...previous,userEntry].slice(-32))
    const active={controller:new AbortController(),timer:null,reason:''}
    request.current=active
    setPending(true)
    clearCharacterTimers()
    setCharacterPhase('thinking')
    characterTimers.current.change=setTimeout(()=>{
      if(request.current===active)setCharacterPhase('searching')
    },950)
    active.timer=setTimeout(()=>{
      active.reason='timeout'
      active.controller.abort()
    },REQUEST_TIMEOUT_MS)
    askGemini(PROXY_URL,decision.question||text,decision.contextTopic,active.controller.signal).then(answer=>{
      if(request.current!==active)return
      append({title:'AI-assisted answer',text:currentRoleCopy(answer),topic:decision.contextTopic,mode:'gemini',links:local.links,note:'AI-generated answer; check the related portfolio facts.'})
      showAnswerCharacter('answering')
    }).catch(error=>{
      if(request.current!==active)return
      const reason=active.reason==='cancelled'?'AI assistance was cancelled.':
        active.reason==='timeout'?'AI assistance timed out.':
        error?.message==='rate-limited'?'AI assistance has reached its rate limit.':
        error?.message==='invalid-response'?'The AI-assisted response could not be verified.':'AI assistance is temporarily unavailable.'
      append({...local,mode:'local',note:reason+' Here’s what the portfolio can verify.'})
      showAnswerCharacter('unsure')
    }).finally(()=>{
      clearTimeout(active.timer)
      if(request.current===active){request.current=null;setPending(false)}
    })
  }
  const shared={history,aiConsent,onConsent:value=>{if(!request.current&&PROXY_URL)setAiConsent(!!value)},question,setQuestion,pending,send,reset,cancel,characterState,typing:typing||speech.transcribing,onComposerFocus,onComposerBlur,onComposerType,factIndex,factPaused,motionPaused,speech,speechEnabled,onFactPause:()=>setFactPaused(v=>!v),onFactNext:advanceFact}
  return <section id="assistant" className="pa-section" aria-labelledby="pa-title" data-inline-in-view={inlineInView?'true':'false'}>
    <div className="wrap">
      <div className="eyebrow">Interactive portfolio guide</div>
      <div className="pa-intro">
        <div><h2 className="section-title" id="pa-title">Ask Abhinay.</h2><p>Explore my experience, skills and architecture through my digital portfolio voice or the safe, simulated command line.</p></div>
        <div className="pa-local"><span className="pa-local-mark" aria-hidden="true"/><span>{PROXY_URL?'Smart chat · AI optional':'On-device · curated facts'}</span></div>
      </div>
      <div className="pa-shell" ref={shellRef}>
        <div className="pa-workspace-header">
          <div><strong>Interactive workspace</strong><span>Choose chat or command line</span></div>
          <div className="pa-workspace-actions">
            <WorkspaceSwitch prefix="pa-inline-workspace" workspace={workspace} onWorkspace={setWorkspace} pending={pending}/>
            <button ref={inlineLauncher} type="button" className="pa-header-open" onClick={openChat}
              aria-label={inlineInView?'Open Ask Abhinay chat':'Open floating workspace'} title="Open floating workspace"
              aria-haspopup="dialog" aria-expanded={open} aria-controls="pa-dialog"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M13 4h7v7m0-7-9 9M11 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-5"/></svg></button>
          </div>
        </div>
        <div id="pa-inline-workspace-chat-panel" role="tabpanel" aria-labelledby="pa-inline-workspace-chat-tab" className="pa-workspace-panel pa-inline-chat-panel" hidden={workspace!=='chat'}>
        {workspace==='chat'&&<>

        <ChatBody prefix="pa-inline" {...shared} visible={!open}/>
        </>}
        </div>
        <div id="pa-inline-workspace-terminal-panel" role="tabpanel" aria-labelledby="pa-inline-workspace-terminal-tab" className="pa-workspace-panel pa-inline-terminal-panel" hidden={workspace!=='terminal'}>
          {workspace==='terminal'&&<PortfolioTerminal controller={terminal} instanceId="pa-inline-terminal" visible={!open} onNavigate={(target,options)=>terminalNavigate(target,options)}/>}
        </div>
      </div>
    </div>
    <LauncherGreeting visible={!open&&!inlineInView} motionPaused={motionPaused} onOpen={openChat}/>
    <button className="pa-launcher" ref={launcher} type="button" aria-label="Open Ask Abhinay chat" aria-haspopup="dialog" aria-expanded={open} aria-controls="pa-dialog" onClick={openChat}>
      <span className="pa-launcher-icon"><GuideIcon/></span><span>{PROXY_URL?'Ask my AI':'Ask Abhinay'}<small>Chat or Terminal</small></span>
    </button>
    <dialog className="pa-dialog" id="pa-dialog" ref={dialog} aria-labelledby="pa-dialog-title" aria-describedby="pa-dialog-description" aria-hidden={!open} onClose={onDialogClose} onCancel={e=>{e.preventDefault();closeChat()}} onKeyDown={trapFocus} onClick={e=>{if(e.target===dialog.current)closeChat()}}>
      <div className="pa-dialog-card">
        <div className="pa-dialog-header">
          <div className="pa-brand"><span className="pa-icon"><GuideIcon/></span><div><strong id="pa-dialog-title">Ask Abhinay</strong><span id="pa-dialog-description">Digital portfolio voice · not Abhinay live</span></div></div>
          {workspace==='chat'&&<button type="button" className="pa-clear" onClick={reset} aria-label="Clear floating conversation">Clear</button>}
          <button type="button" className="pa-dialog-close" aria-label="Close chat" title="Close workspace" onClick={()=>closeChat()}><svg viewBox="0 0 20 20" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button>
        </div>
        <div className="pa-dialog-switch-row">
          <span>Workspace</span><WorkspaceSwitch prefix="pa-modal-workspace" workspace={workspace} onWorkspace={setWorkspace} pending={pending}/>
        </div>
        <div id="pa-modal-workspace-chat-panel" role="tabpanel" aria-labelledby="pa-modal-workspace-chat-tab" className="pa-workspace-panel pa-modal-panel" hidden={workspace!=='chat'}>
          {workspace==='chat'&&<ChatBody prefix="pa-modal" {...shared} isModal visible={open} onSource={()=>closeChat(false)}/>}
        </div>
        <div id="pa-modal-workspace-terminal-panel" role="tabpanel" aria-labelledby="pa-modal-workspace-terminal-tab" className="pa-workspace-panel pa-modal-panel pa-modal-terminal-panel" hidden={workspace!=='terminal'}>
          {workspace==='terminal'&&<PortfolioTerminal controller={terminal} instanceId="pa-modal-terminal" visible={open}
            onNavigate={(target,options)=>terminalNavigate(target,options,true)}/>}
        </div>
      </div>
    </dialog>
  </section>
}
