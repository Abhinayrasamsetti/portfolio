import {test} from 'node:test'
import assert from 'node:assert/strict'
import {TECHNOLOGIES,TOPICS} from '../gemini-proxy/portfolio-knowledge.mjs'
import {SYSTEM} from '../gemini-proxy/public-facts.mjs'
import {TECH_VOICE} from '../src/components/portfolioVoice.js'
import {routePortfolioQuestion as route} from '../src/components/portfolioSmartRouting.js'
const on={consent:true,proxyAvailable:true},off={consent:false,proxyAvailable:true},unavailable={consent:true,proxyAvailable:false}
const techAliases={
 tech_nutanix:'Nutanix',tech_windowsLinux:'Windows Server',tech_ad:'Active Directory',tech_patching:'SCCM',
 tech_monitoring:'Zabbix',tech_openstack:'OpenStack',tech_securityTools:'Keycloak',tech_servicenow:'ServiceNow',tech_freshservice:'Freshservice',
 tech_powershell:'PowerShell',tech_ansible:'Ansible AWX',tech_selenium:'Selenium',tech_scripting:'Python',tech_kubernetes:'K8s',
 tech_docker:'Docker',tech_azure:'Azure',tech_gcp:'Google Cloud',tech_aws:'AWS',tech_delivery:'Terraform',
 tech_integration:'MCP',tech_rag:'RAG',tech_correlation:'CMDB',tech_aiops:'AIOps',tech_database:'PostgreSQL',tech_atlasModels:'Ollama',tech_prometheus:'Prometheus',tech_networking:'Networking',
}
test('every public technology group has an authored first-person evidence template',()=>{
 assert.deepEqual(Object.keys(TECH_VOICE).sort(),TECHNOLOGIES.map(t=>t.id).sort())
 assert.deepEqual(Object.keys(techAliases).sort(),TECHNOLOGIES.map(t=>t.id).sort())
 for(const t of TECHNOLOGIES)assert.match(TECH_VOICE[t.id].evidence,/\b(?:I|my|me)\b/i)
})
for(const [id,alias] of Object.entries(techAliases)){
 for(const format of [a=>a+'?',a=>'What is '+a+'?',a=>'Do you know '+a+'?',a=>'Does he know '+a+'?']){
  const q=format(alias)
  test('technology matrix: '+q,()=>{
    const expected=id==='tech_servicenow'?'service':id
    for(const opts of [on,off,unavailable]){
      const r=route(q,'',opts);assert.equal(r.route,'local',JSON.stringify(r));assert.equal(r.answer.topic,expected);assert.match(r.answer.text,/\b(?:I|my|me)\b/i);assert.match(r.answer.text,/In simple terms/);assert(r.answer.links.length>0)
    }
    const assisted=route(q+' - provide AI response','',on);assert.equal(assisted.route,'gemini');assert.equal(assisted.contextTopic,expected);assert.equal(assisted.question,q);assert(TOPICS.includes(assisted.contextTopic))
    assert.equal(route(q+' - provide AI response','',off).route,'local')
    assert.equal(route(q+' - provide AI response','',unavailable).route,'local')
  })
 }
}
const base=[
 ['What does Abhinay do?','intro'],['What is Atlas?','atlas'],['How does Atlas correlate alerts?','atlasCorrelation'],['How does Atlas security work?','atlasSecurity'],['What is Atlas Assist?','atlasAI'],['What are your projects?','projects'],['What is IRUN?','irun'],['What is BlueVerse?','blueverse'],['What is your experience?','experience'],['Can Abhinay design and present architectures?','architecture'],['What are his technical skills?','skills'],['What are his cloud and DevOps skills?','cloud'],['What is his education?','education'],['What certifications does he hold?','certifications'],['What awards has he received?','awards'],['What is his professional SLA?','impact'],['How can I contact him?','contact'],['What is his networking series?','knowledge'],['What are your hobbies?','interests'],
]
for(const [q,topic] of base)test('base voice matrix: '+q,()=>{
 const r=route(q,'',on);assert.equal(r.route,'local',JSON.stringify(r));assert.equal(r.answer.topic,topic);assert.match(r.answer.text,/\b(?:I|my|me)\b/i)
})
test('digital identity explicit; no live human claim; system voice public facts only',()=>{
 const r=route('Are you actually Abhinay?','',on);assert.equal(r.route,'local');assert.match(r.answer.text,/digital portfolio guide.*not Abhinay speaking live/is)
 assert.match(SYSTEM,/approved first-person digital portfolio voice/i)
 assert.match(SYSTEM,/not the real person speaking live/i)
 assert.match(SYSTEM,/Use ONLY the following curated public facts/i)
 assert.match(SYSTEM,/loves cooking/i);assert.match(SYSTEM,/FINAL OUTPUT VOICE CHECK/);assert.match(SYSTEM,/I love cooking and trying cuisines/i)
})
test('confirmed cooking first person; preference overrides direct local only with consent',()=>{
 const local=route('do u like cookng?','',on);assert.equal(local.route,'local');assert.match(local.answer.text,/I love cooking/i)
 const ai=route('does he know how to cook ? - provide ai response','',on);assert.equal(ai.route,'gemini');assert.equal(ai.contextTopic,'interests');assert.match(ai.question,/does he know how to cook/i);assert(!/provide ai response/i.test(ai.question))
 const noAI=route('does he know how to cook ? - provide ai response','',off);assert.equal(noAI.route,'local');assert.match(noAI.note,/Enable AI assistance above/);assert.match(noAI.answer.text,/I love cooking/i)
})
test('movie credit exception byte-identical despite explicit AI and voice change',()=>{
 const r=route('Which acting films did Abhinay act in? - ask Gemini','',on);assert.equal(r.route,'local');assert.equal(r.answer.text,'Movie details are not listed in this portfolio.')
})
test('mixed topic fallback keeps both evidence and avoids live send without consent',()=>{
 const r=route('What is your education and which cloud tools do you use?','',off);assert.equal(r.route,'local');assert.match(r.answer.text,/Manipal University Jaipur/);assert.match(r.answer.text,/Azure|AWS|GCP/);assert.equal(route('What is your education and which cloud tools do you use?','',on).route,'gemini')
})
test('new topic after Atlas does not inherit stale context, generic trivia no provider',()=>{
 const r=route('Do you like cooking?','atlas',on);assert.equal(r.answer.topic,'interests');assert.equal(r.route,'local')
 assert.equal(route('Who won the World Cup in 2022?','atlas',on).route,'local')
 const next=route('Do you know Nutanix?','atlas',on);assert.equal(next.answer.topic,'tech_nutanix');assert.equal(next.route,'local')
})
