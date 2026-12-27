import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Browser-owned, explicit voice input. This never sends a chat request, stores
 * audio, queries microphone permissions at load, or calls a provider directly.
 * Browser speech recognition itself may process audio on the browser vendor's
 * service; the composer must disclose that before the user starts.
 */
export function getSpeechRecognition(scope = globalThis) {
  const ctor = scope?.SpeechRecognition || scope?.webkitSpeechRecognition
  return typeof ctor === 'function' ? ctor : null
}

const UNSUPPORTED = 'Voice input is not supported in this browser. You can still type.'
const IDLE = 'Ready for voice input. Your transcript stays in the editable draft.'
const normalise = value => String(value || '').replace(/\s+/g, ' ').trim()
const initial = supported => ({supported,listening:false,status:supported?IDLE:UNSUPPORTED,interim:'',transcribing:false})

function errorMessage(code) {
  switch(code) {
    case 'not-allowed': case 'service-not-allowed': case 'NotAllowedError': case 'SecurityError':
      return 'Microphone permission was denied. You can still type.'
    case 'audio-capture': case 'NotFoundError':
      return 'No microphone is available. You can still type.'
    case 'no-speech':
      return 'No speech was detected. Try again or type your question.'
    case 'network':
      return 'Browser voice recognition could not connect. You can still type.'
    case 'aborted':
      return 'Voice input stopped. Your draft is unchanged.'
    default:
      return 'Voice recognition is unavailable right now. You can still type.'
  }
}

/** Pure controller: injection is for offline tests, never from visitor input. */
export function createPortfolioSpeechController({
  Recognition=getSpeechRecognition(), onFinal=()=>{}, onState=()=>{},
  enabled=true, language='en-IN',
}={}) {
  const supported = typeof Recognition === 'function'
  let state=initial(supported)
  let active=null, disposed=false, allow=Boolean(enabled)

  function update(patch) {
    if(disposed) return
    state={...state,...patch}
    onState({...state})
  }
  function current(record){return !disposed && active===record}
  function clearTimers(record) {
    clearTimeout(record.finalTimer)
    clearTimeout(record.stopTimer)
  }
  function detach(record) {
    clearTimers(record)
    record.recognition.onstart=null
    record.recognition.onresult=null
    record.recognition.onerror=null
    record.recognition.onend=null
    if(active===record)active=null
  }
  function release(record,status,abort=false) {
    if(!current(record))return
    detach(record)
    // Detach before abort so a late event cannot append to the draft.
    if(abort){try{record.recognition.abort()}catch{}}
    update({listening:false,interim:'',transcribing:false,status})
  }
  function cancel(status='Voice input stopped. Review your draft.') {
    if(active)release(active,status,true)
  }
  function setEnabled(value) {
    allow=Boolean(value)
    if(!allow)cancel('Voice input stopped because the workspace changed. Review your draft.')
  }
  function start() {
    if(disposed||!allow||active)return false
    if(!supported){update({status:UNSUPPORTED});return false}
    let recognition
    try {recognition=new Recognition()}
    catch(e){update({status:errorMessage(e?.name)});return false}
    const record={recognition,seen:new Set(),stopping:false,hadFinal:false,finalTimer:null,stopTimer:null}
    active=record
    try {
      recognition.lang=language
      recognition.continuous=true
      recognition.interimResults=true
      recognition.maxAlternatives=1
      recognition.onstart=()=>{
        if(!current(record))return
        if(!record.stopping)update({listening:true,status:'Listening… Speak your question, then stop or review the draft.'})
      }
      recognition.onresult=event=>{
        if(!current(record))return
        const results=event?.results
        if(!results)return
        const first=Math.max(0,Number.isInteger(event.resultIndex)?event.resultIndex:0)
        const finalParts=[]
        for(let i=first;i<results.length;i++){
          const result=results[i]
          if(result?.isFinal&&!record.seen.has(i)){
            record.seen.add(i)
            const text=normalise(result[0]?.transcript)
            if(text)finalParts.push(text)
          }
        }
        const interimParts=[]
        for(let i=0;i<results.length;i++){
          const result=results[i]
          if(result&&!result.isFinal){
            const text=normalise(result[0]?.transcript)
            if(text)interimParts.push(text)
          }
        }
        const final=finalParts.join(' '),interim=interimParts.join(' ')
        clearTimeout(record.finalTimer)
        if(final){
          record.hadFinal=true
          // The caller appends this once to its latest draft and caps the
          // combined text. Do not auto-submit or pass history/audio.
          onFinal(final)
        }
        if(!current(record))return
        update({interim,transcribing:Boolean(interim||final),
          status:record.stopping?'Finishing transcription…':
            final?'Transcript added to your draft. Review it before sending.':
            interim?'Transcribing…':'Listening…'})
        if(final&&!interim){
          record.finalTimer=setTimeout(()=>{
            if(current(record))update({transcribing:false})
          },650)
        }
      }
      recognition.onerror=event=>release(record,errorMessage(event?.error),true)
      recognition.onend=()=>release(record,record.hadFinal
        ? 'Voice input finished. Review your draft before sending.'
        : 'Voice input finished. You can try again or type.')
      // No microphone interaction until this explicit method is invoked.
      update({listening:true,transcribing:false,interim:'',status:'Waiting for browser microphone permission…'})
      recognition.start()
      return true
    }catch(e){
      release(record,errorMessage(e?.name),true)
      return false
    }
  }
  function stop() {
    const record=active
    if(!record||record.stopping||disposed)return false
    record.stopping=true
    update({status:'Finishing transcription…'})
    try {
      // Stop permits the browser to emit the final result before end. The
      // watchdog only releases an implementation that fails to emit end.
      record.stopTimer=setTimeout(()=>{
        release(record,record.hadFinal?'Voice input finished. Review your draft before sending.':'Voice input stopped. You can still type.',true)
      },3500)
      record.recognition.stop()
      return true
    }catch(e){
      release(record,errorMessage(e?.name),true)
      return false
    }
  }
  function dispose() {
    if(disposed)return
    disposed=true
    const record=active
    if(record){
      detach(record)
      try{record.recognition.abort()}catch{}
    }
  }
  return {start,stop,cancel,setEnabled,dispose,getState:()=>({...state})}
}

export function usePortfolioSpeech({onFinal,enabled=true}={}) {
  const finalRef=useRef(onFinal),enabledRef=useRef(enabled),controllerRef=useRef(null)
  finalRef.current=onFinal
  enabledRef.current=enabled
  const [state,setState]=useState(()=>initial(Boolean(getSpeechRecognition())))
  useEffect(()=>{
    const controller=createPortfolioSpeechController({
      enabled:enabledRef.current,
      language:globalThis.navigator?.language||'en-IN',
      onFinal:text=>finalRef.current?.(text),
      onState:setState,
    })
    controllerRef.current=controller
    setState(controller.getState())
    return ()=>{
      if(controllerRef.current===controller)controllerRef.current=null
      controller.dispose()
    }
  },[])
  useEffect(()=>{controllerRef.current?.setEnabled(enabled)},[enabled])
  const start=useCallback(()=>{
    if(!enabledRef.current)return false
    return controllerRef.current?.start()||false
  },[])
  const stop=useCallback(()=>controllerRef.current?.stop()||false,[])
  const cancel=useCallback(()=>controllerRef.current?.cancel(),[])
  return {...state,start,stop,cancel}
}
export default usePortfolioSpeech
