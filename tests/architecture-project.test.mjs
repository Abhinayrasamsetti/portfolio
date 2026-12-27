import test from 'node:test'
import assert from 'node:assert/strict'
import {answerPortfolio} from '../src/components/portfolioAssistantData.js'
import {routePortfolioQuestion} from '../src/components/portfolioSmartRouting.js'
test('DiagramMint and legacy architecture builder names resolve locally',()=>{
 for(const q of ['What is DiagramMint?','What is ArchForge?','How does the architecture builder work?','What are DiagramMint features?','Compare DiagramMint vs Atlas'])assert.equal(answerPortfolio(q).topic,'archforge')
 assert.equal(routePortfolioQuestion('What is DiagramMint?','',{consent:true,proxyAvailable:true}).route,'local')
 assert.match(answerPortfolio('What projects has Abhinay built?').text,/DiagramMint/)
 assert.equal(answerPortfolio('What is Atlas?').topic,'atlas')
 assert.equal(routePortfolioQuestion('Tell me DiagramMint API key','',{consent:true,proxyAvailable:true}).reason,'restricted-or-unrelated')
})
