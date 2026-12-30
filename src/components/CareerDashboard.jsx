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
      { heading: 'Discovery, architecture & delivery', items: [
        'Lead customer-facing technical delivery across 5+ enterprise engagements, translating business goals and operational challenges into requirements, architecture options, integration patterns, workflows and actionable implementation plans.',
        'Conduct discovery and current-state assessments with customer stakeholders, reviewing monitoring and ITSM landscapes, ticket and alert data, processes, existing integrations, knowledge repositories and automation capabilities to identify pain points and improvement opportunities.',
        'Design customer-specific solutions on IRUN and BlueVerse Tech AIOps platforms, mapping requirements to configurable components using modular, microservices-based and plug-and-play architecture patterns.',
        'Drive platform configuration, integration setup, workflow definition, functional validation, deployment coordination, customer enablement and support handover. Design supporting scripts and automation approaches for customer operational use cases.',
      ] },
      { heading: 'Integration, agentic AI & operational intelligence', items: [
        'Define enterprise connectivity through the platform MCP integration layer, using REST APIs and MCP Servers to connect monitoring, ITSM, knowledge and automation systems; design appropriate data exchange and update flows for customer use cases.',
        'Design multi-agent operational workflows coordinated by a central orchestrator, defining agent responsibilities, operational sequences, context exchange, integration requirements and expected outcomes.',
        'Design OpenSearch-backed RAG integrations with ServiceNow Knowledge, Confluence and SharePoint to enrich incident context, diagnosis and resolution guidance.',
        'Design CMDB topology-informed alert correlation to relate parent and dependent infrastructure alerts, reduce fragmented views and support a consolidated operational picture for service teams.',
        'Translate operational requirements into use cases for unified alert and incident visibility, ticket summarization, assignment-group and assignee recommendations, knowledge-assisted diagnosis and guided resolution.',
        'Design human-in-the-loop automation patterns integrating customer platforms such as Ansible AWX, with approval gates before production execution or changes rather than unattended production action.',
      ] },
      { heading: 'Technical governance, stakeholder alignment & outcomes', items: [
        'Present architectures and implementation approaches to customer architecture and security review boards and technical stakeholders; address design questions, incorporate feedback and refine integration and workflow decisions.',
        'Coordinate customer teams and internal platform, engineering and delivery stakeholders to resolve implementation dependencies, align responsibilities and prepare operational teams for handover.',
        'Support adoption of AI-assisted operational workflows, contributing to reported reductions of 60%+ in manual engineering effort through operational intelligence and workflow automation.',
        'Received multiple Spotlight Awards and customer appreciations for technical ownership, implementation quality and delivery.',
      ] },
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
      { heading: 'Platform administration & enhancements', items: [
        'Administer and enhance an internal ServiceNow instance supporting 900+ active users, balancing platform configuration, requirements delivery, integration work and operational support.',
        'Independently scope and deliver approximately 20–30 requirements per month across ITSM, ITOM, Service Catalog, workflows, integrations and platform enhancements.',
        'Configure and maintain Business Rules, Client Scripts, Access Control Lists (ACLs), Flow Designer workflows, Service Catalog components and platform configurations supporting business and operational processes.',
      ] },
      { heading: 'Secure integration & stakeholder delivery', items: [
        'Design REST Message integrations and develop OAuth 2.0-secured custom REST APIs for communication between ServiceNow and connected applications.',
        'Install and configure MID Server infrastructure to support secure connectivity between the ServiceNow instance and internal or external systems.',
        'Work with stakeholders to clarify requirements, assess platform impact, implement enhancements, validate behavior and support ongoing service operations.',
      ] },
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
      { heading: 'Enterprise infrastructure & service operations', items: [
        'Support and manage hybrid enterprise infrastructure comprising 20 Nutanix hosts and 950+ Windows, Linux and customized OS servers, contributing to a 99.9% infrastructure SLA for approximately 2,000 users.',
        'Progress from L1 operational support to L2/L3 technical responsibilities, handling troubleshooting, complex investigations, escalation management, service restoration and coordination with specialized engineering teams.',
        'Manage incident, service request and change-management processes, ensuring work is documented, prioritized, tracked, investigated and resolved according to user requirements and operational procedures.',
        'Work across monitoring, backup and recovery, networking, compliance, Active Directory, Azure services, AKS, Docker and enterprise infrastructure platforms.',
      ] },
      { heading: 'Security, patching & compliance', items: [
        'Execute Windows and Linux patch management using Microsoft SCCM for Windows and BigFix for Linux, supporting patch compliance, system stability and planned infrastructure maintenance.',
        'Perform vulnerability assessment and remediation using Qualys for Windows vulnerability identification, coordinating corrective actions to strengthen infrastructure security.',
        'Implement Windows and Linux OS hardening, security baselines and configuration remediation to address security gaps and support compliance requirements.',
      ] },
      { heading: 'Automation, operational efficiency & engineering quality', items: [
        'Identify repetitive operational activities and build supporting scripts and workflows using PowerShell, Ansible and Selenium to reduce manual intervention and improve execution consistency.',
        'Automate daily infrastructure health checks using Selenium, saving approximately one hour of manual effort per day.',
        'Develop PowerShell scripts for bulk Active Directory onboarding, reducing approximately 1–2 hours of manual effort per execution cycle.',
        'Implement Ansible automation for software deployment and service restarts across 200–300 Linux servers through a single execution.',
        'Prepare and maintain technical documentation, SOPs, operational runbooks and troubleshooting procedures for infrastructure processes, patching, remediation, automation and handover.',
        'Collaborate with product engineering teams as a beta/product tester, validating developing enterprise solutions, identifying functional issues and providing technical feedback.',
      ] },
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
    responsibilities: [
      { heading: 'Technical foundation & architecture', items: [
        'Complete structured enterprise infrastructure training covering networking, virtualization, operating systems, databases and cloud platforms.',
        'Design and build an enterprise High Availability / Disaster Recovery infrastructure architecture project, applying foundational infrastructure design concepts.',
      ] },
    ],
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
                    {role.responsibilities?.length>0&&<details className="career-responsibilities">
                      <summary><span>Detailed delivery responsibilities</span><span className="career-responsibility-count">{role.responsibilities.reduce((total,group)=>total+group.items.length,0)} points</span></summary>
                      <div className="career-responsibility-groups">
                        {role.responsibilities.map(group=><div className="career-responsibility-group" key={group.heading}>
                          <h4>{group.heading}</h4>
                          <ul>{group.items.map(item=><li key={item}>{item}</li>)}</ul>
                        </div>)}
                      </div>
                    </details>}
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
