import { useEffect, useRef, useState } from 'react'
import './atlas-lab.css'

const NODES=[
  {id:'cluster',icon:'K8',title:'Kubernetes',kind:'Runtime',status:'Local validation',description:'Docker Desktop Kubernetes provides the local runtime. Kubernetes API state and workload/replica observations power operational visibility.',inputs:'Deployments, pods, events and readiness',outputs:'Resource inventory and incident evidence',boundary:'Local single-node lab; Azure and AWS deployments are not claimed.'},
  {id:'helm',icon:'HL',title:'Helm',kind:'Delivery',status:'Local validation',description:'Helm packages and deploys Atlas components repeatably. Infrastructure changes follow explicit, bounded release workflows.',inputs:'Chart values and deployment manifests',outputs:'Versioned Kubernetes releases and service endpoints',boundary:'Charts tested locally; cloud infrastructure deployment remains outside showcased proof.'},
  {id:'metrics',icon:'PM',title:'Metrics API + Prometheus',kind:'Observability',status:'Local validation',description:'Kubernetes Metrics API supplies CPU and memory observations. Prometheus scrapes telemetry from the local demonstration service, with Grafana showing operational trends.',inputs:'Fresh workload resource and application telemetry',outputs:'Metrics, SLI evidence and diagnostic context',boundary:'Local samples are real; portfolio numbers and sandbox signals are illustrative.'},
  {id:'correlation',icon:'CI',title:'Canonical evidence & correlation',kind:'Incident intelligence',status:'Illustrated candidate flow',description:'Core Orchestrator directs evidence to correlation and triage skills; Atlas groups manual signals by exact configuration item (CI), compatible KPI family and a bounded occurrence window. Automatic evidence is handled separately and linked only when it matches. The newer public candidate illustrates source-bound normalization through canonical data, provenance, typed CI relationships and related ticket context.',inputs:'CI identity, KPI family, time, fresh incident evidence',outputs:'Canonical event → parent issue → dependent evidence → ticket context',boundary:'Manual reports do not establish live failure or verified recovery on their own.'},
  {id:'ai',icon:'AI',title:'Ollama · Qwen2.5',kind:'Local AI',status:'Optional local model',description:'The optional CPU-friendly Qwen2.5 1.5B through Ollama helps explain context and advise. Deterministic rules supply measured facts; AI must not invent pod counts or run unrestricted commands.',inputs:'Scoped operational evidence and user questions',outputs:'Advisory natural-language guidance',boundary:'No paid API, no live web truth guarantee, no AI-controlled execution.'},
  {id:'policy',icon:'PK',title:'Passkeys + RBAC',kind:'Governance',status:'Local validation',description:'WebAuthn passkeys and differentiated Viewer/Admin/Super Admin/integration roles guard access. Supported changes require an authorized role, fresh approval and an audit trail.',inputs:'WebAuthn authentication, scoped action requests',outputs:'Approved or denied operations and audit records',boundary:'No unrestricted shell, secret retrieval or arbitrary kubectl commands through Atlas.'},
  {id:'database',icon:'PG',title:'PostgreSQL + TLS',kind:'Persistence',status:'Verified cutover',description:'PostgreSQL stores identity and analytics state after a verified SQLite migration. Application and read-only database roles are separated; verified TLS protects app database connections.',inputs:'Authorized records, analytics samples and audit entries',outputs:'Durable state, retained history, scoped reporting',boundary:'Local single-node database, not a production HA deployment.'},
  {id:'integrations',icon:'AP',title:'MCP & source adapters',kind:'Connector layer',status:'Illustrative source boundary',description:'The connector catalog includes scoped monitoring, ticketing, CI/CD and cloud API concepts. In the candidate walkthrough, the MCP read boundary is distinct from ingestion and canonical normalization; real vendor write-back remains unverified.',inputs:'Provider endpoints and separately scoped credentials',outputs:'Source identity, capability checks, canonical mapping',boundary:'Catalog/probes do not prove continuous ingestion, ServiceNow ticket sync or paid cloud access.'},
  {id:'verify',icon:'OK',title:'Health verification',kind:'Recovery',status:'Local validation',description:'Fresh independent health evidence determines whether a supported incident can resolve. Parent recovery does not establish a healthy child or close a ticket. Review, approve, act and verify are intentionally distinct stages.',inputs:'Change outcome and post-change runtime telemetry',outputs:'Verified recovery or an open incident, plus audit evidence',boundary:'No auto-close purely because a recommendation was approved.'}
]
const FLOW=[
  ['Sources',['cluster','helm','metrics','integrations']],
  ['Understand',['correlation','ai']],
  ['Control',['policy','verify']],
  ['Persist',['database']]
]
function useVisibleMotion(){
  const ref=useRef(null)
  const [visible,setVisible]=useState(false)
  useEffect(()=>{
    if(typeof IntersectionObserver==='undefined'){setVisible(true);return}
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.12})
    if(ref.current)observer.observe(ref.current)
    return ()=>observer.disconnect()
  },[])
  return [ref,visible]
}

function TraceWire({delay=0}){
  return <span className="archx-trace-wire" style={{'--trace-delay':delay+'ms'}} aria-hidden="true">
    <svg viewBox="0 0 48 20" preserveAspectRatio="none"><path d="M1 10H45" className="archx-trace-base" fill="none"/><path d="M1 10H45" pathLength="1" className="archx-trace-draw" fill="none"/><path d="m39 5 6 5-6 5" fill="none" className="archx-trace-tip"/></svg><i/>
  </span>
}

function SelectedTrace({node}){
  const [ref,visible]=useVisibleMotion()
  return <div className="archx-selected-trace" ref={ref} data-visible={visible?'true':'false'} aria-label={'Logical data flow for '+node.title}>
    <span className="archx-trace-end"><b>Inputs</b><small>Request / evidence</small></span>
    <TraceWire/>
    <span className="archx-trace-center"><b>{node.title}</b><small>{node.kind}</small></span>
    <TraceWire delay={320}/>
    <span className="archx-trace-end"><b>Outputs</b><small>Scoped result</small></span>
  </div>
}

const BASELINE=Object.freeze({telemetry:true,database:true,ai:true,operator:true})
const TOGGLES=[
  {id:'telemetry',code:'TM',label:'Telemetry',desc:'Fresh runtime observations'},
  {id:'database',code:'PG',label:'Database',desc:'Durable evidence and audit'},
  {id:'ai',code:'AI',label:'Local AI',desc:'Optional advisory model'},
  {id:'operator',code:'OP',label:'Operator',desc:'Authorized human approval'},
]
function explain(ok,yes,no){return ok?yes:no}
function DependencyPlayground(){
  const [state,setState]=useState(BASELINE)
  const [ref,visible]=useVisibleMotion()
  const canObserve=state.telemetry
  const canInvestigate=state.telemetry&&state.database
  const canAdvise=canInvestigate&&state.ai
  const canApprove=canInvestigate&&state.operator
  const canVerify=canInvestigate
  const canClose=canApprove&&canVerify
  const outcomes=[
    {title:'Observe health',ready:canObserve,why:explain(canObserve,'Fresh sample observations available.','Telemetry disabled; health is unknown.')},
    {title:'Investigate evidence',ready:canInvestigate,why:explain(canInvestigate,'Sample observations and durable evidence available.',!state.telemetry?'No fresh evidence; investigation is blocked.':'Database disabled; durable group/evidence unavailable.')},
    {title:'AI guidance',ready:canAdvise,optional:true,why:explain(canAdvise,'Optional model can explain evidence.',!state.ai?'Local AI disabled; rule-based investigation may still work.':'Grounded model guidance requires evidence.')},
    {title:'Approve change',ready:canApprove,why:explain(canApprove,'Evidence, audit and human gate available.',!state.operator?'No authorized operator; the action remains gated.':'Human approval alone cannot replace evidence and audit.')},
    {title:'Verify recovery',ready:canVerify,why:explain(canVerify,'Fresh observations can be compared and recorded.','Fresh telemetry and durable evidence are required.')},
  ]
  return <div id="playground" className="archx-playground">
    <div className="archx-play-heading">
      <div><span className="eyebrow">ARCHITECTURE PLAYGROUND</span><h3>What if a dependency fails?</h3><p>Toggle a dependency to see how the illustrative operational flow responds.</p></div>
      <button type="button" className="archx-reset" onClick={()=>setState(BASELINE)}>Reset baseline</button>
    </div>
    <div className="archx-play-console" ref={ref} data-visible={visible?'true':'false'}>
      <div className="archx-play-notice"><span className="atlaslab-badge">BROWSER SIMULATION</span><p>Hypothetical dependency model only. No requests reach Kubernetes, databases, AI or authorization systems. States are calculated from the switches, not metrics.</p></div>
      <div className="archx-play-grid">
        <div className="archx-play-controls">
          <h4>Dependency inputs</h4>
          <div className="archx-toggle-grid">
            {TOGGLES.map(t=><button type="button" role="switch" key={t.id} aria-label={t.label} aria-checked={state[t.id]} className="archx-toggle" onClick={()=>setState(old=>({...old,[t.id]:!old[t.id]}))}>
              <span className="archx-icon" aria-hidden="true">{t.code}</span><span><strong>{t.label}</strong><small>{t.desc}</small></span><span className="archx-switch" aria-hidden="true"><i/></span><span className="archx-toggle-status">{state[t.id]?'On':'Off'}</span>
            </button>)}
          </div>
        </div>
        <span className="archx-play-bridge" data-ready={canInvestigate?'true':'false'} aria-hidden="true"><TraceWire/></span>
        <div className="archx-play-outcomes" aria-live="polite">
          <h4>Dependent capabilities</h4>
          {outcomes.map(o=><div key={o.title} className="archx-play-outcome" data-ready={o.ready?'true':'false'}><span className="archx-outcome-mark" aria-hidden="true">{o.ready?'✓':o.optional?'–':'!'}</span><div><strong>{o.title}</strong><p>{o.why}</p></div><span className="archx-outcome-label">{o.ready?'Available':o.optional?'Unavailable':'Blocked'}</span></div>)}
        </div>
      </div>
      <div className="archx-play-summary" data-ready={canClose?'true':'false'} role="status"><strong>{canClose?'End-to-end path available':'End-to-end path blocked'}</strong><p>{canClose?(state.ai?'Required simulated dependencies are available. Every affected component still needs a successful independent fresh observation.':'AI is optional; the reviewed, rule-based recovery path remains possible.'):'A safely reviewed and verified operational change requires fresh telemetry, durable evidence and an authorized human operator. Approval and verification remain separate; parent recovery never closes an unverified child.'}</p></div>
    </div>
  </div>
}

export default function ArchitectureExplorer(){
  const [active,setActive]=useState('correlation')
  const [tab,setTab]=useState('overview')
  const node=NODES.find(n=>n.id===active)
  return <section id="architecture" className="archx-section"><div className="wrap">
    <div className="eyebrow">SYSTEMS ARCHITECTURE</div>
    <div className="section-heading"><h2 className="section-title">Trace the data flow.</h2><p>Follow the illustrated Atlas candidate from source adapters and canonical evidence to correlation, scoped decisions, independent verification and retained audit. Historical local evidence is separate.</p></div>
    <div className="archx-panel">
      <div className="archx-top"><span>ATLAS / LOGICAL ARCHITECTURE</span><span>Select a component to trace illustrative flow</span></div>
      <div className="archx-flow" aria-label="Architecture components">
        {FLOW.map(([label,ids],i)=><div className="archx-layer" key={label}>
          <span className="archx-layer-title">{label}</span>
          <div className="archx-layer-nodes">{ids.map(id=>{
            const n=NODES.find(n=>n.id===id)
            return <button key={id} aria-pressed={active===id} className="archx-node" onClick={()=>{setActive(id);setTab('overview')}}><span className="archx-icon">{n.icon}</span><span><strong>{n.title}</strong><small>{n.kind}</small></span></button>
          })}</div>
          {i<FLOW.length-1&&<span className="archx-arrow" aria-hidden="true">→</span>}
        </div>)}
      </div>
      <div className="archx-inspector" aria-live="polite">
        <div className="archx-inspector-head"><span className="archx-icon">{node.icon}</span><div><span className="atlaslab-kicker">{node.kind.toUpperCase()}</span><h3>{node.title}</h3></div><span className="archx-status">{node.status}</span></div>
        <SelectedTrace key={active} node={node}/>
        <div className="archx-tabs" aria-label="Component detail"><button onClick={()=>setTab('overview')} aria-pressed={tab==='overview'}>Overview</button><button onClick={()=>setTab('flow')} aria-pressed={tab==='flow'}>Data flow</button><button onClick={()=>setTab('boundary')} aria-pressed={tab==='boundary'}>Scope &amp; limits</button></div>
        {tab==='overview'&&<p>{node.description}</p>}
        {tab==='flow'&&<div className="archx-io"><div><b>INPUT</b><span>{node.inputs}</span></div><span aria-hidden="true">→</span><div><b>OUTPUT</b><span>{node.outputs}</span></div></div>}
        {tab==='boundary'&&<p><strong>Engineering boundary:</strong> {node.boundary}</p>}
      </div>
    </div>
    <div className="archx-reality"><div><strong>Demonstrated locally</strong><p>Real local telemetry, incident workflow and recovery, passkey sign-in, constrained operations, PostgreSQL migration and scoped connector probes.</p></div><div><strong>Future production path</strong><p>The 6.3 public candidate is illustrative and 6.4 runtime is security-held. Cloud tenancy, HA, continuous external ingestion and ITSM write-back still require independent validation.</p></div></div>
    <DependencyPlayground/>
  </div></section>
}
