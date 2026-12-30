import { useState } from 'react'
import './career-dashboard.css'
import {CERTS} from './Certifications.jsx'

const roles = [
  {
    id: 'architect', role: 'Implementation Architect', title: 'Implementation Architect',
    period: 'Feb 2025 – Present', status: 'Current role', theme: 'Architecture and delivery',
    description: 'Lead customer-facing AIOps implementation architecture, from discovery and solution design through integration, validation, deployment coordination, and support handover.',
    capabilities: ['Agentic AIOps workflows', 'MCP and REST integration design', 'OpenSearch-backed RAG', 'CMDB correlation', 'Human-approved automation'],
    responsibilities: [
      'Translate customer business goals and operational challenges into requirements, architecture options, integration patterns, workflows and implementation plans. Assess monitoring, ITSM, ticket and alert data, knowledge repositories, automation capabilities and current operational processes.',
      'Design customer-specific modular microservices solutions on IRUN and BlueVerse Tech, and configure components, integrations and workflows. Build supporting scripts where needed.',
      'Define REST API and MCP Server data exchange and update flows across monitoring, ITSM, knowledge and automation systems. Define multi-agent responsibilities, orchestrated sequences and context exchange.',
      'Design OpenSearch-backed RAG with ServiceNow Knowledge, Confluence and SharePoint; use CMDB topology to correlate parent and dependent alerts.',
      'Shape unified alert and incident views, ticket summarization, assignment-group and assignee recommendations, knowledge-assisted diagnosis and guided resolution.',
      'Design human-in-the-loop Ansible AWX integrations with approval before production actions. Present architectures to customer review boards, security teams and technical stakeholders, refining decisions after feedback.',
      'Coordinate customer, platform, engineering and delivery teams through functional validation, deployment, enablement and support handover.',
    ],
    metrics: [
      { value: '5+', label: 'Enterprise engagements', detail: 'Technical delivery across customer-facing engagements.' },
      { value: '60%+', label: 'Reported manual effort reduction', detail: 'Contributed to AI-assisted workflow adoption; not an individually attributed result.' },
    ],
  },
  {
    id: 'servicenow', role: 'ServiceNow Administrator', title: 'ServiceNow Administrator',
    period: 'Jan 2025 – Present', status: 'Parallel responsibility', theme: 'ITSM and integrations',
    description: 'Administer and enhance an internal ServiceNow instance, balancing operational support, stakeholder requirements, secure integrations, workflows, and platform configuration.',
    capabilities: ['ITSM and ITOM', 'Service Catalog and Flow Designer', 'Business Rules and ACLs', 'OAuth 2.0 REST APIs', 'MID Server'],
    responsibilities: [
      'Configure and maintain Business Rules, Client Scripts, ACLs, Flow Designer workflows and Service Catalog components across ITSM and ITOM.',
      'Design REST Message integrations, develop OAuth 2.0-secured custom REST APIs and install/configure MID Server infrastructure for secure connectivity.',
      'Clarify stakeholder requirements, assess platform impact, implement and validate enhancements, and support service operations.',
    ],
    metrics: [
      { value: '900+', label: 'Active users', detail: 'Internal ServiceNow instance supported.' },
      { value: '20–30', label: 'Requirements per month', detail: 'Approximate independently scoped and delivered enhancements.' },
    ],
  },
  {
    id: 'infrastructure', role: 'Infrastructure Engineer', title: 'Automation Infrastructure Engineer',
    period: 'Jan 2024 – Feb 2025', status: 'Completed role', theme: 'Operational reliability',
    description: 'Supported hybrid enterprise infrastructure and progressed from L1 operations to L2/L3 responsibilities, covering investigation, service restoration, security, patching and operational automation.',
    capabilities: ['Nutanix and OpenStack', 'Windows Server and Linux', 'PowerShell, Ansible and Selenium', 'Patch management', 'Backup and compliance'],
    responsibilities: [
      'Investigate complex infrastructure issues, coordinate escalations and specialist teams, and restore services across Windows, Linux and customized operating systems.',
      'Execute Windows patching with Microsoft SCCM and Linux patching with BigFix; support planned maintenance, stability and compliance.',
      'Coordinate Qualys vulnerability remediation and perform Windows/Linux OS hardening, security-baseline implementation and configuration remediation.',
      'Manage documented incident, service request and change workflows; work across monitoring, backup and recovery, networking, Active Directory, Azure, AKS and Docker.',
      'Identify repeatable operations and build PowerShell, Ansible and Selenium automation; prepare SOPs, runbooks and troubleshooting procedures for patching, remediation and handover.',
      'Collaborate with product engineering as a beta/product tester, validating developing enterprise solutions and supplying technical feedback.',
    ],
    metrics: [
      { value: '950+', label: 'Servers supported', detail: 'Across 20 Nutanix hosts and multiple operating systems.' },
      { value: '99.9%', label: 'Infrastructure SLA', detail: 'Contributed to reliability in an environment serving approximately 2,000 users.' },
      { value: '200–300', label: 'Linux servers', detail: 'One Ansible execution for software deployment and service restarts.' },
      { value: '≈1 hour', label: 'Daily effort saved', detail: 'Automated infrastructure health checks using Selenium.' },
      { value: '≈1–2 hrs', label: 'Saved per execution', detail: 'PowerShell bulk Active Directory onboarding.' },
    ],
  },
  {
    id: 'associate', role: 'Associate Software Engineer', title: 'Associate Software Engineer',
    period: 'Sep 27, 2023 – Dec 2023', status: 'Completed role', theme: 'Engineering foundation',
    description: 'Completed structured enterprise infrastructure training and designed a High Availability / Disaster Recovery architecture project applying foundational infrastructure design concepts.',
    capabilities: ['Networking', 'Virtualization', 'Operating systems', 'Databases and cloud', 'High availability and disaster recovery'],
    metrics: [],
  },
]

const credentialAreas=['Cloud engineering','DevOps and automation','Cloud and security','Generative AI','Responsible AI']
const credentials=CERTS.map((item,index)=>({title:item.title,issuer:item.org,area:credentialAreas[index]||'Professional learning'}))
const recognition = [
  { title: 'Multiple Spotlight Awards', type: 'Award', description: 'Recognized for technical ownership, architecture quality and successful implementation delivery.' },
  { title: 'Customer appreciations', type: 'Recognition', description: 'Received multiple customer appreciations for technical ownership and delivery outcomes.' },
  { title: '100-day LinkedIn networking series', type: 'Contribution', description: 'Published a 100-day technical learning and networking series.' },
]
const views = [{ id: 'timeline', label: 'Career timeline' }, { id: 'credentials', label: 'Certifications' }, { id: 'recognition', label: 'Recognition' }]

function CareerIcon({ type }) {
  const shapes = {
    timeline: <><path d="M4 6h2m0 6H4m0 6h2M9 6h11M9 12h11M9 18h11"/><circle cx="6" cy="6" r="1.5"/><circle cx="6" cy="12" r="1.5"/><circle cx="6" cy="18" r="1.5"/></>,
    credentials: <><path d="M6 4h12a1 1 0 0 1 1 1v10H5V5a1 1 0 0 1 1-1Z"/><path d="M8 8h8M8 11h5M9 15v6l3-2 3 2v-6"/></>,
    recognition: <><path d="M8 3h8v4a4 4 0 0 1-8 0V3Zm0 1H4v3a4 4 0 0 0 5 4m7-7h4v3a4 4 0 0 1-5 4m-3 0v5m-4 4h8m-6-4h4l1 4H9l1-4Z"/></>,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>,
  }
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[type]}</svg>
}

export default function CareerDashboard() {
  const [view, setView] = useState('timeline')
  const [selectedRole, setSelectedRole] = useState(roles[0].id)
  const role = roles.find(item => item.id === selectedRole) || roles[0]
  return (
    <section id="career" className="career-dashboard" aria-labelledby="career-heading">
      <span id="experience" className="career-legacy-anchor" aria-hidden="true"/>
      <div className="wrap">
        <div className="eyebrow">Career dashboard</div>
        <div className="career-heading">
          <h2 className="section-title" id="career-heading">Impact over time.</h2>
          <p>Explore my delivery history, responsibilities, documented impact and credentials in one place. Select a role to see the details.</p>
        </div>
        <div className="career-shell">
          <div className="career-control">
            <span className="career-console-label"><span aria-hidden="true"></span>Professional record</span>
            <div className="career-views" role="group" aria-label="Career dashboard views">
              {views.map(item => <button key={item.id} type="button" aria-pressed={view === item.id} aria-controls="career-content" onClick={() => setView(item.id)}><CareerIcon type={item.id}/>{item.label}</button>)}
            </div>
          </div>
          <div id="career-content" className="career-content" key={view}>
            {view === 'timeline' && (
              <div className="career-timeline">
                <div className="career-roles" role="group" aria-label="Select professional role">
                  <p className="career-overline">LTIMindtree</p>
                  {roles.map(item => (
                    <button type="button" key={item.id} className="career-role" aria-pressed={selectedRole === item.id} aria-controls="career-role-detail" onClick={() => setSelectedRole(item.id)}>
                      <span className="career-role-point" aria-hidden="true"></span>
                      <span><strong>{item.role}</strong><small>{item.period}</small><span className={'career-role-status ' + (item.status === 'Completed role' ? 'career-past' : '')}>{item.status}</span></span>
                      <CareerIcon type="arrow"/>
                    </button>
                  ))}
                </div>
                <article className="career-role-detail" id="career-role-detail" aria-live="polite">
                  <div className="career-role-summary" key={role.id}>
                    <p className="career-overline">{role.theme}</p>
                    <h3>{role.title}</h3>
                    <p className="career-period">{role.period} · {role.status}</p>
                    <p className="career-description">{role.description}</p>
                    <div className="career-tags">{role.capabilities.map(item => <span key={item}>{item}</span>)}</div>
                    {role.responsibilities?.length>0&&<details className="career-responsibilities"><summary>Detailed delivery responsibilities</summary><ul>{role.responsibilities.map(item=><li key={item}>{item}</li>)}</ul></details>}
                    <h4>Documented impact</h4>
                    {role.metrics.length ? (
                      <div className="career-metrics">
                        {role.metrics.map(item => <div className="career-metric" key={item.label}>
                          <span className="career-metric-value">{item.value}</span>
                          <strong>{item.label}</strong>
                          <p>{item.detail}</p>
                        </div>)}
                      </div>
                    ) : <div className="career-note"><strong>Training and design experience</strong><p>No quantitative delivery metrics are listed for this role.</p></div>}
                  </div>
                </article>
              </div>
            )}
            {view === 'credentials' && <div className="career-panel"><div className="career-panel-heading"><div><p className="career-overline">Continuous learning</p><h3>Professional certifications</h3></div><span>{credentials.length} credentials</span></div><div className="career-record-grid">{credentials.map(item => <article className="career-record" key={item.title}><span className="career-record-icon"><CareerIcon type="credentials"/></span><span className="career-record-type">{item.area}</span><h4>{item.title}</h4><p>{item.issuer}</p></article>)}</div></div>}
            {view === 'recognition' && <div className="career-panel"><div className="career-panel-heading"><div><p className="career-overline">Professional contributions</p><h3>Recognition and impact</h3></div></div><div className="career-record-grid">{recognition.map(item => <article className="career-record" key={item.title}><span className="career-record-icon"><CareerIcon type="recognition"/></span><span className="career-record-type">{item.type}</span><h4>{item.title}</h4><p>{item.description}</p></article>)}</div></div>}
          </div>
          <div className="career-foot"><span><span className="career-foot-dot" aria-hidden="true"></span>Experience and résumé record; no invented or projected metrics.</span><span>Delivery history and impact are unified in the career timeline.</span></div>
        </div>
      </div>
    </section>
  )
}
