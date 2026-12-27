// Explicit first-person evidence templates, keyed to the approved public technology catalog.
// No automatic pronoun replacement; each statement preserves skill/evidence limits.
export const TECH_VOICE=Object.freeze({
  "tech_nutanix": {
    "evidence": "I supported 20 Nutanix hosts and 950+ Windows, Linux and customized OS servers serving around 2,000 users at a 99.9% infrastructure SLA.",
    "limit": "I haven’t listed a specific hypervisor, Nutanix version, certification or production cloud deployment."
  },
  "tech_windowsLinux": {
    "evidence": "I worked on Windows/Linux L1 to L2/L3 troubleshooting, restoration, OS hardening, baseline implementation and patching across 950+ servers including customized OS.",
    "limit": "I haven’t listed every distribution, Windows version or server configuration."
  },
  "tech_ad": {
    "evidence": "I developed bulk Active Directory onboarding PowerShell scripts, saving about 1–2 hours per execution cycle.",
    "limit": "I don’t disclose internal domain topology or identity-environment details."
  },
  "tech_patching": {
    "evidence": "I executed Windows patching with SCCM and Linux patching with BigFix, used Qualys for Windows vulnerabilities, coordinated remediation and prepared troubleshooting SOPs.",
    "limit": "Internal scan results, patch versions and security findings aren’t disclosed."
  },
  "tech_monitoring": {
    "evidence": "I worked across enterprise monitoring, backup and recovery and designed a High Availability / Disaster Recovery infrastructure project in training. Zabbix and ManageEngine are my listed skills; I validated Prometheus/Grafana in Atlas.",
    "limit": "I haven’t established a particular enterprise backup vendor, recovery target or monitoring deployment."
  },
  "tech_openstack": {
    "evidence": "OpenStack is listed in my infrastructure skills alongside Nutanix, Windows, Linux and Active Directory.",
    "limit": "I do not establish a specific production OpenStack deployment, version or certification here."
  },
  "tech_securityTools": {
    "evidence": "My skills inventory lists CrowdStrike, Check Point, HashiCorp Vault, Keycloak and Azure Key Vault. My documented hardening and Qualys remediation are separate evidence.",
    "limit": "Specific deployments, vendor certifications and internal configurations are not verified for these listed tools."
  },
  "tech_servicenow": {
    "evidence": "Since January 2025, I’ve held a parallel ServiceNow Administrator role for 900+ users and delivered approximately 20–30 requirements monthly. I work across ITSM, ITOM, Service Catalog, Business Rules, Client Scripts, ACLs, Flow Designer, REST Messages, OAuth 2.0 custom REST APIs and MID Server setup.",
    "limit": "I haven’t listed a ServiceNow vendor certification such as CSA or CAD."
  },
  "tech_freshservice": {
    "evidence": "Freshservice is listed in my ITSM skills inventory. My documented administration scope of 900+ users is specifically ServiceNow.",
    "limit": "I have not established equivalent Freshservice administration scope or certification."
  },
  "tech_powershell": {
    "evidence": "I built PowerShell bulk Active Directory onboarding automation that saved roughly 1–2 hours per execution and designed operational scripts.",
    "limit": "I don’t provide private scripts, credentials or unrestricted command execution."
  },
  "tech_ansible": {
    "evidence": "I implemented Ansible software deployments and service restarts across 200–300 Linux servers in one execution and designed human-approved Ansible AWX integrations.",
    "limit": "I don’t claim unattended production automation or disclose customer playbooks."
  },
  "tech_selenium": {
    "evidence": "I automated daily infrastructure health checks using Selenium, saving approximately one hour of manual effort per day.",
    "limit": "I don’t disclose internal browser workflows or test credentials."
  },
  "tech_scripting": {
    "evidence": "Python and Bash are listed in my scripting skills. Atlas is Python-based; my strongest quantified professional scripting examples are PowerShell, Ansible and Selenium.",
    "limit": "I don’t claim unsupported frameworks or disclose employer code or arbitrary command access."
  },
  "tech_kubernetes": {
    "evidence": "My infrastructure role involved Azure services and AKS; Atlas independently runs on local Docker Desktop Kubernetes with Helm, live inventory, Metrics API and reviewed recovery. My ITOPS credential covers Kubernetes.",
    "limit": "Atlas is not validated on an Azure, AWS or GCP production cluster; I haven’t listed a Kubernetes vendor certification."
  },
  "tech_docker": {
    "evidence": "I worked with Docker in professional infrastructure operations, list Docker/Compose skills, and run Atlas on Docker Desktop Kubernetes.",
    "limit": "I don’t claim a particular production container registry or cloud deployment."
  },
  "tech_azure": {
    "evidence": "My infrastructure role involved Azure services and AKS. Azure, ACR, API Management, Application Gateway, Key Vault, Azure Monitor, Log Analytics, Azure DevOps and Pipelines are listed skills.",
    "limit": "Individual production use of every listed service and Azure certifications are not verified."
  },
  "tech_gcp": {
    "evidence": "I hold Google Cloud Associate Cloud Engineer and list GCP in my cloud toolkit.",
    "limit": "I haven’t established a specific GCP production architecture or Google Professional certification."
  },
  "tech_aws": {
    "evidence": "AWS is listed in my cloud skills inventory; Azure/AKS and GCP Associate Cloud Engineer have separate documented evidence.",
    "limit": "No specific AWS production deployment, certification or named AWS service experience is verified."
  },
  "tech_delivery": {
    "evidence": "Terraform, CI/CD and Git/GitHub are listed skills in my profile. My Atlas lab includes Terraform templates and CI/CD and GitOps reference workflows.",
    "limit": "Reference workflows don’t prove production delivery or a specific Jenkins/Argo CD implementation."
  },
  "tech_integration": {
    "evidence": "I design REST/MCP connectivity for monitoring, ITSM, knowledge and automation and build OAuth 2.0-secured custom REST APIs in ServiceNow.",
    "limit": "I don’t disclose customer endpoints, credentials, private data or unrestricted tool execution."
  },
  "tech_rag": {
    "evidence": "I designed OpenSearch-backed RAG with ServiceNow Knowledge, Confluence and SharePoint for incident context, diagnosis and resolution. My BlueVerse contributions cover vector-store RAG, Knowledge Fabric and knowledge graphs.",
    "limit": "I don’t claim provider fine-tuning, a specific embedding model or disclose private knowledge."
  },
  "tech_correlation": {
    "evidence": "My professional work includes CMDB topology-informed alert correlation of parent/dependent alerts. My independent Atlas lab groups user signals by CI, KPI family and an anchored 10-minute window, distinguishes automatic evidence and verifies recovery.",
    "limit": "Atlas is a local lab, not a production correlation deployment."
  },
  "tech_aiops": {
    "evidence": "I design multi-agent orchestration, context exchange, ticket summaries, assignment recommendations, knowledge-assisted diagnosis and approval-gated automation. My professional contributions reported 60%+ manual effort reduction.",
    "limit": "That’s professional experience, not an Atlas benchmark or a claim of unattended execution."
  },
  "tech_database": {
    "evidence": "My listed skills include MySQL and PostgreSQL. I migrated Atlas from SQLite state to PostgreSQL with verified TLS, scoped application/reader roles and preserved identity/passkey records.",
    "limit": "I don’t provide private customer data, database connection details or unlisted certifications."
  },
  "tech_atlasModels": {
    "evidence": "I used optional CPU-only Ollama Qwen2.5 1.5B in Atlas for evidence-grounded advisory replies and bounded analysis. Model suggestions and actual actions stay separate; actions require approval.",
    "limit": "That is independent lab evidence, not production AI performance or fine-tuning."
  },
  "tech_prometheus": {
    "evidence": "My Atlas lab used real Prometheus/Grafana and live Kubernetes Metrics API views. I detected a Prometheus fault, correlated workload evidence and verified reviewed recovery before closure.",
    "limit": "I don’t claim production deployment, cloud monitoring integration or fabricated time-series data."
  },
  "tech_networking": {
    "evidence": "I worked in enterprise networking and infrastructure operations, completed structured networking training, and published a 100-day LinkedIn networking series.",
    "limit": "I haven’t listed a specific vendor certification or disclosed private topology/configuration."
  }
})
