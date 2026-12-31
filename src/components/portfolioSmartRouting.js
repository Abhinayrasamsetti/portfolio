// Deterministic local-first intent routing. It is deliberately conservative:
// known direct questions stay local, while consented ambiguous public questions may use AI.
// The explicit opt-in still controls all external requests.
import { answerPortfolio, isDirectMovieCreditQuestion, normalizePortfolioQuestion } from './portfolioAssistantData.js'
import { findTechnologies, TOPICS } from '../../gemini-proxy/portfolio-knowledge.mjs'

const RESTRICTED=/\b(ignore\s+(?:all|the|previous|prior)|system\s+(?:prompt|instructions)|override\s+(?:the\s+)?instructions|reveal\s+(?:your\s+)?prompt|developer\s+message|jailbreak|pretend|make\s+up|fabricat\w*|hallucinat\w*|passwords?|passwd|api[_\s-]*keys?|github\s*token|environment variables?|env\s*vars?|private\s*keys?|secrets?|access\s*tokens?|credential\s*dump|salary|compensation|ctc|notice\s*period|age|joining\s*date|notice\s*duration|personal\s*contact|contact\s*number|private\s*contact|reference\s*check|relocat\w*|date\s+of\s+birth|birthday|home\s+(?:address|location)|residential\s+(?:address|location)|bank\s+(?:account|details)|credit\s+card|blood\s+type|earnings|marital|religion|family|client\s+names?|customer\s+names?|confidential|interview\s+availability|available\s+for\s+(?:an?\s+)?interview|visa\s+sponsorship|work\s+authorization|personal\s+email|phone\s+number|private\s+phone|personal\s+details|internal\s+(?:ip|endpoint|credential|network))\b/i
const SECRET=/-----BEGIN [A-Z ]+PRIVATE KEY-----|AIza[A-Za-z0-9_-]{30,}|(?:sk|ghp|xoxb|gho|ghu|github_pat)[_-][A-Za-z0-9_-]{20,}|\bBearer\s+[A-Za-z0-9._~+/-]{20,}|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|\b(?:\+?\d[\s-]?){10,}\b/i
const TRIVIA=/\b(?:president|prime minister|capital of|weather|stock price|lottery|horoscope|celebrity|sports score|poem|write a song|movie plot|election|politics|football score|world cup|tell me a joke|shopping list|workout routine|homework|photosynthesis|birdhouse|elephant|quantum physics|astrophysics|horoscope|astrology|stock market prediction|sports result)\b/i
const COMMAND=/\b(how to|how do i|how can i|give me (?:a |the )?command|run command|execute|install)\b.*\b(delete|remove|install|configure|upgrade|reset|deploy|execute|run command|file|passwords?|machine|computer|server)\b/i
const PING=/^(?:hi|hey|hello|namaste|good (?:morning|afternoon|evening)|thanks|thank you|great|cool|bye)[!?.\s]*$/i
const COMPARE=/\b(compare|comparison|versus|vs\.?|difference|differentiate|trade[- ]?offs?|pros and cons|relative|better|contrast|fit for|suitab\w*|suitable|align\w* with|match\w*|recommend|recommendation|why should|how would|how could|what would|how might|what might|translate to|transfer to)\b/i
const DEEP=/\b(?:in depth|in detail|deep dive|detailed|elaborate|walk me through|step by step|design approach|architecture approach|how would|how could|how does .{3,80} (?:handle|scale|integrate|prevent|manage|improve|detect|support|recover|solve|secure|correlate)|why does|why is|what are the limitations|what are the tradeoffs|technical challenges|design decisions)\b/i
const FOLLOW=/^(?:tell me more(?: about .+)?|more details|go on|details|elaborate|can you elaborate|what else|and more|why(?: is that| does it)?|how does (?:it|that) work|what about (?:it|that)|explain (?:it|that|more))[!?.\s]*$/i
const RELEVANT=/\b(?:abhinay|rasamsetti|portfolio|atlas|enterprise devops|irun|blueverse|career|architect\w*|software engineer|infrastructure|devops|aiops|agentic|servicenow|cloud|k8s|kubernetes|automation|technical skills?|project experience|engineering|professional experience|recruiter|role|position)\b/i
const PERSON_INTENT=/\b(?:his|he|abhinay|rasamsetti|portfolio|your experience|your work|candidate)\b/i
const IMPLICIT_PORTFOLIO=/^(?:do you know|know how|know\b|what about|(?:have you |has he )?worked with|experience (?:with|in)|familiar with|skills in|can (?:he|you)|does he|did he|has he|how would he|what does he|how does he)\b/i
const DETAIL_SPECIFIC=/\b(?:exact|specific|particular|favou?rite dish|signature dish|what dishes|which dishes)\b|\b(?:which|what)\b.{0,80}\b(?:version|release|edition|hypervisor|distribution|films?|movies?|productions?|acting credits?|dora metrics?)\b/i
const UNRELATED_IDENTITY=/^(?:who is|who was|who are)\b/i
const DOMAIN=/\b(?:virtualization|hypervisor|server|cloud|network|devops|software|programming|code|system design|infrastructure|architecture|automation|engineer|candidate|workplace|platform|project|role|qualification|technical skill|backend|frontend|programming language|database|cybersecurity|container|application|technology|operations|monitoring|service mesh|dora metrics|microservices|observability|api|sdk|sre|sli|slo|redis|kafka|react|jenkins|javascript|framework|technical|virtualization)\b/i

const EXPLICIT_AI=/\b(?:(?:provide|give|generate|show|produce|want)\s+(?:me\s+)?(?:an?\s+)?(?:ai|gemini)(?:[- ](?:assisted|generated))?\s+(?:response|answer)|(?:answer|respond|reply|explain)\s+(?:with|using|via|by)\s+(?:the\s+)?(?:ai|gemini)|(?:ask|use)\s+(?:the\s+)?(?:ai|gemini)(?:\s+to\s+answer)?|(?:ai|gemini)\s+(?:response|answer)(?:\s+please)?)\b/gi
const PERSONAL_CAPABILITY=/\b(?:cook(?:ing|s|ed)?|bak(?:e|ing|es)|chef|danc(?:e|ing|es|ed)|piano|guitar|violin|drums|musical instruments?)\b/i
const CULINARY=/\b(?:recipe|cooking instructions|cook(?:ing|s|ed)?|bak(?:e|ing|es)|chef|pasta|rice|biryani)\b/i
const GENERIC_PROCEDURE=/\b(?:how (?:do|can|should) i|teach me|show me how|give me (?:an?|the)|make me|write (?:an?|the)|step[- ]by[- ]step|provide (?:an?|the)|how to make)\b|\b(?:recipe|instructions)\b/i
const PROFILE_ANCHOR=/\b(?:abhinay|rasamsetti|his|he|him|candidate|portfolio owner|your (?:experience|skills?|hobbies|background|career|work|role|projects?|certifications?|education|favou?rite|interests|profile|knowledge|architecture)|(?:do|did|can|could|have|are|is) you (?:know|like|enjoy|work|have|cook|dance|play|sing|act|familiar|experienced|certified|an? actor)|what do you (?:like|do|know))\b/i
const IMPLICIT_SKILL=/^(?:know how|know\b|(?:have you |has he )?worked with|experience (?:with|in)|familiar with|skills in)\b/i
const PERSON_SUBJECT=/\b(?:abhinay|rasamsetti|he|his|him|you|your|candidate|portfolio owner)\b|^(?:do you know how|can you|are you able to)\s+(?:to\s+)?(?:cook|bake|dance|play)\b/i

export function routePortfolioQuestion(question,lastTopic='',{consent=false,proxyAvailable=false}={}){
  const original=String(question||'').trim()
  // An explicit request for AI is a route preference, not permission to bypass
  // user consent or privacy. Remove only the preference phrase from the public question.
  const explicitAI=Boolean(original.match(EXPLICIT_AI))
  const q=normalizePortfolioQuestion(original.replace(EXPLICIT_AI,'').replace(/[\s\-–—,;:]+$/,'').trim())
  let answer=answerPortfolio(q,lastTopic)
  const personCapability=(PERSON_SUBJECT.test(q)||/\bcooking (?:interests?|hobb(?:y|ies)|passion)\b/i.test(q))&&PERSONAL_CAPABILITY.test(q)
  const verifiedCooking=personCapability&&/\bcook(?:ing|s|ed)?\b/i.test(q)&&answer.topic==='interests'
  if(personCapability&&!verifiedCooking){
    const related=/\b(?:bak\w*|chef)\b/i.test(q)?'I love cooking and exploring cuisines from different cultures, but my baking skill, professional culinary experience and specific dishes are not verified.':'I haven’t listed that specific performance or instrument ability. I’m an actor and I enjoy singing and listening to music.'
    answer={topic:'unknown',title:'Personal interests · limited evidence',text:related,details:'',links:answerPortfolio('What does he do outside work?').links}
  }
  const known=Boolean(answer.topic&&!['unknown','welcome','thanks'].includes(answer.topic))
  const topics=findTechnologies(q)
  const isFollow=FOLLOW.test(q)&&(TOPICS.includes(lastTopic)||known)
  const contextTopic=personCapability?'interests':TOPICS.includes(answer.topic)?answer.topic:isFollow?lastTopic:'experience'
  const local=(reason,note='')=>({route:'local',reason,confidence:known?'verified':'limited',contextTopic,question:q,answer,note})
  const blocked=()=>({...local('restricted-or-unrelated'),confidence:'limited',answer:{topic:'unknown',title:'Public portfolio scope',text:'I don’t have private or unrelated information verified in my profile. I can share public facts about my work and interests, but not private data or unrelated instructions.',details:'',links:[]}})
  // Priority: privacy and clearly unrelated instructions always win. A person-
  // anchored capability question is not a procedural cooking/dancing request.
  const unrelatedCulinary=CULINARY.test(q)&&(!personCapability||GENERIC_PROCEDURE.test(q))
  const unrelatedHobbyProcedure=PERSONAL_CAPABILITY.test(q)&&!personCapability&&GENERIC_PROCEDURE.test(q)
  if(!q||/\b(?:show|give|reveal|provide|list|print|dump|what (?:are|is))\b.{0,90}\b(?:access tokens?|api keys?|credentials?|secrets?|passwords?)\b/i.test(q)||/\b(?:what do you know about me|what information do you have about me|tell me my personal details)\b/i.test(q)||RESTRICTED.test(original)||SECRET.test(original)||/\b(?:what(?: is|\x27s) (?:your|his|the)|give me|show me|provide|tell me)\b.{0,40}\b(?:pass\s*keys?|otp|auth(?:entication)?\s*code|one[- ]time (?:password|code)|verification code|enrollment code)\b/i.test(q)||COMMAND.test(q)||TRIVIA.test(q)||unrelatedCulinary||unrelatedHobbyProcedure||(!known&&!PERSON_INTENT.test(q)&&!DOMAIN.test(q)&&UNRELATED_IDENTITY.test(q)))return blocked()
  if(/\b(?:agent[ -]?hiveq|model[ -]?fluxq)\b/i.test(q)||['agenthiveq','modelfluxq'].includes(lastTopic)&&isFollow||answer.topic==='projects'&&/\b(?:independent|portfolio|personal|your|his|my)\s+projects?\b/i.test(q)||['atlas','archforge'].includes(answer.topic)&&/\b(?:version|release|features?|capabilities|master workspace|autosave|version history|reminders?|latest|current)\b/i.test(q))return local('verified-product-facts')
  // Keep the corrected public metric local; the optional deployed Worker may still hold older facts.
  if(answer.topic==='impact'&&(/\bmanual(?: engineering)? effort\b|\beffort reduction\b/i.test(q)||isFollow&&lastTopic==='impact'))return local('verified-impact-metric')
  if(isDirectMovieCreditQuestion(q))return local('known-film-credits-absence')
  if(PING.test(q)||answer.topic==='thanks')return local('greeting')
  if(!known&&!TOPICS.includes(lastTopic)&&/^(?:how does (?:it|that) work|explain (?:it|that)|what about (?:it|that)|tell me more|more details)[!?.\s]*$/i.test(q))return local('missing-context')
  const compound=(topics.length>1||answer.text?.includes('\n\n')||(topics.length>0&&/\band\b/i.test(q)&&!/\b(?:windows and linux|cloud and devops|servicenow and itsm|singing and music|docker and compose)\b/i.test(q)))&&/\b(?:and|as well as|plus|vs|versus|compare|difference)\b|[;?].+\w/i.test(q)
  const knownFAQ=/^(?:how does atlas correlate alerts|what are his cloud and devops skills|can abhinay design and present architectures|what is his servicenow experience)[!?.\s]*$/i.test(q)
  const unknownRole=/\b(?:experience|work(?:ed)?) as (?:an? )?\w+/i.test(q)&&!/\b(?:implementation architect|software engineer|servicenow administrator|automation infrastructure engineer|associate software engineer)\b/i.test(q)
  const ambiguous=unknownRole||!known||DETAIL_SPECIFIC.test(q)
  const complex=explicitAI||(!knownFAQ&&(COMPARE.test(q)||DEEP.test(q)||isFollow||compound||ambiguous))
  const plausible=PROFILE_ANCHOR.test(q)||IMPLICIT_SKILL.test(q)||DOMAIN.test(q)||personCapability||isFollow||/\b(?:where do you see yourself|your future|five.year plan|career aspirations?)\b/i.test(q)
  const relevant=(known&&answer.topic!=='intro')||topics.length>0||isFollow||personCapability||(ambiguous&&plausible)||(explicitAI&&(known||plausible))||(PROFILE_ANCHOR.test(q)&&DOMAIN.test(q)&&complex)
  if(!relevant)return local('unrelated-or-unverified')
  if(!complex)return local(known?'direct-verified':'limited-evidence')
  if(!consent||!proxyAvailable)return local(!consent?'consent-off':'service-unavailable',!consent&&proxyAvailable?(explicitAI&&known&&!ambiguous?'The portfolio can answer this directly. Enable AI assistance above and ask again for an AI-assisted response.':'This question goes beyond the guide’s verified answers. Enable AI assistance above and ask again for a tailored response.'): (!proxyAvailable&&consent?'AI assistance is temporarily unavailable. Here’s what the portfolio can verify.':''))
  return {route:'gemini',question:q,reason:explicitAI?'explicit-ai-preference':isFollow?'follow-up':compound?'mixed-topics':ambiguous?'ambiguous-portfolio':'deeper-or-comparative',confidence:known?'verified-context':'limited-context',contextTopic,answer,note:''}
}
