import { useEffect, useRef, useState } from 'react'
import './atlas-lab.css'

const SCENARIOS = [
  {
    id:'deployment', title:'Failed deployment', severity:'Critical', ci:'order-service', kpi:'availability', 
    summary:'A rollout is failing and healthy replicas are falling below the desired count.',
    signals:[
      {time:'10:00', ci:'order-service', kpi:'availability', source:'Kubernetes', detail:'Deployment reports 1/3 ready replicas.'},
      {time:'10:02', ci:'order-service', kpi:'availability', source:'Prometheus', detail:'HTTP 5xx sample rate reaches 24%.'},
      {time:'10:05', ci:'order-service', kpi:'availability', source:'Kubernetes', detail:'Readiness probe failed on the new revision.'},
      {time:'10:04', ci:'catalog-service', kpi:'latency', source:'Prometheus', detail:'Separate catalog latency warning.'},
      {time:'10:18', ci:'order-service', kpi:'availability', source:'Kubernetes', detail:'New signal outside the original window.'},
    ],
    evidence:[['Readiness · primary evidence','Ready replicas: 1 of 3; the deployment is not meeting availability.'],['Error rate · corroborating','5xx sample rate spikes alongside replica degradation.'],['Rollout event · supporting','A new revision failed readiness checks.']],
    recovery:'Review deployment and restore the last healthy revision', explanation:'Illustrative runbook: confirm the previous stable image and scope the rollback to the affected deployment. This demo never changes Kubernetes.',
    recovered:'3/3 replicas ready · HTTP 5xx within baseline · fresh observation',
    unhealthy:'1/3 replicas ready · HTTP 5xx remains elevated',
  },
  {
    id:'latency', title:'Latency spike', severity:'Warning', ci:'catalog-service', kpi:'latency',
    summary:'Requests are slower than the normal sample baseline with matching CPU pressure.',
    signals:[
      {time:'14:10',ci:'catalog-service',kpi:'latency',source:'Prometheus',detail:'95th-percentile request latency exceeds 900 ms.'},
      {time:'14:12',ci:'catalog-service',kpi:'latency',source:'Application sample',detail:'Request queue increases during the same window.'},
      {time:'14:15',ci:'catalog-service',kpi:'latency',source:'Prometheus',detail:'Latency remains above 800 ms.'},
      {time:'14:13',ci:'order-service',kpi:'availability',source:'Kubernetes',detail:'Unrelated replica change.'},
      {time:'14:16',ci:'catalog-service',kpi:'cpu',source:'Metrics API',detail:'High CPU: a separate KPI family.'},
    ],
    evidence:[['Latency · primary evidence','P95 latency remains over the simulated threshold.'],['Queue depth · corroborating','The sample queue rises alongside latency.'],['CPU · contextual only','High CPU is a separate KPI family; inspect before attributing root cause.']],
    recovery:'Review capacity and recommend an approved scale adjustment',explanation:'Illustrative runbook: inspect resource limits and demand, then approve a bounded replica change if justified. This does not execute a scale command.',
    recovered:'P95 latency within sample baseline · queue drained · fresh observation',
    unhealthy:'P95 latency remains above threshold · backlog persists',
  },
  {
    id:'restart', title:'Crash loop', severity:'Critical', ci:'worker-service', kpi:'restart',
    summary:'A background worker repeatedly restarts; event evidence suggests its configuration needs review.',
    signals:[
      {time:'16:20',ci:'worker-service',kpi:'restart',source:'Kubernetes',detail:'Pod reports repeated restart events.'},
      {time:'16:22',ci:'worker-service',kpi:'restart',source:'Kubernetes',detail:'BackOff event recorded for the worker container.'},
      {time:'16:24',ci:'worker-service',kpi:'restart',source:'Application sample',detail:'Worker startup failed due to a sample configuration error.'},
      {time:'16:26',ci:'catalog-service',kpi:'latency',source:'Prometheus',detail:'Unrelated latency alert.'},
      {time:'16:38',ci:'worker-service',kpi:'restart',source:'Kubernetes',detail:'New event outside the original 10-minute window.'},
    ],
    evidence:[['Restart count · primary evidence','Repeated restarts and BackOff indicate an unhealthy worker.'],['Startup failure · corroborating','Sample log indicates configuration validation failed.'],['Revision context · supporting','Compare current configuration to the last known-good version.']],
    recovery:'Review configuration and approve a controlled restart',explanation:'Illustrative runbook: correct the sample configuration using a reviewed change; restart only after approval and then verify readiness. No shell or Kubernetes access exists here.',
    recovered:'Worker ready · no new restart events · fresh observation',
    unhealthy:'Worker continues restarting · no healthy observation',
  },
  {
    id:'dependent-alerts', title:'Correlated dependent alerts', severity:'Critical', ci:'orders-api', kpi:'availability',
    summary:'Illustrative upstream database issue affects a dependent Order Service. The fixed sample groups by impacted CI, not an actual multi-CI graph join. Related signals still need independent fresh health evidence.',
    signals:[
      {time:'09:00',ci:'orders-api',kpi:'availability',source:'Prometheus · parent',detail:'Sample database connectivity failure; order requests fail.'},
      {time:'09:02',ci:'orders-api',kpi:'availability',source:'Probe · dependent',detail:'Order API check reports a dependent service failure.'},
      {time:'09:04',ci:'orders-api',kpi:'availability',source:'Kubernetes · dependent',detail:'Order workload readiness is degraded in the same sample window.'},
      {time:'09:03',ci:'billing-api',kpi:'latency',source:'Prometheus',detail:'Unrelated service latency warning; leave separate.'},
      {time:'09:20',ci:'orders-api',kpi:'availability',source:'Probe',detail:'Later sample beyond original grouping window.'}
    ],
    evidence:[['Upstream · parent candidate','Database connectivity is a possible common dependency, not proven root cause.'],['Dependent API · child evidence','Order API probe and workload readiness corroborate impact.'],['Ticket handoff · scoped context','Prepare a fictional incident ticket with linked evidence. Real ServiceNow write-back is not connected.']],
    recovery:'Review upstream recovery, then independently check each dependent',
    explanation:'Illustrative approval only. Recovering an upstream dependency does not automatically clear a child alert or ticket.',
    recovered:'Parent, dependent API and workload all have fresh healthy sample checks',
    unhealthy:'Parent may be healthy but a dependent API or workload remains unhealthy or unverified'
  },
  {
    id:'security-finding', title:'Vulnerable workload', severity:'Warning', ci:'order-worker', kpi:'security',
    summary:'Illustrative image vulnerability evidence is linked to its affected workload and remediation review.',
    signals:[
      {time:'11:00',ci:'order-worker',kpi:'security',source:'Image scan · sample',detail:'A fictional vulnerable dependency is reported for the deployed image.'},
      {time:'11:03',ci:'order-worker',kpi:'security',source:'Inventory · sample',detail:'Image identity matches the running workload.'},
      {time:'11:05',ci:'order-worker',kpi:'security',source:'Security Center · sample',detail:'Review a proposed patched image and release boundary.'},
      {time:'11:04',ci:'catalog-service',kpi:'latency',source:'Prometheus',detail:'Unrelated application latency signal.'},
      {time:'11:22',ci:'order-worker',kpi:'security',source:'Image scan · sample',detail:'Later sample outside the original group.'}
    ],
    evidence:[['Finding · source binding','Inspect evidence tied to the affected image identity.'],['Workload · impact','Trace the dependent runtime and service relationship.'],['Release gate · review','Do not deploy while required security evidence remains held.']],
    recovery:'Review the patch and verify independent scanner and health evidence',
    explanation:'Illustrative DevSecOps workflow. There is no actual scanner, image mutation, deployment or automatic closure here.',
    recovered:'Reviewed sample patch has fresh clear scan and healthy workload observations',
    unhealthy:'Security finding or fresh workload health evidence is still unresolved'
  },

]

const STEPS=['Observe','Correlate','Investigate','Approve','Verify']
function minute(t){const [hours,mins]=t.split(':').map(Number);return hours*60+mins;}
function groupSignals(scenario) {
  const anchor = minute(scenario.signals[0].time)
  return scenario.signals.filter(s=>s.ci===scenario.ci && s.kpi===scenario.kpi && minute(s.time)>=anchor && minute(s.time)<=anchor+10)
}

function StageMark({index}){
  let mark
  switch(index){
    case 0: mark=<><path d="M4 13h4l2.5-6 3 10 2.5-5H20"/><rect x="2.5" y="3.5" width="19" height="17" rx="4"/></>;break
    case 1: mark=<><circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="17" cy="12" r="3"/><path d="m7 6 7 5M7 18l7-5"/></>;break
    case 2: mark=<><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5M8 10.5l1.8 2 3.2-4"/></>;break
    case 3: mark=<><path d="M12 3 4 6v6c0 4 3.3 6.6 8 9 4.7-2.4 8-5 8-9V6z"/><path d="m8 12 3 3 5-6"/></>;break
    default: mark=<><circle cx="12" cy="12" r="9"/><path d="m7.5 12 3 3.5 6-7"/></>
  }
  return <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{mark}</svg>
}

function useVisibleMotion(){
  const ref=useRef(null)
  const [visible,setVisible]=useState(false)
  useEffect(()=>{
    if(typeof IntersectionObserver==='undefined'){setVisible(true);return}
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.13})
    if(ref.current) observer.observe(ref.current)
    return ()=>observer.disconnect()
  },[])
  return [ref,visible]
}

function IncidentTopology({scenario,phase,grouped,approved,closed,verified}){
  const [ref,visible]=useVisibleMotion()
  const nodes=[
    {title:'Detect',detail:phase>=1?scenario.signals.length+' sample signals':'Observe sample events'},
    {title:'Group',detail:phase>=2?grouped.length+' of '+scenario.signals.length+' matched':'CI + KPI + time'},
    {title:'Investigate',detail:phase>=3?'3 ranked clues':'Review evidence'},
    {title:'Human gate',detail:phase>=4?'Approved · simulated':approved?'Review checked':'Awaiting approval'},
    {title:'Verify',detail:verified?(closed?'Recovery confirmed':'Issue persists'):'Fresh health required'},
  ]
  return <figure className="atlaslab-topology" ref={ref} data-visible={visible?'true':'false'}>
    <figcaption>
      <div><span className="atlaslab-kicker">SIMULATED SIGNAL PATH</span><strong>{scenario.ci} <span>/ {scenario.kpi}</span></strong></div>
      <span className="atlaslab-topology-note">Illustrative · not live telemetry</span>
    </figcaption>
    <ol className="atlaslab-map" aria-label="Simulated service investigation topology">
      {nodes.map(({title,detail},i)=>{
        const state=verified&&i===4&&!closed?'warning':phase>i?'done':phase===i?'current':'pending'
        const flow=phase===i+1&&i<4?'moving':phase>i+1?'passed':'idle'
        return <li key={title} data-state={state} data-flow={flow}>
          <div className="atlaslab-map-node"><span className="atlaslab-map-mark"><StageMark index={i}/></span><span className="atlaslab-map-copy"><strong>{title}</strong><small>{detail}</small></span><span className="atlaslab-map-state" aria-hidden="true">{state==='warning'?'!':state==='done'?'✓':i+1}</span></div>
          {i<4&&<span className="atlaslab-map-wire" aria-hidden="true"><i/><i/></span>}
        </li>
      })}
    </ol>
  </figure>
}

export default function AtlasLab(){
  const [selected,setSelected]=useState(SCENARIOS[0].id)
  const [phase,setPhase]=useState(0)
  const [approved,setApproved]=useState(false)
  const [outcome,setOutcome]=useState('healthy')
  const [log,setLog]=useState([])
  const scenario=SCENARIOS.find(s=>s.id===selected)
  const grouped=groupSignals(scenario)
  const verified=phase===5
  const closed=verified&&outcome==='healthy'
  const reset=(id=selected)=>{setSelected(id);setPhase(0);setApproved(false);setOutcome('healthy');setLog([])}
  function next(){
    if(phase===3&&!approved)return
    const messages=['Observed sample signals','Grouped by exact CI, KPI and anchored 10-minute window','Reviewed ranked sample evidence','Approved illustrative action; no execution',outcome==='healthy'?'Fresh sample health verified; incident closed':'Verification failed; incident remains open']
    setLog(v=>[...v,messages[phase]])
    setPhase(v=>Math.min(v+1,5))
  }
  const actions=['Observe signals','Correlate signals','Review recommendations','Approve sample runbook','Verify recovery']
  return <section id="atlas-lab" className="atlaslab-section">
    <div className="wrap">
      <div className="eyebrow">INTERACTIVE ENGINEERING LAB</div>
      <div className="section-heading">
        <h2 className="section-title">Operate an incident.</h2>
        <p>Explore five fictional operational stories: deployment, performance, crash loop, correlated dependencies and security evidence. Observe → Correlate → Review → Approve → Verify.</p>
      </div>
      <div className="atlaslab-console">
        <header className="atlaslab-header">
          <div><span className="atlaslab-kicker">ATLAS / OPERATIONS PLAYGROUND</span><h3>Incident console</h3></div>
          <span className="atlaslab-badge">SIMULATION · SAMPLE DATA</span>
        </header>
        <div className="atlaslab-notice">This browser-only walkthrough uses synthetic signals. It has no connection to real Kubernetes, credentials, AI inference, or automation endpoints.</div>
        <div className="atlaslab-scenarios" aria-label="Choose incident scenario">
          {SCENARIOS.map(s=><button key={s.id} aria-pressed={selected===s.id} onClick={()=>reset(s.id)}>{s.title}<span>{s.severity}</span></button>)}
        </div>
        <IncidentTopology scenario={scenario} phase={phase} grouped={grouped} approved={approved} closed={closed} verified={verified}/>
        <ol className="atlaslab-progress" aria-label="Incident lifecycle">
          {STEPS.map((s,i)=><li key={s} className={phase>i?'done':phase===i?'current':''} aria-current={phase===i?'step':undefined}><span>{phase>i?'✓':String(i+1).padStart(2,'0')}</span>{s}</li>)}
        </ol>
        <div className="atlaslab-workspace">
          <div className="atlaslab-main">
            <div className="atlaslab-inc-head"><div><span className="atlaslab-kicker">SAMPLE INCIDENT · {scenario.ci.toUpperCase()}</span><h4>{scenario.title}</h4><p>{scenario.summary}</p></div>
            <span className={'atlaslab-state '+(closed?'healthy':scenario.severity==='Warning'?'warn':'critical')}>{closed?'Closed':verified?'Still open':phase===0?'Not started':scenario.severity}</span></div>
            {phase===0&&<div className="atlaslab-stage"><h5>1. Observe</h5><p>Read sample events and metrics. An operational investigation starts with measured evidence, not an AI-generated assumption.</p></div>}
            {phase>=1&&<div className="atlaslab-stage">
              <h5>Signal stream <small>{scenario.signals.length} sample signals</small></h5>
              <div className="atlaslab-signals" role="list">{scenario.signals.map((s,i)=>{
                const matched=grouped.includes(s)
                return <div key={i} className="atlaslab-signal" role="listitem"><span className="atlaslab-time">{s.time}</span><div><strong>{s.source}</strong><p>{s.detail}</p><small>{s.ci} / {s.kpi}</small></div>{phase>=2&&<span className={matched?'matched':'unmatched'}>{matched?'Grouped':'Separate'}</span>}</div>
              })}</div>
            </div>}
            {phase>=2&&<div className="atlaslab-stage atlaslab-group"><h5>{grouped.length} signals correlated</h5><p>Exact CI: <b>{scenario.ci}</b> · KPI family: <b>{scenario.kpi}</b> · 10-minute anchored window. Other CIs, KPIs and events outside the window stay separate.</p></div>}
            {phase>=3&&<div className="atlaslab-stage"><h5>Ranked evidence <small>Rule-based illustration</small></h5><ol className="atlaslab-evidence">{scenario.evidence.map(([k,v],i)=><li key={k}><span>{i+1}</span><div><strong>{k}</strong><p>{v}</p></div></li>)}</ol><div className="atlaslab-recommend"><span className="atlaslab-kicker">RECOMMENDED RUNBOOK</span><h5>{scenario.recovery}</h5><p>{scenario.explanation}</p></div></div>}
            {phase===3&&<label className="atlaslab-approval"><input type="checkbox" checked={approved} onChange={e=>setApproved(e.target.checked)}/> I reviewed the evidence and approve this <strong>simulated</strong> action.</label>}
            {phase===4&&<div className="atlaslab-stage"><h5>Verify a fresh health observation</h5><p>Approval alone is not resolution. Every affected component needs fresh independent evidence, not a parent status or ticket update. Choose the simulated observation.</p><label className="atlaslab-select">Sample post-action health<select value={outcome} onChange={e=>setOutcome(e.target.value)}><option value="healthy">Healthy — all sample checks confirmed</option><option value="unhealthy">Unhealthy / unknown — issue persists</option></select></label></div>}
            {verified&&<div className={'atlaslab-result '+(closed?'healthy':'unhealthy')}><strong>{closed?'✓ Verification passed · incident closed':'! Verification failed · incident remains open'}</strong><p>{closed?scenario.recovered:scenario.unhealthy}. {closed?'The sample closure is backed by a fresh healthy observation.':'Further diagnosis or a revised runbook is required.'}</p></div>}
          </div>
          <aside className="atlaslab-side">
            <div className="atlaslab-stat"><span className="atlaslab-kicker">CORRELATION GROUP</span><strong>{phase>=2?grouped.length:'—'}<small> / {scenario.signals.length}</small></strong><p>{phase>=2?'Matched by CI + KPI + time':'Awaiting correlation'}</p></div>
            <div className="atlaslab-stat"><span className="atlaslab-kicker">ACTION POLICY</span><strong>{phase>=4?'Approved':approved?'Reviewed':'Gated'}</strong><p>Simulated human review. Real Atlas requires role and fresh passkey approval for supported actions.</p></div>
            <div className="atlaslab-log"><h5>Session activity</h5>{log.length===0?<p>No steps completed yet.</p>:<ol aria-live="polite">{log.map((l,i)=><li key={i}><span>✓</span>{l}</li>)}</ol>}</div>
          </aside>
        </div>
        <footer className="atlaslab-footer">
          <div aria-live="polite">Step {Math.min(phase+1,5)} of 5 · {verified?(closed?'Complete':'Needs further investigation'):STEPS[phase]}</div>
          <div><button type="button" className="atlaslab-reset" onClick={()=>reset()}>Reset demo</button>
            {!verified?<button type="button" className="atlaslab-forward" disabled={phase===3&&!approved} onClick={next}>{actions[phase]} <span aria-hidden="true">→</span></button>:<button type="button" className="atlaslab-forward" onClick={()=>reset()}>Try again</button>}</div>
        </footer>
      </div>
    </div>
  </section>
}
