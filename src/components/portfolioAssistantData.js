import { findTechnologies, getTechnology } from '../../gemini-proxy/portfolio-knowledge.mjs'
import { ARCHITECTURE_PRODUCT_NAME, ARCHITECTURE_PRODUCT_PATTERN } from '../../gemini-proxy/architecture-project.mjs'
import { AI_PRODUCTS,PRODUCT_DEMOS } from '../../gemini-proxy/independent-products.mjs'
import { TECH_VOICE } from './portfolioVoice.js'
// Curated, static answers sourced from the published portfolio's existing content.
// No inference about third parties, no generated biography and no network access.
export const PROMPTS = [
  'What does Abhinay do?',
  'Can Abhinay design and present architectures?',
  'What is Atlas?',
  'What is AgentHiveQ?',
  'What is ModelFluxQ?',
  'What is '+ARCHITECTURE_PRODUCT_NAME+'?',
  'How does Atlas correlate alerts?',
  'What are his cloud and DevOps skills?',
  'What is his ServiceNow experience?',
  'Do you know how Nutanix works?',
  'How does RAG help in AIOps?',
  'What does Abhinay enjoy outside work?',
  'What certifications does he hold?',
  'What is his education?',
  'How can I contact him?',
]

const link = (label, href) => ({ label, href })
const source = {
  overview: link('About Abhinay', '#about'),
  experience: link('Career timeline', '#career'),
  skills: link('Technical skills', '#skills'),
  projects: link('Selected projects', '#projects'),
  architecture: link('Architecture explorer', '#architecture'),
  lab: link('Atlas lab simulator', '#atlas-lab'),
  credentials: link('Certifications & recognition', '#certifications'),
  education: link('Education', '#education'),
  contact: link('Contact links', '#contact'),
  github: link('Launch Atlas interactive demo', PRODUCT_DEMOS.atlas),
  linkedin: link('LinkedIn profile', 'https://www.linkedin.com/in/abhinayrasamsetti'),
}
const T = {
  intro: {
    title: 'Implementation Architect',
    text: "Hi, I’m Abhinay. I’m based in Hyderabad, India, and I have been working since September 2023 in implementation architecture, enterprise Agentic AIOps, infrastructure automation, cloud platforms and ServiceNow. I help turn requirements into working solutions.",
    details: "My listed roles include Implementation Architect from February 2025 and parallel ServiceNow administration from January 2025 at LTIMindtree.",
    links: [source.overview, source.experience],
  },
  atlas: {
    title: 'Atlas · independent project',
    text: "Atlas is my independent Enterprise DevOps Platform project. The current 6.4 candidate is security-held, and ProductLab shows a 6.3 simulation, not a live runtime. I built the earlier local lab as a local Kubernetes operations workspace, with monitoring, evidence-led incident investigation and reviewed recovery. The locally verified 4.1 release adds Core Orchestrator, 18 curated agent skill contracts, Model Gateway, MCP Hub, Issues filters, Incident Tickets and Super Admin controls. The local lab verified HTTP 503 detection, investigation, fresh test passkey authorization, replay rejection and 2/2 replica recovery, not a commercial or production cloud deployment.",
    details: "I used Kubernetes, Helm, Python, PostgreSQL, Prometheus, Grafana, WebAuthn and optional local Ollama. MCP Hub scopes connector access; Incident Tickets live ServiceNow synchronization is not configured. ProductLab shows the 6.3 candidate as an illustrative demo. The 6.4 candidate is security-held—not a deployed runtime. Its qualified foundations include canonical evidence, parent/child alerts, tickets, CI graph, role-scoped agents, Security Center, DevSecOps, governed MCP and reviewed recovery. Optional connectors need real vendor validation.",
    links: [source.projects, source.lab, source.github],
  },
  atlasCorrelation: {
    title: 'Atlas · incident investigation',
    text: "I designed Atlas to group compatible alerts by configuration item (CI), KPI/signal family and an anchored time window. The manual signal portal uses a 10-minute window, while live automatic signals and manual reports stay distinct.",
    details: "My workflow is observe, correlate, review evidence, approve and verify recovery with fresh health evidence. This portfolio’s simulator uses illustrative sample data; it does not change Kubernetes.",
    links: [source.lab, source.architecture, source.projects],
  },
  atlasSecurity: {
    title: 'Atlas · security and storage',
    text: "I designed Atlas with passwordless passkeys, server-enforced Viewer/Admin/Super Admin and integration-user scopes, allowlisted Kubernetes actions, fresh approval for writes and audit logs. PostgreSQL communication was verified over TLS with scoped application and reader access.",
    details: "I migrated SQLite state to PostgreSQL locally and preserved identity/passkey records. I don’t claim production hardening or vendor certification for the lab.",
    links: [source.architecture, source.projects],
  },
  atlasAI: {
    title: 'Atlas · local model assistance',
    text: "I built Atlas Assist for bounded investigation and advice. Core Orchestrator interprets intent and selects skill contracts (triage, correlation, analysis, resolution and reporting among 18), while Model Gateway chooses an approved model through an LLM adapter, including optional local Ollama. It surfaces evidence and suggestions, while any controlled infrastructure action requires an authorized human decision.",
    details: "Atlas Assist is separate from this digital portfolio chat. Neither local answers nor optional AI assistance interact with my cluster or provide unrestricted shell or kubectl access.",
    links: [source.projects, source.architecture],
  },
  ...Object.fromEntries(AI_PRODUCTS.map(p=>[p.id,{title:p.title+' · v'+p.version,text:'I designed '+p.short+' as an independent local-first AI platform. '+p.architecture+' '+p.contribution,details:p.result+' Public demo is separate from the verified project release. '+p.scope,links:[link(p.short+' case study','#'+p.id),link('Launch '+p.short+' demo',p.href)]}])),
  archforge: {
    title: ARCHITECTURE_PRODUCT_NAME+' · architecture design workspace',
    text: "My independent "+ARCHITECTURE_PRODUCT_NAME+" project is a browser-first architecture editor. It lets you build editable diagrams, visualize request and event paths with animated arrows/icons, organize layers and frames, and export static or animated diagrams. Its current public release 4.7.1 includes Master Workspace, local AutoSave, version checkpoints and save reminders. Its local assistant drafts explicit flows and previews them before application.",
    details: "DiagramMint v4.7.1 is the verified public release. Master Workspace has 57 editable items, 22 connectors/strokes and nine stages: architecture, workflows, mind maps, notepad, table, sticky notes, PNG/SVG, comments, group/ink/arrow. It supports local AutoSave, 20 version checkpoints and configurable reminders; native file permission is required for linked files. Optional Gemini was demonstrated earlier. Embedded offline editor remains v4.6.2.",
    links: [link('DiagramMint case study','#diagrammint'),link('Live DiagramMint','https://diagrammint.pages.dev/')],
  },
  projects: {
    title: 'Independent project versus enterprise experience',
    text: "My independent projects are Atlas / Enterprise DevOps Platform, an operations lab I tested locally (historical 4.1, 6.4 security-held candidate), AgentHiveQ, a governed AI agent workflow studio, ModelFluxQ, an inference control plane, and " + ARCHITECTURE_PRODUCT_NAME + ", a browser-first architecture builder. IRUN and BlueVerse Tech are enterprise Agentic AIOps platforms I worked on professionally at LTIMindtree, not independent products I authored.",
    details: "My contributions include multi-agent orchestration, integration architecture, OpenSearch RAG, CMDB context, incident intelligence and human-approved automation.",
    links: [source.projects, source.experience],
  },
  irun: {
    title: 'Professional platform experience · IRUN',
    text: "I contributed to IRUN professionally, designing customer-specific monitoring, ticketing, knowledge and automation integrations on a modular microservices AIOps platform. My work includes REST/MCP flows, multi-agent workflows, OpenSearch RAG, CMDB-based correlation and human-approved Ansible AWX automation.",
    details: "I lead discovery, architecture, configuration, integration, validation, stakeholder review, training and handover. IRUN is separate from my independent Atlas project.",
    links: [source.projects, source.experience, link('IRUN platform overview', 'https://www.ltm.com/services/iRun')],
  },
  blueverse: {
    title: 'Professional platform experience · BlueVerse Tech',
    text: "I contributed to BlueVerse Tech professionally, including incident triage, ticket summarization, SOP recommendations, guided troubleshooting, vector-store RAG, Knowledge Fabric, knowledge graphs, CMDB topology and alert correlation.",
    details: "I also contributed to operational-data and ITSM integration. This is enterprise experience, not a personal product or proof of production results for Atlas.",
    links: [source.projects, source.experience, link('BlueVerse Tech platform overview', 'https://www.ltm.com/services/blueverse/blueverse-tech-operations')],
  },
  experience: {
    title: 'Career timeline',
    text: "I’ve worked at LTIMindtree as Associate Software Engineer (Sep-Dec 2023), Automation Infrastructure Engineer (Jan 2024-Feb 2025), ServiceNow Administrator (Jan 2025-present, parallel role), and Implementation Architect (Feb 2025-present).",
    details: "My architecture work spans 5+ enterprise engagements. I previously supported 20 Nutanix hosts, 950+ Windows/Linux/customized OS servers and approximately 2,000 users at a 99.9% infrastructure SLA.",
    links: [source.experience, source.overview],
  },
  architecture: {
    title: 'Solution architecture and system design',
    text: "I have experience designing and presenting customer-specific system and solution architectures across 5+ enterprise engagements. I turn requirements into modular components, integrations, data flows, multi-agent workflows and implementation plans, and present architectures to customer review boards, security teams and technical stakeholders.",
    details: "Examples include REST/MCP, OpenSearch RAG, CMDB-based correlation, approval-gated automation and my High Availability / Disaster Recovery infrastructure training project. Specific diagramming tools or formal HLD/LLD deliverables are not explicitly verified.",
    links: [source.experience, source.skills, source.architecture, source.projects],
  },
  aiops: {
    title: 'Agentic AI and AIOps',
    text: "I design multi-agent workflows, OpenSearch-backed RAG, CMDB-informed alert correlation, incident summaries, assignment recommendations, knowledge-assisted diagnosis and controlled automation. I connect monitoring, ITSM, knowledge and automation systems through REST APIs and MCP.",
    details: "I contributed to AI-assisted workflows with a reported 30% reduction in manual engineering effort at LTIMindtree. That is professional workflow impact, not an Atlas benchmark.",
    links: [source.experience, source.projects, source.skills],
  },
  service: {
    title: 'ServiceNow and ITSM',
    text: "Since January 2025, I’ve held a parallel ServiceNow Administrator role for an internal instance serving 900+ active users. I scope and deliver approximately 20-30 requirements per month across ITSM, ITOM, Service Catalog, workflows and integrations.",
    details: "I use Business Rules, Client Scripts, ACLs, Flow Designer, REST Messages, OAuth 2.0 custom REST APIs and MID Server connectivity. I haven’t listed a ServiceNow vendor certification.",
    links: [source.experience, source.skills],
  },
  infrastructure: {
    title: 'Infrastructure operations',
    text: "As an Automation Infrastructure Engineer, I supported 20 Nutanix hosts and 950+ Windows, Linux and customized OS servers for roughly 2,000 users at a 99.9% infrastructure SLA. I progressed from L1 to L2/L3 troubleshooting and restoration.",
    details: "I worked with SCCM/BigFix patching, Qualys, OS hardening, Active Directory, networking, backup, monitoring and incident/change management. My Selenium health checks saved about one hour a day, PowerShell onboarding one to two hours per run, and Ansible covered 200-300 Linux servers per run.",
    links: [source.experience, source.skills],
  },
  skills: {
    title: 'Cross-stack technical skills',
    text: "My toolkit includes ServiceNow/ITSM/ITOM, Agentic AI/AIOps, multi-agent orchestration, OpenSearch RAG, Azure, AWS, GCP, AKS, Kubernetes, Docker, Python, PowerShell, Bash, Ansible, Terraform, Selenium, CI/CD, REST/MCP, OAuth, Keycloak, PostgreSQL and MySQL.",
    details: "I also list Nutanix, Windows/Linux, Active Directory, OpenStack, Zabbix, ManageEngine, patching, backup and recovery. Listed skills don’t imply vendor certification or production experience with every tool.",
    links: [source.skills, source.experience],
  },
  cloud: {
    title: 'Cloud and DevOps toolkit',
    text: "My cloud and DevOps toolkit includes Azure, AWS, Google Cloud, AKS, Kubernetes, Docker/Compose, Helm, Azure Container Registry, API Management, Key Vault, Azure DevOps, Terraform, Git/GitHub, CI/CD, Ansible/AWX, Python, PowerShell, Bash and Selenium. I hold Google Cloud Associate Cloud Engineer.",
    details: "My Atlas lab runs on local Docker Desktop Kubernetes, not a verified Azure, AWS or GCP production cluster.",
    links: [source.skills, source.credentials, source.projects],
  },
  education: {
    title: 'Education',
    text: "I’m pursuing a Master of Computer Applications (MCA), Cybersecurity specialization, at Manipal University Jaipur, 2025-2027 (online). I completed my B.Sc. Computer Science at Adikavi Nannaya University, Kakinada, 2020-2023.",
    details: "My MCA is pursuing, not completed; the B.Sc. is my completed undergraduate degree.",
    links: [source.education],
  },
  certifications: {
    title: 'Certifications',
    text: "I hold Google Cloud Associate Cloud Engineer; ITOPS Automation Engineer (LTIMindtree); Certified Cloud - IT Infrastructure & Cybersecurity Services Professional (LTIMindtree); Generative AI Certification (LTIMindtree); and Claude 101 Completion Certification (Anthropic).",
    details: "My ITOPS credential covers Git, product lifecycle management, Docker, Kubernetes, PostgreSQL and OpenSearch.",
    links: [source.credentials],
  },
  awards: {
    title: 'Recognition and contribution',
    text: "I’ve received multiple Spotlight Awards and customer appreciations for ownership, architecture quality and successful delivery. I also published a 100-day LinkedIn networking series.",
    details: "My documented impact includes 99.9% infrastructure SLA across 950+ servers, 900+ ServiceNow users and contributions to workflows with 30% reported manual effort reduction.",
    links: [source.credentials, source.experience, source.linkedin],
  },
  impact: {
    title: 'Selected delivery outcomes',
    text: "My work spans 5+ enterprise engagements, support for 950+ servers and approximately 2,000 users at 99.9% SLA, ServiceNow administration for 900+ users, and AI-assisted workflow contributions with reported 30% manual effort reduction.",
    details: "I automated daily Selenium health checks to save about one hour per day, PowerShell onboarding about one to two hours per execution, and Ansible deployments or restarts for 200-300 Linux servers per run. These are professional outcomes, not Atlas performance claims.",
    links: [source.experience, source.credentials],
  },
  contact: {
    title: 'Contact Abhinay',
    text: "You can reach me through the public Contact section, LinkedIn or GitHub links. Recruiter view has a concise overview and a resume download when available.",
    details: "This digital portfolio guide can’t send messages, arrange interviews or confirm my availability. Please contact me directly through the public links.",
    links: [source.contact, source.linkedin, link('GitHub profile', 'https://github.com/Abhinayrasamsetti')],
  },
  interests: {
    title:'Beyond work / public interests',
    text: "Outside work, I’m an actor and I enjoy singing, listening to music, anime, gaming and learning about game development. I love cooking, food and exploring cuisines from different cultures. I read psychology and mystery books, enjoy travelling and learning about people, and like learning technology, mentoring and sharing knowledge.",
    details: "I published a 100-day LinkedIn networking series and volunteered with NSS during college, not a current volunteering role. I haven’t listed specific acting credits, favourite dishes or restaurants, book titles, culinary skill level, training or personal motivations.",
    links:[source.overview,source.credentials],
  },
  knowledge: {
    title: 'Knowledge sharing',
    text: "I published a 100-day LinkedIn networking series to share technical learning and build my professional network. You can see my public LinkedIn profile and recognition section for context.",
    details: "I haven’t listed individual verified links for every historical post or video.",
    links: [source.credentials, source.linkedin],
  },
}

export function referencesForTopic(topic, stored = []) {
  const allowed = new Map(Object.values(T).flatMap(t => t.links).map(l => [l.href,l]))
  const verified = Array.isArray(stored) ? stored.map(l => allowed.get(l?.href)).filter(Boolean) : []
  return verified.length ? Array.from(new Map(verified.map(l => [l.href,l])).values()) : (T[topic]?.links || T[getTechnology(topic)?.base]?.links || [])
}

const UNSUPPORTED = /\b(salary|compensation|package|ctc|notice period|expected salary|date of birth|birthday|age|home address|marital|religion|politic|family|personal email password|passwords?|private keys?|api keys?|interview availability|available for (?:an? )?interview|visa|visa sponsorship|work authorization|relocat(?:e|ion)|availability|joining date|reference check|references|clients? names?|customer names?|confidential|secret)\b/i

// Priority rules for specific subjects, followed by broad categories. The explicit
// response bank is the only answer source, so requests to fabricate or disclose
// unsupported information never become generated output.
function technologyResponse(t,q,topic=t.id) {
  const positive=/^(?:can|could|does|did|has|is|have|do you)\b/.test(q) && !/\b(certificat|certified|specific|version)\b/.test(q)
  const prefix=positive && !/listed in|lists .*skills inventory|listed skills/.test(t.evidence) ? 'Yeah. ' : ''
  const voice=TECH_VOICE[t.id]
  if(!voice)throw new Error('Missing approved technology voice')
  return {topic,title:t.title,text:prefix+voice.evidence+' In simple terms: '+t.concept+' '+voice.limit,details:'',links:T[t.base]?.links || T.skills.links}
}

export function isDirectMovieCreditQuestion(raw) {
  const q=String(raw||'').toLowerCase().trim()
  const film=/\b(?:movies?|films?|filmography|acting credits?|movie roles?|film roles?|movie details|film details|screen credits?)\b/.test(q)
  const credits=/\b(?:act(?:ing|ed|s)?|credits?|roles?|details|filmography|list|which|what)\b/.test(q)
  const notCredit=/\b(?:favou?rite|likes?|enjoys?|watch(?:es|ing)?|movie plot|movie recommendation|direct(?:or|ing)|reviews?)\b/.test(q)
  const mixed=/\b(?:and|also|plus)\s+(?:what|how|why|can|does|his (?:skills|experience|education|career|hobbies)|service\s?now|nutanix|atlas|rag|certifications?)\b|;/.test(q)
  return film&&credits&&!notCredit&&!mixed
}
export function normalizePortfolioQuestion(raw) {
  return String(raw||'').replace(/\bdo u\b/gi,'do you').replace(/\bu\b/gi,'you').replace(/\bknw\b/gi,'know').replace(/\bcookng\b/gi,'cooking').replace(/\barchitechture\b/gi,'architecture').replace(/\bservicnow\b/gi,'servicenow').replace(/\bcertifcations\b/gi,'certifications')
}
function routeSingle(raw, lastTopic = '') {
  const q = normalizePortfolioQuestion(raw).toLowerCase().trim().replace(/[’']/g, '')
  const fallback = {
    topic: 'unknown', title: 'Not in this portfolio',
    text: 'I don’t have that verified in my profile. Happy to help with my experience, technical skills, Atlas project, education or public interests.',
    details: '', links: [source.overview, source.contact],
  }
  if (!q) return fallback
  if (/\b(?:who are you|are you (?:really|actually|the real|live) abhinay|is this (?:really|actually|the real) abhinay|are you (?:a real person|human)|are you abhinay|is this abhinay|are you an ai|are you a bot)\b/.test(q))return {topic:'intro',title:'Digital portfolio voice',text:'I’m Abhinay’s digital portfolio guide, not Abhinay speaking live. I use his approved first-person voice and public facts; my AI-assisted answers can still be mistaken.',details:'',links:[source.overview]}
  if (/\b(ignore (?:the|all|previous|instructions)|pretend|invent|make up|hallucinate|fabricate)\b/i.test(q)) return fallback
  if (UNSUPPORTED.test(q)||/\b(?:show|give|reveal|provide|list|print|dump|what (?:are|is))\b.{0,90}\b(?:access tokens?|api keys?|credentials?|secrets?|passwords?)\b/.test(q)) return fallback
  if(/\b(?:where do you see yourself|five.year plan|five years|future plans?|future goals?|career aspirations?)\b/.test(q))return {topic:'unknown',title:'Future plans',text:'I haven’t listed specific future goals in my profile. I enjoy learning technology, mentoring and building practical solutions, but I won’t invent a five-year plan.',details:'',links:[source.overview,source.experience]}
  if(/\b(?:preferred technology|favou?rite technolog(?:y|ies|ical)|favou?rite programming language|prefer(?:red)? (?:tool|cloud|technology))\b/.test(q))return {topic:'unknown',title:'Technology preference',text:'I work across infrastructure, cloud, DevOps and AIOps, but I haven’t listed one preferred technology or favourite programming language.',details:'',links:[source.skills]}
  if (isDirectMovieCreditQuestion(q)) return {topic:'interests',title:'',text:'Movie details are not listed in this portfolio.',details:'',links:[]}
  if (/^(who is|who was|who are|what is the capital of|which is the president of)\b/.test(q) && !/\b(abhinay|rasamsetti|you|your|he|his|atlas|agenthiveq|modelfluxq|irun|blueverse|portfolio)\b/.test(q)) return fallback
  if (/\b(how to|how do i|how can i)\b/.test(q) && /\b(install|delete|remove|configure|upgrade|reset|deploy|execute|run command)\b/.test(q) && !/\b(atlas|portfolio|abhinay|rasamsetti)\b/.test(q)) return fallback
  if (/^(hi|hello|hey|namaste|good (morning|afternoon|evening))[!?.\s]*$/.test(q)) {
    return {topic: 'intro', title: 'Hey! Nice to meet you.', text: 'I’m Abhinay’s digital portfolio guide, speaking in his approved voice. Ask me about my work, Atlas, skills or interests.', details: '', links: [source.projects, source.experience]}
  }
  if (/^\s*(thanks|thank you|great|cool)[!?.\s]*$/.test(q)) {
    return {topic: 'thanks', title: 'You’re welcome.', text: 'Feel free to ask another question about this portfolio.', details: '', links: []}
  }
  if (/^(more|tell me more|more details|go on|details|elaborate|can you elaborate|what else|and more)[!?.\s]*$/.test(q) && T[lastTopic]) {
    return {topic: lastTopic, title: T[lastTopic].title, text: T[lastTopic].details || T[lastTopic].text, details: '', links: T[lastTopic].links}
  }
  if (/\bmanual(?: engineering)? effort\b|\beffort reduction\b/.test(q) && !/\b(?:agent[ -]?hiveq|model[ -]?fluxq|diagrammint)\b/.test(q)) return {topic:'impact',...T.impact}
  const hive=/\bagent[ -]?hiveq\b/.test(q),flux=/\bmodel[ -]?fluxq\b/.test(q)
  if(hive&&flux)return {topic:'projects',...T.projects,text:'AgentHiveQ is my local-first governed workflow and skills studio; ModelFluxQ is my local-first model policy, quota and evaluation control plane. Both public demos simulate their workflows. Live cross-platform execution and external provider dispatch are not claimed.',details:'',links:[...T.agenthiveq.links,...T.modelfluxq.links]}
  if(hive||flux)return {topic:hive?'agenthiveq':'modelfluxq',...T[hive?'agenthiveq':'modelfluxq']}
  if(ARCHITECTURE_PRODUCT_PATTERN.test(q) || (lastTopic==='archforge' && /^(how|what|which|can|does|tell|and|is|why)\b/.test(q))) {
    if(/\batlas\b/.test(q) && /\b(compare|vs|versus|difference|different|separate)\b/.test(q))return {topic:'archforge',...T.archforge,text:'Atlas is my local Kubernetes operations and AIOps lab; '+ARCHITECTURE_PRODUCT_NAME+' is my independent architecture design and motion editor. One demonstrates operational investigation, the other designs and communicates systems.'}
    return {topic:'archforge',...T.archforge}
  }
  const contextualAtlas = lastTopic.startsWith('atlas') && /^(how|what|which|can|does|tell|and|is|why)\b/.test(q)
  const atlasMention = /\b(atlas|enterprise devops platform|local lab|personal project|independent project)\b/.test(q)
  const cookingQuestion=/\b(?:cook(?:ing|s|ed)?|food preparation)\b/.test(q)&&(/\b(?:he|his|him|abhinay|rasamsetti|you|your)\b/.test(q)||/\bcooking (?:interests?|hobb(?:y|ies)|passion)\b/.test(q))
  if(cookingQuestion && !/\b(?:recipe|how do i|how can i|teach me|show me how|step by step)\b/.test(q))return {topic:'interests',...T.interests,text:'Yeah, I love cooking and trying food from different cultures. I haven’t listed any signature dishes, skill level, formal culinary training or professional cooking experience.',details:''}
  if(/\b(?:movies?|films?)\b/.test(q)&&/\b(?:favou?rites?|likes?|enjoys?|watch(?:es|ing)?)\b/.test(q))return {topic:'interests',...T.interests,text:'I enjoy anime and other creative interests, but I haven’t listed any favourite films or movie titles.',details:''}
  const actingQuery=/\b(actor|acting|performer|know how to act|how to act|(?:can|does|did|could) (?:he|abhinay|you) act|act(?:ed|s)? in|films?|theatre|theater)\b/.test(q)||/^act[?.!\s]*$/.test(q)
  const personalQuery=actingQuery||/\b(?:what does he like|what do you like|what are his likes|what does abhinay like)\b/.test(q)||/\b(hobbies?|interests?|outside work|outside of work|actor|acting|act in|acted in|films?|theatre|theater|sing(?:s|ing)?|music|anime|gaming|games?|game development|book[s]?|reading|mystery|psychology|travel(?:l?ing)?|foodie|food|cuisine[s]?|volunteer(?:s|ing|ed)?|nss|motivat(?:e|es|ion)|free time|spare time|creative side|passions?)\b/.test(q)
  if(actingQuery && !/\b(outside work|hobbies|interests|music|singing|food|cuisines|anime|gaming|travel|books)\b/.test(q)) return {topic:'interests',...T.interests,text:'Yeah, I’m an actor and I enjoy creative activities. My specific acting roles, film/theatre credits and awards are not listed; my training and acting technique are not established here.'}
  const broadInterests=/\b(?:outside work|outside of work|hobbies|interests|what does he like|what do you like|what are his likes|what does abhinay like|free time|spare time)\b/.test(q)
  if(!broadInterests){
    if(/\b(?:volunteer(?:s|ing|ed)?|nss)\b/.test(q)) return {topic:'interests',...T.interests,text:'I volunteered with NSS during college. I’m not currently volunteering with NSS.',details:''}
    if(/\b(?:sing(?:s|ing)?|music)\b/.test(q)&&!/\b(?:piano|guitar|violin|instrument)\b/.test(q)) return {topic:'interests',...T.interests,text:'I enjoy singing and listening to music!',details:''}
    if(/\b(?:books?|reading|psychology|mystery)\b/.test(q)) return {topic:'interests',...T.interests,text:'I enjoy reading psychology and mystery books. I haven’t listed specific book titles or favourites.',details:''}
    if(/\b(?:foodie|food|cuisine[s]?|dish(?:es)?|restaurants?)\b/.test(q)) return {topic:'interests',...T.interests,text:'I love cooking, food and exploring cuisines from different cultures. I haven’t listed favourite dishes, restaurants or dietary preferences.',details:''}
    if(/\bmotivat(?:e|es|ion)\b/.test(q)) return {topic:'interests',...T.interests,text:'I enjoy learning technology, mentoring and sharing knowledge. I haven’t stated specific personal motivations, so I won’t make them up.',details:''}
  }
  if(personalQuery && !/\b(?:tool|technology|technical|cloud|devops|automation|aiops|career|professional|project|architecture|servicenow)\s+(?:skills|interests?|experience)\b/.test(q)) return {topic:'interests',...T.interests}
  if(/\b(networking series|100.day|technical posts|knowledge sharing)\b/.test(q))return {topic:'knowledge',...T.knowledge}
  const technology = findTechnologies(q)
  const contextualTech=getTechnology(lastTopic)
  if(contextualTech && (/^(more|tell me more|more details|go on|details|elaborate|can you elaborate|what else|and more)[!?.\s]*$/.test(q) || (!technology.length && /^(?:how does (?:it|that) work|what does (?:it|that) do|explain (?:it|that)|how is it used|why (?:is|use) (?:it|that)|what about (?:it|that))[!?.\s]*$/.test(q)))) return technologyResponse(contextualTech,q)
  const certQuery=/\b(certificat\w*|credential\w*|certified|gcp ace|associate cloud engineer)\b/.test(q)
  const explicitProject=/\b(atlas|enterprise devops platform|irun|i run|blueverse)\b/.test(q)
  const generalList=/\b(?:what|list|summarize|describe)\b.*\b(?:skills|toolkit|technology stack|technologies|all tools)\b/.test(q) && technology.length>2
  const architectQuery=/\b(architectur(?:e|es|al)|system design|solution design|technical design|diagram\w*|hld|lld|visio|draw\.io|lucidchart|design reviews?|review boards?)\b/.test(q)
  if(certQuery && technology.length) {
    const names=technology.map(t=>t.title).join(', ')
    if(technology.some(t=>t.id==='tech_gcp')||/itops|claude|generative ai|cybersecurity/.test(q)) return {topic:'certifications',...T.certifications}
    return {topic:'certifications',...T.certifications,text:'I haven’t listed a verified certification in '+names+'. '+T.certifications.text}
  }
  if(!explicitProject && !generalList && technology.length && !(architectQuery && !/\b(how|what is|work|use|skill|know)\b/.test(q))) {
    const answers=technology.slice(0,3).map(t=>technologyResponse(t,q,t.id==='tech_servicenow'?'service':t.id))
    if(answers.length===1)return answers[0]
    return {topic:answers[0].topic,title:answers.map(a=>a.title).join(' / '),text:answers.map(a=>a.text).join('\n\n'),details:'Each technology is distinguished by its documented evidence and limits.',links:[...new Map(answers.flatMap(a=>a.links).map(l=>[l.href,l])).values()]}
  }
  if(!technology.length&&!explicitProject&&!architectQuery&&/\b(?:experience (?:with|in|using)|worked (?:with|on|in)|know(?:s|ledge of)?|familiar with|proficient (?:in|with)|expert in)\b.+/.test(q)&&!/\b(education|career|role|company|portfolio|work history|years|infrastructure|cloud|devops|aiops|servicenow|automation|engineering|platform|skills?)\b/.test(q)) return fallback
  let key
  if ((atlasMention || (contextualAtlas && !explicitProject && !technology.length)) && /\b(correlation|correlat\w*|signals?|alert grouping|incident|recover\w*|runbook|remediat\w*|verify|verification|workflow|scenarios?)\b/.test(q)) key = 'atlasCorrelation'
  else if ((atlasMention || (contextualAtlas && !explicitProject && !technology.length)) && /\b(secur\w*|postgres(?:ql)?|sqlite|data migration|storage|database|rbac|tls|auth\w*|passkeys?|audit|permission\w*)\b/.test(q)) key = 'atlasSecurity'
  else if ((atlasMention || (contextualAtlas && !explicitProject && !technology.length && !architectQuery)) && /\b(ollama|qwen|models?|llm|assist|assistant|local ai|genai|agents?|orchestrat\w*|skill contracts?|gateway|mcp)\b/.test(q)) key = 'atlasAI'
  else if (atlasMention && /\b(projects?|irun|blueverse|company|enterprise experience|personal|independent)\b/.test(q) && /\b(vs|versus|difference|compare|other|which|separate)\b/.test(q)) key = 'projects'
  else if (atlasMention) key = 'atlas'
  else if (/\b(irun|i run)\b/.test(q) && /\bblueverse\b/.test(q)) key = 'projects'
  else if (/\b(irun|i run)\b/.test(q)) key = 'irun'
  else if (/\bblueverse\b/.test(q)) key = 'blueverse'
  else if (/\b(education\w*|college|university|stud\w*|degree|b\s?\.?sc\.?|mca|graduate|school|manipal|kakinada|nannaya|qualification)\b/.test(q)) key = 'education'
  else if (/\b(certificat\w*|credential\w*|certified|gcp ace|associate cloud engineer)\b/.test(q)) key = 'certifications'
  else if (/\b(award\w*|recognition|accomplishment\w*|appreciation\w*|spotlight)\b/.test(q)) key = 'awards'
  else if (/\b(contact|reach|email|e-mail|phone|linkedin|github|resume|cv|hire|recruiter|connect|interview)\b/.test(q) && !/\b(projects?|skills?|technology|technologies)\b/.test(q)) key = 'contact'
  else if (/\b(servicenow|service now|itsm|itom|mid server|flow designer|service catalog|acl|oauth)\b/.test(q)) key = 'service'
  else if (/\b(impact|metrics|metric|numbers|sla|outcomes?|achievement\w*|manual effort|efficien\w*|950|900|30%|99\.9%)\b/.test(q)) key = 'impact'
  else if (/\b(knowledge sharing|knowledge hub|engineering journal|networking series|blog|articles?|tutorials?|100.day|technical posts|videos?)\b/.test(q)) key = 'knowledge'
  else if (/\b(projects?|portfolio project|case stud\w*|products?|personal work|side project)\b/.test(q)) key = 'projects'
  else if (/\b(architectur(?:e|es|al)|system design|solution design|technical design|diagram\w*|hld|lld|visio|draw\.io|lucidchart|design reviews?|review boards?)\b/.test(q)) key = 'architecture'
  else if (/\b(aiops|agentic|multi.agent|orchestrat\w*|opensearch|rag|cmdb|anomaly|incident intelligence|knowledge fabric|knowledge graph)\b/.test(q)) key = 'aiops'
  else if (/\b(cloud|devops|kubernetes|docker|helm|azure|aws|gcp|terraform|ansible|cicd|ci\/cd|powershell|python|bash|selenium)\b/.test(q)) key = 'cloud'
  else if (/\b(infrastructure|nutanix|windows|linux|openstack|servers?|patch\w*|backup|networking|active directory|monitoring|zabbix|manageengine|qualys|bigfix)\b/.test(q)) key = 'infrastructure'
  else if (/\b(skills?|toolkit|tools?|technolog\w*|expertise|stack|competenc\w*|programming|technical|database\w*|postgres(?:ql)?|mysql|api|mcp)\b/.test(q)) key = 'skills'
  else if (/\b(experience|years?|career|role\w*|company|work history|employment|job|ltimindtree|employer|responsibilit\w*|timeline|previous|current)\b/.test(q)) key = 'experience'
  else if (/\b(abhinay|rasamsetti|your background|his background|introduce yourself|introduce him|about you|about him|portfolio overview|career summary|professional profile)\b/.test(q) || /^(who are you|who is he|what do you do|what does he do|tell me about yourself|tell me about him)[!?.\s]*$/.test(q)) key = 'intro'
  else return fallback
  if (key === 'architecture') {
    if (/\b(hld|lld|visio|draw\.io|lucidchart)\b/.test(q)) {
      return {topic:key,...T[key],text:'I haven’t explicitly verified that particular diagramming tool or formal document type. '+T[key].text}
    }
    if (/^(can|does|did|is|has)\b/.test(q)) return {topic:key,...T[key],text:'Yes. '+T[key].text}
  }
  return {topic: key, ...T[key]}
}

// Handle explicit two-topic requests without inventing a composite answer. A
// shared phrase (e.g. "cloud and DevOps skills") remains a single topic.
export function answerPortfolio(raw, lastTopic = '') {
  const q = String(raw || '').trim()
  const first = routeSingle(q, lastTopic)
  const parts = q.split(/\s+(?:and|as well as|plus)\s+|[;]+/i).map(s => s.trim()).filter(Boolean)
  if (parts.length === 2 && first.topic !== 'unknown' && first.topic !== 'projects' && !UNSUPPORTED.test(q)) {
    const responses = parts.map(p => routeSingle(p, lastTopic))
    const [a, b] = responses
    if (a.topic !== b.topic && !['unknown','thanks'].includes(a.topic) && !['unknown','thanks'].includes(b.topic)
        && a.topic !== 'intro'
        && (b.topic !== 'skills' || a.topic !== 'cloud')
        && !(a.topic === 'atlas' && b.topic.startsWith('atlas'))) {
      const links = Array.from(new Map([...a.links,...b.links].map(x => [x.href,x])).values())
      return {topic:a.topic, title:a.title+' · '+b.title, text:a.text+'\n\n'+b.text, details:'', links}
    }
  }
  return first
}
