// Code-native fictional UI recordings. Every event is drawn from a fixed
// public example; there is no execution, provider access, or stored credential.
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n))
const sequence=(name,subtitle,steps,points,clicks,duration)=>({name,subtitle,steps,points,clicks,duration})
export const agentScenes=[
 sequence('Compose & connect','Visual workflow builder',[
  [0,'Open a blank workflow','Sample workflow: service issue summary.'],
  [1950,'Name the workflow','The cursor enters a fictional workflow title.'],
  [4300,'Bind a reviewed skill','Inspect a version-pinned skill and scoped memory before binding it.'],
  [7300,'Connect typed nodes','Link request, agent, condition, human review and summary.'],
  [11200,'Inspect revision','The completed example records revision 03. Nothing is saved or executed.']
 ],[[0,628,-15],[750,125,30],[1500,125,30],[2100,250,95],[3600,250,95],[4300,490,100],[5600,490,100],[6750,535,315],[7300,165,195],[8100,310,195],[8900,470,195],[9700,470,270],[10400,325,335],[11400,530,30],[14200,530,30]],[750,2100,4300,6750,7300,8100,8900,9700,10400,11400],14200),
 sequence('Review a skill','SKILL.md · scope · version',[
  [0,'Open Skill Studio','A reviewed custom skill starts with a named descriptor.'],
  [2200,'Inspect the SKILL.md draft','The guide types a harmless local triage example and a bounded output rule.'],
  [6000,'Review the declared capability','The fictional contract requests local summary only. No remote tool scope.'],
  [9300,'Approve a sample revision','The operator records a review of the illustrative skill.'],
  [11700,'Bind the reviewed version','The approved example is pinned in the workflow; no executable code is run.']
 ],[[0,630,-12],[750,34,110],[1300,34,110],[2350,295,164],[5200,295,210],[6100,510,165],[7550,510,165],[9400,509,335],[10300,509,335],[11800,511,394],[14500,511,394]],[750,2350,6100,9400,11800],14500),
 sequence('Branch & approve','Typed condition · human checkpoint',[
  [0,'Inspect the workflow revision','The example contains two explicit conditional routes.'],
  [2300,'Select a typed boolean','The review condition is true; the inactive direct route stays visible.'],
  [5650,'Trace the chosen branch','Animated connectors follow the human-review route, not both branches.'],
  [8550,'Review the checkpoint','A fictional reviewer inspects the selected route and scoped evidence.'],
  [11600,'Record sample approval','The guide shows the reviewed branch and retained trace. No real agent runs.']
 ],[[0,632,-14],[850,145,83],[2350,467,94],[3400,467,94],[5700,303,194],[6650,470,270],[8500,540,391],[9450,540,391],[11650,514,391],[14500,514,391]],[850,2350,5700,8500,11650],14500),
 sequence('Trace & inspect','Evidence · checkpoint · history',[
  [0,'Open execution trace','A fictional run records revision, skill and route.'],
  [2400,'Inspect the selected branch','The guide selects the sample route entry and shows the alternative was skipped.'],
  [6000,'Review scope and checkpoint','Review bound capabilities and the sample approval decision.'],
  [9500,'Inspect evidence','The trace exposes safe sample metadata, not prompts, tokens or credentials.'],
  [12200,'Review complete','A structured record supports replay review without claiming a real execution.']
 ],[[0,634,-12],[950,34,235],[2400,192,173],[3450,192,173],[6100,192,239],[7600,192,239],[9550,192,304],[10500,192,304],[12300,498,390],[14900,498,390]],[950,2400,6100,9550,12300],14900)
]
export const modelScenes=[
 sequence('Route a request','Local-first policy decision',[
  [0,'Open the model router','Select the fictional local-only request workspace.'],
  [1900,'Enter a sample prompt','The guide types public sample telemetry text. No prompt leaves the page.'],
  [4800,'Inspect the policy','The local model is eligible; external providers are held.'],
  [7750,'Follow the selected route','The animated path follows the local Phi model; the held alternative remains static.'],
  [11200,'Review the route explanation','A fictional trace records policy revision 04 and the reason. No inference is sent.']
 ],[[0,633,-13],[750,34,87],[1950,320,112],[3900,320,112],[4800,492,125],[6250,492,125],[7750,332,197],[8750,480,225],[10400,496,336],[11300,508,392],[14200,508,392]],[750,1950,4800,7750,11300],14200),
 sequence('Govern policy','Revision · readiness · blocked fallback',[
  [0,'Open policy revisions','The latest fictional policy is local-only.'],
  [2200,'Inspect model readiness','Review local readiness metadata; model loading is not performed.'],
  [5350,'Evaluate a held route','The external alternative is rejected by the sample free-only policy.'],
  [8500,'Review the configuration','No paid fallback, credential, or account verification is assumed.'],
  [11500,'Confirm the sample policy','The example keeps revision 04. No actual configuration changes occur.']
 ],[[0,630,-10],[850,34,132],[2200,200,163],[3600,200,163],[5400,200,238],[6700,200,238],[8500,488,245],[9900,488,245],[11500,499,391],[14500,499,391]],[850,2200,5400,8500,11500],14500),
 sequence('Compare evidence','Versioned dataset · explicit consent',[
  [0,'Open evaluation workbench','Review a fictional two-case synthetic dataset.'],
  [2100,'Inspect dataset version','The guide selects a sample dataset version and describes two criteria.'],
  [4900,'Choose an eligible local route','Local Phi is the demonstration route. No remote provider is selected.'],
  [8000,'Review explicit consent','The cursor selects a fictional consent checkbox before the sample result appears.'],
  [11600,'Compare illustrative results','Two example rows show criteria and provenance, not measured model quality.']
 ],[[0,630,-12],[850,34,177],[2150,221,120],[3400,221,120],[4950,487,125],[6400,487,125],[8050,162,310],[9200,162,310],[11650,505,390],[14600,505,390]],[850,2150,4950,8050,11650],14600),
 sequence('Usage & quotas','Inspect a trace · bounded usage',[
  [0,'Open usage dashboard','Fictional counters illustrate local quota visibility.'],
  [2200,'Inspect the threshold','A sample utilization meter approaches its configured warning threshold.'],
  [5500,'Inspect a route trace','The sample trace shows local policy and held external route.'],
  [8700,'Review an alert','A threshold warning recommends reviewing the budget rather than paid fallback.'],
  [11900,'Review provenance','Trace metadata and policy revision support an audit, without provider usage or cost claims.']
 ],[[0,630,-14],[850,34,218],[2200,218,159],[3500,218,159],[5550,220,268],[7150,220,268],[8750,486,270],[10000,486,270],[11950,513,394],[14900,513,394]],[850,2200,5550,8750,11950],14900)
]
function Panel({x,y,w,h,fill='#192736',stroke='#3a4d61',children,rx=10}){return <g><rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke}/>{children}</g>}
function T({x,y,children,size=13,color='#c5d5e3',weight=500,anchor='start'}){return <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} textAnchor={anchor}>{children}</text>}
function Chip({x,y,w,label,color,active=true}){return <g><rect x={x} y={y} width={w} height="24" rx="6" fill={active?color+'30':'#213342'} stroke={active?color:'#405466'}/><T x={x+w/2} y={y+16} size={11} color={active?color:'#9eafbd'} weight={700} anchor="middle">{label}</T></g>}
function Btn({x,y,w,label,color,active=false}){return <g><rect x={x} y={y} width={w} height="32" rx="7" fill={active?color:'#233647'} stroke={active?color:'#435a6c'} strokeWidth={active?2:1}/><T x={x+w/2} y={y+20.5} size={12} weight={700} anchor="middle" color={active?'#10202e':'#d9e7ef'}>{label}</T></g>}
function Node({x,y,w=124,h=54,title,sub,color,active=false,dim=false}){return <g data-ai-node={title} opacity={dim?0.65:1}><rect x={x} y={y} width={w} height={h} rx="9" fill={active?color+'25':'#1a2b3a'} stroke={active?color:'#486073'} strokeWidth={active?2:1.2} strokeDasharray={dim?'4 3':undefined}/><T x={x+w/2} y={y+21} color={active?color:'#deedf3'} weight={700} anchor="middle" size={12.5}>{title}</T><T x={x+w/2} y={y+38} size={10.5} color="#a9bdc9" anchor="middle">{sub}</T></g>}
function Edge({d,color,on=false,t=0,held=false}){return <g data-ai-edge={held?'held':on?'selected':'inactive'}><path d={d} stroke={on?color:'#526477'} strokeWidth={on?2.5:1.4} strokeDasharray={held?'5 5':undefined} fill="none" strokeLinecap="round" strokeLinejoin="round"/>{on&&<path d={d} stroke={color} strokeWidth="4" strokeDasharray="5 15" strokeDashoffset={-t*.042} fill="none" strokeLinecap="round" opacity=".9" data-ai-pulse="true"/>}</g>}
function Shell({name,area,rail,active,color,children}){return <><rect width="640" height="470" rx="13" fill="#101d2a"/><rect width="640" height="54" rx="10" fill="#1a2e3e"/><T x="17" y="33" size={19} weight={750} color="#edf7fb">{name}</T><T x="165" y="32" size={11} color="#a9bfca" weight={600}>{area.toUpperCase()}</T><Chip x={494} y={15} w={132} color={color} label="ILLUSTRATED DEMO"/><rect x="9" y="65" width="57" height="391" rx="9" fill="#192a3a" stroke="#304454"/>{rail.map(([icon,label],i)=><g key={label}><rect x="14" y={73+i*45} width="47" height="42" rx="6" fill={active===i?color+'28':'transparent'} stroke={active===i?color:'transparent'}/><T x="37.5" y={91+i*45} color={active===i?color:'#b2c1ca'} size={19} anchor="middle" weight={700}>{icon}</T><T x="37.5" y={105+i*45} size={8.5} color={active===i?color:'#b2c1ca'} anchor="middle">{label}</T></g>)}<T x="37" y="431" size={9} color="#7e9aac" anchor="middle">DEMO</T>{children}</>}
function Typing({x,y,w,t,start,text,color,label}){let n=Math.floor(clamp((t-start)/1900)*text.length);return <g data-ai-typing={label}><Panel x={x} y={y} w={w} h={42}><T x={x+10} y={y+13} size={9.5} color="#9bb1be">{label}</T><T x={x+10} y={y+30} size={13} color="#e1eef5" weight={600}>{text.slice(0,n)}{n<text.length&&t>=start?'▏':''}</T></Panel></g>}
function FooterStrip({color,label,detail}){return <Panel x={79} y={422} w={549} h={35} fill="#142837" stroke="#3b5262"><T x={92} y={438} size={11.5} color={color} weight={700}>{label}</T><T x={92} y={451} size={9.6} color="#adbdc7">{detail}</T></Panel>}
function InfoRows({x,y,w,rows,color,selected=-1}){return <g>{rows.map(([a,b],i)=><g key={a}><rect x={x} y={y+i*51} width={w} height="45" rx="7" fill={i===selected?color+'25':'#1d3040'} stroke={i===selected?color:'#354c5e'}/><T x={x+10} y={y+17+i*51} color={i===selected?color:'#e0ebf2'} weight={700} size={12}>{a}</T><T x={x+10} y={y+33+i*51} size={10.5}>{b}</T></g>)}</g>}
function AgentGraph({t,mode,color}){
 const compose=mode===0,visible=i=>!compose||t>=[0,4200,6900,8100,9200][i],run=mode===2&&t>=5650
 return <g data-ai-panel="workflow-graph">
 <Panel x={79} y={132} w={549} h={234} fill="#101e2d" stroke="#405767"/>
 <T x={92} y={149} size={10} color="#9db2c2" weight={650}>WORKFLOW / REVISION 03 · SAMPLE</T>
 {visible(1)&&<Edge d="M212 193H245" color={color} on={run||compose&&t>=7300} t={t}/>}
 {visible(2)&&<Edge d="M369 193H402" color={color} on={run||compose&&t>=8000} t={t}/>}
 {visible(3)&&<Edge d="M464 220V246" color={color} on={run||compose&&t>=9000} t={t}/>}
 {visible(4)&&<Edge d="M402 273H369V329H325" color={color} on={run&&t>=11600||compose&&t>=10400} t={t}/>}
 {visible(4)&&<Edge d="M464 220V234H165V329H201" color={color} held={true}/>}
 {visible(0)&&<Node x={88} y={166} title="Request" sub="Typed input" color={color} active={t>=2000}/>}
 {visible(1)&&<Node x={245} y={166} title="Triage agent" sub="Skill v03 · scoped" color={color} active={run||compose&&t>=4300}/>}
 {visible(2)&&<Node x={402} y={166} title="Condition" sub="review: boolean" color={color} active={run||compose&&t>=7300}/>}
 {visible(3)&&<Node x={402} y={246} title="Human review" sub={t>=11600&&mode===2?'Approved sample':'Checkpoint'} color={color} active={run}/>}
 {visible(4)&&<Node x={201} y={302} title="Trace result" sub="Pin revision 03" color={color} active={run&&t>=11600||compose&&t>=11200}/>}
 {visible(4)&&<T x="93" y="335" size="10" color="#8298aa">false · inactive path</T>}
 {mode===2&&t>=2300&&<Chip x={445} y={136} w={122} color={color} label="true → review"/>}
 </g>
}
export function AgentFrame({t,scene}){const color='#c7b1ff',rail=[['▦','Studio'],['⌘','Skills'],['◇','Review'],['☷','Trace']]
 return <Shell name="AgentHiveQ" area={['Workflow Studio','Skill Studio','Checkpoint review','Run Trace'][scene]} rail={rail} active={scene} color={color}>
 {scene===0&&<>
 <T x="85" y="78" size={12} color="#a9bdd0">Builder / sample workflow</T><Typing x={82} y={84} w={347} t={t} start={1950} text="Service issue summary" color={color} label="Workflow name"/>
 <Btn x={439} y={89} w={184} color={color} active={t>=11200} label={t>=11200?'Revision 03 · reviewed':'Bind reviewed skill'}/>
 <AgentGraph t={t} mode={0} color={color}/>
 <Panel x={81} y={374} w={545} h={39}><T x="92" y="391" size={11} color={color} weight={700}>{t>=11200?'✓ Sample revision ready':t>=4300?'Skill Studio · triage / v03':'Canvas · select a node'}</T><T x="92" y="406" size={10}>{t>=4300?'Reviewed SKILL.md · local summary only · memory scope: workflow':'Use the fictional builder to compose a typed workflow.'}</T></Panel>
 <FooterStrip color={color} label={t>=11200?'Revision reviewed':'Compose safely'} detail="No save, model run or remote tool access in this public illustration."/>
 </>}
 {scene===1&&<>
 <T x="84" y="78" size={13} weight={700}>Skill Studio / triage</T><Chip x={485} y={64} w={132} color={color} label={t>=9300?'SAMPLE APPROVED':'REVIEW REQUIRED'}/>
 <Panel x={82} y={92} w={337} h={300} fill="#122332"><T x="94" y="114" size={13} weight={700} color={color}>SKILL.md</T>
 {['# Summarize a service issue','version: 03','scope: local summary only','inputs: normalized sample evidence','output: bounded incident summary','tools: none','review: human checkpoint'].map((line,i)=><g key={line}>{t>=2200+i*460&&<T x={95} y={144+i*28} size={11.4} color={i===0?color:'#d7e6f0'} weight={i===0?700:500}>{line.slice(0,Math.floor(clamp((t-2200-i*460)/450)*line.length))}</T>}</g>)}
 <T x="94" y="368" size={10} color="#9db2c2">Fictional descriptor · no executable code</T></Panel>
 <Panel x={430} y={92} w={195} h={300}><T x="443" y="115" size={13} color={color} weight={700}>Review scope</T>
 <InfoRows x={440} y={128} w={175} color={color} rows={[[ 'Capability','Local summary'],['Tool permissions','None'],['Memory','Workflow-scoped'],['Revision','03 · sample']]} selected={t>=6000?Math.min(3,Math.floor((t-6000)/1200)):-1}/>
 <Btn x={441} y={345} w={173} color={color} active={t>=9300} label={t>=11700?'✓ Pin version 03':t>=9300?'✓ Reviewed':'Review sample'}/></Panel>
 <FooterStrip color={color} label={t>=11700?'Version pinned to sample workflow':'Review before binding'} detail="No skill or configuration changes are saved."/>
 </>}
 {scene===2&&<>
 <T x="83" y="78" size={13} weight={700}>Workflow revision 03 · typed decision</T><Panel x={82} y={86} w={544} h={40}><T x="94" y="103" size={10} color="#a8bfd0">requires_review: boolean</T><Chip x={402} y={94} w={86} color={color} label={t>=2300?'true ✓':'true'} active={t>=2300}/><Chip x={495} y={94} w={119} color={color} label="false · inactive" active={false}/></Panel>
 <AgentGraph t={t} mode={2} color={color}/>
 <Panel x={82} y={374} w={544} h={39}><T x="93" y="390" size={11.5} color={color} weight={700}>{t>=11600?'✓ Sample approval recorded':t>=8550?'Awaiting sample reviewer':t>=5650?'Review branch selected':'Typed input pending review'}</T><T x="93" y="405" size={10}>Inactive path does not execute. Actual access remains scoped.</T>{t>=8550&&<Btn x={470} y={378} w={145} color={color} active={t>=11600} label={t>=11600?'✓ Approved':'Review checkpoint'}/>}</Panel>
 <FooterStrip color={color} label={t>=11600?'Checkpoint trace retained':'Human gate'} detail="Fictional review only; no agent or model execution."/>
 </>}
 {scene===3&&<>
 <T x="83" y="78" size={13} weight={700}>Run Trace / example run</T><Chip x={486} y={65} w={138} color={color} label="SYNTHETIC TRACE"/>
 <Panel x={82} y={93} w={276} h={310}><InfoRows x={91} y={105} w={258} color={color} rows={[[ '00 · Workflow loaded','Revision 03 · reviewed'],['01 · Route selected','requires_review = true'],['02 · Review checkpoint','Fictional approval'],['03 · Evidence retained','Scope and metadata'],['04 · Summary available','No real execution']]} selected={t<2400?0:t<6000?1:t<9500?2:t<12200?3:4}/></Panel>
 <Panel x={370} y={93} w={256} h={310}><T x="382" y="116" color={color} weight={700} size={14}>Inspector</T>
 <T x="382" y="148" size={11} color="#a9bfcc">Workflow: service-summary</T><T x="382" y="173" size={11}>Revision: 03 · skill: triage v03</T>
 {t>=2400&&<><Chip x={382} y={191} w={230} color={color} label="true branch → human review"/><T x="382" y="236" size={11}>Alternative route: skipped</T></>}
 {t>=6000&&<><T x="382" y="262" size={11}>Memory: workflow scope</T><T x="382" y="286" size={11}>Review: sample approval</T></>}
 {t>=9500&&<><T x="382" y="313" size={11}>Evidence: source + revision ID</T><T x="382" y="335" size={11}>No prompts or tokens displayed</T></>}
 <Btn x={382} y={357} w={232} color={color} active={t>=12200} label={t>=12200?'✓ Trace reviewed':'Inspect evidence'}/></Panel>
 <FooterStrip color={color} label={t>=12200?'Trace review complete':'Explain the workflow'} detail="Fictional records only; no activity is persisted."/>
 </>}
 </Shell>
}
function ModelGraph({t,color}){const selected=t>=7750;return <g data-ai-panel="model-route-graph">
 <Panel x={82} y={151} w={544} h={207} fill="#102434"/>
 <T x="93" y="169" size={10} color="#9db6c3" weight={650}>ROUTING DECISION / POLICY REVISION 04</T>
 <Edge d="M212 220H246" color={color} on={selected} t={t}/>
 <Edge d="M370 220H403" color={color} on={selected} t={t}/>
 <Edge d="M308 247V282H403" color={color} held={true}/>
 <Node x={88} y={193} title="Request" sub="Sample telemetry" color={color} active={t>=1900}/>
 <Node x={246} y={193} title="Policy" sub="Local-only / v04" color={color} active={t>=4800}/>
 <Node x={403} y={193} title="Local Phi" sub={t>=4800?'Eligible sample':'Readiness sample'} color={color} active={selected}/>
 <Node x={403} y={280} title="External" sub="Held · no dispatch" color={color} dim/>
 <T x="320" y="273" size={10} color="#a2b3c3">blocked</T><T x="92" y="332" size={11} color={selected?color:'#9ab0be'}>{selected?'✓ Chosen path reaches local model only':'Review policy before selecting a route'}</T>
 </g>}
export function ModelFrame({t,scene}){const color='#90dcff',rail=[['▦','Router'],['⌘','Policy'],['◇','Evaluate'],['☷','Usage']]
 return <Shell name="ModelFluxQ" area={['Model Router','Policy Studio','Evaluation Workbench','Usage & Trace'][scene]} rail={rail} active={scene} color={color}>
 {scene===0&&<>
 <T x="84" y="77" size={12} weight={700}>Router / fictional request</T>
 <Typing x={82} y={91} w={350} t={t} start={1900} text="Summarize sample telemetry." color={color} label="Prompt (illustrative)"/>
 <Btn x={442} y={98} w={183} color={color} active={t>=4800} label={t>=4800?'Local-only policy ✓':'Inspect policy'}/>
 <ModelGraph t={t} color={color}/>
 <Panel x={82} y={370} w={544} h={42}><T x="94" y="386" size={12} color={color} weight={700}>{t>=11200?'✓ Policy route explained':t>=7750?'Local route selected':t>=4800?'Eligible / External held':'Review sample request'}</T><T x="94" y="402" size={10}>Readiness, scope and policy determine the safe example route.</T></Panel>
 <FooterStrip color={color} label={t>=11200?'Revision 04 · local Phi · sample':'Model routing without dispatch'} detail="No model loaded, external provider contacted, or prompt sent."/>
 </>}
 {scene===1&&<>
 <T x="84" y="77" size={13} weight={700}>Policy Studio / revision 04</T><Chip x={486} y={65} w={138} color={color} label="LOCAL ONLY"/>
 <Panel x={82} y={93} w={275} h={309}><InfoRows x={92} y={106} w={255} color={color} rows={[[ 'Revision 04','Local-only routing'],['Local Phi','Readiness: sample eligible'],['External providers','Held · no dispatch'],['Paid fallback','Disabled'],['Review','Fictional policy evidence']]} selected={t<2200?0:t<5350?1:t<8500?2:t<11500?3:4}/></Panel>
 <Panel x={369} y={93} w={257} h={309}><T x={383} y={118} weight={700} size={14} color={color}>Policy decision</T><T x={383} y={147} size={11}>Requested task: summary</T>
 {t>=2200&&<><Chip x={383} y={164} w={228} color={color} label="LOCAL · eligible example"/><T x={383} y={210} size={11}>No readiness call performed.</T></>}
 {t>=5350&&<><Chip x={383} y={226} w={228} color="#f1d397" label="EXTERNAL · HELD"/><T x={383} y={271} size={11}>Reason: local-only sample policy</T><T x={383} y={291} size={11}>No provider dispatch or cost claim.</T></>}
 {t>=8500&&<T x={383} y={322} size={11}>Fallback: none · credentials: none</T>}
 <Btn x={382} y={354} w={231} color={color} active={t>=11500} label={t>=11500?'✓ Sample policy reviewed':'Review revision'}/></Panel>
 <FooterStrip color={color} label={t>=11500?'Review complete':'Inspect route eligibility'} detail="No policy or external account is modified."/>
 </>}
 {scene===2&&<>
 <T x="84" y="77" size={13} weight={700}>Workbench / synthetic dataset</T>
 <Panel x={82} y={93} w={544} h={152}><T x="94" y="114" size={12} color={color} weight={700}>Dataset / sample-telemetry</T><Chip x={479} y={101} w={135} color={color} label={t>=2100?'VERSION 02':'VERSION SELECT'} active={t>=2100}/>
 <T x="94" y="144" size={11}>2 fictional cases · no private data</T>
 {t>=2100&&<><T x="94" y="169" size={11}>Criterion A · summarize service status</T><T x="94" y="192" size={11}>Criterion B · explain route constraints</T></>}
 {t>=4900&&<Chip x={413} y={198} w={201} color={color} label="LOCAL PHI · sample route"/>}</Panel>
 <Panel x={82} y={255} w={544} h={151}><T x="94" y="277" size={12} color={color} weight={700}>Evaluation review</T>
 <g data-ai-panel="sample-consent"><rect x="107" y="298" width="21" height="21" rx="4" fill={t>=8000?color:'#172c3b'} stroke={color}/>{t>=8000&&<T x={117.5} y={314} size={16} anchor="middle" weight={750} color="#10202d">✓</T>}<T x="141" y="312" size={11.5}>Consent to fictional comparison</T></g>
 {t>=11600?<><T x="94" y="347" size={11}>Case A · sample criterion · example evidence</T><T x="94" y="367" size={11}>Case B · sample criterion · example evidence</T><T x="94" y="390" size={10} color={color}>Illustration only, not a quality score or live benchmark.</T></>:<Btn x={412} y={355} w={202} color={color} active={t>=8000} label={t>=8000?'View sample comparison':'Consent required'}/>}</Panel>
 <FooterStrip color={color} label={t>=11600?'Illustrative comparison reviewed':'Consent and provenance'} detail="No actual evaluation, dataset execution or inference."/>
 </>}
 {scene===3&&<>
 <T x="84" y="77" size={13} weight={700}>Usage &amp; quotas / sample dashboard</T><Chip x={484} y={65} w={140} color={color} label="FICTIONAL DATA"/>
 <Panel x={82} y={93} w={318} h={151}><T x="94" y="116" color={color} weight={700} size={13}>Sample request units</T><T x="94" y="149" size={25} weight={750} color="#e8f8fc">{t>=2200?'72 / 100':'— / 100'}</T><rect x="94" y="163" width="291" height="12" rx="6" fill="#334757"/><rect x="94" y="163" width={291*.72*clamp((t-2200)/1450)} height="12" rx="6" fill={color}/><path d="M298 160V179" stroke="#f0d297" strokeDasharray="3 3" strokeWidth="2"/><T x="94" y="194" size={10}>Sample warning threshold 70%</T>{t>=2200&&<Chip x={94} y={205} w={171} color="#f1d397" label="WARNING · sample"/>}</Panel>
 <Panel x={412} y={93} w={214} h={151}><T x="425" y="116" size={13} weight={700} color={color}>Provider scope</T><T x="425" y="148" size={11}>Local · sample counter</T><T x="425" y="175" size={11}>External · held</T><T x="425" y="198" size={11}>Paid fallback · off</T><T x="425" y="223" size={10} color="#9ab4c1">No billing or real usage</T></Panel>
 <Panel x={82} y={255} w={544} h={151}><T x="94" y="276" color={color} size={12} weight={700}>Trace inspector</T>
 <InfoRows x={93} y={285} w={306} color={color} rows={[[ 'Route #sample-04','Local Phi · policy v04'],['External path','Held · no dispatch']]} selected={t>=5500?0:-1}/>
 {t>=8700&&<><T x="412" y="306" size={11} color="#f1d397" weight={700}>Threshold alert</T><T x="412" y="326" size={10}>Review sample budget</T><T x="412" y="345" size={10}>No paid fallback</T></>}
 {t>=11900&&<Chip x={412} y={365} w={202} color={color} label="✓ Sample reviewed"/>}</Panel>
 <FooterStrip color={color} label={t>=11900?'Trace provenance reviewed':'Usage visibility'} detail="Synthetic figures; no real provider billing or measured quality."/>
 </>}
 </Shell>
}
