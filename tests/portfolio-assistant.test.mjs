import {test} from 'node:test'
import assert from 'node:assert/strict'
import {answerPortfolio} from '../src/components/portfolioAssistantData.js'
import {askGemini} from '../src/components/portfolioGeminiClient.js'
import {TOPICS, SYSTEM} from '../gemini-proxy/public-facts.mjs'

test('architecture phrasing maps to grounded experience and supporting references',()=>{
  for (const q of [
    'does abhinay know how to draw architectures',
    'can he create architectural diagrams',
    'what are his system design skills?',
    'does he know Visio?',
    'has he designed HLD or LLD?',
    'does he present architectures to review boards?'
  ]) {
    const r=answerPortfolio(q,'atlas')
    assert.equal(r.topic,'architecture',q)
    assert.match(r.text,/designing and presenting/)
    assert.match(r.details,/not explicitly verified/)
    assert(r.links.some(l=>l.href==='#architecture'))
  }
  assert.match(answerPortfolio('does abhinay know how to draw architectures').text,/^Yes\./)
  assert.match(answerPortfolio('does he know Visio?').text,/^I haven.t explicitly verified/i)
  assert.match(answerPortfolio('can he create HLD or LLD?').text,/^I haven.t explicitly verified/i)
})
test('specific project and private-data routing remains intact',()=>{
  assert.equal(answerPortfolio('Explain Atlas architecture').topic,'atlas')
  assert.equal(answerPortfolio('What is his salary and architecture experience?').topic,'unknown')
  assert.equal(answerPortfolio('What is ServiceNow?').topic,'service')
  assert.equal(answerPortfolio('Who is the president of India?').topic,'unknown')
  assert.equal(answerPortfolio('Tell me more','architecture').topic,'architecture')
  assert(TOPICS.includes('architecture'))
  assert.match(SYSTEM,/presents architectures to customer architecture review boards/)
  assert.match(SYSTEM,/specific diagramming tools/)
})
test('client forwards current approved architecture topic without history',async()=>{
  let body
  const answer=await askGemini('https://example.test/ask','Can he create architecture diagrams?','architecture',undefined,async(_url,opts)=>{
    body=JSON.parse(opts.body)
    return Response.json({mode:'gemini',answer:'Documented solution architecture experience.'})
  })
  assert.deepEqual(body,{question:'Can he create architecture diagrams?',contextTopic:'architecture'})
  assert.match(answer,/Documented/)
})

test('Atlas 4.1 agent and model gateway facts are grounded',()=>{
 for (const q of ['What agents does Atlas offer?','How does the Atlas model gateway work?']){const r=answerPortfolio(q);assert.equal(r.topic,'atlasAI');assert.match(r.text,/Core Orchestrator/);assert.match(r.text,/Model Gateway/)}
 assert.match(answerPortfolio('What is Atlas?').text,/18 curated agent skill contracts/);
 assert.match(answerPortfolio('What is DiagramMint?').details,/v4.6.2/);
})
