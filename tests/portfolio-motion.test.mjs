import test from 'node:test'
import assert from 'node:assert/strict'
import { activeCaret,caretGaze } from '../src/components/useCaretGaze.js'

test('actual active insertion endpoint handles forward/backward selections',()=>{
 assert.equal(activeCaret(2,9,'forward'),9)
 assert.equal(activeCaret(2,9,'backward'),2)
 assert.equal(activeCaret(5,5,'none'),5)
})
test('caret gaze progresses smoothly across visible input, not token count',()=>{
 const start=caretGaze({textWidth:0,viewportWidth:300})
 const middle=caretGaze({textWidth:110,viewportWidth:300})
 const end=caretGaze({textWidth:300,viewportWidth:300})
 assert.equal(start.progress,0)
 assert(middle.progress>start.progress&&middle.progress<end.progress)
 assert(end.x<middle.x&&middle.x<start.x)
 assert(end.y<middle.y&&middle.y<start.y)
 assert.equal(end.x,-3.5)
})
test('horizontal input scrolling and backspace do not imply offscreen gaze',()=>{
 assert.equal(caretGaze({textWidth:450,scrollLeft:300,viewportWidth:150}).progress,1)
 assert.equal(caretGaze({textWidth:100,scrollLeft:300,viewportWidth:150}).progress,0)
 assert.equal(caretGaze({textWidth:340,scrollLeft:300,viewportWidth:150}).progress,40/150)
})
test('unknown/zero width remains bounded and right-to-left direction mirrors caret progress',()=>{
 assert.equal(caretGaze({textWidth:99,viewportWidth:0}).progress,1)
 assert.equal(caretGaze({textWidth:-12,viewportWidth:100}).progress,0)
 assert.equal(caretGaze({textWidth:20,viewportWidth:100,direction:'rtl'}).progress,.8)
})
