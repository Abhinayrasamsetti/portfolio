import {useEffect,useState} from 'react'

const PROJECTS={
 atlas:{name:'Atlas',app:'Operations workspace',icon:'◈',accent:'atlas',title:'Investigate an affected service',nav:['Issues','Assist','Evidence','Audit'],notice:'Illustrative operations data. No cluster, ticketing system, model or recovery action is connected.',prompt:'Order API errors increased. What changed?',stages:[
 ['Inspect signals','3 related signals · Order API','An HTTP error spike and dependency signals need a source-bound evidence review.'],
 ['Analyze evidence','Parent and dependent alerts','The Core Orchestrator selects relevant skills; related alerts are linked rather than automatically closed.'],
 ['Review recommendation','Approval required · constrained action','Review the sample runbook before any authorized recovery.'],
 ['Verify recovery','Independent health evidence','Parent and child checks are evaluated separately. A sample audit entry records the outcome.']]},
 diagrammint:{name:'DiagramMint',app:'Architecture canvas',icon:'◇',accent:'mint',title:'Trace an architecture in motion',nav:['Canvas','Connect','Motion','Review'],notice:'Illustrative editable-board concept. The diagram depicts designed request paths, not live network traffic.',prompt:'Order service · sample .arch board',stages:[
 ['Inspect canvas','5 editable building blocks','Inspect the customer, gateway, API, database and queue in a system design.'],
 ['Connect components','4 directed paths','Show dependency paths without hiding their connectors.'],
 ['Play sample flow','Request → service → data / events','Highlight the path and compare the synchronous and asynchronous flows.'],
 ['Review board','Notes · table · flow timeline','Review component inventory and designed motion before exporting the native board.']]},
 agenthiveq:{name:'AgentHiveQ',app:'Workflow Studio',icon:'✦',accent:'hive',title:'Compose a reviewed agent workflow',nav:['Builder','Skills','Review','Trace'],notice:'Fictional workflow preview. No agents, custom skill code, model or remote tools are executed.',prompt:'Summarize a service issue · reviewed skill',stages:[
 ['Compose workflow','Workflow revision 03 · sample','Bind a scoped agent, reviewed SKILL.md and a typed condition to the workflow graph.'],
 ['Evaluate route','Typed condition · selected branch','Choose a boolean input. The inactive branch stays visible but is not selected.'],
 ['Review checkpoint','Human approval · sample','Inspect the selected route, pinned skill and scoped memory; preview a human review decision.'],
 ['Inspect trace','Revision-pinned trace · sample','The illustrated execution record contains the chosen route, review and evidence rather than an actual model response.']]},
 modelfluxq:{name:'ModelFluxQ',app:'Inference control plane',icon:'◈',accent:'flux',title:'Explain model routing and usage',nav:['Router','Policy','Evaluation','Usage'],notice:'Fictional routing and quota preview. No model loading, provider dispatch, cost measurement or dataset execution.',prompt:'Summarize sample telemetry · local-only policy',stages:[
 ['Inspect request','Policy revision 04 · sample','Review the request class and local-first routing policy.'],
 ['Check route','Local Phi · approved route','External providers remain held. A local ready model is selected based on the reviewed policy.'],
 ['Review evaluation','Explicit consent · synthetic dataset','Inspect fictional paired evidence without sending a prompt or claiming relative model quality.'],
 ['Inspect usage','Trace · quota counters · sample','Review the selected route and sample quota utilization. No paid fallback or external call.']]}
}
function Tag({children,kind=''}){return <span className={'pw-tag '+kind}>{children}</span>}
function Row({label,value,kind=''}){return <div className="pw-row"><span>{label}</span><strong className={kind}>{value}</strong></div>}
function GraphNode({label,sub,active=false,dim=false,x,y}){return <g transform={`translate(${x} ${y})`} className={'pw-node'+(active?' active':'')+(dim?' dim':'')}><rect width="112" height="54" rx="9"/><text x="56" y="21" textAnchor="middle">{label}</text><text x="56" y="37" textAnchor="middle" className="pw-node-sub">{sub}</text></g>}
function Graph({product,stage,branch,zoom}){
 const mint=product==='diagrammint',hive=product==='agenthiveq'
 const names=mint?[['Customers','HTTPS'],['Gateway','Edge'],['Order API','Service'],['PostgreSQL','Data'],['Queue','Events']]:hive?[['Request','Typed input'],['Core agent','Skill v03'],['Condition','requires review'],['Review','Human check'],['Summary','Scoped output']]:[['Request','Policy v04'],['Policy','Local only'],['Local Phi','Ready'],['External','Held'],['Trace','Usage']]
 const edges=['M148 54H199','M255 81V116',!mint&&!hive?'M255 81V98H92V116':'M199 143H148','M255 170V205',...(hive?['M92 170V232H199']:[])]
 const selectedEdge=i=>mint||hive?(hive?i<2||(branch?[2,4].includes(i):i===3):true):i!==2
 return <div className="pw-graph"><svg viewBox="0 0 350 282" role="img" aria-label={mint?'Connected architecture canvas':hive?'Connected conditional workflow':'Connected model policy path'}>
 <defs><pattern id={'pw-grid-'+product} width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="currentColor" opacity=".13"/></pattern></defs><rect width="350" height="282" fill={'url(#pw-grid-'+product+')'}/>
 <g transform={mint?`translate(${175*(1-zoom)} ${141*(1-zoom)}) scale(${zoom})`:undefined}>
 {edges.map((d,i)=><path key={d} className={'pw-edge '+(stage>=1&&selectedEdge(i)?'path-active':'')+((mint?stage===2:stage===1)?' flow-motion':'')} d={d} fill="none"/>)}
 {names.map(([label,sub],i)=><GraphNode key={label} label={label} sub={sub} x={[36,199,199,36,199][i]} y={[27,27,116,116,205][i]} active={stage>=1&&!(i===3&&(!mint&&(!hive||!branch)))} dim={i===3&&!mint&&(!hive||!branch)}/>)}
 </g></svg></div>
}
function AtlasPanel({stage}){return <div className="pw-atlas">
 <div className="pw-metrics"><div><small>HTTP errors</small><strong>{stage===3?'Healthy':'Elevated'}</strong></div><div><small>Parent issue</small><strong>{stage===3?'Reviewed':'Open'}</strong></div><div><small>Child alerts</small><strong>2</strong></div></div>
 <div className="pw-list"><Row label="Order API / HTTP" value={stage===3?'Healthy':'503 sample'} kind={stage===3?'ok':'warn'}/><Row label="Database dependency" value={stage===3?'Verified':'Related'} /><Row label="Queue health" value={stage===3?'Verified':'Related'} /></div>
 <div className="pw-panel"><Tag kind={stage===3?'ok':'warn'}>{['Review open','Correlated','Approval needed','Sample verified'][stage]}</Tag><strong>{['Signals awaiting review','Core Orchestrator → analysis','Constrained runbook proposal','Independent health checks'][stage]}</strong><p>{['Source timestamps and CI relationships preserve evidence context.','Model Gateway selects an approved local advisory model.','No action is sent. Review authorization and scope first.','Illustrative parent and child source checks, separately verified.'][stage]}</p></div>
 </div>}
function SidePanel({product,stage,branch,approved,consent}){
 if(product==='diagrammint')return <><Tag>Board inspector</Tag><Row label="Components" value="5 sample"/><Row label="Connections" value="4 directed"/><Row label="Timeline" value={stage===2?'Flow highlighted':'Ready'}/><div className="pw-note"><b>Design note</b><p>Separate request and event paths. Add an owner and review before sharing.</p></div></>
 if(product==='agenthiveq')return <><Tag kind={stage===3?'ok':''}>Workflow inspector</Tag><Row label="Skill" value="triage · v03"/><Row label="Memory" value="Scoped"/><Row label="Condition" value={branch?'true':'false'}/><Row label="Review" value={branch?(approved?'Sample accepted':'Required'):'Skipped'}/><div className="pw-note"><b>Trace preview</b><p>{stage===3?(branch?(approved?'Reviewed route · trace retained':'Review pending · no execution'):'Summary branch · review inactive'):'No calls or persistence.'}</p></div></>
 return <><Tag>Route inspector</Tag><Row label="Model" value="Local Phi"/><Row label="External" value="Held" kind="warn"/><Row label="Consent" value={consent?'Sample granted':'Not granted'}/><div className="pw-note"><b>Quota · fictional</b><div className="pw-meter" role="meter" aria-label="Illustrative quota usage" aria-valuenow={72} aria-valuemin={0} aria-valuemax={100}><i/></div><p>72 / 100 request units · no billing</p></div></>
}
export default function ProductWorkspace({product}){
 const p=PROJECTS[product], [stage,setStage]=useState(0),[playing,setPlaying]=useState(false),[branch,setBranch]=useState(true),[approved,setApproved]=useState(false),[consent,setConsent]=useState(false),[zoom,setZoom]=useState(1)
 const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='paused')
 const transitBlocked=product==='agenthiveq'&&stage===2&&branch&&!approved||product==='modelfluxq'&&stage===2&&!consent
 useEffect(()=>{const mq=matchMedia('(prefers-reduced-motion: reduce)'),update=()=>{const off=mq.matches||document.documentElement.dataset.motion==='paused';setReduced(off);if(off)setPlaying(false)};update();mq.addEventListener('change',update);const o=new MutationObserver(update);o.observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});return()=>{mq.removeEventListener('change',update);o.disconnect()}},[])
 useEffect(()=>{if(!playing||reduced)return;if(stage===3||transitBlocked){setPlaying(false);return}const timer=setTimeout(()=>setStage(s=>Math.min(3,s+1)),2300);return()=>clearTimeout(timer)},[playing,reduced,stage,transitBlocked])
 function go(next){setPlaying(false);if(next<0||next>3)return;if(next===3&&(product==='agenthiveq'&&branch&&!approved||product==='modelfluxq'&&!consent)){setStage(2);return}setStage(next)}
 function reset(){setPlaying(false);setStage(0);setBranch(true);setApproved(false);setConsent(false);setZoom(1)}
 return <section className="product-workspace" data-product={product} data-stage={stage} data-playing={playing&&!reduced} aria-label={p.name+' interactive walkthrough'}>
 <header className="pw-header"><div><span className="case-study-overline">INTERACTIVE PREVIEW</span><h4>{p.name} in action</h4><p>{p.title}</p></div><Tag>ILLUSTRATIVE · NO EXECUTION</Tag></header>
 <div className={'pw-window pw-'+p.accent}>
  <div className="pw-window-bar"><span className="pw-dots"><i/><i/><i/></span><strong>{p.icon} {p.name} / {p.app}</strong><Tag>DEMO</Tag></div>
  <div className="pw-window-body">
   <nav className="pw-rail" aria-label={p.name+' walkthrough stages'}>{p.nav.map((n,i)=><button key={n} type="button" aria-current={stage===i?'step':undefined} aria-label={p.stages[i][0]} onClick={()=>go(i)}><span aria-hidden="true">{['▦','⌘','◇','☷'][i]}</span><small>{n}</small></button>)}</nav>
   <div className="pw-content"><div className="pw-work-head"><div><small>{product==='diagrammint'?'PROJECT BOARD':'SAMPLE WORKSPACE'}</small><h5>{p.stages[stage][0]}</h5></div><Tag>{String(stage+1).padStart(2,'0')} / 04</Tag></div>
    <div className="pw-prompt"><span aria-hidden="true">{p.icon}</span><span>{p.prompt}</span></div>
    {product==='atlas'?<AtlasPanel stage={stage}/>:<div className="pw-graph-layout"><Graph product={product} stage={stage} branch={branch} zoom={zoom}/><aside className="pw-inspector"><SidePanel product={product} stage={stage} branch={branch} approved={approved} consent={consent}/></aside></div>}
    {product==='diagrammint'&&<div className="pw-mini-controls"><button type="button" aria-label="Zoom out sample canvas" onClick={()=>setZoom(z=>Math.max(.75,z-.125))}>−</button><span>{Math.round(zoom*100)}%</span><button type="button" aria-label="Zoom in sample canvas" onClick={()=>setZoom(z=>Math.min(1.25,z+.125))}>+</button><button type="button" onClick={()=>setZoom(1)}>Fit canvas</button></div>}
    {product==='agenthiveq'&&stage>=1&&<div className="pw-mini-controls"><label>Requires review <select value={String(branch)} onChange={e=>{setBranch(e.target.value==='true');setApproved(false);setStage(1);setPlaying(false)}}><option value="true">true</option><option value="false">false</option></select></label>{stage===2&&branch&&<button type="button" aria-pressed={approved} onClick={()=>setApproved(v=>!v)}>{approved?'Undo sample approval':'Approve sample checkpoint'}</button>}</div>}
    {product==='modelfluxq'&&stage===2&&<div className="pw-mini-controls"><label><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> Consent to fictional evaluation</label></div>}
   </div>
  </div>
  <div className="pw-window-status"><span>{p.stages[stage][1]}</span><span>Sample only</span></div>
 </div>
 <div className="pw-narration" role="status"><b>{p.stages[stage][0]}</b><p>{p.stages[stage][2]}</p></div>
 <div className="pw-controls"><div><button type="button" onClick={()=>go(stage-1)} disabled={stage===0}>← Previous</button><button type="button" onClick={()=>go(stage+1)} disabled={stage===3||transitBlocked}>Next step →</button></div><div><button type="button" onClick={reset}>↺ Replay</button><button type="button" disabled={reduced||stage===3||transitBlocked} onClick={()=>setPlaying(v=>!v)}>{playing?'Pause animation':'Play animation'}</button></div></div>
 <p className="pw-notice">{p.notice}{transitBlocked?' Advance after reviewing the sample control.':''}</p>
 </section>
}
