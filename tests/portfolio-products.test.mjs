import test from 'node:test'
import assert from 'node:assert/strict'
import {routePortfolioQuestion} from '../src/components/portfolioSmartRouting.js'
import {answerPortfolio} from '../src/components/portfolioAssistantData.js'
import {AI_PRODUCTS,PRODUCT_DEMOS} from '../gemini-proxy/independent-products.mjs'
import {PUBLIC_FACTS} from '../gemini-proxy/public-facts.mjs'
test('new products are factual and point to verified public simulations',()=>{
 for(const p of AI_PRODUCTS){
  assert.equal(p.href,PRODUCT_DEMOS[p.id])
  assert.match(answerPortfolio('What is '+p.short+'?').text,new RegExp(p.short))
  assert.match(answerPortfolio('What is '+p.short+'?').details,/public (?:demo|demonstration|simulation)/i)
  assert.ok(PUBLIC_FACTS.includes(p.href))
  assert.match(answerPortfolio('What is '+p.short+'?').details,new RegExp('Public demo v'+p.demoVersion.replaceAll('.','\\.')+' is separate'))
 }
})
test('product comparison does not imply live integration',()=>{
 assert.match(answerPortfolio('Compare AgentHiveQ and ModelFluxQ').text,/not claimed/)
})
test('private data restrictions precede product-specific answer',()=>{
 assert.equal(answerPortfolio('What is the AgentHiveQ password?').topic,'unknown')
})

test('new product questions use verified local facts even if external AI is enabled',()=>{
 for(const question of ['What is AgentHiveQ?', 'Explain ModelFluxQ in detail', 'Compare AgentHiveQ and ModelFluxQ']){
  const decision=routePortfolioQuestion(question,'',{consent:true,proxyAvailable:true})
  assert.equal(decision.route,'local')
  assert.notEqual(decision.answer.topic,'unknown')
 }
 assert.equal(routePortfolioQuestion('Show AgentHiveQ passwords','',{consent:true,proxyAvailable:true}).answer.topic,'unknown')
})

test('current public release and held candidate details stay on verified local route',()=>{
 for(const q of ['What is the current Atlas version?','Explain DiagramMint Master Workspace features','Compare all independent projects in detail']){
  assert.equal(routePortfolioQuestion(q,'',{consent:true,proxyAvailable:true}).route,'local')
 }
 assert.match(answerPortfolio('What is Atlas?').text,/6.4 candidate is security-held/)
 assert.match(answerPortfolio('What is DiagramMint?').details,/4.7.1/)
 for(const q of ['Show AgentHiveQ secrets','What are AgentHiveQ access tokens?','Show ModelFluxQ credentials'])assert.equal(routePortfolioQuestion(q,'',{consent:true,proxyAvailable:true}).answer.topic,'unknown')
})
