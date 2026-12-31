import {CERTS} from './Certifications.jsx'
import {AI_PRODUCTS,PRODUCT_DEMOS} from '../../gemini-proxy/independent-products.mjs'
import {ARCHITECTURE_PRODUCT_NAME,DIAGRAMMINT_VERSION} from '../../gemini-proxy/architecture-project.mjs'
const resumePath=import.meta.env.VITE_PORTFOLIO_RESUME_URL
// This opt-in file is for a deliberately configured private preview or an explicitly approved public release.
const resumeUrl=resumePath && !resumePath.startsWith('/') && !resumePath.includes('://')
  ? import.meta.env.BASE_URL+resumePath : undefined
export function ResumeAction({className='btn btn-primary'}) {
  return resumeUrl
    ? <a href={resumeUrl} download="Abhinay_Rasamsetti_Resume.pdf" className={className}>Download resume <span aria-hidden="true">↓</span></a>
    : <button type="button" className={className} onClick={()=>window.print()}>Save profile as PDF <span aria-hidden="true">↓</span></button>
}
const impacts=[
  ['99.9%','Infrastructure SLA across 950+ servers'],
  ['5+','Customer-facing enterprise engagements'],
  ['60%+','Reported reduction in manual engineering effort'],
  ['900+','Internal ServiceNow users supported']
]
const roles=[
  ['Feb 2025 – Present','Implementation Architect','LTIMindtree, Hyderabad','Architecture and delivery for Agentic AIOps engagements; customer discovery, scoped integrations, orchestration, knowledge retrieval, validation and handover.'],
  ['Jan 2025 – Present','ServiceNow Administrator (parallel role)','LTIMindtree, Hyderabad','ITSM/ITOM enhancements, ACLs, Business Rules, Flow Designer, OAuth 2.0 custom APIs, MID Server and support.'],
  ['Jan 2024 – Feb 2025','Automation Infrastructure Engineer','LTIMindtree, Hyderabad','Hybrid Nutanix infrastructure, operating systems, monitoring, patching, security and automation across 950+ servers; PowerShell, Ansible and Selenium.'],
  ['Sep 2023 – Dec 2023','Associate Software Engineer','LTIMindtree, Hyderabad','Infrastructure foundations and a high-availability/disaster recovery design project.']
]
export default function Recruiter({onReturn}) {
  return <main id="recruiter-profile" className="recruiter-view" tabIndex="-1">
    <div className="wrap">
      <div className="recruiter-toolbar"><button type="button" className="btn recruiter-back" onClick={onReturn}>← Full portfolio</button><span>RECRUITER VIEW / PRINT READY</span></div>
      <article className="recruiter-sheet">
        <header className="recruiter-header">
          <div><p className="eyebrow">PROFILE / IMPLEMENTATION ARCHITECT</p><h1>Jagadeeswar Abhinay<br className="recruiter-break"/> Rasamsetti</h1><p className="recruiter-role">Agentic AIOps · Enterprise Platform Engineering · Infrastructure Automation · ServiceNow</p><p>Hyderabad, India · Enterprise experience since September 2023</p></div>
          <div className="recruiter-actions"><ResumeAction/><a className="btn recruiter-outline" href="mailto:rasamsettiabhinay125@gmail.com?subject=Portfolio%20-%20career%20opportunity">Contact Abhinay →</a></div>
        </header>
        <div className="recruiter-impact">{impacts.map(([value,label])=><div key={value}><strong>{value}</strong><span>{label}</span></div>)}</div>
        <div className="recruiter-columns">
          <div className="recruiter-primary">
            <h2>Experience</h2>
            {roles.map(([period,title,org,desc])=><div className="recruiter-role-row" key={title}><small>{period}</small><h3>{title}</h3><strong>{org}</strong><p>{desc}</p></div>)}
            <h2>Independent engineering projects</h2>
            <h3>Atlas · Enterprise DevOps Platform</h3>
            <p>Local-first Kubernetes AIOps lab. The 6.4 security-held candidate foundations include canonical evidence, correlated alerts, CI and ticket relationships, Core Orchestrator, role-scoped agents, governed MCP, Model Gateway, Security Center, DevSecOps and controlled recovery. Historical 4.1 local validation; public 6.3 candidate demonstration uses synthetic data, and newer runtime release remains security-held. Not a production deployment.</p>
            <a className="recruiter-link" href={PRODUCT_DEMOS.atlas} target="_blank" rel="noreferrer">Launch Atlas demo →</a>
            {AI_PRODUCTS.map(p=><div key={p.id}><h3>{p.title} · Local v{p.version}</h3><p>{p.architecture} {p.result} ProductLab v{p.demoVersion} is a public simulation.</p><a className="recruiter-link" href={p.href} target="_blank" rel="noreferrer">Launch {p.short} demo →</a></div>)}
            <h3>{ARCHITECTURE_PRODUCT_NAME} · Architecture Builder v{DIAGRAMMINT_VERSION}</h3>
            <p>Verified v4.7.1 public architecture editor with Master Workspace (57 editable items, 22 connectors/strokes, nine animation stages), architecture/workflows/mind maps, notepad, spreadsheet tables, sticky notes and PNG/SVG. Local AutoSave, 20 version checkpoints, configurable reminders and native file permissions. Optional Gemini was demonstrated on an earlier release.</p>
            <a className="recruiter-link" href="https://diagrammint.pages.dev/" target="_blank" rel="noreferrer">Launch DiagramMint →</a>
          </div>
          <aside className="recruiter-aside">
            <h2>Core capabilities</h2>
            <ul><li>Solution architecture and implementation</li><li>AIOps and multi-agent workflows</li><li>REST APIs, MCP and OAuth</li><li>Kubernetes, Docker, Terraform</li><li>PowerShell, Python, Ansible</li><li>ServiceNow ITSM / ITOM</li><li>Hybrid cloud infrastructure</li></ul>
            <h2>Credentials</h2>
            <ul className="recruiter-credentials">{CERTS.map(c=><li key={c.title}><strong>{c.title}</strong><span className="recruiter-issuer">Issued by {c.org}</span>{c.verificationUrl&&<a className="recruiter-link" href={c.verificationUrl} target="_blank" rel="noreferrer">Verify credential →</a>}</li>)}</ul>
            <h2>Education</h2>
            <p><strong>MCA · Cybersecurity</strong><br/>Manipal University Jaipur · Online · Pursuing, 2025–2027</p>
            <p><strong>B.Sc. Computer Science</strong><br/>Adikavi Nannaya University, Kakinada · 2020–2023</p>
            <h2>Contact</h2>
            <a className="recruiter-link" href="mailto:rasamsettiabhinay125@gmail.com">Email</a> · <a className="recruiter-link" href="https://www.linkedin.com/in/abhinayrasamsetti" target="_blank" rel="noreferrer">LinkedIn</a> · <a className="recruiter-link" href="https://github.com/Abhinayrasamsetti" target="_blank" rel="noreferrer">GitHub</a>
          </aside>
        </div>
        <footer className="recruiter-note">Selected highlights from the main portfolio. The figures above describe professional work; Atlas, AgentHiveQ, ModelFluxQ and {ARCHITECTURE_PRODUCT_NAME} are separate personal projects. {resumeUrl?'The linked PDF is available in this preview.':'For the full resume, contact Abhinay directly.'}</footer>
      </article>
    </div>
  </main>
}
