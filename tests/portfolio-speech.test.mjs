import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createPortfolioSpeechController,getSpeechRecognition} from '../src/components/usePortfolioSpeech.js'

class MockRecognition {
  static instances=[]
  constructor(){this.started=0;this.stopped=0;this.aborted=0;MockRecognition.instances.push(this)}
  start(){this.started++}
  stop(){this.stopped++}
  abort(){this.aborted++}
}
const result=(transcript,isFinal=false)=>Object.assign([{transcript}],{isFinal})
const event=(rows,resultIndex=0)=>({results:rows,resultIndex})
function fixture(options={}) {
  const finals=[],states=[]
  const controller=createPortfolioSpeechController({Recognition:MockRecognition,onFinal:text=>finals.push(text),onState:state=>states.push(state),...options})
  return {controller,finals,states,last:()=>MockRecognition.instances.at(-1)}
}

test('feature detection prefers standard then webkit and supports no API',()=>{
  assert.equal(getSpeechRecognition({SpeechRecognition:MockRecognition}),MockRecognition)
  assert.equal(getSpeechRecognition({webkitSpeechRecognition:MockRecognition}),MockRecognition)
  assert.equal(getSpeechRecognition({}),null)
  const {controller,finals}=fixture({Recognition:null})
  assert.equal(controller.getState().supported,false)
  assert.equal(controller.start(),false)
  assert.match(controller.getState().status,/not supported/)
  assert.deepEqual(finals,[])
  controller.dispose()
})
test('no startup capture; starts only explicitly and guards repeated clicks',()=>{
  const before=MockRecognition.instances.length
  const {controller,last}=fixture()
  assert.equal(MockRecognition.instances.length,before)
  assert.equal(controller.getState().listening,false)
  assert.equal(controller.start(),true)
  const rec=last()
  assert.equal(rec.started,1)
  assert.equal(rec.continuous,true)
  assert.equal(rec.interimResults,true)
  assert.equal(rec.maxAlternatives,1)
  assert.equal(controller.getState().listening,true)
  assert.equal(controller.start(),false)
  assert.equal(MockRecognition.instances.length,before+1)
  rec.onstart()
  assert.match(controller.getState().status,/Listening/)
  controller.cancel()
  assert.equal(rec.aborted,1)
  controller.dispose()
})
test('interim text is not inserted; final transcript delivered once per result index',()=>{
  const {controller,finals,last}=fixture()
  controller.start()
  const rec=last()
  rec.onresult(event([result('what is')]))
  assert.equal(controller.getState().interim,'what is')
  assert.equal(controller.getState().transcribing,true)
  assert.deepEqual(finals,[])
  rec.onresult(event([result('  what   is Atlas?  ',true)]))
  assert.deepEqual(finals,['what is Atlas?'])
  rec.onresult(event([result('what is Atlas?',true),result('and')]))
  assert.deepEqual(finals,['what is Atlas?'])
  assert.equal(controller.getState().interim,'and')
  rec.onresult(event([result('what is Atlas?',true),result('  incident   recovery ',true),result('please',true)],1))
  assert.deepEqual(finals,['what is Atlas?','incident recovery please'])
  rec.onresult(event([result('what is Atlas?',true),result('incident recovery',true),result('please',true)]))
  assert.equal(finals.length,2)
  rec.onend()
  assert.equal(controller.getState().listening,false)
  assert.equal(controller.getState().transcribing,false)
  assert.equal(controller.getState().interim,'')
  assert.match(controller.getState().status,/Review your draft/)
  controller.dispose()
})
test('explicit stop allows final delivery then releases on end; watchdog cleared',()=>{
  const {controller,finals,last}=fixture()
  controller.start()
  const rec=last()
  assert.equal(controller.stop(),true)
  assert.equal(rec.stopped,1)
  assert.equal(controller.stop(),false)
  assert.equal(controller.start(),false)
  rec.onresult(event([result('final transcript',true)]))
  assert.deepEqual(finals,['final transcript'])
  rec.onend()
  assert.equal(controller.getState().listening,false)
  assert.equal(controller.stop(),false)
  controller.dispose()
})
test('cancel/disable/dispose abort and old callbacks cannot append or interfere with next session',()=>{
  const {controller,finals,last}=fixture()
  controller.start()
  const first=last(),oldResult=first.onresult,oldEnd=first.onend
  controller.cancel()
  assert.equal(first.aborted,1)
  assert.equal(first.onresult,null)
  oldResult(event([result('stale',true)]));oldEnd()
  assert.deepEqual(finals,[])
  assert.equal(controller.start(),true)
  const second=last()
  oldResult(event([result('older session',true)]))
  assert.equal(controller.getState().listening,true)
  controller.setEnabled(false)
  assert.equal(second.aborted,1)
  assert.equal(controller.start(),false)
  controller.setEnabled(true)
  assert.equal(controller.start(),true)
  const third=last(),afterDispose=third.onresult
  controller.dispose()
  afterDispose(event([result('after unmount',true)]))
  assert.equal(third.aborted,1)
  assert.deepEqual(finals,[])
})
test('browser errors are safe human-readable statuses and never submit',()=>{
  for(const [code,message] of [['not-allowed',/permission was denied/],['service-not-allowed',/permission was denied/],['audio-capture',/No microphone/],['no-speech',/No speech/],['network',/could not connect/],['aborted',/stopped/]]){
    const {controller,last,finals}=fixture()
    controller.start()
    const rec=last(),late=rec.onend
    rec.onerror({error:code,message:'private provider diagnostic'})
    assert.equal(controller.getState().listening,false)
    assert.equal(controller.getState().transcribing,false)
    assert.match(controller.getState().status,message)
    assert(!controller.getState().status.includes('private provider diagnostic'))
    late()
    assert.match(controller.getState().status,message)
    assert.deepEqual(finals,[])
    controller.dispose()
  }
})
test('constructor/start/stop exceptions and disabled state do not leave a stuck session',()=>{
  const {controller}=fixture({Recognition:class{constructor(){throw Object.assign(new Error('opaque'),{name:'NotAllowedError'})}}})
  assert.equal(controller.start(),false)
  assert.match(controller.getState().status,/permission/)
  controller.dispose()
  const start=fixture({Recognition:class extends MockRecognition{start(){throw new Error('opaque')}}})
  assert.equal(start.controller.start(),false)
  assert.equal(start.controller.getState().listening,false)
  assert.equal(start.last().aborted,1)
  start.controller.dispose()
  const stop=fixture({Recognition:class extends MockRecognition{stop(){throw new Error('opaque')}}})
  stop.controller.start()
  assert.equal(stop.controller.stop(),false)
  assert.equal(stop.controller.getState().listening,false)
  assert.equal(stop.last().aborted,1)
  stop.controller.dispose()
  const disabled=fixture({enabled:false})
  assert.equal(disabled.controller.start(),false)
  disabled.controller.dispose()
})
