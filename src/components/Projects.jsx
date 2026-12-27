import { useEffect, useRef, useState } from 'react'
import './projects-case.css'
import './archforge-promo.css'
import {standalonePreview,publicAsset} from './publicAsset.js'
import GuidedProductDemo from './GuidedProductDemo.jsx'
import {ARCHITECTURE_PRODUCT_NAME} from '../../gemini-proxy/architecture-project.mjs'

const CASES = [
  {
    id: 'atlas',
    short: 'Atlas',
    label: 'INDEPENDENT',
    subtitle: 'Kubernetes · AIOps',
    title: 'Enterprise DevOps Platform / Atlas',
    type: 'Independent portfolio project',
    problem: 'Bring infrastructure state, incident evidence and safe recovery into one workspace, without requiring a paid cloud or AI service.',
    architecture: 'Kubernetes + Helm, Python, PostgreSQL, Prometheus, WebAuthn and optional local Qwen through Ollama. The dashboard reads operational signals, groups related events and provides an approval-gated recovery workflow.',
    contribution: 'Built and iterated the platform, including signal correlation, local monitoring, controlled remediation, role-based access, persistent state migration and a grounded operations assistant.',
    result: 'Demonstrated incident detection, reviewed remediation and verified closure locally. The database cutover preserved 2 users, 2 passkey credentials, 581 retained metric samples, 27 chat turns and 56 audit entries.',
    scope: 'Full application verified in a local lab. The public standalone demo uses synthetic data and cannot access infrastructure. External connector probes are read-only; production cloud deployment and continuous external ingestion were not validated.',
    repo: 'https://abhinayrasamsetti.github.io/Atlas-demo/',
    technologies: ['Kubernetes','Helm','Python','PostgreSQL','Prometheus','WebAuthn','Ollama'],
  },
  {
    id: 'architecture-builder',
    short: ARCHITECTURE_PRODUCT_NAME,
    label: 'INDEPENDENT',
    subtitle: 'Design · Motion · AI',
    title: ARCHITECTURE_PRODUCT_NAME+' · Architecture Builder',
    type: 'Independent architecture design workspace',
    problem: 'Static diagrams often show where components sit but not how requests and events travel. Architects need an editable design, reusable controls, dependency context and an effective presentation of the system.',
    architecture: 'A local-first JavaScript/SVG design canvas with precision editing, cloud templates, animated flows and an optional Gemini assistant backed by a separate protected Cloudflare Worker.',
    contribution: 'Defined the product concept, directed iterative design and AI-assisted implementation, compared diagramming workflows, prioritized precision editing and usability, and requested end-to-end regression validation.',
    result: 'Public v4.5.4 deployment verified. The latest release passed 68 targeted browser regression check rows, including connector reconnection, object locks, diagram layout, animation, template and official icon import workflows. Live Gemini draft generation was confirmed by the owner; microphone input was simulated in tests.',
    scope: 'Independent publicly hosted project. Motion illustrates designed flows, not live network traffic. Browser recovery is local; no cross-device sync, continuous infrastructure connectivity, or multi-user collaboration is claimed. Native file permissions and voice support depend on the browser.',
    repo: null,
    href: 'https://diagrammint.pages.dev/',
    technologies: ['JavaScript','SVG','Local-first storage','.arch','Gemini (optional)','Cloudflare Worker'],
  },
  {
    id: 'irun',
    short: 'IRUN',
    label: 'PROFESSIONAL',
    subtitle: 'Agentic AIOps',
    title: 'IRUN · Modular Agentic AIOps Platform',
    type: 'Professional architecture contribution',
    desc: 'A modular, microservices-based Agentic AIOps platform that provides a unified operational view and allows compatible components to be configured or replaced for each customer environment.',
    problem: 'Enterprise monitoring, ITSM, knowledge and automation tools operate in different ecosystems. Each customer needs a configurable solution that connects these systems while retaining its existing operational controls.',
    architecture: 'Modular microservices, REST and MCP connectivity, core agent orchestration, OpenSearch-backed RAG, CMDB correlation and approval-gated Ansible AWX automation.',
    contribution: 'Designed customer-specific integration and orchestration patterns, mapped requirements to configurable components, defined workflows, supported deployment and validation, and led customer enablement and handover.',
    result: 'Delivery scope spans discovery, solution architecture, integration, functional validation, customer training and support handover. Customer-specific production metrics are not presented here.',
    scope: 'Professional work on an existing enterprise platform, not an independent product. Public product context is linked; private customer architecture and evidence are excluded.',
    technologies: ['REST / MCP', 'OpenSearch RAG', 'Multi-agent workflows', 'CMDB', 'Ansible AWX'],
    highlights: [
      'Architect customer-specific patterns that combine monitoring, ITSM/ticketing, enterprise knowledge, and automation through the platform integration layer.',
      'Design REST API and MCP Server patterns for exchanging operational data and enabling supported update flows across connected systems.',
      'Define multi-agent workflows across a core orchestrator and specialized agents, including workflow sequence, context exchange, and operational-task interactions.',
      'Design OpenSearch-backed RAG retrieval from ServiceNow Knowledge, Confluence, and SharePoint to enrich diagnosis and resolution guidance.',
      'Use CMDB relationships and data topology in alert-correlation design to connect related alerts into meaningful service context.',
      'Shape incident summarization, assignment recommendation, knowledge-assisted diagnosis, and guided-resolution use cases with production-automation approval controls.',
      'Connect automation platforms such as Ansible AWX while ensuring human approval gates are respected before production actions.',
      'Lead discovery, solution architecture, configuration, integration, functional validation, stakeholder reviews, customer training, and handover.',
    ],
    href: 'https://www.ltm.com/services/iRun',
  },
  {
    id: 'blueverse',
    short: 'BlueVerse Tech',
    label: 'PROFESSIONAL',
    subtitle: 'Knowledge + agents',
    title: 'BlueVerse Tech · Enterprise Agentic AIOps Platform',
    type: 'Professional platform contribution',
    desc: 'Enterprise Agentic AI-based AIOps work that turns infrastructure and IT-operations requirements into intelligent workflows for incident management, alert analysis, operational automation, and service improvement.',
    problem: 'Engineers need incident guidance that incorporates related infrastructure signals, historical incidents and enterprise knowledge instead of treating each alert as an isolated event.',
    architecture: 'Agent-assisted workflows connect monitoring and ITSM information with vector-store RAG, Knowledge Fabric, knowledge graphs, CMDB topology and alert correlation.',
    contribution: 'Contributed to solution design and implementation of incident workflow capabilities, knowledge retrieval and relationships, alert correlation, recommendation relevance and connected data sources.',
    result: 'Contributed to capabilities for incident summary and triage, SOP recommendations, guided troubleshooting and unified operational context. Customer-specific outcome metrics are not disclosed.',
    scope: 'Professional contribution to an existing enterprise platform. Public product information is linked, while private system diagrams and customer data are excluded.',
    technologies: ['Agentic AI','Vector-store RAG','Knowledge Fabric','Knowledge graph','CMDB topology'],
    highlights: [
      'Designed AI-assisted incident-management workflows for resolution, triage, ticket and alert summarization, SOP recommendations, and guided troubleshooting.',
      'Worked on agent-driven operational workflows that use infrastructure, historical incidents, and enterprise knowledge to support relevant recommendations.',
      'Contributed to RAG capabilities using vector-store retrieval for contextual responses to operational queries and incident-resolution work.',
      'Worked with the Knowledge Fabric layer that consolidates information flowing into and out of connected enterprise systems.',
      'Contributed to knowledge-graph capabilities for representing and exploring relationships between collected data entities.',
      'Used CMDB relationships and infrastructure topology to understand dependencies and provide context for service-impacting events.',
      'Supported alert correlation that associates related alerts, reduces fragmented visibility, and focuses teams on meaningful incidents.',
      'Contributed to adaptive, user-centric capabilities that improve insight, recommendation, and workflow relevance over time.',
      'Collaborated on monitoring, ITSM, and operational-data integrations for a unified view of events, incidents, relationships, and knowledge.',
    ],
    href: 'https://www.ltm.com/services/blueverse/blueverse-tech-operations',
  },
  {
    id: 'servicenow',
    short: 'ServiceNow',
    label: 'PROFESSIONAL',
    subtitle: 'Platform administration',
    title: 'ServiceNow · ITSM and platform engineering',
    type: 'Professional operational responsibility',
    desc: 'Administration and enhancement of an internal ServiceNow instance, combining platform configuration, integration development and operational support.',
    problem: 'A growing internal user base generates recurring service management and platform requirements. Enhancements must balance rapid delivery, access control and dependable integrations.',
    architecture: 'Service Catalog, ITSM and ITOM components, Flow Designer, Business Rules, Client Scripts, ACLs, REST Message integrations, OAuth 2.0-secured custom REST APIs and MID Server connectivity.',
    contribution: 'Independently scoped requirements, implemented configurations and workflows, designed secure API integrations, configured MID Server infrastructure and validated changes with stakeholders.',
    result: 'Reported support scope of 900+ active users and approximately 20–30 requirements delivered per month across platform administration, integration and enhancements.',
    scope: 'Career experience metrics are self-reported in the professional resume. No internal instance URL, credentials or customer records are shared.',
    technologies: ['ServiceNow','ITSM','ITOM','Flow Designer','OAuth 2.0','MID Server'],
    highlights: [
      'Configure and maintain rules, scripts, access controls, catalogs and flows.',
      'Design REST integrations and OAuth 2.0-secured custom APIs.',
      'Assess platform impact, validate functional behavior and support ongoing operations.',
    ],
    anchor: '#experience',
  },
  {
    id: 'infra',
    short: 'Infrastructure',
    label: 'PROFESSIONAL',
    subtitle: 'Reliability + automation',
    title: 'Enterprise infrastructure · Reliability & automation',
    type: 'Professional operations and automation',
    desc: 'End-to-end infrastructure operations covering hybrid virtualization, server maintenance, security compliance, monitoring and automation.',
    problem: 'Operating a sizeable hybrid environment requires repeatable maintenance, defensible security controls and reliable service restoration. Manual health checks and account onboarding consume engineering time.',
    architecture: 'Nutanix-hosted Windows and Linux systems, Microsoft SCCM and BigFix maintenance, Qualys remediation and PowerShell, Ansible and Selenium automation.',
    contribution: 'Progressed from L1 operations to L2/L3 responsibilities, supported patching and hardening, built repeatable scripts and runbooks, and automated health checks, bulk AD onboarding and Linux deployment/service restarts.',
    result: 'Reported operations scope included 20 Nutanix hosts, 950+ servers and a 99.9% infrastructure SLA. Daily health-check automation saved about an hour per day; Ansible automation covered 200–300 Linux servers in a single execution.',
    scope: 'Career experience metrics are self-reported in the resume and describe infrastructure operations, not Atlas performance. No internal hostnames, configuration or client data are included.',
    technologies: ['Nutanix','Windows','Linux','SCCM','BigFix','Qualys','PowerShell','Ansible','Selenium'],
    highlights: [
      'Execute patch management, vulnerability remediation and configuration hardening.',
      'Investigate incidents, restore service and coordinate escalation.',
      'Automate repeatable health-check, access and deployment workflows.',
      'Create SOPs and runbooks to improve consistent handovers.',
    ],
    anchor: '#experience',
  },
]

const steps = [
  ['01','Observe','Kubernetes state and HTTP telemetry'],
  ['02','Correlate','Group signals by identity, KPI and time'],
  ['03','Review','Bounded evidence and recommended recovery'],
  ['04','Approve','Role gates, fresh passkey verification'],
  ['05','Verify','Fresh health evidence and audit trail']
]

const caseFields = [
  ['01', 'The challenge', 'problem'],
  ['02', 'Architecture', 'architecture'],
  ['03', 'My contribution', 'contribution'],
  ['04', 'Outcome / evidence', 'result']
]

function CaseDetails({project, dark=false}) {
  return <div className={`case-study-details ${dark?'case-study-details--dark':''}`}>
    {caseFields.map(([n,title,key])=>
      <div className="case-study-block" key={key}>
        <span className="case-study-number">{n}</span>
        <div><h4>{title}</h4><p>{project[key]}</p></div>
      </div>)}
  </div>
}

function AtlasCase({project}) {
  return <article className="atlas-feature">
    <div className="atlas-copy">
      <div className="feature-label"><span className="online-dot"/> INDEPENDENT PROJECT <span className="version portfolio-live-badge">ATLAS 3.0 · <i className="portfolio-live-dot" aria-hidden="true"/>LIVE DEMO</span></div>
      <h3>Enterprise DevOps<br/>Platform <span> / Atlas.</span></h3>
      <p>A local Kubernetes operations platform that brings infrastructure visibility, evidence-led incident investigation, guided recovery and human-controlled change into one secure workspace.</p>
      <div className="feature-stack">{project.technologies.map(t=><span key={t}>{t}</span>)}</div>
      <div className="case-study-actions">
        <a className="btn btn-primary" href={project.repo} target="_blank" rel="noreferrer">Launch Atlas demo</a>
        <a className="case-study-outline" href="#atlas-lab">Try interactive lab</a>
        <a className="case-study-outline" href="#architecture">Explore architecture</a>
      </div>
      <small>Public interactive simulation · Full application source private · Not a production cloud deployment</small>
    </div>
    <GuidedProductDemo variant="atlas" productName="Atlas"/>
    <div className="atlas-workflow">{steps.map(([n,h,d])=><div key={n}><span>{n}</span><strong>{h}</strong><p>{d}</p></div>)}</div>
    <CaseDetails project={project} dark/>
    <div className="case-study-verified">
      <div className="case-study-verified-head"><span className="case-study-overline">LOCAL MIGRATION EVIDENCE</span><span className="case-study-badge">Verified test</span></div>
      <div className="case-study-metrics">{[['2','Users'],['2','Passkeys'],['581','Metric samples'],['27','Chat turns'],['56','Audit entries']].map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
      <p>Preserved records from the verified local SQLite-to-PostgreSQL cutover; not production throughput or performance metrics.</p>
    </div>
    <div className="case-study-scope"><strong>Scope &amp; safeguards</strong><p>{project.scope} Viewer/admin roles, allowlisted operations and passkey step-up constrain recovery actions.</p></div>
  </article>
}

function ArchitectureBuilderCase({project}) {
  const base=import.meta.env.BASE_URL
  const demo=standalonePreview()?(window.__PORTFOLIO_ASSETS__?.['archforge-preview/standalone.html']||project.href):base+'archforge-preview/'
  return <article className="atlas-feature archforge-feature">
    <div className="atlas-copy">
      <div className="feature-label"><span className="online-dot"/> INDEPENDENT PROJECT <span className="version portfolio-live-badge">V4.5.4 · <i className="portfolio-live-dot" aria-hidden="true"/>LIVE</span></div>
      <h3 className="diagrammint-heading"><img className="diagrammint-logo" src={publicAsset("projects/diagrammint-logo.svg")} alt="" aria-hidden="true"/><span className="diagrammint-wordmark">{ARCHITECTURE_PRODUCT_NAME}<br/><span>Architecture in motion.</span></span></h3>
      <p>Design, explain and refine systems with an editable local-first canvas, motion storytelling and an optional AI-assisted drafting workflow.</p>
      <div className="feature-stack">{project.technologies.map(t=><span key={t}>{t}</span>)}</div>
      <div className="case-study-actions">
        <a className="btn btn-primary" href={project.href} target="_blank" rel="noreferrer">Launch DiagramMint ↗</a>
        <a className="case-study-outline" href={demo} target="_blank" rel="noreferrer">Try offline editor v4.5.4 →</a>
      </div>
      <small>Independent personal project · v4.5.4 live on Cloudflare Pages · Source repository private</small>
    </div>
    <GuidedProductDemo variant="architecture" productName={ARCHITECTURE_PRODUCT_NAME}/>
    <div className="af-difference" aria-label="Product features and advantages">
      {[
        ['01 / Design with precision','Layers, frames, swimlanes, draggable arrow endpoints and routes, object locks, alignment and smart labels keep complex diagrams organized.'],
        ['02 / Explain the flow','Twelve detailed architecture studies and four starters with one-click Play Flow, animated icons and editable sequential timelines.'],
        ['03 / Move from intent to canvas','Local explicit-flow assistant, browser voice dictation and optional live Gemini prompt-to-diagram with review-before-apply.'],
        ['04 / Review the architecture','Component inventory, dependencies and review findings support structured discussion before implementation.'],
        ['05 / Keep files under control','Local recovery, .arch import/export and opt-in linked-file autosave where supported, instead of requiring cloud storage.'],
        ['06 / Share the story','Native .arch, JSON, static SVG/PNG, animated SVG and offline HTML playback support design handover and stakeholder presentations.'],
      ].map(([h,d])=><div key={h}><strong>{h}</strong><p>{d}</p></div>)}
    </div>
    <CaseDetails project={project} dark/>
    <div className="case-study-verified"><div className="case-study-verified-head"><span className="case-study-overline">RELEASE QUALIFICATION</span><span className="case-study-badge">Verified public deployment</span></div><div className="case-study-metrics af-qa-metrics"><div><strong>68</strong><span>Latest check rows</span></div><div><strong>16</strong><span>Animated use cases</span></div><div><strong>4.5.4</strong><span>Latest release</span></div></div><p>Regression tests cover real browser workflows and simulated voice/AI integrations; not a claim of zero bugs. Production Gemini generation was confirmed separately. The offline portfolio editor does not use Gemini.</p></div>
    <div className="case-study-scope"><strong>Evidence &amp; boundaries</strong><p>{project.scope}</p></div>
  </article>
}

function ProfessionalCase({project}) {
  return <article className="case-study-professional">
    <div className="case-study-prof-head">
      <div>
        <span className="case-study-overline">EMPLOYER PLATFORM EXPERIENCE</span>
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
      </div>
      <span className="case-study-badge">{project.type}</span>
    </div>
    <div className="case-study-tech">{project.technologies.map(t=><span key={t}>{t}</span>)}</div>
    <CaseDetails project={project}/>
    <details className="case-study-expanded">
      <summary>Explore detailed responsibilities</summary>
      <ul>{project.highlights.map(h=><li key={h}>{h}</li>)}</ul>
    </details>
    <div className="case-study-scope">
      <strong>Evidence boundary</strong>
      <p>{project.scope}</p>
    </div>
    {project.href ? <a className="case-study-source" href={project.href} target="_blank" rel="noreferrer">Public platform overview</a> : <a className="case-study-source" href={project.anchor}>Related professional experience</a>}
  </article>
}

export default function Projects() {
  const [selected,setSelected] = useState(()=>['#archforge','#diagrammint'].includes(window.location.hash)?'architecture-builder':'atlas')
  const tabRefs=useRef([])
  const active=CASES.find(c=>c.id===selected)||CASES[0]
  useEffect(()=>{
    const selectFromPalette=event=>{
      if(CASES.some(c=>c.id===event.detail)) setSelected(event.detail)
    }
    window.addEventListener('portfolio:select-project',selectFromPalette)
    const selectHash=()=>{if(['#archforge','#diagrammint'].includes(window.location.hash)){setSelected('architecture-builder');requestAnimationFrame(()=>document.getElementById('projects')?.scrollIntoView({block:'start'}))}}
    window.addEventListener('hashchange',selectHash);selectHash()
    return()=>{window.removeEventListener('portfolio:select-project',selectFromPalette);window.removeEventListener('hashchange',selectHash)}
  },[])
  function selectOnKey(event,index){
    const last=CASES.length-1
    let next
    if(event.key==='ArrowRight'||event.key==='ArrowDown') next=index===last?0:index+1
    else if(event.key==='ArrowLeft'||event.key==='ArrowUp') next=index===0?last:index-1
    else if(event.key==='Home') next=0
    else if(event.key==='End') next=last
    else return
    event.preventDefault()
    setSelected(CASES[next].id)
    tabRefs.current[next]?.focus()
  }
  return <section id="projects" className="work-section case-studies">
    <div className="wrap">
      <div className="eyebrow"><span className="section-no">01</span> SELECTED WORK</div>
      <div className="section-heading"><h2 className="section-title">Architecture in action.</h2><p>Explore the challenges, decisions and outcomes behind independent and professional engineering work.</p></div>
      <div role="tablist" aria-label="Project case studies" className="case-study-tabs">
        {CASES.map((project,index)=>
          <button type="button" key={project.id} role="tab" id={`case-tab-${project.id}`} aria-selected={selected===project.id} aria-controls={`case-panel-${project.id}`} tabIndex={selected===project.id?0:-1} ref={el=>{tabRefs.current[index]=el}} onClick={()=>setSelected(project.id)} onKeyDown={event=>selectOnKey(event,index)}>
            <span className="case-study-tab-label">{project.label}</span>
            <strong>{project.short}</strong>
            <span className="case-study-tab-subtitle">{project.subtitle}</span>
          </button>)}
      </div>
      {CASES.map(project=><div key={project.id} id={`case-panel-${project.id}`} role="tabpanel" aria-labelledby={`case-tab-${project.id}`} hidden={project.id!==active.id} tabIndex={project.id===active.id?0:-1} className="case-study-panel">
        {project.id===active.id&&(project.id==='atlas'?<AtlasCase project={project}/>:project.id==='architecture-builder'?<ArchitectureBuilderCase project={project}/>:<ProfessionalCase project={project}/>)}
      </div>)}
    </div>
  </section>
}
