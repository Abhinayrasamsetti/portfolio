import {useEffect,useId,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import './guided-product-demo.css'
import {AgentFrame,ModelFrame,agentScenes,modelScenes} from './GuidedAIFrames.jsx'

const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
const scenes={
 agenthiveq:agentScenes,
 modelfluxq:modelScenes,
 architecture:[
  {name:'Draw architecture',subtitle:'Drag, drop and connect',duration:15300,
   steps:[[0,'Start with a blank canvas','A flying guide cursor opens the icon library.'],[2400,'Place components','Drag a customer, gateway, API and database onto the canvas.'],[9050,'Connect the system','Use the connector tool and free-form attachment points to trace paths.'],[13600,'Architecture complete','Edit labels, arrange components or save the native board.']],
   points:[[0,620,-20],[720,216,29],[1050,216,29],[1450,105,87],[1700,105,87],[2200,164,154],[2500,164,154],[2850,216,29],[3200,105,130],[3800,391,154],[4050,391,154],[4350,216,29],[4750,105,173],[5350,391,282],[5600,391,282],[5900,216,29],[6350,105,215],[7000,164,282],[7400,164,282],[8100,32,159],[8400,32,159],[8750,232,154],[9900,319,154],[10400,394,198],[11500,394,242],[12000,319,284],[13200,232,284],[13800,534,432],[15300,534,432]],
   clicks:[720,1450,2200,2850,3200,3800,4350,4750,5350,5900,6350,7000,8100,8750,9900,10400,11500,12000,13200]},
  {name:'AI-guided design',subtitle:'Prompt, clarify, apply',duration:16200,
   steps:[[0,'Open Mint AI Assist','Illustrative Gemini-guided workflow (mock response; live AI is not enabled).'],[1550,'Describe the use case','Type an online order architecture request, then ask for a draft.'],[6300,'AI clarifies the design','The assistant recommends an asynchronous worker and asks for confirmation.'],[9400,'Review editable draft','Accept the suggested component. Nothing reaches the canvas yet.'],[12900,'Create the editable page','Apply the draft and inspect or modify the generated components.']],
   points:[[0,622,-18],[850,549,29],[1400,549,29],[1700,244,134],[2200,244,134],[4350,244,134],[5000,350,206],[5300,350,206],[6900,447,281],[7300,447,281],[8450,350,322],[8850,350,322],[10600,421,351],[11100,421,351],[12100,421,351],[12650,536,428],[16200,536,428]],
   clicks:[850,1700,5000,8450,10600]},
  {name:'Animate & present',subtitle:'Flow, timeline and export',duration:15000,
   steps:[[0,'Select a connector','The cursor opens flow animation for an existing connection.'],[3400,'Choose a motion style','Select a mint pulse and define its direction.'],[5400,'Play the request journey','Colored pulses trace the request, data and event paths.'],[10000,'Export the presentation','Choose animated SVG or offline HTML playback.'],[12800,'Ready to share','The animation is explanatory, not live network traffic.']],
   points:[[0,634,-14],[900,273,154],[1300,273,154],[2100,281,210],[2550,281,210],[3300,470,143],[3750,470,143],[4500,461,215],[4900,461,215],[5500,393,32],[6000,393,32],[9500,393,32],[10200,34,29],[10600,34,29],[11200,150,184],[11600,150,184],[12400,150,224],[12800,150,224],[15000,525,432]],
   clicks:[900,2100,3300,4500,5500,10200,11200,12400]},
  {name:'Free-form control',subtitle:'Anchors, independent arrows, menus',duration:12300,
   steps:[[0,'Choose an exact attachment point','Move the connector endpoint anywhere along a component rather than only predefined ports.'],[3500,'Draw an independent arrow','Place and move the whole arrow without attaching it to nodes.'],[7400,'Navigate familiar nested menus','Hover a menu to reveal contextual actions and use searchable board emoji.'],[10500,'Save the editable result','Changes are local until exported or shared.']],
   points:[[0,620,-20],[900,232,154],[1800,232,130],[3000,232,130],[4000,480,350],[5400,520,310],[6500,520,310],[7400,180,29],[8700,270,88],[9700,272,104],[11000,530,432],[12300,530,432]],clicks:[900,3500,7400,10500]}
 ],
 atlas:[
  {name:'Detect & correlate',subtitle:'Signals into one issue',duration:14400,
   steps:[[0,'Observe a service failure','An illustrative error spike appears in the Order Service.'],[2500,'Inspect operational signals','The guide cursor selects the HTTP error alert.'],[6700,'Correlate related evidence','Atlas groups sample events by service identity, KPI family and time window; dependent health stays separately evidenced.'],[11000,'Open the ranked issue','Review the correlated parent and dependent sample signals; related tickets must not close automatically.']],
   points:[[0,630,-18],[900,440,110],[1600,440,110],[2800,204,205],[3100,204,205],[5200,204,205],[6500,471,172],[7050,471,172],[9800,471,172],[10800,460,324],[11300,460,324],[14400,460,324]],clicks:[2800,6500,10800]},
  {name:'Assist & approve',subtitle:'Recommendations with human control',duration:16300,
   steps:[[0,'Investigate the incident','Review telemetry and affected workload context.'],[2300,'Ask Atlas Assist','Core Orchestrator routes intent to the relevant skill contracts; Model Gateway selects the local model.'],[7300,'Review the recommendation','The operator sees the evidence and selects a constrained action.'],[10000,'Human approval gate','An authorized administrator reviews and approves the action with passkey verification.'],[12600,'Recovery requested','A simulated action is accepted. No real infrastructure command is executed.']],
   points:[[0,628,-15],[850,525,29],[2300,538,29],[2700,538,29],[3700,343,147],[4100,343,147],[5700,419,212],[6200,419,212],[7350,389,320],[7900,389,320],[9850,448,352],[10400,448,352],[12500,448,352],[16300,526,426]],clicks:[2300,3700,5700,7350,9850]},
  {name:'Verify & close',subtitle:'Fresh evidence and audit',duration:14500,
   steps:[[0,'Check recovery status','The action completes, but the incident remains open until health is verified.'],[3800,'Inspect fresh health evidence','The simulated service error rate falls and replica health returns.'],[6500,'Verify before closure','The operator reviews fresh independent sample checks for the parent and affected components.'],[10900,'Audit and close','The simulated incident closes only after every affected sample check is healthy; retain the reviewable audit history.']],
   points:[[0,630,-20],[900,438,110],[1600,438,110],[2800,205,207],[3300,205,207],[6000,205,207],[6600,448,324],[7100,448,324],[9900,448,324],[10600,491,389],[11200,491,389],[14500,525,429]],clicks:[2800,6600,10600]},
  {name:'Route & govern',subtitle:'Agents, connectors, roles',duration:14400,
   steps:[[0,'Interpret the user intent','Core Orchestrator selects relevant skill contracts from role-scoped contracts.'],[3300,'Choose the approved model','Model Gateway selects the local Ollama route; it is not responsible for selecting agents.'],[6500,'Inspect connector and ticket boundaries','MCP Hub connector access is scoped; ServiceNow Incident Tickets synchronization is not configured.'],[10500,'Review roles and issue history','Engineer, Admin, Super Admin and integration-user scopes remain separate. Filter current and historical issues.']],
   points:[[0,630,-20],[1200,180,131],[2800,180,131],[3500,470,131],[6000,470,131],[6800,180,269],[9000,180,269],[10600,480,270],[13200,480,270],[14400,530,430]],clicks:[1200,3500,6800,10600]}
 ]
}
function pointAt(points,t){let i=1;while(i<points.length&&t>points[i][0])i++;if(i===points.length)return points.at(-1).slice(1);const a=points[i-1],b=points[i],f=clamp((t-a[0])/(b[0]-a[0]||1)),u=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;return [a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]}
function Cursor({scene,t,id}){const [x,y]=pointAt(scene.points,t);const click=scene.clicks.find(v=>t>=v&&t-v<600);return <g data-guide-cursor="true" aria-hidden="true">
 { [180,120,60].map((delay,i)=>{const q=pointAt(scene.points,Math.max(0,t-delay));return <circle key={delay} cx={q[0]+4} cy={q[1]+6} r={2+i} fill="#53d9b3" opacity={.13+i*.12}/>}) }
 {click!==undefined&&<g data-click-ripple="true" fill="none" stroke="#0fbf93" strokeWidth="2.5" opacity={1-(t-click)/600}><circle cx={x+2} cy={y+2} r={7+22*(t-click)/600}/><circle cx={x+2} cy={y+2} r={4+12*(t-click)/600}/></g>}
 <g transform={`translate(${x} ${y})`} filter={`url(#${id}-cursor-shadow)`}><path d="M0 0L0 25L7 19L13 29L19 25L13 15L24 15Z" fill="#143047" stroke="#fff" strokeWidth="2" strokeLinejoin="round"/></g>
 </g>}
const archNodes=[
 {x:100,y:112,w:132,h:84,title:'Customers',sub:'HTTPS',color:'#167ad4',icon:'M-11 0a11 11 0 1 1 22 0a11 11 0 1 1-22 0M-19 29q0-13 19-13t19 13'},
 {x:319,y:112,w:150,h:84,title:'API gateway',sub:'Edge service',color:'#176bbd',icon:'M-17 -8H17V17H-17ZM-12-1H12M-12 6H12M0 17V26M-7 26H7'},
 {x:319,y:242,w:150,h:84,title:'Order API',sub:'Microservice',color:'#6b54c6',icon:'M-9-5l-12 12 12 12M9-5L21 7 9 19M4-10l-8 34'},
 {x:100,y:242,w:132,h:84,title:'PostgreSQL',sub:'Data tier',color:'#15856c',icon:'M-17-3c0-9 34-9 34 0v24c0 9-34 9-34 0zM-17-3c0 9 34 9 34 0M-17 9c0 9 34 9 34 0'},
 {x:319,y:363,w:150,h:70,title:'Event worker',sub:'Async queue',color:'#9257ba',icon:'M-18-5H18V5H-18ZM-18 11H18V21H-18ZM-11 0H-7M-11 16H-7'}
]
const edgePaths=[
 ['M232 154H319',276,143,'HTTPS'],['M394 196V242',407,223,'REST'],['M319 284H232',274,273,'SQL'],['M394 326V363',407,349,'EVENTS']
]
function ArchNode({n,opacity=1,selected=false}){return <g opacity={opacity} transform={`translate(${n.x} ${n.y})`} className="guide-node">
 <rect width={n.w} height={n.h} rx="12" fill="#fff" stroke={selected?'#4c85f4':'#c5d4e8'} strokeWidth={selected?2.5:1.5}/>
 <rect x={n.w/2-17} y="7" width="34" height="34" rx="8" fill={n.color+'14'}/>
 <path d={n.icon} transform={`translate(${n.w/2} 22) scale(.66)`} fill="none" stroke={n.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
 <text x={n.w/2} y={n.h===70?52:57} textAnchor="middle" fontSize="16" fontWeight="700" fill="#172b4d">{n.title}</text>
 <text x={n.w/2} y={n.h===70?65:74} textAnchor="middle" fontSize="12" fill="#60748d">{n.sub}</text>
 {selected&&<><rect x="-5" y="-5" width={n.w+10} height={n.h+10} rx="13" stroke="#538bfb" fill="none" strokeDasharray="6 4"/>{[[0,n.h/2],[n.w,n.h/2],[n.w/2,0],[n.w/2,n.h]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="3.8" fill="#4b80f2" stroke="#fff" strokeWidth="1.8"/>)}</>}
 </g>}
function Button({x,y,w,label,active=false,dark=false,h=32}){return <g><rect x={x} y={y} width={w} height={h} rx="7" fill={active?'#3e63df':dark?'#233d52':'#fff'} stroke={active?'#3e63df':dark?'#49647a':'#c9d8e8'}/><text x={x+w/2} y={y+h/2+4.6} textAnchor="middle" fill={active?'#fff':dark?'#d6e8f4':'#243b5b'} fontSize="13" fontWeight="650">{label}</text></g>}
function ArchFrame({t,scene,id}){const ai=scene===1,motion=scene===2,manual=scene===0,precision=scene===3
 const times=manual?[2200,3800,5350,7000,1e6]:ai?[11200,11500,11800,12100,12400]:[0,0,0,0,0]
 const conTimes=manual?[8900,10400,12100,1e6]:ai?[11800,12100,12400,12700]:[0,0,0,0]
 const toolActive=manual&&t>7900?'connect':manual?'icons':'select'
 const palette=manual&&[[720,1800],[2850,3350],[4350,4850],[5900,6450]].some(([a,b])=>t>=a&&t<=b)
 const aiPanel=ai&&t>=850&&t<11100, aiDraft=t>=8900,aiGuide=t>=6000,flowPanel=motion&&t>=2100&&t<5500,exportPanel=motion&&t>=10200&&t<12800
 const prompt='Design an order service with customers, API gateway, PostgreSQL and event processing.'
 const typed=prompt.slice(0,Math.floor(clamp((t-1900)/2350)*prompt.length)),wrap=prompt.lastIndexOf(' ',49)
 return <>
 <rect width="640" height="470" rx="15" fill="#f4f8ff"/>
 <rect x="55" y="58" width="585" height="412" fill={`url(#${id}-grid)`}/>
 <rect x="0" y="0" width="640" height="58" fill="#fff"/><path d="M0 58H640" stroke="#d7e4f2"/>
 <Button x={10} y={13} w={51} label="File" active={exportPanel}/><text x="72" y="34" fontSize="17" fontWeight="750" fill="#1c335b">DiagramMint</text>
 <Button x={180} y={13} w={73} label="Icons" active={palette}/><Button x={263} y={13} w={84} label="Templates"/><Button x={355} y={13} w={75} label="Motion" active={motion&&t>=5500&&t<10200}/><Button x={506} y={13} w={121} label="✦ Mint AI Assist" active={aiPanel}/>
 <rect x="10" y="76" width="43" height="277" rx="10" fill="#fff" stroke="#d6e0ef"/>
 {['↖','▧','⤴','T','▣','▧','↶'].map((ch,i)=><g key={i}><rect x="15" y={81+i*38} width="33" height="33" rx="7" fill={(i===2&&toolActive==='connect'||i===1&&toolActive==='icons')?'#e2ebff':'transparent'}/><text x="31.5" y={103+i*38} textAnchor="middle" fontSize="21" fontWeight="650" fill={(i===2&&toolActive==='connect'||i===1&&toolActive==='icons')?'#315bdd':'#5f7691'}>{ch}</text></g>)}
 <text x="70" y="83" fill="#7387a1" fontSize="12.5" fontWeight="600">Order processing / {ai?'AI design draft':'System architecture'}</text>
 {edgePaths.map(([d,x,y,label],i)=>{const f=clamp((t-conTimes[i])/750);return f>0?<g key={d}><path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={1-f} stroke="#5277a9" strokeWidth="2.5" fill="none" markerEnd={f>=.98?`url(#${id}-arrow)`:undefined}/>{f>=.98&&<text x={x} y={y} fontSize="11.5" fill="#557091" textAnchor={i%2?'start':'middle'} fontWeight="650">{label}</text>}{motion&&t>=5400&&t<10200&&<path d={d} fill="none" stroke={i===3?'#9e65e6':'#00b48e'} strokeWidth="4.5" strokeLinecap="round" strokeDasharray="8 15" strokeDashoffset={-(t-5400)*.035-i*8}/>}</g>:null})}
 {archNodes.map((n,i)=>t>=times[i]?<ArchNode key={n.title} n={n} opacity={clamp((t-times[i])/300+.18)} selected={manual&&i===2&&t>7900&&t<13600}/>:null)}
 {precision&&<g data-guide-panel="precision"><path d="M232 154 L270 130 H319" fill="none" stroke="#0ca88b" strokeWidth="3.4" markerEnd={`url(#${id}-arrow)`}/><circle cx="232" cy={t>=1700?130:154} r="6" fill="#0bb58a" stroke="#fff" strokeWidth="2"/><circle cx="319" cy="130" r="6" fill="#0bb58a" stroke="#fff" strokeWidth="2"/>{t>=3500&&<g><path d={t>5200?'M480 314H584':'M480 355H584'} stroke="#8053c9" strokeWidth="4" fill="none" markerEnd={`url(#${id}-arrow)`}/><text x="535" y={t>5200?300:341} textAnchor="middle" fill="#8053c9" fontSize="12">Free arrow</text></g>}{t>=7400&&t<10500&&<g><rect x="175" y="60" width="155" height="118" rx="9" fill="#fff" stroke="#b8d3dc"/>{['Arrange     ›','Style     ›','Lock     '].map((a,i)=><text key={a} x="190" y={84+i*30} fontSize="13" fill="#24475a">{a}</text>)}<rect x="330" y="66" width="164" height="100" rx="9" fill="#fff" stroke="#b8d3dc"/>{['Bring to front','Send backward','Align center'].map((a,i)=><text key={a} x="345" y={88+i*30} fontSize="12" fill="#24475a">{a}</text>)}</g>}</g>}
 {palette&&<g><rect x="58" y="70" width="155" height="180" rx="10" fill="#fff" stroke="#b9ccea"/><text x="70" y="89" fontSize="12.5" fill="#1c345a" fontWeight="700">ICON LIBRARY</text>{['Customer','Gateway','API service','Database'].map((name,i)=><g key={name}><rect x="67" y={96+i*36} width="137" height="29" rx="6" fill={i===Math.floor(t/2000)%4?'#e8efff':'#f5f8fd'}/><text x="80" y={115+i*36} fontSize="12" fill="#355580">＋ {name}</text></g>)}</g>}
 {flowPanel&&<g data-guide-panel="flow"><rect x="220" y="167" width="305" height="114" rx="12" fill="#fff" stroke="#9eb7dc" strokeWidth="1.6"/><text x="235" y="191" fontSize="15" fontWeight="700" fill="#253c5e">Flow animation</text><text x="235" y="216" fontSize="12" fill="#56708c">Pulse · forward · loop</text>{['#12b689','#3973e9','#9965de','#e9a044'].map((c,i)=><circle key={c} cx={363+i*30} cy="214" r="10" fill={c} stroke={i===0?'#123f50':'#fff'} strokeWidth={i===0?2:1}/>)}<Button x={350} y={240} w={160} label="Apply motion" active/></g>}
 {exportPanel&&<g data-guide-panel="export"><rect x="10" y="59" width="215" height="191" rx="11" fill="#fff" stroke="#bacde8"/><text x="24" y="82" fill="#223f63" fontSize="14" fontWeight="700">File / Export</text>{['Save .arch','Export SVG','Export animated SVG','Export animation HTML'].map((a,i)=><g key={a}><rect x="19" y={91+i*36} width="198" height="30" rx="6" fill={i===3?'#dbe8ff':'#f6f9fe'}/><text x="31" y={111+i*36} fontSize="13" fill="#2b4b72">{a}</text></g>)}</g>}
 {aiPanel&&<g data-guide-panel="assistant">
 <rect x="0" y="58" width="640" height="412" fill="#263b615f"/>
 <rect x="71" y="69" width="507" height="353" rx="15" fill="#fff" stroke="#d8e1f0" strokeWidth="1.4"/>
 <text x="92" y="96" fontSize="18" fill="#172b4d" fontWeight="750">✦ Mint AI Assist</text><text x="92" y="116" fontSize="12" fill="#647896">Gemini-guided scenario · illustrative mock</text>
 <rect x="91" y="127" width="466" height="55" rx="8" fill="#f2f5fb" stroke="#cedbed"/>
 <text x="103" y="147" fontSize="13" fontWeight="600" fill="#263d62">{typed.slice(0,wrap)}</text><text x="103" y="166" fontSize="13" fontWeight="600" fill="#263d62">{typed.slice(wrap+1)}</text>
 <Button x={232} y={190} w={245} label={t>=5000&&t<6000?'Thinking…':'Draft architecture'} active/>
 {aiGuide&&<g><rect x="91" y="236" width="466" height="72" rx="8" fill="#edf6ff" stroke="#c9dcf8"/><text x="104" y="256" fontSize="13" fontWeight="700" fill="#2b56a1">{aiDraft?'✓ Draft prepared: 5 components':'AI guide • Clarify the flow'}</text><text x="104" y="276" fontSize="12.4" fill="#405d85">{aiDraft?'Gateway → API → database + async worker':'Would you like an async queue for order events?'}</text><text x="104" y="294" fontSize="12" fill="#5b7492">{aiDraft?'Review before applying to the board.':'This separates background processing from requests.'}</text></g>}
 {aiGuide&&!aiDraft&&<Button x={229} y={311} w={241} label="Add queue + worker" active/>}
 {aiDraft&&<g><rect x="104" y="315" width="204" height="42" rx="7" fill="#edf4ff" stroke="#c8daf5"/><text x="206" y="333" fontSize="12" fill="#25467c" textAnchor="middle">Client → Gateway → API</text><text x="206" y="347" fontSize="11" fill="#607896" textAnchor="middle">Database + worker</text><Button x={321} y={320} w={224} label="Create editable page" active/></g>}
 <text x="93" y="399" fontSize="11.5" fill="#7689a2">Human review required · no external request in this demo</text>
 </g>}
 {manual&&t>=13600&&<g><rect x="172" y="421" width="389" height="35" rx="8" fill="#dff7ed" stroke="#9ad5bf"/><text x="366" y="443" textAnchor="middle" fontSize="13" fill="#127457" fontWeight="700">✓ Architecture drawn · four editable components</text></g>}
 {ai&&t>=12700&&<g><rect x="68" y="431" width="247" height="25" rx="6" fill="#dff7ed"/><text x="191" y="447" textAnchor="middle" fontSize="12" fill="#127457" fontWeight="700">✓ Draft applied · editable nodes</text></g>}
 {motion&&t>=12800&&<g><rect x="176" y="421" width="387" height="35" rx="8" fill="#dff7ed" stroke="#9ad5bf"/><text x="369" y="443" textAnchor="middle" fontSize="13" fill="#127457" fontWeight="700">✓ Animation HTML ready to share</text></g>}
 </>
}
function Metric({x,y,w,label,value,accent='#74ebd1'}){return <g><rect x={x} y={y} width={w} height="76" rx="9" fill="#142b3c" stroke="#334d64"/><text x={x+12} y={y+22} fontSize="12" fill="#a9c2d4">{label}</text><text x={x+12} y={y+53} fontSize="25" fontWeight="750" fill={accent}>{value}</text></g>}
function AtlasFrame({t,scene,id}){const detect=scene===0,assist=scene===1,verify=scene===2
 const fault=detect?t>800:!verify||t<3500;const correlated=detect?t>6100:true
 const detail=detect&&t>=10800,ai=assist&&t>=2300&&t<9600,approve=assist&&t>=9600&&t<12500,verifyPanel=verify&&t>=6500&&t<10000,closed=verify&&t>=10600
 if(scene===3)return <><rect width="640" height="470" rx="15" fill="#0d1927"/><rect width="640" height="56" fill="#152b3c"/><text x="22" y="35" fill="#e1faf5" fontSize="20" fontWeight="750">Atlas · Route &amp; govern</text><text x="22" y="83" fill="#adc9d6" fontSize="12">ILLUSTRATED GOVERNANCE WORKFLOW</text>{[['Core Orchestrator','Role-scoped skill contracts','Intent → triage / analysis / resolution'],['Model Gateway','Model selection via LLM adapter','Optional local Ollama'],['MCP Hub','Scoped connector access','Incident Tickets: not configured'],['Super Admin &amp; Issues','Role-separated controls','Active / historical / time filters']].map(([h,sub,desc],i)=>{const x=22+(i%2)*303,y=100+Math.floor(i/2)*138,active=Math.min(3,Math.floor(t/3500))===i;return <g key={h}><rect x={x} y={y} width="289" height="120" rx="12" fill={active?'#214b49':'#152b3c'} stroke={active?'#75e7cc':'#36516a'} strokeWidth="2"/><text x={x+15} y={y+29} fill="#e1faf5" fontSize="16" fontWeight="750">{h.replace('&amp;','&')}</text><text x={x+15} y={y+56} fill="#adcfdb" fontSize="12.5">{sub}</text><text x={x+15} y={y+86} fill="#85efcf" fontSize="11.5">{desc}</text></g>})}<rect x="22" y="391" width="592" height="49" rx="10" fill="#193e43"/><text x="320" y="421" textAnchor="middle" fill="#aaf9dc" fontSize="14" fontWeight="750">No live tool call or ticket write in this public walkthrough</text></>
 return <>
 <rect width="640" height="470" rx="15" fill="#0d1927"/>
 <rect width="640" height="56" fill="#152b3c"/><path d="M0 56H640" stroke="#36516a"/>
 <text x="17" y="34" fontSize="21" fontWeight="750" fill="#ecf9f8">Atlas</text><text x="77" y="32" fontSize="11.5" fill="#9cbacc">OPERATIONS</text><Button x={346} y={12} w={122} label="Issues" dark active={detect||verify}/><Button x={478} y={12} w={150} label="✦ Atlas Assist" dark active={assist}/>
 <rect x="11" y="66" width="58" height="368" rx="9" fill="#152b3c" stroke="#344a61"/>{['▦','◎','▤','↗','☷','⚙'].map((ch,i)=><text key={i} x="40" y={98+i*52} textAnchor="middle" fontSize="22" fill={i===1?'#8bf6d9':'#93adc0'}>{ch}</text>)}
 <text x="85" y="86" fill="#bfd6df" fontSize="12" fontWeight="650">ORDER SERVICE / SAMPLE TELEMETRY</text>
 <Metric x={85} y={96} w={168} label="HTTP error rate" value={fault?'12.8%':'0.2%'} accent={fault?'#ff9299':'#85efcf'}/><Metric x={263} y={96} w={165} label="Ready replicas" value={fault?'1 / 2':'2 / 2'}/><Metric x={438} y={96} w={188} label="Incident state" value={closed?'Closed':fault?'Open':'Review'} accent={closed?'#85efcf':'#ffd58b'}/>
 <rect x="85" y="185" width="541" height="91" rx="10" fill="#132638" stroke="#345069"/>
 <text x="99" y="207" fontSize="13" fontWeight="650" fill="#d8eaf0">HTTP telemetry</text>
 {[0,1,2].map(i=><path key={i} d={`M99 ${222+i*19}H610`} stroke="#284259" strokeWidth="1"/>)}
 <path d={fault?'M100 258L148 251L196 255L244 251L280 248L304 215L328 208L352 222L380 204L409 214L438 206L466 217L494 203L522 210L550 204L610 212':'M100 217L148 208L196 220L244 215L280 209L304 216L328 245L352 258L380 252L409 256L438 251L466 256L494 254L522 255L550 253L610 254'} fill="none" stroke={fault?'#fd9294':'#73efd0'} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
 {fault&&<circle cx="609" cy="212" r="5" fill="#fd9294"/>}
 <rect x="85" y="286" width="541" height="118" rx="10" fill="#142b3c" stroke="#345069"/>
 <text x="100" y="308" fontSize="14" fontWeight="750" fill="#e1f2f5">{correlated?'Correlated incident':'Signal inbox'}</text>
 {[[fault?'HTTP 5xx burst':'HTTP health restored','Order Service'],[fault?'Replica not ready':'2 of 2 replicas ready','Kubernetes'],[closed?'Verification recorded':fault?'Service impact detected':'Fresh health evidence','Telemetry']].map(([a,b],i)=><g key={i}><rect x="96" y={316+i*27} width="518" height="23" rx="5" fill={i===0?'#203f51':'#192f41'}/><circle cx="110" cy={327+i*27} r="4" fill={fault?'#ffad98':'#79ebcc'}/><text x="123" y={332+i*27} fontSize="12" fill="#d9edf1">{a}</text><text x="600" y={332+i*27} textAnchor="end" fontSize="11" fill="#91b1c7">{b}</text></g>)}
 {detail&&<g data-guide-panel="incident"><rect x="232" y="205" width="368" height="185" rx="13" fill="#1d3b50" stroke="#6586a0" strokeWidth="1.7"/><text x="248" y="230" fontSize="18" fontWeight="750" fill="#ebf9fc">INC-042 · Order Service</text><text x="248" y="251" fill="#9fbed2" fontSize="13">3 correlated signals · priority review</text><text x="248" y="278" fontSize="13" fill="#e0f0f4">Affected workload: order-api</text><text x="248" y="300" fontSize="13" fill="#b7d2df">Evidence: HTTP errors + replica health</text><Button x={258} y={327} w={319} label="Review incident evidence" active dark/></g>}
 {ai&&<g data-guide-panel="atlas-assist"><rect x="76" y="63" width="554" height="348" rx="15" fill="#152b3c" stroke="#4c738a" strokeWidth="1.8"/><text x="96" y="91" fontSize="19" fontWeight="750" fill="#e1faf5">✦ Atlas Assist</text><text x="96" y="112" fontSize="12" fill="#a0bdcc">Core Orchestrator · Model Gateway · local-model advisory</text>
 <rect x="96" y="124" width="513" height="46" rx="8" fill="#253f53"/><text x="110" y="152" fontSize="14" fill="#e1f1f5">{'Why is Order Service failing?'.slice(0,Math.floor(clamp((t-3400)/1400)*29))}</text>
 <Button x={307} y={181} w={237} label={t>5700?'Analyze evidence':'Ask Atlas Assist'} dark active/>
 {t>=6100&&<g><rect x="96" y="228" width="513" height="98" rx="9" fill="#193e43" stroke="#407972"/><text x="111" y="251" fontSize="14" fontWeight="700" fill="#a2efd8">Triage → Correlation → Resolution</text><text x="111" y="273" fontSize="13" fill="#d1e9e7">Skill contracts: unhealthy replica + HTTP errors.</text><text x="111" y="294" fontSize="13" fill="#d1e9e7">MCP tool boundary · reviewed recovery · verify after.</text><text x="111" y="313" fontSize="11" fill="#9dbed0">Advisory only · human approval required</text></g>}
 {t>=6900&&<Button x={235} y={338} w={312} label="Review recommended action" dark active/>}</g>}
 {approve&&<g data-guide-panel="approval"><rect x="143" y="141" width="450" height="248" rx="14" fill="#20394d" stroke="#7193ab" strokeWidth="1.8"/><text x="163" y="172" fontSize="18" fontWeight="750" fill="#eef8fc">Human approval gate</text><text x="163" y="200" fontSize="13" fill="#bbd0de">Action: scoped recovery runbook</text><text x="163" y="225" fontSize="13" fill="#bbd0de">Role: Administrator · step-up passkey</text><rect x="163" y="246" width="411" height="46" rx="7" fill="#162b3b"/><text x="178" y="275" fontSize="13" fill="#ffd397">✓ Review evidence before approval</text><Button x={200} y={331} w={365} h={38} label="Approve (simulated passkey)" dark active/></g>}
 {verifyPanel&&<g data-guide-panel="verification"><rect x="217" y="192" width="385" height="192" rx="14" fill="#1b3b46" stroke="#559a8d" strokeWidth="1.8"/><text x="236" y="219" fontSize="17" fontWeight="750" fill="#b0f4de">Recovery verification</text>{['✓ Fresh HTTP error rate improved','✓ 2 / 2 workload replicas ready','✓ Health check observed after action'].map((r,i)=><text key={r} x="236" y={248+i*27} fill="#d1f0e8" fontSize="13">{r}</text>)}<Button x={247} y={332} w={329} label="Verify incident recovery" active dark/></g>}
 {(assist&&t>=12500||closed)&&<g><rect x="98" y="420" width="523" height="33" rx="8" fill="#205148" stroke="#579887"/><text x="359" y="441" fontSize="13" fontWeight="700" textAnchor="middle" fill="#aaf9dc">{closed?'✓ Incident closed · verification and audit recorded':'✓ Recovery approved · awaiting fresh health evidence'}</text></g>}
 </>
}
function Board({variant,index,t,scene}){const id=useId().replace(/[^a-z0-9]/gi,'');return <svg className="guide-svg" viewBox="0 0 640 470" role="img" aria-label={variant==='architecture'?'Illustrated architecture editor with animated cursor and guided design actions':variant==='atlas'?'Illustrated Atlas operations dashboard with sample incidents and guided recovery':variant==='agenthiveq'?'Illustrated AgentHiveQ workflow creation, skill review, typed route, human checkpoint and trace':'Illustrated ModelFluxQ route selection, policy review, consent and fictional usage'}>
 <defs><pattern id={id+'-grid'} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="#d9e5f1" fill="none" strokeWidth=".7"/></pattern><marker id={id+'-arrow'} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#5277a9"/></marker><filter id={id+'-cursor-shadow'} x="-80%" y="-80%" width="260%" height="260%"><feDropShadow dx="2" dy="3" stdDeviation="2.2" floodColor="#163b65" floodOpacity=".35"/></filter></defs>
 {variant==='architecture'?<ArchFrame scene={index} t={t} id={id}/>:variant==='atlas'?<AtlasFrame scene={index} t={t} id={id}/>:variant==='agenthiveq'?<AgentFrame scene={index} t={t}/>:<ModelFrame scene={index} t={t}/>}
 <Cursor scene={scene} t={t} id={id}/>
 </svg>}
export default function GuidedProductDemo({variant='architecture',productName='DiagramMint'}) {
 const list=scenes[variant],section=useRef(null),clock=useRef({index:0,t:0})
 const [frame,setFrame]=useState({index:0,t:0}),[visible,setVisible]=useState(false),[globalPaused,setGlobalPaused]=useState(()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='paused')
 const [paused,setPaused]=useState(false),[expanded,setExpanded]=useState(false),[pageVisible,setPageVisible]=useState(()=>document.visibilityState==='visible')
 const scenarioButtons=useRef([])
 const expandButton=useRef(null),originalHeight=useRef(0)
 useEffect(()=>{
  if(!expanded)return
  const prev=document.body.style.overflow
  document.body.style.overflow='hidden'
  const key=e=>{
   if(e.key==='Escape'){e.preventDefault();setExpanded(false)}
   if(e.key==='Tab'){
    const els=[...section.current.querySelectorAll('button:not(:disabled),input:not(:disabled),[href]')].filter(el=>el.getClientRects().length)
    if(!els.length)return
    if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els.at(-1).focus()}
    else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0].focus()}
   }
  }
  expandButton.current?.focus()
  document.addEventListener('keydown',key)
  return()=>{document.body.style.overflow=prev;document.removeEventListener('keydown',key);expandButton.current?.focus({preventScroll:true})}
 },[expanded])
 useEffect(()=>{if(!section.current)return;if(typeof IntersectionObserver==='undefined'){setVisible(true);return}const observer=new IntersectionObserver(entries=>setVisible(entries[0].isIntersecting&&entries[0].intersectionRatio>=.13),{threshold:[0,.13]});observer.observe(section.current);return()=>observer.disconnect()},[expanded])
 useEffect(()=>{const update=()=>setPageVisible(document.visibilityState==='visible');document.addEventListener('visibilitychange',update);return()=>document.removeEventListener('visibilitychange',update)},[])
 useEffect(()=>{const media=window.matchMedia?.('(prefers-reduced-motion: reduce)');const update=()=>setGlobalPaused(Boolean(media?.matches||document.documentElement.dataset.motion==='paused'));update();media?.addEventListener?.('change',update);const o=new MutationObserver(update);o.observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});return()=>{media?.removeEventListener?.('change',update);o.disconnect()}},[])
 const active=!paused&&!globalPaused&&visible&&pageVisible
 useEffect(()=>{if(!active)return;let raf=0,last=null,draw=0;const tick=now=>{if(last!==null){let next={...clock.current,t:clock.current.t+Math.min(100,now-last)};if(next.t>=list[next.index].duration)next={index:(next.index+1)%list.length,t:0};clock.current=next;if(now-draw>=30){setFrame(next);draw=now}}last=now;raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[active,list])
 const scene=list[frame.index],action=scene.steps.filter(s=>s[0]<=frame.t).at(-1)||scene.steps[0]
 function seek(index,t,pause=true){const next={index,t:clamp(t,0,list[index].duration-1)};clock.current=next;setFrame(next);setPaused(pause)}
 function step(delta){const times=scene.steps.map(s=>s[0]);const current=Math.max(0,times.findLastIndex(s=>s<=frame.t));let target=current+delta;if(target>=times.length)seek((frame.index+1)%list.length,0);else if(target<0){const prev=(frame.index-1+list.length)%list.length;seek(prev,list[prev].steps.at(-1)[0])}else seek(frame.index,times[target]+80)}
 const scenarioKey=(event,index)=>{let next;if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%list.length;else if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index-1+list.length)%list.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=list.length-1;else return;event.preventDefault();seek(next,0,true);scenarioButtons.current[next]?.focus()}
 const areas={atlas:'atlas / operations workspace',architecture:'diagrammint / architecture workspace',agenthiveq:'agenthiveq / workflow studio',modelfluxq:'modelfluxq / inference control plane'}
 const notices={atlas:'Illustrated candidate workflows with synthetic sample data; try the Atlas-only interactive lab for related-alert or security evidence and independent verification.',architecture:'Illustrative design scenarios; the Gemini response is simulated. The embedded offline v4.6.2 editor is separate from the verified live v4.7.1 Master Workspace.',agenthiveq:'Illustrated workflow, reviewed skill and checkpoint scenes. No agent, code, model or remote tool is executed; sample decisions are not persisted.',modelfluxq:'Illustrated routing, policy, evaluation and usage scenes. No model, provider or dataset is executed; quota and trace figures are fictional.'}
 const content=<section ref={section} className="guided-product-demo" data-variant={variant} data-scene={frame.index} data-time={Math.round(frame.t)} data-active={active?'true':'false'} data-expanded={expanded?'true':'false'} role={expanded?'dialog':'region'} aria-modal={expanded?true:undefined} aria-label={productName+' animated product demonstration'}>
 <header className="guide-demo-header"><div><span className="guide-kicker"><i/> GUIDED PRODUCT TOUR</span><h4>{productName} in action</h4><p>Follow the guide cursor through a realistic use case. Scenes play in sequence and loop the tour; pause or select an action to explore at your own pace.</p></div><div className="guide-header-actions"><span className="guide-demo-badge">ILLUSTRATED · NO EXECUTION</span><button type="button" className="guide-expand" ref={expandButton} aria-expanded={expanded} onClick={()=>{if(!expanded)originalHeight.current=section.current?.getBoundingClientRect().height||0;setExpanded(e=>!e)}}>{expanded?'Close expanded tour':'⛶ Expand tour'}</button></div></header>
 <div className="guide-tabs" role="tablist" aria-label="Product scenarios">{list.map((s,i)=><button key={s.name} type="button" role="tab" aria-selected={frame.index===i} tabIndex={frame.index===i?0:-1} ref={el=>{scenarioButtons.current[i]=el}} onKeyDown={e=>scenarioKey(e,i)} onClick={()=>seek(i,0,false)}><span className="guide-index">0{i+1}</span><span><b>{s.name}</b><small>{s.subtitle}</small></span></button>)}</div>
 <div className="guide-browser"><div className="guide-browser-top"><span><i/><i/><i/></span><span>{areas[variant]}</span><span className="guide-live">DEMO</span></div><Board variant={variant} index={frame.index} t={frame.t} scene={scene}/></div>
 <div className="guide-chapters" aria-label="Actions in this scene">{scene.steps.map(([time,title],i)=><button type="button" key={title} aria-current={action===scene.steps[i]?'step':undefined} title={title} onClick={()=>seek(frame.index,time+80)}><span>{String(i+1).padStart(2,'0')}</span>{title}</button>)}</div>
 <div className="guide-narration"><div className="guide-step"><span>{String(scene.steps.indexOf(action)+1).padStart(2,'0')} / {scene.steps.length}</span><b>{action[1]}</b></div><p>{action[2]}</p></div>
 <div className="guide-progress"><input type="range" min="0" max={scene.duration-1} value={Math.round(frame.t)} aria-label="Scenario timeline" onChange={e=>seek(frame.index,Number(e.target.value))}/><small>{Math.floor(frame.t/1000)}s / {Math.ceil(scene.duration/1000)}s</small></div>
 <div className="guide-controls"><div><button type="button" onClick={()=>step(-1)} aria-label="Previous action">← Prev</button><button type="button" onClick={()=>step(1)} aria-label="Next action">Next →</button></div><div><button type="button" onClick={()=>seek(frame.index,0,globalPaused)} aria-label="Restart scenario">↺ Replay</button><button type="button" disabled={globalPaused} onClick={()=>setPaused(p=>!p)} aria-label={paused?'Play animation':'Pause animation'}>{globalPaused?'Motion reduced':paused?'Play':'Pause'}</button></div></div>
 <p className="guide-notice">{notices[variant]}</p>
 </section>
 return expanded?<><div aria-hidden="true" style={{gridColumn:'1/-1',height:originalHeight.current}}/>{createPortal(content,document.body)}</>:content
}
