(() => {
"use strict";

/* ---------- library ---------- */
const CATALOG = [
 ...["Azure Arc","GitOps configuration","Flux & Helm","Git repository","Application revision","GKE cluster","AKS on HCI","Amazon EKS","Rancher K3s","Kubernetes cluster","Azure Key Vault","Azure Firewall","Azure Bastion","Azure Cosmos DB","Azure Container Registry","Azure Managed Redis","Azure Monitor","Gateway API","Cilium","Azure Application Gateway","Azure Service Bus","Managed identity","AWS Route 53","AWS NAT gateway","AWS EC2","AWS RDS","Cloud Run","Cloud SQL","Cloud Armor","Cloud DNS","Cloud Load Balancing","Pub/Sub","Cloud Storage","Pod","Node pool","Kubelet","WAF","Container","Private endpoint","VPC peering"].map((label,i)=>["ref"+i,"service",label,"Cloud icons"]),
 ...Object.entries({
 'Agentic workflows':['Agent','Tool gateway','Planner','Memory','Guardrail','Evaluator','Retrieval'],
 'Machine learning':['Training','Feature pipeline','Inference','Feature store','Model registry','Experiment','Dataset'],
 'AI models':['Language model','Embedding','Vision model','Vector index','Reranker','Classifier','Checkpoint'],
 'BPMN':['Task','Gateway','Subprocess','Data object','Start event','Message event','End event'],
 'Data flow':['Process','Data flow','Transform','Store','External entity','Stream','Archive'],
 'Callouts':['Note','Question','Decision','Warning','Action','Milestone','Reference'],
 'DevOps tools':['Git','CI pipeline','Runner','Artifact registry','Deployment','Build queue','Repository'],
 'AWS':['EC2 instance','VPC','EKS','RDS','CloudFront','SQS','S3 bucket'],
 'Azure':['Azure VM','Virtual network','AKS','Azure SQL','Front Door','Service Bus','Blob storage'],
 'GCP':['Compute Engine','Cloud VPC','GKE','Cloud SQL','Cloud CDN','Pub/Sub','Cloud Storage'],
 'Kubernetes':['Node','Service','Pod','StatefulSet','Ingress','Job','Persistent volume'],
 'ERD':['Entity','Relationship','Associative entity','Table','Primary key','Foreign key','View'],
 'C4':['Person','Software system','C4 Container','Component','External system','Code','Data store']
 }).flatMap(([family,labels])=>labels.map((label,i)=>[family.replaceAll(' ','')+i,family==='C4'&&!i?'user':['server','network','container','database','gateway','queue','storage'][i],label,family])),

 ["actor","user","Actor","UML & systems"],["component","application","Component","UML & systems"],["interface","api","Interface","UML & systems"],["artifact","storage","Artifact","UML & systems"],["deployment","server","Deployment node","UML & systems"],
 ["lambdaFn","service","AWS Lambda","Cloud services"],["bucket","storage","Amazon S3","Cloud services"],["run","container","Cloud Run","Cloud services"],["gke-cluster","kubernetes","Google Kubernetes Engine","Cloud services"],["functions","service","Azure Functions","Cloud services"],

  // Core architecture
  ["cloud","cloud","Cloud","Core Architecture"],["region","region","Cloud Region","Core Architecture"],["az","region","Availability Zone","Core Architecture"],["zone","zone","Availability Zone","Core Architecture"],
  ["environment","environment","Environment","Core Architecture"],["datacenter","datacenter","Data Center","Core Architecture"],["server","server","Server","Core Architecture"],
  ["vm","vm","Virtual Machine","Core Architecture"],["baremetal","server","Bare Metal Server","Core Architecture"],["cluster","cluster","Compute Cluster","Core Architecture"],
  ["application","application","Application","Core Architecture"],["app","application","Application","Core Architecture"],["microservice","microservice","Microservice","Core Architecture"],["desktop","client","Desktop Application","Core Architecture"],["service","service","Service","Core Architecture"],
  ["container","container","Container","Core Architecture"],["aks","kubernetes","AKS Cluster","Containers & DevOps"],["storage","storage","Object Storage","Core Architecture"],["storageacct","storage","Storage Account","Core Architecture"],["database","database","Database","Core Architecture"],
  ["sql","database","SQL Database","Core Architecture"],["nosql","database","NoSQL Database","Core Architecture"],["cache","cache","Cache","Core Architecture"],
  ["queue","queue","Message Queue","Core Architecture"],["eventbus","eventbus","Event Bus","Core Architecture"],["stream","stream","Event Stream","Core Architecture"],
  ["api","api","API Gateway","Core Architecture"],["gateway","gateway","Gateway","Core Architecture"],["identity","identity","Identity Provider","Core Architecture"],

  // Network & Internet
  ["internet","internet","Internet","Network & Internet"],["user","user","User","Network & Internet"],["client","client","Client","Network & Internet"],
  ["browser","browser","Web Browser","Network & Internet"],["mobile","mobile","Mobile Client","Network & Internet"],["dns","dns","DNS","Network & Internet"],
  ["router","router","Router","Network & Internet"],["switch","switch","Network Switch","Network & Internet"],["core-switch","switch","Core Switch","Network & Internet"],
  ["gateway-router","gateway","Gateway Router","Network & Internet"],["proxy","proxy","Proxy","Network & Internet"],["reverse-proxy","proxy","Reverse Proxy","Network & Internet"],
  ["loadbalancer","loadbalancer","Load Balancer","Network & Internet"],["alb","loadbalancer","Application Load Balancer","Network & Internet"],["nlb","loadbalancer","Network Load Balancer","Network & Internet"],
  ["cdn","cdn","CDN","Network & Internet"],["vpn","vpn","VPN Gateway","Network & Internet"],["site-vpn","vpn","Site-to-Site VPN","Network & Internet"],
  ["private-link","network","Private Link","Network & Internet"],["subnet","subnet","Subnet","Network & Internet"],["vlan","network","VLAN","Network & Internet"],
  ["nat","gateway","NAT Gateway","Network & Internet"],["dhcp","network","DHCP","Network & Internet"],["ipam","network","IPAM","Network & Internet"],
  ["network-firewall","firewall","Network Firewall","Network & Internet"],["waf","waf","Web Application Firewall","Network & Internet"],["dns-zone","dns","DNS Zone","Network & Internet"],
  ["endpoint","network","Network Endpoint","Network & Internet"],["service-endpoint","network","Service Endpoint","Network & Internet"],["network-zone","zone","Network Zone","Network & Internet"],
  ["ethernet","network","Ethernet","Network & Internet"],["wifi","network","Wi-Fi","Network & Internet"],["bgp","network","BGP Router","Network & Internet"],

  // Security & Identity
  ["firewall","firewall","Firewall","Security & Identity"],["ids","security","IDS","Security & Identity"],["ips","security","IPS","Security & Identity"],
  ["siem","siem","SIEM","Security & Identity"],["soar","security","SOAR","Security & Identity"],["edr","security","EDR","Security & Identity"],
  ["casb","security","CASB","Security & Identity"],["ddos","security","DDoS Protection","Security & Identity"],["security-zone","zone","Security Zone","Security & Identity"],
  ["iam","identity","IAM","Security & Identity"],["sso","identity","SSO","Security & Identity"],["directory","identity","Directory Service","Security & Identity"],
  ["managed-identity","identity","Managed Identity","Security & Identity"],["keyvault","key","Secrets / Key Vault","Security & Identity"],["kms","key","Key Management Service","Security & Identity"],
  ["secrets","key","Secrets Manager","Security & Identity"],["certificate","certificate","Certificate Authority","Security & Identity"],["policy","policy","Policy Engine","Security & Identity"],
  ["zero-trust","security","Zero Trust","Security & Identity"],["bastion","security","Bastion Host","Security & Identity"],["security-group","security","Security Group","Security & Identity"],
  ["compliance","security","Compliance","Security & Identity"],["vulnerability","security","Vulnerability Scanner","Security & Identity"],

  // AWS
  ["aws","aws","AWS","AWS"],["aws-vpc","vpc","Amazon VPC","AWS"],["aws-subnet","subnet","VPC Subnet","AWS"],["aws-ec2","vm","Amazon EC2","AWS"],
  ["aws-ecs","container","Amazon ECS","AWS"],["aws-eks","kubernetes","Amazon EKS","AWS"],["aws-fargate","container","AWS Fargate","AWS"],
  ["aws-lambda","function","AWS Lambda","AWS"],["aws-elb","loadbalancer","Elastic Load Balancing","AWS"],["aws-alb","loadbalancer","Application Load Balancer","AWS"],
  ["aws-nlb","loadbalancer","Network Load Balancer","AWS"],["aws-apigw","api","Amazon API Gateway","AWS"],["aws-cloudfront","cdn","Amazon CloudFront","AWS"],
  ["aws-route53","dns","Amazon Route 53","AWS"],["aws-waf","waf","AWS WAF","AWS"],["aws-shield","security","AWS Shield","AWS"],
  ["aws-iam","identity","AWS IAM","AWS"],["aws-cognito","identity","Amazon Cognito","AWS"],["aws-s3","storage","Amazon S3","AWS"],
  ["aws-ebs","storage","Amazon EBS","AWS"],["aws-efs","storage","Amazon EFS","AWS"],["aws-rds","database","Amazon RDS","AWS"],
  ["aws-aurora","database","Amazon Aurora","AWS"],["aws-dynamodb","database","Amazon DynamoDB","AWS"],["aws-elasticache","cache","Amazon ElastiCache","AWS"],
  ["aws-sqs","queue","Amazon SQS","AWS"],["aws-sns","eventbus","Amazon SNS","AWS"],["aws-eventbridge","eventbus","Amazon EventBridge","AWS"],
  ["aws-kinesis","stream","Amazon Kinesis","AWS"],["aws-msk","stream","Amazon MSK","AWS"],["aws-ecr","container","Amazon ECR","AWS"],
  ["aws-cloudwatch","monitor","Amazon CloudWatch","AWS"],["aws-cloudtrail","audit","AWS CloudTrail","AWS"],["aws-secrets","key","AWS Secrets Manager","AWS"],
  ["aws-kms","key","AWS KMS","AWS"],["aws-bedrock","ai","Amazon Bedrock","AWS"],["aws-opensearch","search","Amazon OpenSearch","AWS"],

  // Azure
  ["azure","azure","Microsoft Azure","Azure"],["azure-vnet","vpc","Azure Virtual Network","Azure"],["azure-subnet","subnet","Azure Subnet","Azure"],
  ["azure-vm","vm","Azure Virtual Machine","Azure"],["azure-vmss","cluster","Virtual Machine Scale Set","Azure"],["azure-aks","kubernetes","Azure Kubernetes Service","Azure"],
  ["azure-functions","function","Azure Functions","Azure"],["azure-appservice","application","Azure App Service","Azure"],["azure-containerapps","container","Azure Container Apps","Azure"],
  ["azure-acr","container","Azure Container Registry","Azure"],["azure-lb","loadbalancer","Azure Load Balancer","Azure"],["azure-appgw","loadbalancer","Azure Application Gateway","Azure"],
  ["azure-frontdoor","cdn","Azure Front Door","Azure"],["azure-cdn","cdn","Azure CDN","Azure"],["azure-apim","api","Azure API Management","Azure"],
  ["azure-dns","dns","Azure DNS","Azure"],["azure-firewall","firewall","Azure Firewall","Azure"],["azure-waf","waf","Azure WAF","Azure"],
  ["azure-vpngw","vpn","Azure VPN Gateway","Azure"],["azure-expressroute","network","Azure ExpressRoute","Azure"],["azure-entra","identity","Microsoft Entra ID","Azure"],
  ["azure-managed-id","identity","Azure Managed Identity","Azure"],["azure-keyvault","key","Azure Key Vault","Azure"],["azure-storage","storage","Azure Storage Account","Azure"],
  ["azure-blob","storage","Azure Blob Storage","Azure"],["azure-files","storage","Azure Files","Azure"],["azure-sql","database","Azure SQL Database","Azure"],
  ["azure-cosmos","database","Azure Cosmos DB","Azure"],["azure-redis","cache","Azure Cache for Redis","Azure"],["azure-servicebus","queue","Azure Service Bus","Azure"],
  ["azure-eventgrid","eventbus","Azure Event Grid","Azure"],["azure-eventhubs","stream","Azure Event Hubs","Azure"],["azure-monitor","monitor","Azure Monitor","Azure"],
  ["azure-loganalytics","logs","Log Analytics Workspace","Azure"],["azure-sentinel","siem","Microsoft Sentinel","Azure"],["azure-openai","ai","Azure OpenAI","Azure"],
  ["azure-aisearch","search","Azure AI Search","Azure"],

  // Google Cloud
  ["gcp","gcp","Google Cloud","Google Cloud"],["gcp-vpc","vpc","Google VPC","Google Cloud"],["gcp-subnet","subnet","VPC Subnet","Google Cloud"],
  ["gcp-compute","vm","Compute Engine","Google Cloud"],["gcp-gke","kubernetes","Google Kubernetes Engine","Google Cloud"],["gcp-cloudrun","container","Cloud Run","Google Cloud"],
  ["gcp-functions","function","Cloud Functions","Google Cloud"],["gcp-lb","loadbalancer","Cloud Load Balancing","Google Cloud"],["gcp-apigw","api","API Gateway","Google Cloud"],
  ["gcp-cdn","cdn","Cloud CDN","Google Cloud"],["gcp-dns","dns","Cloud DNS","Google Cloud"],["gcp-armor","waf","Cloud Armor","Google Cloud"],
  ["gcp-vpn","vpn","Cloud VPN","Google Cloud"],["gcp-interconnect","network","Cloud Interconnect","Google Cloud"],["gcp-iam","identity","Cloud IAM","Google Cloud"],
  ["gcp-secrets","key","Secret Manager","Google Cloud"],["gcp-kms","key","Cloud KMS","Google Cloud"],["gcp-storage","storage","Cloud Storage","Google Cloud"],
  ["gcp-persistentdisk","storage","Persistent Disk","Google Cloud"],["gcp-cloudsql","database","Cloud SQL","Google Cloud"],["gcp-alloydb","database","AlloyDB","Google Cloud"],
  ["gcp-spanner","database","Cloud Spanner","Google Cloud"],["gcp-firestore","database","Firestore","Google Cloud"],["gcp-bigtable","database","Bigtable","Google Cloud"],
  ["gcp-memorystore","cache","Memorystore","Google Cloud"],["gcp-pubsub","queue","Pub/Sub","Google Cloud"],["gcp-dataflow","stream","Dataflow","Google Cloud"],
  ["gcp-dataproc","cluster","Dataproc","Google Cloud"],["gcp-vertex","ai","Vertex AI","Google Cloud"],["gcp-logging","logs","Cloud Logging","Google Cloud"],
  ["gcp-monitoring","monitor","Cloud Monitoring","Google Cloud"],

  // Containers & DevOps
  ["kubernetes","kubernetes","Kubernetes","Containers & DevOps"],["k8s-node","server","Kubernetes Node","Containers & DevOps"],["k8s-pod","container","Kubernetes Pod","Containers & DevOps"],
  ["k8s-deployment","cluster","Kubernetes Deployment","Containers & DevOps"],["k8s-service","service","Kubernetes Service","Containers & DevOps"],["k8s-ingress","gateway","Kubernetes Ingress","Containers & DevOps"],
  ["k8s-configmap","policy","ConfigMap","Containers & DevOps"],["k8s-secret","key","Kubernetes Secret","Containers & DevOps"],["docker","container","Docker","Containers & DevOps"],
  ["container-registry","container","Container Registry","Containers & DevOps"],["jenkins","pipeline","Jenkins","Containers & DevOps"],["github-actions","pipeline","GitHub Actions","Containers & DevOps"],
  ["gitlab-ci","pipeline","GitLab CI/CD","Containers & DevOps"],["terraform","terraform","Terraform","Containers & DevOps"],["ansible","automation","Ansible","Containers & DevOps"],
  ["argocd","pipeline","Argo CD","Containers & DevOps"],["helm","package","Helm","Containers & DevOps"],["api-dev","api","Developer Portal","Containers & DevOps"],

  // Data, Integration & AI
  ["database","database","Database","Data & AI"],["sql","database","SQL Database","Data & AI"],["nosql","database","NoSQL Database","Data & AI"],
  ["warehouse","database","Data Warehouse","Data & AI"],["datalake","storage","Data Lake","Data & AI"],["lakehouse","storage","Data Lakehouse","Data & AI"],
  ["etl","pipeline","ETL / Data Pipeline","Data & AI"],["kafka","stream","Apache Kafka","Data & AI"],["eventstream","stream","Event Stream","Data & AI"],
  ["messagebroker","queue","Message Broker","Data & AI"],["vector","vector","Vector Database","Data & AI"],["search","search","Search Engine","Data & AI"],
  ["llm","ai","LLM / AI Model","Data & AI"],["ai-agent","ai","AI Agent","Data & AI"],
  ["embedding","ai","Embedding Service","Data & AI"],["featurestore","database","Feature Store","Data & AI"],["mlflow","ai","ML Lifecycle","Data & AI"],

  // Observability & Enterprise
  ["monitoring","monitor","Monitoring","Observability & Enterprise"],["logs","logs","Log Analytics","Observability & Enterprise"],["tracing","monitor","Distributed Tracing","Observability & Enterprise"],
  ["metrics","monitor","Metrics","Observability & Enterprise"],["alerting","monitor","Alerting","Observability & Enterprise"],["servicenow","service","ServiceNow","Observability & Enterprise"],
  ["itsm","service","ITSM","Observability & Enterprise"],["confluence","document","Knowledge Base","Observability & Enterprise"],["ticket","service","Incident / Ticket","Observability & Enterprise"],
  ["backup","storage","Backup","Observability & Enterprise"],["dr","storage","Disaster Recovery","Observability & Enterprise"],["rubrik","storage","Rubrik","Observability & Enterprise"],
  ["qualys","security","Qualys","Observability & Enterprise"],["zabbix","monitor","Zabbix","Observability & Enterprise"],["splunk","siem","Splunk","Observability & Enterprise"],
  ["newrelic","monitor","New Relic","Observability & Enterprise"],["solarwinds","monitor","SolarWinds","Observability & Enterprise"]
];
const $ = id => document.getElementById(id);
const canvas=$("canvas"), inner=$("canvasInner"), nodesEl=$("nodes"), edgesEl=$("edges");
const uid=()=>`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`;
const esc=s=>String(s??"").replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
const libEntry=t=>CATALOG.find(x=>x[0]===t)||[t,"application",t,"Core Architecture"];
const libName=t=>libEntry(t)[2];
const libIcon=t=>iconSvg(libEntry(t)[1], libEntry(t)[0]);
const libCategory=t=>libEntry(t)[3];


/* ---------- local professional SVG icon system ---------- */
const ICON_PATHS={
 cloud:`<path d="M7 18h10.5a4.5 4.5 0 0 0 .4-9A6 6 0 0 0 6.5 7.7 4.2 4.2 0 0 0 7 18Z"/>`,
 azure:`<path d="M13.5 3 7 16h5.2l2.2-4.2 2.4 4.2h3.7L13.5 3Z"/><path d="M4 17h8.2l-2.1-3.8L4 17Z"/>`,
 aws:`<path d="M5 15c3 2.1 7 2.7 11 1.4"/><path d="M16 14.5 18 17l-3 .4"/><path d="M6 12.5V7.8l4-2.3 4 2.3v4.7l-4 2.3-4-2.3Z"/>`,
 gcp:`<path d="M6 16.5 4.7 14A5 5 0 0 1 9 6.2l2.1 3.6A2.1 2.1 0 0 0 8.9 13L10 15H6Z"/><path d="M11 6.2 13.3 6a5 5 0 0 1 4.1 8l-2.1-1.2a2.2 2.2 0 0 0-1.9-3.2H11V6.2Z"/><path d="M7 16h9"/>`,
 internet:`<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.2 2.3 3.2 5 3.2 8s-1 5.7-3.2 8c-2.2-2.3-3.2-5-3.2-8S9.8 6.3 12 4Z"/>`,
 user:`<circle cx="12" cy="8" r="3"/><path d="M5.5 19a6.5 6.5 0 0 1 13 0"/>`,
 client:`<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M9 20h6M12 16v4"/>`,
 browser:`<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 8h16M8 6h.01M11 6h.01M14 6h.01"/>`,
 mobile:`<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M10 18h4"/>`,
 server:`<rect x="4" y="4" width="16" height="6" rx="1"/><rect x="4" y="14" width="16" height="6" rx="1"/><path d="M7 7h.01M7 17h.01"/>`,
 vm:`<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9h8v6H8zM12 3v2M12 19v2"/>`,
 cluster:`<circle cx="12" cy="6" r="2.5"/><circle cx="6" cy="16" r="2.5"/><circle cx="18" cy="16" r="2.5"/><path d="m10.2 8-3 5.7M13.8 8l3 5.7M8.5 16h7"/>`,
 application:`<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 8h8M8 12h5M8 16h3"/>`,
 microservice:`<circle cx="7" cy="12" r="3"/><circle cx="17" cy="7" r="3"/><circle cx="17" cy="17" r="3"/><path d="m9.6 10.7 4.8-2.5M9.6 13.3l4.8 2.5"/>`,
 service:`<path d="M7 5h10l2 3v8l-2 3H7l-2-3V8l2-3Z"/><path d="M8 9h8M8 13h5"/>`,
 container:`<path d="m5 8 7-4 7 4v8l-7 4-7-4V8Z"/><path d="M5 8l7 4 7-4M12 12v8"/>`,
 storage:`<path d="M5 6h14v12H5z"/><path d="M8 9h8M8 12h8M8 15h5"/>`,
 database:`<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>`,
 cache:`<path d="M5 7c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3Z"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>`,
 queue:`<path d="M4 7h13M4 12h13M4 17h13"/><path d="m15 5 3 2-3 2M15 10l3 2-3 2M15 15l3 2-3 2"/>`,
 eventbus:`<circle cx="6" cy="12" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="18" cy="17" r="2"/><path d="M8 11l8-3M8 13l8 3"/>`,
 stream:`<path d="M4 8c3-3 5-3 8 0s5 3 8 0M4 12c3-3 5-3 8 0s5 3 8 0M4 16c3-3 5-3 8 0s5 3 8 0"/>`,
 api:`<path d="M5 12h14M15 7l5 5-5 5M9 17l-5-5 5-5"/>`,
 gateway:`<path d="M4 12h16M7 7l-3 5 3 5M17 7l3 5-3 5"/>`,
 loadbalancer:`<path d="M12 4v16M5 8h14M5 16h14"/><circle cx="5" cy="8" r="2"/><circle cx="19" cy="8" r="2"/><circle cx="5" cy="16" r="2"/><circle cx="19" cy="16" r="2"/>`,
 firewall:`<path d="M5 4h14v16H5z"/><path d="M5 8h14M5 12h14M5 16h14M10 4v4M15 8v4M10 12v4M15 16v4"/>`,
 waf:`<path d="M6 4h12l2 4-2 12H6L4 8l2-4Z"/><path d="M8 9h8M8 13h6M8 17h4"/>`,
 vpn:`<path d="M6 10V8a6 6 0 0 1 12 0v2"/><rect x="5" y="10" width="14" height="10" rx="2"/><circle cx="12" cy="15" r="1"/>`,
 dns:`<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2 2.2 3 4.8 3 8s-1 5.8-3 8"/>`,
 cdn:`<circle cx="12" cy="12" r="3"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="m7 7 3 3M17 7l-3 3M7 17l3-3M17 17l-3-3"/>`,
 network:`<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="7" r="2.5"/><circle cx="18" cy="17" r="2.5"/><path d="M8.3 10.8 15.7 8.2M8.3 13.2l7.4 2.6"/>`,
 subnet:`<rect x="4" y="4" width="16" height="16" rx="2" stroke-dasharray="3 2"/><path d="M8 12h8M12 8v8"/>`,
 router:`<rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 12h10M8 10h.01M16 10h.01"/>`,
 switch:`<rect x="4" y="8" width="16" height="8" rx="2"/><path d="m7 12 3-2M7 12l3 2M17 12l-3-2M17 12l-3 2"/>`,
 proxy:`<path d="M5 7h14v10H5z"/><path d="M8 10h8M8 14h5"/>`,
 vpc:`<path d="M5 4h14v16H5z"/><path d="M9 8h6v8H9zM5 12h4M15 12h4"/>`,
 key:`<circle cx="8" cy="10" r="3"/><path d="m10 12 7 7M14 16l2-2M12 14l2-2"/>`,
 identity:`<circle cx="12" cy="8" r="3"/><path d="M6 19a6 6 0 0 1 12 0"/><path d="M17 5h3v4"/>`,
 security:`<path d="M12 3 19 6v5c0 4.5-2.8 7.5-7 10-4.2-2.5-7-5.5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/>`,
 siem:`<path d="M5 5h14v14H5z"/><path d="M8 15v-3M12 15V8M16 15v-5"/>`,
 certificate:`<path d="M6 4h10l3 3v13H6z"/><path d="M16 4v4h3M9 12h6M9 16h4"/>`,
 policy:`<path d="M5 5h14v14H5z"/><path d="M8 9h8M8 13h5M8 17h3"/>`,
 monitor:`<rect x="4" y="5" width="16" height="12" rx="2"/><path d="M7 13l3-3 2 2 4-5M9 20h6"/>`,
 logs:`<path d="M6 4h12v16H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>`,
 audit:`<path d="M6 4h12v16H6z"/><path d="M9 8h6M9 12h6M9 16h3"/>`,
 function:`<path d="M8 5c-2 2-2 10 0 12M16 5c2 2 2 10 0 12M6 12h12"/>`,
 ai:`<path d="M8 5h8l3 3v8l-3 3H8l-3-3V8l3-3Z"/><circle cx="10" cy="11" r="1"/><circle cx="14" cy="11" r="1"/><path d="M9 15h6M12 2v3"/>`,
 vector:`<path d="m5 16 5-5 4 4 5-7"/><path d="M5 19h14"/>`,
 search:`<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>`,
 pipeline:`<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="7" cy="7" r="2"/><circle cx="13" cy="12" r="2"/><circle cx="18" cy="17" r="2"/>`,
 terraform:`<path d="m5 5 7 4v7l-7-4V5ZM12 9l7-4v7l-7 4V9ZM12 16l7-4v7l-7 4v-7Z"/>`,
 automation:`<path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5"/><circle cx="12" cy="12" r="4"/>`,
 package:`<path d="m5 7 7-4 7 4-7 4-7-4ZM5 7v10l7 4 7-4V7M12 11v10"/>`,
 document:`<path d="M6 3h9l3 3v15H6z"/><path d="M15 3v4h3M9 11h6M9 15h6"/>`,
 region:`<path d="M4 7h16v10H4z"/><path d="M7 7v10M17 7v10M4 12h16"/>`,
 zone:`<path d="M5 5h14v14H5z"/><path d="M8 8h8v8H8z"/>`,
 environment:`<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h5M8 16h8"/>`,
 datacenter:`<path d="M5 4h14v16H5z"/><path d="M8 8h8v3H8zM8 13h8v3H8z"/><path d="M10 9.5h.01M10 14.5h.01"/>`,
 kubernetes:`<path d="m12 3 7 4v10l-7 4-7-4V7l7-4Z"/><circle cx="12" cy="12" r="2.5"/><path d="M12 5.5v4M12 14.5v4M5.8 8.5l3.5 2M14.7 13.5l3.5 2M18.2 8.5l-3.5 2M9.3 13.5l-3.5 2"/>`,
 function:`<path d="M8 5c-2 2-2 10 0 12M16 5c2 2 2 10 0 12M6 12h12"/>`,
 monitor:`<rect x="4" y="5" width="16" height="12" rx="2"/><path d="M7 13l3-3 2 2 4-5M9 20h6"/>`,
 logs:`<path d="M6 4h12v16H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>`,
 audit:`<path d="M6 4h12v16H6z"/><path d="M9 8h6M9 12h6M9 16h3"/>`,
 vpc:`<path d="M5 4h14v16H5z"/><path d="M9 8h6v8H9zM5 12h4M15 12h4"/>`,
 data:`<path d="M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3v12c0 1.7-3.1 3-7 3s-7-1.3-7-3V6Z"/><path d="M5 6c0 1.7 3.1 3 7 3s7-1.3 7-3M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>`,
};

const CATEGORY_ACCENT={
 "Core Architecture":"#52627a","Network & Internet":"#0f75b5","Security & Identity":"#9a4d19",
 "AWS":"#c56a00","Azure":"#2764f0","Google Cloud":"#3b65d1","Containers & DevOps":"#5a4db2",
 "Data & AI":"#7b4fb3","Observability & Enterprise":"#237a63"
};
function iconSvg(kind,id=""){
  const safeKind = ICON_PATHS[kind] ? kind : (ICON_PATHS[id] ? id : "application");
  const body = ICON_PATHS[safeKind] || ICON_PATHS.application;
  const accent = libEntrySafe(id)?.[3] || "Core Architecture";
  const color = CATEGORY_ACCENT[accent] || "#52627a";
  const vendor = ["aws","azure","gcp"].includes(safeKind) ? " vendor-mark" : "";
  return `<svg class="catalog-svg${vendor}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style="--icon-color:${color}">${body}</svg>`;
}
function libEntrySafe(t){ return CATALOG.find(x=>x[0]===t)||null; }

let model={version:5,name:"Untitled architecture",items:[],edges:[]};
let selected=new Set(), selectedEdge=null, tool="select", connector="elbow", lineStyle="solid";
let drawing=null, drag=null, edgeDrag=null, zoom=1, impact=false, undoStack=[], redoStack=[];

/* ---------- history ---------- */
function snap(){return JSON.stringify(model)}
function commit(){undoStack.push(snap());if(undoStack.length>80)undoStack.shift();redoStack=[]}
function undo(){if(!undoStack.length)return;cancelWire();redoStack.push(snap());model=JSON.parse(undoStack.pop());selected.clear();selectedEdge=null;render();status("Undo")}
function redo(){if(!redoStack.length)return;cancelWire();undoStack.push(snap());model=JSON.parse(redoStack.pop());selected.clear();selectedEdge=null;render();status("Redo")}
function status(s){$("status").textContent=s}
function getItem(id){return model.items.find(n=>n.id===id)}
function getEdge(id){return model.edges.find(e=>e.id===id)}
function centerOf(n){return[n.x+n.width/2,n.y+n.height/2]}

/* ---------- coordinates ---------- */
function canvasPoint(clientX,clientY){
 const r=canvas.getBoundingClientRect();
 return [(clientX-r.left-tx)/zoom,(clientY-r.top-ty)/zoom];
}
function portPoint(n,p){
 const [cx,cy]=centerOf(n);
 const [x,y]=p==="top"?[0,-n.height/2]:p==="right"?[n.width/2,0]:p==="bottom"?[0,n.height/2]:[-n.width/2,0];
 const q=(+n.rotation||0)*Math.PI/180;return[cx+x*Math.cos(q)-y*Math.sin(q),cy+x*Math.sin(q)+y*Math.cos(q)];
}
function nearestPort(n,x,y){
 let best="right",d=Infinity;
 ["top","right","bottom","left"].forEach(p=>{
   const q=portPoint(n,p),dd=(q[0]-x)**2+(q[1]-y)**2;
   if(dd<d){d=dd;best=p}
 });
 return best;
}
function objectAt(clientX,clientY){
 const el=document.elementFromPoint(clientX,clientY)?.closest(".node");
 return el?getItem(el.dataset.id):null;
}

/* ---------- items ---------- */
function addItem(kind,x,y,o={}){
 model.hidden=(model.hidden||[]).filter(l=>l!==$("activeLayer").value);const n={
   id:uid(),kind,x,y,width:o.width||150,height:o.height||76,z:o.z||Math.max(10,...stack41().map(q=>(q.z||0)+1)),
   label:o.label||"Item",type:o.type||"app",environment:o.environment||"Production",
   owner:o.owner||"",description:o.description||"",rotation:o.rotation||0,
   fill:o.fill||"#ffffff",stroke:o.stroke||"#64748b",text:o.text||"",src:o.src||"",
   shape:o.shape||null,layer:o.layer||$("activeLayer")?.value||"Architecture"
 };
 if(kind==="node"){n.label=o.label||libName(n.type);n.iconOnly=o.iconOnly!==false}
 if(kind==="shape"){n.width=o.width||170;n.height=o.height||100;n.shape=o.shape||"rectangle";n.label=o.label||n.shape[0].toUpperCase()+n.shape.slice(1)}
 if(kind==="image"){n.width=o.width||240;n.height=o.height||170}
 if(kind==="sticky"){n.width=180;n.height=150;n.text=o.text||"Double-click to edit"}
 if(kind==="comment"){n.width=220;n.height=90;n.text=o.text||"Comment"}
 if(kind==="pin"){n.width=28;n.height=28;n.label="📌"}
 if(kind==="text"){n.width=240;n.height=45;n.text=o.text||"Double-click to edit"}
 model.items.push(n);selected.clear();selected.add(n.id);selectedEdge=null;render();return n;
}

/* ---------- rendering ---------- */
function markerDefs(){
 return `<defs>
 <marker id="m-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker>
 <marker id="m-circle" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6"><circle cx="5" cy="5" r="3" fill="context-stroke"/></marker>
 <marker id="m-diamond" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7"><path d="M5 0L10 5L5 10L0 5z" fill="context-stroke"/></marker>
 </defs>`;
}
function markerAttr(e,which){if(!e.from&&!e.to)return "";
 const v=e[which+"Marker"]||"none";
 return v==="none"?"":` marker-${which}="url(#m-${v})"`;
}
function smoothPath(points){
  if(!points || points.length < 2) return "";
  if(points.length === 2){
    return `M ${points[0][0]} ${points[0][1]} L ${points[1][0]} ${points[1][1]}`;
  }

  // Catmull-Rom -> cubic Bézier conversion.
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for(let i=0;i<points.length-1;i++){
    const p0 = points[i-1] || points[i];
    const p1 = points[i];
    const p2 = points[i+1];
    const p3 = points[i+2] || p2;

    const c1x = p1[0] + (p2[0]-p0[0]) / 6;
    const c1y = p1[1] + (p2[1]-p0[1]) / 6;
    const c2x = p2[0] - (p3[0]-p1[0]) / 6;
    const c2y = p2[1] - (p3[1]-p1[1]) / 6;

    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

function normalizeFreeformPoints(points){
  if(!points || !points.length) return [];
  const out=[points[0]];
  for(let i=1;i<points.length;i++){
    const a=out[out.length-1], b=points[i];
    if(points.length===2||i===points.length-1||Math.hypot(b[0]-a[0],b[1]-a[1]) >= .6) out.push(b);
  }
  return out;
}

function edgePath(e){
  const a=getItem(e.from), b=getItem(e.to);

  // Standalone free-form/draw paths do not require attached nodes.
  if(e.type==="freeform" && e.points?.length){
    const pts=e.points.slice();if(a&&b){pts[0]=portPoint(a,e.fromPort);pts[pts.length-1]=portPoint(b,e.toPort)}return smoothPath(normalizeFreeformPoints(pts));
  }

  if(!a || !b) return "";

  const [x1,y1]=portPoint(a,e.fromPort||"right");
  const [x2,y2]=portPoint(b,e.toPort||"left");

  if(e.type==="curved"){
    const c=e.controls?.length===2
      ? e.controls
      : [[x1+(x2-x1)*.35,y1],[x1+(x2-x1)*.65,y2]];
    return `M ${x1} ${y1} C ${c[0][0]} ${c[0][1]}, ${c[1][0]} ${c[1][1]}, ${x2} ${y2}`;
  }

  if(e.type==="wavy"){
    const steps=Math.max(18,Math.min(80,Math.round(Math.hypot(x2-x1,y2-y1)/18)));
    const dx=(x2-x1)/steps, dy=(y2-y1)/steps;
    const len=Math.hypot(x2-x1,y2-y1)||1;
    const nx=-dy/len*12, ny=dx/len*12;
    let d=`M ${x1} ${y1}`;
    for(let i=1;i<=steps;i++){
      const t=i/steps;
      const s=Math.sin(t*Math.PI*(e.waves||3)*2)*(i===steps?0:1);
      d+=` L ${x1+dx*i+nx*s} ${y1+dy*i+ny*s}`;
    }
    return d;
  }

  if(e.type==="elbow"){
    if(e.waypoints?.length)return preciseRoute43(e,a,b);
    if(e.bend&&e.points?.length){let [x,y]=e.points[0];return rounded([[x1,y1],[x,y1],[x,y],[x2,y],[x2,y2]])} if(e.points?.length)return rounded([[x1,y1],...e.points,[x2,y2]]);if(e.midX==null)return route(e,a,b);
    const mx=e.midX??(x1+x2)/2;
    return `M ${x1} ${y1} L ${mx} ${y1} L ${mx} ${y2} L ${x2} ${y2}`;
  }

  return `M ${x1} ${y1} L ${x2} ${y2}`;
}
function edgeLabelPos(e,d=null){
 const a=getItem(e.from),b=getItem(e.to);if(!a||!b)return[0,0];
 if(Number.isFinite(e.lx)&&Number.isFinite(e.ly))return[e.lx,e.ly]
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',d||edgePath(e))
 const len=path.getTotalLength();if(!len){const [x,y]=centerOf(a);return[x,y-10]}
 const labelWidth=Math.min(220,Math.max(28,(e.label||'').length*8)),obstacles=model.items.filter(n=>visible(n)&&n.kind!=='frame'&&(n===a||n===b||ranks41.get(n.id)>ranks41.get(e.id))).map(visualBounds43)
 let best
 for(const f of [.5,.4,.6,.3,.7,.2,.8]){
 const at=f*len,p=path.getPointAtLength(at),p1=path.getPointAtLength(Math.max(0,at-2)),p2=path.getPointAtLength(Math.min(len,at+2)),horizontal=Math.abs(p2.x-p1.x)>=Math.abs(p2.y-p1.y)
 const options=horizontal?[[p.x,p.y-11],[p.x,p.y+19]]:[[p.x+labelWidth/2+8,p.y+5],[p.x-labelWidth/2-8,p.y+5]]
 for(const q of options){best??=q;const rect={left:q[0]-labelWidth/2,right:q[0]+labelWidth/2,top:q[1]-17,bottom:q[1]+4};if(!obstacles.some(o=>overlap42(rect,o,3)))return q}
 }
 return best||[path.getPointAtLength(len/2).x,path.getPointAtLength(len/2).y-11]
}
function renderEdges(){
 edgesEl.innerHTML="<svg width=0 height=0>"+markerDefs()+"</svg>";
 const impacted=impact&&selected.size?new Set(downstream([...selected][0])):new Set();
 model.edges.filter(shown).forEach(e=>{const edgesEl=edgeCanvas41(e);
   const d=edgePath(e),sel=selectedEdge===e.id||selected.has(e.from)&&selected.has(e.to);
   const cls=`edge ${sel&&e.from?"selected ":""}${impacted.has(e.to)?"impact ":""}`;
   const dash=e.style==="dashed"?"stroke-dasharray:8 5;":e.style==="dotted"?"stroke-dasharray:2 5;":"";
   const common=`stroke-linecap="round" stroke-linejoin="round" opacity="${Number(e.alpha??1)}" data-edge-id="${e.id}" d="${d}" stroke="${e.color||"#52627a"}" stroke-width="${e.width||2}" style="stroke:${e.color||"#52627a"};stroke-width:${e.width||2};${dash}"${markerAttr(e,"start")}${markerAttr(e,"end")}`;
   edgesEl.insertAdjacentHTML("beforeend",`<path class="edge-hit" data-edge-id="${e.id}" d="${d}" fill="none" stroke="transparent" stroke-width="14" pointer-events="stroke"></path><path class="${cls}" ${common}></path>`);
   animateRoute(e,d,edgesEl);if(e.label){const [x,y]=edgeLabelPos(e,d);edgesEl.insertAdjacentHTML("beforeend",`<text class="edge-label" data-label-id="${e.id}" x="${x}" y="${y}">${esc(e.label)}</text>`)}
   if(selectedEdge===e.id&&e.from){
     if(e.type==="curved"&&e.controls?.length===2)e.controls.forEach((p,i)=>edgesEl.insertAdjacentHTML("beforeend",`<circle class="edge-control" data-edge-control="${e.id}" data-index="${i}" cx="${p[0]}" cy="${p[1]}" r="5"></circle>`));
     if(e.type==="freeform"&&e.points?.length){
       // Free-form paths are rendered as real strokes, not dotted control-point
       // rings. Keep the path clean while selected; the user can still move the
       // entire connector using the normal selection/drag behavior.
     }
     if(e.type==="elbow"&&getItem(e.from)&&getItem(e.to)){if(e.waypoints?.length)waypointHandles43(e,edgesEl);else bendHandle(e,edgesEl)}
   }
 });
 if(drawing?.points?.length){const edgesEl=edgeCanvas41(null);
   const s=drawing.source;
   let previewPoints=normalizeFreeformPoints(drawing.points);
   if(s){
     const start=portPoint(s,drawing.sourcePort);
     previewPoints=[start,...previewPoints];
   }
   const d=smoothPath(previewPoints);
   edgesEl.insertAdjacentHTML("beforeend",
     `<path class="edge preview4" stroke-dasharray="${s?'none':$('inkPattern41').value==='dashed'?'8 5':$('inkPattern41').value==='dotted'?'2 5':'none'}" d="${d}" stroke="${s?lineColor():penColor()}" stroke-width="${s?lineWidth():penWidth()}" fill="none" ${s?'marker-end="url(#m-arrow)"':''} stroke-linecap="round" opacity="${s?1:penAlpha()}"></path>`);
 }
}
function renderItem(n){
 const el=document.createElement("div");
 const selectedNow=selected.has(n.id);
 el.style.setProperty("--tone",n.stroke||"#52627a");el.dataset.id=n.id;el.style.left=n.x+"px";el.style.top=n.y+"px";el.style.width=n.width+"px";el.style.height=n.height+"px";el.style.zIndex=n.z;
 el.style.transform=`rotate(${n.rotation||0}deg)`;
 el.style.background=n.fill||"#fff";el.style.borderColor=n.stroke||"#64748b";
 if(n.kind==="node"&&n.iconOnly){el.className="node service-icon "+(selectedNow?"selected":"");el.innerHTML=iconBody(n)}else if(n.kind==="frame"){
   el.className="node frame "+(selectedNow?"selected":"")
   el.textContent=n.label
   el.style.zIndex=n.z;el.style.setProperty("--frame",n.fill||"#eef4ff")
 }else if(n.kind==="shape"){
   el.className=`node shape-node shape-${n.shape} ${selectedNow?"selected":""}`;
   if(polygons[n.shape]){
    el.style.background="transparent";el.style.border="none"
    el.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"><polygon vector-effect="non-scaling-stroke" points="${polygons[n.shape]}" stroke="${n.stroke}" fill="${n.fill}" stroke-width="2"/></svg><span class="shape-label">${esc(n.label)}</span>`
   }else el.innerHTML=`<span class="shape-label">${esc(n.label)}</span>`;
 }else if(n.kind==="image"){
   el.className=`node image-node ${selectedNow?"selected":""}`;
   el.innerHTML=`<img alt="${esc(n.label)}" src="${esc(n.src)}">`
 }else if(n.kind==="sticky"){
   el.className=`sticky-note ${selectedNow?"selected":""}`;
   el.innerHTML=`<textarea>${esc(n.text)}</textarea>`;
 }else if(n.kind==="comment"){
   el.className=`comment-node ${selectedNow?"selected":""}`;
   el.innerHTML=`<strong>Comment</strong><div>${esc(n.text)}</div>`;
 }else if(n.kind==="pin"){
   el.className=`pin-node ${selectedNow?"selected":""}`;el.textContent="📌";
 }else if(n.kind==="text"){
   el.className=`node text-node ${selectedNow?"selected":""}`;el.innerHTML=`<div>${esc(n.text)}</div>`;
 }else{
   el.className=`node ${selectedNow?"selected":""}`;
   el.innerHTML=`<div class="node-content"><span class="node-icon">${libIcon(n.type)}</span><span class="node-type">${esc(libName(n.type))}</span><span class="node-title">${esc(n.label)}</span><span class="node-meta">${esc(n.environment)}${n.owner?" · "+esc(n.owner):""}</span></div>`;
 }
 if(["node","shape","image","text"].includes(n.kind)){
   ["top","right","bottom","left"].forEach(p=>{
     const q=document.createElement("span");q.className=`connection-port ${p}`;q.dataset.port=p;el.appendChild(q)
   });
 }
 ["nw","ne","sw","se"].forEach(p=>{const h=document.createElement("span");h.className=`resize-handle ${p}`;h.dataset.resize=p;el.appendChild(h)});
 el.addEventListener("pointerdown",onItemPointerDown);
 if(n.kind!=="sticky")el.addEventListener("dblclick",()=>inlineLabel(n));
 if(n.kind==="sticky")el.querySelector("textarea").addEventListener("input",ev=>{n.text=ev.target.value;save()});
 decorate(el,n);el.style.setProperty("z-index",ranks41.get(n.id),"important");if(locked41(n))el.classList.add("locked41");(n.kind==="frame"?framesLayer:nodesEl).appendChild(el);
}
function renderInspector(){
 const n=selected.size===1?getItem([...selected][0]):null;
 $("inspectorEmpty").hidden=!!n||!!selectedEdge;
 $("inspector").hidden=!n;
 $("edgeInspector").hidden=!getEdge(selectedEdge)?.from;
 if(n){
   $("nodeLabel").value=(["text","sticky","comment"].includes(n.kind)?n.text:n.label)||"";
   $("nodeType").value=n.kind==="node"?libName(n.type):n.kind==="shape"?`Shape: ${n.shape}`:n.kind;
   $("nodeEnvironment").value=n.environment||"Production";$("nodeOwner").value=n.owner||"";
   $("nodeDescription").value=n.description||"";$("nodeWidth").value=Math.round(n.width);$("nodeHeight").value=Math.round(n.height);
   $("nodeRotation").value=n.rotation||0;$("nodeRotation").disabled=n.kind==="frame";$("nodeFill").value=n.tint||n.fill||"#ffffff";$("nodeStroke").value=n.stroke?.startsWith("#")?n.stroke:"#64748b";
   $("nodeLayer").value=n.layer||"Architecture";
 }
 if(selectedEdge){
   const e=getEdge(selectedEdge);
   if(e?.from){$("edgeLabelInspector").value=e.label||"";$("edgeStyleInspector").value=e.style||"solid";$("edgeWidthInspector").value=e.width||2;$("edgeColorInspector").value=e.color||"#52627a";
      $("startMarker").value=e.startMarker||"none";$("endMarker").value=e.endMarker||"arrow";$("lineStyle").value=e.style||"solid";$("lineWidth").value=e.width||2;$("lineColor").value=e.color||"#52627a";$("edgeLabel").value=e.label||"";}
 }
}
function render(){parents41();layerState41();tidyTimeline45();
 $("diagramName").value=model.name;
 framesLayer.replaceChildren();nodesEl.innerHTML="";canvas.classList.toggle("inkBoard",model.background==="ink");canvas.classList.toggle("cleanBoard",!!model.clean);
 model.items.filter(visible).sort((a,b)=>(a.z||10)-(b.z||10)).forEach(renderItem);
 renderEdges();renderInspector();syncFormat();
 $("canvasEmpty").style.display=model.items.length||model.edges.length?"none":"block";
 renderImpact();updateZoom(); refresh();paintTimeline45();
}

/* ---------- selection / manipulation ---------- */
function clearSelection(){cancelWire();selected.clear();selectedEdge=null}
function selectItem(id,multi=false,quick=false){if(!multi)selected.clear();selected.add(id);const g=getItem(id)?.group;if(g)model.items.filter(n=>n.group===g&&visible(n)&&!locked41(n)).forEach(n=>selected.add(n.id));selectedEdge=null;if(quick)renderSelection45();else render()}
function onItemPointerDown(ev){
 if(ev.target.matches("textarea")){ev.stopPropagation();return}if(ev.button!==0)return;
 ev.stopPropagation();
 const n=getItem(ev.currentTarget.dataset.id);
 if(ev.detail>=2&&tool==="select"&&!ev.target.dataset.port&&!ev.target.dataset.resize){inlineLabel(n);return}if(ev.target.dataset.resize){startResize(ev,n,ev.target.dataset.resize);return}
 if(tool==="connector"&&connector==="freeform"&&!armed){beginConnector(ev,n,ev.target.dataset.port||nearestPort(n,...canvasPoint(ev.clientX,ev.clientY)));return}if((ev.target.dataset.port||tool==="connector")&&["node","shape","image","text"].includes(n.kind)){wireDown(ev,n,ev.target.dataset.port);return}
 if(tool==="connector"){
   status("Connect an icon, shape, text or image.");
   return;
 }
 if(tool==="pan")return;
 if(!selected.has(n.id)||ev.shiftKey)selectItem(n.id,ev.shiftKey||ev.ctrlKey||ev.metaKey,true);
 if(selectedRoots43().some(n=>!canTranslate43(n))){status("Unlock the layer containing nested content before moving this frame.");return}
 const moving=new Set(selected)
 for(const f of model.items.filter(x=>selected.has(x.id)&&x.kind==="frame"))
 for(const child of children41(f.id))if(!locked41(child))moving.add(child.id)
 drag={routes:model.edges.filter(e=>moving.has(e.from)&&moving.has(e.to)).map(e=>[e,structuredClone(e)]),ids:[...moving],startX:ev.clientX,startY:ev.clientY,orig:new Map([...moving].map(id=>{const q=getItem(id);return[id,[q.x,q.y]]}))};

}
function startResize(ev,n,corner){
 ev.stopPropagation();
 drag={resize:true,id:n.id,corner,startX:ev.clientX,startY:ev.clientY,orig:[n.x,n.y,n.width,n.height]}
}
function moveDrag(ev){
 if(!drag)return; if(Math.hypot(ev.clientX-drag.startX,ev.clientY-drag.startY)<1&&!drag.saved)return; if(!drag.saved){snapshotEdit43(drag);drag.saved=true}
 const dx=(ev.clientX-drag.startX)/zoom,dy=(ev.clientY-drag.startY)/zoom;
 if(drag.resize){
   const n=getItem(drag.id),[x,y,w,h]=drag.orig;
   const snap=v=>ev.altKey?v:grid(v);
   if(drag.corner.includes("e"))n.width=Math.max(25,snap(x+w+dx)-x);
   if(drag.corner.includes("s"))n.height=Math.max(25,snap(y+h+dy)-y);
   if(drag.corner.includes("w")){n.width=Math.max(25,x+w-snap(x+dx));n.x=x+w-n.width}
   if(drag.corner.includes("n")){n.height=Math.max(25,y+h-snap(y+dy));n.y=y+h-n.height}
 if(n.aspect){const ratio=w/h,byW=Math.abs(n.width-w)/w,byH=Math.abs(n.height-h)/h;if(byW>=byH)n.height=n.width/ratio;else n.width=n.height*ratio;if(drag.corner.includes("n"))n.y=y+h-n.height;if(drag.corner.includes("w"))n.x=x+w-n.width}
 if(n.kind==="frame")contain41(n)
 }else moveAligned(dx,dy,ev.altKey)
 liveMove()
}
function editItem(n){
 const value=prompt("Edit label / text:",["sticky","text","comment"].includes(n.kind)?n.text:n.label);
 if(value===null)return;commit();
 if(["sticky","text","comment"].includes(n.kind))n.text=value;else n.label=value;
 render();status("Item updated.")
}

/* ---------- connectors ---------- */
function beginConnector(ev,n,port){
 tool="connector";
 setTool("connector");
 const p=portPoint(n,port);
 drawing={
   mode:"connector",
   source:n,
   sourcePort:port,
   points:[p],
   pointerId:ev.pointerId
 };
 selected.clear();
 selected.add(n.id);
 selectedEdge=null;
 ev.currentTarget?.setPointerCapture?.(ev.pointerId);
 status(`Connecting from ${n.label||n.kind}. Drag to another object and release.`);
}

function beginFreeDraw(ev, mode="draw"){
 const p=canvasPoint(ev.clientX,ev.clientY);
 drawing={
   mode,
   source:null,
   sourcePort:null,
   points:[p],
   pointerId:ev.pointerId
 };
 canvas.setPointerCapture?.(ev.pointerId);
 status(mode==="draw"
   ? "Draw: drag across the canvas, then release."
   : "Free-form connector: drag the path, then release.");
}
function finishDrawing(ev){
  if(!drawing) return;

  const currentPoint=canvasPoint(ev.clientX,ev.clientY);
  if(drawing.points.length===0 ||
     Math.hypot(
       currentPoint[0]-drawing.points[drawing.points.length-1][0],
       currentPoint[1]-drawing.points[drawing.points.length-1][1]
     ) > 1){
    drawing.points.push(currentPoint);
  }

  const pts=normalizeFreeformPoints(drawing.points);
  const hit=objectAt(ev.clientX,ev.clientY);

  // Connector mode: if it started on a node and ended over another node,
  // create a real edge and snap its final point to the target port.
  if(drawing.mode==="connector" && drawing.source && hit && hit.id!==drawing.source.id){
    commit();

    const p=currentPoint;
    const toPort=nearestPort(hit,p[0],p[1]);
    const targetPoint=portPoint(hit,toPort);

    let pathPoints=pts.slice();
    if(pathPoints.length<2){
      pathPoints=[portPoint(drawing.source,drawing.sourcePort),targetPoint];
    }else{
      pathPoints[0]=portPoint(drawing.source,drawing.sourcePort);
      pathPoints[pathPoints.length-1]=targetPoint;
    }

    const e={
      id:uid(),
      from:drawing.source.id,
      to:hit.id,
      fromPort:drawing.sourcePort,
      toPort,
      type:connector,
      style:$("lineStyle").value,
      width:lineWidth(),
      color:lineColor(),
      startMarker:startMarker(),
      endMarker:endMarker(),
      label:$("edgeLabel").value.trim(),
      waves:3
    };

    if(e.type==="curved"){
      const a=pathPoints[0], b=pathPoints[pathPoints.length-1];
      e.controls=[
        [a[0]+(b[0]-a[0])*.35,a[1]],
        [a[0]+(b[0]-a[0])*.65,b[1]]
      ];
    }

    if(e.type==="elbow"){
      const a=pathPoints[0], b=pathPoints[pathPoints.length-1];
      delete e.midX;
    }

    if(e.type==="freeform"){
      e.points=pathPoints;
    }

    e.layer=model.active||'Architecture';if(!e.from)e.z=Math.max(11,...stack41().map(q=>(q.z||0)+1));model.edges.push(e);
    selected.clear();
    selectedEdge=e.id;
    drawing=null;
    try{canvas.releasePointerCapture?.(ev.pointerId)}catch{}
    render();
    status("Connector created. Select it to edit style and shape.");
    return;
  }

  // Draw/free-form mode: create a standalone smooth path.
  if(drawing.mode==="draw"){if(pts.length===1)pts.push([pts[0][0]+.02,pts[0][1]]);
    commit();

    const e={
      id:uid(),
      from:null,
      to:null,
      fromPort:null,
      toPort:null,
      type:"freeform",
      style:$('inkPattern41').value,width:penWidth(),color:penColor(),alpha:penAlpha(),
      startMarker:"none",endMarker:"none",
      label:"",
      points:pts
    };

    e.layer=model.active||'Architecture';if(!e.from)e.z=Math.max(11,...stack41().map(q=>(q.z||0)+1));model.edges.push(e);
    selectedEdge=e.id;
    drawing=null;
    try{canvas.releasePointerCapture?.(ev.pointerId)}catch{}
    render();
    status("Free-form drawing created. Select it to edit.");
    return;
  }

  drawing=null;
  try{canvas.releasePointerCapture?.(ev.pointerId)}catch{}
  renderEdges();
}
function lineWidth(){return Math.max(1,Math.min(12,+$("lineWidth").value||2))}
function lineColor(){return $("lineColor").value||"#52627a"}
function startMarker(){return $("startMarker").value||"none"}
function endMarker(){return $("endMarker").value||"arrow"}
function onEdgePointerDown(ev){
 if(ev.button!==0)return;ev.stopPropagation();
 const id=ev.target.dataset.edgeId;
 if(!id)return;
 selectedEdge=id;selected.clear();renderSelection45();status("Selection ready. Open Properties to edit.")
}
function onEdgeControlDown(ev){
 ev.stopPropagation();
 if(ev.button!==0)return;
 const id=ev.target.dataset.edgeControl||ev.target.dataset.edgeMid||ev.target.dataset.edgeWaypoint;
 const e=getEdge(id);if(!e||locked41(e))return;
 const origin=[ev.clientX,ev.clientY];
 if(ev.target.dataset.edgeWaypoint)edgeDrag={id,index:+ev.target.dataset.index,waypoint:true,origin};
 else if(ev.target.dataset.edgeControl)edgeDrag={id,index:+ev.target.dataset.index,origin};
 else edgeDrag={id,mid:true,origin};
}
function moveEdgeControl(ev){
 if(!edgeDrag)return;
 const e=getEdge(edgeDrag.id);if(!e)return;
 if(!edgeDrag.before&&Math.hypot(ev.clientX-edgeDrag.origin[0],ev.clientY-edgeDrag.origin[1])<1)return;
 snapshotEdit43(edgeDrag);const p=canvasPoint(ev.clientX,ev.clientY);
 if(edgeDrag.waypoint){e.waypoints[edgeDrag.index]=ev.altKey?p:p.map(grid)}
 else if(edgeDrag.mid){e.points=[p];e.bend=true;delete e.midX}
 else if(e.type==="curved")e.controls[edgeDrag.index]=p;
 else if(e.type==="freeform")e.points[edgeDrag.index]=p;
 edgeGeometry45(e)
}
edgesEl.addEventListener("pointerdown",ev=>{
 if(ev.target.classList.contains("edge-control")){onEdgeControlDown(ev);return}
 if(ev.target.classList.contains("edge")||ev.target.classList.contains("edge-hit"))onEdgePointerDown(ev)
});
document.addEventListener("pointermove",ev=>{
 if(drawing){
   if(drawing.pointerId!=null && ev.pointerId!==drawing.pointerId) return;
   const p=canvasPoint(ev.clientX,ev.clientY);
   const last=drawing.points[drawing.points.length-1];
   if(!last || Math.hypot(p[0]-last[0],p[1]-last[1])>1/zoom){
     if(drawing.points.length<10000)drawing.points.push(p);else drawing.points[drawing.points.length-1]=p;
     renderDrawingPreview45();
   }
   return;
 }
 if(edgeDrag){moveEdgeControl(ev);return}
 if(drag)queueMove(ev)
});
document.addEventListener("pointerup",ev=>{
 if(drawing){finishDrawing(ev);return}
 if(drag){flushMove();const changed=drag.saved;if(changed)release41();drag=null;if(changed)render();else renderSelection45()};if(edgeDrag){const changed=edgeDrag.before!==undefined;edgeDrag=null;if(changed)render();else renderSelection45()}
});

/* ---------- canvas tools ---------- */
canvas.addEventListener("pointerdown",ev=>{
 if(ev.button!==0||document.body.classList.contains("presenting"))return;
 if(ev.target.closest(".node")||ev.target.closest(".edge"))return;
 if(tool==="connector"){
   cancelWire(); status("Connect: start on a component or its port, then drag to another component.");
   return;
 }
 if(tool==="draw"){clearSelection();beginFreeDraw(ev,"draw");return}
 const p=canvasPoint(ev.clientX,ev.clientY);
 if(tool==="text"){commit();const n=addItem("text",p[0],p[1],{text:"Text"});setTool("select");requestAnimationFrame(()=>inlineLabel(n));return}
 if(tool==="sticky"){commit();addItem("sticky",p[0],p[1]);setTool("select");requestAnimationFrame(()=>nodesEl.querySelector(".sticky-note.selected textarea")?.select());return}
 if(tool==="comment"){commit();const n=addItem("comment",p[0],p[1]);setTool("select");requestAnimationFrame(()=>inlineLabel(n));return}
 if(tool==="pin"){commit();addItem("pin",p[0],p[1]);setTool("select");return}
 startBox(ev)
});

/* ---------- library ---------- */
function renderPalette(filter=""){
 const q=filter.trim().toLowerCase();
 const filtered=CATALOG.filter(x=>!q||x[2].toLowerCase().includes(q)||x[0].toLowerCase().includes(q)||x[3].toLowerCase().includes(q));
 const groups=[...new Set(filtered.map(x=>x[3]))].sort((a,b)=>Number(b==="Cloud icons")-Number(a==="Cloud icons"));
 $("palette").innerHTML=groups.map(category=>{
   const items=filtered.filter(x=>x[3]===category);
   return `<div class="library-category ${!q&&category!=="Cloud icons"?"collapsed":""}" data-category="${esc(category)}">
     <button class="library-category-title" type="button" data-category-toggle="${esc(category)}">
       <span>${esc(category)}</span><span class="category-count">${items.length}</span><span class="category-chevron">⌄</span>
     </button>
     <div class="palette palette-category-grid">
       ${items.map(([t,i,n])=>`<button class="palette-item" draggable="true" data-type="${t}" title="${esc(n)}">
         <span class="palette-icon">${art(n,t,33)}</span><span class="palette-label">${esc(n)}</span>
       </button>`).join("")}
     </div>
   </div>`;
 }).join("");

 document.querySelectorAll("[data-category-toggle]").forEach(btn=>{
   btn.addEventListener("click",()=>{
     const box=btn.closest(".library-category");
     box.classList.toggle("collapsed");
   });
 });

 document.querySelectorAll(".palette-item").forEach(b=>{
   b.addEventListener("click",()=>{
     const r=canvas.getBoundingClientRect(),p=canvasPoint(r.left+canvas.clientWidth/2,r.top+canvas.clientHeight/2);
     insertService(b.dataset.type,p,true);
     status(`${libName(b.dataset.type)} added.`);
   });
   b.addEventListener("dragstart",e=>{
     e.dataTransfer.effectAllowed="copy";
     e.dataTransfer.setData("application/x-architecture-type",b.dataset.type);
     e.dataTransfer.setData("text/plain",b.dataset.type);
   });
 });
}
$("componentSearch").addEventListener("input",e=>renderPalette(e.target.value));
canvas.addEventListener("dragover",e=>{e.preventDefault();canvas.classList.add("drop-target")});
canvas.addEventListener("dragleave",()=>canvas.classList.remove("drop-target"));
canvas.addEventListener("drop",e=>{
 e.preventDefault();canvas.classList.remove("drop-target");
 if(e.dataTransfer.files?.length){insertImage(e.dataTransfer.files[0],canvasPoint(e.clientX,e.clientY));return}
 const type=e.dataTransfer.getData("application/x-architecture-type")||e.dataTransfer.getData("text/plain");
 if(!CATALOG.some(c=>c[0]===type))return;
 const p=canvasPoint(e.clientX,e.clientY);insertService(type,p,false);status(`${libName(type)} added.`)
});

/* ---------- shapes / images ---------- */
document.querySelectorAll("[data-shape]").forEach(b=>b.addEventListener("click",()=>{
 const r=canvas.getBoundingClientRect(),p=canvasPoint(r.left+canvas.clientWidth/2,r.top+canvas.clientHeight/2);
 commit();addItem("shape",p[0]-85,p[1]-50,{shape:b.dataset.shape,label:b.textContent});status(`${b.textContent} shape added.`)
}));
 $("imageInput").onchange=e=>{insertImage(e.target.files[0]);e.target.value=""};document.addEventListener("paste",ev=>{if(ev.target.matches?.("input,textarea")||document.querySelector("dialog[open]"))return; const file=[...ev.clipboardData.files].find(f=>f.type.startsWith("image/"));if(file){ev.preventDefault();insertImage(file)}})
/* ---------- toolbar ---------- */
function setTool(t){
 if(t!=="connector")cancelWire();place="";canvas.style.cursor="";tool=t;mode();$("penBox").hidden=t!=="draw";
 document.querySelectorAll("[data-tool]").forEach(b=>b.classList.toggle("active",b.dataset.tool===t));
 status(t==="connector"?"Connect: drag from a port and release on another object.":t==="draw"?"Draw: free-form line on the canvas.":`${t[0].toUpperCase()+t.slice(1)} tool selected.`)
}
document.querySelectorAll("[data-tool]").forEach(b=>b.addEventListener("click",()=>{
 if(b.dataset.tool==="image"){$("imageInput").click();return}
 setTool(b.dataset.tool)
}));
document.querySelectorAll("[data-connector]").forEach(b=>b.addEventListener("click",()=>{
 connector=b.dataset.connector;
 if(selectedEdge){
 const edge=getEdge(selectedEdge)
 if(edge?.from&&edge.to){commit();edge.type=connector;delete edge.arrow52;delete edge.pathOps52;delete edge.midX;delete edge.points;delete edge.bend;delete edge.controls;delete edge.waypoints
 if(connector==='freeform'){const a=getItem(edge.from),b=getItem(edge.to);edge.points=[portPoint(a,edge.fromPort),portPoint(b,edge.toPort)]}if(connector==='curved'){const [x,y]=centerOf(getItem(edge.from)),[u,v]=centerOf(getItem(edge.to));edge.controls=[[(x+u)/2,y],[(x+u)/2,v]]}
 render()}
 }
 document.querySelectorAll("[data-connector]").forEach(x=>x.classList.toggle("active",x.dataset.connector===connector));
 setTool(selectedEdge?"select":"connector");
 status(`${connector} arrow selected. Drag from a port to another component.`)
}));
$("connectMode").onclick=()=>setTool("connector");
$("lineStyle").addEventListener("change",()=>{if(selectedEdge)applyEdgeStyle()});
$("lineWidth").addEventListener("change",()=>{if(selectedEdge)applyEdgeStyle()});
$("lineColor").addEventListener("change",()=>{if(selectedEdge)applyEdgeStyle()});
$("edgeLabel").addEventListener("change",()=>{if(selectedEdge)applyEdgeStyle()});
$("applyEdgeStyle").onclick=applyEdgeStyle;
function applyEdgeStyle(){
 if(!getEdge(selectedEdge)?.from){status("Select an arrow first.");return}
 const e=getEdge(selectedEdge);if(!e)return;commit();
 e.style=$("lineStyle").value;e.width=lineWidth();e.color=lineColor();e.startMarker=startMarker();e.endMarker=endMarker();e.label=$("edgeLabel").value.trim();
 render();status("Arrow style applied.")
}
$("edgeStyleInspector").addEventListener("change",()=>{if(!selectedEdge)return;$("lineStyle").value=$("edgeStyleInspector").value;applyEdgeStyle()});
$("edgeWidthInspector").addEventListener("change",()=>{if(!selectedEdge)return;$("lineWidth").value=$("edgeWidthInspector").value;applyEdgeStyle()});
$("edgeColorInspector").addEventListener("change",()=>{if(!selectedEdge)return;$("lineColor").value=$("edgeColorInspector").value;applyEdgeStyle()});
$("edgeLabelInspector").addEventListener("change",()=>{if(!selectedEdge)return;$("edgeLabel").value=$("edgeLabelInspector").value;applyEdgeStyle()});

/* ---------- impact ---------- */
function downstream(start){
 const out=[],seen=new Set(),q=[start];
 while(q.length){const id=q.shift();model.edges.filter(e=>e.from===id).forEach(e=>{if(e.to&&!seen.has(e.to)){seen.add(e.to);out.push(e.to);q.push(e.to)}})}
 return out
}
function renderImpact(){
 if(!impact||selected.size!==1){$("impactResults").innerHTML='<p class="hint">Turn Impact on and select one component.</p>';return}
 const ids=downstream([...selected][0]);
 $("impactResults").innerHTML=ids.length?ids.map(id=>{const n=getItem(id);return`<div class="finding">${esc(n?.label||n?.kind)} is downstream.</div>`}).join(""):'<div class="finding ok">No downstream dependencies.</div>';
}
$("impactMode").onclick=()=>{impact=!impact;$("impactMode").classList.toggle("active",impact);render();status(impact?"Impact mode enabled. Select a source component.":"Impact mode disabled.")};

/* ---------- validation / layout ---------- */
$("validateDiagram").onclick=()=>{
 const findings=[];
 model.items.filter(n=>["node","shape","image"].includes(n.kind)).forEach(n=>{
   const connected=model.edges.some(e=>e.from===n.id||e.to===n.id);
   if(!connected)findings.push(`${n.label||n.kind}: no connections mapped.`);
 });
 const invalid=model.edges.filter(e=>e.from&&!getItem(e.from)||e.to&&!getItem(e.to));
 invalid.forEach(()=>findings.push("One connector references a missing object."));
 $("validationResults").innerHTML=findings.length?findings.map(x=>`<div class="finding warning">${esc(x)}</div>`).join(""):'<div class="finding ok">No basic architecture gaps found.</div>';
 status(findings.length?`${findings.length} validation finding(s).`:"Validation passed.")
};
$("autoLayout").onclick=()=>{
 const arr=model.items.filter(n=>visible(n)&&!locked41(n)&&!n.parent&&["node","shape","image"].includes(n.kind));if(!arr.length){status("No editable top-level components to arrange.");return;}
 commit();const sx=Math.max(...arr.map(n=>visualBounds43(n).width))+68,sy=Math.max(...arr.map(n=>visualBounds43(n).height))+65;const fixed=model.items.filter(n=>!arr.includes(n)&&visible(n)).map(visualBounds43);let index=0;for(const n of arr){let x,y,r;do{x=60+(index%5)*sx;y=70+Math.floor(index/5)*sy;index++;r={left:x,top:y,right:x+n.width,bottom:y+n.height}}while(index<15000&&fixed.some(f=>overlap42(r,f,14)));n.x=x;n.y=y}render();focusItems(arr,false);status("Top-level components arranged; containers and locked content preserved.")
};

/* ---------- inspector ---------- */
["nodeLabel","nodeEnvironment","nodeOwner","nodeDescription","nodeWidth","nodeHeight","nodeRotation","nodeFill","nodeStroke","nodeLayer"].forEach(id=>{
 $(id).addEventListener("change",()=>{
   if(selected.size!==1)return;const n=getItem([...selected][0]);if(!n)return;commit();
   if(id==="nodeLabel")n[["text","sticky","comment"].includes(n.kind)?"text":"label"]=$(id).value;
   else if(id==="nodeEnvironment")n.environment=$(id).value;
   else if(id==="nodeOwner")n.owner=$(id).value;
   else if(id==="nodeDescription")n.description=$(id).value;
   else if(id==="nodeWidth"){n.width=Math.max(20,+$(id).value||20);if(n.kind==="frame")contain41(n)}
   else if(id==="nodeHeight"){n.height=Math.max(20,+$(id).value||20);if(n.kind==="frame")contain41(n)}
   else if(id==="nodeRotation"&&n.kind!=="frame"){n.rotation=+$("nodeRotation").value||0;attach41(n)}
   else if(id==="nodeFill")n[n.iconOnly?"tint":"fill"]=$(id).value;
   else if(id==="nodeStroke")n.stroke=$(id).value;
   else if(id==="nodeLayer")n.layer=$(id).value;
   render()
 })
});
$("editTextButton").onclick=()=>{if(selected.size===1)editItem(getItem([...selected][0]))};

/* ---------- delete / duplicate / keyboard ---------- */
function deleteSelected(){
 if(selectedEdge){commit();model.edges=model.edges.filter(e=>e.id!==selectedEdge);selectedEdge=null;render();status("Arrow deleted.");return}
 if(!selected.size)return;commit();const ids=new Set(selected);model.items=model.items.filter(n=>!ids.has(n.id));model.edges=model.edges.filter(e=>!ids.has(e.from)&&!ids.has(e.to));clearSelection();render();status("Selected items deleted.")
}
function duplicateSelected(){
 if(!selected.size)return
 const roots=selectedRoots43(),original=new Set(selected),ids=new Set(original)
 for(const n of roots)if(n.kind==='frame')for(const c of children41(n.id))if(!locked41(c))ids.add(c.id)
 const sources=stack41().filter(n=>ids.has(n.id)||n.from&&n.to&&ids.has(n.from)&&ids.has(n.to)&&!locked41(n));if(!sources.length)return
 const offset=30,map=new Map([...ids].map(id=>[id,uid()])),groups=new Map(),copies=[],copyEdges=[]
 let z=Math.max(10,...stack41().map(q=>q.z||0));commit()
 for(const n of sources){
 const c=structuredClone(n);c.z=++z
 if(n.from&&n.to){c.id=uid();c.from=map.get(n.from);c.to=map.get(n.to);for(const k of ['points','controls','waypoints'])if(c[k])c[k]=c[k].map(([x,y])=>[x+offset,y+offset]);if(c.midX!=null)c.midX+=offset;if(c.lx!=null){c.lx+=offset;c.ly+=offset}copyEdges.push(c);continue}
 c.id=map.get(n.id);c.x+=offset;c.y+=offset;if(c.group){if(!groups.has(c.group))groups.set(c.group,uid());c.group=groups.get(c.group)}
 if(c.parent&&map.has(c.parent))c.parent=map.get(c.parent)
 copies.push(c)
 }
 model.items.push(...copies);model.edges.push(...copyEdges)
 selected.clear();for(const id of original)if(map.has(id))selected.add(map.get(id));selectedEdge=null;render();status("Duplicated including editable nested contents and internal links.")
}
$("deleteSelected").onclick=deleteSelected;$("duplicateSelected").onclick=duplicateSelected;
$("undoBtn").onclick=undo;$("redoBtn").onclick=redo;
document.addEventListener("keydown",ev=>{
 if(document.querySelector("dialog[open]")||ev.target.matches("input,textarea,select"))return;
 if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==="z"){ev.preventDefault();undo()}
 else if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==="y"){ev.preventDefault();redo()}
 else if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==="d"){ev.preventDefault();duplicateSelected()}
 else if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==="a"){ev.preventDefault();selected.clear();selectedEdge=null;model.items.filter(n=>visible(n)&&!locked41(n)).forEach(n=>selected.add(n.id));renderSelection45()}
 else if(ev.key==="Delete"||ev.key==="Backspace"){if(document.activeElement.tagName==="INPUT"||document.activeElement.tagName==="TEXTAREA")return;ev.preventDefault();deleteSelected()}
});

function shortcutHelp(show){$("shortcutHelp").hidden=!show}
$("shortcutClose").onclick=()=>shortcutHelp(false);
document.addEventListener("keydown",ev=>{
 if(document.querySelector("dialog[open]")||ev.target.matches("input,textarea,select"))return;
 const editable=["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName);
 if(editable)return;
 const key=ev.key.toLowerCase(), mod=ev.ctrlKey||ev.metaKey;
 if(mod&&key==="s"){ev.preventDefault();$("saveDiagram").click();return}
 if(ev.shiftKey&&key==="l"){ev.preventDefault();$("libraryPanel").classList.remove("is-collapsed");return}
 if(ev.shiftKey&&key==="i"){ev.preventDefault();$("inspectorPanel").classList.remove("is-collapsed");return}
 if(ev.key==="?"){ev.preventDefault();shortcutHelp($("shortcutHelp").hidden);return}
 if(ev.key==="Escape"){shortcutHelp(false);clearSelection();renderSelection45();return}
 const tools={"1":"select","2":"connector","3":"sticky","t":"text","d":"draw","g":"pan"};
 if(!mod&&tools[key]){ev.preventDefault();setTool(tools[key]);return}
 if(!mod&&key==="f"){ev.preventDefault();$("fitView").click()}
});

/* ---------- templates ---------- */
function loadTemplate(type){
 commit();model={pageId:model.pageId,pages:model.pages||[],version:4,name:type==="aiops"?"AIOps Control Center":type==="aks"?"AKS Application Platform":"Azure Landing Zone",items:[],edges:[]};
 const add=(t,x,y,label)=>addItem("node",x,y,{type:t,label});
 const a=[];
 if(type==="aiops")a.push(add("monitoring",40,180,"Monitoring Sources"),add("monitoring",260,70,"Azure Monitor"),add("servicenow",260,300,"ServiceNow"),add("agent",510,180,"AIOps Control Center"),add("database",780,70,"Incident Store"),add("aks",780,300,"AKS Agents"));
 if(type==="aks")a.push(add("user",40,190,"Users"),add("gateway",250,190,"Application Gateway"),add("aks",470,190,"AKS Cluster"),add("app",720,80,"Orders API"),add("sql",720,320,"PostgreSQL"),add("monitoring",470,430,"Azure Monitor"));
 if(type==="landing")a.push(add("identity",50,120,"Entra ID"),add("firewall",280,120,"Azure Firewall"),add("app",520,120,"Shared Services"),add("storage",780,120,"Storage Account"),add("logs",520,350,"Log Analytics"));
 for(let i=0;i<a.length-1;i++)model.edges.push({id:uid(),from:a[i].id,to:a[i+1].id,fromPort:"right",toPort:"left",type:"straight",style:"solid",width:2,color:"#52627a",startMarker:"none",endMarker:"arrow",label:""});
 clearSelection();setTool("select");side.classList.add("is-collapsed");render();focusItems(model.items,false);status("Template loaded.")
}
document.querySelectorAll("[data-template]").forEach(b=>b.addEventListener("click",()=>loadTemplate(b.dataset.template)));

/* ---------- zoom ---------- */
function updateZoom(){inner.style.setProperty('--inv',1/zoom);inner.style.transform=`translate(${tx}px,${ty}px) scale(${zoom})`;$("zoomLevel").textContent=Math.round(zoom*100)+"%"}
/* ---------- persistence / exports ---------- */
function download(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
$("diagramName").addEventListener("input",e=>{model.name=e.target.value;save()});
$("newDiagram").onclick=()=>{if(confirm("Start a new blank diagram?")){detach44();commit();model={version:4,name:"Untitled architecture",items:[],edges:[]};clearSelection();setTool("select");side.classList.add("is-collapsed");ins.classList.add("is-collapsed");render();camera(1,0,0,false);status("New diagram created.")}};
$("saveDiagram").onclick=()=>download(new Blob([JSON.stringify(model,null,2)],{type:"application/json"}),`${(model.name||"architecture").replace(/[^\w-]+/g,"-")}.arch`);
$("loadDiagram").onclick=()=>{
 const i=document.createElement("input");i.type="file";i.accept=".arch,.json,application/json";i.onchange=async()=>{
   const f=i.files?.[0];if(!f)return;try{if(f.size>maxImport45)throw Error('File is larger than 16 MB');const x=JSON.parse(await f.text());if(!validFile(x))throw Error("Invalid architecture file");detach44();commit();model=x;clearSelection();setTool("select");render();focusItems(model.items,false);status("Architecture loaded.")}catch(err){status("Load failed: "+err.message)}
 };i.click()
};
$("exportJson").onclick=()=>download(new Blob([JSON.stringify(model,null,2)],{type:"application/json"}),"architecture.json");
$("importJson").addEventListener("change",async e=>{const f=e.target.files?.[0];if(!f)return;try{if(f.size>maxImport45)throw Error('File is larger than 16 MB');const x=JSON.parse(await f.text());if(!validFile(x))throw Error("Invalid JSON");detach44();commit();model=x;clearSelection();setTool("select");render();focusItems(model.items,false);status("JSON imported.")}catch(err){status("Import failed: "+err.message)}e.target.value=""});

/* ---------- init ---------- */
function toggleDrawer(id){$(id).classList.toggle("is-collapsed")}
$("libraryToggle").onclick=()=>toggleDrawer("libraryPanel");
$("inspectorToggle").onclick=()=>toggleDrawer("inspectorPanel");
$("libraryClose").onclick=()=>$("libraryPanel").classList.add("is-collapsed");
$("inspectorClose").onclick=()=>$("inspectorPanel").classList.add("is-collapsed");
const polygons=Object.assign(Object.create(null),{diamond:'50,0 100,50 50,100 0,50',hexagon:'18,0 82,0 100,50 82,100 18,100 0,50',parallelogram:'15,0 100,0 85,100 0,100'})
const $all=q=>[...document.querySelectorAll(q)]
const visible=n=>n&&!(model.hidden||[]).includes(n.layer||'Architecture')
const shown=e=>visible(e)&&(!e.from||visible(getItem(e.from)))&&(!e.to||visible(getItem(e.to)))&&(!e.from52||visible(getItem(e.from52)))&&(!e.to52||visible(getItem(e.to52)))
const grid=x=>$('snapGrid').checked?Math.round(x/10)*10:x
const key='portfolio.archforge.demo.v45'
function save(){workspace44();browserRecovery45();scheduleFile44()}
function validFile(m,child=false){
 if(!m||typeof m!=='object'||Array.isArray(m)||Object.keys(m).some(k=>['__proto__','constructor','prototype'].includes(k))||typeof m.name!=='string'||m.name.length>200||(child&&m.pages)||m.pages&&(!Array.isArray(m.pages)||m.pages.length>32||!m.pages.every(p=>validFile(p,true))))return false
 for(const key of ['levels','locks','hidden'])if(m[key]!=null&&(!Array.isArray(m[key])||m[key].length>500||m[key].some(v=>typeof v!=='string'||!/^[-\w .]{1,80}$/.test(v))))return false
 if(m.workspace44!=null&&(typeof m.workspace44!=='string'||!/^[-\w]{1,100}$/.test(m.workspace44)))return false
 if(m.pageId!=null&&(typeof m.pageId!=='string'||!/^[-\w]+$/.test(m.pageId)))return false
 if(m.notes!=null&&typeof m.notes!=='string')return false
 if(m.emoji50!=null&&(typeof m.emoji50!=='string'||m.emoji50.length>12||/[<>]/.test(m.emoji50)))return false

 if(!Array.isArray(m.items)||!Array.isArray(m.edges)||m.items.length>1500||m.edges.length>4000||!Array.isArray(m.hidden||[])||!validTimeline45(m))return false
 const ids=new Set(),edgeSet=new Set(m.edges)
 for(const n of [...m.items,...m.edges]){
 if(!validElement45(n,edgeSet.has(n)))return false;
 if(typeof n.id!=='string'||!/^[-\w]+$/.test(n.id)||ids.has(n.id))return false
 ids.add(n.id)
 for(const [k,v] of Object.entries(n)){
 if(['parent','pool'].includes(k)&&v!=null&&(typeof v!=='string'||!/^[-\w]+$/.test(v)))return false
 if(['alpha','font','seconds','step','span','radius','thickness'].includes(k)&&(!Number.isFinite(v)||v<0||v>5000))return false
 if(['x','y','width','height','waves','midX','rotation','z','copies','cost'].includes(k)&&v!=null&&(!Number.isFinite(v)||Math.abs(v)>1e8))return false
 if(['stroke','fill','color','tint','endColor','light','letter'].includes(k)&&v!=null&&(typeof v!=='string'||!/^#[a-f0-9]{3,8}$/i.test(v)))return false
 if(['type','kind','shape','layer','approval','src','link'].includes(k)&&v!=null&&typeof v!=='string')return false
 if(k==='waypoints'&&(!Array.isArray(v)||v.length>30))return false;if(k==='waves'&&v>50)return false;if(k==="iconOnly"&&typeof v!=="boolean")return false;if(['lx','ly'].includes(k)&&!Number.isFinite(v))return false;if(k==='bend'&&v&&!n.points?.length)return false
 if(['controls','points','waypoints'].includes(k)&&v!=null&&!Array.isArray(v))return false
 if(['tag','label','text','owner','description','environment','risk','requirement','zone','remarks','decision'].includes(k)){if(typeof v!=='string')return false;continue}
 if(k==='kind'&&!['node','image','text','frame','shape','sticky','comment','pin'].includes(v))return false
 if(k==='src'&&v){if(!/^data:image\/[\w+.-]+;base64,[\w+/=]+$/.test(v))return false;continue}
 if(typeof v==='string'&&!/^[-#\w .]*$/.test(v))return false
 if(v&&typeof v==='object'&&(!['controls','points','waypoints'].includes(k)||!Array.isArray(v)||!v.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))))return false
 }
 }
 return m.items.every(n=>[n.x,n.y,n.width,n.height].every(Number.isFinite)&&n.width>0&&n.height>0&&(!n.iconOnly||typeof n.label==="string")&&(!n.src||/^data:image\/(png|jpe?g|gif|bmp|webp|svg\+xml);base64,/i.test(n.src)))&&m.edges.every(e=>e.from&&e.to?['from','to'].every(k=>m.items.some(n=>n.id===e[k])):!e.from&&!e.to&&e.type==='freeform'&&e.points?.length>=2)
}
const bar=document.querySelector('.app-header'), dock=document.querySelector('.canvas-dock')

function inject(el,html){el.insertAdjacentHTML('beforeend',html)}
function button(id,text){return '<button id="'+id+'">'+text+'</button>'}
for(const b of dock.querySelectorAll("button"))b.setAttribute("aria-label",b.title);
const actions=document.querySelector('.header-actions')
actions.before($('diagramName'))
actions.before($('undoBtn'),$('redoBtn'))
inject(bar,'<small id="saved"></small>'+button('files','File ▾')+button('examples','Templates')+button('theme','◐')+button('help','?')+button('assist','✦  Assistant'))
$('theme').title='Toggle dark theme'
$('help').title='Keyboard shortcuts'
$('help').onclick=()=>shortcutHelp(true)
$('theme').onclick=()=>document.body.classList.toggle('night')
inject(actions,button('storeCopy','Save local copy')+button('browse','Local boards'))
inject(document.body,'<dialog id="boards"><button id="closeBoards" style="float:right">×</button><h1>Local boards</h1><div id="copies"></div></dialog>')
$('closeBoards').onclick=()=>$('boards').close()
$('storeCopy').onclick=()=>{
 try{localStorage.setItem(key+'.'+uid(),snap());status('Local copy saved. Open File → Local boards to restore.')}
 catch{status('Storage unavailable. Download .arch instead.')}
}
$('browse').onclick=()=>{
 const list=$('copies');list.textContent='No copies yet. Use File → Save local copy.'
 try{
 for(const k of Object.keys(localStorage).filter(k=>k.startsWith(key+'.')||k.startsWith('portfolio.archforge.demo.v44.')||k.startsWith('portfolio.archforge.demo.v3.')||k.startsWith('portfolio.archforge.demo.v43.')||k.startsWith('portfolio.archforge.demo.v42.')||k.startsWith('portfolio.archforge.demo.v41.')||k.startsWith('portfolio.archforge.demo.v4.')||k.startsWith('portfolio.archforge.demo.v1.')||k.startsWith('portfolio.archforge.demo.v3.')||k.startsWith('portfolio.archforge.demo.v2.')).sort().reverse()){
 const m=JSON.parse(localStorage.getItem(k))
 if(!validFile(m))continue
 if(!list.children.length)list.textContent=''
 const row=document.createElement('p'),open=document.createElement('button'),remove=document.createElement('button')
 open.textContent=m.name+' · '+m.items.length+' items'
 open.onclick=()=>{detach44();commit();model=m;clearSelection();setTool("select");render();$('fitView').click();$('boards').close()}
 remove.textContent='Remove';remove.onclick=()=>{if(confirm('Remove this local copy?')){localStorage.removeItem(k);row.remove()}}
 row.append(open,remove);list.append(row)
 }
 }catch{list.textContent='Local storage inaccessible.'}
 $('boards').showModal()
}
actions.hidden=true
document.addEventListener('click',e=>{actions.hidden=e.target.closest('#files')?!actions.hidden:true})
const side=$('libraryPanel'),ins=$('inspectorPanel')
dock.prepend(Object.assign(document.createElement('span'),{textContent:''}))
dock.append(document.querySelector('[data-tool=pan]'),document.querySelector('[data-tool=comment]'),document.querySelector('[data-tool=pin]'))
;['Pan','Comment','Pin'].forEach((v,i)=>{const b=dock.children[dock.children.length-3+i];b.className='dock-button';b.title=v;b.textContent=['✥','…','⚑'][i]})
dock.firstChild.remove()
document.querySelector('.workspace').prepend(dock)
side.querySelector('section').hidden=true
const tabs=document.createElement('div')
tabs.className='tabs'
side.querySelector('.drawer-heading').after(tabs)
const sections=[...side.querySelectorAll('section')].slice(1)
sections[1].querySelector('h2').textContent='Flowchart & geometry'
for(const [label,i] of [['Icons',0],['Shapes',1],['Starters',2]]){
 let b=document.createElement('button');b.textContent=label;tabs.append(b)
 b.onclick=()=>{sections.forEach((s,j)=>s.hidden=i!==j);[...tabs.children].forEach(t=>t.classList.toggle('active',t===b))}
}
tabs.firstChild.click()
$('examples').onclick=()=>{side.classList.remove('is-collapsed');tabs.lastChild.click()}
const toolbar=document.querySelector('.toolbar')
toolbar.firstElementChild.remove()
$('connectMode').remove()
toolbar.append($('inspectorToggle'))
$('inspectorToggle').textContent='Properties'
$('inspectorToggle').className='button'
$('inspectorToggle').title='Toggle properties'
inject(toolbar,'<label class="check"><input id="snapGrid" type="checkbox" checked> Snap</label>')
const tools=document.createElement('div')
tools.className='arrange'
ins.querySelector('.drawer-heading').after(tools)
inject(tools,'<h2>Arrange</h2>'+['Group','Ungroup','Left','Right','Top','Bottom','Middle','Center','Distribute horizontal','Distribute vertical'].map(x=>button('do'+x.replace(/ /g,''),x)).join('')+'<h2>Visible layers</h2><div id="layers"></div>')
tools.onclick=e=>{
 if(!e.target.id.startsWith('do'))return
 const cmd=e.target.textContent,a=targets4()
 if(!['Group','Ungroup'].includes(cmd)){arrange43(cmd);return}
 if(a.length<2)return status('Shift-click two or more components first.')
 commit();const g=uid();for(const n of a){if(cmd==='Group')n.group=g;else delete n.group}render()
}
for(const id of ['validateDiagram','impactMode'])$(id).addEventListener('click',()=>{ins.classList.remove('is-collapsed');ins.scrollTop=ins.scrollHeight})
const panel=document.querySelector('.editor-panel')
panel.append(document.querySelector('.zoom-controls'))
inject(panel,'<svg id="map" viewBox="0 0 3200 2200" aria-label="Diagram overview"></svg>')
function mode(){canvas.classList.toggle("grab",tool==="pan");panel.classList.toggle('connecting',tool==='connector'||!!getEdge(selectedEdge)?.from);panel.classList.toggle('edge-selected42',!!getEdge(selectedEdge)?.from)}
let timer
function refresh(){
 mode();mapView(true);syncBoard()
 $all('#layers input').forEach(c=>c.checked=!(model.hidden||[]).includes(c.value))
 clearTimeout(timer);timer=setTimeout(save,180)
}
window.addEventListener('pagehide',save)

const demo='Customers -> Gateway -> Orders API -> PostgreSQL\nGateway -> Identity\nOrders API -> Event queue -> Worker\nWorker -> Archive'
const starters={'Order processing':demo,'Delivery pipeline':'Git -> Build -> Test -> Release -> Cluster\nTest -> Reports','Access request':'Request -> Review -> Approved -> Provision\nReview -> Rejected -> Notify','Network perimeter':'Internet -> Firewall -> Proxy -> Web server -> SQL\nFirewall -> Logs'}
function parse(text){
 let names=[],links=[]
 for(const row of text.split(/\n/).filter(s=>s.trim())){
 let last
 for(const token of row.split(/->|→/)){
 let t=token.trim()
 if(!t||t.length>60)throw Error('Use names of 1–60 characters.')
 if(!names.includes(t))names.push(t)
 const i=names.indexOf(t)
 if(last!==undefined&&last!==i&&!links.some(([a,b])=>a===last&&b===i))links.push([last,i])
 last=i
 }
 }
 if(!names.length||names.length>40)throw Error('Enter 1–40 components.')
 return {names,links}
}
function build(name,{names,links}){
 commit();clearSelection();model={version:5,name,items:[],edges:[],pageId:model.pageId,pages:model.pages||[]}
 const levels=names.map(()=>0),pending=new Set(names.keys())
 while(pending.size){
 let i=[...pending].find(j=>!links.some(([a,b])=>b===j&&pending.has(a)))??[...pending][0]
 pending.delete(i)
 for(const [a,b] of links)if(a===i&&pending.has(b))levels[b]=Math.max(levels[b],levels[a]+1)
 }
 let cols=[]
 names.forEach((_,i)=>{let c=levels[i];while((cols[c]?.length||0)>=12)c++;(cols[c]??=[]).push(i)})
 const types=[[/customer|user|request/i,'user'],[/gateway/i,'gateway'],[/sql|database/i,'database'],[/archive|storage/i,'storage'],[/queue/i,'queue'],[/identity/i,'identity'],[/firewall/i,'firewall'],[/server|worker/i,'server'],[/cluster/i,'cluster'],[/internet/i,'internet'],[/logs/i,'logs'],[/api/i,'api']]
 let ids=names.map(uid)
 cols.forEach((col,c)=>col.forEach((i,j)=>{
 const label=names[i],type=types.find(([re])=>re.test(label))?.[1]||'service'
 const stroke=['#8099df','#8d79df','#39b59d','#d69952','#7897e5'][c%5]
 model.items.push({id:ids[i],kind:'node',iconOnly:true,label,type,x:150+(c%10)*242,y:Math.max(80,420-(col.length-1)*90)+180*j+600*Math.floor(c/10),width:166,height:94,z:10,stroke,fill:'#ffffff',environment:'Production',layer:/database|queue|storage/.test(type)?'Data':/identity|firewall/.test(type)?'Security':'Architecture'})
 }))
 links.forEach(([a,b])=>model.edges.push({id:uid(),from:ids[a],to:ids[b],type:'elbow',style:'solid',width:2,color:'#8391aa',startMarker:'none',endMarker:'arrow',fromPort:'right',toPort:'left',label:''}))
 render();$('fitView').click();status('Shift-click to select several items. Use Properties to group or align.')
}
for(const [name,text] of Object.entries(starters)){
 let b=document.createElement('button');b.className='template-button';b.textContent=name;sections[2].prepend(b);b.onclick=()=>build(name,parse(text))
}
inject(document.body,`<dialog id="assistant"><button id="dismiss" style="float:right">×</button><h1>Diagram assistant</h1>
<p>Describe a system or write one path per line (Users -> API -> Database). Preview locally or generate a validated editable draft with Gemini.</p>
<textarea id="promptText" rows="6" aria-label="Paths" placeholder="Describe the architecture or use explicit arrows"></textarea>
<button id="local">Preview locally</button> <button id="review">Review board locally</button>
<details><summary>Optional Gemini • external processing</summary>
<p>Optional Gemini uses a protected Worker. Never enter credentials or confidential architecture details. Free-tier inputs may be used by Google under its applicable terms.</p>
<label><input type="checkbox" id="consent"> I am 18 or older, using AI for professional engineering, and agree to share the selected prompt or component labels and links with the configured Worker and Google once. No confidential or personal information.</label>
<button id="suggest">Suggest links</button> <button id="audit">Review board</button></details>
<pre id="result" aria-live="polite"></pre><button id="apply" hidden>Replace board with preview</button></dialog>`)
const dialog=$('assistant'),promptBox=$('promptText'),result=$('result')
promptBox.value=demo
let generation=0
function invalidate(){generation++;$('apply').hidden=true;result.textContent='';$('consent').checked=false;resetDraft44()}
promptBox.oninput=invalidate
$('assist').onclick=()=>{invalidate();dialog.showModal()}
$('dismiss').onclick=()=>dialog.close()
dialog.onclose=invalidate
function preview(data){
 result.textContent=data.names.join(' · ')+'\n\n'+data.links.map(([a,b])=>data.names[a]+' → '+data.names[b]).join('\n')
 $('apply').hidden=false
 $('apply').onclick=()=>{build('Assistant draft',data);dialog.close()}
}
$('local').onclick=()=>{invalidate();try{preview(parse(promptBox.value))}catch(e){result.textContent=e.message}}
$('review').onclick=()=>{invalidate();$('validateDiagram').click();result.textContent=$all('#validationResults .finding').map(n=>n.textContent).join('\n')}
async function ask(review){
 if(!$('consent').checked){invalidate();result.textContent='Confirm sharing for this request first.';return}
 invalidate();const request=generation
 try{
 const url=window.studioWorker
 if(!url||!/^https:\/\//.test(url))throw Error('Gemini is disabled. Configure a private HTTPS Worker or use local preview.')
 let data=review?{names:model.items.map(n=>n.label),links:model.edges.filter(e=>e.from&&e.to).map(e=>[e.from,e.to].map(id=>model.items.findIndex(n=>n.id===id)))}:parse(promptBox.value)
 result.textContent='Waiting for Gemini…'
 const res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({review,names:data.names,links:review?data.links:[]}),signal:AbortSignal.timeout(25000),redirect:'error'})
 if(!res.ok)throw Error(res.status===429?'Free quota reached. Try later.':'Worker unavailable or request rejected.')
 const {links,notes}=await res.json()
 if(request!==generation)return
 if(!Array.isArray(links)||links.length>80||!links.every(p=>Array.isArray(p)&&p.length===2&&p[0]!==p[1]&&p.every(i=>Number.isInteger(i)&&i>=0&&i<data.names.length))||typeof notes!=='string'||notes.length>3000)throw Error('Invalid response. Board unchanged.')
 if(review)result.textContent=notes
 else preview({...data,links})
 }catch(e){if(request===generation)result.textContent=e.message}
}
$('suggest').onclick=()=>ask(false)
$('audit').onclick=()=>ask(true)
// World transform, gestures and navigation
let tx=0,ty=0,flight=0,targetZ=1,panning,marquee,space=false,pending,token,pinch
const touches=new Map(),motion=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
const bounds=items=>{
 if(!items.length)return {x:0,y:0,w:1000,h:600}
 const x=Math.min(...items.map(n=>n.x)),y=Math.min(...items.map(n=>n.y))
 return {x,y,w:Math.max(...items.map(n=>n.x+n.width))-x,h:Math.max(...items.map(n=>n.y+n.height))-y}
}
function paint(){
 updateZoom()
 canvas.style.backgroundPosition=tx+'px '+ty+'px'
 canvas.style.backgroundSize=(zoom<.55?60:20)*zoom+'px '+(zoom<.55?60:20)*zoom+'px'
 positionContext()
 mapView()
}
let cameraMoving45=false
function camera(z,x,y,smooth=true){
 cancelAnimationFrame(flight);flight=0;targetZ=z
 let a=zoom,b=tx,c=ty,t=performance.now()
 function tick(now){
 const f=!smooth||motion.matches?1:1-Math.pow(1-clamp((now-t)/185,0,1),3)
 zoom=a+(z-a)*f;tx=b+(x-b)*f;ty=c+(y-c)*f;cameraMoving45=f<1;paint()
 flight=f<1?requestAnimationFrame(tick):0
 }
 tick(t)
}
function around(z,x=canvas.clientWidth/2,y=canvas.clientHeight/2,smooth=true){
 z=clamp(z,.04,6);camera(z,x-(x-tx)*z/zoom,y-(y-ty)*z/zoom,smooth)
}
function focusItems(items,smooth=true){
 const {x,y,w,h}=bounds(items)
 let z=clamp(Math.min((canvas.clientWidth-270)/w,(canvas.clientHeight-260)/h),.04,1.45)
 if(canvas.clientWidth<650)z=clamp((canvas.clientWidth-120)/w,.05,1)
 camera(z,canvas.clientWidth/2-(x+w/2)*z,canvas.clientHeight/2-(y+h/2)*z,smooth)
}
$('fitView').onclick=()=>focusItems([...model.items.filter(visible),...model.edges.filter(e=>!e.from).flatMap(e=>e.points.map(([x,y])=>({x,y,width:1,height:1})))])
$('zoomIn').onclick=()=>around((flight?targetZ:zoom)+.25)
$('zoomOut').onclick=()=>around(Math.max(.1,(flight?targetZ:zoom)-.25))
$('zoomReset').onclick=()=>around(1)
const map=$('map')
let mapBounds45=null
function mapView(full=false){
 if(map.hidden)return
 const viewport={x:-tx/zoom,y:-ty/zoom,width:canvas.clientWidth/zoom,height:canvas.clientHeight/zoom}
 if(full||!mapBounds45||!map.querySelector('#mapViewport45')){
 const a=model.items.filter(visible),r=bounds(a);mapBounds45={x:r.x,y:r.y,width:r.w,height:r.h}
 const rect=(n,fill,stroke='none',id='')=>'<rect '+(id?'id="'+id+'" ':'')+'x="'+n.x+'" y="'+n.y+'" width="'+n.width+'" height="'+n.height+'" fill="'+fill+'" stroke="'+stroke+'" vector-effect="non-scaling-stroke"/>'
 map.innerHTML=a.map(n=>rect(n,n.kind==='frame'?'#dce4fc':'#4f69d4')).join('')+rect(viewport,'#4667ff12','#345dea','mapViewport45')
 }
 const b=bounds([mapBounds45,viewport]),pad=Math.max(b.w,b.h)*.04
 map.setAttribute('viewBox',[b.x-pad,b.y-pad,b.w+2*pad,b.h+2*pad].join(' '))
 const v=map.querySelector('#mapViewport45');for(const k of ['x','y','width','height'])v.setAttribute(k,viewport[k])
}
map.onclick=e=>{
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse())
 camera(zoom,canvas.clientWidth/2-p.x*zoom,canvas.clientHeight/2-p.y*zoom)
}
new ResizeObserver(()=>mapView()).observe(canvas)
canvas.addEventListener('wheel',e=>{
 e.preventDefault()
 if(e.ctrlKey||e.metaKey||e.deltaMode||(!e.deltaX&&Math.abs(e.deltaY)>=80))
 around((flight?targetZ:zoom)*Math.exp(-e.deltaY*(e.deltaMode?.06:.0025)),e.clientX,e.clientY)
 else camera(zoom,tx-e.deltaX,ty-e.deltaY,false)
},{passive:false})
canvas.oncontextmenu=e=>e.preventDefault()
canvas.addEventListener('pointerdown',e=>{
 cancelAnimationFrame(flight);flight=0
 if(e.pointerType==='touch'){
 touches.set(e.pointerId,e)
 if(touches.size===2){
 let [a,b]=[...touches.values()]
 pinch={z:zoom,d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)||1,p:canvasPoint((a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2)}
 drag=panning=marquee=drawing=null;box.hidden=true;render();e.stopPropagation();return
 }}
 if(space||tool==='pan'||e.button===1||e.pointerType==='touch'&&tool==='select'&&!e.target.closest('[data-id],[data-edge-id],.edge-control,.endpoint49,.moveArrow52,.pathControl52,.lockBadge49')){
 panning=[e.clientX-tx,e.clientY-ty];canvas.classList.add('moving');e.stopPropagation();e.preventDefault()
 }
},true)
inject(panel,'<div id="box" hidden></div><div id="guideX" hidden></div><div id="guideY" hidden></div><div id="context" hidden></div>')
const box=$('box'),context=$('context')
function startBox(e){
 if(!e.shiftKey)clearSelection()
 marquee={x:e.clientX,y:e.clientY,old:[...selected]};renderSelection45()
}
let panFrame=0
document.addEventListener('pointermove',e=>{
 if(touches.has(e.pointerId))touches.set(e.pointerId,e)
 if(pinch&&touches.size===2){
 const [a,b]=[...touches.values()],z=clamp(pinch.z*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/pinch.d,.04,6)
 camera(z,(a.clientX+b.clientX)/2-pinch.p[0]*z,(a.clientY+b.clientY)/2-pinch.p[1]*z,false)
 }else if(panning){
 tx=e.clientX-panning[0];ty=e.clientY-panning[1]
 if(!panFrame)panFrame=requestAnimationFrame(()=>{panFrame=0;paint()})
 }else if(marquee){
 const {x,y}=marquee,l=Math.min(x,e.clientX),t=Math.min(y,e.clientY),w=Math.abs(x-e.clientX),h=Math.abs(y-e.clientY)
 box.hidden=false;Object.assign(box.style,{left:l+'px',top:t+'px',width:w+'px',height:h+'px'})
 selected=new Set(marquee.old)
 for(const n of model.items.filter(visible))if(!locked41(n)&&(prefs.intersect?n.x*zoom+tx<=l+w&&n.y*zoom+ty<=t+h&&(n.x+n.width)*zoom+tx>=l&&(n.y+n.height)*zoom+ty>=t:n.x*zoom+tx>=l&&n.y*zoom+ty>=t&&(n.x+n.width)*zoom+tx<=l+w&&(n.y+n.height)*zoom+ty<=t+h))selected.add(n.id)
 nodesEl.querySelectorAll('[data-id]').forEach(el=>el.classList.toggle('selected',selected.has(el.dataset.id)))
 }
})
function endGesture(e){
 touches.delete(e.pointerId);pinch=panning=null;canvas.classList.remove('moving')
 if(marquee){box.hidden=true;marquee=null;renderSelection45()}
 $('guideX').hidden=$('guideY').hidden=true
}
document.addEventListener('pointerup',endGesture)
document.addEventListener('pointercancel',e=>{endGesture(e);if(!rollbackEdit43()){drawing=null;render()}})
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea,select')||document.querySelector('dialog[open]'))return
 if(e.code==='Space'){space=true;canvas.classList.add('grab');e.preventDefault()}
 if(e.key==='+'||e.key==='=')$('zoomIn').click()
 if(e.key==='-')$('zoomOut').click()
 if(e.key==='0')$('zoomReset').click()
 if(e.key==='Escape'){cancelWire();$('slides').hidden=true;document.body.classList.remove('presenting','playing');stopTimeline45();setTool('select')}
 if(e.key.startsWith('Arrow')&&document.body.classList.contains('presenting'))nextSlide(e.key==='ArrowRight'?1:-1)
})
window.addEventListener('keyup',e=>{if(e.code==='Space'){space=false;mode()}})
window.addEventListener('blur',()=>{space=false;mode();panning=null;touches.clear();pinch=null})
function inside(f,n){const r=visualBounds43(n);return r.left>=f.x-.01&&r.top>=f.y-.01&&r.right<=f.x+f.width+.01&&r.bottom<=f.y+f.height+.01}
function queueMove(e){pending=e;if(!token)token=requestAnimationFrame(flushMove)}
function flushMove(){
 cancelAnimationFrame(token);token=0
 if(pending&&drag)moveDrag(pending)
 pending=null
}
function moveAligned(dx,dy,bypass=false){
 const moving=drag.ids.map(getItem),r=moving.map(n=>{const b=visualBounds43(n),o=drag.orig.get(n.id);return {x:b.left-n.x+o[0],y:b.top-n.y+o[1],w:b.width,h:b.height}})
 const startX=Math.min(...r.map(n=>n.x)),startY=Math.min(...r.map(n=>n.y)),endX=Math.max(...r.map(n=>n.x+n.w)),endY=Math.max(...r.map(n=>n.y+n.h))
 function axis(start,end,delta,k,guide,offset){
 guide.hidden=true;if(bypass||!$('snapGrid').checked)return delta
 let min=7/zoom,result=grid(start+delta)-start
 for(const n of model.items)if(!drag.orig.has(n.id)&&visible(n)){
 const b=visualBounds43(n),lo=k==='x'?b.left:b.top,hi=k==='x'?b.right:b.bottom
 for(const target of [lo,(lo+hi)/2,hi])for(const origin of [start,(start+end)/2,end]){
 const diff=target-(origin+delta);if(Math.abs(diff)<min){min=Math.abs(diff);result=delta+diff;guide.hidden=false;guide.style[k==='x'?'left':'top']=offset+target*zoom+'px'}
 }}
 return result
 }
 const ax=axis(startX,endX,dx,'x',$('guideX'),tx),ay=axis(startY,endY,dy,'y',$('guideY'),ty)
 for(const [e,base] of drag.routes){for(const k of ["points","controls","waypoints"])if(base[k])e[k]=base[k].map(([x,y])=>[x+ax,y+ay]);if(base.midX!=null)e.midX=base.midX+ax;if(base.lx!=null){e.lx=base.lx+ax;e.ly=base.ly+ay}}
 for(const [id,[ox,oy]] of drag.orig){const n=getItem(id);n.x=ox+ax;n.y=oy+ay}
}
function liveMove(){
 context.hidden=true
 const moved=drag.resize?new Set([drag.id]):drag.orig
 for(const el of [...framesLayer.children,...nodesEl.children])if(moved.has(el.dataset.id)){
 const n=getItem(el.dataset.id);Object.assign(el.style,{left:n.x+'px',top:n.y+'px',width:n.width+'px',height:n.height+'px'})
 }
 const paths=new Map()
 for(const el of edgesEl.querySelectorAll('[data-edge-id]')){
 const id=el.dataset.edgeId,e=getEdge(id)
 if(!e)continue
 if(!moved.has(e.from)&&!moved.has(e.to)&&!moved.has(e.from52)&&!moved.has(e.to52)){
  const a=getItem(e.from),b=getItem(e.to);if(e.type!=='elbow'||!a||!b||e.waypoints?.length||e.points?.length||e.bend)continue
  // Re-route nearby automatic elbows when a third object moves through their corridor.
  const l=Math.min(a.x,b.x)-150,r=Math.max(a.x+a.width,b.x+b.width)+150,t=Math.min(a.y,b.y)-150,bt=Math.max(a.y+a.height,b.y+b.height)+150
  const near=[...moved.keys()].some(id=>{const q=getItem(id);return q&&q.kind!=='frame'&&q.x<r&&q.x+q.width>l&&q.y<bt&&q.y+q.height>t})
  if(!near)continue
 }
 if(!paths.has(id)){paths.set(id,edgePath(e));const label=edgesEl.querySelector('[data-label-id="'+id+'"]');if(label){const [x,y]=edgeLabelPos(e,paths.get(id));label.setAttribute('x',x);label.setAttribute('y',y)}}
 el.setAttribute('d',paths.get(id))
 }
}
function rounded(points){
 let d='M'+points[0].join(' ')
 for(let i=1;i<points.length-1;i++){
 const a=points[i-1],b=points[i],c=points[i+1]
 const mix=(p)=>b.map((v,j)=>v+(p[j]-v)*Math.min(.5,12/(Math.hypot(p[0]-b[0],p[1]-b[1])||1)))
 d+=' L'+mix(a).join(' ')+' Q'+b.join(' ')+' '+mix(c).join(' ')
 }
 return d+' L'+points.at(-1).join(' ')
}
function route(e,a,b){return preciseRoute43(e,a,b)}


// Board chrome and page-local workflows
const icons={
 select:'M5 3L20 13L13 14L10 21Z',pan:'M6 13V6a1.5 1.5 0 013 0v5V4a1.5 1.5 0 013 0v7V5a1.5 1.5 0 013 0v6V8a1.5 1.5 0 013 0v8a6 6 0 01-6 6h-1q-3 0-5-3l-4-6q0-3 4 0',
 connector:'M4 20V11H20V4M15 8L20 3L24 8',sticky:'M4 4H20V14L14 20H4ZM14 20V14H20',text:'M4 7V4H20V7M12 4V20M8 20H16',draw:'M3 21L5 15L17 3L21 7L9 19ZM14 6L18 10',image:'M3 4H21V20H3ZM3 17L9 11L14 16L17 13L21 17M16 8h1',comment:'M4 4H20V17H12L6 21V17H4ZM8 9H16M8 12H13',pin:'M7 4H17L15 11L19 15H5L9 11ZM12 15V22',libraryToggle:'M4 4H11V11H4ZM15 4H21V11H15ZM4 15H11V21H4ZM15 18H21M18 15V21',undoBtn:'M9 5L3 11L9 17M4 11H14Q21 11 20 19',redoBtn:'M15 5L21 11L15 17M20 11H10Q3 11 4 19',theme:'M19 16A9 9 0 018 4A9 9 0 1019 16Z',frame:'M6 2V22M18 2V22M2 6H22M2 18H22',play:'M6 3L21 12L6 21Z',menu:'M4 6H20M4 12H20M4 18H20',props:'M4 7H20M4 17H20M9 4V10M16 14V20',plus:'M5 12H19M12 5V19',minus:'M5 12H19',fit:'M4 10V4H10M14 4H20V10M20 14V20H14M10 20H4V14'}
function icon(b,k,title){
 b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
 b.title=title;b.setAttribute('aria-label',title)
}
for(const b of dock.querySelectorAll('button'))icon(b,b.dataset.tool||b.id,b.title)
for(const [id,k,title] of [['theme','theme','Theme'],['files','menu','File and export'],['undoBtn','undoBtn','Undo'],['redoBtn','redoBtn','Redo'],['zoomIn','plus','Zoom in'],['zoomOut','minus','Zoom out'],['fitView','fit','Fit board (F)']])icon($(id),k,title)
$('diagramName').ariaLabel='Board name'
bar.prepend($('files'))
inject(dock,button('frameTool','Frame'))
icon($('frameTool'),'frame','Frame or swimlanes')
const right=document.createElement('div')
right.id='rightTools';document.body.append(right)
inject(right,button('studio','Workbench')+button('present','Present'))
icon($('present'),'play','Presentation mode')
right.append($('theme'),$('help'),$('assist'))
bar.append($('examples'))
ins.querySelector('.drawer-heading').after(toolbar)
inject(bar,button('properties','Inspector'))
icon($('properties'),'props','Properties and layers')
$('properties').onclick=()=>toggleDrawer('inspectorPanel')

$('inspectorToggle').hidden=true
inject(panel,'<div id="pages"><select aria-label="Pages" id="pagePick"></select>'+button('newPage','＋')+button('copyPage','Duplicate page')+'</div><div id="slides" hidden>'+button('backSlide','←')+button('nextSlide','→')+button('animate','Flow')+button('exitSlide','Exit')+'</div>')
$('newPage').title='Add page'
inject(document.body,'<dialog id="desk"><header><strong id="heading"></strong><button id="closeDesk" aria-label="Close">×</button></header><div id="content"></div></dialog>')
const desk=$('desk'),content=$('content')
$('closeDesk').onclick=()=>desk.close()
function sheet(title,html=''){
 $('heading').textContent=title;content.className='';content.innerHTML=html
 if(!desk.open)desk.showModal()
 content.scrollTop=0
}
function action(label,fn,parent=content){
 const b=document.createElement('button');b.textContent=label;parent.append(b)
 b.onclick=()=>{try{fn()}catch(err){status(err.message);alert(err.message)}}
 return b
}
function output(title,text,file){
 sheet(title,'<pre></pre>');content.firstChild.textContent=text
 if(file)action('Download '+file,()=>sendFile(text,file))
}
const sendFile=(data,name,type='text/plain')=>download(new Blob([data],{type}),name)
function current(){const {pages,...one}=model;return one}
function pages(){return [current(),...(model.pages||[])]}
function openPage(id){
 if(id===model.pageId)return
 const a=pages(),p=a.find(x=>x.pageId===id)
 if(!p)return
 const workspace=workspace44();commit();model={...p,workspace44:workspace,pages:a.filter(x=>x!==p)};clearSelection();setTool("select");render();focusItems(model.items)
}
function newPage(copy=false,source=null){
 if(pages().length>=32)throw Error('32 page limit')
 const old=pages(),workspace=workspace44()
 commit()
 model={...(source|| (copy?structuredClone(current()):{items:[],edges:[],version:6})),name:source?.name||(copy?model.name+' • future':'Page '+(old.length+1)),pageId:uid(),workspace44:workspace,pages:old}
 clearSelection();setTool("select");render();focusItems(model.items,false)
}
$('newPage').onclick=()=>newPage()
$('copyPage').onclick=()=>newPage(true)
$('pagePick').onchange=e=>openPage(e.target.value)
$('diagramName').addEventListener('change',()=>syncBoard())
function syncBoard(){
 updateControls();
 model.pageId ||= uid()
 const sel=$('pagePick');sel.replaceChildren(...pages().map(p=>new Option(p.name,p.pageId)))
 positionContext()
}
function positionContext(){positionContext42()}
const chosen=()=>getItem([...selected][0])
function addNeighbor(side){
 const a=chosen();if(!a)return
 commit()
 const [dx,dy]=({right:[1,0],left:[-1,0],top:[0,-1],bottom:[0,1]})[side]
 const b=structuredClone(a);delete b.group;delete b.link;b.id=uid();b.label=a.label+' 2'
 do{b.x+=dx*(a.width+90);b.y+=dy*(a.height+90)}while(model.items.some(n=>n.kind!=='frame'&&b.x<n.x+n.width&&b.x+b.width>n.x&&b.y<n.y+n.height&&b.y+b.height>n.y))
 model.items.push(b);model.edges.push({id:uid(),from:a.id,to:b.id,fromPort:side,toPort:{left:'right',right:'left',top:'bottom',bottom:'top'}[side],type:'elbow',endMarker:'arrow',color:'#52627a',width:2,style:'solid',label:''})
 selectItem(b.id);if(tx+b.x*zoom<80||tx+(b.x+b.width)*zoom>innerWidth-30||ty+b.y*zoom<100||ty+(b.y+b.height)*zoom>innerHeight-80)focusItems([a,b],false);save()
}
action('Edit',()=>editItem(chosen()),context)
action('＋ Link',()=>addNeighbor('right'),context)
action('Inspect',()=>ins.classList.remove('is-collapsed'),context)
action('Review',()=>record(chosen()),context)
action('More',()=>selectionMenu(),context)
function selectionMenu(){
 sheet('Selection')
 action('Duplicate',()=>{desk.close();duplicateSelected()})
 action('Remove',()=>{desk.close();deleteSelected()})
 action('Save as stencil',()=>{const n=structuredClone(chosen());delete n.group;delete n.link;localStorage.setItem('portfolio.archforge.stencil.'+uid(),JSON.stringify(n));desk.close();status('Saved under Workbench → Stencils')})
 action('Simulate failure',()=>{desk.close();simulate(chosen())})
 action('Open detail page',()=>{const n=chosen();desk.close();if(n.link&&pages().some(p=>p.pageId===n.link))openPage(n.link);else{let id=uid();commit();n.link=id;model={name:n.label+' • detail',items:[],edges:[],pages:pages(),pageId:id,workspace44:workspace44()};clearSelection();render();focusItems([],false)}})
}
function frame(count,vertical=false){
 desk.close();commit()
 const b=selected.size?bounds(model.items.filter(n=>selected.has(n.id))):{x:(innerWidth/2-tx)/zoom-310,y:(innerHeight/2-ty)/zoom-160,w:620,h:320}
 const pool=uid();clearSelection()
 for(let i=0;i<count;i++){
 const n={id:uid(),label:count===1?'Frame':'Lane '+(i+1),kind:'frame',x:b.x-36,y:b.y-60+i*(b.h+100)/count,width:b.w+72,height:(b.h+100)/count,stroke:'#8295bd',fill:'#f1f5ff',z:1,layer:model.active||'Architecture'}
 if(count>1){n.pool=pool;n.vertical=vertical}if(vertical){n.x=b.x-36+i*(b.w+72)/count;n.width=(b.w+72)/count;n.y=b.y-60;n.height=b.h+100}model.items.unshift(n);selected.add(n.id)
 }
 for(const q of model.items)attach41(q);render();setTool('select')
}
$('frameTool').onclick=()=>{sheet('Organize the selection or viewport');action('Frame',()=>frame(1));action('Two lanes',()=>frame(2));action('Three lanes',()=>frame(3));action('Vertical lanes',()=>frame(3,true))}
let slide=0
function nextSlide(step){
 const a=model.items.filter(n=>n.kind==='frame'&&visible(n)).sort((a,b)=>a.y-b.y||a.x-b.x)
 if(!a.length){const list=pages().sort((a,b)=>a.pageId.localeCompare(b.pageId));openPage(list[(list.findIndex(x=>x.pageId===model.pageId)+step+list.length)%list.length].pageId);return}
 slide=(slide+step+a.length)%a.length;focusItems([a[slide]])
}
$('present').onclick=()=>{clearSelection();setTool('select');render();document.body.classList.add('presenting');$('slides').hidden=false;slide=0;focusItems(model.items.filter(visible))}
$('nextSlide').onclick=()=>nextSlide(1)
$('backSlide').onclick=()=>nextSlide(-1)
$('animate').onclick=()=>{if(timelineSteps45().length){if(player45.active)stopTimeline45();else startTimeline45(true)}else document.body.classList.toggle('playing')}
$('exitSlide').onclick=()=>{stopTimeline45();document.body.classList.remove('presenting','playing');$('slides').hidden=true}
function stencils(){
 sheet('Reusable components','<p>Select a component → More → Save as stencil. Copies are stored in this browser.</p>')
 for(const k of Object.keys(localStorage).filter(k=>k.startsWith('portfolio.archforge.stencil.'))){
 const n=JSON.parse(localStorage.getItem(k))
 if(!validFile({name:'test',items:[n],edges:[]}))continue
 action(n.label,()=>{desk.close();commit();n.id=uid();n.x=(innerWidth/2-tx)/zoom;n.y=(innerHeight/2-ty)/zoom;model.items.push(n);selectItem(n.id)})
 }
}

const railHistory=document.createElement('div')
railHistory.id='history';railHistory.append($('undoBtn'),$('redoBtn'));dock.append(railHistory)
const quick=document.createElement('div');quick.id='quick';quick.hidden=true;document.body.append(quick)
const shapeTool=action('',()=>{quick.hidden=!quick.hidden},dock)
shapeTool.id='shapeTool';icon(shapeTool,'frame','Shapes and lines');shapeTool.querySelector('path').setAttribute('d','M3 4H15V16H3ZM20 16a5 5 0 11-10 0a5 5 0 1110 0')
dock.insertBefore(shapeTool,dock.querySelector('[data-tool=connector]'))
let place=''
for(const kind of ['rectangle','ellipse','diamond','rounded','hexagon','parallelogram']){
 const b=action('',()=>{quick.hidden=true;setTool('select');place=kind;canvas.style.cursor='crosshair';status('Click to place. Esc cancels.')},quick)
 b.title=kind;b.ariaLabel=kind
 b.innerHTML='<svg width="31" height="26" viewBox="-5 -5 110 110" fill="#ebf1ff" stroke="#36518d" stroke-width="5">'+(polygons[kind]?'<polygon points="'+polygons[kind]+'"/>':kind==='ellipse'?'<ellipse cx="50" cy="50" rx="49" ry="46"/>':'<rect width="100" height="100" rx="'+(kind==='rounded'?24:0)+'"/>')+'</svg>'
}
action('More shapes',()=>{quick.hidden=true;side.classList.remove('is-collapsed');tabs.children[1].click()},quick)
document.addEventListener('pointerdown',e=>{if(!quick.contains(e.target)&&!shapeTool.contains(e.target))quick.hidden=true})
function inlineLabel(n){
 if(!n||$('inline'))return;const field=['comment','text','sticky'].includes(n.kind)?'text':'label';
 const input=document.createElement('input');input.id='inline';input.ariaLabel='Label';input.value=n[field]
 Object.assign(input.style,{left:clamp(tx+centerOf(n)[0]*zoom-95,8,innerWidth-200)+'px',top:ty+centerOf(n)[1]*zoom-18+'px'})
 document.body.append(input);input.focus();input.select()
 input.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){cancelWire();input.value=n[field];input.blur()}if(e.key==='Enter')input.blur()}
 input.onblur=()=>{input.remove();if(input.value!==n[field]){commit();n[field]=input.value;render()}}
}
canvas.addEventListener('pointerdown',e=>{
 if(place){
 e.stopImmediatePropagation();const [x,y]=canvasPoint(e.clientX,e.clientY)
 commit();const n=addItem('shape',x-85,y-50,{shape:place,label:'Label',stroke:'#4069d4',fill:'#e9f0ff'})
 place='';canvas.style.cursor='';status('Use a blue dot to add a connected shape.');requestAnimationFrame(()=>inlineLabel(n));return
 }
 const dot=e.target.dataset.port

},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape'){cancelWire();quick.hidden=true;place='';canvas.style.cursor=''}})
context.firstChild.onclick=()=>inlineLabel(chosen())
const swatch=document.createElement('input');swatch.type='color';swatch.title='Fill';context.prepend(swatch)
swatch.onchange=()=>{commit();for(const id of selected){const n=getItem(id);n[n.iconOnly?'tint':'fill']=swatch.value}render()}
function record(n){
 sheet('Component review • local')
 for(const [k,label] of Object.entries({zone:'Trust zone',requirement:'Requirement ID / acceptance criteria',decision:'ADR • decision, rationale and consequences',risk:'Risk / mitigation',remarks:'Review comments',cost:'Monthly unit cost (USD)',copies:'Running copies'})){
 const l=document.createElement('label');l.textContent=label
 const field=document.createElement(['remarks','decision','risk'].includes(k)?'textarea':'input')
 field.value=n[k]??(k==='copies'?1:k==='cost'?0:'');field.id='field'+k
 l.append(field);content.append(l)
 }
 inject(content,'<label>Local review status<select id="approval"><option>Draft</option><option>Changes requested</option><option>Approved</option></select></label>')
 $('approval').value=n.approval||'Draft'
 action('Save review',()=>{
 commit()
 for(const el of content.querySelectorAll('[id^=field]')){
 const k=el.id.slice(5);n[k]=k==='cost'?clamp(+el.value||0,0,1e10):k==='copies'?clamp(Math.floor(+el.value||1),1,1e5):el.value
 }
 n.approval=$('approval').value;desk.close();render()
 })
}
function simulate(n){
 const affected=new Set(downstream(n.id));affected.delete(n.id)
 for(const el of nodesEl.children){el.classList.toggle('lost',el.dataset.id===n.id);el.classList.toggle('affected',affected.has(el.dataset.id))}
 document.body.classList.add('playing')
 status('Failure at '+n.label+' • '+affected.size+' downstream reachable. Select canvas to reset.')
 canvas.addEventListener('pointerdown',()=>{document.body.classList.remove('playing');for(const el of nodesEl.querySelectorAll('.lost,.affected'))el.classList.remove('lost','affected')},{once:true})
}
function report(){
 const a=model.items.filter(n=>['node','shape'].includes(n.kind)),risks=[],flows=[]
 let total=0
 const inventory=a.map(n=>{
 const copies=n.copies||1,cost=(n.cost||0)*copies;total+=cost
 const incoming=model.edges.filter(e=>e.to===n.id),out=model.edges.filter(e=>e.from===n.id)
 if(copies===1&&incoming.length&&out.length)risks.push(n.label+' — possible single point of failure. Check failover.')
 if(!incoming.length&&!out.length)risks.push(n.label+' — isolated component.')
 if(!n.zone)risks.push(n.label+' — trust zone unassigned.')
 return [n.label,libName(n.type),n.owner||'Unassigned',n.zone||'Unknown zone',copies+' instances','$'+cost.toFixed(2),n.approval||'Draft',n.requirement,n.decision,n.risk,n.remarks].filter(Boolean).join(' | ')
 })
 for(const e of model.edges){
 const u=getItem(e.from),v=getItem(e.to);if(!u||!v)continue
 flows.push(u.label+' → '+v.label+' · '+(e.label||'unlabelled'))
 if(u.zone&&v.zone&&u.zone!==v.zone&&!/tls|https|ssh|vpn/i.test(e.label||''))risks.push('Verify encrypted boundary crossing '+u.label+' → '+v.label)
 }
 const corpus=a.map(n=>n.label+' '+n.type).join(' ')
 for(const [re,msg] of [[/firewall|waf|vpn|policy/i,'Network ingress controls'],[/identity|auth|iam/i,'Identity and authentication'],[/replica|backup|snapshot|recovery/i,'Backup and disaster recovery'],[/monitor|metrics|logs/i,'Observability'],[/balancer|failover|replica/i,'Redundancy and failover']])if(!re.test(corpus))risks.push(msg+' not evident from labels.')
 const roots=a.filter(n=>!model.edges.some(e=>e.to===n.id))
 return ['# '+model.name,'Local analysis of '+a.length+' components. '+(roots.length?'Entry points: '+roots.map(n=>n.label).join(', '):'No clear entry point.')+' Directed arrows indicate potential downstream dependencies.',...roots.map(n=>n.label+' can reach '+downstream(n.id).length+' mapped components.'),'## Inventory and traceability',...inventory,'Estimated monthly USD $'+total.toFixed(2)+' • manual prices only, unset prices count as zero.','## Data flows',...flows,'## Review heuristics • confirm against deployment and requirements',...risks,'## Deployment checklist','- [ ] Assign owners and confirm requirements and approvals','- [ ] Validate ingress, authentication, encryption and least privilege','- [ ] Verify capacity, redundancy, backups and restore tests','- [ ] Set monitoring, budget and rollback plan','- [ ] Run staging tests and obtain sign-off'].join('\n')
}
function compare(){
 sheet('Compare with current page','<p>Pick a baseline page or a local checkpoint. Matching uses stable IDs. Duplicate a page to model a future state.</p>')
 function diff(p){
 const rows=[]
 for(const key of ['items','edges']){
 const all=new Set([...p[key],...model[key]].map(n=>n.id))
 for(const id of all){
 const a=p[key].find(n=>n.id===id),b=model[key].find(n=>n.id===id)
 const label=(b||a).label||id
 if(!a||!b)rows.push((a?'Removed ':'Added ')+label)
 else for(const k of new Set([...Object.keys(a),...Object.keys(b)]))if(a[k]!==b[k]&&JSON.stringify(a[k])!==JSON.stringify(b[k]))rows.push(label+' • '+k+': '+String(a[k]??'').slice(0,90)+' → '+String(b[k]??'').slice(0,90))
 }}
 output(p.name+' → '+model.name,rows.join('\n')||'No component or connector changes.','diff.txt')
 action('Restore as new page',()=>{desk.close();newPage(false,p)})
 }
 action('Checkpoint now',()=>{const date=new Date().toISOString();localStorage.setItem('portfolio.archforge.version.'+date,JSON.stringify(current()));compare()})
 for(const p of model.pages||[])action(p.name,()=>diff(p))
 for(const k of Object.keys(localStorage).filter(k=>k.startsWith('portfolio.archforge.version.')).sort().reverse()){
 const p=JSON.parse(localStorage.getItem(k));if(validFile(p))action(k.slice('portfolio.archforge.version.'.length)+' • '+p.name,()=>diff(p))
 }
}
$('review').onclick=()=>{invalidate();result.textContent=report()}
$('studio').onclick=()=>{
 sheet('Workbench')
 function group(name,entries){
 inject(content,'<h2>'+name+'</h2>')
 for(const [k,fn] of Object.entries(entries))action(k,fn)
 }
 group('Learn',{'User Guide':guide});group('Design',{'Stencils':stencils,'Frames & lanes':()=>$('frameTool').click(),'Compare & history':compare,'Review component':()=>chosen()?record(chosen()):alert('Select a component first.'),'Failure simulation':()=>{if(!chosen())return alert('Select a component first.');desk.close();simulate(chosen())}})
 group('Analyze',{'Explain & review':()=>output('Architecture report',report(),'architecture.md'),'Inventory & costs':()=>output('Cost worksheet',report().split('## Inventory and traceability')[1].split('## Data flows')[0],'costs.txt'),'Kubernetes topology':topology,'Local review room':room})
 group('Exchange',{'Import text or XML':exchange,'Mermaid':()=>output('Mermaid',mermaid(),'graph.mmd'),'draw.io':()=>sendFile(drawio(),'diagram.drawio'),'Scaffolds':scaffolds,'Print / PDF':printBoard})
}

const railAI=document.createElement('button');railAI.id='railAI';dock.prepend(railAI);railAI.title='Diagram assistant';railAI.ariaLabel=railAI.title;railAI.textContent='✦';railAI.onclick=()=>$('assist').click()
const collapse=action('‹',()=>{dock.classList.toggle('compact');collapse.textContent=dock.classList.contains('compact')?'›':'‹'},dock)
collapse.id='railCollapse';collapse.title='Collapse or expand tools'

$all('[data-connector]').forEach(b=>b.classList.toggle('active',b.dataset.connector==='elbow'))
const saveNotes=action('Download result',()=>sendFile(result.textContent,'assistant-notes.md'),dialog)
saveNotes.hidden=true
new MutationObserver(()=>saveNotes.hidden=!result.textContent).observe(result,{childList:true})
for(const name of ['Delivery pipeline','Access request'])dialog.querySelector('details').before(action(name,()=>{invalidate();promptBox.value=starters[name];$('local').click()},dialog))


// Active-page interchange. Never evaluate imported markup or infrastructure code.
function graph(){
 const a=model.items.filter(visible),idx=id=>a.findIndex(n=>n.id===id)
 return {a,edges:model.edges.filter(e=>idx(e.from)>=0&&idx(e.to)>=0),idx}
}
function mermaid(){
 const {a,edges,idx}=graph()
 const safe=s=>String(s||'').replace(/[^\p{L}\p{N} ._:/-]/gu,' ')
 return ['flowchart LR',...a.map((n,i)=>'  n'+i+'["'+safe(n.label)+'"]'),...edges.map(e=>'  n'+idx(e.from)+' -->'+(e.label?'|'+safe(e.label)+'|':'')+' n'+idx(e.to))].join('\n')
}
function drawio(){
 const {a,edges,idx}=graph()
 return '<mxfile><diagram name="'+esc(model.name)+'"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/>'+a.map((n,i)=>'<mxCell id="n'+i+'" vertex="1" parent="1" value="'+esc(n.label)+'" style="rounded=1;fillColor='+esc(n.fill||'#ffffff')+';"><mxGeometry as="geometry" x="'+n.x+'" y="'+n.y+'" width="'+n.width+'" height="'+n.height+'"/></mxCell>').join('')+edges.map((e,i)=>'<mxCell id="e'+i+'" edge="1" parent="1" source="n'+idx(e.from)+'" target="n'+idx(e.to)+'" value="'+esc(e.label)+'" style="edgeStyle=orthogonalEdgeStyle;"><mxGeometry as="geometry" relative="1"/></mxCell>').join('')+'</root></mxGraphModel></diagram></mxfile>'
}
function readGraph(format,raw){
 if(raw.length>700000||/<!DOCTYPE|<!ENTITY/i.test(raw))throw Error('Oversized or unsupported input')
 const p={version:6,name:format+' import',items:[],edges:[]},ids=new Map()
 function node(key,label,g=null){
 if(!key||!label||label.length>140)throw Error('Invalid name')
 if(ids.has(key)){if(label!==key)ids.get(key).label=label;return}
 const i=ids.size,n={id:uid(),kind:'node',iconOnly:true,type:'service',label,layer:'Architecture',x:240*(i%5),y:150*Math.floor(i/5),width:170,height:94,fill:'#ffffff',stroke:'#7386cf',z:10}
 if(g)for(const k of ['x','y','width','height'])if(g.hasAttribute(k))n[k]=clamp(+g.getAttribute(k),k.length>1?30:-1e5,1e5)
 ids.set(key,n);p.items.push(n)
 }
 function edge(a,b,label=''){
 if(!ids.has(a)||!ids.has(b))throw Error('Unknown endpoint')
 p.edges.push({id:uid(),from:ids.get(a).id,to:ids.get(b).id,label,type:'elbow',fromPort:'right',toPort:'left',style:'solid',color:'#617396',width:2,endMarker:'arrow'})
 }
 if(format==='draw.io'){
 const xml=new DOMParser().parseFromString(raw,'application/xml')
 const root=xml.querySelector('mxGraphModel > root')
 if(!root||xml.querySelector('parsererror'))throw Error('Use uncompressed draw.io XML')
 for(const n of root.querySelectorAll('mxCell[vertex="1"]'))node(n.id,n.getAttribute('value')||n.id,n.querySelector('mxGeometry'))
 for(const n of root.querySelectorAll('mxCell[edge="1"]'))edge(n.getAttribute('source'),n.getAttribute('target'),n.getAttribute('value')||'')
 }else if(format==='Mermaid'){
 for(const line of raw.split(/[;\n]/).map(x=>x.trim()).filter(x=>x&&!/^(flowchart |graph |%%)/.test(x))){
 let previous
 for(const token of line.split('-->')){
 const m=token.trim().match(/^(?:\|([^|]*)\|\s*)?([\w-]+)(?:\["?([^"\]]+)"?\])?$/)
 if(!m)throw Error('Use flowchart LR with A[Label] -->|text| B')
 node(m[2],m[3]||m[2]);if(previous)edge(previous,m[2],m[1]);previous=m[2]
 }}
 }else if(format==='Kubernetes'){
 for(const doc of raw.replace(/\r/g,'').split(/^---\s*$/m)){
 const kind=doc.match(/^kind: +(Deployment|Pod|Service|Ingress|StatefulSet|DaemonSet|Namespace|Job|CronJob|NetworkPolicy) *$/m)?.[1]
 const meta=doc.match(/^metadata: *\n((?: +[^\n]*\n?)+)/m)?.[1]
 const name=meta?.match(/^  name: +([a-z0-9][-a-z0-9.]{0,62}) *$/m)?.[1]
 if(name&&kind)node(kind+'/'+name,kind+'/'+name)
 }
 }else if(format==='Terraform'){
 let skip=''
 for(const line of raw.split(/\r?\n/)){
 if(skip){if(line.trim()===skip)skip='';continue}
 if(line.includes('/*')){if(!line.includes('*/'))skip='*/';continue}
 if(line.includes('<<')){skip=line.match(/<<-?(\w+)/)?.[1]||'EOF';continue}
 const m=line.match(/^resource\s+"([a-z][a-z0-9_]+)"\s+"([a-zA-Z_][\w-]*)"\s*\{/)
 if(m)node(m[1]+'.'+m[2],m[1]+'.'+m[2])
 }
 }
 if(!p.items.length||p.items.length>250||!validFile(p))throw Error('No supported resources or invalid graph (maximum 250 nodes).')
 return p
}
function exchange(){
 sheet('Add an editable page','<select id="format"><option>Mermaid</option><option>draw.io</option><option>Kubernetes</option><option>Terraform</option></select><p>Use uncompressed XML or simple flowcharts. Infrastructure imports keep supported resource types and names only. Remove sensitive names first. Nothing is run.</p><input type="file" id="readLocal"><textarea id="literal" rows="7" placeholder="A[Client] --> B[API]"></textarea><div id="parsed"></div>')
 $('readLocal').onchange=async e=>{const f=e.target.files[0];if(f&&f.size<700001){$('literal').value=await f.text();$('parsed').replaceChildren()}}
 $('literal').oninput=$('format').onchange=()=>$('parsed').replaceChildren()
 action('Preview',()=>{
 const out=$('parsed');out.replaceChildren()
 const p=readGraph($('format').value,$('literal').value);$('literal').value='';$('readLocal').value=''
 out.textContent=p.items.map(n=>n.label).join(' · ')+' • '+p.edges.length+' links '
 action('Add page',()=>{desk.close();newPage(false,p)},out)
 })
}
function scaffolds(){
 const a=model.items.filter(n=>n.kind==='node').map((n,i)=>'service-'+(i+1))
 if(!a.length)throw Error('Add at least one service node')
 const k=a.map(n=>'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: '+n+'\nspec:\n  replicas: 0\n  selector:\n    matchLabels: {app: '+n+'}\n  template:\n    metadata:\n      labels: {app: '+n+'}\n    spec:\n      automountServiceAccountToken: false\n      containers:\n        - name: app\n          image: example.invalid/'+n+':review\n          securityContext:\n            allowPrivilegeEscalation: false\n            runAsNonRoot: true').join('\n---\n')
 const files={'deployments.yaml':k,'compose.yaml':'services:\n'+a.map(n=>'  '+n+':\n    image: example.invalid/'+n+':review\n    read_only: true\n    profiles: ["review"]').join('\n'),'main.tf':'locals {\n  components = {\n'+a.map(n=>'    "'+n+'" = { replicas = 0 }').join('\n')+'\n  }\n}\noutput "planned_components" { value = local.components }'}
 sheet('Review-only scaffolds','<p>Generic service IDs follow node order. Replace placeholders and validate before use. Terraform declares an inventory only. No deployment is performed.</p>')
 const pre=document.createElement('pre');pre.textContent=model.items.filter(n=>n.kind==='node').map((n,i)=>a[i]+' → '+n.label).join('\n');content.append(pre)
 for(const [file,text] of Object.entries(files))action(file,()=>output('Review '+file,text,file))
}
function vector(){
 const {a,edges}=graph();a.sort((a,b)=>a.z-b.z);const b=bounds([...a.map(n=>{const r=visualBounds43(n);return {x:r.left,y:r.top,width:r.width,height:r.height}}),...model.edges.filter(shown).flatMap(e=>exportExtent44(e))]),padding=64
 const w=Math.ceil(b.w+padding*2),h=Math.ceil(b.h+padding*2)
 const start='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="'+[b.x-padding,b.y-padding,w,h].join(' ')+'" font-family="Arial,sans-serif">'+markerDefs()+(model.background==='ink'?'<rect x="'+(b.x-padding)+'" y="'+(b.y-padding)+'" width="'+w+'" height="'+h+'" fill="#090e19"/>':'')
 const text=(x,y,label,size=14)=>{const lines=String(label||'').split('\n');return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#16233e">'+lines.map((line,i)=>'<tspan x="'+x+'" y="'+(y+(i-(lines.length-1)/2)*size*1.25)+'">'+esc(line)+'</tspan>').join('')+'</text>'}
 const object=n=>{
 if(n.kind==="frame"||n.kind==="text")return extraVector(n)

 const [cx,cy]=centerOf(n),f=n.kind==='frame',fill=n.kind==='sticky'?'#fff2a0':n.fill||'#ffffff'
 const attrs=' fill="'+esc(fill)+'" stroke="'+esc(n.stroke||'#8291ae')+'" stroke-width="1.6"'
 const r='<rect x="'+n.x+'" y="'+n.y+'" width="'+n.width+'" height="'+n.height+'" rx="12" '+attrs+'/>'
 let body=r
 if(polygons[n.shape])body='<polygon transform="translate('+n.x+' '+n.y+') scale('+n.width/100+' '+n.height/100+')" points="'+polygons[n.shape]+'" '+attrs+'/>'
 if(n.shape==='ellipse')body='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+n.width/2+'" ry="'+n.height/2+'" '+attrs+'/>'
 if(n.kind==='image')body='<image x="'+n.x+'" y="'+n.y+'" width="'+n.width+'" height="'+n.height+'" href="'+esc(n.src)+'"/>'
 if(n.kind==='node'&&n.iconOnly)body=iconVector(n)
 else if(n.kind==='node'){
 const svg=new DOMParser().parseFromString(libIcon(n.type),'text/html').querySelector('svg')
 if(svg){svg.setAttribute('x',cx-14);svg.setAttribute('y',cy-31);svg.setAttribute('width',28);svg.setAttribute('height',28);svg.setAttribute('stroke','#365594');svg.setAttribute('fill','none');body+=new XMLSerializer().serializeToString(svg)}
 }
 if(n.kind!=='image'&&!n.iconOnly)body+=text(cx,f?n.y+20:cy+(n.kind==='node'?18:5),n.text||n.label,Math.max(8,Math.min(15,n.width*1.6/Math.max(1,(n.label||'').length))))
 return '<g transform="rotate('+(n.rotation||0)+' '+cx+' '+cy+')">'+body+'</g>'
 }
 const line41=e=>'<path data-export-edge="'+esc(e.id)+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+Number(e.alpha??1)+'" d="'+edgePath(e)+'" fill="none" stroke="'+esc(e.color||'#52627a')+'" stroke-width="'+(e.width||2)+'" stroke-dasharray="'+(e.style==='dashed'?'8 5':e.style==='dotted'?'2 4':'none')+'" '+markerAttr(e,'start')+markerAttr(e,'end')+'/>'+(e.label?flowText(e):'')
 const items=new Set(a),paths=new Set(model.edges.filter(shown))
 return start+stack41().map(n=>items.has(n)?'<g data-export-node="'+esc(n.id)+'">'+svgObject4(n,object)+'</g>':paths.has(n)?line41(n):'').join('')+'</svg>'
}
$('exportSvg').onclick=()=>sendFile(vector(),'architecture.svg','image/svg+xml')
$('exportPng').onclick=()=>{
 const img=new Image()
 img.onload=()=>{
 const c=document.createElement('canvas'),s=Math.min(+$("resolution").value,8192/Math.max(img.width,img.height),Math.sqrt(36000000/(img.width*img.height)))
 c.width=Math.ceil(img.width*s);c.height=Math.ceil(img.height*s)
 c.getContext('2d').drawImage(img,0,0,c.width,c.height)
 c.toBlob(b=>b?download(b,'architecture.png'):status('Use SVG for a larger image.'))
 }
 img.onerror=()=>status('Unable to rasterize. Try SVG.')
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(vector())
}
function printBoard(){
 desk.close();const img=new Image();img.id='printPage'
 img.onload=()=>{window.print();img.remove()}
 document.body.append(img);img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(vector())
}
async function local(path,body){
 if(!['127.0.0.1','localhost'].includes(location.hostname))throw Error('Loopback only')
 const r=await fetch('/_studio/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(9000)})
 if(!r.ok)throw Error('Local bridge unavailable or access denied. See README.')
 return r.json()
}
function topology(){
 sheet('Kubernetes topology','<p>Sample runs offline. Live reads only the configured Docker Desktop namespace through the optional local bridge. No cluster credentials belong in this page.</p>')
 action('Sample topology',()=>{desk.close();newPage(false,readGraph('Mermaid','s[Service cart] --> p[Pod cart-1]\ns --> q[Pod cart-2]'))})
 action('Enable one read • Docker Desktop',async()=>{
 try{
 const {nodes,edges}=await local('topology',{})
 const p=readGraph('Mermaid',nodes.map((n,i)=>'n'+i+'['+n+']').concat(edges.map(([i,j])=>'n'+i+' --> n'+j)).join('\n'))
 sheet('Live snapshot',esc(nodes.join(' · ')));action('Open snapshot',()=>{desk.close();newPage(false,p)})
 }catch(e){content.querySelector('p').textContent=e.message}
 })
}
function room(){
 sheet('Local review room','<p>Optional local server. Share comments across browser sessions on this computer using a shared room code. No board contents are sent. Names are self-reported. Manual refresh.</p><input type="password" id="roomKey" placeholder="Room code, 16+ characters"><input id="author" placeholder="Name"><textarea id="message" placeholder="Comment"></textarea><pre id="thread"></pre>')
 for(const send of [false,true])action(send?'Post comment':'Refresh',async()=>{
 try{const data=await local('room',{room:$('roomKey').value,author:$('author').value,message:send?$('message').value:''});$('thread').textContent=data.join('\n');if(send)$('message').value=''}catch(e){$('thread').textContent=e.message}
 })
}


side.classList.add("is-collapsed")


// Service symbols and native objects
const framesLayer=document.createElement('div')
framesLayer.id='framesLayer';inner.prepend(framesLayer)
const motifs={
 cluster:'M12 2L21 7V17L12 22L3 17V7ZM3 7L12 12L21 7M12 12V22M8 5L17 10V14',
 pods:'M12 4V12M5 17L12 12L19 17M9 2H15V8H9ZM2 15H8V21H2ZM16 15H22V21H16Z',
 gate:'M2 12H10M7 8L11 12L7 16M13 5H21V19H13M16 9L19 12L16 15',
 cloud:'M7 19A5 5 0 016 9A7 7 0 0119 10A5 5 0 0118 19Z',
 repo:'M6 8V16M6 13C6 10 18 14 18 8M3 5a3 3 0 106 0a3 3 0 10-6 0M15 5a3 3 0 106 0a3 3 0 10-6 0M3 19a3 3 0 106 0a3 3 0 10-6 0',
 db:'M4 6a8 3 0 1016 0a8 3 0 10-16 0M4 6V18a8 3 0 0016 0V6M4 12a8 3 0 0016 0',
 lock:'M4 10H20V21H4ZM7 10V7a5 5 0 0110 0V10M12 14V17',
 shield:'M12 2L21 6L19 16L12 22L5 16L3 6ZM8 12L11 15L16 9',
 firewall:'M2 4H22V20H2ZM2 9H22M2 15H22M8 4V9M16 4V9M12 9V15M8 15V20M16 15V20',
 monitor:'M2 12H7L10 6L14 18L17 12H22M4 8V3H20V8M4 16V21H20V16',
 queue:'M2 5H22V19H2ZM2 5L12 13L22 5',
 config:'M4 2H20V22H4ZM7 7L8 8L10 5M13 7H17M7 13L8 14L10 11M13 13H17M7 18H17',
 code:'M7 7L2 12L7 17M17 7L22 12L17 17M14 3L10 21',
 user:'M7 7a5 5 0 1010 0a5 5 0 10-10 0M3 21a9 7 0 0118 0',
 network:'M2 12a10 10 0 1020 0a10 10 0 10-20 0M2 12H22M12 2C5 7 5 17 12 22C19 17 19 7 12 2',
 server:'M3 3H21V10H3ZM3 14H21V21H3ZM6 6H7M6 17H7M12 6H18M12 17H18',
 run:'M5 4L19 12L5 20ZM20 5L23 12L20 19',
 flow:'M4 5H15V2L21 7L15 12V9H4ZM20 19H9V22L3 17L9 12V15H20Z',
 volume:'M3 5H21L18 21H6ZM3 5L7 2H17L21 5M9 10H15'
}
function glyph(label){
 return [[/firewall/i,'firewall'],[/key vault|secret|identity|iam|auth/i,'lock'],[/waf|armor|bastion|security|shield/i,'shield'],[/flux|helm|peer|merge|cilium/i,'flow'],[/gitops|change|config/i,'config'],[/repository|git|branch/i,'repo'],[/sql|db|redis|database|rds|cache|cosmos/i,'db'],[/flux|aks|kube|gke|eks|k3s|pod|cluster|registry|container/i,'cluster'],[/arc|pool|workflow|balanc|ingress/i,'pods'],[/monitor|observ|metrics|analytics/i,'monitor'],[/bus|queue|pub|event|topic|mail/i,'queue'],[/storage|bucket|s3/i,'volume'],[/user|customer|client/i,'user'],[/gateway|nat|endpoint|proxy/i,'gate'],[/dns|network|internet|route|vpc/i,'network'],[/run|lambda|function/i,'run'],[/application|api|service|app|revision/i,'code'],[/cloud/i,'cloud']].find(([r])=>r.test(label))?.[1]||'server'
}
function art(label,type,size=50,color=null,shape=null){
 const name=libEntrySafe(type)?.[2]||label
 const g=shape&&Object.hasOwn(motifs,shape)?shape:glyph(name)
 const tone=color||(/aws|amazon|eks/i.test(name)?'#df7612':/git repo/i.test(name)?'#e44a35':/key vault/i.test(name)?'#d98e00':/kube|gke|cloud |k3s/i.test(name)?'#346eea':/azure|aks/i.test(name)?'#087bcd':['#1c72c2','#6754c2','#097f87','#3764be'][name.length%4])
 const base=['cluster','pods','run'].includes(g)?'<path d="M32 1L59 16V48L32 63L5 48V16Z"/>':g==='repo'?'<rect x="10" y="10" width="44" height="44" rx="5" transform="rotate(45 32 32)"/>':g==='db'?'<ellipse cx="32" cy="32" rx="26" ry="30"/>':'<rect x="4" y="4" width="56" height="56" rx="15"/>'
 return '<svg viewBox="0 0 64 64" width="'+size+'" height="'+size+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="'+esc(tone)+'"></g><path transform="translate(3 3) scale(2.4)" fill="none" stroke="'+esc(tone)+'" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" d="'+motifs[g]+'"/></svg>'
}
const ink=()=>model.background==='ink'?'#f0f6ff':'#182d4c'
function iconVector(n){
 const [x,y]=centerOf(n),d=Math.min(n.height*.63,n.width*.65),lines=n.label.split('\n'),size=clamp(Math.min(n.height*.169,n.width*1.65/Math.max(...lines.map(x=>x.length),1)),8,18)
 const caption=n.caption==='Hidden'?'':lines.map((line,i)=>'<text x="'+x+'" y="'+(n.y+(n.caption==='Above'?-7-(lines.length-1)*size*1.1:d+size+4)+i*size*1.10)+'" fill="'+ink()+'" font-family="Arial,sans-serif" font-size="'+size+'" font-weight="500" text-anchor="middle">'+esc(line)+'</text>').join('')
 return '<g transform="translate('+(x-d/2)+' '+n.y+')">'+artwork4(n,d)+'</g>'+caption
}
function iconBody(n){
 return '<svg aria-label="'+esc(n.label)+'" viewBox="'+[n.x,n.y,n.width,n.height].join(' ')+'" width="100%" height="100%" style="overflow:visible">'+iconVector(n)+'</svg>'
}
function extraVector(n){
 if(n.kind==='text')return '<text x="'+n.x+'" y="'+(n.y+28)+'" font-size="27" font-weight="bold" fill="'+ink()+'">'+esc(n.text)+'</text>'
 return '<rect x="'+n.x+'" y="'+n.y+'" width="'+n.width+'" height="'+n.height+'" rx="12" fill="'+esc(n.fill||'#eff6ff')+'" stroke="'+esc(n.stroke||'#678abe')+'" stroke-dasharray="6 4"/><text x="'+(n.x+14)+'" y="'+(n.y+23)+'" fill="#294262" font-size="16" font-weight="bold">'+esc(n.label)+'</text>'
}
function flowText(e){
 const [x,y]=edgeLabelPos(e)
 return '<text x="'+x+'" y="'+y+'" font-size="15" font-weight="600" text-anchor="middle" fill="'+ink()+'">'+esc(e.label)+'</text>'
}
function insertService(type,p,auto){
 setTool('select')
 const w=142,h=94
 let x=p[0]-w/2,y=p[1]-h/2
 if(auto){
 const busy=(l,t)=>model.items.some(n=>visible(n)&&n.kind!=='frame'&&l<n.x+n.width+25&&l+w+25>n.x&&t<n.y+n.height+20&&t+h+20>n.y)
 let placed=false
 for(let r=0;r<12&&!placed;r++)for(let i=-r;i<=r&&!placed;i++)for(let j=-r;j<=r;j++){
 const l=x+j*190,t=y+i*142
 if(!busy(l,t)&&tx+l*zoom>415&&tx+(l+w)*zoom<innerWidth-20&&ty+t*zoom>128&&ty+(t+h)*zoom<innerHeight-80){x=l;y=t;placed=true;break}
 }
 if(!placed){x=bounds(model.items).x-200;side.classList.add('is-collapsed')}
 }
 commit();const n=addItem("node",x,y,{type,label:libName(type),width:w,height:h,iconOnly:$('plainIcons').checked})
 if(tx+x*zoom<0||tx+(x+w)*zoom>innerWidth)focusItems(model.items,false)
 return n
}
function insertImage(file,p=canvasPoint(innerWidth/2,innerHeight/2)){
 if(!file)return
 if(!/^image\/(png|jpeg|webp|gif|bmp)$/i.test(file.type))return status('Choose a PNG, JPEG, WebP, GIF or BMP file.')
 const reader=new FileReader()
 reader.onload=()=>{
 const img=new Image()
 img.onload=()=>{
 const scale=Math.min(1,320/img.width,240/img.height)
 const width=img.width*scale,height=img.height*scale
 setTool('select');commit();addItem('image',p[0]-width/2,p[1]-height/2,{width,height,label:file.name||'Image',src:reader.result})
 status('Image placed • original pixels and alpha preserved')
 }
 img.onerror=()=>status('Cannot decode this image.')
 img.src=reader.result
 }
 reader.readAsDataURL(file)
}
const opt=document.createElement('label')
opt.innerHTML='<input type="checkbox" id="plainIcons" checked> Icon with label'
$('componentSearch').after(opt)
$('componentSearch').placeholder='Search cloud and system icons'
$('libraryToggle').title='Find and add icons (Shift L)'
$('libraryToggle').setAttribute('aria-label','Icons')
const findIcons=action('Icons',()=>{side.classList.remove('is-collapsed');tabs.firstChild.click();$('componentSearch').focus()},bar)
findIcons.id='findIcons';$('examples').before(findIcons)
$('imageInput').accept='image/png,image/jpeg,image/webp,image/gif,image/bmp'
function bendHandle(e,edgesEl){
 const path=edgesEl.querySelector('[data-edge-id="'+e.id+'"].edge'),p=path.getPointAtLength(path.getTotalLength()/2)
 const [x,y]=e.bend?e.points[0]:[p.x,p.y]
 edgesEl.insertAdjacentHTML('beforeend','<circle class="edge-control" data-edge-mid="'+e.id+'" cx="'+x+'" cy="'+y+'" r="'+8/zoom+'"></circle>')
}
let wire=null,armed=null
const ghost=document.createElementNS('http://www.w3.org/2000/svg','svg')
ghost.id='wire';ghost.innerHTML='<path fill="none" stroke="#2970f9" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-dasharray="7 4"/>'
inner.append(ghost)
function cancelWire(){wire=armed=null;ghost.firstChild.removeAttribute('d');nodesEl.querySelectorAll('.ready,.target').forEach(x=>x.classList.remove('ready','target'))}
function wireDown(ev,n,port){
 ev.preventDefault()
 if(armed&&armed.id!==n.id){connectPair(armed,n,port);return}
 wire={id:n.id,port,x:ev.clientX,y:ev.clientY,ptr:ev.pointerId,moved:false}
 context.hidden=true
}
function connectPair(w,b,toPort){
 const a=getItem(w.id)
 if(!a||!b||a===b||b.kind==='frame')return cancelWire()
 const fromPort=w.port||nearestPort(a,...centerOf(b))
 toPort=toPort||nearestPort(b,...centerOf(a))
 commit()
 const e={id:uid(),from:a.id,to:b.id,fromPort,toPort,type:connector==='freeform'?'elbow':connector,style:$('lineStyle').value,width:lineWidth(),color:lineColor(),startMarker:startMarker(),endMarker:endMarker(),label:$('edgeLabel').value.trim()}
 if(e.type==='curved'){const [x,y]=portPoint(a,fromPort),[u,v]=portPoint(b,toPort);e.controls=[[(x+u)/2,y],[(x+u)/2,v]]}
 e.layer=model.active||'Architecture';model.edges.push(e);cancelWire();clearSelection();selectedEdge=e.id;setTool('select');render();status('Connected • edit the line above or drag its bend handle')
}
function wirePreview(ev){
 const w=wire||armed;if(!w)return
 const a=getItem(w.id);if(!a)return cancelWire()
 if(wire&&Math.hypot(ev.clientX-w.x,ev.clientY-w.y)>5)w.moved=true
 const p=canvasPoint(ev.clientX,ev.clientY),b=objectAt(ev.clientX,ev.clientY)
 const start=portPoint(a,w.port||nearestPort(a,...p)),end=b&&b!==a?portPoint(b,nearestPort(b,...p)):p
 ghost.firstChild.setAttribute('d','M'+start.join(' ')+'L'+end.join(' '))
 nodesEl.querySelectorAll('.target').forEach(el=>el.classList.remove('target'))
 if(b&&b!==a)nodesEl.querySelector('[data-id="'+b.id+'"]')?.classList.add('target')
}
document.addEventListener('pointermove',wirePreview)
document.addEventListener('pointerup',ev=>{
 if(!wire||ev.pointerId!==wire.ptr)return
 const w=wire;wire=null
 const b=objectAt(ev.clientX,ev.clientY)
 if(b&&b.id!==w.id){connectPair(w,b,nearestPort(b,...canvasPoint(ev.clientX,ev.clientY)));return}
 if(!w.moved&&tool==='select'&&w.port){cancelWire();selected=new Set([w.id]);addNeighbor(w.port);return}
 if(w.moved){cancelWire();positionContext();status('Release over another icon to connect.');return}
 armed=w
 nodesEl.querySelector('[data-id="'+w.id+'"]')?.classList.add('ready')
 status('Click a destination icon • Esc cancels')
})
document.addEventListener('pointercancel',cancelWire)
window.addEventListener('blur',cancelWire)
function startLink(){
 const n=chosen();if(!n)return
 clearSelection();render();setTool('connector');armed={id:n.id}
 nodesEl.querySelector('[data-id="'+n.id+'"]')?.classList.add('ready')
 status('Click another component to connect')
}
const linkButton=action('Connect',startLink,context)
context.children[2].before(linkButton)
context.querySelectorAll('button')[2].textContent='Duplicate';context.querySelectorAll('button')[2].onclick=duplicateSelected
const switchIcon=action('Icon',()=>{commit();const n=chosen();n.iconOnly=!n.iconOnly;render()},context)
function updateControls(){
 const item=chosen()
 linkButton.hidden=!item||!['node','shape','image','text'].includes(item.kind)
 swatch.hidden=!item||!['node','shape','frame'].includes(item.kind)
 $('nodeFill').closest('label').hidden=item?.kind==='image'
 $('nodeStroke').closest('label').hidden=!!item?.iconOnly||item?.kind==='image'
 switchIcon.hidden=chosen()?.kind!=='node'
 switchIcon.textContent=chosen()?.iconOnly?'Card':'Icon'
 const e=getEdge(selectedEdge)
 if(e)$all('[data-connector]').forEach(b=>b.classList.toggle('active',b.dataset.connector===e.type))
 if(!e&&!wire&&!armed&&tool!=='connector'){$('edgeLabel').value='';$('startMarker').value='none';$('endMarker').value='arrow'}
}
for(const id of ['startMarker','endMarker'])$(id).addEventListener('change',()=>{if(selectedEdge)applyEdgeStyle()})
action('Reset bends',()=>{let e=getEdge(selectedEdge);if(!e)return;commit();e.type='elbow';for(const k of ['points','bend','midX','controls','waypoints','lx','ly'])delete e[k];render()},document.querySelector('.connector-toolbar'))
edgesEl.addEventListener('pointerdown',ev=>{
 const id=ev.target.dataset.labelId;if(!id||ev.button!==0)return
 ev.stopPropagation();const e=getEdge(id);if(!e||locked41(e))return
 const q={origin:[ev.clientX,ev.clientY]},label=ev.target
 const move=event=>{if(q.before===undefined&&Math.hypot(event.clientX-q.origin[0],event.clientY-q.origin[1])<1)return;snapshotEdit43(q);[e.lx,e.ly]=canvasPoint(event.clientX,event.clientY);label.setAttribute('x',e.lx);label.setAttribute('y',e.ly);context.hidden=true}
 const cleanup=()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',end);document.removeEventListener('pointercancel',cancel);document.removeEventListener('keydown',escape,true)}
 const end=()=>{cleanup();selectedEdge=id;selected.clear();if(q.before!==undefined)render();else renderSelection45()}
 const cancel=()=>{cleanup();if(q.before!==undefined){model=JSON.parse(q.before);undoStack=q.undoBefore;redoStack=q.redoBefore}render()}
 const escape=event=>{if(event.key==='Escape'){event.preventDefault();event.stopImmediatePropagation();cancel()}}
 document.addEventListener('pointermove',move);document.addEventListener('pointerup',end);document.addEventListener('pointercancel',cancel);document.addEventListener('keydown',escape,true)
})

const toolsNote=side.querySelector('.sidebar-section:nth-of-type(2) .hint')
if(toolsNote)toolsNote.textContent='Click to add or drag to place. Drag a blue dot to another icon, or select Connect and click a target.'
$('imageInput').title='PNG, JPEG, GIF, BMP or WebP'
document.querySelector('[data-tool="connector"].dock-button').title='Connect • click two objects or drag between them (2)'
document.querySelector('[data-tool="image"].dock-button').title='Place image • preserves PNG transparency'
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||!e.target.matches('input,textarea,select')||e.target.id==='inline'||e.target.closest('dialog'))return
 e.target.blur();clearSelection();setTool('select');render()
})


// Editable architecture studies. Child membership uses frame geometry.
const studies=[
 ['Azure Arc · GitOps','Five sources, Flux and revision flow','#236bdb'],
 ['AKS · Hub and spoke','Network boundaries, ports and egress','#148d95'],
 ['AWS · Resilient VPC','Two zones, public and private tiers','#d98925'],
 ['GCP · Three-tier web app','Load balancing, Cloud Run and SQL','#398461'],
 ['C4 · System and containers','System boundary, people and external dependencies','#2258d5'],
 ['UML · Class relationships','Editable class names, members and associations','#7c58c2'],
 ['ERD · Orders and customers','Entities and labelled cardinalities','#00897b'],
 ['Motion · Service mesh walkthrough','Original dark system walkthrough with a staged flow sequence','#1ac8aa']
]
function example(index){
 const dark=index===0
 const p={name:studies[index][0],version:7,items:[],edges:[],clean:true,background:dark?'ink':'paper'}
 const blue='#2369d9',violet='#7651cd',orange='#db7412',teal='#00897c',azure='#0979be',red='#d54543',green='#47933b',sky='#56d2f5',lime='#bce55b',gray='#506889'
 function item(kind,x,y,width,height,label,data={}){
 const n={id:uid(),kind,x,y,width,height,label,layer:'Architecture',z:10,fill:'#ffffff',stroke:'#8ca6c7',...data}
 p.items.push(n);return n
 }
 function box(x,y,w,h,title,fill='#f1f6ff',stroke='#99b8e9'){return item('frame',x,y,w,h,title,{fill,stroke,z:1})}
 function title(label,w=1000){return item('text',0,0,w,44,label,{text:label})}
 function node(x,y,label,symbol,tint=blue,width=140,height=90){
 const type=CATALOG.find(c=>c[2].toLowerCase()===label.replaceAll('\n',' ').toLowerCase())?.[0]||'service'
 const named=[[/^EC2/,'AWS Arch_Amazon-EC2_64'],[/^RDS/,'AWS Arch_Amazon-RDS_64'],[/^Application\s+Load/,'AWS Arch_Elastic-Load-Balancing_64'],[/^Internet gateway/,'AWS Res_Amazon-VPC_Internet-Gateway_48'],[/^Cloud Run/,'Google CloudRun'],[/^Cloud Storage/,'Google Cloud_Storage'],[/^Google Kubernetes/,'Google GKE'],[/^Arc connected/,'Azure Arc-Kubernetes'],[/^Azure Kubernetes/,'Azure Kubernetes-Services'],[/^Application Gateway/,'Azure Application-Gateways'],[/^Git repo/,'devicon git'],[/^Flux/,'devicon helm'],[/^Key Vault/,'Azure Key-Vaults'],[/^Azure Firewall/,'Azure Firewalls']]
 const src=local4[named.find(([rx])=>rx.test(label))?.[1]]||''
 return item('node',x-width/2,y-height/2,width,height,label,{type,symbol,tint,iconOnly:true,src})
 }
 function link(a,b,label='',color=dark?sky:gray,ports='rl',style='solid',points=null,at=null){
 const dir={r:'right',l:'left',b:'bottom',t:'top'}
 let e={id:uid(),from:a.id,to:b.id,fromPort:dir[ports[0]],toPort:dir[ports[1]],style,type:'elbow',width:2.4,color,label,startMarker:'none',endMarker:'arrow'}
 if(points)e.points=points
 if(at)[e.lx,e.ly]=at
 p.edges.push(e);return e
 }
 function step(x,y,label,color=dark?'#66d6eb':'#147f44'){
 return item('shape',x-17,y-17,34,34,String(label),{shape:'ellipse',fill:dark?'#76d4eb':'#e6faeb',stroke:color,z:16})
 }
 if(index===0){
 title('Azure Arc  /  Kubernetes GitOps flow')
 const arc=node(445,160,'Arc connected\nKubernetes cluster','pods',violet,170,104)
 const config=node(731,160,'GitOps\nconfiguration','config',azure,152,104)
 const flux=node(1030,160,'Flux + Helm\noperators','flow',blue,150,104)
 const repo=node(1375,160,'Git repository','repo','#ea5b39',150,104)
 const v2=node(761,531,'Application v2\nNew desired state','code',teal,184,108)
 const v1=node(1030,531,'Application v1\nDesired state','code',azure,170,108)
 const change=node(1375,531,'Application\nchanges','config',azure,154,108)
 ;['Google Kubernetes\nEngine (GKE)','Azure Kubernetes\nService on HCI','Elastic Kubernetes\nService (EKS)','Rancher K3s','Kubernetes on\nany infrastructure'].forEach((name,i)=>{
 const y=160+i*142,n=node(85,y,name,i===1?'pods':'cluster',[blue,violet,orange,'#2589ad',blue][i],170,98)
 link(n,arc,i===0?'Connect':'',sky,'rl','solid',i?[[285,y],[285,160]]:null)
 })
 link(arc,config,'Assign',sky);link(config,flux,'Reconcile',sky)
 link(flux,repo,'Watch',sky,'rl','solid',null,[1200,144]);link(repo,flux,'Pull changes',lime,'lr','dashed',[[1260,160],[1260,233],[1146,233],[1146,160]],[1202,259])
 link(flux,v1,'Deploy',sky,'bt','solid',null,[1081,353])
 link(flux,v2,'Rolling update',lime,'bt','dashed',[[1030,309],[761,309]],[873,294])
 link(change,repo,'Git merge','#ef7953','tb','solid',null,[1431,338])
 ;[[195,102],[339,101],[619,102],[1199,94],[992,367],[1490,504],[1337,327],[808,348]].forEach(([x,y],i)=>step(x,y,i+1))
 }
 if(index===1){
 title('Azure Kubernetes Service  /  Hub and spoke')
 box(182,116,1070,841,'SPOKE  ·  Application network','#f7fbff')
 box(210,289,213,200,'Ingress subnet','#e1eeff')
 box(460,160,759,750,'AKS subnet','#dceafe')
 box(481,203,716,659,'Azure Kubernetes Service','#ffffff')
 box(502,246,672,347,'User node pool','#f2f5fa','#c2cfe2')
 box(502,613,672,216,'System node pool','#f2f5fa','#c2cfe2')
 box(1320,116,284,841,'HUB  ·  Network controls','#f5f9ff')
 box(1344,165,236,201,'Bastion subnet','#e2eeff')
 box(1344,389,236,520,'Firewall subnet','#e2eeff')
 const net=node(66,394,'Public internet','cloud',azure,124),gw=node(316,394,'Application Gateway\n+ WAF','shield',teal,172),api=node(597,394,'Gateway API\nproxy','gate',teal,130)
 const ingest=node(795,333,'Ingestion','pods',blue,124,80),flow=node(970,333,'Workflow','flow',blue,120,80),observe=node(1104,333,'Container\ninsights','monitor',azure,108,80)
 const tasks=['Scheduler','Package','Delivery'].map((v,i)=>node(787+i*151,509,v,'cluster',blue,112,78))
 const csi=node(596,736,'Secrets Store\nCSI driver','cluster',blue,144,94),cni=node(762,736,'Azure CNI\nCilium','network',teal,130,94),kubelet=node(920,736,'Kubelet','pods',blue,120,94),managed=node(1091,692,'Managed\nidentity','lock',violet,125,80),flux=node(1091,787,'Flux','flow',azure,115,73)
 const key=node(596,1043,'Key Vault','lock','#cc8600'),acr=node(920,1043,'Container Registry','volume',azure,166)
 const bastion=node(1460,273,'Azure Bastion','shield',azure),fw=node(1460,513,'Azure Firewall','firewall',red,150,95)
 link(net,gw,'',azure,'rl','dashed');link(gw,api,'',blue,'rl','dashed')
 link(api,ingest,'',blue,'rl','dashed',[[704,394],[704,333]])
 link(api,tasks[0],'',blue,'rl','dashed',[[704,394],[704,509]])
 link(ingest,flow,'',gray)
 tasks.forEach((n,i)=>link(flow,n,'',gray,'bt','dotted',[[970,425],[787+i*151,425]]))
 link(csi,key,'Private link',gray,'bt','dotted',null,[658,989])
 link(kubelet,acr,'Pull images',gray,'bt','dashed',null,[979,989])
 link(cni,kubelet,'',teal);link(csi,cni,'',teal)
 link(managed,fw,'',gray,'rb','dashed',[[1460,692]])
 link(flux,fw,'',gray,'rb','dashed',[[1460,787]])
 link(kubelet,fw,'',gray,'rb','dashed',[[1000,736],[1000,743],[1460,743]])
 link(observe,fw,'L4–L7',gray,'rl','dashed',[[1283,333],[1283,513]],[1285,407])
 link(tasks[2],fw,'',gray,'rl','dashed')
 link(p.items.find(n=>n.label.startsWith('SPOKE')),p.items.find(n=>n.label.startsWith('HUB')),'VNet peering',gray,'tt','solid',[[717,76],[1462,76]],[1090,65]).startMarker='arrow'
 ;[['Azure Cosmos DB','443','db'],['DocumentDB','10255','db'],['Azure Service Bus','5671','queue'],['Managed Redis','6380','db'],['Azure Monitor','443','monitor'],['AKS API server','443 · 22 · 9000','cloud'],['Registry FQDNs','443','network']].forEach(([l,port,s],i)=>{
 const y=149+i*131,n=node(1854,y,l,s,i===3?teal:azure,168,90)
 link(fw,n,port,green,'rl','dashed',[[1651,513],[1651,y]],[1710,y-13])
 })
 ;[[312,535],[1957,410],[749,406],[1181,553],[1957,542]].forEach(([x,y],i)=>step(x,y,i+1))
 }
 if(index===2){
 title('AWS  /  Highly available application VPC')
 box(218,90,1212,700,'AWS Region  ·  VPC 10.0.0.0/16','#f9f8fd','#a999d7')
 const web=node(76,428,'Internet','network',gray),igw=node(326,428,'Internet gateway','gate',violet),lb=node(525,428,'Application\nLoad Balancer','pods',violet,164)
 link(web,igw,'TLS',blue);link(igw,lb,'443',blue)
 const replicas=[]
 for(let i=0;i<2;i++){
 const top=147+i*314,y=top+150
 box(650,top,748,286,'Availability Zone '+(i?'B':'A'),'#ffffff','#c2b5e2')
 box(670,top+45,205,212,'Public subnet','#eef9f0','#92c1a4')
 box(899,top+45,477,212,'Private subnets','#edf5ff')
 const nat=node(772,y,'NAT gateway','gate',violet,128)
 const ec2=node(1000,y,'EC2  ·  '+(i?'B':'A'),'server',orange,130)
 const db=node(1260,y,i?'RDS standby':'RDS primary','db',blue,147)
 replicas.push(db)
 link(lb,ec2,'HTTPS',blue,'rl','solid',[[625,428],[625,y-67],[910,y-67],[910,y]],[583,y-82])
 link(ec2,nat,'Egress',green,'bl','dashed',[[1000,y+85],[686,y+85],[686,y]],[855,y+76])
 link(nat,igw,'',green,'lt'.replace('t',i?'b':'t'),'dashed',[[326,y]])
 if(i===0)link(ec2,db,'5432',blue,'rl','solid',null,[1158,y-12])
 else link(ec2,replicas[0],'5432',blue,'rt','solid',[[1110,y],[1110,241],[1260,241]],[1147,489])
 }
 link(replicas[0],replicas[1],'Multi-AZ sync',violet,'bt','dashed',[[1260,391],[1414,391],[1414,541],[1260,541]],[1331,443])
 }
 if(index===3){
 title('Google Cloud  /  Three-tier web application')
 box(232,94,1242,610,'Google Cloud project','#f7faff')
 box(260,147,277,516,'Edge services','#ffffff')
 box(572,147,870,516,'Application region','#edf4ff')
 box(596,204,506,417,'Serverless compute','#ffffff')
 box(1140,204,276,417,'Private data services','#ffffff')
 const client=node(80,392,'Customers','user',gray)
 const lb=node(394,392,'Cloud Load\nBalancing','pods',blue,174,105),armor=node(394,238,'Cloud Armor','shield',teal),cdn=node(394,568,'Cloud CDN','network',blue)
 const front=node(700,392,'Cloud Run\nStorefront','run',blue,145,107),api=node(992,392,'Cloud Run\nOrders API','run',blue,142,107)
 const sql=node(1277,392,'Cloud SQL\nPostgreSQL','db',blue,156,107),pub=node(992,549,'Pub/Sub','queue',teal),bucket=node(1277,549,'Cloud Storage','volume',green)
 link(client,lb,'HTTPS',blue);link(armor,lb,'Policy',teal,'bt','dashed',null,[439,318]);link(lb,cdn,'Cache',gray,'bt','dashed',null,[441,491])
 link(lb,front,'443',blue);link(front,api,'IAM + HTTPS',blue);link(api,sql,'Private IP',blue)
 link(api,pub,'Events',teal,'bt','solid',null,[1040,480]);link(pub,bucket,'Export',teal)
 }
 if(index===4){
 title('C4 / Online ordering system')
 const customer=node(125,330,'Customer','user',gray,145,110)
 box(310,105,1050,520,'Ordering system · container boundary','#f5f8ff','#93aadb')
 const web=node(475,330,'Web application','run',blue,180,115),api=node(815,330,'Orders API','run',violet,180,115),db=node(1190,330,'Orders database','db',teal,175,115)
 const ext=node(1610,330,'Payment provider','cloud',orange,175,115)
 link(customer,web,'Uses HTTPS',blue);link(web,api,'REST / HTTPS',blue);link(api,db,'Reads / writes',blue);link(api,ext,'Payment request',violet,'bl','dashed',[[815,460],[1450,460],[1450,330]])
 }
 if(index===5){
 title('UML / Order domain classes')
 const klass=(x,y,label)=>item('shape',x,y,250,160,label,{shape:'rectangle',fill:'#f3f4fa',stroke:'#707ba1',font:16})
 const customer=klass(100,160,'Customer\n—\nid: UUID\nname: String'),order=klass(500,160,'Order\n—\nid: UUID\nstatus: OrderStatus\n+ total(): Money'),line=klass(900,160,'OrderLine\n—\nquantity: Integer\nunitPrice: Money'),product=klass(500,490,'Product\n—\nid: UUID\nprice: Money')
 link(customer,order,'1 — 0..*',violet).endMarker='none';link(order,line,'1 — 1..*',violet).startMarker='diamond';link(line,product,'* — 1',gray,'bl').endMarker='none'
 }
 if(index===6){
 title('ERD / Customers and orders')
 const table=(x,y,label)=>item('shape',x,y,270,165,label,{shape:'rectangle',fill:'#eef9f5',stroke:'#419384',font:16})
 const customers=table(90,180,'CUSTOMERS\nPK customer_id\nemail\nname'),orders=table(515,180,'ORDERS\nPK order_id\nFK customer_id\ncreated_at\nstatus'),lines=table(960,180,'ORDER_ITEMS\nPK item_id\nFK order_id\nFK product_id\nquantity'),products=table(515,510,'PRODUCTS\nPK product_id\nname\nunit_price')
 link(customers,orders,'1 : many',teal).endMarker='none';link(orders,lines,'1 : many',teal).endMarker='none';link(products,lines,'1 : many',teal,'rb','solid',[[850,592],[1095,592],[1095,370]]).endMarker='none'
 }
 if(index===7){
 p.background='ink';title('Service mesh / request and event flow')
 const client=node(110,380,'Client','user','#c9e4ee',145,95)
 const gate=node(390,380,'Gateway','gate','#a4ccdc',145,95)
 const api=node(700,380,'Orders API','code','#8de3df',145,95)
 const db=node(1030,220,'Database','db','#c4e4e6',145,95)
 const q=node(1030,540,'Event queue','queue','#ade4d6',145,95)
 const worker=node(1350,540,'Worker','server','#a4d5ee',145,95)
 const monitor=node(700,680,'Monitoring','monitor','#b7d7eb',145,95)
 const e1=link(client,gate,'HTTPS','#62808d'),e2=link(gate,api,'Request','#62808d'),e3=link(api,db,'Query','#62808d','rl'),e4=link(api,q,'Publish','#62808d','rl'),e5=link(q,worker,'Consume','#62808d'),e6=link(api,monitor,'Metrics','#62808d','bt','dashed')
 const step=(label,kind,list,effect,color,duration,gap=0)=>({id:uid(),label,kind,ids:list.map(x=>x.id),effect,color,duration,gap,reverse:false})
 p.timeline45=[step('Incoming request','edge',[e1,e2],'Comet','#65f0cd',2),step('API processing','node',[api],'Glow','#8efde1',1),step('Read and publish','edge',[e3,e4],'Reveal','#70e2f6',2),step('Queue processing','edge',[e5],'Pulse','#b2f6ce',1.5),step('Observe service','edge',[e6],'Dashes','#c5e5fb',1.5)]
 p.timelineLoop45=true;p.timelineRate45=1
 }
 return p
}
const cards=document.createElement('div');cards.id='cloudCards';sections[2].prepend(cards)
studies.forEach(([label,caption,tint],i)=>{
 const b=action(label,()=>{
 if(pages().length>=32)return alert('Save a copy and start a new document to add more pages.')
 side.classList.add('is-collapsed');ins.classList.add('is-collapsed');setTool('select')
 const p=example(i)
 newPage(false,p);$('fitView').click();status('Editable example • select a symbol, drag a side dot or use Connect.')
 },cards)
 b.style.setProperty('--accent',tint);inject(b,'<small>'+caption+'</small>')
})
$('canvasEmpty').textContent='Click Icons, drag a symbol here, then drag its blue dot to another symbol.'


inject(document.body,'<div class="pop4" id="penBox" hidden><select id="brush4" aria-label="Drawing tool"><option>Pen</option><option>Highlighter</option><option>Eraser</option></select><select id="inkPattern41" aria-label="Ink pattern"><option>solid</option><option>dashed</option><option>dotted</option></select><input type=color id="pen4" value="#7443cc" aria-label="Ink color"><input id="weight4" type=number min=1 max=48 value=3 aria-label="Ink width"></div><div id="menu4" class="pop4" hidden></div><section id="pack4" class="pop4" hidden></section>')
inject(actions,'<label>PNG scale <select id="resolution"><option value="1">1×</option><option value="2" selected>2×</option><option value="3">3×</option><option value="4">4×</option></select></label>')
const penAlpha=()=>$('brush4').value==='Highlighter'?.38:1,penWidth=()=>clamp(+$('weight4').value,1,48),penColor=()=>$('pen4').value
$('brush4').onchange=()=>{$('weight4').value=penAlpha()<1?24:3;$('pen4').value=penAlpha()<1?'#ffba08':'#7443cc'}
let rubbing=null
function erase4(ev){
 const pt=canvasPoint(ev.clientX,ev.clientY)
 for(const path of edgesEl.querySelectorAll('.edge-hit')){
 const e=getEdge(path.dataset.edgeId)
 if(!e||e.from||locked41(e))continue
 path.setAttribute('stroke-width',Math.max(16/zoom,e.width+8))
 if(e.points.some(([x,y],i)=>{const [a,b]=e.points[i+1]||[x,y],dx=a-x,dy=b-y,t=clamp(((pt[0]-x)*dx+(pt[1]-y)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(pt[0]-x-dx*t,pt[1]-y-dy*t)<e.width/2+10/zoom}))rubbing.add(e.id)
 }
 for(const el of edgesEl.querySelectorAll('[data-edge-id]'))if(rubbing.has(el.dataset.edgeId))el.style.visibility='hidden'
}
canvas.addEventListener('pointerdown',ev=>{
 if(space||tool!=='draw'||ev.button||pinch)return
 ev.stopImmediatePropagation();ev.preventDefault();clearSelection();canvas.setPointerCapture(ev.pointerId)
 if($('brush4').value==='Eraser'){rubbing=new Set();erase4(ev)}
 else beginFreeDraw(ev)
},true)
document.addEventListener('pointermove',e=>{if(rubbing)erase4(e)},true)
document.addEventListener('pointerup',()=>{if(rubbing){if(rubbing.size){commit();model.edges=model.edges.filter(e=>!rubbing.has(e.id))}rubbing=null;render()}},true)
function cancel4(){if(rubbing||drawing){rubbing=drawing=null;render()}}
window.addEventListener('blur',cancel4)
document.addEventListener('pointercancel',cancel4,true)
const menu4=$('menu4'),pack4=$('pack4'),format4=document.createElement('section')
ins.querySelector('.drawer-heading').after(format4)
format4.id='format4'
inject(ins,'<div id="grip4" role="separator" tabindex="0" aria-label="Resize inspector"></div>')
function adjust4(w){ins.style.setProperty('--wide',clamp(w,276,Math.min(580,innerWidth-10))+'px')}
$('grip4').onpointerdown=e=>{
 const g=e.currentTarget,x=e.clientX,w=ins.offsetWidth;g.setPointerCapture(e.pointerId)
 g.onpointermove=a=>adjust4(w+x-a.clientX)
 g.onlostpointercapture=()=>{g.onpointermove=null}
}
$('grip4').onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();adjust4(ins.offsetWidth+(e.key==='ArrowLeft'?24:-24))}}
const targets4=()=>model.items.filter(n=>selected.has(n.id))
let pause4=false
function animateRoute(e,d,edgesEl){
 if(!e.from||!['Pulse','Dashes','Trace','Reveal','Comet'].includes(e.motion))return
 let path=document.createElementNS('http://www.w3.org/2000/svg','path')
 edgesEl.append(path)
 path.dataset.edgeId=e.id
 path.setAttribute('d',d);path.setAttribute('pathLength','100')
 path.setAttribute('fill','none');path.setAttribute('stroke',e.light||'#26cdaa')
 path.setAttribute('stroke-width',+e.width+2);path.setAttribute('stroke-linecap','round')
 path.setAttribute('stroke-dasharray',e.motion==='Dashes'?'5 5':['Trace','Reveal'].includes(e.motion)?'100 100':e.motion==='Comet'?'7 93':'2 98')
 path.classList.add('flow4');if(e.motion==='Reveal')path.classList.add('reveal45');if(e.motion==='Comet')path.classList.add('comet45')
 path.style.animationDuration=(e.seconds||3)+'s'
 path.style.animationDelay=-(model.edges.indexOf(e)%7)*.29+'s'
 path.style.animationDirection=e.reverse?'reverse':'normal'
 path.style.animationPlayState=e.hold?'paused':'running'
 if(e.once) {path.style.animationIterationCount='1';path.style.animationDelay='0s';path.onanimationend=()=>path.style.visibility='hidden'}
 if(e.span>1){
 path.style.animation='none'
 const tail=1/e.span,rev=e.reverse?'-':''
 const player=path.animate([{opacity:0,strokeDashoffset:rev+'100',offset:0},{opacity:1,offset:.04*tail},{opacity:1,offset:.96*tail},{opacity:0,strokeDashoffset:'0',offset:tail},{opacity:0,offset:1}],{duration:e.seconds*1000*e.span,delay:e.seconds*1000*e.step,iterations:e.once?1:Infinity,fill:'both'})
 path._animation41=player;if(e.hold||prefs.pause||motion.matches)player.pause()
 }
}
function decorate(el,n){
 const st=el.style
 if(n.gradient&&n.kind==='shape')st.background='linear-gradient(135deg,'+n.fill+','+(n.endColor||'#92c6ff')+')'
 if(['Pulse','Float'].includes(n.motion))st.animation=n.motion+'41 '+(n.seconds||3)+'s ease-in-out infinite'
 if(n.border){st.setProperty('border',n.border==='none'?'none':(n.thickness||2)+'px '+n.border+' '+n.stroke,'important');st.setProperty('border-radius',(+n.radius||0)+'px','important')}
 if(n.alpha!=null)st.opacity=n.alpha
 if(n.motion==='Glow'){el.style.setProperty('--motion-light',n.light||'#319eef');el.style.animation='glow4 '+(n.seconds||3)+'s ease-in-out infinite'}
 for(const q of [el,...el.querySelectorAll('text,.node-title,.shape-label,textarea,div:first-child')]){
 for(const [k,v] of Object.entries({fontFamily:n.family,fontSize:n.font?n.font+'px':'',fontWeight:n.bold?'bold':'',fontStyle:n.italic?'italic':'',textDecoration:n.underline?'underline':'',color:n.letter,fill:n.letter,textAlign:n.align}))if(v)q.style.setProperty(k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()),v,'important')
 }
}
function syncFormat(){
 const edge=getEdge(selectedEdge),a=edge?[edge]:targets4(),obj=a[0],kind=edge?edge.from?'Connector':'Ink':a.length>1?'Selection':obj?.pool?'Lane':obj?.kind||'Diagram'
 format4.replaceChildren()
 const h=document.createElement('h3');h.textContent=kind;format4.append(h)
 const act=(label,fn)=>action(label,fn,format4)
 function field(name,k,options,def,min=0,max=9999){
 const row=document.createElement('label'),ctl=document.createElement(Array.isArray(options)?'select':'input')
 ctl.setAttribute("aria-label",name);row.textContent=name;row.append(ctl);format4.append(row)
 if(Array.isArray(options))for(const x of options)ctl.add(new Option(x,x))
 else ctl.type=options
 ctl.min=min;ctl.max=max;ctl.value=k==="opacity4"?Math.round((obj.alpha??1)*100):obj[k]??def;ctl.checked=!!obj[k]
 ctl.onchange=()=>{if(['x','y'].includes(k)&&a.some(n=>n.kind==='frame'&&!canTranslate43(n))){status('Unlock nested content before moving the frame.');render();return}commit();for(const n of a){
 const val=ctl.type==='checkbox'?ctl.checked:ctl.type==='number'?clamp(+ctl.value,min,max):ctl.value
 if(n.kind==='frame'&&['x','y'].includes(k)){translate41([n,...children41(n.id)],k==='x'?val-n.x:0,k==='y'?val-n.y:0);attach41(n);continue}
 if(n.aspect&&k==='width')n.height*=val/n.width
 if(n.aspect&&k==='height')n.width*=val/n.height
 if(k==='opacity4')n.alpha=val/100;else n[k]=val
 if(n.kind&&['width','height','x','y'].includes(k)){if(n.kind==='frame')contain41(n);attach41(n)}
 }render()}
 }
 act('Manage layers',manager41);if(!obj){act('Diagram colors',theme41);act('Grid',()=>{commit();model.clean=!model.clean;render()});act('Night canvas',()=>{commit();model.background=model.background==='ink'?'paper':'ink';render()});act('User Guide',guide);organizeInspector42(kind);return}
 if(edge){
 for(const k of ['Front','Forward','Backward','Back'])act(k,()=>order4(k))
 field('Stroke','color','color','#52627a');field('Thickness','width','number',2,1,48);field('Pattern','style',['solid','dotted','dashed'],'solid')
 if(edge.from){
 ports43(edge);if(edge.type==='elbow'){act('Add waypoint',()=>{const el=edgesEl.querySelector('.edge[data-edge-id="'+edge.id+'"]');if(el){const p=el.getPointAtLength(el.getTotalLength()/2);addWaypoint43(edge,p.x,p.y)}});if(edge.waypoints?.length)act('Clear waypoints',()=>{commit();delete edge.waypoints;render()})}
 const routeRow=document.createElement('label'),routeSelect=document.createElement('select');routeRow.textContent='Route';routeSelect.setAttribute('aria-label','Route');for(const [v,label] of Object.entries({straight:'Straight',elbow:'Elbow',curved:'Curved',wavy:'Wavy',freeform:'Free-form'}))routeSelect.add(new Option(label,v));routeSelect.value=edge.type;routeSelect.onchange=()=>document.querySelector('[data-connector="'+routeSelect.value+'"]').click();routeRow.append(routeSelect);format4.append(routeRow);act('Reset bends',()=>document.querySelector('.connector-toolbar button:last-child').click())
 field('Label','label','text','')
 for(const k of ['start','end'])field(k+' arrow',''+k+'Marker',['none','arrow','circle','diamond'],'none')
 field('Animation','motion',['Off','Pulse','Dashes','Trace','Reveal','Comet'],'Off')
 field('Play once','once','checkbox',false);field('Light','light','color','#26cdaa');field('Reverse','reverse','checkbox',false);field('Pause','hold','checkbox',false)
 }
 }else{
 extras41(a,act,field);field('Border','border',['none','solid','dotted','dashed'],obj.iconOnly||['image','text'].includes(kind)?'none':kind==='frame'?'dashed':'solid')
 field('Color','stroke','color','#516883');field('Weight','thickness','number',2,1,18);field('Radius','radius','number',0,0,150)
 if(!['image','pin'].includes(kind)){
 field('Typeface','family',['Arial','Georgia','Verdana','monospace'],'Arial');field('Size','font','number',15,6,120);field('Text color','letter','color','#16233e')
 for(const k of ['bold','italic','underline'])field(k,k,'checkbox',false)
 if(['text','sticky'].includes(kind))field('Align','align',['left','center','right'],'center')
 }
 field('Animation','motion',['Off','Glow','Pulse','Float'],'Off');field('Motion color','light','color','#26cdaa')
 if(a.length===1)for(const k of ['x','y','width','height'])field(k,k,'number',0,k.length===1?-100000:8,100000)
 for(const k of ['Front','Forward','Backward','Back'])act(k,()=>order4(k))
 }
 if(kind!=='Ink')field('Seconds','seconds','number',3,1,60)
 field('Opacity %','opacity4','number',100,0,100)
 if(edge?.from||a.length){act('Motion timeline',()=>timelineEditor45());if(selectedMotionIds45(edge?.from?'edge':'node').length||selectedMotionIds45('edge').length)act('Add to timeline',applyStepFromSelection45)}
 organizeInspector42(kind)
}
function showMenu4(x,y,entries,caption='',anchor=null){
 close41();menu4.replaceChildren();menu4.hidden=false;menu4.dataset.caption=caption
 menu4.setAttribute('role','menu');menu4.setAttribute('aria-label',caption||'Options')
 for(const [name,fn] of Object.entries(entries)){
 const b=action(name,()=>{menu4.hidden=true;fn()},menu4);b.disabled=!fn
 decorateMenu42(b,name)
 }
 placeMenu42(menu4,x,y,anchor);menu4.querySelector('button:enabled')?.focus({preventScroll:true})
}
function contextual4(x,y,waypointIndex=null){
 if(document.querySelector('dialog[open]')||document.activeElement?.matches('#inline'))return
 const a=targets4(),n=a[0],edge=getEdge(selectedEdge),single=a.length===1
 const groups={};const caption=edge?(edge.from?'Connector':'Freehand stroke'):a.length>1?a.length+' elements':n?.pool?'Swimlane':n?.kind?n.kind[0].toUpperCase()+n.kind.slice(1):'Canvas'
 let ops={'Properties':()=>{ins.classList.remove('is-collapsed');positionContext()}}
 if(single){
 ops['Edit label']=()=>inlineLabel(n)
 if(['node','shape','image','text'].includes(n.kind))ops.Connect=startLink
 }
 if(a.length){
 ops.Duplicate=duplicateSelected
 ops.Group=a.length>1&&!a.every(q=>q.group&&q.group===n.group)?()=>{commit();let g=uid();a.forEach(q=>q.group=g);render()}:null
 ops.Ungroup=a.some(q=>q.group)?()=>{commit();a.forEach(q=>delete q.group);render()}:null
 }
 if(edge?.from){ops['Flow animation']=()=>motion41([edge]);ops['Add to timeline']=applyStepFromSelection45;if(edge.type==='elbow'){ops['Add waypoint here']=()=>addWaypoint43(edge,...canvasPoint(x,y));if(Number.isInteger(waypointIndex))ops['Remove waypoint']=()=>removeWaypoint43(edge,waypointIndex);if(edge.waypoints?.length)ops['Clear waypoints']=()=>{commit();delete edge.waypoints;render()}}}
 if(a.length)ops['Add to timeline']=applyStepFromSelection45
 if(a.length>1){const links=model.edges.filter(e=>selected.has(e.from)&&selected.has(e.to));if(links.length)ops['Flow animation']=()=>motion41(links)}
 if(a.length||edge){
 groups.Arrange=Object.fromEntries(['Front','Forward','Backward','Back'].map(k=>[k,()=>order4(k)]))
 ops['Arrange ›']=()=>showMenu4(x,y,{'‹ Main menu':()=>contextual4(x,y),...groups.Arrange},'Arrange')
 if(single&&n.kind==='frame')ops['Select contents']=()=>contents43(n)
 if(single)ops['More actions']=selectionMenu
 ops.Delete=deleteSelected
 }else Object.assign(ops,{'Undo':undoStack.length?undo:null,'Redo':redoStack.length?redo:null,'Fit board':()=>$('fitView').click(),'User Guide':guide})
 showMenu4(x,y,ops,caption);hoverMenus41(groups)
}
canvas.oncontextmenu=e=>{
 if(e.target.closest('input,textarea,[contenteditable]'))return
 e.preventDefault();const id=e.target.closest('[data-id]')?.dataset.id,edge=e.target.closest('[data-edge-id]')?.dataset.edgeId||e.target.dataset.labelId||e.target.dataset.edgeControl||e.target.dataset.edgeMid||e.target.dataset.edgeWaypoint
 if(id){if(!selected.has(id))selectItem(id,false,true)}else{clearSelection();selectedEdge=edge||null;renderSelection45()}
 contextual4(e.clientX,e.clientY,e.target.dataset.edgeWaypoint?+e.target.dataset.index:null)
}
document.addEventListener('pointerdown',e=>{if(!menu4.contains(e.target)&&!child41.contains(e.target))menu4.hidden=true},true)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(!menu4.hidden||!pack4.hidden){menu4.hidden=pack4.hidden=true;close41();e.stopImmediatePropagation();return}cancel4()}
 if((e.key==='ContextMenu'||e.shiftKey&&e.key==='F10')&&!e.target.matches('input,textarea,select,[contenteditable]')&&!document.querySelector('dialog[open]')){e.preventDefault();e.stopImmediatePropagation();const r=selectionRect42();contextual4(r?clamp(r.left+r.width/2,8,innerWidth-8):innerWidth/2,r?clamp(r.bottom+8,8,innerHeight-8):innerHeight/2)}
 if(!menu4.hidden&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();const a=[...menu4.querySelectorAll("button:enabled")];if(a.length)(e.key==='Home'?a[0]:e.key==='End'?a.at(-1):a[(a.indexOf(document.activeElement)+(e.key==='ArrowUp'?-1:1)+a.length)%a.length]).focus()}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!e.target.closest('input,textarea,select,[contenteditable]')){e.preventDefault();guide()}
},true)


function guide(){
 sheet('User Guide · search tools','<input aria-label="Search tools and instructions" id="find4" placeholder="Search controls or topics">');content.classList.add('guide45')
 const sections=[
 ['Draw','Choose Draw, then Pen or Highlighter. Adjust weight and color, drag over the board and release. Tap for a dot. Eraser removes whole strokes. Escape cancels. Ctrl+Z undoes.'],
 ['Connect','Drag a side port to a target or choose Connect and click two objects. Drag the middle handle for a quick bend. Right-click an elbow connector to add a waypoint; drag or right-click its handle to remove it. Use Properties → Arrange to choose endpoints and ports; Style and Motion control its appearance. Animation is illustrative.'],
 ['Icons','Open Icons, search a local name and drag or click. Local PNG preserves transparency. SVG supports simple vector geometry. Web search sends only your query to Iconify for Lucide results.'],
 ['Templates','Open Templates to load an editable study. Use Undo to restore the previous diagram.'],
 ['Frame and lanes','Select content then Frame. Fully enclosed objects follow a moving frame, including nested frames and internal waypoints. Select contents from the context menu. Properties → Organization lets you choose an enclosing container or detach an object. Duplicate copies editable nested content and internal links.'],
 ['Format and order','Open Properties to see grouped Style, Text & label, Arrange, Motion and Organization controls. Click a section heading to collapse it. Drag the left edge to resize the inspector. Right-click or Shift+F10 to open the selection menu; hover Arrange to order elements. The vertical toolbar is positioned in available clear canvas space.'],
 ['Layers','Choose Settings → View → Layers. Type a name and create the layer. Select objects and move them to it. Hide a layer to remove its incident links from view. Lock protects objects against direct edits. Raise or lower a layer to move it as a block. Built-in layers are reserved.'],
 ['Order','Right-click an object, line or drawing. Back puts the selection beneath other elements including connectors. Forward and Backward step one position. Front brings the selection above everything.'],
 ['Libraries','Use the rail Icons tool to filter by library. Load more extends results. Custom lets you remove uploaded icons without deleting placed objects.'],
 ['Lane divider','Select one lane by its heading. In Properties, move it earlier or later or drag the divider before the next lane. Objects must fit entirely inside to join.'],
 ['Selection','Use Shift-click for multiple objects; arrow keys nudge by one unit, Shift+arrow by ten. Hold Alt while dragging to bypass snapping. Use Arrange for alignment and equal distribution. Escape cancels an in-progress drag. Copy style in Properties, then select a destination and Paste style. Ctrl+K also finds labels, tags and layers.'],
 ['Request walkthrough','Select connected objects or a connector, choose Flow animation to apply a quick effect, or Add to timeline to build an editable sequence. Settings → Motion opens the timeline. Set color, duration and gap, reorder stages, preview, pause, scrub, restart or stop. Motion is illustrative only.'],
 ['Present','Frame your views. Present and use arrow keys. Choose Pause / resume motion in Settings to freeze effects. Reduced motion disables playback.'],
 ['Save and export','File → Open linked .arch or Save As chooses a file with permission in supported browsers. File autosave updates that file during this session; toggle off or unlink to stop. Browser recovery stays local to this origin. File → Export has PNG, SVG, JSON and animated SVG/HTML. PNG is static. Use Workbench for partial format conversion.'], ['Architecture workflows','Workbench provides inventory, metadata, local review and dependencies. Templates include cloud, C4, UML, ERD and animated service examples. Assistant creates reviewed editable pages from a prompt; optional Gemini requires consent and verification.'],
 ['Workbench','Review risks and costs locally. Assistant is local by default. Optional external review needs a configured proxy and consent. Live topology needs an explicitly enabled local bridge. Never paste secrets.']]
 const area=document.createElement('div');content.append(area)
 $('find4').oninput=()=>{
 const q=$('find4').value.toLowerCase();area.replaceChildren()
 for(const [name,b] of Object.entries({'Icons':$('icons4'),'Templates':$('examples'),'Properties':$('properties'),'Draw':dock.querySelector('[data-tool=draw]'),'Settings':$('prefs4'),'Fit board':$('fitView'),'Zoom in':$('zoomIn'),'Zoom out':$('zoomOut'),'Frame and lanes':$('frameTool'),'Presentation':$('present'),'Toggle dark theme':$('theme'),'Diagram assistant':$('assist'),'New page':$('newPage'),'Workbench':$('studio'),'Keyboard shortcuts':$('help')}))if(name.toLowerCase().includes(q))action(name,()=>{desk.close();b.click()},area)
 if(q)for(const n of model.items.filter(visible))if([n.label,n.text,n.tag,n.layer].some(x=>x?.toLowerCase().includes(q)))action('Find · '+(n.text||n.label),()=>{desk.close();setTool('select');selectItem(n.id);focusItems([n])},area)
 for(const [name,t] of sections)if((name+t).toLowerCase().includes(q))inject(area,'<h3>'+name+'</h3><p>'+t+'</p>')
 }
 $('find4').oninput();$('find4').focus()
}
inject(right,'<button id="findBtn4" aria-label="Search tools" title="Search tools · Ctrl K">⌕</button><button id="prefs4" aria-label="Settings" title="Settings">•••</button>')
$('findBtn4').onclick=guide
$('prefs4').onclick=()=>showMenu4(innerWidth-220,70,{
 'Properties':()=>$('properties').click(),'Library':()=>$('libraryToggle').click(),'Tool rail':()=>$('railCollapse').click(),'Theme':()=>$('theme').click(),'Grid':()=>{commit();model.clean=!model.clean;render()},'Snap and guides':()=>$('snapGrid').click(),'Pause / resume motion':()=>document.body.classList.toggle('paused4'),'Fullscreen':()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),'Keyboard shortcuts':()=>$('help').click(),'User Guide':guide})
inject(dock,'<button class="dock-button" id="icons4"></button><button class="dock-button" id="temps4"></button>')
icon($('icons4'),'image','Icons');icon($('temps4'),'frame','Browse templates')
$('temps4').onclick=()=>{pack4.hidden=true;$('examples').click()}
$('libraryToggle').addEventListener('click',()=>pack4.hidden=true)
const local4=window.catalog4||{}
try{Object.assign(local4,JSON.parse(localStorage.getItem('portfolio.archforge.custom4')||'{}'))}catch{}
function image4(name,p=canvasPoint(innerWidth/2,innerHeight/2)){
 commit();setTool('select');addItem('node',p[0]-73,p[1]-55,{label:name.replace(/^\S+ /,''),type:'service',width:146,height:110,iconOnly:true,src:local4[name]})
}
canvas.addEventListener('drop',e=>{let id=e.dataTransfer.getData('application/x-svg4');if(Object.hasOwn(local4,id)){e.preventDefault();e.stopImmediatePropagation();image4(id,canvasPoint(e.clientX,e.clientY))}},true)
function safe4(str){
 if(str.length>500000||/<!|<\?|url\s*\(|\\/i.test(str))throw Error('Simple SVG geometry only')
 const xml=new DOMParser().parseFromString(str,'image/svg+xml')
 if(xml.documentElement.localName!=='svg')throw Error('Invalid SVG')
 for(const e of xml.querySelectorAll('*')){
 if(!/^(svg|g|path|title|desc|rect|circle|ellipse|polygon|polyline|line)$/.test(e.localName)||e.namespaceURI!=='http://www.w3.org/2000/svg')throw Error('Unsupported SVG element')
 for(const a of e.attributes)if(!/^(xmlns|width|height|viewBox|d|x|y|x1|x2|y1|y2|cx|cy|rx|ry|r|points|transform|opacity|fill|fill-rule|stroke|stroke-width|stroke-linejoin|stroke-linecap|stroke-opacity|fill-opacity)$/.test(a.name)||/url\s*\(|\\/i.test(a.value))throw Error('Unsupported SVG attribute')
 }
 return 'data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent(str.replaceAll('currentColor','#2877cd'))))
}
$('icons4').onclick=()=>{
 pack4.hidden=$('filter41')?false:!pack4.hidden;if(pack4.hidden)return
 side.classList.add('is-collapsed')
 pack4.innerHTML='<button id="packClose4">Close</button> <b>Icons</b><p><select aria-label="Icon library" id="lib41"><option value="">All libraries</option></select><input id="query4" aria-label="Search icons" placeholder="Azure, GCP, git, router…"></p><input type=file accept=".svg,.png" aria-label="Custom icon" id="asset4"><p><button id="web4">Search Lucide online</button></p><small id="note4">Only the query goes to Iconify · ISC/MIT</small><div id="results4"></div>'
 $('packClose4').onclick=()=>pack4.hidden=true
 const input=$('query4'),grid=$('results4')
 const filter=$('lib41')
 for(const pack of [...new Set(Object.keys(local4).map(k=>k.split(' ')[0])),'Custom'].filter((v,i,a)=>a.indexOf(v)===i))filter.add(new Option(pack,pack))
 filter.onchange=()=>input.oninput()
 function show(names,offset=0){
 if(!offset)grid.replaceChildren()
 for(const name of names.slice(offset,offset+60)){
 const btn=action('',()=>image4(name),grid);btn.draggable=true;btn.title=name;btn.ariaLabel=name
 const img=new Image();img.src=local4[name];img.width=38;img.height=38;img.draggable=false;btn.append(img,document.createTextNode(name))
 btn.ondragstart=e=>e.dataTransfer.setData('application/x-svg4',name)
 }
 if(!names.length)grid.textContent='No matches'
 if(names.length>offset+60){const more=action('Load more',()=>{more.remove();show(names,offset+60)},grid);more.style.gridColumn='1 / -1'}
 if(filter.value==='Custom'&&names.length)action('Remove custom icons',()=>{if(!confirm('Remove all uploaded icons from this library? Placed objects remain on the board.'))return;localStorage.removeItem('portfolio.archforge.custom4');for(const name of Object.keys(local4))if(name.startsWith('Custom '))delete local4[name];input.oninput()},grid)
 
 }
 input.oninput=()=>show(Object.keys(local4).filter(k=>(!filter.value||k.startsWith(filter.value+' '))&&input.value.toLowerCase().split(/\s+/).every(q=>k.toLowerCase().includes(q))))
 input.oninput();input.focus()
 $('asset4').onchange=async e=>{
 try{
 const f=e.target.files[0];if(!f||f.size>500000)throw Error('Choose an icon under 500 KB')
 const name='Custom '+f.name
 if(f.type==='image/png'){const img=await createImageBitmap(f);img.close();local4[name]='data:image/png;base64,'+btoa(Array.from(new Uint8Array(await f.arrayBuffer()),x=>String.fromCharCode(x)).join(''))}
 else local4[name]=safe4(await f.text())
 localStorage.setItem('portfolio.archforge.custom4',JSON.stringify(Object.fromEntries(Object.entries(local4).filter(([k])=>k.startsWith('Custom ')))))
 filter.value='Custom';input.value='';show([name])
 }catch(err){$('note4').textContent=err.message}
 }
 $('web4').onclick=async()=>{
 if(!input.value.trim())return
 try{
 const r=await fetch('https://api.iconify.design/search?prefix=lucide&limit=32&query='+encodeURIComponent(input.value.trim()),{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(7000)})
 show((await r.json()).icons.map(x=>x.replace(':',' ')).filter(x=>x.startsWith('lucide ')&&Object.hasOwn(local4,x)))
 }catch{$('note4').textContent='Search unavailable. Local icons remain available.'}
 }
}
function artwork4(n,d){
 if(n.src)return '<image width="'+d+'" height="'+d+'" preserveAspectRatio="xMidYMid meet" href="'+esc(n.src)+'"/>'
 return art(n.label,n.type,d,n.tint,n.symbol)
}


const prefKey='portfolio.archforge.interface4'
let prefs={}
try{prefs=JSON.parse(localStorage.getItem(prefKey))||{}}catch{}
function apply4(){
 for(const [k,cls] of Object.entries({dark:'night',pause:'paused4',toolbar:'noContext4',contrast:'contrast4'}))document.body.classList.toggle(cls,!!prefs[k])
 if('snap' in prefs)$('snapGrid').checked=prefs.snap
 try{localStorage.setItem(prefKey,JSON.stringify(prefs))}catch{}
}
apply4()
function toggle4(k){prefs[k]=!prefs[k];apply4();if(k==='pause')syncMotionPause45()}
$('theme').onclick=()=>toggle4('dark')
$('snapGrid').addEventListener('change',()=>{prefs.snap=$('snapGrid').checked;apply4()})
function options4(){
 sheet('Settings')
 for(const [k,name] of Object.entries({dark:'Dark theme',contrast:'High contrast',pause:'Pause motion',toolbar:'Hide contextual toolbar',intersect:'Select intersecting objects',manual:'Disable local autosave'})){
 const lab=document.createElement('label'),input=document.createElement('input')
 input.type='checkbox';input.style.width='auto';input.checked=!!prefs[k];input.onchange=()=>{toggle4(k);save()}
 lab.append(input,' '+name);lab.style.display='block';lab.style.padding='9px';content.append(lab)
 }
 action('Reset preferences',()=>{prefs={snap:true};apply4();save();options4()})
}
const do4=id=>()=>$(id).click()
function top4(which=''){
 const available=selected.size||selectedEdge
 const groups={
 Edit:{Undo:undoStack.length?undo:null,Redo:redoStack.length?redo:null,Duplicate:selected.size?duplicateSelected:null,Delete:available?deleteSelected:null},
 View:{Layers:manager41,Properties:do4('properties'),Library:do4('libraryToggle'),'Tool rail':do4('railCollapse'),Theme:do4('theme'),Grid:()=>{commit();model.clean=!model.clean;render()},'Snap and guides':do4('snapGrid'),Fullscreen:()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},
 Arrange:Object.fromEntries(['Front','Forward','Backward','Back'].map(k=>[k,available?()=>order4(k):null])),
 Motion:{'Motion timeline':()=>timelineEditor45(),'Preview timeline':()=>startTimeline45(true),'Stop timeline':()=>stopTimeline45(),'Export animated SVG':()=>downloadAnimated45('svg'),'Export animation HTML':()=>downloadAnimated45('html')},
 Pages:{'Add page':do4('newPage'),'Duplicate page':do4('copyPage'),Present:do4('present')},
 Zoom:{'Zoom in':do4('zoomIn'),'Zoom out':do4('zoomOut'),'Actual size':do4('zoomReset'),'Fit board':do4('fitView')},
 Help:{'Keyboard shortcuts':do4('help'),'User Guide':guide}}
 const entries=which?{'‹ Main menu':()=>top4(),...groups[which]}:{...Object.fromEntries(Object.keys(groups).map(k=>[k+' ›',()=>top4(k)])),Settings:options4,'Pause / resume motion':()=>toggle4('pause')}
 const anchor=$('prefs4').getBoundingClientRect();showMenu4(anchor.right-236,anchor.bottom+8,entries,which||'Workspace options',anchor)
 if(!which)hoverMenus41(groups)
}
$('prefs4').onclick=()=>top4()
function svgObject4(n,fn){
 const wrapper=document.createElementNS('http://www.w3.org/2000/svg','svg')
 wrapper.innerHTML=fn(n)
 const box=wrapper.querySelector('rect,ellipse,polygon')
 if(n.gradient&&box&&n.kind==='shape'){
 const id='grad'+n.id
 wrapper.insertAdjacentHTML('afterbegin','<defs><linearGradient id="'+id+'" x2="1" y2="1"><stop stop-color="'+esc(n.fill)+'"/><stop offset="1" stop-color="'+esc(n.endColor||'#92c6ff')+'"/></linearGradient></defs>')
 box.setAttribute('fill','url(#'+id+')')
 }
 if(n.border){
 let shape=box
 if(!shape||n.iconOnly||n.kind==='image'||n.kind==='text'){
 shape=document.createElementNS(wrapper.namespaceURI,'rect')
 for(const key of ['x','y','width','height'])shape.setAttribute(key,n[key])
 shape.setAttribute('fill','none');wrapper.prepend(shape)
 }
 shape.setAttribute('stroke',n.border==='none'?'none':n.stroke||'#516883')
 shape.setAttribute('stroke-width',n.thickness||2)
 shape.setAttribute('stroke-dasharray',n.border==='dotted'?'2 4':n.border==='dashed'?'8 5':'none')
 shape.setAttribute('rx',n.radius||0)
 }
 for(const t of wrapper.querySelectorAll('text')){
 for(const [k,v] of Object.entries({'font-family':n.family,'font-weight':n.bold?'bold':null,'font-style':n.italic?'italic':null,'font-size':n.font,fill:n.letter,'text-decoration':n.underline?'underline':null}))if(v)t.setAttribute(k,v)
 }
 return '<g opacity="'+Number(n.alpha??1)+'">'+wrapper.innerHTML+'</g>'
}


// Parent IDs are computed on insertion or release, never during a drag.
const frames41=()=>model.items.filter(n=>n.kind==='frame')
function attach41(n,list=frames41()){
 const choices=list.filter(f=>f!==n&&(!n.pool||f.pool!==n.pool)&&inside(f,n)&&(n.kind!=='frame'||f.width*f.height>n.width*n.height))
 choices.sort((a,b)=>a.width*a.height-b.width*b.height||b.z-a.z)
 n.parent=choices[0]?.id||null
}
function children41(id){
 const ids=new Set([id])
 for(let i=0;i<model.items.length;i++){
 const len=ids.size
 for(const n of model.items)if(ids.has(n.parent))ids.add(n.id)
 if(len===ids.size)break
 }
 ids.delete(id);return model.items.filter(n=>ids.has(n.id))
}
function parents41(){
 const fs=frames41(),map=new Map(fs.map(f=>[f.id,f]))
 for(const n of model.items){
 const p=map.get(n.parent)
 if(n.parent===undefined||n.parent&&(!p||!inside(p,n)||p===n||p.width*p.height<=n.width*n.height))attach41(n,fs)
 }
}
function contain41(n){
 const kids=children41(n.id)
 for(const c of kids){
 const r=visualBounds43(c),x=Math.min(r.left,n.x),y=Math.min(r.top,n.y)
 n.width=Math.max(n.x+n.width,r.right)-x;n.height=Math.max(n.y+n.height,r.bottom)-y;n.x=x;n.y=y
 }
}
function release41(){
 if(!drag)return
 if(drag.resize){
 const n=getItem(drag.id)
 if(n.kind==='frame')contain41(n)
 attach41(n)
 }else if(drag.saved)for(const id of drag.ids)attach41(getItem(id))
}
function translate41(items,dx,dy){
 const ids=new Set(items.map(n=>n.id))
 for(const n of items){n.x+=dx;n.y+=dy}
 for(const e of model.edges)if(ids.has(e.from)&&ids.has(e.to)){
 for(const k of ['points','controls','waypoints'])if(e[k])e[k]=e[k].map(([x,y])=>[x+dx,y+dy])
 if(e.midX!=null)e.midX+=dx
 if(e.lx!=null){e.lx+=dx;e.ly+=dy}
 }
}
function lanes41(n,act){
 const axis=n.vertical?'x':'y',size=n.vertical?'width':'height'
 const lanes=frames41().filter(f=>f.pool===n.pool).sort((a,b)=>a[axis]-b[axis]),i=lanes.indexOf(n)
 const slide=(f,delta)=>translate41([f,...children41(f.id)],n.vertical?delta:0,n.vertical?0:delta)
 for(const [label,step] of [['Earlier lane',-1],['Later lane',1]]){
 const other=lanes[i+step]
 if(other){const b=act(label,()=>{if(locked41(other)||!canTranslate43(n)||!canTranslate43(other)){status('Unlock lane content before reordering.');return}commit();slide(n,step*other[size]);slide(other,-step*n[size]);render()});b.disabled=locked41(other)||!canTranslate43(n)||!canTranslate43(other)}
 }
 const other=lanes[i+1]
 if(other){
 const slider=document.createElement('input');slider.type='range';slider.setAttribute('aria-label','Lane divider')
 const start=n[axis],stop=other[axis]+other[size]
 slider.min=Math.ceil(Math.max(start+70,...children41(n.id).map(c=>c[axis]+c[size]+3)))
 slider.max=Math.floor(Math.min(stop-70,...children41(other.id).map(c=>c[axis]-3)))
 slider.disabled=locked41(other)||+slider.min>=+slider.max;slider.value=other[axis]
 const row=document.createElement('label');row.textContent='Lane divider';row.append(slider);format4.append(row)
 slider.onchange=()=>{commit();n[size]=+slider.value-start;other[axis]=+slider.value;other[size]=stop-other[axis];render()}
 }
}
let clip41
function extras41(a,act,field){
 const n=a[0]
 if(n.pool&&a.length===1)lanes41(n,act)
 if(a.length===1){
 container43(n);if(n.parent&&getItem(n.parent)){const p=document.createElement('p');p.textContent='Inside '+getItem(n.parent).label;format4.append(p)}
 if(n.kind!=='frame')field('Lock aspect','aspect','checkbox',false)
 if(n.iconOnly)field('Caption','caption',['Below','Above','Hidden'],'Below')
 if(n.kind==='shape'&&['rectangle','rounded'].includes(n.shape)){field('Gradient','gradient','checkbox',false);field('End color','endColor','color','#92c6ff')}
 field('Tag','tag','text','')
 }
 const keys=['stroke','border','thickness','radius','alpha','letter','font','bold','italic','underline','family','fill','gradient','endColor']
 act('Copy style',()=>{clip41=Object.fromEntries(keys.map(k=>[k,n[k]]));syncFormat()})
 if(clip41)act('Paste style',()=>{commit();a.forEach(q=>Object.assign(q,clip41));render()})
 const routes=model.edges.filter(e=>selected.has(e.from)&&selected.has(e.to))
 if(routes.length)act('Animate links ('+routes.length+')',()=>motion41(routes))
}
function motion41(routes){
 sheet('Request walkthrough','<label>Effect<select id="effect41"><option>Pulse</option><option>Dashes</option><option>Trace</option><option>Reveal</option><option>Comet</option><option>Off</option></select></label><label>Seconds per step<input id="time41" type="number" min="1" max="60" value="3"></label><label>Color<input type="color" id="light41" value="#21cfa9"></label><label><input type="checkbox" id="step41"> Sequential in creation order</label><label><input type="checkbox" id="once41"> Play once</label>')
 action('Apply motion',()=>{commit();routes.forEach((e,i)=>Object.assign(e,{motion:$('effect41').value,seconds:clamp(+$('time41').value,1,60),light:$('light41').value,once:$('once41').checked,step:$('step41').checked?i:0,span:$('step41').checked?routes.length:1,hold:false}));desk.close();render()})
 action('Add as timeline step',()=>{const opt={effect:$('effect41').value,duration:+$('time41').value,color:$('light41').value};if(opt.effect==='Off'){status('Choose a motion effect first.');return}if(addStep45('edge',routes.map(e=>e.id),opt))timelineEditor45()})
 for(const [name,value] of [['Pause links',true],['Restart links',false]])action(name,()=>{commit();routes.forEach(e=>e.hold=value);desk.close();render()})
}
function theme41(){
 sheet('Diagram colors','<p>Apply a board and line palette. Object fills stay unchanged.</p><label><input id="keep41" type="checkbox" checked> Keep existing lines</label>')
 for(const [name,color] of Object.entries({Neutral:'#64748b',Ocean:'#1162cd',Warm:'#b84d16',Night:'#63dacc'})){
 const b=action(name,()=>{commit();model.background=name==='Night'?'ink':'paper';if(!$('keep41').checked)model.edges.filter(e=>e.from).forEach(e=>e.color=color);desk.close();render()})
 b.style.borderBottom='4px solid '+color
 }
}
function template41(){
 if(!pack4.hidden&&$('filter41')){pack4.hidden=true;return}
 side.classList.add('is-collapsed');pack4.hidden=false
 pack4.innerHTML='<button id="dismiss41">Close</button><b>Templates</b><input id="filter41" placeholder="Find a template" aria-label="Find a template"><div id="list41"></div>'
 $('dismiss41').onclick=()=>pack4.hidden=true
 const input=$('filter41')
 input.oninput=()=>{
 const list=$('list41');list.replaceChildren()
 const add=(name,fn)=>{if(name.toLowerCase().includes(input.value.toLowerCase()))action(name,()=>{pack4.hidden=true;fn()},list)}
 studies.forEach(([title],i)=>add(title,()=>cards.children[i].click()))
 for(const [title,text] of Object.entries(starters))add(title,()=>build(title,parse(text)))
 }
 input.oninput();input.focus()
}
$('temps4').onclick=template41


const defaults41=Array.from($('activeLayer').options,o=>o.value)
const level41=n=>n.layer||'Architecture'
const locked41=n=>!!n&&(n.locked49===true||!!model.locks?.includes(level41(n)))
const stack41=()=>[...model.items,...model.edges].sort((a,b)=>(a.z??5)-(b.z??5))
let ranks41=new Map()
function layerState41(){
 model.levels??=[...defaults41]
 model.locks??=[]
 model.hidden??=[]
 for(const n of [...model.items,...model.edges])if(!model.levels.includes(level41(n)))model.levels.push(level41(n))
 if(!model.levels.includes(model.active)||model.locks.includes(model.active)||model.hidden.includes(model.active))model.active=model.levels.find(l=>!model.locks.includes(l)&&!model.hidden.includes(l))||''
 const keys=model.levels.join('|')+';'+model.locks.join('|')+';'+model.hidden.join('|')
 if($('activeLayer').dataset.signature!==keys){
 $('activeLayer').dataset.signature=keys
 for(const id of ['activeLayer','nodeLayer']){
 $(id).replaceChildren(...model.levels.map(l=>{const o=new Option(l,l);o.disabled=model.locks.includes(l)||model.hidden.includes(l);return o}))
 }
 $('layers').replaceChildren()
 for(const l of model.levels){
 const row=document.createElement('label'),box=document.createElement('input')
 box.type='checkbox';box.value=l;box.checked=!model.hidden.includes(l)
 box.onchange=()=>layerChange41(l,'hidden')
 row.append(box,l);$('layers').append(row)
 }
 }
 $('activeLayer').value=model.active
 ranks41=new Map(stack41().map((n,i)=>[n.id,i+2]))
 for(const id of selected)if(!visible(getItem(id))||locked41(getItem(id)))selected.delete(id)
 if(selectedEdge&&(!getEdge(selectedEdge)||locked41(getEdge(selectedEdge))||!shown(getEdge(selectedEdge))))selectedEdge=null
}
function layerChange41(name,key){
 if(!model[key].includes(name)&&!model.levels.some(l=>l!==name&&!model.hidden.includes(l)&&!model.locks.includes(l))){alert('Keep one visible, editable layer.');render();return}
 commit();model[key]=model[key].includes(name)?model[key].filter(l=>l!==name):[...model[key],name];clearSelection();render()
}
function manager41(){
 sheet('Layers','<p>Front to back · drag is disabled on locked layers. Reordering places the entire layer above or below its neighbors.</p><input id="name41" aria-label="Layer name" placeholder="New or replacement name">')
 function refresh(){render();manager41()}
 function valid(){
 const v=$('name41').value.trim()
 if(!/^[a-zA-Z0-9_ -]{1,40}$/.test(v)||model.levels.includes(v)){alert('Use a unique name with letters, numbers, spaces or hyphens.');return}
 return v
 }
 action('Create layer',()=>{const name=valid();if(!name)return;commit();model.levels.unshift(name);model.active=name;refresh()})
 const all=stack41()
 model.levels.forEach((name,i)=>{
 const row=document.createElement('section');row.className='layer41';content.append(row)
 const h=document.createElement('h3');h.textContent=name+(model.active===name?' · Active':'');row.append(h)
 const hidden=model.hidden.includes(name),locked=model.locks.includes(name)
 const go=(label,fn,disabled=false)=>{const b=action(label,fn,row);b.disabled=disabled;b.setAttribute('aria-label',label+' '+name)}
 go('Activate',()=>{commit();model.active=name;refresh()},hidden||locked||model.active===name)
 for(const [k,v] of [['hidden',hidden?'Show':'Hide'],['locks',locked?'Unlock':'Lock']])go(v,()=>{layerChange41(name,k);manager41()})
 go('Move selection',()=>{commit();for(const n of all)if(selected.has(n.id)||n.id===selectedEdge)n.layer=name;refresh()},hidden||locked||!selected.size&&!selectedEdge)
 for(const step of [-1,1])go(step<0?'Raise':'Lower',()=>{
 commit();model.levels.splice(i,1);model.levels.splice(i+step,0,name)
 all.sort((a,b)=>model.levels.indexOf(level41(b))-model.levels.indexOf(level41(a))).forEach((n,j)=>n.z=j+1);refresh()
 },!model.levels[i+step])
 go('Rename',()=>{const v=valid();if(!v)return;commit();model.levels[i]=v;for(const n of all)if(level41(n)===name)n.layer=v
 if(model.active===name)model.active=v
 for(const k of ['hidden','locks'])model[k]=model[k].map(l=>l===name?v:l);refresh()},locked||defaults41.includes(name))
 go('Delete empty',()=>{commit();model.levels.splice(i,1);model.hidden=model.hidden.filter(l=>l!==name);refresh()},locked||defaults41.includes(name)||all.some(n=>level41(n)===name))
 })
}
$('activeLayer').onchange=()=>{commit();model.active=$('activeLayer').value;save()}
function order4(cmd){
 const a=stack41(),block=a.filter(n=>selected.has(n.id)||selectedEdge===n.id),rest=a.filter(n=>!block.includes(n))
 if(!block.length)return
 commit()
 let pos=cmd==='Front'?rest.length:cmd==='Back'?0:cmd==='Forward'?a.indexOf(block.at(-1))-block.length+2:a.indexOf(block[0])-1
 rest.splice(Math.max(0,pos),0,...block)
 rest.forEach((n,i)=>n.z=i+1)
 render()
}
function edgeCanvas41(e){
 const plane=document.createElementNS('http://www.w3.org/2000/svg','svg')
 plane.classList.add('route41');plane.style.zIndex=e?ranks41.get(e.id):100000
 if(locked41(e))plane.classList.add('locked41')
 edgesEl.append(plane);return plane
}


Object.assign(icons,{
 help41:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.1',
 search41:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 more41:'M5 12h.1 M12 12h.1 M19 12h.1',
 book41:'M3 4h18v16H3zM9 4v16M12 9h6M12 13h4',
 spark41:'M10 3Q10 12 2 13Q10 13 10 22Q11 13 19 13Q10 12 10 3M19 2v6M16 5h6'
})
for(const [id,k,title,label] of [['studio','book41','Workbench','Workbench'],['assist','spark41','Assistant','Assistant'],['help','help41','Keyboard shortcuts'],['findBtn4','search41','Search tools'],['prefs4','more41','Settings']]){
 icon($(id),k,title)
 if(label)inject($(id),'<span>'+label+'</span>')
}
const child41=document.createElement('div')
child41.id='child41';child41.className='pop4';document.body.append(child41);child41.hidden=true
let hover41,leave41,owner41
function close41(){
 clearTimeout(hover41);clearTimeout(leave41);child41.hidden=true
 if(owner41)owner41.setAttribute('aria-expanded','false')
}
function sub41(owner,group,focus=false){
 close41()
 if(menu4.hidden||!owner.isConnected)return
 owner41=owner;owner.setAttribute('aria-expanded','true')
 child41.replaceChildren();child41.hidden=false
 for(const [label,fn] of Object.entries(group)){
 const b=action(label,()=>{close41();menu4.hidden=true;fn()},child41);b.disabled=!fn;decorateMenu42(b,label)
 }
 const r=menu4.getBoundingClientRect(),a=owner.getBoundingClientRect(),w=child41.offsetWidth
 child41.style.left=clamp(r.left-w-4>=8?r.left-w-4:r.right+4,8,Math.max(8,innerWidth-w-8))+'px'
 child41.style.top=clamp(a.top-6,8,Math.max(8,innerHeight-child41.offsetHeight-8))+'px'
 if(focus)child41.querySelector('button:enabled')?.focus()
}
function hoverMenus41(groups){
 for(const b of menu4.children){
 const group=groups[b.textContent.split(' ')[0]]
 b.onpointerenter=e=>{if(e.pointerType!=='mouse')return
 clearTimeout(hover41);clearTimeout(leave41)
 hover41=setTimeout(()=>{if(group&&innerWidth>=510)sub41(b,group);else close41()},105)}
 if(!group)continue
 b.setAttribute('aria-haspopup','true')
 const old=b.onclick
 b.onclick=e=>{close41();if(innerWidth<510)old(e);else sub41(b,group,true)}
 b.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();b.click()}}
 }
}
for(const panel of [child41,menu4]){
 panel.addEventListener('pointerenter',()=>clearTimeout(leave41))
 panel.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')leave41=setTimeout(close41,360)})
}
window.addEventListener('pointerdown',e=>{if(!child41.contains(e.target)&&!menu4.contains(e.target))close41()},true)
window.addEventListener('keydown',e=>{
 if(child41.hidden)return
 if(e.key==='Escape'||e.key==='ArrowLeft'){close41();owner41?.focus();if(e.key==='Escape')menu4.hidden=true;e.stopImmediatePropagation();e.preventDefault()}
 else if(child41.contains(e.target)&&['ArrowUp','ArrowDown','Home','End'].includes(e.key)){
 const a=[...child41.querySelectorAll('button:enabled')].filter(b=>!b.hidden&&b.getClientRects().length);a[e.key==='Home'?0:e.key==='End'?a.length-1:(a.indexOf(e.target)+(e.key==='ArrowUp'?-1:1)+a.length)%a.length]?.focus();e.preventDefault();e.stopImmediatePropagation()
 }
},true)


// v4.2 — shared menu rows, viewport-aware selection actions and chrome.
const glyph42={
 'Properties':'props','Edit label':'text','Connect':'connector','Duplicate':'copy42','Group':'group42','Ungroup':'ungroup42',
 'Front':'front42','Forward':'forward42','Backward':'backward42','Back':'back42','Delete':'trash42',
 'More actions':'more41','Flow animation':'play','Fit board':'fit','User Guide':'book41','Undo':'undoBtn','Redo':'redoBtn',
 'Edit':'text','View':'view42','Arrange':'group42','Pages':'copy42','Zoom':'search41','Help':'help41','Settings':'props',
 'Pause / resume motion':'play','Motion':'play','Motion timeline':'play','Add to timeline':'plus','Preview timeline':'play','Stop timeline':'minus','Export animated SVG':'download42','Export animation HTML':'download42','Layers':'layers42','Library':'libraryToggle','Tool rail':'menu','Theme':'theme',
 'Grid':'grid42','Snap and guides':'frame','Fullscreen':'fit','Add page':'plus','Duplicate page':'copy42','Present':'play',
 'Zoom in':'plus','Zoom out':'minus','Actual size':'fit','Keyboard shortcuts':'help41',
 'New':'plus','Save .arch':'save42','Open .arch':'folder42','Export JSON':'download42','Import JSON':'folder42',
 'Export SVG':'download42','Export PNG':'download42','Save local copy':'save42','Local boards':'folder42',
 'Add waypoint here':'plus','Remove waypoint':'minus','Clear waypoints':'trash42','Select contents':'group42','Inspect':'props','Review':'book41','More':'more41','Icon':'libraryToggle','Card':'grid42'
}
Object.assign(icons,{
 copy42:'M8 8h12v12H8z M4 16V4h12',
 group42:'M4 4h6v6H4zM14 14h6v6h-6zM4 13v7h7M13 4h7v7',
 ungroup42:'M3 3h7v7H3zM14 14h7v7h-7z',
 front42:'M5 5h12v12H5z M10 20h10V10',
 forward42:'M5 8h10v12H5z M12 4h6v8 M15 7l3-3 3 3',
 backward42:'M9 4h10v12H9zM6 12v8 M3 17l3 3 3-3',
 back42:'M7 7h12v12H7z M4 14V4h10',
 trash42:'M4 6h16M9 6V3h6v3 M7 6l1 15h8l1-15 M10 10v7M14 10v7',
 view42:'M2 12Q12 2 22 12Q12 22 2 12z M12 12h.1',
 grid42:'M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18',
 layers42:'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
 save42:'M4 3h13l3 3v15H4z M8 3v7h8V3 M8 21v-7h8v7',
 folder42:'M3 6h7l2 3h9v11H3z',download42:'M12 3v12 M7 10l5 5 5-5 M4 18v3h16v-3'
})
const shortcut42={'Duplicate':'Ctrl+D','Delete':'Del','Undo':'Ctrl+Z','Redo':'Ctrl+Y','Fit board':'F','Save .arch':'Ctrl+S'}
const long42={'Front':'Bring to front','Forward':'Bring forward','Backward':'Send backward','Back':'Send to back'}
function icon42(name){
 const k=glyph42[name.replace(/ ›$/,'')]||'more41'
 return '<svg class="glyph42" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
}
function decorateMenu42(b,name){
 b.innerHTML=icon42(name);b.append(document.createTextNode(name))
 b.classList.add('row42');b.setAttribute('role','menuitem');b.title=long42[name]||name
 if(shortcut42[name])b.dataset.shortcut=shortcut42[name]
 if(name.endsWith(' ›'))b.dataset.submenu='true'
 if(['Arrange ›','More actions','Delete','Undo','Fit board','Export JSON','Save local copy'].includes(name))b.classList.add('break42')
 if(name==='Delete')b.classList.add('danger42')
}
function placeMenu42(menu,x,y,anchor){
 const margin=8,w=menu.offsetWidth,h=menu.offsetHeight
 if(anchor&&y+h>innerHeight-margin&&anchor.top-h-margin>=margin)y=anchor.top-h-margin
 menu.style.left=clamp(x,margin,Math.max(margin,innerWidth-w-margin))+'px'
 menu.style.top=clamp(y,margin,Math.max(margin,innerHeight-h-margin))+'px'
}
function rect42(el){if(!el||!el.getClientRects().length)return null;const r=el.getBoundingClientRect();return r.width&&r.height?r:null}
function selectionRect42(){
 const items=targets4()
 const rs=items.map(n=>rect42(document.querySelector('[data-id="'+CSS.escape(n.id)+'"]'))).filter(Boolean)
 if(!rs.length&&selectedEdge){
 const p=edgesEl.querySelector('.edge[data-edge-id="'+CSS.escape(selectedEdge)+'"]')
 if(p){const r=p.getBoundingClientRect();rs.push(r)}
 }
 if(!rs.length)return null
 const left=Math.min(...rs.map(r=>r.left)),top=Math.min(...rs.map(r=>r.top)),right=Math.max(...rs.map(r=>r.right)),bottom=Math.max(...rs.map(r=>r.bottom))
 return {left,top,right,bottom,width:right-left,height:bottom-top}
}
const initialButtons42=[...context.querySelectorAll('button')], [edit42,connect42,copy42,inspect42,review42,more42,toggle42]=initialButtons42
const edgeFlow42=action('Flow',()=>motion41([getEdge(selectedEdge)]),context)
const edgeMore42=action('More',()=>{const r=context.getBoundingClientRect();contextual4(r.left,r.bottom+8)},context)
const edgeDelete42=action('Delete',deleteSelected,context)
const selectionMore42=more42
const editActions42=()=>{const r=context.getBoundingClientRect();contextual4(r.left,r.bottom+8)}
// More opens the same contextual command menu; advanced review options remain under More actions.
more42.onclick=editActions42
context.setAttribute('role','toolbar');context.setAttribute('aria-label','Selection actions');swatch.setAttribute('aria-label','Fill color')
for(const [b,name] of [[edit42,'Edit label'],[connect42,'Connect'],[copy42,'Duplicate'],[inspect42,'Properties'],[review42,'Review'],[more42,'More'],[toggle42,'Icon'],[edgeFlow42,'Flow animation'],[edgeMore42,'More'],[edgeDelete42,'Delete']]){
 b.classList.add('tool42');b.dataset.glyph=icon42(name);b.title=name
}
const overlap42=(a,b,gap=0)=>a.left<b.right+gap&&a.right>b.left-gap&&a.top<b.bottom+gap&&a.bottom>b.top-gap
function positionContext42(){
 const items=targets4(),edge=getEdge(selectedEdge),one=items.length===1,n=items[0]
 context.hidden=(!items.length&&!edge)||!!drag||!!edgeDrag||!!drawing||!!marquee||cameraMoving45||!!panning||!!pinch||tool!=='select'||document.body.classList.contains('noContext4')
 if(context.hidden)return
 edit42.hidden=!one;connect42.hidden=!one||!['node','shape','image','text'].includes(n.kind);copy42.hidden=!items.length
 review42.hidden=!one||n.kind!=='node';more42.hidden=!one;toggle42.hidden=!one||n.kind!=='node'
 inspect42.hidden=false;swatch.hidden=!one||!['node','shape','frame'].includes(n.kind)
 edgeFlow42.hidden=!edge?.from;edgeMore42.hidden=!edge&&one;edgeDelete42.hidden=!edge
 if(items.length>1)edgeMore42.hidden=false
 if(n?.fill&&/^#[\da-f]{6}$/i.test(n.tint||n.fill))swatch.value=n.tint||n.fill
 // Icons are restored after updateControls changes the Icon/Card label.
 for(const b of [...initialButtons42,edgeFlow42,edgeMore42,edgeDelete42]){
 if(!b.firstElementChild)b.insertAdjacentHTML('afterbegin',b===toggle42?icon42(n?.iconOnly?'Card':'Icon'):b.dataset.glyph)
 }
 const r=selectionRect42(),gap=8;if(!r||r.right<0||r.left>innerWidth||r.bottom<0||r.top>innerHeight){context.hidden=true;return}
 const chrome=['#boardIdentity50','#aiRailSection50','#taskbar50','.app-header','#rightTools','.canvas-dock','#history','#pages','.zoom-controls','.connector-toolbar','#map','#pack4','.sidebar:not(.is-collapsed)']
 const blocks=chrome.flatMap(q=>[...document.querySelectorAll(q)]).map(rect42).filter(Boolean)
 // Favor open canvas, not another element or a link between objects. Ignore frame
 // interiors: they are backgrounds designed to contain other elements.
 const others=[...nodesEl.querySelectorAll('[data-id]')].filter(el=>!selected.has(el.dataset.id)).slice(0,120).map(rect42).filter(Boolean)
 const lines=[...edgesEl.querySelectorAll('.edge[data-edge-id]')].filter(el=>el.dataset.edgeId!==selectedEdge).slice(0,120).map(el=>el.getBoundingClientRect()).filter(r=>r.width||r.height)
 blocks.push(...others,...lines)
 context.style.maxWidth=Math.max(80,innerWidth-2*gap)+'px'
 const w=context.offsetWidth,h=context.offsetHeight,pad=24,midX=(r.left+r.right-w)/2,midY=(r.top+r.bottom-h)/2
 const xs=[midX,r.left,r.right-w,gap,innerWidth-w-gap]
 const ys=[r.top-h-pad,r.bottom+pad]
 const sideList=[[r.right+pad,midY],[r.left-w-pad,midY]],verticalList=ys.flatMap(y=>xs.map(x=>[x,y]))
 const list=edge?[...verticalList,...sideList]:[...sideList,...verticalList]
 let chosen=null
 for(const [x,y] of list){
 const left=clamp(x,gap,Math.max(gap,innerWidth-w-gap)),top=clamp(y,gap,Math.max(gap,innerHeight-h-gap))
 const p={left,top,right:left+w,bottom:top+h}
 if(!overlap42(p,r,15)&&!blocks.some(b=>overlap42(p,b,6))){chosen=p;break}
 }
 if(!chosen){context.hidden=true;return}
 context.style.left=chosen.left+'px';context.style.top=chosen.top+'px'
}
function refreshChrome42(){requestAnimationFrame(()=>positionContext())}
window.addEventListener('resize',()=>{refreshChrome42();if(!menu4.hidden)placeMenu42(menu4,menu4.offsetLeft,menu4.offsetTop)})
document.addEventListener('click',refreshChrome42)
document.addEventListener('pointerup',refreshChrome42)
const watch42=new MutationObserver(refreshChrome42)
for(const el of [ins,side,pack4,document.body])watch42.observe(el,{attributes:true,attributeFilter:['class','hidden']})
const resize42=new ResizeObserver(refreshChrome42)
for(const el of [ins,side,$('rightTools')])resize42.observe(el)
// File menu: consistently aligned action rows; preserve input and handlers.
for(const b of actions.querySelectorAll('button,label')){
 const name=b.textContent.trim();b.classList.add('fileRow42');b.insertAdjacentHTML('afterbegin',icon42(name))
 if(shortcut42[name])b.dataset.shortcut=shortcut42[name]
 if(['Export JSON','Save local copy'].includes(name))b.classList.add('break42')
}

// Keep related controls together; disclosure sections preserve every existing
// formatting action, with collapsing retained for the current inspector type.
const closedSections42=new Set()
function organizeInspector42(kind){
 const old=[...format4.children].slice(1)
 const map=new Map(),classify=el=>{
 const key=el.querySelector('input,select')?.getAttribute('aria-label')||el.textContent.trim()
 if(kind==='Diagram')return 'Diagram & workspace'
 if(['Manage layers','Tag','Container','Select contents'].includes(key)||key.startsWith('Inside '))return 'Organization'
 if(['Front','Forward','Backward','Back','x','y','width','height','Lock aspect','Lane divider','Move earlier','Move later','Reset bends','Route','Add waypoint','Clear waypoints','Source component','Target component','Start port','End port'].includes(key)||key.toLowerCase().includes('lane'))return 'Arrange'
 if(['Typeface','Size','Text color','bold','italic','underline','Align','Caption','Label'].includes(key))return 'Text & label'
 if(['Animation','Seconds','Light','Motion color','Reverse','Pause','Play once','Motion timeline','Add to timeline'].includes(key)||key.startsWith('Animate links'))return 'Motion'
 return 'Style'
 }
 for(const e of old){const g=classify(e);if(!map.has(g))map.set(g,[]);map.get(g).push(e)}
 for(const g of ['Diagram & workspace','Style','Text & label','Arrange','Motion','Organization']){
 const rows=map.get(g);if(!rows?.length)continue
 const d=document.createElement('details'),summary=document.createElement('summary'),body=document.createElement('div')
 d.className='inspectSection42';summary.textContent=g;body.className='inspectBody42';d.append(summary,body);format4.append(d)
 const id=kind+'|'+g;d.open=!closedSections42.has(id);d.addEventListener('toggle',()=>d.open?closedSections42.delete(id):closedSections42.add(id))
 for(const e of rows)body.append(e)
 }
}

// Precision geometry. The automatic router uses explicit port exit segments,
// a fast test of common orthogonal tracks, and a bounded visibility grid.
function visualBounds43(n){
 const rad=(+n.rotation||0)*Math.PI/180,c=Math.abs(Math.cos(rad)),s=Math.abs(Math.sin(rad))
 const w=n.width*c+n.height*s,h=n.width*s+n.height*c
 return {left:n.x+(n.width-w)/2,top:n.y+(n.height-h)/2,right:n.x+(n.width+w)/2,bottom:n.y+(n.height+h)/2,width:w,height:h}
}
const dir43={left:[-1,0],right:[1,0],top:[0,-1],bottom:[0,1]}
const same43=(a,b)=>Math.abs(a[0]-b[0])<.0001&&Math.abs(a[1]-b[1])<.0001
function compact43(points){
 const out=[]
 for(const p of points){
 if(out.length&&same43(out.at(-1),p))continue
 if(out.length>=2){const a=out.at(-2),b=out.at(-1);if(((Math.abs(a[0]-b[0])<.0001&&Math.abs(b[0]-p[0])<.0001)||(Math.abs(a[1]-b[1])<.0001&&Math.abs(b[1]-p[1])<.0001))&&((b[0]-a[0])*(p[0]-b[0])+(b[1]-a[1])*(p[1]-b[1])>=0)){out[out.length-1]=p;continue}}
 out.push(p)
 }
 return out
}
function pad43(n,pad=12){const r=visualBounds43(n);return {l:r.left-pad,r:r.right+pad,t:r.top-pad,b:r.bottom+pad}}
function segmentClear43(a,b,obstacles){
 if(same43(a,b))return true
 const h=Math.abs(a[1]-b[1])<.0001,v=Math.abs(a[0]-b[0])<.0001
 if(!h&&!v)return false
 return !obstacles.some(o=>h?a[1]>o.t+.001&&a[1]<o.b-.001&&Math.max(a[0],b[0])>o.l+.001&&Math.min(a[0],b[0])<o.r-.001:a[0]>o.l+.001&&a[0]<o.r-.001&&Math.max(a[1],b[1])>o.t+.001&&Math.min(a[1],b[1])<o.b-.001)
}
function pathScore43(path){return path.slice(1).reduce((a,p,i)=>a+Math.abs(p[0]-path[i][0])+Math.abs(p[1]-path[i][1]),0)+Math.max(0,path.length-2)*18}
function pathClear43(path,obs){return path.every((p,i)=>!i||segmentClear43(path[i-1],p,obs))}
class Heap43{
 constructor(){this.a=[]}
 put(n){const a=this.a;let i=a.length;a.push(n);while(i){let p=(i-1)>>1;if(a[p].f<=n.f)break;a[i]=a[p];i=p}a[i]=n}
 pop(){const a=this.a,first=a[0],last=a.pop();if(a.length){let i=0;while(i*2+1<a.length){let j=i*2+1;if(j+1<a.length&&a[j+1].f<a[j].f)j++;if(a[j].f>=last.f)break;a[i]=a[j];i=j}a[i]=last}return first}
}
function track43(start,end,obstacles){
 const [x,y]=start,[u,v]=end
 const xs=[x,u,(x+u)/2],ys=[y,v,(y+v)/2]
 // Common tracks first; this avoids a visibility-grid search for most links.
 const candidates=[[start,[x,v],end],[start,[u,y],end]]
 for(const a of xs)candidates.push([start,[a,y],[a,v],end])
 for(const a of ys)candidates.push([start,[x,a],[u,a],end])
 for(const o of obstacles){for(const xx of [o.l,o.r])candidates.push([start,[xx,y],[xx,v],end]);for(const yy of [o.t,o.b])candidates.push([start,[x,yy],[u,yy],end])}
 const direct=candidates.map(compact43).filter(p=>pathClear43(p,obstacles)).sort((a,b)=>pathScore43(a)-pathScore43(b))[0]
 if(direct)return direct
 // Grid intersections at rectangle boundaries; edges never cross interiors.
 const X=[...new Set([...xs,...obstacles.flatMap(o=>[o.l,o.r])])].sort((a,b)=>a-b),Y=[...new Set([...ys,...obstacles.flatMap(o=>[o.t,o.b])])].sort((a,b)=>a-b)
 if(X.length*Y.length<=6000){
 const W=X.length,H=Y.length,txi=X.indexOf(u),tyi=Y.indexOf(v),sxi=X.indexOf(x),syi=Y.indexOf(y)
 const point=(i,j)=>[X[i],Y[j]],valid=(i,j)=>!obstacles.some(o=>X[i]>o.l+.001&&X[i]<o.r-.001&&Y[j]>o.t+.001&&Y[j]<o.b-.001)
 const states=new Map(),heap=new Heap43(),key=(i,j,d)=>((j*W+i)*3+d)
 const startKey=key(sxi,syi,0),heur=(i,j)=>Math.abs(X[i]-u)+Math.abs(Y[j]-v)
 states.set(startKey,{i:sxi,j:syi,d:0,g:0,prev:null});heap.put({k:startKey,f:heur(sxi,syi),g:0})
 let finish=null,steps=0
 while(heap.a.length&&steps++<14000){
 const q=heap.pop(),n=states.get(q.k);if(n.g!==q.g)continue
 if(n.i===txi&&n.j===tyi){finish=q.k;break}
 for(const [di,dj,d] of [[-1,0,1],[1,0,1],[0,-1,2],[0,1,2]]){
 const i=n.i+di,j=n.j+dj;if(i<0||i>=W||j<0||j>=H||!valid(i,j)||!segmentClear43(point(n.i,n.j),point(i,j),obstacles))continue
 const k=key(i,j,d),g=n.g+Math.abs(X[i]-X[n.i])+Math.abs(Y[j]-Y[n.j])+(n.d&&n.d!==d?18:0)
 if(states.has(k)&&states.get(k).g<=g)continue
 states.set(k,{i,j,d,g,prev:q.k});heap.put({k,g,f:g+heur(i,j)})
 }
 }
 if(finish!==null){const out=[];for(let k=finish;k!==null;k=states.get(k).prev){const n=states.get(k);out.push(point(n.i,n.j))}return compact43(out.reverse())}
 }
 // In an over-populated or impossible layout retain an editable orthogonal
 // route; do not claim obstacle avoidance for this fallback.
 return Math.abs(x-u)>Math.abs(y-v)?compact43([start,[(x+u)/2,y],[(x+u)/2,v],end]):compact43([start,[x,(y+v)/2],[u,(y+v)/2],end])
}
function routePoints43(e,a,b){
 const fp=e.fromPort||'right',tp=e.toPort||'left',start=portPoint(a,fp),end=portPoint(b,tp)
 const outside=(n,p,side)=>{const d=dir43[side]||dir43.right,q=(+n.rotation||0)*Math.PI/180,x=d[0]*Math.cos(q)-d[1]*Math.sin(q),y=d[0]*Math.sin(q)+d[1]*Math.cos(q),r=visualBounds43(n);return Math.abs(x)>=Math.abs(y)?[x>=0?r.right+18:r.left-18,p[1]]:[p[0],y>=0?r.bottom+18:r.top-18]}
 const exit=outside(a,start,fp),entry=outside(b,end,tp)
 const endpoints=[pad43(a,6),pad43(b,6)]
 const bounds={l:Math.min(start[0],end[0])-420,r:Math.max(start[0],end[0])+420,t:Math.min(start[1],end[1])-420,b:Math.max(start[1],end[1])+420}
 const obs=model.items.filter(n=>n!==a&&n!==b&&visible(n)&&n.kind!=='frame').map(n=>pad43(n)).filter(o=>o.l<bounds.r&&o.r>bounds.l&&o.t<bounds.b&&o.b>bounds.t)
 // Nearby obstacles at every z-order are considered in very dense diagrams.
 const dist=o=>Math.max(0,o.l-Math.max(exit[0],entry[0]),Math.min(exit[0],entry[0])-o.r)+Math.max(0,o.t-Math.max(exit[1],entry[1]),Math.min(exit[1],entry[1])-o.b)
 obs.sort((a,b)=>dist(a)-dist(b))
 const all=[...endpoints,...obs.slice(0,26)]
 const anchors=[exit,...(e.waypoints||[]),entry],out=[start]
 for(let i=1;i<anchors.length;i++){
 const p=anchors[i-1],q=anchors[i]
 // A manual point deliberately placed inside an obstacle is respected.
 const active=all.filter(o=>![p,q].some(r=>r[0]>o.l&&r[0]<o.r&&r[1]>o.t&&r[1]<o.b))
 out.push(...track43(p,q,active))
 }
 return compact43([...out,end])
}
function preciseRoute43(e,a,b){return 'M'+routePoints43(e,a,b).map(p=>p.join(' ')).join(' L')}
function nearestPath43(e,x,y){
 const el=edgesEl.querySelector('.edge[data-edge-id="'+CSS.escape(e.id)+'"]')
 if(!el)return null
 const len=el.getTotalLength();if(!len)return null
 const steps=Math.max(16,Math.min(220,Math.ceil(len/8)));let best=Infinity,point
 for(let i=0;i<=steps;i++){const q=el.getPointAtLength(i*len/steps),d=(q.x-x)**2+(q.y-y)**2;if(d<best){best=d;point=[q.x,q.y]}}
 return point
}
function addWaypoint43(e,x,y){
 if(!e?.from||e.type!=='elbow')return
 const a=getItem(e.from),b=getItem(e.to),m=nearestPath43(e,x,y);if(!a||!b||!m)return
 const p=$('snapGrid').checked?m.map(grid):m.map(n=>Math.round(n*10)/10)
 const old=e.waypoints?e.waypoints.map(q=>q.slice()):e.bend&&e.points?.length?[e.points[0].slice()]:[]
 if(old.length>=30||old.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<5/zoom)){status('Waypoint already present or limit reached.');return}
 const anchors=[portPoint(a,e.fromPort||'right'),...old,portPoint(b,e.toPort||'left')]
 let at=0,best=Infinity;const man=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])
 for(let i=0;i<anchors.length-1;i++){const cost=man(anchors[i],p)+man(p,anchors[i+1])-man(anchors[i],anchors[i+1]);if(cost<best){best=cost;at=i}}
 commit();old.splice(at,0,p);e.waypoints=old;delete e.bend;delete e.points;delete e.midX;render();status('Waypoint added. Drag a blue handle or right-click it to remove.')
}
function removeWaypoint43(e,i){
 if(!e?.waypoints||!Number.isInteger(i)||i<0||i>=e.waypoints.length)return
 commit();e.waypoints.splice(i,1);if(!e.waypoints.length)delete e.waypoints;render()
}
function waypointHandles43(e,plane){
 for(const [i,p] of e.waypoints.entries()){
 const circle=document.createElementNS(plane.namespaceURI,'circle');circle.classList.add('edge-control','waypoint43');circle.dataset.edgeWaypoint=e.id;circle.dataset.index=i
 for(const [k,v] of Object.entries({cx:p[0],cy:p[1],r:7/zoom,tabindex:0,role:'button','aria-label':'Waypoint '+(i+1)}))circle.setAttribute(k,v)
 const title=document.createElementNS(plane.namespaceURI,'title');title.textContent='Waypoint '+(i+1)+' · drag or right-click to remove';circle.append(title);plane.append(circle)
 circle.onkeydown=ev=>{if(['Delete','Backspace'].includes(ev.key)){ev.preventDefault();ev.stopPropagation();removeWaypoint43(e,i)}else if(ev.key.startsWith('Arrow')){ev.preventDefault();ev.stopPropagation();const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ev.key];commit();const p=e.waypoints[i];p[0]+=d[0]*(ev.shiftKey?10:1);p[1]+=d[1]*(ev.shiftKey?10:1);render();edgesEl.querySelector('[data-edge-waypoint="'+e.id+'"][data-index="'+i+'"]')?.focus()}}
 }
}
function ports43(e){
 const a=getItem(e.from),b=getItem(e.to);if(!a||!b)return
 function row(name,choices,value,fn){const lab=document.createElement('label'),sel=document.createElement('select');lab.textContent=name;sel.setAttribute('aria-label',name);for(const [v,t] of choices)sel.add(new Option(t,v));sel.value=value;sel.onchange=()=>{commit();fn(sel.value);render()};lab.append(sel);format4.append(lab)}
 const all=model.items.filter(n=>visible(n)&&!locked41(n)&&['node','shape','image','text'].includes(n.kind))
 const items=(other,current)=>[...new Set([current,...all])].filter(n=>n!==other).map(n=>[n.id,n.label||n.text||n.kind])
 row('Source component',items(b,a),a.id,v=>{e.from=v})
 row('Target component',items(a,b),b.id,v=>{e.to=v})
 const sides=['left','right','top','bottom'].map(v=>[v,v[0].toUpperCase()+v.slice(1)])
 row('Start port',sides,e.fromPort||'right',v=>e.fromPort=v)
 row('End port',sides,e.toPort||'left',v=>e.toPort=v)
}
function selectedRoots43(){
 const a=targets4().filter(n=>!locked41(n)),ids=new Set(a.map(n=>n.id))
 return a.filter(n=>{let p=n.parent,guard=0;while(p&&guard++<model.items.length){if(ids.has(p))return false;p=getItem(p)?.parent}return true})
}
function canTranslate43(n){return n.kind!=='frame'||!children41(n.id).some(locked41)}
function moveRoot43(n,dx,dy){translate41([n,...(n.kind==='frame'?children41(n.id):[])],dx,dy)}
function arrange43(cmd){
 const a=selectedRoots43();if(a.length<(cmd.startsWith('Distribute')?3:2)){status(cmd.startsWith('Distribute')?'Select at least three objects.':'Select two or more objects.');return}
 if(a.some(n=>!canTranslate43(n))){status('A selected frame contains locked content. Unlock that layer first.');return}
 const rects=new Map(a.map(n=>[n.id,visualBounds43(n)])),R=a.map(n=>rects.get(n.id))
 const left=Math.min(...R.map(r=>r.left)),right=Math.max(...R.map(r=>r.right)),top=Math.min(...R.map(r=>r.top)),bottom=Math.max(...R.map(r=>r.bottom)),cx=(left+right)/2,cy=(top+bottom)/2
 commit()
 if(cmd.startsWith('Distribute')){
 const h=cmd.includes('horizontal'),first=h?'left':'top',last=h?'right':'bottom',size=h?'width':'height'
 a.sort((x,y)=>rects.get(x.id)[first]-rects.get(y.id)[first]);const start=rects.get(a[0].id)[first],end=rects.get(a.at(-1).id)[last],gap=(end-start-a.reduce((z,n)=>z+rects.get(n.id)[size],0))/(a.length-1)
 let pos=start;for(const n of a){const r=rects.get(n.id),delta=pos-r[first];moveRoot43(n,h?delta:0,h?0:delta);pos+=r[size]+gap}
 }else for(const n of a){
 const r=rects.get(n.id);let dx=0,dy=0
 if(cmd==='Left')dx=left-r.left;if(cmd==='Right')dx=right-r.right;if(cmd==='Center')dx=cx-(r.left+r.right)/2
 if(cmd==='Top')dy=top-r.top;if(cmd==='Bottom')dy=bottom-r.bottom;if(cmd==='Middle')dy=cy-(r.top+r.bottom)/2
 moveRoot43(n,dx,dy)
 }
 for(const n of a)attach41(n);render()
}
function contents43(n){
 clearSelection();children41(n.id).filter(q=>visible(q)&&!locked41(q)).forEach(q=>selected.add(q.id));render();status(selected.size+' editable descendants selected.')
}
function container43(n){
 const valid=frames41().filter(f=>f!==n&&visible(f)&&!locked41(f)&&inside(f,n)&&(!n.pool||n.pool!==f.pool)&&(n.kind!=='frame'||f.width*f.height>n.width*n.height))
 const row=document.createElement('label'),sel=document.createElement('select');row.textContent='Container';sel.setAttribute('aria-label','Container')
 sel.add(new Option('No container',''));for(const f of valid)sel.add(new Option(f.label||'Frame',f.id))
 if(n.parent&&!valid.some(f=>f.id===n.parent)){const f=getItem(n.parent);if(f){const o=new Option(f.label||'Current frame',f.id);o.disabled=true;sel.add(o)}}
 sel.value=n.parent||'';sel.onchange=()=>{commit();n.parent=sel.value||null;render()};row.append(sel);format4.append(row)
 if(n.kind==='frame'){action('Select contents',()=>contents43(n),format4)}
}
function snapshotEdit43(q){
 if(q.before!==undefined)return
 q.before=snap();q.undoBefore=undoStack.slice();q.redoBefore=redoStack.slice();commit()
}
function rollbackEdit43(){
 const q=drag||edgeDrag;if(!q)return false
 if(q.before!==undefined){model=JSON.parse(q.before);undoStack=q.undoBefore;redoStack=q.redoBefore}
 drag=edgeDrag=null;pending=null;cancelAnimationFrame(token);token=0;$('guideX').hidden=$('guideY').hidden=true;render();status('Edit cancelled.');return true
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&(drag||edgeDrag)){e.preventDefault();e.stopImmediatePropagation();rollbackEdit43();return}
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)||e.target.matches('input,textarea,select,button,[contenteditable],.edge-control')||document.querySelector('dialog[open]')||!menu4.hidden||!child41.hidden||document.body.classList.contains('presenting')||tool!=='select'||e.ctrlKey||e.metaKey||e.altKey)return
 const a=selectedRoots43();if(!a.length||a.some(n=>!canTranslate43(n)))return
 e.preventDefault();e.stopImmediatePropagation();const step=e.shiftKey?10:1
 const [dx,dy]=({ArrowLeft:dir43.left,ArrowRight:dir43.right,ArrowUp:dir43.top,ArrowDown:dir43.bottom})[e.key].map(n=>n*step)
 commit();const moving=[...new Set(a.flatMap(n=>[n,...(n.kind==='frame'?children41(n.id):[])]))];translate41(moving,dx,dy);for(const n of a)attach41(n);render()
},true)

// Local linked-file saving. A handle lives only in the current browser session.
// It is never uploaded or persisted. The user explicitly chooses the target.
let link44=null, auto44=false, timer44=0, queue44=Promise.resolve(), dirty44=false, serial44=0, writing44=false
const recovered44=()=>typeof window.showOpenFilePicker==='function'&&typeof window.showSaveFilePicker==='function'&&isSecureContext
const pickerTypes44=[{description:'Architecture diagram',accept:{'application/json':['.arch','.json']}}]
function workspace44(){if(!model.workspace44)model.workspace44=uid();return model.workspace44}
const fileName44=()=>((model.name||'architecture').replace(/[^\w-]+/g,'-').slice(0,100)||'architecture')+'.arch'
const archData44=()=>{workspace44();return JSON.stringify(model,null,2)}
function setFileStatus44(text){
 const el=$('fileStatus44');if(el)el.textContent=text
 if(link44&&text){$('saved').textContent=text;$('saved').title=text}
}
function syncFileControls44(){
 const checkbox=$('fileAuto44');if(checkbox){checkbox.checked=auto44;checkbox.disabled=!recovered44()}
 const detach=$('detachFile44');if(detach)detach.disabled=!link44
 const direct=$('openLinked44');if(direct)direct.disabled=!recovered44()
 const as=$('saveAs44');if(as){as.innerHTML=icon42('Save .arch');as.append(document.createTextNode(recovered44()?'Save As…':'Download copy'))}
 if(!link44)setFileStatus44(recovered44()?'No linked file · browser recovery':'File autosave unavailable · browser recovery')
}
function detach44(message='No linked file · browser recovery'){
 const had=!!link44;let recovery='';if(link44){const latest=link44.pendingData||((model.workspace44===link44.doc)?JSON.stringify(model,null,2):null);if(latest&&latest!==link44.lastData&&!prefs.manual)try{localStorage.setItem(key+'.recovery.'+link44.doc,latest);recovery=' · unsaved copy in Local boards'}catch{recovery=' · recovery full; keep a manual .arch backup'}}clearTimeout(timer44);timer44=0;serial44++;link44=null;auto44=false;dirty44=false;syncFileControls44()
 if(had){setFileStatus44(message+recovery);status(message+recovery)}
}
function bound44(){
 if(link44&&link44.doc!==workspace44()){detach44('New document · previous file unlinked');return false}
 return !!link44
}
function snapshot44(){return archData44()}
function readableError44(e){return e?.name==='AbortError'?'File operation cancelled':e?.name==='NotAllowedError'?'File permission denied. Use recovery or Download copy.':e?.message||'File operation failed. Use recovery or Download copy.'}
async function actual44(handle){const f=await handle.getFile();if(f.size>16*1024*1024)throw Error('File exceeds the 16 MB safety limit.');return f.text()}
async function permitted44(handle,interactive){
 if(typeof handle.queryPermission!=='function')return true
 let s=await handle.queryPermission({mode:'readwrite'})
 if(s==='granted')return true
 if(interactive&&typeof handle.requestPermission==='function')s=await handle.requestPermission({mode:'readwrite'})
 return s==='granted'
}
function error44(e,l){
 if(link44!==l)return
 auto44=false;dirty44=true;l.error=readableError44(e);syncFileControls44()
 setFileStatus44(l.error);status(l.error)
 // No fallback download here: a repeating autosave must never generate files.
}
function queueWrite44(data,interactive=false){
 if(!bound44())return Promise.resolve(false)
 const l=link44,id=serial44
 dirty44=data!==l.lastData
 if(!dirty44){setFileStatus44(l.name+' · saved');return Promise.resolve(true)}
 queue44=queue44.catch(()=>{}).then(async()=>{
 if(link44!==l||serial44!==id)return false
 if(!interactive&&!auto44)return false
 if(data===l.lastData){dirty44=snapshot44()!==l.lastData;return true}
 try{
 if(new TextEncoder().encode(data).byteLength>16*1024*1024)throw Error('Diagram exceeds direct-save safety limit. Download a .arch copy.');
 if(!await permitted44(l.handle,interactive))throw Object.assign(Error('File permission denied.'),{name:'NotAllowedError'})
 // If another editor changed the file, never silently overwrite it.
 const actual=await actual44(l.handle)
 if(actual!==l.lastRaw)throw Error('Linked file changed outside this editor. Reopen it or use Save As.')
 if(link44!==l||serial44!==id||(!interactive&&!auto44))return false
 writing44=true;setFileStatus44('Saving '+l.name+'…')
 const writer=await l.handle.createWritable()
 try{await writer.write(data);await writer.close()}catch(error){try{await writer.abort()}catch{}throw error}
 l.lastRaw=data;l.lastData=data;l.error=null
 if(link44===l&&serial44===id){
 dirty44=snapshot44()!==data
 setFileStatus44(l.name+' · saved '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}))
 if(dirty44&&auto44)scheduleFile44()
 }
 return true
 }catch(e){error44(e,l);return false}
 finally{writing44=false}
 })
 return queue44
}
function scheduleFile44(){
 if(!bound44())return
 const data=snapshot44();link44.pendingData=data;dirty44=data!==link44.lastData
 if(!dirty44)return
 if(!auto44){if(!link44.error)setFileStatus44(prefs.manual?'File unsaved · recovery off':'File unsaved · browser recovery');return}
 if(!writing44)setFileStatus44('File autosave pending…')
 clearTimeout(timer44);timer44=setTimeout(()=>{timer44=0;if(auto44&&bound44())queueWrite44(snapshot44(),false)},900)
}
function bind44(handle,raw,data){
 clearTimeout(timer44);serial44++;link44={handle,doc:workspace44(),lastRaw:raw,lastData:data,name:handle.name||fileName44(),pendingData:data,error:null};dirty44=false;auto44=false;syncFileControls44();setFileStatus44(link44.name+' · linked')
}
async function saveAs44(enable=false){
 if(!recovered44()){
 download(new Blob([snapshot44()],{type:'application/json'}),fileName44());status('Downloaded a copy; automatic file writing is unsupported here.');return
 }
 try{
 // Picker is invoked directly from the user's click, before any asynchronous work.
 const handle=await window.showSaveFilePicker({suggestedName:fileName44(),types:pickerTypes44})
 if(!await permitted44(handle,true))throw Object.assign(Error('Permission denied'),{name:'NotAllowedError'})
 const data=snapshot44(),raw=await actual44(handle)
 // Choosing a target in the browser picker explicitly permits writing that file.
 bind44(handle,raw,null);auto44=enable;syncFileControls44()
 const ok=await queueWrite44(data,true)
 if(ok&&enable){auto44=true;syncFileControls44();status('File autosave enabled for '+link44.name)}
 }catch(e){status(readableError44(e));setFileStatus44(readableError44(e));syncFileControls44()}
}
async function openLinked44(){
 if(!recovered44())return
 try{
 const [handle]=await window.showOpenFilePicker({types:pickerTypes44,multiple:false})
 const raw=await actual44(handle),m=JSON.parse(raw);if(!validFile(m))throw Error('Invalid architecture file. Current document unchanged.')
 if(link44&&(dirty44||snapshot44()!==link44.lastData)&&!confirm('Open another file? An unsaved browser recovery copy will be kept if storage permits. The old file is not overwritten.'))return
 detach44();commit();model=m;workspace44();clearSelection();setTool('select');render();focusItems(model.items,false)
 bind44(handle,raw,snapshot44());status('Linked '+handle.name+' · edits remain local unless you enable file autosave.')
 }catch(e){status(readableError44(e))}
}
async function setAuto44(on){
 if(!on){clearTimeout(timer44);auto44=false;syncFileControls44();status('File autosave off; browser recovery remains available.');return}
 if(!recovered44()){syncFileControls44();status('Direct file autosave is unsupported. Use browser recovery and Download copy.');return}
 if(!bound44()){await saveAs44(true);return}
 const l=link44
 try{
 if(!await permitted44(l.handle,true))throw Object.assign(Error('Permission denied'),{name:'NotAllowedError'})
 if(link44!==l)return
 auto44=true;syncFileControls44();setFileStatus44(l.name+' · autosave on');await queueWrite44(snapshot44(),true)
 }catch(e){error44(e,l)}
}
function manualSave44(){
 if(bound44()){clearTimeout(timer44);timer44=0;queueWrite44(snapshot44(),true)}
 else download(new Blob([snapshot44()],{type:'application/json'}),fileName44())
}
// Download copy remains independent of Save and Save As.
$('saveDiagram').onclick=manualSave44
const open44=action('Open linked .arch',openLinked44,actions);open44.id='openLinked44'
const as44=action('Save As…',()=>saveAs44(false),actions);as44.id='saveAs44'
const copy44file=action('Download .arch copy',()=>download(new Blob([snapshot44()],{type:'application/json'}),fileName44()),actions);copy44file.id='downloadArch44'
const detachBtn44=action('Unlink file',()=>detach44(),actions);detachBtn44.id='detachFile44'
const row44=document.createElement('label');row44.id='fileToggleRow44';row44.className='fileRow42';row44.innerHTML=icon42('Save .arch')+'<span>File autosave</span><input id="fileAuto44" type="checkbox" aria-label="File autosave">';$('saveDiagram').after(row44);$('fileAuto44').onchange=e=>setAuto44(e.target.checked)
const fs44=document.createElement('div');fs44.id='fileStatus44';fs44.setAttribute('role','status');row44.after(fs44)
$('loadDiagram').after(open44);$('saveDiagram').after(as44);as44.after(copy44file);fs44.after(detachBtn44)
for(const [b,g] of [[open44,'Open .arch'],[as44,'Save .arch'],[copy44file,'Export JSON'],[detachBtn44,'Delete']]){b.classList.add('fileRow42');b.insertAdjacentHTML('afterbegin',icon42(g))}
window.addEventListener('beforeunload',e=>{if(link44&&(dirty44||writing44)&&auto44){e.preventDefault();e.returnValue=''}})
syncFileControls44()

// Architecture workflows: local-first structured drafting, inventory and
// deterministic review. AI proposals are data, not executable instructions.
const baseTypes44=[[/customer|user|person|client|browser/i,'user'],[/gateway|load balancer/i,'gateway'],[/postgres|sql|database|data store/i,'database'],[/archive|storage|bucket/i,'storage'],[/queue|broker|service bus/i,'queue'],[/identity|auth|iam/i,'identity'],[/firewall|waf/i,'firewall'],[/server|worker/i,'server'],[/cluster|kubernetes/i,'cluster'],[/internet/i,'internet'],[/logs|metrics|observability/i,'logs'],[/api/i,'api']]
const knownType44=t=>CATALOG.some(x=>x[0]===t)
function type44(label){const exact=CATALOG.find(x=>x[2].toLowerCase()===label.toLowerCase());return exact?.[0]||baseTypes44.find(([r])=>r.test(label))?.[1]||'service'}
function draftValid44(d){
 if(!d||!Array.isArray(d.names)||!d.names.length||d.names.length>40||d.names.some(n=>typeof n!=='string'||!n.trim()||n.length>60||/[\x00-\x1f]/.test(n))||new Set(d.names.map(n=>n.trim().toLowerCase())).size!==d.names.length)return false
 if(!Array.isArray(d.links)||d.links.length>80||!d.links.every(p=>Array.isArray(p)&&p.length===2&&p[0]!==p[1]&&p.every(i=>Number.isInteger(i)&&i>=0&&i<d.names.length)))return false
 if(d.labels!=null&&(!Array.isArray(d.labels)||d.labels.length!==d.links.length||d.labels.some(s=>typeof s!=='string'||s.length>80||/[\x00-\x1f]/.test(s))))return false
 return true
}
function explicit44(text){
 const names=[],links=[],labels=[]
 function index(n){n=n.trim();if(!n||n.length>60)throw Error('Each component name must be 1–60 characters.');let i=names.findIndex(s=>s.toLowerCase()===n.toLowerCase());if(i<0){i=names.length;names.push(n)}return i}
 for(let row of text.split(/\n/)){
 row=row.trim().replace(/^[-*]\s+/,'');if(!row||row.startsWith('#'))continue
 // Syntax: A -[HTTPS]-> B -> C, or A → B. Repeated names join branches.
 const parts=row.split(/\s*(?:-\[([^\]]{1,80})\]->|->|→)\s*/)
 if(parts.length<3)throw Error('Use one connected path per line, such as Users -> API -> Database. For prose, use Generate with Gemini or choose a starter.')
 let a=index(parts[0])
 for(let i=1;i<parts.length;i+=2){const tag=parts[i]||'',b=index(parts[i+1]||'');if(a!==b&&!links.some(([x,y])=>x===a&&y===b)){links.push([a,b]);labels.push(tag.trim())}a=b}
 }
 const d={names,links,labels};if(!draftValid44(d)||!links.length)throw Error('Enter 2–40 distinct components and up to 80 links.');return d
}
const suggestions44=[
 {rx:/three[- ]tier|3[- ]tier|web app|e-commerce|ecommerce/i,title:'Three-tier web application',paths:'Users -[HTTPS]-> Load balancer -> Web application -> API -> Database\nAPI -> Cache\nAPI -> Logs'},
 {rx:/ci\s*\/\s*cd|delivery pipeline|gitops|deployment pipeline/i,title:'Delivery pipeline',paths:'Git repository -> Build -> Test -> Artifact registry -> Deployment controller -> Kubernetes cluster\nTest -> Test report\nKubernetes cluster -> Monitoring'},
 {rx:/hub\s*(?:and|&|[- ])\s*spoke|hub.spoke/i,title:'Hub and spoke',paths:'Internet -> Application Gateway -> Spoke workload\nSpoke workload -> Hub firewall -> External service\nSpoke workload -> Database\nHub firewall -> Monitoring'},
 {rx:/microservice|event.driven|message queue/i,title:'Event-driven microservices',paths:'Users -[HTTPS]-> API gateway -> Order service -> Order database\nOrder service -> Event queue -> Worker -> Notification service\nWorker -> Monitoring'},
 {rx:/helpdesk|incident|service ?now|aiops/i,title:'Incident operations workflow',paths:'Monitoring -> Event collector -> Correlation service -> Incident\nIncident -> Engineer -> Approval -> Runbook execution -> Recovery verification'}
]
function promptDraft44(text){
 const p=text.trim();if(!p||p.length>2400)throw Error('Enter 1–2,400 characters describing a system or explicit flow.')
 if(/->|→/.test(p))return {...explicit44(p),notes:'Explicit flow: only the components and links you supplied are included.'}
 const found=suggestions44.find(x=>x.rx.test(p))
 if(found)return {...explicit44(found.paths),notes:'Local illustrative starter: '+found.title+'. Assumptions have been added; edit or remove them before applying. For a tailored design, enable Gemini.'}
 return {clarify:true,notes:'I cannot infer an architecture reliably from this prompt offline.',questions:['Who or what starts the flow?','What services or components must be included?','Which data stores, external systems or security boundaries connect them?','Try explicit arrows, for example: Users -> Gateway -> API -> Database.']}
}
function pageDraft44(name,data){
 if(!draftValid44(data))throw Error('Invalid architecture draft. Nothing changed.')
 const {names,links}=data,levels=names.map(()=>0),pending=new Set(names.keys())
 while(pending.size){
 let i=[...pending].find(j=>!links.some(([a,b])=>b===j&&pending.has(a)))??[...pending][0];pending.delete(i)
 for(const [a,b] of links)if(a===i&&pending.has(b))levels[b]=Math.max(levels[b],levels[a]+1)
 }
 const cols=[];names.forEach((_,i)=>{let c=levels[i];while((cols[c]?.length||0)>=10)c++;(cols[c]??=[]).push(i)})
 const board={version:7,name,items:[],edges:[]},ids=names.map(()=>uid())
 cols.forEach((col,c)=>col.forEach((i,j)=>{
 const type=type44(names[i]),n={id:ids[i],kind:'node',iconOnly:true,label:names[i],type,x:150+(c%9)*250,y:130+j*170+900*Math.floor(c/9),width:164,height:94,z:10,stroke:['#8099df','#8d79df','#39b59d','#d69952'][c%4],fill:'#ffffff',environment:'Production',layer:/database|queue|storage/.test(type)?'Data':/identity|firewall/.test(type)?'Security':'Architecture'}
 board.items.push(n)
 }))
 links.forEach(([a,b],i)=>board.edges.push({id:uid(),from:ids[a],to:ids[b],type:'elbow',fromPort:'right',toPort:'left',style:'solid',width:2,color:'#8391aa',startMarker:'none',endMarker:'arrow',label:data.labels?.[i]||''}))
 return board
}
const replaceDraft44=action('Replace current page',()=>{},dialog);replaceDraft44.id='replaceDraft44';replaceDraft44.hidden=true
const draftGrid44=document.createElement('div');draftGrid44.id='draftGrid44';draftGrid44.hidden=true;result.after(draftGrid44)
let proposed44=null
function resetDraft44(){proposed44=null;replaceDraft44.hidden=true;draftGrid44.hidden=true;draftGrid44.replaceChildren()}
function showDraft44(d){
 if(d.clarify){result.textContent=[d.notes,...(d.questions||[]).map(q=>'• '+q)].join('\n');return}
 if(!draftValid44(d))throw Error('Invalid draft. Board unchanged.')
 proposed44=structuredClone(d);result.textContent=(d.notes||'Draft architecture. Review before applying.')+'\n\n'+d.names.length+' components • '+d.links.length+' links'
 draftGrid44.hidden=false;draftGrid44.replaceChildren()
 const list=document.createElement('ol');list.className='draftLinks44'
 for(const [i,[a,b]] of d.links.entries()){const row=document.createElement('li');row.textContent=d.names[a]+' → '+d.names[b]+(d.labels?.[i]?' · '+d.labels[i]:'');list.append(row)}
 draftGrid44.append(list);$('apply').hidden=false;replaceDraft44.hidden=false
 $('apply').onclick=()=>{if(!proposed44)return;try{const page=pageDraft44('Assistant draft',proposed44);newPage(false,page);dialog.close();status('Editable draft added as a new page.')}catch(e){result.textContent=e.message}}
 replaceDraft44.onclick=()=>{if(!proposed44||!confirm('Replace this page with the validated draft? Undo is available.'))return;const page=pageDraft44('Assistant draft',proposed44),old=model;commit();model={...page,pageId:old.pageId,pages:old.pages||[],workspace44:workspace44()};clearSelection();render();focusItems(model.items,false);dialog.close()}
}
$('apply').textContent='Create editable page'
const starterPick44=document.createElement('select');starterPick44.id='promptStarter44';starterPick44.setAttribute('aria-label','AI starter')
 starterPick44.add(new Option('Choose a local starter…',''));for(const [i,d] of suggestions44.entries())starterPick44.add(new Option(d.title,i))
 promptBox.before(starterPick44);starterPick44.onchange=()=>{if(starterPick44.value==='')return;promptBox.value=suggestions44[+starterPick44.value].paths;promptBox.oninput();starterPick44.value=''}
$('local').onclick=()=>{invalidate();resetDraft44();try{showDraft44(promptDraft44(promptBox.value))}catch(e){result.textContent=e.message}}
const invalidOld44=promptBox.oninput;promptBox.oninput=()=>{cancelExternal44();invalidOld44();resetDraft44();resetVerification44()}
const oldClose44=dialog.onclose;dialog.onclose=()=>{cancelExternal44();oldClose44();resetDraft44();resetVerification44()}
const oldAssist44=$('assist').onclick;$('assist').onclick=()=>{resetDraft44();oldAssist44()}
const generate44=action('Generate with Gemini',()=>external44('generate'),$('suggest').parentElement);generate44.id='generate44';$('suggest').before(generate44)
$('suggest').onclick=()=>external44('suggest');$('audit').onclick=()=>external44('review')
const verifyBox44=document.createElement('div');verifyBox44.id='verify44';generate44.before(verifyBox44)
const verifyBtn44=action('Verify for AI request',()=>turnstile44(),verifyBox44);verifyBtn44.id='verifyBtn44'
const widgetDiv44=document.createElement('div');widgetDiv44.id='widget44';verifyBox44.append(widgetDiv44)
const verifyNote44=document.createElement('small');verifyNote44.id='verifyNote44';verifyBox44.append(verifyNote44)
let token44='',widget44=null,loadingWidget44=false,busy44=false,verifyEpoch44=0,requestController44=null
function cancelExternal44(){if(requestController44){generation++;requestController44.abort();requestController44=null}}
function turnstile44(){
 const sk=window.studioTurnstileSiteKey
 if(!sk||!window.studioWorker){verifyNote44.textContent='Gemini is not configured. Local drafting is available.';return}
 if(busy44||loadingWidget44)return
 resetVerification44();const epoch=++verifyEpoch44;verifyNote44.textContent='Waiting for verification…'
 const render=()=>{if(epoch!==verifyEpoch44||!dialog.open)return;try{
 widget44=window.turnstile.render(widgetDiv44,{sitekey:sk,action:'architecture-ai',size:innerWidth<430?'compact':'normal',callback:t=>{if(epoch!==verifyEpoch44)return;token44=t;verifyNote44.textContent='✓ Verified for one AI request.'},'expired-callback':()=>{if(epoch!==verifyEpoch44)return;token44='';verifyNote44.textContent='Verification expired. Retry.'},'error-callback':()=>{if(epoch!==verifyEpoch44)return;token44='';verifyNote44.textContent='Verification failed. Local drafting is available.'}})
 }catch{verifyNote44.textContent='Verification unavailable.'}}
 if(window.turnstile){render();return}
 loadingWidget44=true;verifyNote44.textContent='Loading Cloudflare verification…';const s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.async=true;s.defer=true;s.onload=()=>{loadingWidget44=false;render()};s.onerror=()=>{loadingWidget44=false;s.remove();if(epoch===verifyEpoch44)verifyNote44.textContent='Verification unavailable. Local drafting is available.'};document.head.append(s)
}
function resetVerification44(){
 verifyEpoch44++;token44=''
 if(widget44!==null&&window.turnstile){try{if(typeof window.turnstile.remove==='function')window.turnstile.remove(widget44);else window.turnstile.reset(widget44)}catch{}}
 widget44=null;widgetDiv44.replaceChildren()
 verifyNote44.textContent=window.studioWorker&&window.studioTurnstileSiteKey?'Verify once for each AI request.':'Gemini is not configured. Local drafting is available.'
}
function maybeSecret44(text){return /(?:AIza[\w-]{25,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:password|api[_ -]?key|token|secret)\s*[:=]\s*[^\s,]{8,})/i.test(text)}
async function external44(mode){
 if(busy44)return;resetDraft44();if(!$('consent').checked){invalidate();result.textContent='Confirm external processing for this request first.';return}
 const url=window.studioWorker
 if(!url||!/^https:\/\//.test(url)){invalidate();result.textContent='Gemini is disabled. Use local preview until the release Worker is configured.';return}
 if(!window.studioTurnstileSiteKey||!token44){result.textContent='Verify once using the Cloudflare verification control before sending the request.';return}
 const token=token44;token44='';invalidate();const request=generation;busy44=true;const controller=new AbortController();requestController44=controller;const requestTimeout=setTimeout(()=>controller.abort(),28000);verifyNote44.textContent='Verification consumed by this request.';for(const b of [generate44,$('suggest'),$('audit')])b.disabled=true
 try{
 let data={mode,token,eligible:true}
 if(mode==='generate'){const prompt=promptBox.value.trim();if(!prompt||prompt.length>2400)throw Error('Enter a prompt of 1–2,400 characters.');if(maybeSecret44(prompt))throw Error('Remove credentials or secrets before requesting AI.');data.prompt=prompt}
 else if(mode==='suggest'){const d=explicit44(promptBox.value);data.names=d.names;data.links=d.links}
 else{const nodes=model.items.filter(n=>['node','shape','image','text'].includes(n.kind));const seen=new Map();data.names=nodes.map(n=>{let name=(n.label||n.text||n.kind).slice(0,54),i=(seen.get(name.toLowerCase())||0)+1;seen.set(name.toLowerCase(),i);return i===1?name:name+' ['+i+']'});data.links=model.edges.filter(e=>nodes.some(n=>n.id===e.from)&&nodes.some(n=>n.id===e.to)).map(e=>[nodes.findIndex(n=>n.id===e.from),nodes.findIndex(n=>n.id===e.to)])}
 if(data.names&&(!draftValid44({names:data.names,links:data.links})||maybeSecret44(data.names.join(' '))))throw Error('Use up to 40 unique component labels and 80 links; remove credentials.')
 result.textContent='Waiting for Gemini…'
 const res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:controller.signal,redirect:'error',credentials:'omit',referrerPolicy:'no-referrer'})
 if(!res.ok){let code='';try{code=(await res.json()).error||''}catch{}
 const messages={region_unavailable:'Gemini is not available in your current region. Use local drafting.',ai_disabled:'Gemini is disabled on the configured Worker.',verification_failed:'Verification failed. Verify again before retrying.',invalid_prompt:'Revise your prompt and remove credentials or personal information.',invalid_graph:'Use a supported graph with unique labels and up to 80 connections.',invalid_output:'Gemini returned an unvalidated draft. Your board is unchanged.',quota_unavailable:'AI quota reached. Local drafting is still available.',provider_unavailable:'Gemini provider is unavailable or its quota is exhausted.'}
 throw Error(messages[code]||(res.status===429?'AI quota reached. Local drafting is still available.':res.status===403?'Verification failed. Retry before requesting AI.':'Gemini is unavailable. Use local drafting.'))}
 const out=await res.json();if(request!==generation||!dialog.open)return
 if(typeof out.notes!=='string'||out.notes.length>2400)throw Error('Invalid response; board unchanged.')
 if(mode==='review'){result.textContent=out.notes;return}
 if(out.status==='clarify'){if(!Array.isArray(out.questions)||out.questions.length>6||out.questions.some(q=>typeof q!=='string'||q.length>200))throw Error('Invalid guidance.');showDraft44({clarify:true,notes:out.notes,questions:out.questions});return}
 if(out.status!=='draft'||!draftValid44(out))throw Error('Invalid AI diagram; no changes made.')
 showDraft44(out)
 }catch(e){if(request===generation)result.textContent=controller.signal.aborted?'AI request timed out. Local drafting is available.':e.message}
 finally{clearTimeout(requestTimeout);if(requestController44===controller)requestController44=null;busy44=false;for(const b of [generate44,$('suggest'),$('audit')])b.disabled=false;resetVerification44()}
}

function components44(){return model.items.filter(n=>['node','shape','image','text'].includes(n.kind)&&visible(n))}
function selectFocus44(n){desk.close();setTool('select');selectItem(n.id);focusItems([n],false)}
function csv44(rows){
 const escCell=v=>{let s=String(v??'');if(/^[\s]*[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
 return rows.map(r=>r.map(escCell).join(',')).join('\r\n')
}
function inventory44(){
 sheet('Component inventory','<p>Search and inspect metadata for the visible components on this page. Costs are user-provided estimates, not cloud pricing.</p><input id="inventoryFind44" placeholder="Search name, owner, zone, type or tag" aria-label="Search inventory"><select id="inventoryStatus44" aria-label="Review status"><option value="">All review statuses</option><option>Draft</option><option>Changes requested</option><option>Approved</option></select><div id="inventoryRows44"></div>')
 let visibleRows=[]
 const renderRows=()=>{
 const q=$('inventoryFind44').value.toLowerCase(),st=$('inventoryStatus44').value,root=$('inventoryRows44')
 visibleRows=components44().filter(n=>[n.label,n.text,n.type,n.owner,n.zone,n.tag,n.environment].some(v=>String(v||'').toLowerCase().includes(q))&&(!st||(n.approval||'Draft')===st));root.replaceChildren()
 const summary=document.createElement('p');summary.textContent=visibleRows.length+' matching components';root.append(summary)
 for(const n of visibleRows){
 const card=document.createElement('section');card.className='inventoryCard44'
 const h=document.createElement('strong');h.textContent=n.label||n.text||n.kind;const info=document.createElement('p');info.textContent=[n.owner||'Owner unassigned',n.zone||'Zone unspecified',n.environment||'Environment unspecified',n.approval||'Draft'].join(' · ')
 card.append(h,info);action('Focus',()=>selectFocus44(n),card);action('Edit metadata',()=>record(n),card);root.append(card)
 }
 if(!visibleRows.length)root.append('No components match. Change the filters.')
 }
 $('inventoryFind44').oninput=$('inventoryStatus44').onchange=renderRows;renderRows()
 action('Export filtered CSV',()=>sendFile(csv44([['Component','Type','Owner','Zone','Environment','Status','Tag','Copies','Monthly estimate USD'],...visibleRows.map(n=>[n.label||n.text,n.type||n.kind,n.owner,n.zone,n.environment,n.approval||'Draft',n.tag,n.copies||1,n.cost==null?'':Number(n.cost)*(n.copies||1)])]),'component-inventory.csv','text/csv;charset=utf-8'))
}
function reviewFindings44(){
 const a=components44(),ids=new Set(a.map(n=>n.id)),edges=model.edges.filter(e=>e.from&&e.to&&shown(e)&&ids.has(e.from)&&ids.has(e.to)),findings=[]
 const add=(level,n,text)=>findings.push({level,id:n?.id,text})
 const labels=new Map()
 for(const n of a){
 const name=n.label||n.text||n.kind,incident=edges.filter(e=>e.from===n.id||e.to===n.id)
 if(!incident.length)add('Review',n,name+': no mapped connections.')
 if(!n.owner)add('Info',n,name+': owner not assigned.')
 if(!n.zone)add('Info',n,name+': trust zone not assigned.')
 if(n.copies===1&&incident.some(e=>e.to===n.id)&&incident.some(e=>e.from===n.id))add('Review',n,name+': one declared copy; verify failover requirements.')
 const k=name.toLowerCase().trim();if(labels.has(k))add('Info',n,name+': duplicate label; clarify when useful.');else labels.set(k,n.id)
 }
 for(const e of model.edges.filter(e=>e.from&&e.to)){if(!getItem(e.from)||!getItem(e.to))add('Error',null,'Connector has a missing endpoint.')}
 for(const e of edges){
 const from=getItem(e.from),to=getItem(e.to);if(from.zone&&to.zone&&from.zone!==to.zone&&!/tls|https|ssh|vpn|mtls/i.test(e.label||''))add('Review',from,(from.label||from.kind)+' → '+(to.label||to.kind)+': cross-zone link; verify encryption and policy. A label alone is not proof.')
 }
 return findings
}
function validation44(){
 const findings=reviewFindings44(),root=$('validationResults');root.replaceChildren()
 if(!findings.length){const p=document.createElement('p');p.className='finding ok';p.textContent='No issues flagged by local heuristics; this is not a compliance certification.';root.append(p)}
 else for(const f of findings.slice(0,150)){const p=document.createElement('div');p.className='finding finding44 '+f.level.toLowerCase();p.textContent=f.level+' · '+f.text;root.append(p)}
 status(findings.length+' local review findings. Verify against actual requirements and deployment.')
}
$('validateDiagram').onclick=validation44
function reviewDashboard44(){
 const findings=reviewFindings44()
 sheet('Architecture review','<p>Local design heuristics only. Findings are prompts to investigate, not proof of vulnerability, compliance or service health.</p><select id="severity44" aria-label="Finding level"><option value="">All levels</option><option>Error</option><option>Review</option><option>Info</option></select><div id="findings44"></div>')
 const refresh=()=>{const level=$('severity44').value,r=$('findings44');r.replaceChildren()
 const rows=findings.filter(f=>!level||f.level===level);const text=document.createElement('p');text.textContent=rows.length+' findings';r.append(text)
 for(const f of rows){const card=document.createElement('section');card.className='inventoryCard44 '+f.level.toLowerCase();const p=document.createElement('p');p.textContent=f.level+' · '+f.text;card.append(p);const n=getItem(f.id);if(n)action('Focus component',()=>selectFocus44(n),card);r.append(card)}}
 $('severity44').onchange=refresh;refresh()
 action('Export review',()=>sendFile('# Architecture review\n\nLocal heuristics; verify manually.\n'+findings.map(f=>'- '+f.level+': '+f.text).join('\n'),'architecture-review.md'))
}
function reachable44(id,reverse=false){
 const ids=new Set([id]),queue=[id],edges=model.edges.filter(e=>e.from&&e.to&&shown(e));while(queue.length){const n=queue.shift();for(const e of edges)if((reverse?e.to:e.from)===n){const q=reverse?e.from:e.to;if(!ids.has(q)){ids.add(q);queue.push(q)}}}ids.delete(id);return [...ids]
}
function dependencies44(){
 const ns=components44()
 sheet('Dependency explorer','<p>Shows mapped upstream and downstream reachability on this page, not measured runtime dependencies.</p><select id="dependencyNode44" aria-label="Dependency component"></select><div id="depRows44"></div>')
 const sel=$('dependencyNode44');for(const n of ns)sel.add(new Option(n.label||n.text||n.kind,n.id));if(chosen()&&ns.some(n=>n.id===chosen().id))sel.value=chosen().id
 const redraw=()=>{const root=$('depRows44');root.replaceChildren();for(const [label,reverse] of [['Upstream',true],['Downstream',false]]){
 const list=reachable44(sel.value,reverse),h=document.createElement('h3');h.textContent=label+' ('+list.length+')';root.append(h)
 for(const id of list){const n=getItem(id);if(n)action(n.label||n.kind,()=>selectFocus44(n),root)}
 if(!list.length)root.append('No mapped components.')}
 }
 sel.onchange=redraw;redraw()
}
const bench44=$('studio').onclick
$('studio').onclick=()=>{bench44();const group=document.createElement('section'),h=document.createElement('h2');h.textContent='Architecture workflows';group.append(h);for(const [name,fn] of [['Component inventory',inventory44],['Architecture validation',reviewDashboard44],['Dependencies',dependencies44],['Privacy & saving',privacy44]])action(name,fn,group);content.prepend(group)}
function exportExtent44(e){
 const out=[...(e.points||[]),...(e.waypoints||[]),...(e.controls||[])].map(([x,y])=>({x,y,width:1,height:1}))
 const el=edgesEl.querySelector('.edge[data-edge-id="'+CSS.escape(e.id)+'"]')
 if(el){const b=el.getBBox();out.push({x:b.x,y:b.y,width:b.width||1,height:b.height||1})}
 if(e.label&&e.from){const [x,y]=edgeLabelPos(e);out.push({x:x-Math.min(500,e.label.length*4),y:y-20,width:Math.min(1000,e.label.length*8),height:25})}
 return out
}

function privacy44(){sheet('Privacy and saving','<p>Diagrams are held in browser recovery storage by default. Local files are read or written only after you choose them. File linking lasts for this browser session. GitHub Pages does not automatically sync local diagrams between devices.</p><p>Optional Gemini uses the configured Cloudflare Worker only after you authorize each request. Cloudflare verifies one-use tokens and applies request limits. Google receives the permitted prompt or graph labels and links; unpaid API content may be reviewed and used for service improvement. Do not send credentials, personal data or confidential diagrams. AI is disabled by default; the editor works locally without it.</p><p>For public releases, AI is restricted to configured supported regions and professional use by adults. <a href="https://ai.google.dev/gemini-api/terms" target="_blank" rel="noopener noreferrer">Google API terms</a> · <a href="https://developer.chrome.com/docs/capabilities/web-apis/file-system-access/" target="_blank" rel="noopener noreferrer">Local file permissions</a>.</p>')}

// Page-local editable motion sequences. No executable content is stored in a board.
// The timeline drives purely visual overlays; connector geometry remains editable.
const edgeEffects45=['Pulse','Dashes','Trace','Reveal','Comet'],nodeEffects45=['Pulse','Glow','Float']
let player45={page:null,active:false,running:false,time:0,last:0,raf:0,rate:1,loop:true,overlays:new Map(),animatedNodes:new Set()}
function validTimeline45(m){
 if(m.timelineLoop45!=null&&typeof m.timelineLoop45!=='boolean')return false
 if(m.timelineRate45!=null&&![.5,1,1.5,2].includes(m.timelineRate45))return false
 if(m.timeline45==null)return true
 if(!Array.isArray(m.timeline45)||m.timeline45.length>48)return false
 const stepIds=new Set()
 for(const s of m.timeline45){
 if(!s||typeof s!=='object'||Array.isArray(s)||typeof s.id!=='string'||!/^[-\w]{1,100}$/.test(s.id)||stepIds.has(s.id)||typeof s.label!=='string'||s.label.length>80||/[\x00-\x1f]/.test(s.label))return false
 stepIds.add(s.id)
 if(!['edge','node'].includes(s.kind)||!(s.kind==='edge'?edgeEffects45:nodeEffects45).includes(s.effect)||typeof s.color!=='string'||!/^#[a-f0-9]{6}$/i.test(s.color)||typeof s.reverse!=='boolean')return false
 if(!Number.isFinite(s.duration)||s.duration<.25||s.duration>30||!Number.isFinite(s.gap)||s.gap<0||s.gap>10||!Array.isArray(s.ids)||!s.ids.length||s.ids.length>40||new Set(s.ids).size!==s.ids.length||s.ids.some(id=>typeof id!=='string'||!/^[-\w]{1,100}$/.test(id)))return false
 }
 return true
}
function timelineSteps45(){return Array.isArray(model.timeline45)?model.timeline45:[]}
function tidyTimeline45(){
 if(!model.timeline45)return
 const e=new Set(model.edges.filter(x=>x.from&&x.to||independentArrow52(x)).map(x=>x.id)),n=new Set(model.items.filter(x=>x.kind!=='frame').map(x=>x.id))
 model.timeline45=model.timeline45.map(s=>({...s,ids:s.ids.filter(id=>(s.kind==='edge'?e:n).has(id))})).filter(s=>s.ids.length)
}
function schedule45(steps=timelineSteps45()){
 let t=0;return steps.map(s=>{t+=s.gap;const row={...s,start:t,end:t+s.duration};t+=s.duration;return row})
}
function total45(rows=schedule45()){return rows.at(-1)?.end||0}
function targetLabel45(id,kind){
 if(kind==='edge'){const e=getEdge(id);return e?independentArrow52(e)?'Independent arrow'+(e.label?' - '+e.label:''):(getItem(e.from)?.label||'Source')+' → '+(getItem(e.to)?.label||'Target')+(e.label?' · '+e.label:''):'Removed connector'}
 const n=getItem(id);return n?.label||n?.text||n?.kind||'Removed item'
}
function defaultStep45(kind,ids,options={}){
 return {id:uid(),label:String(options.label||((kind==='edge'?'Flow ':'Motion ')+(timelineSteps45().length+1))).slice(0,80),kind,ids:[...new Set(ids)].slice(0,40),effect:(kind==='edge'?edgeEffects45:nodeEffects45).includes(options.effect)?options.effect:'Pulse',duration:clamp(+options.duration||3,.25,30),gap:clamp(+options.gap||0,0,10),color:/^#[a-f0-9]{6}$/i.test(options.color||'')?options.color:'#20cda8',reverse:!!options.reverse}
}
function addStep45(kind,ids,options={}){
 if(!ids.length||timelineSteps45().length>=48){status('Select valid targets or keep the sequence under 48 steps.');return false}
 commit();model.timeline45??=[];model.timeline45.push(defaultStep45(kind,ids,options));render();return true
}
function selectedMotionIds45(kind){
 if(kind==='edge')return model.edges.filter(e=>(e.from&&e.to||independentArrow52(e))&&!locked41(e)&&shown(e)&&(e.id===selectedEdge||selected.has(e.from)&&selected.has(e.to))).map(e=>e.id)
 return targets4().filter(n=>n.kind!=='frame'&&!locked41(n)&&visible(n)).map(n=>n.id)
}
function applyStepFromSelection45(){
 const edges=selectedMotionIds45('edge'),nodes=selectedMotionIds45('node')
 if(edges.length){if(addStep45('edge',edges))timelineEditor45()}
 else if(nodes.length){if(addStep45('node',nodes))timelineEditor45()}
 else timelineEditor45()
}
function timelineEditor45(editId=null){
 tidyTimeline45();const previous=timelineSteps45().find(s=>s.id===editId)
 sheet('Motion timeline','<p>Build a sequence of flow and icon effects. Add steps, adjust duration and color, then preview or export. Motion illustrates the diagram; it does not send network traffic.</p><div id="timelineSummary45"></div><div id="timelineRows45"></div><section id="timelineForm45"></section>')
 const root=$('timelineRows45'),summary=$('timelineSummary45'),rows=schedule45()
 summary.className='timelineSummary45'
 function lab(text,ctl){const l=document.createElement('label');l.append(document.createTextNode(text),ctl);return l}
 const loop=document.createElement('input');loop.type='checkbox';loop.checked=model.timelineLoop45!==false;loop.setAttribute('aria-label','Loop timeline')
 loop.onchange=()=>{commit();model.timelineLoop45=loop.checked;save()}
 const rate=document.createElement('select');rate.setAttribute('aria-label','Timeline playback speed');for(const v of [.5,1,1.5,2])rate.add(new Option(v+'×',v));rate.value=model.timelineRate45||1;rate.onchange=()=>{commit();model.timelineRate45=+rate.value;save()}
 const duration=document.createElement('strong');duration.textContent=rows.length+' steps · '+total45(rows).toFixed(1)+'s'
 summary.append(duration,lab('Loop',loop),lab('Speed',rate))
 const preview=action('Preview timeline',()=>{desk.close();startTimeline45(true)},summary);preview.disabled=!rows.length
 const exp=action('Export animated SVG',()=>downloadAnimated45('svg'),summary);exp.disabled=!rows.length
 if(!rows.length){const p=document.createElement('p');p.textContent='No steps yet. Choose a connector or icon below to create one.';root.append(p)}
 for(const [i,s] of rows.entries()){
 const card=document.createElement('section');card.className='timelineRow45';const title=document.createElement('strong'),info=document.createElement('p'),sw=document.createElement('span')
 title.textContent=(i+1)+'. '+s.label;sw.className='motionSwatch45';sw.style.background=s.color;title.prepend(sw)
 info.textContent=s.effect+' · '+s.ids.length+' '+(s.kind==='edge'?'link(s)':'element(s)')+' · '+s.duration+'s'+(s.gap?' · '+s.gap+'s gap':'')+' · '+s.start.toFixed(1)+'s start'
 card.append(title,info);const buttons=document.createElement('div');buttons.className='timelineRowActions45'
 action('Edit',()=>timelineEditor45(s.id),buttons).setAttribute('aria-label','Edit step '+(i+1))
 for(const [label,offset] of [['Up',-1],['Down',1]]){
 const b=action(label,()=>{commit();const a=model.timeline45;const [v]=a.splice(i,1);a.splice(i+offset,0,v);render();timelineEditor45(s.id)},buttons);b.disabled=i+offset<0||i+offset>=rows.length;b.setAttribute('aria-label',label+' step '+(i+1))
 }
 action('Remove',()=>{commit();model.timeline45=model.timeline45.filter(q=>q.id!==s.id);render();timelineEditor45()},buttons).setAttribute('aria-label','Remove step '+(i+1))
 card.append(buttons);root.append(card)
 }
 const form=$('timelineForm45');form.className='timelineForm45';const h=document.createElement('h3');h.textContent=previous?'Edit step':'Add a step';form.append(h)
 const fields={}
 for(const [id,title,type,init,min,max,step] of [['label','Step name','text',previous?.label||''],['duration','Duration (seconds)','number',previous?.duration||3,.25,30,.25],['gap','Gap before step (seconds)','number',previous?.gap||0,0,10,.25],['color','Motion color','color',previous?.color||'#20cda8']]){
 const inp=document.createElement('input');inp.type=type;inp.value=init;inp.id='timeline-'+id;if(min!=null){inp.min=min;inp.max=max;inp.step=step}if(id==='label')inp.maxLength=80;inp.setAttribute('aria-label',title);form.append(lab(title,inp));fields[id]=inp
 }
 const kind=document.createElement('select');kind.setAttribute('aria-label','Step target type');kind.add(new Option('Connectors','edge'));kind.add(new Option('Icons and objects','node'));kind.value=previous?.kind|| (selectedEdge||selectedMotionIds45('edge').length?'edge':'node')
 const effect=document.createElement('select');effect.setAttribute('aria-label','Step effect')
 const reverse=document.createElement('input');reverse.type='checkbox';reverse.checked=!!previous?.reverse;reverse.setAttribute('aria-label','Reverse flow')
 form.append(lab('Target type',kind),lab('Effect',effect),lab('Reverse flow',reverse))
 const search=document.createElement('input');search.placeholder='Search targets';search.setAttribute('aria-label','Search motion targets');const box=document.createElement('div');box.className='timelineTargets45'
 form.append(search,box)
 let checked=new Set(previous?.ids||selectedMotionIds45(kind.value))
 function setEffects(){const choices=kind.value==='edge'?edgeEffects45:nodeEffects45;effect.replaceChildren(...choices.map(v=>new Option(v,v)));if(previous?.kind===kind.value&&choices.includes(previous.effect))effect.value=previous.effect;reverse.disabled=kind.value!=='edge'}
 function targets(){
 box.replaceChildren();const q=search.value.trim().toLowerCase(),available=kind.value==='edge'?model.edges.filter(e=>(e.from&&e.to||independentArrow52(e))&&shown(e)&&!locked41(e)):model.items.filter(n=>n.kind!=='frame'&&visible(n)&&!locked41(n))
 for(const o of available.filter(o=>targetLabel45(o.id,kind.value).toLowerCase().includes(q))){
 const input=document.createElement('input');input.type='checkbox';input.value=o.id;input.checked=checked.has(o.id);const name=targetLabel45(o.id,kind.value)
 input.setAttribute('aria-label','Target '+name);input.onchange=()=>{if(input.checked){if(checked.size>=40){input.checked=false;status('Choose at most 40 targets.');return}checked.add(o.id)}else checked.delete(o.id)};box.append(lab(name,input))
 }
 if(!box.children.length)box.textContent='No available targets.'
 }
 kind.onchange=()=>{checked=new Set(selectedMotionIds45(kind.value));setEffects();targets()};search.oninput=targets;setEffects();targets()
 action(previous?'Save step':'Add step',()=>{
 const ids=[...checked],validSet=new Set(kind.value==='edge'?model.edges.filter(e=>(e.from&&e.to||independentArrow52(e))&&!locked41(e)&&shown(e)).map(e=>e.id):model.items.filter(n=>n.kind!=='frame'&&!locked41(n)&&visible(n)).map(n=>n.id))
 const choices=ids.filter(id=>validSet.has(id));if(!choices.length){status('Choose one or more visible, editable targets.');return}
 const s=defaultStep45(kind.value,choices,{label:fields.label.value,effect:effect.value,color:fields.color.value,duration:fields.duration.value,gap:fields.gap.value,reverse:reverse.checked})
 if(previous){commit();s.id=previous.id;model.timeline45=model.timeline45.map(n=>n.id===s.id?s:n);render()}
 else{if(timelineSteps45().length>=48){status('Maximum 48 steps.');return}commit();model.timeline45??=[];model.timeline45.push(s);render()}
 timelineEditor45()
 },form)
 if(previous)action('Cancel edit',()=>timelineEditor45(),form)
}
const ns45='http://www.w3.org/2000/svg'
function overlay45(e,s){
 const base=edgesEl.querySelector('.edge[data-edge-id="'+CSS.escape(e.id)+'"]');if(!base)return null
 let path=player45.overlays.get(e.id)
 if(!path?.isConnected){
 path=document.createElementNS(ns45,'path');path.classList.add('timelineStroke45');path.dataset.edgeId=e.id
 for(const [k,v] of Object.entries({fill:'none','stroke-linecap':'round','stroke-linejoin':'round',pathLength:'100','pointer-events':'none'}))path.setAttribute(k,v)
 base.after(path);player45.overlays.set(e.id,path)
 }
 path.setAttribute('d',base.getAttribute('d'));path.setAttribute('stroke',s.color);path.setAttribute('stroke-width',String((+e.width||2)+2.2));path.style.color=s.color
 return path
}
function flowValues45(effect,p,reversed=false,reduced=false){
 const t=clamp(p,0,1),sign=reversed?-1:1,forward=sign*(100-100*t)
 if(reduced)return {dash:'100 100',offset:0,alpha:.55}
 if(effect==='Dashes')return {dash:'6 8',offset:sign*(-100*t),alpha:.95}
 if(effect==='Trace')return {dash:'100 100',offset:forward,alpha:1}
 if(effect==='Reveal')return {dash:'100 100',offset:sign*(100-200*t),alpha:1}
 if(effect==='Comet')return {dash:'7 93',offset:forward,alpha:Math.max(.15,Math.sin(Math.PI*t))}
 return {dash:'2.5 97.5',offset:forward,alpha:1}
}
function clearVisual45(){
 for(const el of player45.overlays.values())el.remove();player45.overlays.clear()
 for(const el of player45.animatedNodes){el.classList.remove('timelineNode45');for(const k of ['--timeline-scale','--timeline-y','--timeline-glow','--timeline-color'])el.style.removeProperty(k)}
 player45.animatedNodes.clear()
}
function paintTimeline45(){
 if(!player45.active)return
 if(player45.page!==model.pageId){stopTimeline45();return}
 const rows=schedule45(),total=total45(rows);if(!total){stopTimeline45();return}const active=rows.find(s=>player45.time>=s.start&&player45.time<s.end)
 const keep=new Set(),keepNodes=new Set()
 for(const el of player45.animatedNodes)if(!el.isConnected)player45.animatedNodes.delete(el)
 const reduced=motion.matches
 if(active){
 const p=(player45.time-active.start)/active.duration
 for(const id of active.ids){
 if(active.kind==='edge'){
 const e=getEdge(id);if(!e||!shown(e))continue;const path=overlay45(e,active);if(!path)continue
 const v=flowValues45(active.effect,p,active.reverse,reduced);path.setAttribute('stroke-dasharray',v.dash);path.setAttribute('stroke-dashoffset',String(v.offset));path.style.opacity=String(v.alpha);keep.add(id)
 }else{
 const n=getItem(id);if(!n||!visible(n))continue
 const el=document.querySelector('[data-id="'+CSS.escape(id)+'"]');if(!el)continue
 const wave=reduced?0:Math.sin(p*Math.PI*2),rise=reduced?0:Math.sin(p*Math.PI)
 el.classList.add('timelineNode45');el.style.setProperty('--timeline-scale',String(active.effect==='Pulse'?1+.055*rise:1));el.style.setProperty('--timeline-y',active.effect==='Float'?(-5*rise)+'px':'0px');el.style.setProperty('--timeline-glow',active.effect==='Glow'||reduced?String(4+6*Math.max(0,wave))+'px':'0px');el.style.setProperty('--timeline-color',active.color);player45.animatedNodes.add(el);keepNodes.add(el)
 }
 }
 }
 for(const [id,el] of player45.overlays)if(!keep.has(id)){el.remove();player45.overlays.delete(id)}
 for(const el of player45.animatedNodes)if(!keepNodes.has(el)){el.classList.remove('timelineNode45');for(const k of ['--timeline-scale','--timeline-y','--timeline-glow','--timeline-color'])el.style.removeProperty(k);player45.animatedNodes.delete(el)}
 $('timelineScrub45').max=total;$('timelineScrub45').value=player45.time
 $('timelineTime45').textContent=player45.time.toFixed(1)+' / '+total.toFixed(1)+'s'
 const stepLabel=active?active.label:(player45.time>=total?'Sequence complete':'Waiting for next step')
 $('timelineStep45').textContent=stepLabel;$('timelinePlay45').textContent=player45.running?'Pause':'Play'
}
function tick45(now){
 if(!player45.running)return
 if(!player45.last)player45.last=now
 const delta=Math.min(.15,(now-player45.last)/1000)*player45.rate;player45.last=now
 const total=total45();if(!total){stopTimeline45();return}
 player45.time+=delta
 if(player45.time>=total){
 if(player45.loop)player45.time%=total
 else{player45.time=total;player45.running=false;paintTimeline45();return}
 }
 paintTimeline45();player45.raf=requestAnimationFrame(tick45)
}
function startTimeline45(reset=false){
 if(!timelineSteps45().length){status('Add a motion step first.');return}
 if(reset||!player45.active||player45.page!==model.pageId||player45.time>=total45()){
 clearVisual45();player45.page=model.pageId;player45.time=0
 }
 player45.active=true;player45.rate=model.timelineRate45||1;player45.loop=model.timelineLoop45!==false
 player45.running=!prefs.pause&&!motion.matches;player45.last=0;document.body.classList.add('timeline-active45');$('timelineDock45').hidden=false
 cancelAnimationFrame(player45.raf);paintTimeline45()
 if(player45.running)player45.raf=requestAnimationFrame(tick45)
 else if(motion.matches)status('Reduced motion: use the scrubber to inspect steps.')
}
function pauseTimeline45(){player45.running=false;cancelAnimationFrame(player45.raf);paintTimeline45()}
function stopTimeline45(){
 player45.running=false;player45.active=false;cancelAnimationFrame(player45.raf);player45.time=0;clearVisual45();document.body.classList.remove('timeline-active45');$('timelineDock45').hidden=true
}
function syncMotionPause45(){
 for(const path of document.querySelectorAll('.flow4')){
 const a=path._animation41,e=getEdge(path.dataset.edgeId)
 if(a){if(prefs.pause||e?.hold)a.pause();else if(a.playState==='paused')a.play()}
 }
 if(prefs.pause&&player45.active)pauseTimeline45()
}
const dockMotion45=document.createElement('section');dockMotion45.id='timelineDock45';dockMotion45.hidden=true;dockMotion45.setAttribute('aria-label','Timeline playback')
 dockMotion45.innerHTML='<div class="timelineDockLabel45"><strong id="timelineStep45">Motion sequence</strong><small id="timelineTime45">0s</small></div><input id="timelineScrub45" type="range" min="0" max="1" step="0.05" value="0" aria-label="Timeline position"><div class="timelineDockActions45"><button id="timelinePlay45">Play</button><button id="timelineRestart45">Restart</button><button id="timelineStop45">Stop</button><button id="timelineEdit45">Edit sequence</button></div>'
document.body.append(dockMotion45)
$('timelinePlay45').onclick=()=>{if(player45.running)pauseTimeline45();else if(motion.matches){status('Reduced motion is enabled. Scrub the timeline to inspect steps.');paintTimeline45()}else{if(prefs.pause){prefs.pause=false;apply4();syncMotionPause45()}startTimeline45()}}
$('timelineRestart45').onclick=()=>startTimeline45(true)
$('timelineStop45').onclick=stopTimeline45
$('timelineEdit45').onclick=()=>{pauseTimeline45();timelineEditor45()}
$('timelineScrub45').oninput=e=>{const value=+e.target.value;pauseTimeline45();player45.time=value;paintTimeline45()}
motion.addEventListener?.('change',()=>{if(motion.matches&&player45.active)pauseTimeline45();paintTimeline45()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&player45.running)pauseTimeline45()})

// Motion exports are self-contained and script-free in SVG. HTML adds only
// playback controls, with no external resources or user-supplied executable code.
function animatedVector45(){
 const xml=new DOMParser().parseFromString(vector(),'image/svg+xml'),svg=xml.documentElement,rules=[]
 if(svg.localName!=='svg'||xml.querySelector('parsererror'))throw Error('Could not generate animated SVG.')
 let index=0
 const rows=schedule45(),timelineMode=rows.length>0
 function percent(t,total){return Math.round(clamp(t/total,0,1)*100000)/1000}
 function keyframe(name,frames,total){
 const map=new Map();for(const [t,style] of frames)map.set(percent(t,total),style)
 return '@keyframes '+name+'{'+[...map.entries()].sort((a,b)=>a[0]-b[0]).map(([p,s])=>p+'%{'+s+'}').join('')+'}'
 }
 function applyAnimation(el,s,total,start,end,loop,role,hold=false){
 const key='diagramMotion'+(++index),rate=timelineMode?(model.timelineRate45||1):1
 el.classList.add(role==='edge'?'diagram-motion45':'diagram-motion-node45')
 el.style.animation=key+' '+Math.max(.25,total/rate)+'s linear '+(loop?'infinite':'1')+' both'
 if(hold)el.style.animationPlayState='paused'
 const duration=end-start,eps=Math.min(.01,duration/50)
 if(role==='edge'){
 const edge=svg.querySelector('[data-export-edge="'+CSS.escape(s.ids[0])+'"]')
 const effect=s.effect,opacity=0
 const frame=p=>{const v=flowValues45(effect,p,s.reverse,false);return 'stroke-dashoffset:'+v.offset+';opacity:'+v.alpha+';'}
 const hidden=p=>{const v=flowValues45(effect,p,s.reverse,false);return 'stroke-dashoffset:'+v.offset+';opacity:0;'}
 el.setAttribute('stroke-dasharray',flowValues45(effect,0,s.reverse).dash)
 rules.push(keyframe(key,[[0,hidden(0)],[start,hidden(0)],[start+eps,frame(0)],[start+duration/2,frame(.5)],[end-eps,frame(1)],[end,hidden(1)],[total,hidden(1)]],total))
 }else{
 const normal='transform:scale(1) translateY(0);filter:none;',effect=s.effect
 const peak=effect==='Float'?'transform:translateY(-6px);':effect==='Glow'?'filter:drop-shadow(0 0 7px '+s.color+');':'transform:scale(1.06);'
 rules.push(keyframe(key,[[0,normal],[start,normal],[start+duration/2,peak],[end,normal],[total,normal]],total))
 el.style.transformBox='fill-box';el.style.transformOrigin='center'
 }
 }
 function edgeAnim(id,s,total,start,end,loop,hold){
 const base=svg.querySelector('[data-export-edge="'+CSS.escape(id)+'"]');if(!base)return
 const path=xml.createElementNS(ns45,'path');for(const [k,v] of Object.entries({d:base.getAttribute('d'),fill:'none',stroke:s.color,'stroke-width':String((+base.getAttribute('stroke-width')||2)+2.2),'stroke-linecap':'round','stroke-linejoin':'round',pathLength:'100'}))path.setAttribute(k,v)
 path.style.filter='drop-shadow(0 0 3px '+s.color+')';path.style.pointerEvents='none';base.after(path)
 applyAnimation(path,{...s,ids:[id]},total,start,end,loop,'edge',hold)
 }
 function nodeAnim(id,s,total,start,end,loop,hold){
 const node=svg.querySelector('[data-export-node="'+CSS.escape(id)+'"]');if(!node)return
 const g=xml.createElementNS(ns45,'g');node.parentNode.insertBefore(g,node);g.append(node);applyAnimation(g,{...s,ids:[id]},total,start,end,loop,'node',hold)
 }
 if(timelineMode){const total=total45(rows),loop=model.timelineLoop45!==false;for(const s of rows)for(const id of s.ids){if(s.kind==='edge')edgeAnim(id,s,total,s.start,s.end,loop,false);else nodeAnim(id,s,total,s.start,s.end,loop,false)}}
 else{
 for(const e of model.edges.filter(e=>(e.from||independentArrow52(e))&&shown(e)&&edgeEffects45.includes(e.motion))){
 const duration=clamp(+e.seconds||3,.25,60),span=clamp(+e.span||1,1,80),start=span>1?duration*clamp(+e.step||0,0,span-1):0,total=duration*span
 edgeAnim(e.id,{effect:e.motion,color:/^#[a-f0-9]{6}$/i.test(e.light||'')?e.light:'#20cda8',reverse:!!e.reverse},total,start,start+duration,!e.once,!!e.hold)
 }
 for(const n of model.items.filter(n=>visible(n)&&nodeEffects45.includes(n.motion))){
 const d=clamp(+n.seconds||3,.25,60);nodeAnim(n.id,{effect:n.motion,color:/^#[a-f0-9]{6}$/i.test(n.light||'')?n.light:'#20cda8'},d,0,d,true,false)
 }
 }
 if(!index){status('No motion configured. Export static SVG or add a motion effect.');return null}
 const style=xml.createElementNS(ns45,'style');style.textContent='.diagram-motion45{pointer-events:none;} @media (prefers-reduced-motion: reduce){.diagram-motion45{display:none!important;animation:none!important}.diagram-motion-node45{animation:none!important}}'+rules.join('\n')
 svg.insertBefore(style,svg.firstChild);svg.setAttribute('role','img');svg.setAttribute('aria-label','Animated architecture diagram')
 return new XMLSerializer().serializeToString(svg)
}
function downloadAnimated45(format){
 let svg
 try{svg=animatedVector45()}catch(e){status(e.message);return}
 if(!svg)return
 if(format==='svg'){sendFile(svg,'architecture-animated.svg','image/svg+xml');return}
 const title=esc(model.name||'Architecture diagram')
 // Controls are fixed source code, not user-supplied scripts.
 const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>body{margin:0;background:#eaf0f6;color:#172638;font:15px system-ui,sans-serif}header{padding:12px 18px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:#fff;border-bottom:1px solid #d9e1ec}header b{flex:1}button{border:1px solid #c7d1e0;border-radius:7px;background:#fff;padding:9px 13px;color:#172638;cursor:pointer}main{display:grid;place-items:center;height:calc(100dvh - 76px);overflow:auto}main svg{width:100%;height:100%;max-width:100%;max-height:100%}body.paused .diagram-motion45,body.paused .diagram-motion-node45{animation-play-state:paused!important}@media(prefers-reduced-motion:reduce){header small{display:block}}</style></head><body><header><b>'+title+'</b><button id="pause" type="button">Pause</button><button id="restart" type="button">Restart</button><small id="info"></small></header><main>'+svg+'</main><script>const body=document.body,p=document.getElementById("pause"),r=document.getElementById("restart");if(matchMedia("(prefers-reduced-motion: reduce)").matches){document.getElementById("info").textContent="Reduced motion enabled";}p.onclick=()=>{body.classList.toggle("paused");p.textContent=body.classList.contains("paused")?"Play":"Pause";};r.onclick=()=>{const m=document.querySelector("main"),s=m.querySelector("svg");m.replaceChild(s.cloneNode(true),s);body.classList.remove("paused");p.textContent="Pause";};</script></body></html>'
 sendFile(html,'architecture-animation.html','text/html;charset=utf-8')
}

// Release polish: responsive menus, diagram preview, safe import and recovery.
const assetCache45=new Map()
function safeAsset45(src){
 if(!src)return true
 if(typeof src!=='string'||src.length>6*1024*1024||!/^data:image\/(png|jpe?g|gif|bmp|webp|svg\+xml);base64,[A-Za-z0-9+/]+={0,2}$/i.test(src))return false
 if(!/^data:image\/svg\+xml;/i.test(src))return true
 if(assetCache45.has(src))return assetCache45.get(src)
 let valid=false
 try{
 const bytes=atob(src.slice(src.indexOf(',')+1));if(bytes.length>1500000)throw Error('large SVG')
 const raw=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(bytes,c=>c.charCodeAt(0)))
 if(/<!DOCTYPE|<!ENTITY|<\?(?!xml\s)|@import|javascript\s*:/i.test(raw))throw Error('active SVG')
 const xml=new DOMParser().parseFromString(raw,'image/svg+xml')
 if(xml.documentElement.localName!=='svg'||xml.documentElement.namespaceURI!==ns45||xml.querySelector('parsererror'))throw Error('invalid SVG')
 const forbidden=/^(script|foreignobject|iframe|object|embed|video|audio|animate|animatetransform|animatemotion|set|feimage)$/i
 const cssOK=s=>!/@import|expression\s*\(|javascript\s*:|\\/i.test(s)&&[...s.matchAll(/url\s*\(\s*(['"]?)([^)'"]+)\1\s*\)/gi)].every(v=>v[2].trim().startsWith('#'))
 for(const e of xml.querySelectorAll('*')){
 if(forbidden.test(e.localName))throw Error('active element')
 if(e.localName==='style'&&!cssOK(e.textContent))throw Error('external style')
 for(const a of e.attributes){
 const name=a.localName.toLowerCase(),v=a.value.trim()
 if(name.startsWith('on')||(['style','fill','stroke','filter','mask','clip-path'].includes(name)&&!cssOK(v)))throw Error('active attribute')
 if(name==='href'||name==='src'){
 if(v.startsWith('#')||!v)continue
 if(e.localName==='image'&&/^data:image\/(png|jpe?g|gif|bmp|webp);base64,[A-Za-z0-9+/]+={0,2}$/i.test(v))continue
 throw Error('external reference')
 }
 }
 }
 valid=true
 }catch{}
 if(assetCache45.size>100)assetCache45.clear();assetCache45.set(src,valid);return valid
}
function validElement45(n,isEdge){
 if(!n||typeof n!=='object'||Array.isArray(n)||Object.keys(n).some(k=>['__proto__','constructor','prototype'].includes(k)))return false
 if(typeof n.id!=='string'||n.id.length>100)return false
 for(const [k,v] of Object.entries(n)){
 if(typeof v==='string'&&k!=='src'&&v.length>(['label','text','description','remarks','decision','risk','requirement'].includes(k)?5000:500))return false
 if(['x','y','lx','ly','midX'].includes(k)&&v!=null&&Math.abs(v)>1000000)return false
 if(['points','controls','waypoints'].includes(k)&&Array.isArray(v)&&(v.length>(k==='points'?10000:k==='controls'?12:30)||v.some(p=>!Array.isArray(p)||p.length!==2||!p.every(q=>Number.isFinite(q)&&Math.abs(q)<=1000000))))return false
 }
 if(isEdge){
 if(n.width!=null&&(!Number.isFinite(n.width)||n.width<.1||n.width>64))return false
 if(n.type!=null&&!['straight','elbow','curved','wavy','freeform'].includes(n.type))return false
 for(const k of ['fromPort','toPort'])if(n[k]!=null&&!['left','right','top','bottom'].includes(n[k]))return false
 }else{
 if(typeof n.width!=='number'||typeof n.height!=='number'||n.width>100000||n.height>100000)return false
 if(n.kind==='shape'&&n.shape!=null&&!['rectangle','rounded','ellipse','diamond','hexagon','parallelogram','cylinder','cloud'].includes(n.shape))return false
 if(n.src&&!safeAsset45(n.src))return false
 }
 return true
}
const maxImport45=16*1024*1024
// Browser recovery must not silently replace another tab's more recent board.
let recoveryConflict45=false,otherRecovery45=null,lastRecovery45=null
try{lastRecovery45=localStorage.getItem(key)}catch{}
function browserRecovery45(){
 if(prefs.manual){if(!link44)$('saved').textContent='Browser recovery off';return}
 try{
 const next=snap(),current=localStorage.getItem(key)
 if(current!==lastRecovery45&&current!==next&&current!==null){recoveryConflict45=true;otherRecovery45=current}
 if(recoveryConflict45){localStorage.setItem(key+'.conflict.'+workspace44(),next);if(!link44)$('saved').textContent='Other tab changed · copy kept';$('saved').title='Browser recovery conflict: use File → Recovery options.';return}
 if(next!==current)localStorage.setItem(key,next);lastRecovery45=next
 if(!link44){$('saved').textContent='✓ Saved locally';$('saved').title='Browser recovery on'}
 }catch{if(!link44)$('saved').textContent='Recovery full · download .arch'}
}
function recoveryOptions45(){
 sheet('Browser recovery','<p>Each browser profile and site origin keeps its own recovery data. Files are not synced to other devices. If another tab saved the primary working board, this tab keeps a separate local recovery copy instead of overwriting it.</p>')
 const p=document.createElement('p');p.textContent=recoveryConflict45?'Another tab changed the primary board. Choose how to proceed.':'No browser-recovery conflict detected.';content.append(p)
 if(recoveryConflict45){
 action('Keep this tab as primary',()=>{if(!confirm('Make this tab the primary recovery copy? The other tab’s version will be stored as a local board when space permits.'))return;try{if(otherRecovery45)localStorage.setItem(key+'.other.'+uid(),otherRecovery45);lastRecovery45=localStorage.getItem(key);recoveryConflict45=false;browserRecovery45();desk.close()}catch{status('Recovery storage full. Download a .arch copy before resolving.')}})
 action('Open latest primary board',()=>{if(!confirm('Open the latest primary browser copy? Your current conflict copy is kept when storage permits.'))return;try{browserRecovery45();const raw=localStorage.getItem(key),d=JSON.parse(raw);if(!validFile(d))throw Error('Invalid recovery data.');detach44();commit();model=d;lastRecovery45=raw;recoveryConflict45=false;clearSelection();setTool('select');render();focusItems(model.items,false);desk.close()}catch(e){status(e.message)}})
 }
 action('Download current .arch copy',()=>download(new Blob([snapshot44()],{type:'application/json'}),fileName44()))
 action('Local boards',()=>{desk.close();$('browse').click()})
}
// Hover export flyout. Keep command IDs and existing handlers; no duplicate actions.
const fileExport45=action('Export ›',()=>{},actions);fileExport45.id='fileExport45';fileExport45.className='fileRow42';fileExport45.innerHTML=icon42('Export SVG')+'<span>Export</span><span class="submenuArrow45" aria-hidden="true">›</span>';fileExport45.setAttribute('aria-label','Export');fileExport45.setAttribute('aria-haspopup','menu');fileExport45.setAttribute('aria-expanded','false')
const fileChild45=document.createElement('div');fileChild45.id='fileChild45';fileChild45.className='pop4';fileChild45.hidden=true;fileChild45.setAttribute('role','menu');fileChild45.setAttribute('aria-label','Export formats');document.body.append(fileChild45)
const firstExport45=$('exportJson');firstExport45.before(fileExport45)
const resolutionRow45=$('resolution').closest('label')
for(const el of [$('exportJson'),$('exportSvg'),$('exportPng'),resolutionRow45])if(el)fileChild45.append(el)
const animSvg45=action('Export animated SVG',()=>downloadAnimated45('svg'),fileChild45);animSvg45.id='exportAnimated45'
const animHtml45=action('Export animation HTML',()=>downloadAnimated45('html'),fileChild45);animHtml45.id='exportAnimationHtml45'
for(const b of [animSvg45,animHtml45]){b.className='fileRow42';b.insertAdjacentHTML('afterbegin',icon42(b.textContent))}
const backFile45=action('‹ File menu',()=>{closeFileChild45(false);fileExport45.focus()},fileChild45);backFile45.addEventListener('click',e=>e.stopPropagation());backFile45.className='fileRow42';fileChild45.prepend(backFile45)
let fileHover45,fileLeave45
function closeFileChild45(closeRoot=false){clearTimeout(fileHover45);clearTimeout(fileLeave45);fileChild45.hidden=true;fileExport45.setAttribute('aria-expanded','false');if(closeRoot)actions.hidden=true}
function openFileChild45(focus=false){
 if(actions.hidden)return
 clearTimeout(fileLeave45);fileChild45.hidden=false;fileExport45.setAttribute('aria-expanded','true')
 const r=actions.getBoundingClientRect(),at=fileExport45.getBoundingClientRect(),mobile=innerWidth<540
 backFile45.hidden=!mobile;const w=fileChild45.offsetWidth
 placeMenu42(fileChild45,mobile?r.left:(r.right+w+12<innerWidth?r.right+5:r.left-w-5),mobile?r.top:at.top-6)
 const hasMotion=timelineSteps45().length||model.edges.some(e=>edgeEffects45.includes(e.motion))||model.items.some(n=>nodeEffects45.includes(n.motion))
 animSvg45.disabled=animHtml45.disabled=!hasMotion
 if(focus)fileChild45.querySelector('button:enabled')?.focus({preventScroll:true})
}
fileExport45.onpointerenter=e=>{if(e.pointerType==='mouse'&&innerWidth>=540){clearTimeout(fileLeave45);fileHover45=setTimeout(()=>openFileChild45(),95)}}
fileExport45.onclick=e=>{e.stopPropagation();openFileChild45(e.detail===0)}
fileExport45.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();openFileChild45(true)}}
for(const target of [actions,fileChild45]){
 target.addEventListener('pointerenter',()=>clearTimeout(fileLeave45));target.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&innerWidth>=540)fileLeave45=setTimeout(()=>closeFileChild45(false),350)})
}
for(const b of fileChild45.querySelectorAll('button:not(:first-child)'))b.addEventListener('click',()=>closeFileChild45(true))
fileChild45.addEventListener('click',e=>{if(e.target.closest('label'))e.stopPropagation()})
document.addEventListener('pointerdown',e=>{if(!actions.contains(e.target)&&!fileChild45.contains(e.target)&&!$('files').contains(e.target))closeFileChild45(true)},true)
$('files').addEventListener('click',()=>closeFileChild45(false))
document.addEventListener('keydown',e=>{
 if(!fileChild45.hidden&&['ArrowUp','ArrowDown','Home','End','ArrowLeft','Escape'].includes(e.key)){
 e.preventDefault();e.stopImmediatePropagation()
 if(e.key==='Escape'||e.key==='ArrowLeft'){closeFileChild45(e.key==='Escape');(e.key==='Escape'?$('files'):fileExport45).focus();return}
 const a=[...fileChild45.querySelectorAll('button:enabled')].filter(el=>!el.hidden);if(!a.length)return
 a[e.key==='Home'?0:e.key==='End'?a.length-1:(a.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+a.length)%a.length].focus()
 }else if(!actions.hidden&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeFileChild45(true);$('files').focus()}
},true)
const recoveryButton45=action('Recovery options',recoveryOptions45,actions);recoveryButton45.id='recovery45';recoveryButton45.classList.add('fileRow42');recoveryButton45.insertAdjacentHTML('afterbegin',icon42('Save .arch'))
$('browse').after(recoveryButton45)
for(const el of [animSvg45,animHtml45])el.setAttribute('aria-label',el.textContent)
window.addEventListener('resize',()=>{if(!fileChild45.hidden)openFileChild45(false)})
// Clean, contextual Workbench, guide, and assistant.
const wbBefore45=$('studio').onclick
$('studio').onclick=()=>{
 wbBefore45();content.classList.add('workbench45')
 const existing=[...content.children];content.replaceChildren()
 let group=null
 for(const n of existing){if(n.tagName==='SECTION'){n.classList.add('wbGroup45');content.append(n);group=null;continue}
 if(n.tagName==='H2'){group=document.createElement('section');group.className='wbGroup45';group.append(n);content.append(group)}
 else (group||content).append(n)}
 const sec=document.createElement('section');sec.className='wbGroup45';const h=document.createElement('h2');h.textContent='Motion & presentation';sec.append(h)
 for(const [name,fn] of [['Motion timeline',timelineEditor45],['Present diagram',()=>{desk.close();$('present').click()}],['Export animated SVG',()=>downloadAnimated45('svg')],['Export animation HTML',()=>downloadAnimated45('html')]])action(name,fn,sec)
 content.prepend(sec)
}
const originalDraft45=showDraft44
showDraft44=function(d){
 originalDraft45(d);if(d.clarify||!draftValid44(d))return
 const page=pageDraft44('Preview',d),bb=bounds(page.items),s=document.createElementNS(ns45,'svg')
 s.setAttribute('viewBox',[bb.x-20,bb.y-20,bb.w+40,bb.h+40].join(' '));s.setAttribute('role','img');s.setAttribute('aria-label','Illustrative draft layout');s.classList.add('draftDiagram45')
 const nodes=new Map(page.items.map(n=>[n.id,n]))
 for(const e of page.edges){const a=nodes.get(e.from),b=nodes.get(e.to),path=document.createElementNS(ns45,'path')
 const x=a.x+a.width,y=a.y+a.height/2,u=b.x,v=b.y+b.height/2,mid=(x+u)/2
 path.setAttribute('d','M'+x+' '+y+' H'+mid+' V'+v+' H'+u);path.setAttribute('fill','none');path.setAttribute('stroke','#6c91b8');path.setAttribute('stroke-width','3');s.append(path)}
 for(const n of page.items){const rect=document.createElementNS(ns45,'rect'),text=document.createElementNS(ns45,'text');for(const [k,v] of Object.entries({x:n.x,y:n.y,width:n.width,height:n.height,rx:'12',fill:'#e8f1ff',stroke:'#6c91b8','stroke-width':'2'}))rect.setAttribute(k,v);text.setAttribute('x',n.x+n.width/2);text.setAttribute('y',n.y+n.height/2);text.setAttribute('dominant-baseline','middle');text.setAttribute('text-anchor','middle');text.setAttribute('font-size',Math.min(19,Math.max(9,260/n.label.length)));text.setAttribute('fill','#294a74');text.textContent=n.label;s.append(rect,text)}
 draftGrid44.prepend(s)
}
$('verifyNote44').textContent=window.studioWorker&&window.studioTurnstileSiteKey?'Verify for each AI request.':'AI is not configured. Local drafting is available.'
// Keep frequently used controls legible while avoiding duplicate example buttons.
for(const b of dialog.querySelectorAll('button'))if(['Delivery pipeline','Access request'].includes(b.textContent)){b.classList.add('assistantLegacy45');b.hidden=true}
dialog.setAttribute('aria-label','Architecture assistant')
$('desk').setAttribute('aria-labelledby','heading')
$('closeDesk').title='Close panel';$('dismiss').setAttribute('aria-label','Close assistant')
document.querySelector('.app-header').setAttribute('aria-label','Document toolbar')
$('rightTools').setAttribute('aria-label','Workspace toolbar')
const wbAbout45=$('studio').onclick
$('studio').onclick=()=>{wbAbout45();const group=document.createElement('section');group.className='wbGroup45';const h=document.createElement('h2');h.textContent='About DiagramMint v4.6.0';group.append(h);action('User guide & shortcuts',guide,group);action('Licenses and notices',()=>{window.open(new URL('THIRD-PARTY-NOTICES.txt',document.baseURI),'_blank','noopener,noreferrer')},group);content.append(group)}

// Faster selection/pan/drawing: do not rebuild all routed geometry merely to
// display selection handles, move a label, or update the minimap viewport.
function edgeHandles45(e,plane){
 if(!e?.from||!plane)return
 if(e.type==='curved'&&e.controls?.length===2)e.controls.forEach((p,i)=>{
 const h=document.createElementNS(ns45,'circle');h.classList.add('edge-control');h.dataset.edgeControl=e.id;h.dataset.index=i;h.setAttribute('cx',p[0]);h.setAttribute('cy',p[1]);h.setAttribute('r',String(6/zoom));plane.append(h)
 })
 if(e.type==='elbow'&&getItem(e.from)&&getItem(e.to)){if(e.waypoints?.length)waypointHandles43(e,plane);else bendHandle(e,plane)}
}
function renderSelection45(){
 // Preserve every element and its existing route, animation phase and image.
 const map=new Map(model.edges.map(e=>[e.id,e])),hit=impact&&selected.size?new Set(downstream([...selected][0])):new Set()
 for(const el of [...framesLayer.children,...nodesEl.children])if(el.dataset.id)el.classList.toggle('selected',selected.has(el.dataset.id))
 for(const el of edgesEl.querySelectorAll('.edge[data-edge-id]')){const e=map.get(el.dataset.edgeId);if(!e)continue;el.classList.toggle('selected',!!e.from&&(selectedEdge===e.id||selected.has(e.from)&&selected.has(e.to)));el.classList.toggle('impact',hit.has(e.to))}
 for(const el of edgesEl.querySelectorAll('.edge-control'))el.remove()
 const e=getEdge(selectedEdge),base=e&&edgesEl.querySelector('.edge[data-edge-id="'+CSS.escape(e.id)+'"]');if(base)edgeHandles45(e,base.parentElement)
 renderInspector();syncFormat();renderImpact();mode();syncBoard();paintTimeline45()
}
function edgeGeometry45(e){
 const path=edgesEl.querySelector('.edge[data-edge-id="'+CSS.escape(e.id)+'"]');if(!path){render();return}
 const plane=path.parentElement,d=edgePath(e)
 for(const p of plane.querySelectorAll('path[data-edge-id]'))p.setAttribute('d',d)
 const label=plane.querySelector('[data-label-id]');if(label){const [x,y]=edgeLabelPos(e,d);label.setAttribute('x',x);label.setAttribute('y',y)}
 for(const el of plane.querySelectorAll('.edge-control'))el.remove()
 edgeHandles45(e,plane);context.hidden=true
}
function renderDrawingPreview45(){
 if(!drawing?.points?.length)return
 let plane=edgesEl.querySelector('.drawingPreview45')
 if(!plane){plane=edgeCanvas41(null);plane.classList.add('drawingPreview45');const path=document.createElementNS(ns45,'path');path.classList.add('edge','preview4');path.setAttribute('fill','none');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');path.style.pointerEvents='none';plane.append(path)}
 const source=drawing.source,points=normalizeFreeformPoints(drawing.points);if(source)points.unshift(portPoint(source,drawing.sourcePort))
 const path=plane.firstChild;path.setAttribute('d',smoothPath(points));path.setAttribute('stroke',source?lineColor():penColor());path.setAttribute('stroke-width',source?lineWidth():penWidth());path.setAttribute('opacity',source?1:penAlpha());path.setAttribute('stroke-dasharray',source?'none':$('inkPattern41').value==='dashed'?'8 5':$('inkPattern41').value==='dotted'?'2 5':'none')
 if(source)path.setAttribute('marker-end','url(#m-arrow)');else path.removeAttribute('marker-end')
 context.hidden=true
}

// DiagramMint assistant workbench. Reuse validated drafting and apply handlers;
// never put the provider key in the UI or bypass per-request consent/verification.
const ai46=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!=null)el.textContent=txt;return el}
const aiDetails46=ai46('section','aiGeminiPanel46'),aiConsent46=$('consent').closest('label')
const aiHeader46=ai46('header','aiHeader46'),aiMark46=ai46('div','aiMark46','✦'),aiTitle46=ai46('div','aiTitle46')
aiTitle46.append(ai46('small','aiBrand46','DIAGRAMMINT / DESIGN INTELLIGENCE'),ai46('h1','','Architecture assistant'),ai46('p','','Describe, review and shape an editable architecture.'))
const aiConfigured46=ai46('span','aiStatus46'),aiClose46=$('dismiss');aiClose46.removeAttribute('style');aiClose46.textContent='×'
aiHeader46.append(aiMark46,aiTitle46,aiConfigured46,aiClose46)
const aiModes46=ai46('div','aiModes46');aiModes46.setAttribute('role','tablist');aiModes46.setAttribute('aria-label','Drafting mode')
function aiTab46(id,title,detail,icon){const b=ai46('button','aiMode46');b.id=id;b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-controls','aiCompose46');const g=ai46('span','aiModeIcon46',icon),v=ai46('span','aiModeText46');v.append(ai46('strong','',title),ai46('small','',detail));b.append(g,v);return b}
const aiLocalMode46=aiTab46('aiModeLocal46','Local workspace','Typed drafts stay local','⌘')
const aiGeminiMode46=aiTab46('aiModeGemini46','Gemini assistant','Natural-language design','✦')
aiModes46.append(aiLocalMode46,aiGeminiMode46)
const aiLayout46=ai46('div','aiLayout46'),aiCompose46=ai46('section','aiCompose46'),aiPreview46=ai46('section','aiPreview46');aiCompose46.id='aiCompose46';aiCompose46.setAttribute('role','tabpanel')
const aiComposeTop46=ai46('div','aiSectionTop46');aiComposeTop46.append(ai46('span','aiStep46','01'),ai46('h2','','Describe your system'))
const aiHint46=ai46('p','aiHint46')
const aiPromptLabel46=ai46('label','aiLabel46','Architecture requirements');aiPromptLabel46.htmlFor='promptText'
promptBox.maxLength=2400;promptBox.rows=5
const aiCount46=ai46('span','aiCount46'),aiClear46=ai46('button','aiTextButton46','Clear');aiClear46.type='button'
aiClear46.onclick=()=>{promptBox.value='';promptBox.oninput();promptBox.focus()}
const aiPromptFoot46=ai46('div','aiPromptFoot46');aiPromptFoot46.append(aiCount46,aiClear46)
const aiExamples46=ai46('label','aiLabel46','Quick-start examples');aiExamples46.htmlFor='promptStarter44'
const aiLocalActions46=ai46('div','aiLocalActions46'),aiLocalBtn46=$('local'),aiReviewBtn46=$('review');aiLocalBtn46.classList.add('aiPrimary46');aiReviewBtn46.classList.add('aiSecondary46');aiLocalActions46.append(aiLocalBtn46,aiReviewBtn46)
const aiPrivacy46=ai46('div','aiPrivacy46');aiPrivacy46.append(ai46('strong','','External processing'),ai46('p','','Gemini receives the selected prompt or component labels and links only. Free-tier inputs may be used to improve Google’s services. Never include credentials, personal information or confidential architecture.'))
const aiConsentTitle46=ai46('div','aiConsentTitle46','1. Consent for this request')
aiConsent46.classList.add('aiConsent46')
const aiVerifyTitle46=ai46('div','aiConsentTitle46','2. Verify for one AI request')
const aiGenerateActions46=ai46('div','aiGenerateActions46');generate44.classList.add('aiPrimary46');$('suggest').classList.add('aiSecondary46');$('audit').classList.add('aiSecondary46')
aiGenerateActions46.append(generate44,$('suggest'),$('audit'))
const aiTaskCaption46=ai46('p','aiTaskCaption46','Generate from your requirements, suggest links for explicit paths, or review the current board.')
aiDetails46.replaceChildren(aiPrivacy46,aiConsentTitle46,aiConsent46)
const aiGeminiControls46=ai46('section','aiGeminiControls46');aiGeminiControls46.append(aiVerifyTitle46,verifyBox44,aiTaskCaption46,aiGenerateActions46)
aiDetails46.open=true;aiDetails46.className='aiGeminiPanel46'
aiCompose46.append(aiComposeTop46,aiHint46,aiExamples46,starterPick44,aiPromptLabel46,promptBox,aiPromptFoot46,aiLocalActions46,aiDetails46)
const aiPreviewHead46=ai46('div','aiSectionTop46'),aiPreviewState46=ai46('span','aiPreviewState46','Waiting for input'),aiPreviewTitle46=ai46('h2','','Review the draft')
aiPreviewHead46.append(ai46('span','aiStep46','02'),aiPreviewTitle46,aiPreviewState46)
const aiEmpty46=ai46('div','aiEmpty46');aiEmpty46.innerHTML='<div class="aiEmptyFlow46" aria-hidden="true"><span>Client</span><i>→</i><span>API</span><i>→</i><span>Data</span></div><h3>A draft will appear here</h3><p>Start with a template or describe the system. Review the proposed components and connections before applying anything.</p>'
const aiResultPanel46=ai46('div','aiResultPanel46'),aiResultActions46=ai46('div','aiResultActions46')
const aiEdit46=ai46('button','aiSecondary46','Refine as paths');aiEdit46.type='button';aiEdit46.hidden=true
aiEdit46.onclick=()=>{
 if(!proposed44)return
 const p=proposed44;const paths=p.links.map(([a,b],i)=>p.names[a]+(p.labels?.[i]?' -['+p.labels[i]+']-> ':' -> ')+p.names[b])
 // An isolated node cannot be represented by an explicit edge path. Explain rather than silently losing it.
 const connected=new Set(p.links.flat());if(connected.size!==p.names.length||paths.join('\n').length>2400){result.textContent='This draft contains isolated components or too many paths to refine as text. Apply it as a new editable page and modify the canvas instead.';return}
 if(!confirm('Load the proposed connections into the prompt for refinement? Your board is unchanged.'))return
 promptBox.value=paths.join('\n');promptBox.oninput();promptBox.focus()
}
const aiCancel46=ai46('button','aiSecondary46','Cancel request');aiCancel46.type='button';aiCancel46.hidden=true;aiCancel46.onclick=()=>{cancelExternal44();invalidate();result.textContent='Request cancelled locally. A request already sent may still count toward quota.'}
const aiNewRequest46=ai46('button','aiSecondary46','New Gemini request');aiNewRequest46.type='button';aiNewRequest46.hidden=true;aiNewRequest46.onclick=()=>{cancelExternal44();invalidate();resetVerification44();updateAI46();promptBox.focus()}
const aiResultNote46=ai46('p','aiResultNote46','Drafts are proposals, not verified infrastructure. Create a new page to preserve your current board.')
$('apply').classList.add('aiPrimary46');replaceDraft44.classList.add('aiSecondary46');saveNotes.classList.add('aiSecondary46')
aiResultActions46.append($('apply'),aiEdit46,saveNotes,replaceDraft44,aiNewRequest46,aiCancel46)
aiResultPanel46.append(result,draftGrid44,aiResultActions46,aiResultNote46)
aiPreview46.append(aiPreviewHead46,aiGeminiControls46,aiEmpty46,aiResultPanel46)
aiLayout46.append(aiCompose46,aiPreview46)
const aiFooter46=ai46('footer','aiFooter46');aiFooter46.append(ai46('span','','Local-first • Review before apply'),ai46('span','','AI requests are optional and quota-limited'))
dialog.replaceChildren(aiHeader46,aiModes46,aiLayout46,aiFooter46);dialog.classList.add('aiWorkspace46')
let aiMode46='local'
function aiConfiguredCheck46(){return !!(window.studioWorker&&/^https:\/\//.test(window.studioWorker)&&window.studioTurnstileSiteKey)}
function updateAI46(){
 const configured=aiConfiguredCheck46();aiConfigured46.textContent=configured?'AI configured':'Local ready';aiConfigured46.dataset.ready=configured?'yes':'local'
 aiCount46.textContent=promptBox.value.length+' / 2400'
 const text=result.textContent||'',has=!!text,draft=!!proposed44&&!draftGrid44.hidden
 aiEmpty46.hidden=has||busy44;aiResultPanel46.hidden=!has&&!busy44
 const error=!draft&&/^(?:Confirm |Verify |Gemini is |Verification |AI quota |AI request |Invalid |Remove credentials|Enter a prompt|Use up to|Request cancelled|Revise your prompt)/i.test(text)
 aiPreviewState46.textContent=busy44?'Processing request…':draft?'Draft ready':error?'Needs attention':has?'Response ready':'Waiting for input'
 aiPreviewState46.dataset.state=busy44?'busy':draft?'draft':error?'error':has?'response':'empty'
 aiEdit46.hidden=!draft;aiCancel46.hidden=!busy44
 aiGeminiControls46.hidden=aiMode46!=='gemini'||draft
 aiNewRequest46.hidden=aiMode46!=='gemini'||!draft
 aiPreviewTitle46.textContent=aiMode46==='gemini'&&!draft?'Request & review':'Review the draft'
 aiResultNote46.hidden=!draft
 verifyBtn44.disabled=busy44
}
function setAIMode46(mode,clear=true){
 if(mode===aiMode46&&clear===true){updateAI46();return}
 if(clear){cancelExternal44();invalidate();resetVerification44()}
 aiMode46=mode
 const isGemini=mode==='gemini'
 aiLocalMode46.setAttribute('aria-selected',String(!isGemini));aiGeminiMode46.setAttribute('aria-selected',String(isGemini))
 aiLocalMode46.tabIndex=isGemini?-1:0;aiGeminiMode46.tabIndex=isGemini?0:-1
 aiCompose46.setAttribute('aria-labelledby',isGemini?aiGeminiMode46.id:aiLocalMode46.id)
 aiLocalActions46.hidden=isGemini;aiDetails46.hidden=!isGemini
 aiHint46.textContent=isGemini?'Describe constraints, services, and desired flows. Gemini can draft or ask for clarification.':'Enter one path per line, such as Users → API → Database, or choose a reusable starter.'
 aiDetails46.open=true;updateAI46()
}
aiLocalMode46.onclick=()=>setAIMode46('local');aiGeminiMode46.onclick=()=>setAIMode46('gemini')
aiModes46.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const m=e.key==='Home'?'local':e.key==='End'?'gemini':aiMode46==='local'?'gemini':'local';setAIMode46(m);(m==='local'?aiLocalMode46:aiGeminiMode46).focus()}}
promptBox.addEventListener('input',updateAI46)
starterPick44.addEventListener('change',updateAI46)
new MutationObserver(updateAI46).observe(result,{childList:true,characterData:true,subtree:true})
new MutationObserver(updateAI46).observe(draftGrid44,{attributes:true,attributeFilter:['hidden']})
const aiOpen46=$('assist').onclick;$('assist').onclick=()=>{aiOpen46();setAIMode46(aiMode46,false);updateAI46();promptBox.focus()}
dialog.addEventListener('close',()=>{cancelExternal44();resetVerification44();updateAI46()})
// Update state even after a cancelled/failed request, without changing server policy.
const aiExternalOriginal46=external44
external44=async function(mode){const task=aiExternalOriginal46(mode);updateAI46();await task;updateAI46()}
setAIMode46('local',false)
document.title='DiagramMint · Architecture Studio v4.5.1'
const dmTitle46=document.querySelector('.app-title');if(dmTitle46){dmTitle46.title='DiagramMint • Architecture Studio';dmTitle46.setAttribute('aria-label','DiagramMint');dmTitle46.querySelector('h1').textContent='DiagramMint'}

// DiagramMint v4.5.2: topology-aware drafts, occupied-track routing and labels.
const draft47Colors={core:'#5274a0',data:'#178b80',security:'#9466bc',observe:'#b37b3b'};
function role47(name,terminal){
 if(terminal&&/monitor|observability|telemetry|log analytics|cloudwatch|metrics|tracing/i.test(name))return 'observe';
 if(terminal&&/key vault|secrets? manager|secret store|credentials|key management|identity|entra|iam/i.test(name))return 'security';
 return /database|postgres|mysql|redis|cache|service bus|queue|broker|storage|bucket|archive/i.test(name)?'data':'core';
}
function catalog47(name){
 const norm=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const v=norm(name),exact=CATALOG.filter(q=>norm(q[2])===v);
 const provider=exact.find(q=>/^(azure|aws|gcp)-/.test(q[0]));if(provider)return provider[0];
 if(exact.length)return exact[0][0];
 const aliases=[[/azure front door|front door/i,'azure-frontdoor'],[/azure.*api management|azure.*api gateway/i,'azure-apim'],[/app service/i,'azure-appservice'],[/key vault/i,'azure-keyvault'],[/azure monitor/i,'azure-monitor'],[/azure service bus|service bus/i,'azure-servicebus'],[/redis/i,'cache'],[/postgres|mysql|database/i,'database'],[/observability|telemetry|monitoring/i,'monitoring'],[/waf/i,'waf']];
 for(const [rx,t] of aliases)if(rx.test(name)&&knownType44(t))return t;
 return type44(name);
}
function layered47(data){
 const names=data.names,links=data.links,ins=names.map(()=>[]),outs=names.map(()=>[]);
 links.forEach(([a,b])=>{outs[a].push(b);ins[b].push(a)});
 const roles=names.map((n,i)=>role47(n,outs[i].length===0&&ins[i].length>0));
 const core=names.map((_,i)=>i).filter(i=>!['security','observe'].includes(roles[i]));
 const rank=names.map(()=>0),pending=new Set(core);
 // Cycles are broken deterministically; all original links remain.
 while(pending.size){const i=[...pending].find(i=>!ins[i].some(j=>pending.has(j)))??[...pending].sort((a,b)=>ins[a].filter(j=>pending.has(j)).length-ins[b].filter(j=>pending.has(j)).length||a-b)[0];pending.delete(i);for(const j of outs[i])if(pending.has(j))rank[j]=Math.max(rank[j],rank[i]+1)}
 const cols=[];for(const i of core)(cols[rank[i]]??=[]).push(i);
 const ypos=names.map(()=>0);
 function sync(){for(const col of cols)if(col)col.forEach((i,j)=>ypos[i]=j-(col.length-1)/2)}
 const bary=(i,adj)=>{const q=adj[i].filter(j=>core.includes(j));return q.length?q.reduce((s,j)=>s+ypos[j],0)/q.length:ypos[i]};
 sync();for(let pass=0;pass<4;pass++){const seq=pass%2?[...cols].reverse():cols;for(const col of seq)if(col){const adj=pass%2?outs:ins;col.sort((a,b)=>bary(a,adj)-bary(b,adj)||a-b);sync()}}
 const maxRows=Math.max(1,...cols.filter(Boolean).map(c=>c.length));
 const width=Math.max(180,Math.min(300,Math.max(...names.map(n=>n.length))*7+28)),height=100;
 const maxLabel=Math.min(460,Math.max(0,...(data.labels||[]).map(s=>s.length*7.7)));
 const gapX=Math.max(174,maxLabel+38),stepX=width+gapX,stepY=220,mainY=150+220*(roles.includes('security')?1:0);
 const loc=names.map(()=>null);
 for(const col of cols)if(col)for(const i of col)loc[i]=[90+rank[i]*stepX,mainY+(ypos[i]+(maxRows-1)/2)*stepY];
 for(const role of ['security','observe']){
  const used=new Set();for(const i of names.map((_,i)=>i).filter(i=>roles[i]===role)){
   const adj=ins[i].filter(j=>loc[j]);let c=Math.round(adj.length?adj.reduce((s,j)=>s+rank[j],0)/adj.length:0);while(used.has(c))c++;used.add(c);rank[i]=c;
   loc[i]=[90+c*stepX,role==='security'?70:mainY+(maxRows-1)*stepY+260];
  }
 }
 return {loc,roles,width,height};
}
function pageDraft47(name,data){
 if(!draftValid44(data))throw Error('Invalid architecture draft. Nothing changed.');
 const l=layered47(data),ids=data.names.map(()=>uid()),board={version:7,name,items:[],edges:[]};
 data.names.forEach((label,i)=>{const role=l.roles[i],type=catalog47(label),[x,y]=l.loc[i];board.items.push({id:ids[i],kind:'node',iconOnly:true,label,type,x,y,width:l.width,height:l.height,z:10,stroke:draft47Colors[role],fill:'#ffffff',environment:'Production',layer:role==='data'?'Data':role==='security'?'Security':role==='observe'?'Observability':'Architecture'})});
 data.links.forEach(([a,b],i)=>{const x=l.loc[b][0]-l.loc[a][0],y=l.loc[b][1]-l.loc[a][1],role=l.roles[b],side=role==='security'?'top':role==='observe'?'bottom':Math.abs(x)<20?(y>0?'bottom':'top'):x>0?'right':'left';
 const opp={top:'bottom',bottom:'top',right:'left',left:'right'}[side];
 board.edges.push({id:uid(),from:ids[a],to:ids[b],type:'elbow',fromPort:side,toPort:opp,style:['security','observe'].includes(role)?'dashed':'solid',width:2,color:draft47Colors[role],startMarker:'none',endMarker:'arrow',label:data.labels?.[i]||'',smart47:true})});
 return board;
}
pageDraft44=pageDraft47;
const segments47=ps=>ps.slice(1).map((p,i)=>[ps[i],p]);
function overlapTrack47(a,b,c,d){
 const h=Math.abs(a[1]-b[1])<.01,k=Math.abs(c[1]-d[1])<.01;
 if(h===k){const fixed=h?1:0,axis=1-fixed;if(Math.abs(a[fixed]-c[fixed])>1)return 0;return Math.max(0,Math.min(Math.max(a[axis],b[axis]),Math.max(c[axis],d[axis]))-Math.max(Math.min(a[axis],b[axis]),Math.min(c[axis],d[axis])))*3}
 if(!h)return overlapTrack47(c,d,a,b);
 return c[0]>Math.min(a[0],b[0])+2&&c[0]<Math.max(a[0],b[0])-2&&a[1]>Math.min(c[1],d[1])+2&&a[1]<Math.max(c[1],d[1])-2?65:0;
}
function track47(start,end,obs,occupied){
 const [x,y]=start,[u,v]=end,midX=(x+u)/2,midY=(y+v)/2;
 const xs=new Set([x,u,midX]),ys=new Set([y,v,midY]);for(const delta of [-96,-64,-32,32,64,96]){xs.add(midX+delta);ys.add(midY+delta);xs.add(x+delta);xs.add(u+delta);ys.add(y+delta);ys.add(v+delta)}
 for(const o of obs){xs.add(o.l-12);xs.add(o.r+12);ys.add(o.t-12);ys.add(o.b+12)}
 const candidates=[[start,[x,v],end],[start,[u,y],end]];
 for(const k of xs)candidates.push([start,[k,y],[k,v],end]);for(const k of ys)candidates.push([start,[x,k],[u,k],end]);
 if(occupied.length){for(const dx of [-64,-32,32,64])for(const dy of [-64,-32,32,64]){const a=midX+dx,b=midY+dy;candidates.push([start,[a,y],[a,b],[u,b],end],[start,[x,b],[a,b],[a,v],end])}}
 let best=null,score=Infinity;
 for(const raw of candidates){const p=compact43(raw);if(!pathClear43(p,obs))continue;let s=pathScore43(p);if(s>=score)continue;for(const [a,b] of segments47(p))for(const [c,d] of occupied)s+=overlapTrack47(a,b,c,d);if(s<score){score=s;best=p}}
 return best||track43(start,end,obs);
}
function points47(e,a,b,items,occupied=[]){
 const start=portPoint(a,e.fromPort||'right'),end=portPoint(b,e.toPort||'left'),out=(p,port)=>{const q=dir43[port]||dir43.right;return [p[0]+q[0]*28,p[1]+q[1]*28]};
 if(a.rotation||b.rotation)return null;
 const exit=out(start,e.fromPort||'right'),entry=out(end,e.toPort||'left');
 const obstacles=[pad43(a,8),pad43(b,8),...items.filter(n=>n!==a&&n!==b&&n.kind!=='frame').map(n=>pad43(n,16))];
 return compact43([start,...track47(exit,entry,obstacles,occupied),end]);
}
function lineRect47(a,b,r){
 const h=Math.abs(a[1]-b[1])<.01;
 return h?a[1]>r.top&&a[1]<r.bottom&&Math.max(a[0],b[0])>r.left&&Math.min(a[0],b[0])<r.right:a[0]>r.left&&a[0]<r.right&&Math.max(a[1],b[1])>r.top&&Math.min(a[1],b[1])<r.bottom;
}
function label47(e,points,obstacles,allSegments,used){
 const width=Math.max(25,e.label.length*8+12),pad=5,poss=[];
 for(let i=0;i<points.length-1;i++){
  const a=points[i],b=points[i+1],h=Math.abs(a[1]-b[1])<.01,len=Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
  if(len<25)continue;
  for(const fraction of [.5,.4,.6,.3,.7,.2,.8,.1,.9]){
   const x=a[0]+(b[0]-a[0])*fraction,y=a[1]+(b[1]-a[1])*fraction;
   for(const offset of [0,13,26,40,56,72,90,110]){
    const options=h?[[x,y-12-offset],[x,y+23+offset]]:[[x+width/2+10+offset,y+4],[x-width/2-10-offset,y+4]];
    for(const q of options){const rect={left:q[0]-width/2-pad,right:q[0]+width/2+pad,top:q[1]-19,bottom:q[1]+7};
     const overlap=(r)=>rect.left<r.right&&rect.right>r.left&&rect.top<r.bottom&&rect.bottom>r.top;
     let cost=offset*2+(h?0:40)+Math.abs(fraction-.5)*30-Math.min(300,len)/8;
     cost+=obstacles.filter(overlap).length*20000+used.filter(overlap).length*12000+allSegments.filter(([c,d])=>lineRect47(c,d,rect)).length*1200;
     poss.push({q,rect,cost});
    }
   }
  }
 }
 poss.sort((a,b)=>a.cost-b.cost);const best=poss[0];if(!best)return null;used.push(best.rect);return best.q;
}
const eligible47=e=>e.smart47===true&&e.type==='elbow'&&!e.waypoints?.length&&!e.points?.length&&!e.bend&&e.midX==null;
const path47=p=>'M'+p.map(q=>q.join(' ')).join(' L');
function plan47(items,edges){
 const byId=new Map(items.map(n=>[n.id,n])),occupied=[],routes=new Map(),labels=new Map(),used=[];
 // Primary traffic first; sidecar paths consume separate available tracks.
 const ordered=edges.filter(eligible47).sort((a,b)=>(a.style==='dashed')-(b.style==='dashed'));
 for(const e of ordered){const a=byId.get(e.from),b=byId.get(e.to);if(!a||!b)continue;const ps=points47(e,a,b,items,occupied);if(!ps)continue;routes.set(e.id,ps);occupied.push(...segments47(ps))}
 const obstacles=items.filter(n=>n.kind!=='frame').map(visualBounds43);
 for(const e of ordered){if(!e.label||Number.isFinite(e.lx))continue;const ps=routes.get(e.id);if(!ps)continue;const q=label47(e,ps,obstacles,occupied,used);if(q)labels.set(e.id,q)}
 return {routes,labels};
}
let planCache47=null,planModel47=null;
const oldPath47=edgePath,oldLabel47=edgeLabelPos,oldRender47=renderEdges;
function signature47(e){const a=getItem(e.from),b=getItem(e.to);return a&&b?[a.x,a.y,a.width,a.height,a.rotation,b.x,b.y,b.width,b.height,b.rotation,e.fromPort,e.toPort,e.label].join('|'):''}
// During a drag or resize other visible objects may change, even when a
// connector's endpoints are unchanged. Use current obstacle geometry rather
// than a stale occupied-track plan; a complete plan is rebuilt on release.
function cached47(e){return !drag?.saved&&!edgeDrag?.before&&planModel47===model&&planCache47?.signatures.get(e.id)===signature47(e)}
edgePath=function(e){if(eligible47(e)&&cached47(e)&&planCache47.routes.has(e.id))return path47(planCache47.routes.get(e.id));return oldPath47(e)};
edgeLabelPos=function(e,d=null){if(eligible47(e)&&!Number.isFinite(e.lx)&&cached47(e)&&planCache47.labels.has(e.id))return planCache47.labels.get(e.id);return oldLabel47(e,d)};
renderEdges=function(){if(model.edges.some(eligible47)){const es=model.edges.filter(shown),ns=model.items.filter(visible);planCache47=plan47(ns,es);planCache47.signatures=new Map(es.filter(eligible47).map(e=>[e.id,signature47(e)]));planModel47=model}else{planCache47=null;planModel47=null}return oldRender47()};
// Preview exactly the same geometry used by the editable draft.
const drawOld47=showDraft44;
showDraft44=function(d){drawOld47(d);if(d.clarify||!draftValid44(d))return;const page=pageDraft47('Preview',d),svg=draftGrid44.querySelector('.draftDiagram45');if(!svg)return;const plan=plan47(page.items,page.edges),bb=bounds(page.items);svg.replaceChildren();svg.setAttribute('viewBox',[bb.x-70,bb.y-70,bb.w+140,bb.h+140].join(' '));
 const make=(tag,attrs)=>{const el=document.createElementNS(ns45,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el};
 const defs=make('defs',{}),marker=make('marker',{id:'arrow47',viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:5,markerHeight:5,orient:'auto-start-reverse'});marker.append(make('path',{d:'M0 0L10 5L0 10Z',fill:'#64748b'}));defs.append(marker);svg.append(defs);
 for(const e of page.edges){const ps=plan.routes.get(e.id);if(ps)svg.append(make('path',{d:path47(ps),fill:'none',stroke:e.color,'stroke-width':3,'stroke-dasharray':e.style==='dashed'?'8 6':'none','marker-end':'url(#arrow47)'}))}
 for(const n of page.items){svg.append(make('rect',{x:n.x,y:n.y,width:n.width,height:n.height,rx:12,fill:'#f2f8f9',stroke:n.stroke,'stroke-width':2}));const t=make('text',{x:n.x+n.width/2,y:n.y+n.height/2,'dominant-baseline':'middle','text-anchor':'middle','font-size':Math.min(19,Math.max(10,((n.width-20)/n.label.length)*1.8)),fill:'#24415a'});t.textContent=n.label;svg.append(t)}
 for(const e of page.edges){const q=plan.labels.get(e.id);if(!q)continue;const text=make('text',{x:q[0],y:q[1],'text-anchor':'middle','font-size':15,'font-weight':600,fill:'#334a5d',stroke:'#fff','stroke-width':5,'paint-order':'stroke'});text.textContent=e.label;svg.append(text)}
};

// User-initiated, draft-only browser dictation. No recording or API submission on load.
const voice47=ai46('div','aiVoice47'),mic47=ai46('button','aiMic47'),voiceStatus47=ai46('span','aiVoiceStatus47');
mic47.id='aiMic47';mic47.type='button';mic47.setAttribute('aria-label','Dictate architecture requirements');mic47.setAttribute('aria-pressed','false');
mic47.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1M12 19v3M9 22h6"/></svg><span>Dictate</span>';
voiceStatus47.setAttribute('role','status');voiceStatus47.setAttribute('aria-live','polite');
voice47.append(mic47,voiceStatus47);aiPromptFoot46.before(voice47);
const SR47=window.SpeechRecognition||window.webkitSpeechRecognition;
let recog47=null,voiceEpoch47=0;
function setVoice47(active,msg){mic47.classList.toggle('listening47',active);mic47.setAttribute('aria-pressed',String(active));mic47.querySelector('span').textContent=active?'Stop listening':'Dictate';voiceStatus47.textContent=msg}
function stopVoice47(reason='Dictation stopped. Review the text.',abort=false){if(!recog47)return;const r=recog47;recog47=null;voiceEpoch47++;try{abort?r.abort():r.stop()}catch{}setVoice47(false,reason)}
if(!SR47){mic47.disabled=true;setVoice47(false,'Voice input is unavailable in this browser. You can type instead.')}
else{setVoice47(false,'Browser speech recognition may send audio to its provider.');mic47.onclick=()=>{
 if(recog47){stopVoice47();return}
 const r=new SR47(),epoch=++voiceEpoch47;recog47=r;r.continuous=true;r.interimResults=true;r.lang=navigator.language||'en-IN';
 const startText=promptBox.value,join=(startText&&!/\s$/.test(startText)?' ':'');let finalText='';
 const active=()=>recog47===r&&epoch===voiceEpoch47&&dialog.open;
 r.onstart=()=>{if(active())setVoice47(true,'Listening… Speak your architecture requirements.')};
 r.onresult=ev=>{if(!active())return;let live='';for(let i=0;i<ev.results.length;i++){const t=ev.results[i][0]?.transcript||'';if(ev.results[i].isFinal){if(i>=ev.resultIndex)finalText+=(finalText&&!/\s$/.test(finalText)?' ':'')+t}else live+=t}
 const text=(startText+join+finalText+(live?(finalText&&!/\s$/.test(finalText)?' ':'')+live:'')).slice(0,2400);
 if(text!==promptBox.value){promptBox.value=text;promptBox.dispatchEvent(new Event('input',{bubbles:true}))}
 voiceStatus47.textContent=text.length>=2400?'Limit reached. Review your transcript.':'Listening… '+(live?'Transcribing…':'Speak your requirements.');if(text.length>=2400)stopVoice47('2,400 character limit reached. Review your transcript.');
 };
 r.onerror=ev=>{if(active()){const msg=ev.error==='not-allowed'||ev.error==='service-not-allowed'?'Microphone or speech permission denied. Type or permit access in browser settings.':ev.error==='no-speech'?'No speech detected. Try again.':ev.error==='network'?'Speech service unavailable. Type or retry.':'Voice recognition stopped. Type or retry.';stopVoice47(msg,true)}};
 r.onend=()=>{if(active()){recog47=null;setVoice47(false,'Dictation complete. Review the transcript before generating.')}};
 try{setVoice47(true,'Starting microphone…');r.start()}catch{stopVoice47('Could not start voice recognition. Type or retry.',true)}
}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice47('Dictation paused when the page became hidden.',true)});
dialog.addEventListener('close',()=>stopVoice47('Dictation stopped.',true));
dialog.addEventListener('cancel',()=>stopVoice47('Dictation stopped.',true));
for(const btn of [aiLocalMode46,aiGeminiMode46,aiClear46,aiLocalBtn46,aiReviewBtn46,generate44,$('suggest'),$('audit'),aiClose46])btn.addEventListener('click',()=>stopVoice47('Dictation stopped. Review your text.',true),true);
starterPick44.addEventListener('change',()=>stopVoice47('Dictation stopped.',true));
promptBox.addEventListener('beforeinput',()=>stopVoice47('Dictation stopped. You can continue editing.',true));
document.title='DiagramMint · Architecture Studio v4.5.2';

// Microsoft official Azure Architecture Center icons, V25. Used only within the Azure AI document assistant architecture illustration. Artwork unchanged. See docs/ASSETS.md.
const azureDiagram48={"front":"data:image/svg+xml;base64,PHN2ZyBpZD0iYjljMjRkZjUtZTBkZC00ODM4LWEzODUtN2MxMWMyZDM0MzA0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgdmlld0JveD0iMCAwIDE4IDE4Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImFhMmVlNjk3LWU4ZDEtNGRhMS1hOGM1LTY0YzhlYmJiNzRjZiIgeDE9IjkiIHkxPSIxMy44MyIgeDI9IjkiIHkyPSIxLjA3IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDA3OGQ0IiAvPjxzdG9wIG9mZnNldD0iMC44MiIgc3RvcC1jb2xvcj0iIzVlYTBlZiIgLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48dGl0bGU+SWNvbi1uZXR3b3JraW5nLTczPC90aXRsZT48cGF0aCBkPSJNMTgsOS44M0E0LDQsMCwwLDAsMTQuNDksNiw1LjEsNS4xLDAsMCwwLDkuMjQsMS4wN2E1LjIzLDUuMjMsMCwwLDAtNSwzLjQxQTQuODMsNC44MywwLDAsMCwwLDkuMTJhNC45LDQuOSwwLDAsMCw1LjA3LDQuNzFsLjQ0LDBoOC4yMWEuNzguNzgsMCwwLDAsLjIyLDBBNC4wOSw0LjA5LDAsMCwwLDE4LDkuODNaIiBmaWxsPSJ1cmwoI2FhMmVlNjk3LWU4ZDEtNGRhMS1hOGM1LTY0YzhlYmJiNzRjZikiIC8+PHBhdGggaWQ9ImYwMjc2MTM1LTAwNzktNDg5Ny1hNTE4LTIxZWI2MzQ3MmMxNiIgZD0iTTYuNjMsNi44Mmg1LjA2djdINi42M1oiIGZpbGw9IiNmMmYyZjIiIC8+PHBhdGggaWQ9ImU1Mjg4NzhkLTJlZDctNDM5Mi05NGU2LTk5YzZmYzk3MWJjYiIgZD0iTTEyLjYxLDYuMzdsLTMuNDktMmEuMjUuMjUsMCwwLDAtLjMxLjE1czAsLjA2LDAsLjA4VjE2LjY4YS4yNS4yNSwwLDAsMCwuMjQuMjVoLjA4bDMuNDktMi4wNmEuMjUuMjUsMCwwLDAsLjE3LS4yM3YtOEEuMjYuMjYsMCwwLDAsMTIuNjEsNi4zN1oiIGZpbGw9IiM1MGU2ZmYiIC8+PC9zdmc+","apim":"data:image/svg+xml;base64,PHN2ZyBpZD0iZjc4ZWYzN2ItZmRlNC00NjFjLTk0ZTItZGNjZmYzMmRkNWQ3IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgdmlld0JveD0iMCAwIDE4IDE4Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImJmOGE5NTgzLWFhZTktNDhmZi04N2Q4LWZiOGY0NGU3ZDZiZCIgeDE9IjkiIHkxPSIxNi44MiIgeDI9IjkiIHkyPSIxLjE4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMTk4YWIzIiAvPjxzdG9wIG9mZnNldD0iMC4wOSIgc3RvcC1jb2xvcj0iIzFmOWRjNCIgLz48c3RvcCBvZmZzZXQ9IjAuMjQiIHN0b3AtY29sb3I9IiMyOGI1ZDkiIC8+PHN0b3Agb2Zmc2V0PSIwLjQiIHN0b3AtY29sb3I9IiMyZGM2ZTkiIC8+PHN0b3Agb2Zmc2V0PSIwLjU3IiBzdG9wLWNvbG9yPSIjMzFkMWYyIiAvPjxzdG9wIG9mZnNldD0iMC43OCIgc3RvcC1jb2xvcj0iIzMyZDRmNSIgLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZjliMWJiOGMtNzI4ZS00YWJmLWJjZTUtNmMxMWFjMTcwYzViIiB4MT0iOC4zNiIgeTE9IjExLjM1IiB4Mj0iOC4zNiIgeTI9IjE0LjQ2IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjYzY5YWViIiAvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzZmNGJiMiIgLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48dGl0bGU+SWNvbi13ZWItNDI8L3RpdGxlPjxwYXRoIGQ9Ik0xNC4xOCw1Ljg5QTQuODUsNC44NSwwLDAsMCw5LjIzLDEuMTgsNSw1LDAsMCwwLDQuNDgsNC40Nyw0LjYxLDQuNjEsMCwwLDAsLjUsOSw0LjY3LDQuNjcsMCwwLDAsNS4yOSwxMy41YTMsMywwLDAsMCwuNDIsMGgxLjJhMS40NywxLjQ3LDAsMCwxLS4xMS0uNTZ2MEExLjUxLDEuNTEsMCwwLDEsNywxMi4yMUg1LjZsLS4zMSwwQTMuNDEsMy40MSwwLDAsMSwxLjc3LDksMy4zMywzLjMzLDAsMCwxLDQuNjgsNS43M2wuNzYtLjEyLjI1LS43M0EzLjczLDMuNzMsMCwwLDEsOS4yMywyLjQ1LDMuNiwzLjYsMCwwLDEsMTIuOTEsNS45VjdMMTQsNy4xNWEyLjU5LDIuNTksMCwwLDEsMi4yNiwyLjQ5LDIuNjMsMi42MywwLDAsMS0yLjYyLDIuNTRoLS4xNWwtLjA4LDBoLTFBMy45MiwzLjkyLDAsMCwwLDguNTQsOWEuNjQuNjQsMCwxLDAsMCwxLjI3LDIuNjUsMi42NSwwLDAsMSwwLDUuMjkuNjQuNjQsMCwxLDAsMCwxLjI3LDMuOTIsMy45MiwwLDAsMCwzLjg3LTMuMzRoMS4wNWEuNjQuNjQsMCwwLDAsLjIsMEEzLjkxLDMuOTEsMCwwLDAsMTcuNSw5LjY0LDMuODYsMy44NiwwLDAsMCwxNC4xOCw1Ljg5WiIgZmlsbD0idXJsKCNiZjhhOTU4My1hYWU5LTQ4ZmYtODdkOC1mYjhmNDRlN2Q2YmQpIiAvPjxyZWN0IHg9IjYuOCIgeT0iMTEuMzUiIHdpZHRoPSIzLjEyIiBoZWlnaHQ9IjMuMTIiIHJ4PSIxLjU0IiBmaWxsPSJ1cmwoI2Y5YjFiYjhjLTcyOGUtNGFiZi1iY2U1LTZjMTFhYzE3MGM1YikiIC8+PC9zdmc+","app":"data:image/svg+xml;base64,PHN2ZyBpZD0iYjcwYWNmMGEtMzRiNC00YmRmLTkwMjQtNzQ5NjA0M2ZmOTE1IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgdmlld0JveD0iMCAwIDE4IDE4Ij48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImUyY2Y4NzQ2LWM5YTgtNGVlZS04NmMyLTQ5NTE5ODNjNjAzMiIgY3g9IjEzNDI4LjgxIiBjeT0iMzUxOC44NiIgcj0iNTYuNjciIGdyYWRpZW50VHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTIwMDUuMzMgLTUxOC44Mykgc2NhbGUoMC4xNSkiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAuMTgiIHN0b3AtY29sb3I9IiM1ZWEwZWYiIC8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDA3OGQ0IiAvPjwvcmFkaWFsR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiZGQyMTNkZC1kMzEzLTQ3M2MtOGZmNC0wMTMzZmQzYTkwMzMiIHgxPSI0LjQiIHkxPSIxMS40OCIgeDI9IjQuMzciIHkyPSI3LjUzIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjY2NjIiAvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZjZmNmYyIgLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYWZjYzYzYzUtMzY0OS00NDc2LWE3NDItYmNiNTNhNTY5ZjNjIiB4MT0iMTAuMTMiIHkxPSIxNS40NSIgeDI9IjEwLjEzIiB5Mj0iMTEuOSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2NjYyIgLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmY2ZjZmMiIC8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImJkODczZjBiLTk5NTQtNGFhNS1hM2RmLTlmNGM2NGU4NzI5ZCIgeDE9IjE0LjE4IiB5MT0iMTEuMTUiIHgyPSIxNC4xOCIgeTI9IjcuMzgiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNjY2MiIC8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmNmY2ZjIiAvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjx0aXRsZT5JY29uLXdlYi00MTwvdGl0bGU+PHBhdGggaWQ9ImVlNzVkZDA2LTFhY2EtNGY3Ni05ZDExLWQwNWEyODQwMjBhZCIgZD0iTTE0LjIxLDE1LjcyQTguNSw4LjUsMCwwLDEsMy43OSwyLjI4bC4wOS0uMDZhOC41LDguNSwwLDAsMSwxMC4zMywxMy41IiBmaWxsPSJ1cmwoI2UyY2Y4NzQ2LWM5YTgtNGVlZS04NmMyLTQ5NTE5ODNjNjAzMikiIC8+PHBhdGggZD0iTTYuNjksNy4yM0ExMywxMywwLDAsMSwxNS42LDMuNjVhOC40Nyw4LjQ3LDAsMCwwLTEuNDktMS40NCwxNC4zNCwxNC4zNCwwLDAsMC00LjY5LDEuMUExMi41NCwxMi41NCwwLDAsMCw1LjM0LDYuMTMsMi43NiwyLjc2LDAsMCwxLDYuNjksNy4yM1oiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuNiIgLz48cGF0aCBkPSJNMi40OCwxMC42NWExNy44NiwxNy44NiwwLDAsMC0uODMsMi42Miw3LjgyLDcuODIsMCwwLDAsLjYyLjkyYy4xOC4yMy4zNS40NC41NS42NUExNy45NCwxNy45NCwwLDAsMSwzLjksMTEuMzcsMi43NiwyLjc2LDAsMCwxLDIuNDgsMTAuNjVaIiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIwLjYiIC8+PHBhdGggZD0iTTMuNDYsNi4xMWExMiwxMiwwLDAsMS0uNjktMi45NCw4LjE1LDguMTUsMCwwLDAtMS4xLDEuNDVBMTIuNjksMTIuNjksMCwwLDAsMi4yNCw3LDIuNjksMi42OSwwLDAsMSwzLjQ2LDYuMTFaIiBmaWxsPSIjZjJmMmYyIiBvcGFjaXR5PSIwLjU1IiAvPjxjaXJjbGUgY3g9IjQuMzgiIGN5PSI4LjY4IiByPSIyLjczIiBmaWxsPSJ1cmwoI2JkZDIxM2RkLWQzMTMtNDczYy04ZmY0LTAxMzNmZDNhOTAzMykiIC8+PHBhdGggZD0iTTguMzYsMTMuNjdBMS43NywxLjc3LDAsMCwxLDguOSwxMi40YTExLjg4LDExLjg4LDAsMCwxLTIuNTMtMS44NiwyLjc0LDIuNzQsMCwwLDEtMS40OS44MywxMy4xLDEzLjEsMCwwLDAsMS40NSwxLjI4QTEyLjEyLDEyLjEyLDAsMCwwLDguMzgsMTMuOSwxLjc5LDEuNzksMCwwLDEsOC4zNiwxMy42N1oiIGZpbGw9IiNmMmYyZjIiIG9wYWNpdHk9IjAuNTUiIC8+PHBhdGggZD0iTTE0LjY2LDEzLjg4YTEyLDEyLDAsMCwxLTIuNzYtLjMyLjQxLjQxLDAsMCwxLDAsLjExLDEuNzUsMS43NSwwLDAsMS0uNTEsMS4yNCwxMy42OSwxMy42OSwwLDAsMCwzLjQyLjI0QTguMjEsOC4yMSwwLDAsMCwxNiwxMy44MSwxMS41LDExLjUsMCwwLDEsMTQuNjYsMTMuODhaIiBmaWxsPSIjZjJmMmYyIiBvcGFjaXR5PSIwLjU1IiAvPjxjaXJjbGUgY3g9IjEwLjEzIiBjeT0iMTMuNjciIHI9IjEuNzgiIGZpbGw9InVybCgjYWZjYzYzYzUtMzY0OS00NDc2LWE3NDItYmNiNTNhNTY5ZjNjKSIgLz48cGF0aCBkPSJNMTIuMzIsOC45M2ExLjgzLDEuODMsMCwwLDEsLjYxLTFBMjUuNSwyNS41LDAsMCwxLDguNDcsMy43OWExNi45MSwxNi45MSwwLDAsMS0yLTIuOTIsNy42NCw3LjY0LDAsMCwwLTEuMDkuNDJBMTguMTQsMTguMTQsMCwwLDAsNy41Myw0LjQ3LDI2LjQ0LDI2LjQ0LDAsMCwwLDEyLjMyLDguOTNaIiBmaWxsPSIjZjJmMmYyIiBvcGFjaXR5PSIwLjciIC8+PGNpcmNsZSBjeD0iMTQuMTgiIGN5PSI5LjI3IiByPSIxLjg5IiBmaWxsPSJ1cmwoI2JkODczZjBiLTk5NTQtNGFhNS1hM2RmLTlmNGM2NGU4NzI5ZCkiIC8+PHBhdGggZD0iTTE3LjM1LDEwLjU0LDE3LDEwLjM3bDAsMC0uMy0uMTYtLjA2LDBMMTYuMzgsMTBsLS4wNywwTDE2LDkuOGExLjc2LDEuNzYsMCwwLDEtLjY0LjkyYy4xMi4wOC4yNS4xNS4zOC4yMmwuMDguMDUuMzUuMTksMCwwLC44Ni40NWgwYTguNjMsOC42MywwLDAsMCwuMjktMS4xMVoiIGZpbGw9IiNmMmYyZjIiIG9wYWNpdHk9IjAuNTUiIC8+PGNpcmNsZSBjeD0iNC4zOCIgY3k9IjguNjgiIHI9IjIuNzMiIGZpbGw9InVybCgjYmRkMjEzZGQtZDMxMy00NzNjLThmZjQtMDEzM2ZkM2E5MDMzKSIgLz48Y2lyY2xlIGN4PSIxMC4xMyIgY3k9IjEzLjY3IiByPSIxLjc4IiBmaWxsPSJ1cmwoI2FmY2M2M2M1LTM2NDktNDQ3Ni1hNzQyLWJjYjUzYTU2OWYzYykiIC8+PC9zdmc+","storage":"data:image/svg+xml;base64,PHN2ZyBpZD0iZjJmMDQzNDktOGFlZS00NDEzLTg0YzktYTkwNTM2MTFiMzE5IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgdmlld0JveD0iMCAwIDE4IDE4Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImFkNGM0Zjk2LTA5YWEtNGY5MS1iYTEwLTVjYjhhZDUzMGY3NCIgeDE9IjkiIHkxPSIxNS44MyIgeDI9IjkiIHkyPSI1Ljc5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjYjNiM2IzIiAvPjxzdG9wIG9mZnNldD0iMC4yNiIgc3RvcC1jb2xvcj0iI2MxYzFjMSIgLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlNmU2ZTYiIC8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHRpdGxlPkljb24tc3RvcmFnZS04NjwvdGl0bGU+PHBhdGggZD0iTS41LDUuNzloMTdhMCwwLDAsMCwxLDAsMHY5LjQ4YS41Ny41NywwLDAsMS0uNTcuNTdIMS4wN2EuNTcuNTcsMCwwLDEtLjU3LS41N1Y1Ljc5QTAsMCwwLDAsMSwuNSw1Ljc5WiIgZmlsbD0idXJsKCNhZDRjNGY5Ni0wOWFhLTRmOTEtYmExMC01Y2I4YWQ1MzBmNzQpIiAvPjxwYXRoIGQ9Ik0xLjA3LDIuMTdIMTYuOTNhLjU3LjU3LDAsMCwxLC41Ny41N1Y1Ljc5YTAsMCwwLDAsMSwwLDBILjVhMCwwLDAsMCwxLDAsMFYyLjczQS41Ny41NywwLDAsMSwxLjA3LDIuMTdaIiBmaWxsPSIjMzdjMmIxIiAvPjxwYXRoIGQ9Ik0yLjgxLDYuODlIMTUuMThhLjI3LjI3LDAsMCwxLC4yNi4yN3YxLjRhLjI3LjI3LDAsMCwxLS4yNi4yN0gyLjgxYS4yNy4yNywwLDAsMS0uMjYtLjI3VjcuMTZBLjI3LjI3LDAsMCwxLDIuODEsNi44OVoiIGZpbGw9IiNmZmYiIC8+PHBhdGggZD0iTTIuODIsOS42OEgxNS4xOWEuMjcuMjcsMCwwLDEsLjI2LjI3djEuNDFhLjI3LjI3LDAsMCwxLS4yNi4yN0gyLjgyYS4yNy4yNywwLDAsMS0uMjYtLjI3VjEwQS4yNy4yNywwLDAsMSwyLjgyLDkuNjhaIiBmaWxsPSIjMzdjMmIxIiAvPjxwYXRoIGQ9Ik0yLjgyLDEyLjVIMTUuMTlhLjI3LjI3LDAsMCwxLC4yNi4yN3YxLjQxYS4yNy4yNywwLDAsMS0uMjYuMjdIMi44MmEuMjcuMjcsMCwwLDEtLjI2LS4yN1YxMi43N0EuMjcuMjcsMCwwLDEsMi44MiwxMi41WiIgZmlsbD0iIzI1ODI3NyIgLz48L3N2Zz4=","function":"data:image/svg+xml;base64,PHN2ZyBpZD0iYTJjODgzMDYtZmEwMy00ZTViLWIxOTItNDAxZjBiNzc4MDhiIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgdmlld0JveD0iMCAwIDE4IDE4Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImI0MDNhY2E3LWYzODctNDQzNC05NmI0LWFlMTU3ZWRjODM1ZiIgeDE9Ii0xNzUuOTkzIiB5MT0iLTM0My43MjMiIHgyPSItMTc1Ljk5MyIgeTI9Ii0zNTkuMjMyIiBncmFkaWVudFRyYW5zZm9ybT0idHJhbnNsYXRlKDIxMi41NzMgMzcwLjU0OCkgc2NhbGUoMS4xNTYgMS4wMjkpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmVhMTFiIiAvPjxzdG9wIG9mZnNldD0iMC4yODQiIHN0b3AtY29sb3I9IiNmZWE1MWEiIC8+PHN0b3Agb2Zmc2V0PSIwLjU0NyIgc3RvcC1jb2xvcj0iI2ZlYjAxOCIgLz48c3RvcCBvZmZzZXQ9IjAuOCIgc3RvcC1jb2xvcj0iI2ZmYzMxNCIgLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmZmQ3MGYiIC8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHRpdGxlPkljb24tY29tcHV0ZS0yOTwvdGl0bGU+PGc+PHBhdGggZD0iTTIuMzcsNy40NzVIMy4yYS4yNjcuMjY3LDAsMCwxLC4yNjcuMjY3djYuMTQ4YS41MzMuNTMzLDAsMCwxLS41MzMuNTMzSDIuMWEwLDAsMCwwLDEsMCwwVjcuNzQxYS4yNjcuMjY3LDAsMCwxLC4yNjctLjI2N1oiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyLjUwNyAxNi43MDUpIHJvdGF0ZSgxMzQuOTE5KSIgZmlsbD0iIzUwZTZmZiIgLz48cGF0aCBkPSJNMi4zMjUsMy42aC44MzNhLjI2Ny4yNjcsMCwwLDEsLjI2Ny4yNjd2Ni41ODNhMCwwLDAsMCwxLDAsMEgyLjU5MWEuNTMzLjUzMywwLDAsMS0uNTMzLS41MzNWMy44NjVBLjI2Ny4yNjcsMCwwLDEsMi4zMjUsMy42WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNS43NTkgMC4xMTQpIHJvdGF0ZSg0NC45MTkpIiBmaWxsPSIjMTQ5MGRmIiAvPjwvZz48Zz48cGF0aCBkPSJNMTQuNTMsNy40NzVoLjgzM2EuNTMzLjUzMywwLDAsMSwuNTMzLjUzM3Y2LjE0OGEuMjY3LjI2NywwLDAsMS0uMjY3LjI2N0gxNC44YS4yNjcuMjY3LDAsMCwxLS4yNjctLjI2N1Y3LjQ3NWEwLDAsMCwwLDEsMCwwWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIuMjIzIC03LjU1NSkgcm90YXRlKDQ1LjA4MSkiIGZpbGw9IiM1MGU2ZmYiIC8+PHBhdGggZD0iTTE1LjEwOCwzLjZoLjgzM2EwLDAsMCwwLDEsMCwwdjYuNTgzYS4yNjcuMjY3LDAsMCwxLS4yNjcuMjY3aC0uODMzYS4yNjcuMjY3LDAsMCwxLS4yNjctLjI2N1Y0LjEzMWEuNTMzLjUzMywwLDAsMSwuNTMzLS41MzNaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMS4wMjIgMS4yMjIpIHJvdGF0ZSgxMzUuMDgxKSIgZmlsbD0iIzE0OTBkZiIgLz48L2c+PHBhdGggZD0iTTguNDU5LDkuOUg0Ljg3YS4xOTMuMTkzLDAsMCwxLS4yLS4xODEuMTY2LjE2NiwwLDAsMSwuMDE4LS4wNzVMOC45OTEsMS4xM2EuMjA2LjIwNiwwLDAsMSwuMTg2LS4xMDZoNC4yNDVhLjE5My4xOTMsMCwwLDEsLjIuMTgxLjE2NS4xNjUsMCwwLDEtLjAzNS4xTDguNTM0LDcuOTY2aDQuOTI4YS4xOTMuMTkzLDAsMCwxLC4yLjE4MS4xNzYuMTc2LDAsMCwxLS4wNTIuMTIyTDUuNDIxLDE2Ljc4OGMtLjA3Ny4wNDYtLjYyNC41LS4zNTYtLjE4OWgwWiIgZmlsbD0idXJsKCNiNDAzYWNhNy1mMzg3LTQ0MzQtOTZiNC1hZTE1N2VkYzgzNWYpIiAvPjwvc3ZnPg==","search":"data:image/svg+xml;base64,PHN2ZyBpZD0iZjQ3MGUxMTItZjFkOC00YzE4LWEzODEtOWI1NGUxMWE5Y2EzIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgdmlld0JveD0iMCAwIDE4IDE4Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImIxOThmOWFkLTIyNGUtNGYzNy05OWJiLWYxYzVhMjBkMzkxNiIgeDE9IjkiIHkxPSIwLjM2IiB4Mj0iOSIgeTI9IjE4LjMxIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwLjE4IiBzdG9wLWNvbG9yPSIjNWVhMGVmIiAvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAwNzhkNCIgLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48dGl0bGU+SWNvbi13ZWItNDQ8L3RpdGxlPjxwYXRoIGQ9Ik0xOCwxMS4zMmE0LjEyLDQuMTIsMCwwLDAtMy41MS00LDUuMTUsNS4xNSwwLDAsMC01LjI1LTUsNS4yNSw1LjI1LDAsMCwwLTUsMy40OUE0Ljg2LDQuODYsMCwwLDAsMCwxMC41OWE1LDUsMCwwLDAsNS4wNyw0LjgybC40NCwwaDguMjFhLjc4Ljc4LDAsMCwwLC4yMiwwQTQuMTMsNC4xMywwLDAsMCwxOCwxMS4zMloiIGZpbGw9InVybCgjYjE5OGY5YWQtMjI0ZS00ZjM3LTk5YmItZjFjNWEyMGQzOTE2KSIgLz48cGF0aCBkPSJNMTIuMzMsNi41OWEzLjA3LDMuMDcsMCwwLDAtNS42MS44NSwzLjE2LDMuMTYsMCwwLDAsLjMzLDIuMjdMNC43MSwxMi4wOGEuNzkuNzksMCwwLDAsMCwxLjEyLjc4Ljc4LDAsMCwwLC41Ni4yMy43Ni43NiwwLDAsMCwuNTYtLjIzbDIuMzMtMi4zNmEzLjE0LDMuMTQsMCwwLDAsLjgxLjMzLDMuMDgsMy4wOCwwLDAsMCwzLjM2LTQuNThabS0uNTQsMi4xQTIuMTYsMi4xNiwwLDAsMSw5LjcsMTAuMzRhMS43OSwxLjc5LDAsMCwxLS41MS0uMDcsMS44NywxLjg3LDAsMCwxLS43LS4zMiwyLjEzLDIuMTMsMCwwLDEtLjU2LS41NiwyLjE3LDIuMTcsMCwwLDEtLjMxLTEuNzNBMi4xNCwyLjE0LDAsMCwxLDkuNyw2YTIuMzEsMi4zMSwwLDAsMSwuNTIuMDYsMi4xOCwyLjE4LDAsMCwxLDEuMzIsMUEyLjEzLDIuMTMsMCwwLDEsMTEuNzksOC42OVoiIGZpbGw9IiNmMmYyZjIiIC8+PGVsbGlwc2UgY3g9IjkuNjkiIGN5PSI4LjE4IiByeD0iMi4xNSIgcnk9IjIuMTYiIGZpbGw9IiM4M2I5ZjkiIC8+PC9zdmc+","openai":"data:image/svg+xml;base64,PHN2ZyBpZD0idXVpZC1hZGJkYWU4ZS01YTQxLTQ2ZDEtOGMxOC1hYTczY2RiZmVlMzIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjE4IiBoZWlnaHQ9IjE4IiB2aWV3Qm94PSIwIDAgMTggMTgiPjxkZWZzPjxyYWRpYWxHcmFkaWVudCBpZD0idXVpZC0yYTc0MDdhYS1iNzg3LTQ4ZGQtYTk2YS0wZDgxYWI2ZTkzYmIiIGN4PSItNjcuOTgxIiBjeT0iNzkzLjE5OSIgcj0iLjQ1IiBncmFkaWVudFRyYW5zZm9ybT0idHJhbnNsYXRlKC0xNzkzOS4wMyAyMDM2OC4wMjkpIHJvdGF0ZSg0NSkgc2NhbGUoMjUuMDkxIC0zNC4xNDkpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjODNiOWY5IiAvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAwNzhkNCIgLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cGF0aCBkPSJtMCwyLjd2MTIuNmMwLDEuNDkxLDEuMjA5LDIuNywyLjcsMi43aDEyLjZjMS40OTEsMCwyLjctMS4yMDksMi43LTIuN1YyLjdjMC0xLjQ5MS0xLjIwOS0yLjctMi43LTIuN0gyLjdDMS4yMDksMCwwLDEuMjA5LDAsMi43Wk0xMC44LDB2My42YzAsMy45NzYsMy4yMjQsNy4yLDcuMiw3LjJoLTMuNmMtMy45NzYsMC03LjE5OSwzLjIyMi03LjIsNy4xOTh2LTMuNTk4YzAtMy45NzYtMy4yMjQtNy4yLTcuMi03LjJoMy42YzMuOTc2LDAsNy4yLTMuMjI0LDcuMi03LjJaIiBmaWxsPSJ1cmwoI3V1aWQtMmE3NDA3YWEtYjc4Ny00OGRkLWE5NmEtMGQ4MWFiNmU5M2JiKSIgc3Ryb2tlLXdpZHRoPSIwIiAvPjwvc3ZnPg==","identity":"data:image/svg+xml;base64,PHN2ZyBpZD0idXVpZC1mZGQ3NjgwZS04YWNlLTQ0MWEtOGEzYS03MzQxMGMzYjFmMjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjE4IiBoZWlnaHQ9IjE4IiB2aWV3Qm94PSIwIDAgMTggMTgiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0idXVpZC0zOGMwNzk3Ny1hYjlhLTQ4ZWItYTY2OC1jZGEzMTAyYmJkODUiIHgxPSI3LjY5NyIgeTE9Ijc3OS4xNjgiIHgyPSIxNC4wODIiIHkyPSI3ODYuNjMxIiBncmFkaWVudFRyYW5zZm9ybT0idHJhbnNsYXRlKDAgNzkxLjUxNikgc2NhbGUoMSAtMSkiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMyMjUwODYiIC8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDA1NWM1IiAvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJ1dWlkLWFlZDRhN2JjLWIzODAtNGMzNC1iODQxLTJkMGYzNGQyNGYxNyIgeDE9IjYuMzY0IiB5MT0iNzc4LjE2NCIgeDI9IjYuMzY0IiB5Mj0iNzk0LjQxMiIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSgwIDc5MS41MTYpIHNjYWxlKDEgLTEpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNmRmIiAvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAyOTRlNCIgLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0idXVpZC1lMmE3YjdmMi1iZjE2LTRhNzYtYmEyNy03ZDE0OWFiOGExOTQiIHgxPSI5LjAwMSIgeTE9Ijc3NS45NTYiIHgyPSI5LjAwMSIgeTI9Ijc5NC44NDUiIGdyYWRpZW50VHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCA3OTEuNTE2KSBzY2FsZSgxIC0xKSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzQ0ZGJmOSIgLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNjYmY4ZmYiIC8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InV1aWQtYzY3ZjMzNjQtMDcxYy00MWY5LWExNzUtZDNkZTFmODM3ZTBhIiB4MT0iMTMuNSIgeTE9Ijc3NC43MjEiIHgyPSIxMy41IiB5Mj0iNzkwLjc4MiIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSgwIDc5MS41MTYpIHNjYWxlKDEgLTEpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDQxNjQyIiAvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzA0MTY0MiIgc3RvcC1vcGFjaXR5PSIuMjUiIC8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PGc+PHBhdGggZD0ibTE3LjY0Nyw5LjkwNkwxMC4xNDcsMS40NDVjLS41OTktLjY3Ni0xLjY5NC0uNjc2LTIuMjk0LDBMLjM1Myw5LjkwNmMtLjU3OS42NTQtLjQyOCwxLjY0MS4zMjMsMi4xMTFsNy40OTksNC42ODhjLjUuMzEzLDEuMTQ4LjMxMywxLjY0OCwwbDcuNDk5LTQuNjg4Yy43NTEtLjQ2OS45MDItMS40NTcuMzIzLTIuMTExaDBaIiBmaWxsPSJ1cmwoI3V1aWQtMzhjMDc5NzctYWI5YS00OGViLWE2NjgtY2RhMzEwMmJiZDg1KSIgc3Ryb2tlLXdpZHRoPSIwIiAvPjxwYXRoIGQ9Im0xMC4xNDgsMS40NDVjLS41OTktLjY3Ni0xLjY5NC0uNjc2LTIuMjk0LDBMLjM1NCw5LjkwNmMtLjU3OS42NTQtLjQyOCwxLjY0MS4zMjMsMi4xMTEsMCwwLDIuNzc2LDEuNzM1LDMuMTI2LDEuOTU0LjM4OC4yNDIsMS4wMzMuNTExLDEuNzE1LjUxMS42MjEsMCwxLjE5Ny0uMTgsMS42NzYtLjQ4NywwLDAsMCwwLC4wMDItLjAwMWwxLjgwNC0xLjEyOC00LjM2NC0yLjcyOCw0LjQ3NC01LjA0N2MuNTUtLjYyNywxLjM3Ny0xLjAyNiwyLjMwMi0xLjAyNi40NzIsMCwuOTE3LjEwNywxLjMxNC4yOTJsLTIuNTc5LTIuOTA5di0uMDAyWiIgZmlsbD0idXJsKCN1dWlkLWFlZDRhN2JjLWIzODAtNGMzNC1iODQxLTJkMGYzNGQyNGYxNykiIHN0cm9rZS13aWR0aD0iMCIgLz48cG9seWdvbiBwb2ludHM9IjQuNjM2IDEwLjEzOCA0LjY4OCAxMC4xNyA5LjAwMSAxMi44NjYgOS4wMDEgMTIuODY2IDEzLjM2NSAxMC4xMzggMTMuMzY2IDEwLjEzOCAxMy4zNjUgMTAuMTM4IDkuMDAxIDUuMjE0IDQuNjM2IDEwLjEzOCIgZmlsbD0idXJsKCN1dWlkLWUyYTdiN2YyLWJmMTYtNGE3Ni1iYTI3LTdkMTQ5YWI4YTE5NCkiIHN0cm9rZS13aWR0aD0iMCIgLz48cGF0aCBkPSJtOS4wMDEsMTYuOTM5Yy4yODcsMCwuNTc0LS4wNzguODI0LS4yMzRsNy40OTktNC42ODhjLjc1MS0uNDY5LjkwMi0xLjQ1Ny4zMjMtMi4xMTFMMTAuMTQ4LDEuNDQ1Yy0uMy0uMzM4LS43MjMtLjUwNy0xLjE0Ny0uNTA3djE2LjAwMVoiIGZpbGw9InVybCgjdXVpZC1jNjdmMzM2NC0wNzFjLTQxZjktYTE3NS1kM2RlMWY4MzdlMGEpIiBmaWxsLW9wYWNpdHk9Ii41IiBpc29sYXRpb249Imlzb2xhdGUiIG9wYWNpdHk9Ii41IiBzdHJva2Utd2lkdGg9IjAiIC8+PC9nPjxnPjxwYXRoIGlkPSJ1dWlkLWY2NjQ4ZDg2LTA0OGEtNGY0MC1hNmRmLTdjZTEyMDExNmE5OCIgZD0ibTE2LjUxMiwxMC44MzFjLjQ2NC0uNDU4LjQ2OC0xLjIwNi4wMS0xLjY3LS4wMDMtLjAwMy0uMDA2LS4wMDYtLjAxLS4wMWgwbC0yLjAzNS0yLjAzNWMtLjQ2MS0uNDYxLTEuMjA4LS40NjEtMS42NjksMGgwbC0yLjAzNSwyLjAzNWMtLjQ1Ni40NjctLjQ1NiwxLjIxMywwLDEuNjc5bDEuNywxLjdjLjA2MS4wNjMuMDk0LjE0Ny4wOTIuMjM0djMuMTU1Yy0uMDAzLjEwOC4wNDEuMjEzLjEyMi4yODVsLjc3My43NzNjLjA5NS4xMDQuMjU1LjExMi4zNTkuMDE3LjAwNi0uMDA1LjAxMi0uMDExLjAxNy0uMDE3bC43NDMtLjc0M2gwbC40NDgtLjQ0OGMuMDU4LS4wNTkuMDU4LS4xNTQsMC0uMjE0bC0uMzE2LS4zMTVjLS4wNjctLjA1OS0uMDc0LS4xNjItLjAxNC0uMjMuMDA1LS4wMDUuMDA5LS4wMS4wMTQtLjAxNGwuMzE2LS4zMTZjLjA1OS0uMDYzLjA1OS0uMTYxLDAtLjIyNGwtLjMxNi0uMzE2Yy0uMDY1LS4wNTQtLjA3My0uMTUtLjAxOS0uMjE1LjAwNi0uMDA3LjAxMi0uMDEzLjAxOS0uMDE5bC4zMTYtLjMyNmMuMDU4LS4wNTkuMDU4LS4xNTQsMC0uMjE0bC0uNDQ4LS40NDh2LS4xNjNsMS45MzQtMS45NDRabS0yLjg3LTMuMjI2Yy4zNzEsMCwuNjcyLjMwMS42NzIuNjcycy0uMzAxLjY3Mi0uNjcyLjY3Mi0uNjcyLS4zMDEtLjY3Mi0uNjcyaDBjMC0uMzcxLjMwMS0uNjcyLjY3Mi0uNjcyWiIgZmlsbD0iI2ZmY2EwMCIgc3Ryb2tlLXdpZHRoPSIwIiAvPjxwYXRoIGlkPSJ1dWlkLWUxNjk3YmY0LThlNWQtNGQ2Mi05MGM5LTY1NjlkNzlkNDk0NCIgZD0ibTEzLjEzMywxNi4wNDJoMGMuMDU1LjA1Ny4xNDUuMDU4LjIwMS4wMDMuMDMxLS4wMy4wNDctLjA3Mi4wNDMtLjExNXYtMi42MDVjLjAwMi0uMDUxLS4wMjEtLjEtLjA2MS0uMTMyaDBjLS4wNjQtLjA0NS0uMTUzLS4wMy0uMTk5LjAzNC0uMDIuMDI5LS4wMjkuMDY0LS4wMjUuMDk4djIuNTU1Yy0uMDIuMDU4LS4wMDQuMTIyLjA0MS4xNjNaIiBmaWxsPSIjZmY5MzAwIiBpc29sYXRpb249Imlzb2xhdGUiIG9wYWNpdHk9Ii43NSIgc3Ryb2tlLXdpZHRoPSIwIiAvPjxyZWN0IGlkPSJ1dWlkLWM5MzBkNGMyLTlmNDEtNDhjNy1hZGY3LWFjYmQ3M2FmNmZiZiIgeD0iMTIuMDE0IiB5PSI5LjgzNCIgd2lkdGg9IjMuMzQ4IiBoZWlnaHQ9Ii4zOTciIHJ4PSIuMTgzIiByeT0iLjE4MyIgZmlsbD0iI2ZmOTMwMCIgaXNvbGF0aW9uPSJpc29sYXRlIiBvcGFjaXR5PSIuNzUiIHN0cm9rZS13aWR0aD0iMCIgLz48cmVjdCBpZD0idXVpZC03NTVhYWE0Ni04Yjg5LTQ1ZjUtOWRhMC04YTQyNzgyYzVkZGQiIHg9IjEyLjAxNCIgeT0iMTAuNDc1IiB3aWR0aD0iMy4zNDgiIGhlaWdodD0iLjM5NyIgcng9Ii4xODMiIHJ5PSIuMTgzIiBmaWxsPSIjZmY5MzAwIiBpc29sYXRpb249Imlzb2xhdGUiIG9wYWNpdHk9Ii43NSIgc3Ryb2tlLXdpZHRoPSIwIiAvPjwvZz48L3N2Zz4=","vault":"data:image/svg+xml;base64,PHN2ZyBpZD0iYmM5MzE2OWEtMjRjNC00Njg2LTlmMzctYzdlNGY1M2IzZDM0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgdmlld0JveD0iMCAwIDE4IDE4Ij48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImZiMTE0YzkzLTdjMTYtNDU0MC04OTlhLTA3OTYwNDE2MjllNiIgY3g9IjkiIGN5PSI5IiByPSI4LjUiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAuMTgiIHN0b3AtY29sb3I9IiM1ZWEwZWYiIC8+PHN0b3Agb2Zmc2V0PSIwLjU2IiBzdG9wLWNvbG9yPSIjNWM5ZmVlIiAvPjxzdG9wIG9mZnNldD0iMC42OSIgc3RvcC1jb2xvcj0iIzU1OWNlZCIgLz48c3RvcCBvZmZzZXQ9IjAuNzgiIHN0b3AtY29sb3I9IiM0YTk3ZTkiIC8+PHN0b3Agb2Zmc2V0PSIwLjg2IiBzdG9wLWNvbG9yPSIjMzk5MGU0IiAvPjxzdG9wIG9mZnNldD0iMC45MyIgc3RvcC1jb2xvcj0iIzIzODdkZSIgLz48c3RvcCBvZmZzZXQ9IjAuOTkiIHN0b3AtY29sb3I9IiMwODdiZDYiIC8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDA3OGQ0IiAvPjwvcmFkaWFsR3JhZGllbnQ+PHJhZGlhbEdyYWRpZW50IGlkPSJlYzQ3OGJkMy01YjM4LTRlN2YtYjY2MS0xMWYzNTU1NzhiZmYiIGN4PSIzOC45NSIgY3k9IjE4Mi4wNyIgcj0iOS44OCIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSgtMjguNzEgLTE2My4yNCkgc2NhbGUoMC45NCAwLjk0KSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMC4yNyIgc3RvcC1jb2xvcj0iI2ZmZDcwZiIgLz48c3RvcCBvZmZzZXQ9IjAuNDkiIHN0b3AtY29sb3I9IiNmZmNiMTIiIC8+PHN0b3Agb2Zmc2V0PSIwLjg4IiBzdG9wLWNvbG9yPSIjZmVhYzE5IiAvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZlYTExYiIgLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48dGl0bGU+SWNvbi1zZWN1cml0eS0yNDU8L3RpdGxlPjxwYXRoIGlkPSJhYWNmODMxMS1hMzE3LTQwMGYtYjYxMy03NGJkMDBkYTVjZTMiIGQ9Ik05LC41QTguNSw4LjUsMCwxLDAsMTcuNSw5LDguNTEsOC41MSwwLDAsMCw5LC41Wk05LDE2LjM0QTcuMzQsNy4zNCwwLDEsMSwxNi4zNCw5LDcuMzQsNy4zNCwwLDAsMSw5LDE2LjM0WiIgZmlsbD0idXJsKCNmYjExNGM5My03YzE2LTQ1NDAtODk5YS0wNzk2MDQxNjI5ZTYpIiAvPjxjaXJjbGUgY3g9IjkiIGN5PSI5IiByPSI3LjM0IiBmaWxsPSIjZmZmIiAvPjxnPjxwYXRoIGlkPSJiZDk4M2M0MS1kYjczLTQwZWMtYTRmNC1kYTEyMTNmYzk5MjQiIGQ9Ik0xMy40NCw3LjMzYTEuODQsMS44NCwwLDAsMCwwLTIuNTloMEwxMC4yOSwxLjU4YTEuODMsMS44MywwLDAsMC0yLjU4LDBoMEw0LjU2LDQuNzRhMS44NCwxLjg0LDAsMCwwLDAsMi41OUw3LjE4LDEwYS41MS41MSwwLDAsMSwuMTUuMzZ2NC44OGEuNjMuNjMsMCwwLDAsLjE4LjQ0bDEuMiwxLjJhLjQxLjQxLDAsMCwwLC41OCwwbDEuMTYtMS4xNmgwbC42OC0uNjhhLjI1LjI1LDAsMCwwLDAtLjM0bC0uNDktLjQ5YS4yNy4yNywwLDAsMSwwLS4zN2wuNDktLjQ5YS4yNS4yNSwwLDAsMCwwLS4zNGwtLjQ5LS40OWEuMjcuMjcsMCwwLDEsMC0uMzdsLjQ5LS40OWEuMjUuMjUsMCwwLDAsMC0uMzRsLS42OC0uNjl2LS4yNVpNOSwyLjM1QTEsMSwwLDAsMSw5LDQuNDIsMSwxLDAsMSwxLDksMi4zNVoiIGZpbGw9InVybCgjZWM0NzhiZDMtNWIzOC00ZTdmLWI2NjEtMTFmMzU1NTc4YmZmKSIgLz48cGF0aCBpZD0iYWQyZTdlNDQtOWJmZC00Nzc1LThiZjQtOGVmMjZhNTQ0OTIxIiBkPSJNOC4xOCwxNS4zaDBhLjIzLjIzLDAsMCwwLC4zOC0uMTd2LTRhLjI0LjI0LDAsMCwwLS4xMS0uMmgwYS4yMi4yMiwwLDAsMC0uMzQuMnY0QS4yOC4yOCwwLDAsMCw4LjE4LDE1LjNaIiBmaWxsPSIjZmY5MzAwIiBvcGFjaXR5PSIwLjc1IiAvPjxyZWN0IGlkPSJhOTk2ZmJmZi0zOTM2LTRiMjQtYjQwNy0zNjkzMzZjMTQzYmEiIHg9IjYuNDgiIHk9IjUuNzkiIHdpZHRoPSI1LjE3IiBoZWlnaHQ9IjAuNjEiIHJ4PSIwLjI4IiBmaWxsPSIjZmY5MzAwIiBvcGFjaXR5PSIwLjc1IiAvPjxyZWN0IGlkPSJiYjEyZDMxYy0zMzUyLTRhMTgtODdkZC1hMTY5YTRhODcyMWQiIHg9IjYuNDgiIHk9IjYuNzgiIHdpZHRoPSI1LjE3IiBoZWlnaHQ9IjAuNjEiIHJ4PSIwLjI4IiBmaWxsPSIjZmY5MzAwIiBvcGFjaXR5PSIwLjc1IiAvPjwvZz48L3N2Zz4=","monitor":"data:image/svg+xml;base64,PHN2ZyBpZD0iZTRlNzY0Y2QtMmU3My00NzJmLWI4OGEtYmY4YmZjMmMyOTk0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgdmlld0JveD0iMCAwIDE4IDE4Ij48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImFjOGIzMmRhLTMwY2EtNGI5Mi04ZDBmLThkMmQ1ZWYyNzhhMCIgY3g9IjUuNzIiIGN5PSI3LjQ1IiByPSI4LjQyIiBncmFkaWVudFRyYW5zZm9ybT0idHJhbnNsYXRlKDMuMjMgMS41MSkgc2NhbGUoMS4wMSAxLjAxKSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMC4xOCIgc3RvcC1jb2xvcj0iIzVlYTBlZiIgLz48c3RvcCBvZmZzZXQ9IjAuNTYiIHN0b3AtY29sb3I9IiM1YzlmZWUiIC8+PHN0b3Agb2Zmc2V0PSIwLjY5IiBzdG9wLWNvbG9yPSIjNTU5Y2VkIiAvPjxzdG9wIG9mZnNldD0iMC43OCIgc3RvcC1jb2xvcj0iIzRhOTdlOSIgLz48c3RvcCBvZmZzZXQ9IjAuODYiIHN0b3AtY29sb3I9IiMzOTkwZTQiIC8+PHN0b3Agb2Zmc2V0PSIwLjkzIiBzdG9wLWNvbG9yPSIjMjM4N2RlIiAvPjxzdG9wIG9mZnNldD0iMC45OSIgc3RvcC1jb2xvcj0iIzA4N2JkNiIgLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwMDc4ZDQiIC8+PC9yYWRpYWxHcmFkaWVudD48cmFkaWFsR3JhZGllbnQgaWQ9ImE5OTU0ODIwLWNiMzgtNDk0My05ODQyLWYwYTU2OGQyYjAxNSIgY3g9IjI4LjE4IiBjeT0iMjAyLjI5IiByPSIyLjciIGdyYWRpZW50VHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTE3Ljc3IC0xODUuMDEpIHNjYWxlKDAuOTUpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwLjE5IiBzdG9wLWNvbG9yPSIjOGM4ZTkwIiAvPjxzdG9wIG9mZnNldD0iMC4zNSIgc3RvcC1jb2xvcj0iIzg0ODY4OCIgLz48c3RvcCBvZmZzZXQ9IjAuNiIgc3RvcC1jb2xvcj0iIzZlNzA3MSIgLz48c3RvcCBvZmZzZXQ9IjAuOTEiIHN0b3AtY29sb3I9IiM0YTRiNGMiIC8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjM2UzZjNmIiAvPjwvcmFkaWFsR3JhZGllbnQ+PC9kZWZzPjx0aXRsZT5JY29uLW1hbmFnZS0zMTc8L3RpdGxlPjxlbGxpcHNlIGN4PSI5IiBjeT0iOSIgcng9IjguNSIgcnk9IjguNDciIGZpbGw9InVybCgjYWM4YjMyZGEtMzBjYS00YjkyLThkMGYtOGQyZDVlZjI3OGEwKSIgLz48ZWxsaXBzZSBjeD0iOSIgY3k9IjkiIHJ4PSI3LjQiIHJ5PSI3LjM3IiBmaWxsPSIjZmZmIiAvPjxwYXRoIGQ9Ik0yLjcyLDkuNDRhNi4yNCw2LjI0LDAsMCwwLDEuODIsNGwyLTJhMy41MywzLjUzLDAsMCwxLTEtMloiIGZpbGw9IiM5Y2ViZmYiIC8+PHBhdGggZD0iTTEzLjEzLDQuMjdBNi4yNSw2LjI1LDAsMCwwLDkuNDQsMi43NFY1LjUzYTMuNDEsMy40MSwwLDAsMSwxLjcxLjdaIiBmaWxsPSIjMzJiZWRkIiAvPjxwYXRoIGQ9Ik00Ljg3LDQuMjdsMiwyYTMuNDEsMy40MSwwLDAsMSwxLjcxLS43VjIuNzRBNi4yNSw2LjI1LDAsMCwwLDQuODcsNC4yN1oiIGZpbGw9IiMzMmJlZGQiIC8+PHBhdGggZD0iTTExLjc4LDYuODVhMy42LDMuNiwwLDAsMSwuNzEsMS43MWgyLjc5YTYuMTYsNi4xNiwwLDAsMC0xLjUzLTMuNjdaIiBmaWxsPSIjMzJiZWRkIiAvPjxwYXRoIGQ9Ik02LjIyLDYuODVsLTItMkE2LjE2LDYuMTYsMCwwLDAsMi43Miw4LjU2SDUuNTFBMy42LDMuNiwwLDAsMSw2LjIyLDYuODVaIiBmaWxsPSIjNTBlNmZmIiAvPjxwYXRoIGQ9Ik0xNC4xNCw3YS40NS40NSwwLDAsMC0uNTctLjI1TDkuNDUsOC40MWwuMzIuODEsNC4xMi0xLjYzQS40NC40NCwwLDAsMCwxNC4xNCw3WiIgZmlsbD0iI2YwNDA0OSIgLz48ZWxsaXBzZSBjeD0iOSIgY3k9IjkiIHJ4PSIxLjIiIHJ5PSIxLjIiIGZpbGw9InVybCgjYTk5NTQ4MjAtY2IzOC00OTQzLTk4NDItZjBhNTY4ZDJiMDE1KSIgLz48L3N2Zz4="};

// DiagramMint v4.5.3 architecture gallery and purposeful motion walkthroughs.
const meta48=[
 ['Azure Arc · GitOps','Fleet onboarding, Flux and rolling updates','Cloud','Azure'],
 ['AKS · Hub and spoke','Subnet boundaries, node pools, private access and egress','Cloud','Azure'],
 ['AWS · Resilient VPC','Two availability zones, load balancing and replication','Cloud','AWS'],
 ['GCP · Three-tier web app','Serverless application with private data and events','Cloud','GCP'],
 ['C4 · System and containers','Application boundaries and external dependencies','Design',''],
 ['UML · Class relationships','Domain class associations and multiplicity','Design',''],
 ['ERD · Orders and customers','Primary and foreign keys','Design',''],
 ['Motion · Service mesh walkthrough','Request, database, event and monitoring flow','Motion',''],
 ['Azure · AI document assistant','Official Azure icons; secure ingestion and retrieval-augmented generation','Cloud','Azure'],
 ['DevSecOps · GitOps delivery','Commit, test, scan, publish and deploy','Operations',''],
 ['AIOps · Incident recovery','Collect, correlate, approve, recover and verify','Operations',''],
 ['Zero Trust · Access gateway','Identity, device posture, allow/deny and audit','Security','']
];
const origExample48=example,blue48='#2369d9',teal48='#078b78',purple48='#7559c9',warm48='#bd7b1d';
function frame48(p,x,y,w,h,label,fill='#f6f9fd',stroke='#9ab0c7'){p.items.push({id:uid(),kind:'frame',x,y,width:w,height:h,label,layer:'Architecture',z:1,fill,stroke})}
function title48(p,label,x=0,y=0,w=1800){p.items.push({id:uid(),kind:'text',x,y,width:w,height:45,label,text:label,layer:'Architecture',z:10,fill:'#ffffff',stroke:'#8ca6c7'})}
function node48(p,x,y,label,symbol,color=blue48,asset=''){const n={id:uid(),kind:'node',x:x-84,y:y-52,width:168,height:104,label,type:catalog47(label.replaceAll('\n',' ')),symbol,tint:color,src:asset&&azureDiagram48[asset]||'',iconOnly:true,layer:'Architecture',z:10,fill:'#ffffff',stroke:color};p.items.push(n);return n}
function edge48(p,a,b,label,color=blue48,style='solid',ports){const [x,y]=centerOf(a),[u,v]=centerOf(b),side=ports?.[0]||(Math.abs(u-x)>Math.abs(v-y)?u>x?'right':'left':v>y?'bottom':'top'),to=ports?.[1]||({right:'left',left:'right',bottom:'top',top:'bottom'}[side]);p.edges.push({id:uid(),from:a.id,to:b.id,type:'elbow',fromPort:side,toPort:to,style,width:2.2,color,label,startMarker:'none',endMarker:'arrow',smart47:true})}
function sequence48(p,steps){p.timeline45=steps.map(([label,idx,effect='Comet',color=blue48,reverse=false],j)=>({id:uid(),label,kind:'edge',ids:idx.map(i=>p.edges[i]?.id).filter(Boolean),effect,color,duration:2,gap:j?.2:0,reverse})).filter(s=>s.ids.length);p.timelineLoop45=true;p.timelineRate45=1}
const seq48=[
 [['Commit desired state',[11]],['Connect clusters',[0,1,2,3,4]],['Assign and reconcile',[5,6],'Reveal',teal48],['Watch and pull',[7,8],'Dashes',warm48],['Deploy and rolling update',[9,10],'Pulse',teal48]],
 [['Ingress through WAF',[0,1,2,3]],['Execute workload paths',[4,5,6,7],'Reveal',teal48],['Secrets and registry access',[8,9,10,11],'Pulse',purple48],['Hub egress',[12,13,14,15,16,17],'Dashes',warm48],['External services',[18,19,20,21,22,23,24],'Comet',teal48]],
 [['HTTPS entry',[0,1]],['Balanced application traffic',[2,6]],['Database queries',[5,9],'Reveal',teal48],['Multi-AZ replication',[10],'Dashes',purple48],['NAT egress',[3,4,7,8],'Pulse',warm48]],
 [['HTTPS and edge policy',[0,1,2]],['Storefront and API',[3,4]],['Private SQL access',[5],'Reveal',teal48],['Publish and export events',[6,7],'Pulse',warm48]],
 [['Customer journey',[0,1]],['Persist orders',[2],'Trace',teal48],['External payments',[3],'Reveal',purple48]],
 [['Customer association',[0],'Trace',purple48],['Order composition',[1],'Trace',purple48],['Product reference',[2],'Trace',blue48]],
 [['Customer foreign key',[0],'Trace',teal48],['Order items',[1],'Trace',teal48],['Product reference',[2],'Trace',blue48]],
 [['Request entry',[0,1]],['Database query',[2],'Reveal',teal48],['Publish event',[3],'Comet',purple48],['Worker consumption',[4],'Pulse',teal48],['Telemetry',[5],'Dashes',warm48]]
];
function detail48(i){
 const p={name:meta48[i][0],version:7,items:[],edges:[],background:'paper',clean:true};const f=(...args)=>frame48(p,...args),n=(...args)=>node48(p,...args),e=(...args)=>edge48(p,...args);
 if(i===8){
 title48(p,'Azure AI document assistant / Retrieval-augmented generation');
 f(240,275,250,250,'PUBLIC EDGE','#f1f7ff','#9bb7dc');f(530,275,485,250,'APPLICATION / authenticated API','#f3f9ff','#99b8df');f(1055,95,755,570,'PRIVATE AI & DATA SERVICES','#eff9f5','#9bc7b8');f(530,705,1280,285,'IDENTITY, SECRETS & OBSERVABILITY','#f9f6ff','#b8a4db');
 const client=n(100,400,'Client','user','#64748b'),front=n(365,400,'Azure Front Door\nwith WAF','shield',blue48,'front'),api=n(660,400,'Azure API Management','gate',blue48,'apim'),app=n(890,400,'Azure App Service','code',blue48,'app');
 const blob=n(1180,215,'Azure Blob Storage','volume',teal48,'storage'),fn=n(1410,215,'Azure Functions','run',teal48,'function'),search=n(1650,215,'Azure AI Search','db',teal48,'search'),llm=n(1410,510,'Azure OpenAI','code',purple48,'openai');
 const identity=n(690,865,'Managed identity','lock',purple48,'identity'),vault=n(1040,865,'Azure Key Vault','lock',purple48,'vault'),monitor=n(1530,865,'Azure Monitor','monitor',warm48,'monitor');
 e(client,front,'HTTPS');e(front,api,'Protected request');e(api,app,'Authorized request');e(app,blob,'Upload documents',teal48,'solid',['top','left']);e(blob,fn,'Blob-created event',teal48);e(fn,search,'Index content',teal48);e(app,search,'Retrieve passages',teal48,'solid',['right','bottom']);e(app,llm,'Grounded prompt',purple48);e(app,identity,'Acquire token',purple48,'dashed',['bottom','top']);e(app,vault,'Read config',purple48,'dashed',['bottom','top']);e(app,monitor,'Metrics and traces',warm48,'dashed',['bottom','top']);
 title48(p,'Illustrative architecture • Microsoft Azure service icons • No resources provisioned',0,1040,1800);
 sequence48(p,[['Secure request',[0,1,2]],['Document ingestion',[3,4,5],'Comet',teal48],['Retrieve relevant passages',[6],'Reveal',teal48],['Generate grounded answer',[7],'Comet',purple48],['Return answer via API and edge',[2,1,0],'Comet',blue48,true],['Identity and secrets',[8,9],'Dashes',purple48],['Monitor application',[10],'Pulse',warm48]]);
 }
 if(i===9){
 title48(p,'DevSecOps / Secure GitOps delivery');
 f(230,100,715,285,'CONTINUOUS INTEGRATION','#eef6ff','#9bb7dc');f(990,100,730,285,'ARTIFACT & RELEASE MANAGEMENT','#eff9f5','#9bc7b8');f(990,470,730,295,'AKS / PRIVATE APPLICATION NETWORK','#f4f7ff','#b2bfe2');f(230,470,715,295,'SECURITY & EVIDENCE','#fff8ef','#d8bd8c');
 const dev=n(90,245,'Developer','user','#64748b'),git=n(350,245,'GitHub repository','repo'),ci=n(580,245,'GitHub Actions','flow'),test=n(820,245,'Unit & integration tests','config'),scan=n(410,610,'Trivy security scan','shield',warm48),report=n(730,610,'Test & scan evidence','config',warm48),reg=n(1120,245,'Azure Container Registry','volume',teal48),argo=n(1500,245,'Argo CD','flow',teal48),aks=n(1120,615,'Azure Kubernetes Service','cluster'),roll=n(1500,615,'Application deployment','pods');
 e(dev,git,'Commit');e(git,ci,'Trigger');e(ci,test,'Run tests');e(ci,scan,'Scan image',warm48,'dashed',['bottom','top']);e(test,report,'Test report',warm48,'dashed',['bottom','top']);e(scan,report,'Scan result',warm48);e(test,reg,'Publish after checks',teal48);e(reg,argo,'Image reference',teal48);e(argo,roll,'Reconcile state',teal48,'solid',['bottom','top']);e(aks,roll,'Run workload');e(reg,aks,'Pull by digest',teal48,'dashed',['bottom','top']);
 sequence48(p,[['Commit and build',[0,1,2]],['Security checks',[3,4,5],'Pulse',warm48],['Publish approved artifact',[6,7],'Comet',teal48],['GitOps reconciliation',[8,10,9],'Reveal',teal48]]);
 }
 if(i===10){
 title48(p,'AIOps / Detect, resolve and verify');
 f(80,110,430,550,'TELEMETRY SOURCES','#eef6ff','#9bb7dc');f(555,110,600,550,'INCIDENT INTELLIGENCE','#eff9f5','#9bc7b8');f(1200,110,500,550,'HUMAN-CONTROLLED RECOVERY','#fff8ef','#d8bd8c');
 const svc=n(205,240,'Workload / AKS','cluster'),metrics=n(385,240,'Prometheus','monitor'),logs=n(205,505,'Application logs','config'),alert=n(710,240,'Alertmanager','monitor',teal48),cor=n(1000,240,'Correlation engine','flow',teal48),itsm=n(710,505,'ServiceNow incident','config',teal48),agent=n(1000,505,'Atlas Assist','code',purple48),ops=n(1330,240,'Engineer approval','user',warm48),run=n(1570,240,'Allowlisted runbook','run',warm48),verify=n(1460,505,'Recovery verification','monitor',teal48);
 e(svc,metrics,'Metrics');e(svc,logs,'Structured logs',blue48,'solid',['bottom','top']);e(metrics,alert,'Threshold alert');e(alert,cor,'Deduplicate',teal48);e(logs,cor,'Evidence',teal48,'dashed',['right','bottom']);e(cor,itsm,'Create incident',teal48,'solid',['bottom','top']);e(itsm,agent,'Analyze evidence',purple48);e(agent,ops,'Recommend action',purple48,'solid',['right','bottom']);e(ops,run,'Approve',warm48);e(run,verify,'Execute and validate',warm48,'solid',['bottom','top']);e(verify,itsm,'Update incident',teal48,'dashed',['left','right']);
 sequence48(p,[['Collect signals',[0,1,2]],['Correlate evidence',[3,4,5],'Reveal',teal48],['Assist engineer',[6,7],'Comet',purple48],['Approve and recover',[8,9],'Pulse',warm48],['Verify and update',[10],'Dashes',teal48]]);
 }
 if(i===11){
 title48(p,'Zero Trust / Identity-aware access');
 f(230,125,385,510,'IDENTITY & AUTHENTICATION','#eef6ff','#9bb7dc');f(660,125,470,510,'POLICY ENFORCEMENT','#fff8ef','#d8bd8c');f(1180,125,430,510,'PRIVATE APPLICATION','#eff9f5','#9bc7b8');
 const user=n(90,350,'Employee','user','#64748b'),id=n(420,240,'Identity provider','lock'),device=n(420,490,'Device posture','shield'),proxy=n(790,350,'Zero Trust proxy','gate',warm48),policy=n(1000,240,'Conditional access','config',warm48),deny=n(1000,490,'Deny / challenge','shield','#bd4d55'),app=n(1330,350,'Private application','code',teal48),audit=n(1490,490,'Audit and monitoring','monitor',purple48);
 e(user,id,'Authenticate');e(user,device,'Device check',blue48,'dashed',['bottom','left']);e(id,proxy,'Identity token');e(device,proxy,'Posture signal',blue48,'dashed',['right','bottom']);e(proxy,policy,'Evaluate policy',warm48,'solid',['top','left']);e(policy,app,'Allow',teal48);e(policy,deny,'Deny / step-up','#bd4d55','dashed',['bottom','top']);e(app,audit,'Access events',purple48,'dashed',['bottom','left']);e(deny,audit,'Denied access log',purple48,'dashed',['right','left']);
 sequence48(p,[['Identity and device checks',[0,1,2,3]],['Evaluate policy',[4],'Pulse',warm48],['Allow valid access',[5],'Comet',teal48],['Alternate deny / challenge',[6],'Reveal','#bd4d55'],['Audit decisions',[7,8],'Dashes',purple48]]);
 }
 return p
}
example=function(i){
 if(i>=8)return detail48(i);
 const p=origExample48(i);p.name=meta48[i][0];
 if(i===0){p.background='paper';for(const e of p.edges){if(e.color==='#56d2f5')e.color=blue48;if(e.color==='#bce55b')e.color=teal48}for(const n of p.items)if(n.kind==='shape'&&n.shape==='ellipse'){n.fill='#e6faeb';n.stroke='#16845b'}frame48(p,-25,65,235,750,'MANAGED FLEET','#eef6ff','#9bb7dc');frame48(p,325,65,840,605,'GITOPS CONTROL & WORKLOADS','#f5f9ff','#b1c7e5');frame48(p,1225,65,280,605,'SOURCE CONTROL','#eff9f5','#9bc7b8')}
 if(i===7){p.background='paper';for(const n of p.items)if(n.kind==='node')n.tint=/database|queue/i.test(n.label)?teal48:/monitor/i.test(n.label)?warm48:blue48;for(const e of p.edges){e.color=e.label==='Metrics'?warm48:e.label==='Publish'||e.label==='Consume'?teal48:'#426a91';e.smart47=true}frame48(p,275,55,550,425,'SERVICE MESH / INGRESS & API','#f1f7ff','#9bb7dc');frame48(p,910,135,560,490,'DATA & EVENT WORKERS','#eff9f5','#9bc7b8');frame48(p,590,565,220,180,'METRICS','#fff9ed','#d8bd8c')}
 if(i===5||i===6)frame48(p,55,95,1180,630,i===5?'ORDER DOMAIN MODEL':'RELATIONAL ORDER SCHEMA','#f7f9fc','#c5d0de');
 sequence48(p,seq48[i]);return p
};
function openPage48(p){if(pages().length>=32){status('32 page limit. Save a copy first.');return}stopTimeline45();side.classList.add('is-collapsed');ins.classList.add('is-collapsed');pack4.hidden=true;newPage(false,p);$('fitView').click();status('Template ready. Select Play Flow to preview.')}
function starter48(name,text){const p=pageDraft47(name,explicit44(text));p.clean=true;p.background='paper';sequence48(p,p.edges.map((e,i)=>[e.label||'Step '+(i+1),[i]]));return p}
for(let i=8;i<meta48.length;i++){const b=action(meta48[i][0],()=>openPage48(example(i)),cards);b.append(document.createElement('small'));b.lastChild.textContent=meta48[i][1];b.style.setProperty('--accent','#0e846e')}
function gallery48(){
 if(!pack4.hidden&&$('filter41')){pack4.hidden=true;return}side.classList.add('is-collapsed');pack4.hidden=false;pack4.classList.add('gallery48');
 pack4.innerHTML='<button id="dismiss41">Close</button><h2>Architecture templates</h2><p class="galleryHint48">Editable use cases · each opens a new page with a ready-to-play flow.</p><input id="filter41" placeholder="Find a template or provider" aria-label="Find a template"><div class="galleryFilters48" id="galleryFilters48"></div><div id="list41"></div>';
 $('dismiss41').onclick=()=>pack4.hidden=true;const search=$('filter41'),list=$('list41'),filter=$('galleryFilters48');let current='All';
 function draw(){list.replaceChildren();const q=search.value.trim().toLowerCase();const add=(name,desc,category,provider,load)=>{if(current!=='All'&&current!==category)return;if(q&&![name,desc,provider,category].join(' ').toLowerCase().includes(q))return;const b=action('',load,list);b.className='templateCard48';const t=document.createElement('strong'),d=document.createElement('small'),m=document.createElement('span');t.textContent=name;d.textContent=desc;m.textContent=(provider?provider+' · ':'')+category+' · ▶ Animated';b.append(m,t,d);b.setAttribute('aria-label',name)};
 meta48.forEach(([name,desc,category,provider],i)=>add(name,desc,category,provider,()=>openPage48(example(i))));for(const [name,text] of Object.entries(starters))add(name,'Editable connected flow with sequential animation','Starter','',()=>openPage48(starter48(name,text)));if(!list.children.length)list.textContent='No matching templates.';for(const b of filter.children)b.setAttribute('aria-pressed',String(b.textContent===current))}
 ['All','Cloud','Operations','Security','Design','Motion','Starter'].forEach(c=>action(c,()=>{current=c;draw()},filter));search.oninput=draw;draw();search.focus()
}
$('examples').onclick=gallery48;$('temps4').onclick=gallery48;
const play48=action('▶ Play Flow',()=>{if(player45.running)pauseTimeline45();else{if(prefs.pause){prefs.pause=false;apply4();syncMotionPause45()}startTimeline45(!player45.active)}syncPlay48()},$('rightTools'));play48.id='playFlow48';play48.type='button';play48.hidden=true;play48.setAttribute('aria-label','Play flow');$('present').before(play48);
function syncPlay48(){play48.hidden=!timelineSteps45().length;play48.textContent=player45.running?'Ⅱ Pause Flow':'▶ Play Flow';play48.setAttribute('aria-label',player45.running?'Pause flow':'Play flow');play48.setAttribute('aria-pressed',String(player45.running))}
const renderBefore48=render;render=function(){const r=renderBefore48();syncPlay48();return r};const paintBefore48=paintTimeline45;paintTimeline45=function(){paintBefore48();syncPlay48()};const stopBefore48=stopTimeline45;stopTimeline45=function(){const r=stopBefore48();syncPlay48();return r};
document.title='DiagramMint · Architecture Studio v4.5.3';

// Cloud icon imports are user-supplied, original SVGs, stored only in IndexedDB.
// The one embedded Azure architecture illustration is not exported as an icon pack.
const officialProviders48={
 Azure:{name:'Microsoft Azure',url:'https://learn.microsoft.com/en-us/azure/architecture/icons/'},
 AWS:{name:'Amazon Web Services',url:'https://aws.amazon.com/architecture/icons/'},
 GCP:{name:'Google Cloud',url:'https://cloud.google.com/icons'}
};
let officialRows48=[],officialDB48=null,officialReady48=null;
function db48(){if(officialReady48)return officialReady48;officialReady48=new Promise((resolve,reject)=>{if(!window.indexedDB){reject(Error('Browser storage unavailable'));return}const r=indexedDB.open('portfolio.archforge.official-icons',1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('icons'))r.result.createObjectStore('icons',{keyPath:'id'})};r.onsuccess=()=>{officialDB48=r.result;const q=officialDB48.transaction('icons','readonly').objectStore('icons').getAll();q.onsuccess=()=>{officialRows48=q.result.filter(x=>Object.hasOwn(officialProviders48,x.provider)&&typeof x.label==='string'&&typeof x.src==='string'&&safeAsset45(x.src));resolve(officialDB48)};q.onerror=()=>reject(q.error)};r.onerror=()=>reject(r.error)});return officialReady48}
function encodeSVG48(bytes){let b='';for(let i=0;i<bytes.length;i+=8192)b+=String.fromCharCode(...bytes.subarray(i,i+8192));return 'data:image/svg+xml;base64,'+btoa(b)}
function nameSVG48(name){return name.replace(/\.svg$/i,'').replace(/^\d{3,}-icon-service-/i,'').replace(/^(Arch|Res|Cat)_/i,'').replace(/_(16|24|32|48|64|96|128|256)$/i,'').replace(/[-_]+/g,' ').replace(/\s+/g,' ').trim().slice(0,100)||'Cloud service'}
async function readSVG48(file,provider){if(!Object.hasOwn(officialProviders48,provider)||!file.name.toLowerCase().endsWith('.svg')||file.size<10||file.size>250000)return null;const src=encodeSVG48(new Uint8Array(await file.arrayBuffer()));if(!safeAsset45(src))return null;const label=nameSVG48(file.name);return{id:provider+' '+label.toLowerCase(),provider,label,src}}
async function importCloud48(files,provider){await db48();const svg=[...files].filter(f=>f.name.toLowerCase().endsWith('.svg'));if(svg.length>800)throw Error('Select at most 800 SVGs per batch.');const found=new Map(officialRows48.map(x=>[x.id,x]));let skipped=files.length-svg.length,accepted=0;const updates=new Map();
 for(const file of svg){const row=await readSVG48(file,provider);if(!row){skipped++;continue}if(!found.has(row.id)&&found.size>=2500){skipped++;continue}found.set(row.id,row);updates.set(row.id,row);accepted++}
 const size=[...found.values()].reduce((s,r)=>s+r.src.length,0);if(size>45*1024*1024)throw Error('Icon library exceeds 45 MB. Import fewer icons or remove a section first.');
 await new Promise((res,rej)=>{const tx=officialDB48.transaction('icons','readwrite');tx.oncomplete=res;tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error||Error('Storage transaction cancelled'));const st=tx.objectStore('icons');for(const r of updates.values())st.put(r)});officialRows48=[...found.values()];return {accepted,skipped}
}
function useIcon48(row,point=canvasPoint(innerWidth/2,innerHeight/2)){if(!safeAsset45(row.src))return;commit();setTool('select');addItem('node',point[0]-73,point[1]-55,{label:row.label,type:catalog47(row.label),width:146,height:110,iconOnly:true,src:row.src});status('Cloud icon added to your editable board.')}
canvas.addEventListener('drop',ev=>{const id=ev.dataTransfer?.getData('application/x-official48'),r=officialRows48.find(q=>q.id===id);if(r){ev.preventDefault();ev.stopImmediatePropagation();useIcon48(r,canvasPoint(ev.clientX,ev.clientY))}},true);
async function removeProvider48(provider){await db48();const rows=officialRows48.filter(r=>r.provider===provider);await new Promise((res,rej)=>{const t=officialDB48.transaction('icons','readwrite');t.oncomplete=res;t.onerror=()=>rej(t.error);const s=t.objectStore('icons');for(const r of rows)s.delete(r.id)});officialRows48=officialRows48.filter(r=>r.provider!==provider)}
function openOfficial48(provider='Azure'){
 side.classList.add('is-collapsed');pack4.hidden=false;pack4.classList.add('gallery48');
 pack4.innerHTML='<button id="officialClose48">Close</button><h2>Official cloud icons</h2><p class="galleryHint48">Import original SVGs from the provider. Private to this browser; icons are not uploaded.</p><div class="galleryFilters48" id="officialTabs48"></div><section id="officialControls48"></section><input id="officialSearch48" placeholder="Search imported icons" aria-label="Search imported cloud icons"><div id="officialStatus48" role="status"></div><div id="officialGrid48"></div>';
 const tabs=$('officialTabs48'),controls=$('officialControls48'),grid=$('officialGrid48'),search=$('officialSearch48'),note=$('officialStatus48');let offset=0;
 $('officialClose48').onclick=()=>pack4.hidden=true;
 function draw(){if(!grid.isConnected)return;grid.replaceChildren();const q=search.value.toLowerCase().trim(),rows=officialRows48.filter(x=>x.provider===provider&&x.label.toLowerCase().includes(q)).sort((a,b)=>a.label.localeCompare(b.label));for(const r of rows.slice(0,offset+90)){const b=action('',()=>useIcon48(r),grid);b.draggable=true;b.setAttribute('aria-label',r.label);const img=new Image();img.src=r.src;img.draggable=false;img.width=39;img.height=39;img.alt='';b.append(img,document.createTextNode(r.label));b.ondragstart=ev=>ev.dataTransfer.setData('application/x-official48',r.id)}if(rows.length>offset+90){const more=action('Load more',()=>{offset+=90;draw()},grid);more.className='more48'}if(!rows.length)grid.textContent=q?'No matching icons.':'No imported icons yet.';for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.provider===provider))}
 function showProvider(){const info=officialProviders48[provider];controls.replaceChildren();const a=document.createElement('a');a.href=info.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Download official '+info.name+' icons ↗';const hint=document.createElement('p');hint.textContent='Follow the provider terms. Unzip the download and select original SVGs, or select their folder. Do not use product artwork as your own brand.';const input=document.createElement('input');input.type='file';input.accept='.svg,image/svg+xml';input.multiple=true;input.id='officialFiles48';input.setAttribute('aria-label','Import SVGs');const dir=document.createElement('input');dir.type='file';dir.setAttribute('webkitdirectory','');dir.multiple=true;dir.id='officialFolder48';dir.setAttribute('aria-label','Import SVG folder');const label=document.createElement('label');label.textContent='Select SVG files';label.append(input);const label2=document.createElement('label');label2.textContent='Or select extracted folder';label2.append(dir);
 const remove=action('Remove imported section',async()=>{if(!confirm('Remove imported '+info.name+' icons from this browser? Placed diagram items remain.'))return;try{await removeProvider48(provider);note.textContent='Section cleared.';draw()}catch(e){note.textContent=e.message}},controls);remove.className='officialRemove48';controls.prepend(a,hint,label,label2);
 const onFiles=async(ev)=>{const selectedProvider=provider,files=Array.from(ev.target.files||[]);if(!files.length)return;input.disabled=dir.disabled=true;note.textContent='Checking and importing '+files.length+' files…';try{const r=await importCloud48(files,selectedProvider);note.textContent=r.accepted+' accepted · '+r.skipped+' skipped (unsupported/unsafe or limits).';offset=0;draw()}catch(e){note.textContent=e.message||'Import failed.'}finally{input.disabled=dir.disabled=false;ev.target.value=''}};
 input.onchange=dir.onchange=onFiles;offset=0;search.value='';draw()}
 for(const [key,info] of Object.entries(officialProviders48)){const b=action(info.name,()=>{provider=key;showProvider()},tabs);b.dataset.provider=key}
 search.oninput=()=>{offset=0;draw()};showProvider();db48().then(()=>draw()).catch(()=>{note.textContent='Persistent browser storage unavailable.'})
}
// Existing grouped generic library remains intact; cloud imports are a separate, visible tool.
const officialButton48=action('Official cloud icons',()=>openOfficial48(),side);officialButton48.id='officialCloud48';officialButton48.className='officialCloud48';const compSearch48=$('componentSearch');if(compSearch48)compSearch48.after(officialButton48);
const oldIcons48=$('icons4').onclick;$('icons4').onclick=()=>{oldIcons48();if(!pack4.hidden&&$('query4')){const b=action('Official cloud icons →',()=>openOfficial48(),pack4);b.className='officialCloud48';$('query4').parentElement.after(b)}};

// v4.5.4: endpoint reconnection, direct connector dragging and individual locks.
// Gesture previews never mutate the board until a valid pointer release.
let gesture49=null,targetEl49=null;
const overlay49=document.createElement('div');overlay49.id='endpointLayer49';inner.append(overlay49);
const ghost49=document.createElementNS(ns45,'svg');ghost49.classList.add('connectorGhost49');ghost49.setAttribute('width','1');ghost49.setAttribute('height','1');const ghostPath49=document.createElementNS(ns45,'path');ghost49.append(ghostPath49);overlay49.append(ghost49);ghost49.hidden=true;
function boardPos49(el,x,y){el.style.left=x+'px';el.style.top=y+'px'}
function preview49(d,valid=true){ghost49.hidden=false;ghostPath49.setAttribute('d',d);ghost49.classList.toggle('invalid49',!valid)}
function resetTarget49(){if(targetEl49){targetEl49.classList.remove('endpointTarget49');targetEl49.querySelectorAll('.pointTarget49').forEach(p=>p.classList.remove('pointTarget49'));targetEl49=null}}
function clearGesture49(){const g=gesture49;gesture49=null;resetTarget49();ghost49.hidden=true;ghostPath49.removeAttribute('d');ghostPath49.removeAttribute('marker-start');ghostPath49.removeAttribute('marker-end');if(g){touches.delete(g.pointer);try{canvas.releasePointerCapture(g.pointer)}catch{}};if(g)syncEndpoint49()}
function edgePort49(e,which){const node=getItem(e[which]);if(!node)return null;return portPoint(node,e[which+'Port']||(which==='from'?'right':'left'))}
function candidate49(e,which,x,y){
 const p=canvasPoint(x,y),other=e[which==='from'?'to':'from'],usable=n=>n&&n.id!==other&&visible(n)&&!locked41(n)&&['node','shape','image','text'].includes(n.kind);
 for(const el of document.elementsFromPoint(x,y)){const box=el.closest?.('.node[data-id]'),n=box&&getItem(box.dataset.id);if(usable(n)){const port=el.closest?.('[data-port]')?.dataset.port||nearestPort(n,p[0],p[1]);return {n,port,point:portPoint(n,port)}}}
 let best=null,dist=22/zoom;for(const n of model.items.filter(usable))for(const port of ['left','right','top','bottom']){const pt=portPoint(n,port),d=Math.hypot(pt[0]-p[0],pt[1]-p[1]);if(d<dist){dist=d;best={n,port,point:pt}}}return best
}
function reattach49(e,which,c){
 if(!c||!e||locked41(e)||locked41(c.n)||c.n.id===e[which==='from'?'to':'from'])return false;
 if(e[which]===c.n.id&&(e[which+'Port']||(which==='from'?'right':'left'))===c.port)return false;
 commit();e[which]=c.n.id;e[which+'Port']=c.port;
 if(e.type==='elbow'){delete e.waypoints;delete e.points;delete e.bend;delete e.midX}
 else if(e.type==='curved')delete e.controls;
 // Freeform connectors keep the authored interior points; edgePath snaps the ends.
 render();status('Connector '+(which==='from'?'start':'end')+' reattached. Undo is available.');return true
}
function bodyRoute49(g,p){
 const e=structuredClone(g.original),dx=p[0]-g.origin[0],dy=p[1]-g.origin[1];
 const shape=g.shape52||captureArrowShape52(e);
 if(!shape) return e;
 if(e.from&&e.to||e.from52||e.to52){
  e.arrow52=true;stripArrowAttachment52(e);e.type='freeform';
  delete e.waypoints;delete e.controls;delete e.bend;delete e.midX;delete e.smart47;
 }
 e.points=shape.points.map(([x,y])=>[x+dx,y+dy]);
 if(shape.ops)e.pathOps52=shape.ops;else delete e.pathOps52;
 if(shape.label){e.lx=shape.label[0]+dx;e.ly=shape.label[1]+dy}
 return e
}
function startEndpoint49(ev,e,which){
 if(ev.button!==0||locked41(e)||document.body.classList.contains('presenting'))return;
 ev.preventDefault();ev.stopImmediatePropagation();gesture49={kind:'end',id:e.id,which,pointer:ev.pointerId,client:[ev.clientX,ev.clientY],moved:false,model};
 try{canvas.setPointerCapture(ev.pointerId)}catch{};context.hidden=true;status('Drag to a visible, unlocked component port. Escape cancels.')
}
function selectArrow49(ev,e){selectedEdge=e.id;selected.clear();renderSelection45();status(e.from?'Drag end handles to reconnect. Drag the body or center to move and detach; use a waypoint to bend.':'Drag the body or center to move the whole arrow. Lock to protect it.')}
function startBody49(ev,e){
 if(tool!=='select'||ev.button!==0||!e||locked41(e)||document.body.classList.contains('presenting'))return;
 const shape=captureArrowShape52(e);if(!shape)return;
 ev.preventDefault();ev.stopImmediatePropagation();selectArrow49(ev,e);
 const pt=canvasPoint(ev.clientX,ev.clientY);
 gesture49={kind:'body',id:e.id,pointer:ev.pointerId,client:[ev.clientX,ev.clientY],origin:pt,original:structuredClone(e),shape52:shape,moved:false,model};
 try{canvas.setPointerCapture(ev.pointerId)}catch{}
}
edgesEl.addEventListener('pointerdown',ev=>{
 if(!(ev.target.classList.contains('edge')||ev.target.classList.contains('edge-hit')||ev.target.dataset.edgeMid))return;
 // The center is a move handle, not a bend handle. Explicit waypoint and
 // curve-control handles continue to reshape the attached connector.
 const e=getEdge(ev.target.dataset.edgeId||ev.target.dataset.edgeMid);startBody49(ev,e)
},true);
document.addEventListener('pointermove',ev=>{
 const g=gesture49;if(!g||ev.pointerId!==g.pointer)return;
 ev.preventDefault();ev.stopImmediatePropagation();if(g.model!==model){clearGesture49();return}
 const e=getEdge(g.id);if(!e||locked41(e)){clearGesture49();return}
 if(!g.moved&&Math.hypot(ev.clientX-g.client[0],ev.clientY-g.client[1])<(g.kind==='body'?6:4))return;g.moved=true;context.hidden=true;
 const point=canvasPoint(ev.clientX,ev.clientY);
 if(g.kind==='end'){
  const c=candidate49(e,g.which,ev.clientX,ev.clientY);resetTarget49();if(c){targetEl49=nodesEl.querySelector('[data-id="'+CSS.escape(c.n.id)+'"]');if(targetEl49){targetEl49.classList.add('endpointTarget49');targetEl49.querySelector('[data-port="'+c.port+'"]')?.classList.add('pointTarget49')}}
  const fixed=edgePort49(e,g.which==='from'?'to':'from'),mov=c?.point||point;if(fixed){const a=g.which==='from'?mov:fixed,b=g.which==='from'?fixed:mov,m=(a[0]+b[0])/2;preview49('M'+a.join(' ')+' L'+m+' '+a[1]+' L'+m+' '+b[1]+' L'+b.join(' '),!!c)}
 }else{const moved=bodyRoute49(g,point);preview49(edgePath(moved));previewArrowHeads52(moved)}
},true);
document.addEventListener('pointerup',ev=>{
 const g=gesture49;if(!g||ev.pointerId!==g.pointer)return;
 ev.preventDefault();ev.stopImmediatePropagation();const e=getEdge(g.id),p=canvasPoint(ev.clientX,ev.clientY);
 const c=g.kind==='end'&&g.moved&&g.model===model&&e?candidate49(e,g.which,ev.clientX,ev.clientY):null;
 clearGesture49();if(!g.moved||!e||g.model!==model||locked41(e)){positionContext();return}
 if(g.kind==='end'){if(!reattach49(e,g.which,c)){renderSelection45();status('Connector unchanged. Drop on another visible unlocked port.')}return}
 const next=bodyRoute49(g,p);commit();for(const key of ['type','points','waypoints','controls','bend','midX','lx','ly','from','to','fromPort','toPort','pathOps52','arrow52','smart47','from52','to52','fromPort52','toPort52']){if(next[key]===undefined)delete e[key];else e[key]=next[key]}render();status((g.original.from&&g.original.to||g.original.from52||g.original.to52)?'Arrow moved and detached. Undo restores both original connections.':'Whole arrow or stroke moved.')
},true);
document.addEventListener('pointercancel',ev=>{if(gesture49&&ev.pointerId===gesture49.pointer){clearGesture49();status('Connector edit cancelled.')}},true);
document.addEventListener('keydown',ev=>{if(gesture49&&ev.key==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();clearGesture49();renderSelection45();status('Connector edit cancelled.')}},true);
window.addEventListener('blur',()=>{if(gesture49)clearGesture49()});
function toggleLock49(items,lock){const a=items.filter(Boolean).filter(n=>!model.locks?.includes(level41(n)));if(!a.length){status('Unlock the layer first.');return}commit();for(const n of a){if(lock)n.locked49=true;else delete n.locked49}render();status(lock?a.length+' object(s) locked. Click their lock badge or use Workbench to unlock.':a.length+' object(s) unlocked.')}
function locksDesk49(){sheet('Locked objects','<p>Lock individual canvas elements to prevent dragging, resizing and editing. Attached connector ends still follow moved nodes. Unlock a layer separately if it is locked.</p>');const a=[...model.items,...model.edges].filter(n=>n.locked49===true);if(!a.length){content.append(document.createTextNode('No individually locked objects.'));return}for(const n of a){const name=n.label||n.text||(n.from?'Connector':'Object');const b=action('Unlock · '+name,()=>{toggleLock49([n],false);locksDesk49()},content);b.disabled=!!model.locks?.includes(level41(n))}}
const lockButton49=action('🔒 Lock',()=>toggleLock49(selectedEdge?[getEdge(selectedEdge)]:targets4(),true),context);lockButton49.id='lockSelection49';lockButton49.title='Lock selected objects in place';lockButton49.setAttribute('aria-label','Lock selection');
const oldContext49=positionContext42;positionContext42=function(){lockButton49.hidden=!selected.size&&!selectedEdge;oldContext49()};
const previousWorkbench49=$('studio').onclick;$('studio').onclick=()=>{previousWorkbench49();const group=document.createElement('section');group.className='wbGroup45';const h=document.createElement('h2');h.textContent='Position & locks';group.append(h);action('Locked objects',locksDesk49,group);content.append(group)};
function dot49(e,which){const p=edgePort49(e,which);if(!p)return;const b=document.createElement('button');b.type='button';b.className='endpoint49 '+(which==='from'?'start49':'end49');b.dataset.endpoint49=which;b.dataset.edge49=e.id;b.setAttribute('aria-label','Drag '+(which==='from'?'start':'end')+' endpoint');b.title=(which==='from'?'Start':'End')+' endpoint · drag to another component port';boardPos49(b,...p);b.onpointerdown=ev=>startEndpoint49(ev,e,which);b.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();ins.classList.remove('is-collapsed');status('Use Properties → Arrange to change component and port by keyboard.')}};overlay49.append(b)}
function badge49(n,x,y){const b=document.createElement('button');b.type='button';b.className='lockBadge49';b.textContent='🔒';b.title='Unlock '+(n.label||n.text||'object');b.setAttribute('aria-label',b.title);b.dataset.lock49=n.id;boardPos49(b,x,y);b.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation()};b.onclick=ev=>{ev.stopPropagation();toggleLock49([n],false)};overlay49.append(b)}
function syncEndpoint49(){
 if(gesture49)return;for(const b of overlay49.querySelectorAll('button'))b.remove();if(document.body.classList.contains('presenting'))return;
 const e=getEdge(selectedEdge);if(tool==='select'&&e?.from&&e.to&&!locked41(e)&&shown(e)){dot49(e,'from');dot49(e,'to')}
 for(const n of model.items.filter(n=>n.locked49===true&&visible(n)))badge49(n,n.x+n.width-9,n.y+9);
 for(const n of model.edges.filter(e=>e.locked49===true&&shown(e))){const p=edgesEl.querySelector('.edge[data-edge-id="'+CSS.escape(n.id)+'"]');if(p){const q=p.getPointAtLength(p.getTotalLength()/2);badge49(n,q.x,q.y)}}
}
const oldRender49=render;render=function(){const r=oldRender49();syncEndpoint49();return r};
const oldSelection49=renderSelection45;renderSelection45=function(){const r=oldSelection49();syncEndpoint49();return r};
const oldTool49=setTool;setTool=function(t){const r=oldTool49(t);syncEndpoint49();return r};
const oldItem49=renderItem;renderItem=function(n){oldItem49(n);if(n.kind==='sticky'&&!locked41(n)){const el=nodesEl.querySelector('[data-id="'+CSS.escape(n.id)+'"]');if(el){const grip=document.createElement('button');grip.type='button';grip.className='stickyGrip49';grip.title='Drag sticky note';grip.setAttribute('aria-label','Drag sticky note');grip.textContent='⋮⋮';el.append(grip)}}};
const oldDelete49=deleteSelected;deleteSelected=function(){if(selectedEdge&&locked41(getEdge(selectedEdge))||model.items.some(n=>selected.has(n.id)&&locked41(n))||model.edges.some(e=>locked41(e)&&(selected.has(e.from)||selected.has(e.to)))){status('Unlock the object or attached locked connector before deleting.');return}return oldDelete49()};
$('deleteSelected').onclick=deleteSelected;edgeDelete42.onclick=deleteSelected;
document.title='DiagramMint · Architecture Studio v4.5.4';

// DiagramMint 4.6.0 editor usability; keep board persistence origin compatible.
const ui50Colors=['#ffffff','#f8fafc','#e6f7f0','#a7f3d0','#10b981','#047857','#dbeafe','#60a5fa','#2563eb','#1e3a8a','#ede9fe','#a78bfa','#7c3aed','#fce7f3','#f472b6','#be185d','#fee2e2','#f87171','#dc2626','#fff7ed','#fdba74','#ea580c','#fef3c7','#fbbf24','#92400e','#e2e8f0','#64748b','#334155','#111827','#000000'];
const make50=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!=null)el.textContent=txt;return el};
function fillObjects50(color){if(!/^#[\da-f]{6}$/i.test(color))return;const a=targets4().filter(n=>!locked41(n));if(!a.length)return;commit();for(const n of a){if(n.iconOnly&&!n.src)n.tint=color;else {n.fill=color;n.filled50=true}}render();status('Fill applied. Undo is available.')}
function palette50(container,paint,value='#10b981'){
 const panel=make50('div','colorGrid50');
 for(const col of ui50Colors){const b=make50('button','color50');b.type='button';b.style.setProperty('--swatch50',col);b.title=col;b.setAttribute('aria-label','Apply color '+col);b.onclick=()=>paint(col);panel.append(b)}
 const label=make50('label','customColor50','Custom color'),pick=make50('input');pick.type='color';pick.value=/^#[\da-f]{6}$/i.test(value)?value:'#10b981';pick.setAttribute('aria-label','Custom color');pick.onchange=()=>paint(pick.value);label.append(pick);panel.append(label);container.append(panel);
}
function openFill50(owner){
 close41();owner41=owner;owner.setAttribute('aria-expanded','true');child41.replaceChildren();child41.hidden=false;
 const edge=getEdge(selectedEdge);const h=make50('strong','submenuTitle50',edge?'Stroke color':'Paint fill');child41.append(h);
 palette50(child41,c=>{close41();menu4.hidden=true;if(edge&&!locked41(edge)){commit();edge.color=c;render()}else fillObjects50(c)},edge?.color||targets4()[0]?.fill);
 const r=menu4.getBoundingClientRect(),a=owner.getBoundingClientRect();placeMenu42(child41,r.left-child41.offsetWidth-4>=8?r.left-child41.offsetWidth-4:r.right+4,a.top);
}
Object.assign(glyph42,{'Bring to front':'front42','Bring forward':'forward42','Send backward':'backward42','Send to back':'back42','Paint fill':'grid42','Stroke color':'draw',Cut:'trash42',Copy:'copy42',Paste:'copy42',Learn:'book41',Design:'props',Analyze:'search41',Exchange:'folder42',Workspace:'menu','Component inventory':'grid42','Architecture validation':'help41',Dependencies:'group42','Locked objects':'layers42'});
const zLabels50={'Bring to front':'Front','Bring forward':'Forward','Send backward':'Backward','Send to back':'Back'};
function clipboard50(mode,payload=null){
 const chosenItems=targets4().filter(n=>!locked41(n));
 const ids=new Set(chosenItems.flatMap(n=>[n.id,...(n.kind==='frame'?children41(n.id).filter(q=>!locked41(q)).map(q=>q.id):[])]));
 if(mode==='copy'||mode==='cut'){
 const edge=getEdge(selectedEdge);
 const ns=model.items.filter(n=>ids.has(n.id)),es=model.edges.filter(e=>!locked41(e)&&(ids.has(e.from)&&ids.has(e.to)||e===edge&&!e.from)).map(e=>{if(independentArrow52(e)&&(e.from52||e.to52)){const q=structuredClone(e);q.points=resolvedArrowPoints52(e);stripArrowAttachment52(q);return q}return e});
 if(!ns.length&&!es.length){status('Select diagram objects or a freehand stroke to copy.');return}
 try{localStorage.setItem('portfolio.archforge.clip50',JSON.stringify({name:'Clipboard',items:ns,edges:es}))}catch{}
 localClip50=structuredClone({name:'Clipboard',items:ns,edges:es});navigator.clipboard?.writeText('DiagramMint selection\n'+JSON.stringify(localClip50)).catch(()=>{});status('Copied diagram selection.');
 if(mode==='cut')deleteSelected();return
 }
 let clip=payload||localClip50;try{clip??=JSON.parse(localStorage.getItem('portfolio.archforge.clip50')||'null')}catch{}
 if(!clip||!validFile(clip)){status('No valid DiagramMint selection on the clipboard. Use Ctrl+C first.');return}
 const m=new Map(clip.items.map(n=>[n.id,uid()])),base=bounds(clip.items.length?clip.items:clip.edges.flatMap(e=>(e.points||[]).map(([x,y])=>({x,y,width:1,height:1}))));
 const rect=canvas.getBoundingClientRect(),[cx,cy]=lastCanvas50||canvasPoint(rect.left+rect.width/2,rect.top+rect.height/2),dx=cx-(base.x+base.w/2)+22,dy=cy-(base.y+base.h/2)+22;
 const groups=new Map(),a=clip.items.map(n=>{const q=structuredClone(n);q.id=m.get(n.id);q.x+=dx;q.y+=dy;q.parent=m.get(n.parent)||null;if(q.group){if(!groups.has(q.group))groups.set(q.group,uid());q.group=groups.get(q.group)}delete q.locked49;delete q.link;q.z=Math.max(10,...stack41().map(n=>n.z||0))+1;return q});
 const es=clip.edges.map(e=>{const q=structuredClone(e);q.id=uid();if(q.from){q.from=m.get(q.from);q.to=m.get(q.to)}for(const k of ['from52','to52'])if(q[k])q[k]=m.get(q[k]);for(const k of ['points','controls','waypoints'])if(q[k])q[k]=q[k].map(([x,y])=>[x+dx,y+dy]);if(Number.isFinite(q.lx)){q.lx+=dx;q.ly+=dy}delete q.locked49;return q});
 commit();model.items.push(...a);model.edges.push(...es);selected.clear();for(const n of a)selected.add(n.id);selectedEdge=!a.length?es[0]?.id:null;render();status('Pasted editable copy. Internal connections preserved.');
}
let localClip50=null,lastCanvas50=null;
canvas.addEventListener('pointermove',e=>{lastCanvas50=canvasPoint(e.clientX,e.clientY)});
function group50(ungroup=false){const a=targets4().filter(n=>!locked41(n));if(ungroup){if(!a.some(n=>n.group))return status('No group selected.');commit();for(const n of a)delete n.group}else{if(a.length<2)return status('Shift-click two or more objects to group.');commit();const id=uid();for(const n of a)n.group=id}render()}
const alignOriginal50=arrange43;
arrange43=function(cmd){
 const a=selectedRoots43();
 if(a.length!==1||cmd.startsWith('Distribute'))return alignOriginal50(cmd);
 const n=a[0];if(!canTranslate43(n))return status('Unlock nested content before arranging this frame.');
 const f=getItem(n.parent),v=canvas.getBoundingClientRect(),r=visualBounds43(n),margin=42/zoom;
 const [l,t]=canvasPoint(v.left+100,v.top+100),[right,bottom]=canvasPoint(v.right-100,v.bottom-100);
 const b=f?{left:f.x+16,top:f.y+34,right:f.x+f.width-16,bottom:f.y+f.height-16}:{left:l+margin,top:t,right:right-margin,bottom:bottom-margin};
 let dx=0,dy=0;
 if(cmd==='Left')dx=b.left-r.left;else if(cmd==='Right')dx=b.right-r.right;else if(cmd==='Center')dx=(b.left+b.right-r.left-r.right)/2;
 else if(cmd==='Top')dy=b.top-r.top;else if(cmd==='Bottom')dy=b.bottom-r.bottom;else if(cmd==='Middle')dy=(b.top+b.bottom-r.top-r.bottom)/2;else return;
 commit();moveRoot43(n,dx,dy);attach41(n);render();status(cmd+' aligned to '+(f?'containing frame':'visible canvas')+'.');
}
tools.onclick=e=>{const b=e.target.closest('button[id^="do"]');if(!b)return;const cmd=b.textContent.trim();if(cmd==='Group'||cmd==='Ungroup')group50(cmd==='Ungroup');else arrange43(cmd)};
function detailPage50(n){if(!n)return;const p=pages();if(n.link&&p.some(q=>q.pageId===n.link)){openPage(n.link);return}const id=uid();commit();n.link=id;model={name:n.label+' - detail',items:[],edges:[],pages:pages(),pageId:id,workspace44:workspace44()};clearSelection();render();focusItems([],false)}
function saveStencil50(n){if(!n)return;try{const q=structuredClone(n);delete q.group;delete q.link;localStorage.setItem('portfolio.archforge.stencil.'+uid(),JSON.stringify(q));status('Saved under Workbench > Stencils.')}catch{status('Browser storage unavailable.')}}
function selectionMore50(n){return {'Save as stencil':n?()=>saveStencil50(n):null,'Simulate failure':n?.kind==='node'?()=>simulate(n):null,'Open detail page':n?()=>detailPage50(n):null,'Review component':n?.kind==='node'?()=>record(n):null,'Lock selection':(selected.size||selectedEdge)?()=>toggleLock49(selectedEdge?[getEdge(selectedEdge)]:targets4(),true):null}}
const orderGroup50=()=>Object.fromEntries(Object.entries(zLabels50).map(([label,cmd])=>[label,()=>order4(cmd)]));
const arrangeGroup50=()=>({...orderGroup50(),...Object.fromEntries(['Left','Center','Right','Top','Middle','Bottom','Distribute horizontal','Distribute vertical'].map(cmd=>[cmd,()=>arrange43(cmd)]))});
function attachFillMenu50(){
 const b=[...menu4.children].find(b=>['Paint fill >','Stroke color >'].includes(b.textContent.trim()));if(!b)return;
 b.setAttribute('aria-haspopup','true');b.dataset.submenu='true';b.onpointerenter=e=>{if(e.pointerType==='mouse'){clearTimeout(hover41);clearTimeout(leave41);hover41=setTimeout(()=>openFill50(b),105)}};b.onclick=e=>{e.stopPropagation();openFill50(b)};b.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();openFill50(b);child41.querySelector('button')?.focus()}}
}
contextual4=function(x,y,waypointIndex=null){
 if(document.querySelector('dialog[open]')||document.activeElement?.matches('#inline'))return;
 const a=targets4(),n=a[0],edge=getEdge(selectedEdge),single=a.length===1,has=a.length||edge;
 const groups={Arrange:arrangeGroup50(),More:selectionMore50(single?n:null)};
 let ops={'Properties':()=>{ins.classList.remove('is-collapsed');positionContext()}};
 if(single){ops['Edit label']=()=>inlineLabel(n);if(['node','shape','image','text','notepad','table'].includes(n.kind))ops.Connect=startLink}
 if(has){
 Object.assign(ops,{'Cut':()=>clipboard50('cut'),'Copy':()=>clipboard50('copy'),'Paste':()=>clipboard50('paste'),'Duplicate':duplicateSelected});
 if(edge)ops['Stroke color >']=()=>{};
 if(a.length){ops['Paint fill >']=()=>{};ops.Group=a.length>1?()=>group50():null;ops.Ungroup=a.some(n=>n.group)?()=>group50(true):null}
 Object.assign(ops,orderGroup50());ops['Arrange >']=()=>showMenu4(x,y,{'< Main menu':()=>contextual4(x,y),...groups.Arrange},'Arrange');
 if(edge?.from||independentArrow52(edge)){ops['Flow animation']=()=>motion41([edge]);ops['Add to timeline']=applyStepFromSelection45;if(edge.from&&edge.type==='elbow'){ops['Add waypoint here']=()=>addWaypoint43(edge,...canvasPoint(x,y));if(Number.isInteger(waypointIndex))ops['Remove waypoint']=()=>removeWaypoint43(edge,waypointIndex);if(edge.waypoints?.length)ops['Clear waypoints']=()=>{commit();delete edge.waypoints;render()}}}
 if(a.length){ops['Add to timeline']=applyStepFromSelection45;if(n.kind==='frame')ops['Select contents']=()=>contents43(n)}
 ops['More actions >']=()=>showMenu4(x,y,{'< Main menu':()=>contextual4(x,y),...groups.More},'More actions');ops.Delete=deleteSelected
 }else Object.assign(ops,{'Paste':()=>clipboard50('paste'),'Undo':undoStack.length?undo:null,'Redo':redoStack.length?redo:null,'Fit board':()=>$('fitView').click(),'User Guide':guide});
 showMenu4(x,y,ops,edge?independentArrow52(edge)?'Independent arrow':edge.from?'Connector':'Freehand stroke':a.length>1?a.length+' elements':n?.kind||'Canvas');hoverMenus41(groups);attachFillMenu50();
};

function contextHover50(b){if(!b)return;let timer; b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')timer=setTimeout(()=>{const r=context.getBoundingClientRect();const n=chosen();showMenu4(r.left,r.bottom+5,selectionMore50(n),'More actions')},180)});b.addEventListener('pointerleave',()=>clearTimeout(timer))}
contextHover50(more42);contextHover50(edgeMore42);
function workbench50(){
 const groups={
 Learn:{'User Guide':guide,'Keyboard shortcuts':()=>shortcutHelp(true)},
 Design:{Stencils:stencils,'Frames & lanes':()=>$('frameTool').click(),'Compare & history':compare,'Review component':chosen()?()=>record(chosen()):null,'Failure simulation':chosen()?()=>simulate(chosen()):null},
 Analyze:{'Component inventory':inventory44,'Architecture validation':reviewDashboard44,Dependencies:dependencies44,'Explain & review':()=>output('Architecture report',report(),'architecture.md'),'Inventory & costs':()=>output('Cost worksheet',report().split('## Inventory and traceability')[1].split('## Data flows')[0],'costs.txt'),'Kubernetes topology':topology,'Local review room':room},
 Motion:{'Motion timeline':timelineEditor45,'Present diagram':()=>$('present').click(),'Export animated SVG':()=>downloadAnimated45('svg'),'Export animation HTML':()=>downloadAnimated45('html')},
 Exchange:{'Import text or XML':exchange,Mermaid:()=>output('Mermaid',mermaid(),'graph.mmd'),'draw.io':()=>sendFile(drawio(),'diagram.drawio'),Scaffolds:scaffolds,'Print / PDF':printBoard},
 Workspace:{'Locked objects':locksDesk49,Layers:manager41,Settings:options4,'Privacy & saving':privacy44,'Licenses and notices':()=>window.open(new URL('THIRD-PARTY-NOTICES.txt',document.baseURI),'_blank','noopener,noreferrer')}
 };
 const r=$('studio').getBoundingClientRect();showMenu4(r.left,r.bottom+6,Object.fromEntries(Object.entries(groups).map(([key,group])=>[key+' >',()=>showMenu4(r.left,r.bottom+6,{'< Workbench':workbench50,...group},key)])),'Workbench',r);hoverMenus41(groups);
}
function hoverTop50(b,fn){
 let wait,leave;const clear=()=>{clearTimeout(wait);clearTimeout(leave)};
 b.onclick=()=>{clear();fn()};
 b.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;clear();wait=setTimeout(fn,120)});
 b.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;clearTimeout(wait);leave=setTimeout(()=>{if(!menu4.matches(':hover')&&!child41.matches(':hover')&&!b.matches(':hover')){menu4.hidden=true;close41()}},420)});
 for(const el of [menu4,child41])el.addEventListener('pointerenter',clear);
}
hoverTop50($('studio'),workbench50);hoverTop50($('prefs4'),()=>top4());
function placeCanvas50(kind,x,y,o={}){
 commit();const n=addItem(kind,x,y,o);setTool('select');return n
}
// Existing shape buttons now support native drag-and-drop anywhere on canvas.
for(const b of document.querySelectorAll('[data-shape]')){
 b.draggable=true;b.addEventListener('dragstart',e=>{e.dataTransfer.effectAllowed='copy';e.dataTransfer.setData('application/x-shape50',b.dataset.shape)})
}
for(const b of quick.querySelectorAll('button')){if(!b.title||!['rectangle','ellipse','diamond','rounded','hexagon','parallelogram'].includes(b.title))continue;b.draggable=true;b.addEventListener('dragstart',e=>{e.dataTransfer.effectAllowed='copy';e.dataTransfer.setData('application/x-shape50',b.title)})}
canvas.addEventListener('dragover',e=>{if(e.dataTransfer?.types.includes('application/x-shape50')){e.preventDefault();e.dataTransfer.dropEffect='copy'}},true);
canvas.addEventListener('drop',e=>{const shape=e.dataTransfer?.getData('application/x-shape50');if(!['rectangle','rounded','ellipse','diamond','hexagon','parallelogram','cylinder','cloud'].includes(shape))return;e.preventDefault();e.stopImmediatePropagation();canvas.classList.remove('drop-target');const p=canvasPoint(e.clientX,e.clientY);placeCanvas50('shape',p[0]-85,p[1]-50,{shape,label:shape[0].toUpperCase()+shape.slice(1)});quick.hidden=true;status('Shape dropped. Overlapping objects are allowed.')},true);
// Hover cursor reflects active mode even when another object is being hovered.
function cursor50(){canvas.dataset.tool50=place?'place':tool;canvas.classList.toggle('drag50',!!drag||!!panning||!!gesture49)}
const oldTool50=setTool;setTool=function(t){const q=oldTool50(t);cursor50();return q};
document.addEventListener('pointermove',cursor50,true);document.addEventListener('pointerup',()=>requestAnimationFrame(cursor50),true);
document.addEventListener('pointerdown',e=>{
 if(e.button!==0||!canvas.contains(e.target)||document.querySelector('dialog[open]')||space||document.body.classList.contains('presenting')||e.target.closest('button,input,select,textarea,[contenteditable]'))return
 if(!['text','sticky'].includes(tool)||place)return;
 e.preventDefault();e.stopImmediatePropagation();const [x,y]=canvasPoint(e.clientX,e.clientY),kind=tool,n=placeCanvas50(kind,x,y,kind==='text'?{text:'Text'}:{});
 requestAnimationFrame(()=>inlineLabel(n));
},true);
const oldInline50=inlineLabel;
inlineLabel=function(n){
 if(!n||locked41(n))return;const field=['comment','text','sticky','notepad'].includes(n.kind)?'text':'label';
 if(n.kind==='comment'||n.kind==='pin'||n.kind==='notepad'||n.kind==='table')return oldInline50(n);
 if($('inline50'))$('inline50').remove();
 const wrap=make50('section','inline50');wrap.id='inline50';wrap.setAttribute('role','group');wrap.setAttribute('aria-label','Edit selected element');const label=make50('label','',n.kind==='text'?'Edit text':n.kind==='sticky'?'Edit note':'Edit label'),input=make50('textarea');input.rows=n.kind==='sticky'?3:2;input.maxLength=5000;input.value=n[field]||'';input.id='inline';input.setAttribute('aria-label','Label');label.htmlFor='inline';
 const apply=make50('button','apply50','Apply'),cancel=make50('button','','Cancel');const actions=make50('div','inlineActions50');actions.append(apply,cancel);wrap.append(label,input,actions);document.body.append(wrap);
 function close(save){if(save&&input.value!==n[field]&&getItem(n.id)===n&&!locked41(n)){commit();n[field]=input.value;render()}wrap.remove()}
 apply.onclick=()=>close(true);cancel.onclick=()=>close(false);wrap.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();close(false)}if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();close(true)}});
 input.focus();input.select();
};
function editKeys50(e){
 if(e.target.closest?.('input,textarea,select,[contenteditable]')||document.querySelector('dialog[open]')||document.body.classList.contains('presenting'))return;
 const mod=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();let fn;
 if(mod){fn=({c:()=>clipboard50('copy'),x:()=>clipboard50('cut'),g:()=>group50(e.shiftKey),b:e.shiftKey?null:()=>formatToggle50('bold'),i:()=>formatToggle50('italic'),u:()=>formatToggle50('underline'),z:e.shiftKey?redo:undo,y:redo,o:()=>$('loadDiagram').click(),n:()=>$('newDiagram').click(),s:()=>$(e.shiftKey?'saveAs44':'saveDiagram')?.click()})[k]}
 if(!fn)return;e.preventDefault();e.stopImmediatePropagation();fn();
}
function formatToggle50(field){const a=targets4().filter(n=>!locked41(n));if(!a.length)return;commit();const on=!a.every(n=>n[field]);for(const n of a)n[field]=on;render()}
document.addEventListener('keydown',editKeys50,true);
document.addEventListener('paste',e=>{
 if(e.target.closest?.('input,textarea,select,[contenteditable]')||document.querySelector('dialog[open]')||document.body.classList.contains('presenting'))return;
 if([...e.clipboardData?.files||[]].some(f=>f.type.startsWith('image/')))return;
 const text=e.clipboardData?.getData('text/plain')||'';
 if(text.startsWith('DiagramMint selection\n')){try{const payload=JSON.parse(text.slice(22));if(validFile(payload)){e.preventDefault();e.stopImmediatePropagation();clipboard50('paste',payload);return}}catch{}}
 if(text){e.preventDefault();e.stopImmediatePropagation();const [x,y]=lastCanvas50||canvasPoint(innerWidth/2,innerHeight/2);placeCanvas50('text',x,y,{text:text.slice(0,5000)});return}
 e.preventDefault();e.stopImmediatePropagation();clipboard50('paste');
},true);
// Settings groups and clear checkbox labels.
options4=function(){
 sheet('Settings');content.classList.add('settings50');
 for(const [title,entries] of [['Appearance',{dark:'Dark theme',contrast:'High contrast'}],['Canvas controls',{pause:'Pause motion',toolbar:'Hide contextual toolbar',intersect:'Select intersecting objects',snap:'Snap to grid'}],['Saving',{manual:'Disable browser recovery'}]]){
 const sec=make50('section','settingsGroup50'),h=make50('h3','',title);sec.append(h);
 for(const [k,name] of Object.entries(entries)){const lab=make50('label','settingsRow50'),span=make50('span','',name),input=make50('input');input.type='checkbox';input.checked=k==='snap'?$('snapGrid').checked:!!prefs[k];input.onchange=()=>{if(k==='snap'){$('snapGrid').checked=input.checked;prefs.snap=input.checked;apply4()}else toggle4(k);save()};lab.append(span,input);sec.append(lab)}
 content.append(sec)
 }
 action('Reset preferences',()=>{prefs={snap:true};apply4();save();options4()})
};
const oldOrganize50=organizeInspector42;
organizeInspector42=function(kind){
 oldOrganize50(kind);
 const items=targets4(),obj=items[0];
 if(items.length){
 const details=make50('details','inspectSection42 align50');details.open=true;details.append(make50('summary','','Align & distribute'));const body=make50('div','inspectBody42 alignGrid50');
 for(const cmd of ['Left','Center','Right','Top','Middle','Bottom','Distribute horizontal','Distribute vertical']){const b=action(cmd,()=>arrange43(cmd),body);b.disabled=cmd.startsWith('Distribute')&&items.length<3}
 const gb=action('Group',()=>group50(),body);gb.disabled=items.length<2;const ub=action('Ungroup',()=>group50(true),body);ub.disabled=!items.some(n=>n.group);
 body.append(make50('p','alignHint50',items.length===1?'Align to containing frame, or visible canvas.':'Align to selection bounds. Distribute needs 3 objects.'));
 details.append(body);format4.append(details);
 if(obj.kind!=='pin'){const section=make50('details','inspectSection42');section.append(make50('summary','','Paint fill'));const body=make50('div','inspectBody42');palette50(body,fillObjects50,obj.tint||obj.fill);section.append(body);format4.append(section)}
 }
};
const inspectBefore50=syncFormat;syncFormat=function(){inspectBefore50();extendArrowInspector52();const details=[...format4.querySelectorAll('details')];for(const d of details)d.dataset.section50=d.querySelector('summary')?.textContent||'';
 if(details.length>1){const nav=make50('nav','inspectNav50');nav.setAttribute('aria-label','Jump to inspector section');const groups=[['All',()=>true],['Style',d=>/Style|Paint fill/.test(d.dataset.section50)],['Text',d=>/Text/.test(d.dataset.section50)],['Arrange',d=>/Arrange|Align/.test(d.dataset.section50)],['Motion',d=>/Motion/.test(d.dataset.section50)],['Organize',d=>/Organization|workspace/.test(d.dataset.section50)]];for(const [label,match] of groups){if(!details.some(match))continue;const b=action(label,()=>{for(const q of nav.children)q.setAttribute('aria-pressed',String(q===b));for(const d of details)d.open=match(d);const first=details.find(match);if(label!=='All')first?.scrollIntoView({block:'nearest'})},nav);b.setAttribute('aria-pressed',String(label==='All'))}format4.querySelector('h3')?.after(nav)}};
const insHeader50=ins.querySelector('.drawer-heading');insHeader50.querySelector('strong').textContent='Inspector';
const railIcons50={icons4:'M4 3h7v7H4zM14 3h6v6h-6zM4 14h7v7H4zM17 13l5 8h-10z',temps4:'M3 4h18v16H3zM3 10h18M11 10v10',frameTool:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6M8 8h8v8H8z',libraryToggle:'M3 4h5v16H3zM10 4h4v16h-4zM16 5l4-1 3 15-4 1z'};
Object.assign(icons,railIcons50);for(const [id,text] of [['icons4','Icon library'],['temps4','Browse templates'],['frameTool','Frame / swimlanes'],['libraryToggle','Component library']])icon($(id),id,text);
function labelRail50(){
 for(const b of dock.querySelectorAll('button')){if(b.id==='railCollapse'||b.querySelector('.railLabel50'))continue;const text=b.title||b.getAttribute('aria-label')||b.dataset.tool||b.id;if(!text)continue;b.append(make50('span','railLabel50',text))}
}
const railToggle=$('railCollapse');railToggle.onclick=()=>{dock.classList.toggle('expanded50');railToggle.setAttribute('aria-expanded',String(dock.classList.contains('expanded50')));railToggle.textContent=dock.classList.contains('expanded50')?'‹':'›'};
railToggle.setAttribute('aria-label','Show or hide tool names');railToggle.setAttribute('aria-expanded','false');railToggle.textContent='›';dock.classList.remove('compact');
const aiRail50=make50('div','railAI50');aiRail50.id='aiRailSection50';document.body.append(aiRail50);aiRail50.append(railAI);icon(railAI,'spark41','Mint AI Assist');
railAI.append(make50('span','','Mint AI'));
const history50=$('history');document.body.append(history50);history50.setAttribute('aria-label','Edit history');labelRail50();
new MutationObserver(labelRail50).observe(dock,{childList:true,subtree:false});
const assistantBtn=$('assist');assistantBtn.title='Mint AI Assist';assistantBtn.setAttribute('aria-label','Mint AI Assist');
const aSpan=assistantBtn.querySelector('span');if(aSpan)aSpan.textContent='Mint AI Assist';
// Editable board emoji stored with the .arch, separate from title.
const emoji50=make50('button','boardEmoji50','◇');emoji50.type='button';emoji50.id='emoji50';emoji50.title='Change board emoji';emoji50.setAttribute('aria-label',emoji50.title);$('diagramName').before(emoji50);
const emojiList50=['◇','🏗️','🧩','🖥️','☁️','⚡','🔐','📊','🎯','🌐','🗺️','🔗','📌','🧠','📝'];
emoji50.onclick=()=>{const r=emoji50.getBoundingClientRect();showMenu4(r.left,r.bottom+6,Object.fromEntries(emojiList50.map(x=>[x,()=>{commit();model.emoji50=x;render()}])),'Board icon',r)};
const syncBefore50=syncBoard;syncBoard=function(){syncBefore50();emoji50.textContent=model.emoji50||'◇';history50.querySelector('#undoBtn').disabled=!undoStack.length;history50.querySelector('#redoBtn').disabled=!redoStack.length};
$('prefs4').querySelector('path')?.setAttribute('d',icons.menu);$('prefs4').title='Workspace menu';$('prefs4').setAttribute('aria-label','Workspace menu');
// Native dialog hide/restore uses .close() only on explicit close, preserving pending UI when minimized.
const parkedClose50=new WeakSet();
const taskbar50=make50('aside','taskbar50');taskbar50.id='taskbar50';taskbar50.setAttribute('aria-label','Minimized panels');document.body.append(taskbar50);const parked50=new Map();
function parkWindow50(d,title){
 if(!d.open||parked50.has(d))return;
 if(d===dialog&&busy44){status('Finish or cancel the active AI request before minimizing.');return}
 // Close triggers old handlers, so use non-modal hide via removeAttribute; DOM content remains.
 parkedClose50.add(d);d.dataset.parked50='true';d.close();d.classList.remove('maximized50');
 const entry=make50('div','parked50'),restore=make50('button','',title),close=make50('button','','×');close.title='Close '+title;close.setAttribute('aria-label',close.title);
 restore.onclick=()=>{entry.remove();parked50.delete(d);delete d.dataset.parked50;if(!d.open)d.showModal()};
 close.onclick=()=>{entry.remove();parked50.delete(d);delete d.dataset.parked50;if(!d.open)d.showModal();d.close()};
 entry.append(restore,close);taskbar50.append(entry);parked50.set(d,entry);status(title+' minimized. Restore from bottom-left.');
}
function decorateWindow50(d,header,close,titleFn){
 if(!header||!close||header.querySelector('.windowControls50'))return;
 d.addEventListener('close',e=>{if(parkedClose50.has(d)){parkedClose50.delete(d);e.stopImmediatePropagation()}},true);
 const cluster=make50('div','windowControls50');const min=make50('button','winMin50','−'),max=make50('button','winMax50','□');min.type=max.type='button';min.title='Minimize';max.title='Maximize / restore';min.setAttribute('aria-label',min.title);max.setAttribute('aria-label',max.title);
 min.onclick=()=>parkWindow50(d,titleFn());max.onclick=()=>{d.classList.toggle('maximized50');max.textContent=d.classList.contains('maximized50')?'❐':'□';max.setAttribute('aria-pressed',String(d.classList.contains('maximized50')))};
 close.textContent='×';close.classList.add('winClose50');cluster.append(min,max,close);header.append(cluster);
}
const oldSheet50=sheet;sheet=function(title,html=''){const parked=parked50.get(desk);if(parked){parked.remove();parked50.delete(desk);delete desk.dataset.parked50}oldSheet50(title,html)};
decorateWindow50(desk,desk.querySelector('header'),$('closeDesk'),()=>$('heading').textContent||'Workbench');
decorateWindow50(dialog,aiHeader46,$('dismiss'),()=> 'Mint AI Assist');
const assistOpen50=$('assist').onclick;$('assist').onclick=()=>{if(parked50.has(dialog)){parked50.get(dialog).querySelector('button')?.click();return}assistOpen50()};
const known50=$('boards');if(known50){const heading=make50('header','windowHead50');const name=known50.querySelector('h1');if(name)heading.append(name);known50.prepend(heading);decorateWindow50(known50,heading,$('closeBoards'),()=> 'Local boards')}
for(const id of ['libraryClose','inspectorClose','packClose4']){const b=$(id);if(b){b.title='Close panel';b.setAttribute('aria-label','Close panel')}}
const shortcutPanel=$('shortcutHelp');shortcutPanel.replaceChildren(make50('header','shortcutHead50','Keyboard shortcuts'));const shortcutClose=action('×',()=>shortcutHelp(false),shortcutPanel.firstChild);shortcutClose.id='shortcutClose';shortcutClose.setAttribute('aria-label','Close shortcuts');
for(const [group,rows] of [['File & history',[['Ctrl+S','Save .arch'],['Ctrl+Shift+S','Save As'],['Ctrl+O','Open file'],['Ctrl+N','New board'],['Ctrl+Z','Undo'],['Ctrl+Y / Ctrl+Shift+Z','Redo']]],['Edit',[['Ctrl+A','Select all'],['Ctrl+C / X / V','Copy / cut / paste'],['Ctrl+D','Duplicate'],['Ctrl+G / Shift+G','Group / ungroup (with Ctrl)'],['Ctrl+B / I / U','Bold / italic / underline'],['Del','Delete'],['Arrow / Shift+arrow','Nudge 1 / 10 units']]],['Canvas',[['1 / 2 / 3','Select / connect / sticky'],['T / D / G','Text / draw / pan'],['Space + drag','Pan'],['F / + / − / 0','Fit / zoom / reset'],['Shift+L / I','Library / inspector'],['Shift+F10','Context menu'],['Ctrl+K','User guide'],['Esc','Cancel / clear']]]]){
 const h=make50('strong','shortcutGroup50',group);shortcutPanel.append(h);for(const [k,d] of rows){const row=make50('div','shortcutRow50');row.append(make50('kbd','',k),make50('span','',d));shortcutPanel.append(row)}
}
document.title='DiagramMint – Architecture Studio v4.6.0';

const boardIdentity50=make50('div','boardIdentity50');boardIdentity50.id='boardIdentity50';boardIdentity50.setAttribute('aria-label','Board identity and workspace menu');
document.body.append(boardIdentity50);boardIdentity50.append(emoji50,$('diagramName'),$('saved'),$('prefs4'));
const paintBefore50=decorate;decorate=function(el,n){paintBefore50(el,n);if(n.filled50&&n.fill&&!polygons[n.shape]&&!(n.iconOnly&&!n.src)){el.style.setProperty('background',n.fill,'important');if(n.kind==='text')el.style.setProperty('border-radius','4px','important')}};
const vectorBefore50=svgObject4;svgObject4=function(n,fn){const out=vectorBefore50(n,fn);if(!n.filled50||!['text','image'].includes(n.kind)&&!(n.kind==='node'&&n.iconOnly&&n.src))return out;return '<g><rect x="'+n.x+'" y="'+n.y+'" width="'+n.width+'" height="'+n.height+'" fill="'+esc(n.fill)+'" rx="4"/>'+out+'</g>'};
function panelWindow50(panel,close,title,heading){
 if(!panel||!close||close.closest('.windowControls50'))return;
 const row=heading||make50('header','windowHead50');
 if(!heading){const existing=panel.querySelector('h2');row.append(existing||make50('strong','',title));panel.prepend(row)}
 const group=make50('div','windowControls50');group.classList.add('panelControls50');
 const min=make50('button','winMin50','−'),max=make50('button','winMax50','□');min.type=max.type='button';min.title='Minimize '+title;max.title='Maximize / restore '+title;min.setAttribute('aria-label',min.title);max.setAttribute('aria-label',max.title);
 min.onclick=()=>{if(parked50.has(panel))return;const entry=make50('div','parked50'),restore=make50('button','',title),end=make50('button','','×');end.setAttribute('aria-label','Close '+title);const hidden=panel===pack4; if(hidden)panel.hidden=true;else panel.classList.add('is-collapsed');panel.classList.remove('maximized50');entry.append(restore,end);taskbar50.append(entry);parked50.set(panel,entry);restore.onclick=()=>{entry.remove();parked50.delete(panel);if(hidden)panel.hidden=false;else panel.classList.remove('is-collapsed')};end.onclick=()=>{entry.remove();parked50.delete(panel);if(hidden)panel.hidden=true;else panel.classList.add('is-collapsed')}};
 max.onclick=()=>{panel.classList.toggle('maximized50');max.textContent=panel.classList.contains('maximized50')?'❐':'□';max.setAttribute('aria-pressed',String(panel.classList.contains('maximized50')))};
 close.textContent='×';close.classList.add('winClose50');group.append(min,max,close);row.append(group)
}
panelWindow50(side,$('libraryClose'),'Component library',side.querySelector('.drawer-heading'));
panelWindow50(ins,$('inspectorClose'),'Inspector',ins.querySelector('.drawer-heading'));
new MutationObserver(()=>{const b=pack4.querySelector('#packClose4,#officialClose48,#dismiss41,[data-close-assets50]');if(b&&!b.closest('.windowControls50'))panelWindow50(pack4,b,pack4.querySelector('h2')?.textContent||'Library',pack4.querySelector('.assetHeader50'))}).observe(pack4,{childList:true,subtree:true});

// Touch long-press mirrors the desktop context menu, with a movement threshold.
let longPress50=null,longConsumed50=null;
function clearLong50(){if(longPress50){clearTimeout(longPress50.timer);longPress50=null}}
document.addEventListener('pointerdown',e=>{longConsumed50=null;if(e.pointerType!=='touch'||e.button!==0||tool!=='select'||!canvas.contains(e.target)||e.target.closest('textarea,input,button,[data-port],[data-resize]'))return;const el=e.target.closest('[data-id]'),n=el&&getItem(el.dataset.id);if(!n||locked41(n))return;clearLong50();const p={x:e.clientX,y:e.clientY,id:e.pointerId};p.timer=setTimeout(()=>{if(longPress50!==p)return;longPress50=null;if(drag?.saved)return;drag=null;longConsumed50={x:p.x,y:p.y,id:p.id,until:Date.now()+1200};selectItem(n.id,false,true);contextual4(p.x,p.y)},520);longPress50=p},true);
document.addEventListener('pointermove',e=>{if(longPress50&&e.pointerId===longPress50.id&&Math.hypot(e.clientX-longPress50.x,e.clientY-longPress50.y)>9)clearLong50()},true);
for(const k of ['pointerup','pointercancel'])document.addEventListener(k,e=>{if(longPress50?.id===e.pointerId)clearLong50();if(longConsumed50?.id===e.pointerId){e.preventDefault();e.stopImmediatePropagation();drag=null;marquee=null;box.hidden=true;touches.delete(e.pointerId);pinch=panning=null}},true);
document.addEventListener('click',e=>{if(longConsumed50&&Date.now()<longConsumed50.until&&Math.hypot(e.clientX-longConsumed50.x,e.clientY-longConsumed50.y)<24){e.preventDefault();e.stopImmediatePropagation();longConsumed50=null}},true);

document.addEventListener('contextmenu',e=>{if(longConsumed50&&Date.now()<longConsumed50.until){e.preventDefault();e.stopImmediatePropagation()}},true);

const credit50=$('developerCredit47');if(credit50)credit50.textContent='Developed by Abhinay | v4.6.0';


// v4.6 local object tools: anchored discussion, notepad, mind map, spreadsheet and laser.
const obj50=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=String(text);return el};
const clean50=(v,max=5000)=>String(v??'').replace(/[^\t\n\r\x20-\uFFFF]/g,'').slice(0,max);
const isThread50=n=>['comment','pin'].includes(n?.kind);
const isNote50=n=>n?.kind==='text'&&n.type==='notepad50';
const isTable50=n=>n?.kind==='shape'&&n.type==='table50';
const validRows50=rows=>Array.isArray(rows)&&rows.length>=1&&rows.length<=80&&rows.every(r=>Array.isArray(r)&&r.length===rows[0].length&&r.length>=1&&r.length<=20&&r.every(x=>typeof x==='string'&&x.length<=500))&&JSON.stringify(rows).length<=150000;
const validThread50=a=>Array.isArray(a)&&a.length<=60&&a.every(m=>m&&Object.keys(m).length===3&&typeof m.author==='string'&&m.author.length>0&&m.author.length<=80&&typeof m.text==='string'&&m.text.length>0&&m.text.length<=1000&&typeof m.at==='string'&&m.at.length<=40&&Number.isFinite(Date.parse(m.at)));
const baseValid50=validFile;
validFile=function(m,child=false){
 if(!m||typeof m!=='object'||Array.isArray(m)||!Array.isArray(m.items))return baseValid50(m,child);
 const checked=m.items.map(n=>{
  if(!n||typeof n!=='object')return n;
  const hasTable=Object.hasOwn(n,'table50'),hasThread=Object.hasOwn(n,'thread50');
  if(hasTable&&(!isTable50(n)||!validRows50(n.table50))||hasThread&&(!isThread50(n)||!validThread50(n.thread50)))return null;
  if(isTable50(n)&&!hasTable)return null;
  if(!hasTable&&!hasThread)return n;
  const {table50,thread50,...rest}=n;return rest;
 });
 if(checked.some(n=>n===null))return false;
 return baseValid50({...m,items:checked},child);
};
let localAuthor50='Guest';
try{localAuthor50=clean50(localStorage.getItem('portfolio.archforge.author50')||'Guest',80).trim()||'Guest'}catch{}
function name50(v){localAuthor50=clean50(v,80).trim()||'Guest';try{localStorage.setItem('portfolio.archforge.author50',localAuthor50)}catch{}return localAuthor50}
function initial50(v){return [...String(v||'Guest').trim()][0]?.toUpperCase()||'G'}
function message50(text){return {author:localAuthor50,at:new Date().toISOString(),text:clean50(text,1000).trim()}}
function thread50(n){return n.thread50||((n.text&&n.text!=='Comment')?[{author:clean50(n.owner||'Guest',80)||'Guest',at:'1970-01-01T00:00:00.000Z',text:clean50(n.text,1000)}]:[])}
const pop50=obj50('section','commentPop50');pop50.id='commentPop50';pop50.hidden=true;pop50.setAttribute('aria-label','Local comment thread');document.body.append(pop50);
const commentLine50=obj50('div','commentLine50');commentLine50.hidden=true;commentLine50.setAttribute('aria-hidden','true');document.body.append(commentLine50);
let openComment50=null;
function closeComment50(){openComment50=null;pop50.hidden=true;commentLine50.hidden=true;pop50.replaceChildren()}
function placeComment50(){
 const n=getItem(openComment50);if(!n||!visible(n)||!isThread50(n)||document.body.classList.contains('presenting')){closeComment50();return}
 const el=nodesEl.querySelector('[data-id="'+CSS.escape(n.id)+'"]');if(!el){closeComment50();return}
 const r=el.getBoundingClientRect(),gap=13,pw=pop50.offsetWidth||330,ph=pop50.offsetHeight||260;
 const right=r.right+gap+pw<=innerWidth-8,below=r.bottom+gap+ph<=innerHeight-8;
 let x=right?r.right+gap:r.left-pw-gap,y=r.top+r.height/2-20;
 if(innerWidth<560){x=clamp(r.left,8,Math.max(8,innerWidth-pw-8));y=below?r.bottom+gap:r.top-ph-gap;pop50.dataset.arrow=below?'top':'bottom'}else pop50.dataset.arrow=right?'left':'right';
 pop50.style.left=clamp(x,8,Math.max(8,innerWidth-pw-8))+'px';pop50.style.top=clamp(y,8,Math.max(8,innerHeight-ph-8))+'px';
 const q=pop50.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,ex=clamp(cx,q.left,q.right),ey=clamp(cy,q.top+8,q.bottom-8),dist=Math.hypot(ex-cx,ey-cy);commentLine50.hidden=dist<3;Object.assign(commentLine50.style,{left:cx+'px',top:cy+'px',width:dist+'px',transform:'rotate('+Math.atan2(ey-cy,ex-cx)+'rad)'});
 pop50.style.setProperty('--tail50',clamp(r.top+r.height/2-pop50.getBoundingClientRect().top,12,Math.max(12,ph-12))+'px');
}
function showComment50(n){
 if(!n||!isThread50(n))return;
 openComment50=n.id;pop50.replaceChildren();pop50.hidden=false;
 const head=obj50('header','threadHead50'),avatar=obj50('span','avatar50',initial50(thread50(n)[0]?.author||n.owner||localAuthor50)),title=obj50('strong','',n.kind==='pin'?'Pin thread':'Comment thread'),close=obj50('button','','×');close.type='button';close.setAttribute('aria-label','Close comment');close.onclick=closeComment50;head.append(avatar,title,close);
 const hint=obj50('p','threadHint50','Local board only • replies are stored in this .arch file, not shared live.');
 const nameRow=obj50('label','threadName50','Posting as '),name=obj50('input');name.setAttribute('aria-label','Your display name');name.maxLength=80;name.value=localAuthor50;name.onchange=()=>name50(name.value);nameRow.append(name);
 const list=obj50('div','threadList50');const entries=thread50(n);
 if(!entries.length)list.append(obj50('p','threadHint50','Add the first comment at this point.'));
 for(const m of entries){const row=obj50('article','threadMessage50'),badge=obj50('span','avatar50',initial50(m.author)),meta=obj50('div','threadMeta50');meta.append(obj50('strong','',m.author),obj50('time','',m.at.startsWith('1970-01-01')?'Earlier comment (time unavailable)':new Date(m.at).toLocaleString()),obj50('p','',m.text));row.append(badge,meta);list.append(row)}
 const draft=obj50('textarea','');draft.placeholder='Write a comment or reply…';draft.setAttribute('aria-label','Comment or reply');draft.maxLength=1000;draft.rows=3;
 const post=obj50('button','threadPost50',entries.length?'Post reply':'Post comment');post.type='button';post.disabled=locked41(n)||entries.length>=60;
 post.onclick=()=>{const text=clean50(draft.value,1000).trim();if(!text)return;name50(name.value);const fresh=getItem(n.id);if(!fresh||locked41(fresh))return;const old=thread50(fresh);if(old.length>=60)return;commit();fresh.thread50=[...old,message50(text)];fresh.owner=fresh.thread50[0].author;fresh.text=fresh.thread50[0].text;render();showComment50(fresh);list.scrollTop=list.scrollHeight;status('Comment saved to this local board.')};
 pop50.append(head,hint,nameRow,list,draft,post);placeComment50();
}
function addThread50(kind,p){
 commit();const n={id:uid(),kind,type:'app',label:kind==='pin'?'Pin':'Comment',text:'',owner:localAuthor50,thread50:[],x:p[0]-18,y:p[1]-18,width:36,height:36,z:Math.max(10,...stack41().map(q=>(q.z||0)+1)),fill:'#e7f8f2',stroke:'#168770',layer:model.active||'Architecture'};
 model.items.push(n);clearSelection();selected.add(n.id);setTool('select');render();showComment50(n);pop50.querySelector('textarea')?.focus();return n;
}
document.addEventListener('pointerdown',e=>{
 if(e.button!==0||!canvas.contains(e.target)||document.body.classList.contains('presenting')||!['comment','pin'].includes(tool))return;
 e.preventDefault();e.stopImmediatePropagation();addThread50(tool,canvasPoint(e.clientX,e.clientY));
},true);
document.addEventListener('pointerdown',e=>{if(openComment50&&!pop50.contains(e.target)&&!e.target.closest('.commentBadge50')&&tool!=='comment'&&tool!=='pin')closeComment50()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openComment50){e.preventDefault();e.stopImmediatePropagation();closeComment50()}},true);
function add50(item,p=canvasPoint(innerWidth/2,innerHeight/2)){
 const n={id:uid(),kind:'shape',shape:'rounded',type:'app',label:'Object',text:'',owner:'',description:'',x:p[0],y:p[1],width:180,height:90,z:Math.max(10,...stack41().map(q=>(q.z||0)+1)),fill:'#f5fbf9',stroke:'#659f92',layer:model.active||'Architecture',rotation:0,...item};model.items.push(n);return n;
}
function editNote50(n){
 sheet('Notepad • '+(n.label||'Untitled note'),'<p>Local editable document. Indentation and alignment are retained in the board.</p>');
 const title=obj50('input','');title.value=n.label||'Notepad';title.maxLength=160;title.setAttribute('aria-label','Notepad title');
 const bar=obj50('div','notepadBar50'),area=obj50('textarea','notepadInput50',n.text||'');area.maxLength=5000;area.rows=13;area.setAttribute('aria-label','Notepad content');
 const align=obj50('select');align.setAttribute('aria-label','Text alignment');for(const x of ['left','center','right'])align.add(new Option(x,x));align.value=n.align||'left';area.style.textAlign=align.value;align.onchange=()=>area.style.textAlign=align.value;
 function indent(delta){const start=area.selectionStart,end=area.selectionEnd,v=area.value,from=v.lastIndexOf('\n',Math.max(0,start-1))+1,seg=v.slice(from,end),next=seg.split('\n').map(l=>delta>0?'    '+l:l.replace(/^( {1,4}|\t)/,'')).join('\n');area.setRangeText(next,from,end,'select');area.focus()}
 const inBtn=action('Indent',()=>indent(1),bar),outBtn=action('Outdent',()=>indent(-1),bar);inBtn.type=outBtn.type='button';bar.append(align);
 area.onkeydown=e=>{if(e.key==='Tab'){e.preventDefault();if(e.shiftKey)indent(-1);else if(area.selectionStart!==area.selectionEnd)indent(1);else area.setRangeText('    ',area.selectionStart,area.selectionEnd,'end')}};
 content.append(title,bar,area);action('Save note',()=>{const fresh=getItem(n.id);if(!fresh||locked41(fresh))return;commit();fresh.label=clean50(title.value,160).trim()||'Notepad';fresh.text=clean50(area.value,5000);fresh.align=align.value;desk.close();render();status('Notepad updated.')});area.focus();
}
function noteDesk50(){commit();const p=canvasPoint(innerWidth/2,innerHeight/2),n=add50({kind:'text',shape:null,type:'notepad50',label:'Notepad',text:'Start typing here…',width:340,height:240,align:'left',fill:'#fffef5',stroke:'#b9ae79'},[p[0]-170,p[1]-120]);clearSelection();selected.add(n.id);render();editNote50(n)}
function csv50(source){
 const raw=String(source||'').replace(/^\uFEFF/,'');if(raw.length>2000000)throw Error('CSV is too large.');
 const result=[];let row=[],field='',quote=false,started=false;
 for(let i=0;i<=raw.length;i++){const c=raw[i];if(quote){if(c===undefined)throw Error('Unclosed quoted CSV field.');if(c==='"'){if(raw[i+1]==='"'){field+='"';i++}else quote=false}else field+=c;continue}
  if(c==='"'&&!started){quote=true;started=true;continue}if(c===','||c==='\n'||c==='\r'||c===undefined){if(c===undefined&&!started&&!row.length&&!field)break;row.push(clean50(field,500));field='';started=false;if(row.length>20)throw Error('Maximum 20 columns.');if(c!==','){result.push(row);row=[];if(result.length>80)throw Error('Maximum 80 rows.');if(c==='\r'&&raw[i+1]==='\n')i++}}else{field+=c;started=true}}
 if(!result.length)throw Error('No spreadsheet cells found.');
 const cols=Math.max(...result.map(r=>r.length));return result.map(r=>Array.from({length:cols},(_,i)=>r[i]||''));
}
function xml50(raw){if(/<!DOCTYPE|<!ENTITY/i.test(raw))throw Error('Unsafe XML document.');const x=new DOMParser().parseFromString(raw,'application/xml');if(x.querySelector('parsererror'))throw Error('Invalid spreadsheet XML.');return x}
const tags50=(el,name)=>[...el.getElementsByTagNameNS('*',name)];
async function unzip50(file){
 const bytes=new Uint8Array(await file.arrayBuffer()),d=new DataView(bytes.buffer),size=bytes.length;if(size>8*1024*1024||size<22)throw Error('Choose an .xlsx file under 8 MB.');
 let end=-1;for(let i=size-22;i>=Math.max(0,size-65557);i--)if(d.getUint32(i,true)===0x06054b50&&i+22+d.getUint16(i+20,true)===size){end=i;break}
 if(end<0||d.getUint16(end+4,true)||d.getUint16(end+6,true))throw Error('Invalid or split XLSX archive.');
 const count=d.getUint16(end+10,true),off=d.getUint32(end+16,true),length=d.getUint32(end+12,true);if(!count||count>1500||off+length>end)throw Error('Invalid XLSX archive.');
 const records=new Map(),decoder=new TextDecoder('utf-8',{fatal:true});let pos=off,total=0;
 for(let i=0;i<count;i++){if(pos+46>off+length||d.getUint32(pos,true)!==0x02014b50)throw Error('Invalid XLSX entry.');
 const flags=d.getUint16(pos+8,true),method=d.getUint16(pos+10,true),compressed=d.getUint32(pos+20,true),plain=d.getUint32(pos+24,true),nl=d.getUint16(pos+28,true),xl=d.getUint16(pos+30,true),cl=d.getUint16(pos+32,true),local=d.getUint32(pos+42,true);
 if(pos+46+nl+xl+cl>off+length||local+30>off||plain>12*1024*1024||flags&1||![0,8].includes(method))throw Error('Unsupported or oversized XLSX entry.');
 const name=decoder.decode(bytes.subarray(pos+46,pos+46+nl));if(name.includes('..')||name.includes('\\')||name.startsWith('/')||records.has(name))throw Error('Invalid XLSX path.');
 total+=plain;if(total>48*1024*1024)throw Error('Expanded workbook exceeds 48 MB.');
 records.set(name,{method,compressed,plain,local});pos+=46+nl+xl+cl}
 return async name=>{
 const item=records.get(name);if(!item)return '';
 const {method,compressed,plain,local}=item;if(d.getUint32(local,true)!==0x04034b50)throw Error('Invalid XLSX local entry.');
 const start=local+30+d.getUint16(local+26,true)+d.getUint16(local+28,true);if(start+compressed>off||plain>8*1024*1024)throw Error('Spreadsheet worksheet is too large.');
 let value=bytes.subarray(start,start+compressed);
 if(method===8){const reader=new Blob([value]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),parts=[];let len=0;try{for(;;){const r=await reader.read();if(r.done)break;len+=r.value.length;if(len>plain||len>8*1024*1024){await reader.cancel();throw Error('Expanded worksheet is too large.')}parts.push(r.value)}}finally{reader.releaseLock()}value=new Uint8Array(len);let at=0;for(const part of parts){value.set(part,at);at+=part.length}}
 if(value.length!==plain)throw Error('Invalid XLSX expanded size.');return decoder.decode(value);
 };
}
function sheetPath50(target){const v=String(target||'');if(!v||v.includes('..')||v.includes('\\')||v.includes(':')||v.startsWith('//'))throw Error('Unsupported Excel worksheet path.');const path=v.startsWith('/')?v.slice(1):'xl/'+v;if(!/^xl\/worksheets\/[\w .-]+\.xml$/.test(path))throw Error('Unsupported Excel worksheet path.');return path}
async function xlsx50(file){
 const read=await unzip50(file),book=xml50(await read('xl/workbook.xml')),rels=xml50(await read('xl/_rels/workbook.xml.rels')),sst=await read('xl/sharedStrings.xml');
 const shared=sst?tags50(xml50(sst),'si').map(si=>clean50(tags50(si,'t').map(t=>t.textContent).join(''),500)):[];
 if(shared.length>200000)throw Error('Shared string table too large.');
 const relationships=new Map(tags50(rels,'Relationship').filter(r=>!r.getAttribute('TargetMode')&&/\/worksheet$/.test(r.getAttribute('Type')||'')).map(r=>[r.getAttribute('Id'),r.getAttribute('Target')]));
 const sheets=tags50(book,'sheet').map(s=>({name:clean50(s.getAttribute('name'),80),target:relationships.get(s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id')||s.getAttribute('r:id'))})).filter(s=>s.target);
 if(!sheets.length||sheets.length>120)throw Error('No supported worksheet found.');
 return {sheets,async read(index){const info=sheets[index];if(!info)throw Error('Choose a worksheet.');const x=xml50(await read(sheetPath50(info.target)));const rows=[];let width=1,formulaCount=0,lastRow=0;
 for(const r of tags50(x,'row')){const ri=Number(r.getAttribute('r')||++lastRow);lastRow=ri;if(!Number.isInteger(ri)||ri<1)throw Error('Invalid row address.');const cells=tags50(r,'c');if(!cells.length)continue;
 if(ri>80)throw Error('Maximum 80 rows; choose a smaller worksheet.');
 let ci=0;for(const c of cells){const address=c.getAttribute('r')||'',m=address.match(/^([A-Z]+)(\d+)$/i);let col=ci++;if(m){col=0;for(const ch of m[1].toUpperCase())col=col*26+ch.charCodeAt(0)-64;col--;ci=col+1}
 const v=tags50(c,'v')[0]?.textContent||'',formula=tags50(c,'f')[0],t=c.getAttribute('t');if(formula)formulaCount++;
 let cell=t==='s'?shared[Number(v)]??'':t==='inlineStr'?tags50(c,'t').map(x=>x.textContent).join(''):t==='b'?(v==='1'?'TRUE':'FALSE'):v;
 if(formula&&!v)cell='='+formula.textContent;
 if(!cell&&!formula)continue;if(col<0||col>=20)throw Error('Maximum 20 columns; choose a smaller worksheet.');
 if(!rows[ri-1])rows[ri-1]=[];rows[ri-1][col]=clean50(cell,500);width=Math.max(width,col+1)}}
 if(!rows.length)throw Error('Worksheet contains no visible cell values.');
 const grid=Array.from({length:rows.length},(_,r)=>Array.from({length:width},(_,c)=>rows[r]?.[c]||''));
 if(!validRows50(grid))throw Error('Spreadsheet exceeds import limits.');
 return {rows:grid,formulaCount};
 }};
}
function spreadsheetGrid50(rows,editable=false){
 const grid=obj50('table','spreadsheet50'),head=obj50('thead'),tr=obj50('tr');tr.append(obj50('th','','#'));
 for(let i=0;i<rows[0].length;i++)tr.append(obj50('th','',String.fromCharCode(65+i)));head.append(tr);grid.append(head);
 const body=obj50('tbody');rows.forEach((r,i)=>{const row=obj50('tr');row.append(obj50('th','',i+1));r.forEach((v,j)=>{const td=obj50('td');if(editable){const input=obj50('input');input.value=v;input.maxLength=500;input.setAttribute('aria-label','Cell '+String.fromCharCode(65+j)+(i+1));input.oninput=()=>rows[i][j]=clean50(input.value,500);td.append(input)}else{td.textContent=v;td.title=v}row.append(td)});body.append(row)});grid.append(body);return grid;
}
function tableSize50(n){n.width=Math.max(220,38+112*n.table50[0].length);n.height=Math.max(95,60+29*n.table50.length)}
function addTable50(rows,label='Spreadsheet'){
 if(!validRows50(rows))throw Error('Table exceeds 80 rows, 20 columns, or data-size limit.');
 commit();const p=canvasPoint(innerWidth/2,innerHeight/2),n=add50({type:'table50',label:clean50(label,160)||'Spreadsheet',table50:structuredClone(rows),shape:'rectangle',fill:'#ffffff',stroke:'#7ba99d'},p);tableSize50(n);n.x-=n.width/2;n.y-=n.height/2;clearSelection();selected.add(n.id);render();focusItems([n],false);return n;
}
function editTable50(n){
 let rows=structuredClone(n.table50||[['',''],['','']]);sheet('Edit spreadsheet','<p>Cell text is editable. Formula content is stored as text only; formulas are never evaluated.</p>');
 const title=obj50('input');title.value=n.label;title.maxLength=160;title.setAttribute('aria-label','Table name');const wrap=obj50('div','spreadsheetEdit50'),controls=obj50('div','notepadBar50');
 const refresh=()=>wrap.replaceChildren(spreadsheetGrid50(rows,true));
 action('Add row',()=>{if(rows.length<80){rows.push(Array(rows[0].length).fill(''));refresh()}},controls);
 action('Remove last row',()=>{if(rows.length>1){rows.pop();refresh()}},controls);
 action('Add column',()=>{if(rows[0].length<20){rows.forEach(r=>r.push(''));refresh()}},controls);
 action('Remove last column',()=>{if(rows[0].length>1){rows.forEach(r=>r.pop());refresh()}},controls);
 content.append(title,controls,wrap);refresh();action('Save table',()=>{if(!validRows50(rows))throw Error('Table exceeds size limit.');const fresh=getItem(n.id);if(!fresh||locked41(fresh))return;commit();fresh.label=clean50(title.value,160)||'Spreadsheet';fresh.table50=rows;tableSize50(fresh);desk.close();render();status('Table updated.')});
}
function tableDesk50(){
 sheet('Add spreadsheet table','<p>Import a local .xlsx or .csv file, or add an empty table. Maximum 80 rows and 20 columns; cached values or literal formula text only. Nothing is uploaded.</p>');
 const file=obj50('input');file.type='file';file.accept='.xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';file.setAttribute('aria-label','Import Excel or CSV');
 const select=obj50('select');select.hidden=true;select.setAttribute('aria-label','Choose worksheet');const preview=obj50('div','spreadsheetEdit50'),msg=obj50('p','threadHint50');
 const create=action('Insert table',()=>{if(!loaded)return;const n=addTable50(loaded.rows,loaded.label);desk.close();status('Spreadsheet added. Double-click to edit cells.')});create.disabled=true;
 let loaded=null,current=null,epoch=0;
 function show(data,label){loaded={rows:data.rows,label};preview.replaceChildren(spreadsheetGrid50(data.rows));msg.textContent=data.rows.length+' rows × '+data.rows[0].length+' columns'+(data.formulaCount?' • '+data.formulaCount+' formula cell(s), values/text only':'');create.disabled=false}
 const loadSheet=async()=>{const e=++epoch;loaded=null;create.disabled=true;try{const data=await current.read(Number(select.value));if(e===epoch)show(data,current.sheets[Number(select.value)].name)}catch(err){if(e===epoch)msg.textContent=err.message}};
 select.onchange=loadSheet;
 file.onchange=async()=>{const f=file.files[0];if(!f)return;const e=++epoch;loaded=null;current=null;select.hidden=true;create.disabled=true;preview.replaceChildren();msg.textContent='Reading local spreadsheet…';try{
 if(/\.csv$/i.test(f.name)){if(f.size>2000000)throw Error('CSV is too large.');const text=await f.text();if(e===epoch)show({rows:csv50(text)},f.name.replace(/\.csv$/i,''))}
 else if(/\.xlsx$/i.test(f.name)){const workbook=await xlsx50(f);if(e!==epoch)return;current=workbook;select.replaceChildren(...workbook.sheets.map((s,i)=>new Option(s.name,i)));select.hidden=false;await loadSheet()}else throw Error('Choose .xlsx or .csv.')
 }catch(err){if(e===epoch)msg.textContent=err.message}};
 content.insertBefore(file,create);content.insertBefore(select,create);content.insertBefore(msg,create);content.insertBefore(preview,create);
 action('Empty table',()=>{const n=addTable50([['','',''],['','',''],['','','']]);editTable50(n)});
}
function mindBranch50(root,label,index=0){
 const siblings=model.edges.filter(e=>e.from===root.id).map(e=>getItem(e.to)).filter(n=>n?.type==='mindmap50');
 const radial=root.mindRoot50===true,angle=(-Math.PI/2+(index%8)*Math.PI/4),radius=245+100*Math.floor(index/8);
 let x=radial?root.x+root.width/2+Math.cos(angle)*radius-85:root.x+root.width+130,y=radial?root.y+root.height/2+Math.sin(angle)*radius-33:root.y+(siblings.length%5-2)*115;
 while(model.items.some(n=>visible(n)&&n.kind!=='frame'&&x<n.x+n.width+15&&x+170+15>n.x&&y<n.y+n.height+15&&y+66+15>n.y)){y+=105}
 const n=add50({type:'mindmap50',label:clean50(label,160)||'Topic',width:170,height:66,fill:['#dcf5eb','#e6f0ff','#f9f0dd','#f3e9ff'][index%4],stroke:'#599d8c'},[x,y]);
 const cx=root.x+root.width/2,cy=root.y+root.height/2,dx=x+n.width/2-cx,dy=y+n.height/2-cy,side=Math.abs(dx)>=Math.abs(dy)?dx>0?'right':'left':dy>0?'bottom':'top',target=({left:'right',right:'left',top:'bottom',bottom:'top'})[side];
 model.edges.push({id:uid(),from:root.id,to:n.id,fromPort:side,toPort:target,type:'elbow',style:'solid',width:2,color:'#5a9789',startMarker:'none',endMarker:'none',label:'',smart47:true});return n;
}
function mindDesk50(){
 const chosenMind=targets4().length===1&&targets4()[0].type==='mindmap50'?targets4()[0]:null;
 sheet(chosenMind?'Add mind map branches':'Create mind map','<p>Create editable connected topics. Select any topic and use Mind map again to add branches.</p>');
 const rootInput=obj50('input');rootInput.value=chosenMind?.label||'Central idea';rootInput.setAttribute('aria-label','Central topic');rootInput.maxLength=160;rootInput.hidden=!!chosenMind;
 const topics=obj50('textarea','','Planning\nArchitecture\nDelivery\nReview');topics.rows=5;topics.setAttribute('aria-label','One branch per line');topics.placeholder='One branch per line';content.append(rootInput,topics);action(chosenMind?'Add branches':'Create mind map',()=>{
 const names=topics.value.split(/\r?\n/).map(s=>clean50(s.trim(),160)).filter(Boolean).slice(0,16);if(!names.length)throw Error('Add at least one branch.');commit();
 const center=canvasPoint(innerWidth/2,innerHeight/2),root=chosenMind?getItem(chosenMind.id):add50({type:'mindmap50',mindRoot50:true,label:clean50(rootInput.value,160).trim()||'Central idea',width:190,height:84,fill:'#157d69',stroke:'#11705b',letter:'#ffffff',bold:true},[center[0]-95,center[1]-42]);if(!root)return;
 const begin=model.edges.filter(e=>e.from===root.id).length,added=names.map((s,i)=>mindBranch50(root,s,begin+i));
 clearSelection();selected.add(root.id);desk.close();render();focusItems([root,...added],false);status('Mind map updated. Double-click topics to rename; add branches to any selected topic.');
 });topics.focus();
}
const laser50=obj50('div','laserDot50');laser50.hidden=true;laser50.setAttribute('aria-hidden','true');document.body.append(laser50);
let laserTimer50=0,laserActive50=false;
function resetLaser50(){laserActive50=false;laser50.hidden=true;clearTimeout(laserTimer50)}
function moveLaser50(e){laser50.hidden=false;laser50.style.left=e.clientX+'px';laser50.style.top=e.clientY+'px';clearTimeout(laserTimer50);laserTimer50=setTimeout(()=>laser50.hidden=true,700)}
document.addEventListener('pointerdown',e=>{if(tool==='laser50'&&canvas.contains(e.target)&&e.button===0){e.preventDefault();e.stopImmediatePropagation();laserActive50=true;moveLaser50(e)}},true);
document.addEventListener('pointermove',e=>{if(tool==='laser50'&&(canvas.contains(e.target)||laserActive50)){if(laserActive50){e.preventDefault();e.stopImmediatePropagation()}moveLaser50(e)}},true);
document.addEventListener('pointerup',e=>{if(laserActive50){e.preventDefault();e.stopImmediatePropagation();laserActive50=false;moveLaser50(e)}},true);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&tool==='laser50'){e.preventDefault();e.stopImmediatePropagation();setTool('select')}},true);
window.addEventListener('blur',resetLaser50);canvas.addEventListener('pointerleave',()=>{if(!laserActive50)resetLaser50()});document.addEventListener('pointercancel',resetLaser50,true);
const oldToolObj50=setTool;setTool=function(t){if(t!=='laser50')resetLaser50();const r=oldToolObj50(t);canvas.classList.toggle('laserMode50',t==='laser50');if(t==='laser50')status('Laser pointer • move over the canvas. Nothing is saved. Esc to exit.');return r};
const oldItem50=renderItem;
renderItem=function(n){
 oldItem50(n);if(!isThread50(n)&&!isNote50(n)&&!isTable50(n))return;
 const el=nodesEl.querySelector('[data-id="'+CSS.escape(n.id)+'"]');if(!el)return;
 const keep=[...el.children].filter(c=>c.matches('.resize-handle,.connection-port'));el.replaceChildren();
 if(isThread50(n)){
  el.className='node commentBadge50 '+(selected.has(n.id)?'selected ':'')+(locked41(n)?'locked41':'');el.style.width='36px';el.style.height='36px';el.style.background='transparent';el.style.border='0';el.style.padding='0';el.style.boxShadow='none';
  const b=obj50('button','avatar50',initial50(thread50(n)[0]?.author||n.owner||localAuthor50));b.type='button';b.setAttribute('aria-label',(n.kind==='pin'?'Pin':'Comment')+' by '+(thread50(n)[0]?.author||n.owner||localAuthor50));b.title=b.getAttribute('aria-label');b.onclick=e=>{e.stopPropagation();showComment50(getItem(n.id))};el.append(b);return;
 }
 el.classList.add(isNote50(n)?'notepadObject50':'tableObject50');const heading=obj50('div','objectTitle50',n.label||'Untitled');el.append(heading);
 if(isNote50(n)){const pre=obj50('pre','noteText50',n.text||'');pre.style.textAlign=n.align||'left';el.append(pre)}
 else{const grid=obj50('div','spreadsheetCanvas50');grid.append(spreadsheetGrid50(n.table50||[['']]));el.append(grid)}
 el.append(...keep);
};
const origInline50=inlineLabel;
inlineLabel=function(n){if(!n||locked41(n))return;if(isThread50(n)){showComment50(n);return}if(isNote50(n)){editNote50(n);return}if(isTable50(n)){editTable50(n);return}return origInline50(n)};
const origSvg50=svgObject4;
svgObject4=function(n,fn){
 if(!isThread50(n)&&!isNote50(n)&&!isTable50(n))return origSvg50(n,fn);
 const a=+n.x,b=+n.y,w=+n.width,h=+n.height,cx=a+w/2,cy=b+h/2;
 let body='';
 if(isThread50(n)){body='<circle cx="'+(a+18)+'" cy="'+(b+18)+'" r="17" fill="#157d69"/><text x="'+(a+18)+'" y="'+(b+23)+'" font-size="15" font-weight="bold" text-anchor="middle" fill="#fff">'+esc(initial50(thread50(n)[0]?.author||n.owner))+'</text>'}
 else{
 const clip='o50'+esc(n.id),title=esc(n.label||'Untitled');body='<defs><clipPath id="'+clip+'"><rect x="'+a+'" y="'+b+'" width="'+w+'" height="'+h+'" rx="6"/></clipPath></defs><g clip-path="url(#'+clip+')"><rect x="'+a+'" y="'+b+'" width="'+w+'" height="'+h+'" rx="6" fill="'+esc(n.fill||'#ffffff')+'" stroke="'+esc(n.stroke||'#7ba99d')+'"/><rect x="'+a+'" y="'+b+'" width="'+w+'" height="32" fill="#e6f4ee"/><text x="'+(a+10)+'" y="'+(b+21)+'" font-size="14" font-weight="bold" fill="#1e5148">'+title+'</text>';
 if(isNote50(n)){const font=Math.max(8,Math.min(30,n.font||14)),align=n.align||'left',x=align==='center'?cx:align==='right'?a+w-12:a+12,anchor=align==='center'?'middle':align==='right'?'end':'start';body+=String(n.text||'').split('\n').flatMap(line=>{const max=Math.max(1,Math.floor((w-24)/(font*.56))),out=[];for(let i=0;i<line.length;i+=max)out.push(line.slice(i,i+max));return out.length?out:['']}).map((line,i)=>'<text x="'+x+'" y="'+(b+51+i*font*1.36)+'" font-size="'+font+'" font-family="monospace" xml:space="preserve" text-anchor="'+anchor+'" fill="#263c35">'+esc(line)+'</text>').join('')}
 else {const rows=n.table50||[['']],cw=(w-36)/rows[0].length,rh=(h-60)/rows.length;
 body+='<rect x="'+a+'" y="'+(b+32)+'" width="'+w+'" height="28" fill="#edf4f3"/>';
 for(let j=0;j<rows[0].length;j++){const x=a+36+j*cw;body+='<text x="'+(x+cw/2)+'" y="'+(b+51)+'" text-anchor="middle" font-size="12" fill="#43665e">'+String.fromCharCode(65+j)+'</text><path stroke="#d5e1de" d="M'+x+' '+(b+32)+'V'+(b+h)+'"/>'}
 rows.forEach((r,i)=>{const y=b+60+i*rh;body+='<rect x="'+a+'" y="'+y+'" width="36" height="'+rh+'" fill="#edf4f3"/><path stroke="#d5e1de" d="M'+a+' '+y+'H'+(a+w)+'"/><text x="'+(a+18)+'" y="'+(y+Math.min(19,rh*.65))+'" text-anchor="middle" font-size="12" fill="#43665e">'+(i+1)+'</text>';r.forEach((v,j)=>body+='<text x="'+(a+42+j*cw)+'" y="'+(y+Math.min(19,rh*.65))+'" font-size="12" fill="#263c35">'+esc(v.length>Math.max(3,cw/7)?v.slice(0,Math.max(1,Math.floor(cw/7)-1))+'…':v)+'</text>')})}
 body+='</g>';
 }
 return '<g opacity="'+Number(n.alpha??1)+'" transform="rotate('+Number(n.rotation||0)+' '+cx+' '+cy+')">'+body+'</g>';
};
const renderObjects50=render;render=function(){const r=renderObjects50();if(openComment50)placeComment50();return r};
const zoomObjects50=updateZoom;updateZoom=function(){const r=zoomObjects50();if(openComment50)placeComment50();return r};
icons.mind50='M4 12h4m4-6h4m-4 12h4M8 12l4-6m-4 6 4 6M2 9h6v6H2zM16 3h6v6h-6zM16 15h6v6h-6z';
icons.note50='M6 3h12v18H6zM9 7h6m-6 4h6m-6 4h5M3 6h3m-3 4h3m-3 4h3m-3 4h3';
icons.table50='M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18';
icons.laser50='M3 21 13 11m-3-3 6 6m-4-8 6 6m-3-9 6 6m-1-6h1v1';
function objectButton50(id,g,label,fn){const b=obj50('button','dock-button objectTool50');b.id=id;b.type='button';icon(b,g,label);b.onclick=fn;dock.insertBefore(b,$('railCollapse'));return b}
objectButton50('mindMap50','mind50','Mind map',mindDesk50);
objectButton50('notepad50','note50','Notepad',noteDesk50);
objectButton50('spreadsheet50','table50','Excel / CSV table',tableDesk50);
const laserButton50=objectButton50('laser50','laser50','Laser pointer',()=>setTool(tool==='laser50'?'select':'laser50'));laserButton50.dataset.tool='laser50';

// DiagramMint 4.6: a single asset browser and consented image reconstruction.
const asset50Max=1500000, asset50Key='portfolio.archforge.assets50', asset50Rows=new Map();
let asset50DB=null, asset50Promise=null, asset50View=null;
function assetEl50(tag,cls,value){const e=document.createElement(tag);if(cls)e.className=cls;if(value!=null)e.textContent=value;return e}
function assetDB50(){
 if(asset50Promise)return asset50Promise;
 asset50Promise=new Promise((resolve,reject)=>{
  if(!window.indexedDB)return reject(Error('Persistent browser asset storage unavailable.'));
  const r=indexedDB.open(asset50Key,1);
  r.onupgradeneeded=()=>r.result.createObjectStore('assets',{keyPath:'id'});
  r.onerror=()=>reject(r.error);r.onsuccess=()=>{asset50DB=r.result;const q=asset50DB.transaction('assets').objectStore('assets').getAll();q.onerror=()=>reject(q.error);q.onsuccess=()=>{for(const row of q.result)if(row&&typeof row.id==='string'&&typeof row.label==='string'&&safeAsset45(row.src))asset50Rows.set(row.id,row);resolve(asset50DB)}};
 });return asset50Promise;
}
async function saveAsset50(row){
 await assetDB50();
 const existing=asset50Rows.get(row.id),bytes=[...asset50Rows.values()].reduce((n,r)=>n+r.src.length,0)-(existing?.src.length||0)+row.src.length;
 if((!existing&&asset50Rows.size>=150)||bytes>20*1024*1024)throw Error('Asset library limit reached. Remove a saved asset to import more.');
 await new Promise((resolve,reject)=>{const tx=asset50DB.transaction('assets','readwrite');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.objectStore('assets').put(row)});
 asset50Rows.set(row.id,row);
}
async function removeAsset50(id){
 await assetDB50();await new Promise((resolve,reject)=>{const tx=asset50DB.transaction('assets','readwrite');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.objectStore('assets').delete(id)});asset50Rows.delete(id);
}
function bytesData50(bytes,mime){
 let binary='';for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));return 'data:'+mime+';base64,'+btoa(binary)
}
function pngHeader50(bytes){
 if(bytes.length<33||[137,80,78,71,13,10,26,10].some((x,i)=>x!==bytes[i])||String.fromCharCode(...bytes.slice(12,16))!=='IHDR')return null;
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),w=v.getUint32(16),h=v.getUint32(20);
 return w&&h&&w<=8192&&h<=8192&&w*h<=32000000?{w,h}:null;
}
function gifHeader50(bytes){
 const h=String.fromCharCode(...bytes.slice(0,6));if(bytes.length<14||!['GIF87a','GIF89a'].includes(h))return null;
 const w=bytes[6]+bytes[7]*256,ht=bytes[8]+bytes[9]*256;
 return w&&ht&&w<=4096&&ht<=4096&&w*ht<=16000000?{w,h:ht}:null;
}
async function validateAssetFile50(file){
 if(!file||file.size<10||file.size>asset50Max)throw Error('Select a PNG, SVG or GIF file up to 1.5 MB.');
 const bytes=new Uint8Array(await file.arrayBuffer()),name=file.name||'Imported asset';
 if(/\.svg$/i.test(name)||file.type==='image/svg+xml'){
   const src=bytesData50(bytes,'image/svg+xml');if(!safeAsset45(src))throw Error('SVG contains unsupported or active content.');
   return {src,format:'SVG',w:150,h:100};
 }
 const p=pngHeader50(bytes),g=gifHeader50(bytes),mime=p?'image/png':g?'image/gif':null;
 if(!mime)throw Error('Not a valid PNG or GIF.');
 const blob=new Blob([bytes],{type:mime}),bitmap=await createImageBitmap(blob);
 const w=bitmap.width,h=bitmap.height;bitmap.close();
 if(!w||!h||w>4096||h>4096||w*h>16000000)throw Error('Image exceeds the safe dimension limit.');
 return {src:bytesData50(bytes,mime),format:p?'PNG':'GIF',w,h};
}
function placeSaved50(row,point=canvasPoint(innerWidth/2,innerHeight/2)){
 if(!safeAsset45(row.src))throw Error('Asset cannot be rendered safely.');
 const w0=row.w||150,h0=row.h||100,scale=Math.min(1,240/w0,180/h0),w=Math.max(42,w0*scale),h=Math.max(42,h0*scale);
 commit();setTool('select');
 const n=addItem('image',point[0]-w/2,point[1]-h/2,{src:row.src,label:row.label,width:w,height:h});
 n.description=String(row.provenance||'Local user-owned/imported asset').slice(0,4500);render();
 status(row.label+' added. Source details are in component description.');
}
canvas.addEventListener('drop',ev=>{const id=ev.dataTransfer?.getData('application/x-mintasset50'),row=asset50Rows.get(id);if(row){ev.preventDefault();ev.stopImmediatePropagation();placeSaved50(row,canvasPoint(ev.clientX,ev.clientY))}},true);
const assetSources50=['All','Components','Lucide','Microsoft Azure','Amazon Web Services','Google Cloud','Imported','Online SVG','Online PNG','Online GIF'];
function assetSource50(name){return name==='Microsoft Azure'?'Azure':name==='Amazon Web Services'?'AWS':name==='Google Cloud'?'GCP':''}
function assetRows50(q,source){
 const match=s=>q.toLowerCase().trim().split(/\s+/).every(t=>s.toLowerCase().includes(t)),rows=[],all=source==='All',localSource=assetSource50(source);
 if(all||source==='Components')for(const [id,,label,category] of CATALOG)if(match(label+' '+category))rows.push({label,category,type:'component',id});
 if(all||source==='Lucide')for(const name of Object.keys(local4))if(/^lucide /i.test(name)&&match(name))rows.push({label:name.replace(/^lucide /i,''),category:'Lucide / ISC',type:'local',id:name,src:local4[name]});
 if(all||source==='Imported')for(const name of Object.keys(local4))if(!/^lucide /i.test(name)&&match(name))rows.push({label:name,category:'Local pack',type:'local',id:name,src:local4[name]});
 if(all||localSource)for(const r of officialRows48)if((all||r.provider===localSource)&&match(r.label+' '+r.provider))rows.push({label:r.label,category:'Official '+r.provider,type:'cloud',id:r.id,src:r.src});
 if(all||source==='Imported')for(const r of asset50Rows.values())if(match(r.label+' '+r.format))rows.push({...r,category:r.format+' / '+(r.origin||'Imported'),type:'saved'});
 return rows;
}
function createAssetCard50(row,grid){
 const wrap=assetEl50('div','assetCard50'),b=assetEl50('button','assetTile50');
 b.type='button';b.title=row.label+' - '+row.category;b.setAttribute('aria-label','Add '+row.label);b.draggable=true;
 if(row.src){const img=new Image();img.src=row.src;img.alt='';img.width=40;img.height=40;img.draggable=false;b.append(img)}
 else if(row.type==='component'){const g=assetEl50('span','assetIcon50');g.innerHTML=art(row.label,row.id,40);b.append(g)}
 b.append(assetEl50('strong','',row.label),assetEl50('small','',row.category));wrap.append(b);grid.append(wrap);
 b.onclick=()=>{try{
  if(row.type==='component')insertService(row.id,canvasPoint(innerWidth/2,innerHeight/2),true);
  else if(row.type==='local')image4(row.id);
  else if(row.type==='cloud')useIcon48(officialRows48.find(r=>r.id===row.id));
  else placeSaved50(row);
 }catch(e){status(e.message)}};
 b.ondragstart=ev=>{ev.dataTransfer.effectAllowed='copy';ev.dataTransfer.setData(({component:'application/x-architecture-type',local:'application/x-svg4',cloud:'application/x-official48',saved:'application/x-mintasset50'})[row.type],row.id)};
 if(row.type==='saved'){const rm=assetEl50('button','assetRemove50','Remove from library');rm.type='button';rm.onclick=async()=>{try{if(!confirm('Remove this saved library entry? Placed objects will stay on the board.'))return;await removeAsset50(row.id);asset50View?.draw()}catch(e){status(e.message)}};wrap.append(rm)}
 return wrap;
}
function textMetadata50(html){const decoder=document.createElement('textarea');decoder.innerHTML=String(html||'').replace(/<[^>]*>/g,'');return decoder.value.trim().slice(0,200)}
function commonsRow50(p,mime){
 const i=p.imageinfo?.[0],m=i?.extmetadata;if(!i||i.mime!==mime||!m||!i.size||i.size>asset50Max)return null;
 // Only public-domain/CC0 files, to avoid redistributing media requiring attribution
 // in output formats that cannot carry source metadata. Still store provenance.
 const license=textMetadata50(m.LicenseShortName?.value),rawTitle=p.title||'',licenseKey=license.toLowerCase();
 if(!/^(?:public domain|pd|cc0(?: 1\.0)?|cc zero)$/i.test(licenseKey))return null;
 try{const u=new URL(i.url),page=new URL(i.descriptionurl);if(u.origin!=='https://upload.wikimedia.org'||page.origin!=='https://commons.wikimedia.org'||!u.pathname.startsWith('/wikipedia/commons/'))return null;
 return {label:rawTitle.replace(/^File:/,'').replace(/\.(png|gif)$/i,'').slice(0,100),url:u.href,page:page.href,license,creator:textMetadata50(m.Artist?.value)||'See file page',format:mime==='image/png'?'PNG':'GIF'}
 }catch{return null}
}
async function boundedBytes50(res,limit){
 if(!res.ok)throw Error('Source request failed.');
 if(+(res.headers.get('content-length')||0)>limit)throw Error('Source file exceeds the size limit.');
 const read=res.body?.getReader();if(!read)throw Error('No file returned.');
 const chunks=[];let size=0;try{for(;;){const {done,value}=await read.read();if(done)break;size+=value.length;if(size>limit){await read.cancel();throw Error('Source file exceeds the size limit.')}chunks.push(value)}}finally{read.releaseLock()}
 const bytes=new Uint8Array(size);let pos=0;for(const c of chunks){bytes.set(c,pos);pos+=c.length}return bytes;
}
const fetchAsset50=(url)=>fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(11000)});
async function webAssets50(query,source){
 const q=query.trim();if(q.length<2||q.length>80||maybeSecret44(q))throw Error('Enter a non-sensitive icon search of 2-80 characters.');
 if(source==='Online SVG'){
  const u='https://api.iconify.design/search?prefix=lucide&limit=32&query='+encodeURIComponent(q);
  const result=JSON.parse(new TextDecoder().decode(await boundedBytes50(await fetchAsset50(u),200000)));
  return (Array.isArray(result.icons)?result.icons:[]).filter(n=>/^lucide:[a-z0-9-]{1,80}$/.test(n)).slice(0,32).map(id=>({label:id.slice(7),id,format:'SVG',license:'ISC',creator:'Lucide contributors',page:'https://lucide.dev/icons/'}));
 }
 const mime=source==='Online PNG'?'image/png':'image/gif',ext=mime==='image/png'?'png':'gif';
 const params=new URLSearchParams({action:'query',generator:'search',gsrnamespace:'6',gsrlimit:'24',gsrsearch:q+' filemime:'+mime,prop:'imageinfo',iiprop:'url|size|mime|extmetadata',iiextmetadatafilter:'LicenseShortName|Artist',format:'json',formatversion:'2',origin:'*'});
 const result=JSON.parse(new TextDecoder().decode(await boundedBytes50(await fetchAsset50('https://commons.wikimedia.org/w/api.php?'+params),500000)));
 return (result.query?.pages||[]).map(p=>commonsRow50(p,mime)).filter(Boolean).slice(0,24)
}
async function importOnline50(row){
 let asset,provenance;
 if(row.format==='SVG'){
  if(!/^lucide:[a-z0-9-]{1,80}$/.test(row.id))throw Error('Unknown online icon.');
  const known=local4[row.id.replace(':',' ')];let src=known;
  if(!src){const bytes=await boundedBytes50(await fetchAsset50('https://api.iconify.design/lucide/'+row.id.slice(7)+'.svg?color=%230c7365'),100000);src=safe4(new TextDecoder('utf-8',{fatal:true}).decode(bytes))}
  if(!safeAsset45(src))throw Error('Unsafe SVG rejected.');
  asset={src,format:'SVG',w:120,h:120};provenance='Lucide contributors / ISC. https://lucide.dev/icons/'+row.id.slice(7);
 }else{
  if(!/^(?:public domain|pd|cc0(?: 1\.0)?|cc zero)$/i.test(row.license||''))throw Error('Online raster asset lacks an approved license.');
  const checked=new URL(row.url);if(checked.origin!=='https://upload.wikimedia.org'||!checked.pathname.startsWith('/wikipedia/commons/'))throw Error('Unapproved image source.');
  const bytes=await boundedBytes50(await fetchAsset50(row.url),asset50Max);
  asset=await validateAssetFile50(new File([bytes],row.label+'.'+row.format.toLowerCase(),{type:'image/'+row.format.toLowerCase()}));
  if(asset.format!==row.format)throw Error('Downloaded file type did not match the search result.');
  provenance='Wikimedia Commons; '+row.license+'; creator: '+row.creator+'; source: '+row.page;
 }
 const saved={id:'online-'+uid(),label:row.label,origin:row.format==='SVG'?'Lucide online':'Wikimedia Commons',provenance,...asset};
 await saveAsset50(saved);placeSaved50(saved);return saved;
}
function openAssets50(force=false){
 if(!force&&!pack4.hidden&&pack4.querySelector('#query4')){pack4.hidden=true;return}
 side.classList.add('is-collapsed');pack4.hidden=false;pack4.classList.add('unified50');pack4.replaceChildren();
 const heading=assetEl50('div','assetHeader50'),title=assetEl50('h2','','Assets & components'),close=assetEl50('button','assetClose50','Close');close.id='packClose4';close.type='button';close.onclick=()=>{pack4.hidden=true};
 heading.append(title,close);pack4.append(heading,assetEl50('p','assetHelp50','Search and drag or click an asset. Choose a source to filter.'));
 const source=assetEl50('select','');source.id='lib41';source.setAttribute('aria-label','Asset source');for(const name of assetSources50)source.add(new Option(name,name));
 const input=assetEl50('input','');input.id='query4';input.placeholder='Search components and icons';input.setAttribute('aria-label','Search icons');
 const localControls=assetEl50('div','assetControls50'),file=assetEl50('input','');file.id='asset4';file.type='file';file.accept='.svg,.png,.gif,image/svg+xml,image/png,image/gif';file.setAttribute('aria-label','Import local PNG, SVG or GIF');const label=assetEl50('label','','Import your licensed or owned PNG, SVG, GIF');label.append(file);localControls.append(label);
 const providerControls=assetEl50('div','assetControls50'),webControls=assetEl50('div','assetControls50'),web=assetEl50('button','','Search online');web.id='web4';web.type='button';webControls.append(assetEl50('p','assetHelp50','Search sends only the query to Lucide/Iconify or Wikimedia Commons. Online images appear only when a public-domain/CC0 license is reported; review the source yourself.'),web);
 const note=assetEl50('div','assetStatus50','');note.id='note4';note.setAttribute('role','status');const grid=assetEl50('div','assetGrid50');grid.id='results4';
 pack4.append(source,input,localControls,providerControls,webControls,note,grid);
 let limit=80,epoch=0;const online=()=>source.value.startsWith('Online ');
 function draw(){
  if(!grid.isConnected)return;grid.replaceChildren();localControls.hidden=online();providerControls.hidden=!assetSource50(source.value);webControls.hidden=!online();
  if(online()){grid.append(assetEl50('p','assetHelp50','Enter a query and select Search online. Results are not downloaded automatically.'));return}
  const rows=assetRows50(input.value,source.value);for(const row of rows.slice(0,limit))createAssetCard50(row,grid);
  if(rows.length>limit){const more=assetEl50('button','assetMore50','Load more ('+(rows.length-limit)+' remaining)');more.type='button';more.onclick=()=>{limit+=80;draw()};grid.append(more)}
  if(!rows.length)grid.append(assetEl50('p','assetHelp50','No matching local assets. Import an asset or choose another source.'));
 }
 function providerUI(){
  providerControls.replaceChildren();const provider=assetSource50(source.value);if(!provider)return;
  const info=officialProviders48[provider],ref=assetEl50('a','','Download official '+info.name+' SVGs');ref.href=info.url;ref.target='_blank';ref.rel='noopener noreferrer';
  const choose=assetEl50('input','');choose.type='file';choose.accept='.svg';choose.multiple=true;choose.setAttribute('aria-label','Import provider SVG files');
  const folder=assetEl50('input','');folder.type='file';folder.multiple=true;folder.setAttribute('webkitdirectory','');folder.setAttribute('aria-label','Import provider icon folder');
  const a=assetEl50('label','','Select original SVG files'),b=assetEl50('label','','Or choose extracted icon folder');a.append(choose);b.append(folder);
  const remove=assetEl50('button','','Remove imported provider section');remove.type='button';remove.onclick=async()=>{if(!confirm('Remove imported '+info.name+' assets? Placed objects will stay.'))return;try{await removeProvider48(provider);draw()}catch(e){note.textContent=e.message}};
  providerControls.append(ref,assetEl50('p','assetHelp50','Follow provider terms. These icons stay in this browser.'),a,b,remove);
  const importer=async e=>{const files=[...e.target.files];if(!files.length)return;try{note.textContent='Checking SVG files...';const r=await importCloud48(files,provider);note.textContent=r.accepted+' imported; '+r.skipped+' skipped.';draw()}catch(err){note.textContent=err.message}finally{e.target.value=''}};
  choose.onchange=folder.onchange=importer
 }
 source.onchange=()=>{epoch++;limit=80;note.textContent='';providerUI();draw()};input.oninput=()=>{epoch++;limit=80;draw()};
 file.onchange=async()=>{const f=file.files?.[0];if(!f)return;try{const data=await validateAssetFile50(f),row={...data,id:'local-'+uid(),label:f.name.slice(0,100),origin:'Local import',provenance:'User-imported; use only assets you own or have licensed.'};await saveAsset50(row);source.value='Imported';input.value='';providerUI();draw();note.textContent='Imported '+row.label+'. Click or drag it onto the canvas.'}catch(e){note.textContent=e.message}finally{file.value=''}};
 web.onclick=async()=>{const current=++epoch,kind=source.value;note.textContent='Searching...';web.disabled=true;try{const rows=await webAssets50(input.value,kind);if(current!==epoch||!grid.isConnected)return;grid.replaceChildren();for(const row of rows){
   const card=assetEl50('div','assetOnline50'),name=assetEl50('strong','',row.label),detail=assetEl50('small','',row.format+' / '+row.license+' / '+row.creator),link=assetEl50('a','','View source');link.href=row.page;link.target='_blank';link.rel='noopener noreferrer';const add=assetEl50('button','','Import & place');add.type='button';add.onclick=async()=>{add.disabled=true;try{note.textContent='Importing selected source...';await importOnline50(row);note.textContent='Added '+row.label+' and saved its provenance.'}catch(e){note.textContent=e.message}finally{add.disabled=false}};card.append(name,detail,link,add);grid.append(card)
  }if(!rows.length)grid.append(assetEl50('p','assetHelp50','No results that meet the license, format and size limits. Try another term.'));note.textContent=rows.length+' source result(s).'
 }catch(e){if(current===epoch)note.textContent=e.message||'Search is unavailable; local assets still work.'}finally{web.disabled=false}};
 input.onkeydown=e=>{if(e.key==='Enter'&&online()){e.preventDefault();web.click()}};
 asset50View={draw};providerUI();draw();input.focus();
 Promise.allSettled([assetDB50(),db48()]).then(()=>{if(grid.isConnected&&!online())draw()})
}
$('icons4').onclick=()=>openAssets50();
if($('findIcons'))$('findIcons').onclick=()=>openAssets50();
for(const id of ['libraryToggle','officialCloud48']){const el=$(id);if(el)el.addEventListener('click',ev=>{ev.preventDefault();ev.stopImmediatePropagation();openAssets50()},true)}
document.addEventListener('keydown',e=>{if(e.shiftKey&&e.key.toLowerCase()==='l'&&!e.ctrlKey&&!e.metaKey&&!e.target.matches?.('input,textarea,select,[contenteditable]')&&!document.querySelector('dialog[open]')){e.preventDefault();e.stopImmediatePropagation();openAssets50()}},true);

// PNG reconstruction. Nothing is uploaded until both consent gates and a valid
// per-request Turnstile verification are satisfied. Only a locally re-encoded PNG
// is ever sent, not the file name/path, board, recovery state, or original metadata.
let png50=null,pngEpoch50=0;
const pngPanel50=assetEl50('section','aiImage50'),pngTitle50=assetEl50('h3','','Recreate from a PNG (optional)');
const pngFile50=assetEl50('input','');pngFile50.id='pngFile50';pngFile50.type='file';pngFile50.accept='.png,image/png';pngFile50.setAttribute('aria-label','Select architecture PNG');
const pngPreview50=new Image();pngPreview50.id='pngPreview50';pngPreview50.alt='Selected architecture image preview';pngPreview50.hidden=true;
const pngStatus50=assetEl50('p','assetStatus50','Choose a non-confidential diagram. Max 8 MB input; locally resized and stripped of file metadata.');
const pngRemove50=assetEl50('button','','Remove selected image');pngRemove50.type='button';pngRemove50.hidden=true;
const pngAgree50=assetEl50('input','');pngAgree50.type='checkbox';pngAgree50.id='pngConsent50';pngAgree50.disabled=true;
const pngLabel50=assetEl50('label','aiImageConsent50');pngLabel50.append(pngAgree50,document.createTextNode(' I agree to send the selected image pixels to the configured Worker and Google once. I hold permission to share this image; it contains no private, personal or confidential data. Free-tier input may be used to improve Google services.'));
pngPanel50.append(pngTitle50,assetEl50('p','assetHelp50','Recognition proposes an editable graph. It cannot guarantee exact labels, icons or arrow directions.'),pngFile50,pngPreview50,pngStatus50,pngRemove50,pngLabel50);
aiCompose46.insertBefore(pngPanel50,aiDetails46);
function forgetPng50(){pngEpoch50++;png50=null;pngFile50.value='';pngPreview50.hidden=true;pngPreview50.removeAttribute('src');pngRemove50.hidden=true;pngAgree50.checked=false;pngAgree50.disabled=true;pngStatus50.textContent='Choose a non-confidential architecture PNG.';generate44.textContent='Generate with Gemini'}
pngRemove50.onclick=()=>{cancelExternal44();invalidate();resetVerification44();forgetPng50();updateAI46()};
pngFile50.onchange=async()=>{const f=pngFile50.files?.[0];forgetPng50();cancelExternal44();invalidate();resetVerification44();if(!f)return;if(promptBox.value.trim()===demo.trim())promptBox.value='';const epoch=pngEpoch50;
 try{
  if(f.size>8*1024*1024||f.size<33)throw Error('Choose a PNG under 8 MB.');
  if(!pngHeader50(new Uint8Array(await f.slice(0,33).arrayBuffer())))throw Error('Not a supported PNG.');
  const bitmap=await createImageBitmap(f);try{
   let k=Math.min(1,2048/bitmap.width,2048/bitmap.height),src='';
   for(let tries=0;tries<7;tries++){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(bitmap.width*k));c.height=Math.max(1,Math.round(bitmap.height*k));c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);src=c.toDataURL('image/png');if(src.length<=2000000)break;k*=.72}
   if(src.length>2000000)throw Error('Image could not be reduced to the safe upload size.');
   if(epoch!==pngEpoch50||!dialog.open)return;
   png50=src.split(',')[1];pngPreview50.src=src;pngPreview50.hidden=false;pngRemove50.hidden=false;pngAgree50.disabled=false;pngStatus50.textContent='Image prepared locally. Optional text can clarify unclear details.';setAIMode46('gemini',false);generate44.textContent='Recreate editable diagram';
  }finally{bitmap.close()}
 }catch(e){if(epoch===pngEpoch50)pngStatus50.textContent=e.message||'Unable to decode PNG.'}finally{updateAI46()}
};
const updateBefore50=updateAI46;
updateAI46=function(){updateBefore50();pngPanel50.hidden=aiMode46!=='gemini';generate44.textContent=png50?'Recreate editable diagram':'Generate with Gemini';pngFile50.disabled=busy44;};
const oldSetMode50=setAIMode46;
setAIMode46=function(mode,clear=true){oldSetMode50(mode,clear);if(mode!=='gemini')forgetPng50();updateAI46()};
promptBox.addEventListener('input',()=>{pngAgree50.checked=false;});
dialog.addEventListener('close',forgetPng50);
const previousExternal50=external44;
external44=async function(mode){
 if(mode!=='generate'||!png50)return previousExternal50(mode);
 if(busy44)return;resetDraft44();if(!$('consent').checked||!pngAgree50.checked){result.textContent='Confirm both external processing and image sharing for this request.';return}
 const prompt=promptBox.value.trim(),url=window.studioWorker;
 if(prompt.length>2400||maybeSecret44(prompt)){result.textContent='Remove credentials or private text before requesting AI.';return}
 if(!url||!/^https:\/\//.test(url)||!window.studioTurnstileSiteKey){result.textContent='PNG reconstruction requires a configured Gemini Worker.';return}
 if(!token44){result.textContent='Verify once using the Cloudflare verification control before sending the image.';return}
 const data={mode:'image',prompt,token:token44,eligible:true,imageEligible:true,mimeType:'image/png',image:png50};
 token44='';pngAgree50.checked=false;invalidate();const request=generation;busy44=true;const controller=new AbortController();requestController44=controller;
 const timeout=setTimeout(()=>controller.abort(),28000);verifyNote44.textContent='Verification consumed by this request.';for(const b of [generate44,$('suggest'),$('audit')])b.disabled=true;result.textContent='Reconstructing the diagram with Gemini...';updateAI46();
 try{
  const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:controller.signal,redirect:'error',credentials:'omit',referrerPolicy:'no-referrer'});
  if(!r.ok){let reason='';try{reason=(await r.json()).error}catch{}throw Error(reason==='invalid_image'?'The PNG was rejected by the Worker. Choose a smaller architecture PNG.':r.status===429?'AI quota reached; local drafting is still available.':r.status===403?'Verification failed or region unavailable.':'Image reconstruction unavailable on the configured Worker.')}
  const out=await r.json();if(request!==generation||!dialog.open)return;
  if(typeof out.notes!=='string'||out.notes.length>2400)throw Error('Invalid AI response; board unchanged.');
  if(out.status==='clarify'){if(!Array.isArray(out.questions)||out.questions.length>6||out.questions.some(q=>typeof q!=='string'||q.length>200))throw Error('Invalid AI guidance.');showDraft44({clarify:true,notes:out.notes,questions:out.questions});return}
  if(out.status!=='draft'||!draftValid44(out))throw Error('Invalid AI graph; no board changes made.');
  showDraft44(out)
 }catch(e){if(request===generation)result.textContent=controller.signal.aborted?'AI request cancelled or timed out.':e.message}
 finally{clearTimeout(timeout);if(requestController44===controller)requestController44=null;busy44=false;for(const b of [generate44,$('suggest'),$('audit')])b.disabled=false;resetVerification44();updateAI46()}
};
aiTitle46.querySelector('h1').textContent='Mint AI Assist';
aiTitle46.querySelector('p').textContent='Describe it. Review the draft. Create an editable page.';
aiLocalMode46.querySelector('strong').textContent='Quick local draft';
aiGeminiMode46.querySelector('strong').textContent='AI design';
aiHint46.textContent='Start with a simple flow, or choose AI design for natural language and PNG.';
aiPrivacy46.querySelector('p').textContent='Gemini receives only the requested prompt, graph labels/links, or explicitly consented image. Free-tier input may be used to improve Google services. Do not share credentials or confidential/personal data.';
aiPromptLabel46.textContent='What do you want to design?';
aiResultNote46.textContent='Review every component and arrow. Create a new editable page to keep your current board.';
dialog.setAttribute('aria-label','Mint AI Assist');
updateAI46();

// DiagramMint 4.6.0 searchable visual guide. Each card documents a real tool.
const guideRows50=[
 ['Canvas','Select','select','1 / Shift-click','Select and move individual objects or groups.','Click the element; Shift-click adds more. Drag the object body to move it. Use arrows to nudge, Shift+arrow for ten units. Esc cancels.','data-tool=select'],
 ['Canvas','Pan & zoom','pan','G / Space / + / −','Navigate large boards without changing them.','Choose Pan or hold Space and drag. Use scroll/zoom buttons to zoom about the pointer; F fits the board.','data-tool=pan'],
 ['Canvas','Shapes','frameTool','Drag or click','Insert native geometry and layer shapes on top of other objects.','Open Shapes then click a geometry and click anywhere. Drag a shape from the library onto an existing shape; overlapping is allowed.','shapeTool'],
 ['Canvas','Text','text','T','Create labels independent of components.','Select Text, click canvas or an existing object, then type in the bottom-center editor. Apply or Enter saves; Shift+Enter creates a new line.','data-tool=text'],
 ['Canvas','Sticky note','sticky','3','Add an informal note or annotation to your architecture.','Select Sticky, click any location, enter text and apply. Move the note using its grip.','data-tool=sticky'],
 ['Canvas','Freehand & eraser','draw','D','Sketch without attaching connectors.','Choose Draw, use Pen / Highlighter / Eraser, select color and width, then drag. Eraser removes whole strokes.','data-tool=draw'],
 ['Canvas','Image','image','Ctrl+V (image)','Add pictures without external hosting.','Choose Image and select a supported local image. Paste an image from the clipboard or drag a file directly onto the canvas.','data-tool=image'],
 ['Canvas','Frames and swimlanes','frameTool','Frame tool','Organize related components into visible boundaries.','Select a group or use viewport, choose Frame, two/three lanes, or vertical lanes. Fully enclosed objects follow their frame.','frameTool'],
 ['Canvas','Laser pointer','spark41','Laser tool','Present or emphasize a location without modifying the board.','Choose Laser; move across the canvas. The trail disappears and is never exported or saved. Escape returns to Select.','laser50'],
 ['Connectors','Connect and route','connector','2','Describe relationships with editable connectors.','Drag from a component side port to a target. Elbow routes automatically go around visible objects. Select a connector to change route style, endpoints and markers.','data-tool=connector'],
 ['Connectors','Endpoint retagging','connector','Select connector','Retarget either end independently without rebuilding the link.','Select an existing arrow; drag its green start or blue end handle onto an unlocked component. Free-form attachment guides are optional; choose any position on or inside the target. Escape cancels.','properties'],
 ['Connectors','Waypoints','connector','Right-click link','Author a deliberate route where auto-routing is not desired.','Select an elbow connector, right-click and add waypoint. Move a waypoint or bend handle to reshape an elbow. Clear waypoints to restore automatic routing. Drag the line body or center move handle to move the whole arrow independently.','properties'],
 ['Connectors','Free arrow','freeArrow52','Free arrow tool','Draw an independent arrow that is not attached to another element.','Select Free arrow then drag anywhere. Use the body or center move handle to translate it; use end and control handles to resize or reshape. Inspector edits color, heads, direction and motion.','freeArrow52'],
 ['Connectors','Move whole arrow','connector','Drag body or center','Move an entire selected arrow while preserving its shape.','Drag beyond the movement threshold. A connected arrow becomes independent; clicking alone never disconnects it. Undo restores its previous attachment. Keep waypoint handles for reshaping rather than translating.','properties'],
 ['Connectors','Free-form connectivity','connector','Connect or endpoint handle','Anchor anywhere on or inside a component, or use the eight guides.','Choose bounding-box or visible artwork attachment mode. Drag the endpoint to the target position; custom coordinates are relative to the element and follow moves and resizes. Existing fixed ports remain compatible.','properties'],
 ['Connectors','Flow animation','play','Workbench > Motion','Explain sequence, direction, and system paths visually.','Select a connector, choose Flow; configure pulse, dashes, trace, reveal or comet. Add to timeline for ordered playback; animations are illustrative.','playFlow48'],
 ['Connectors','Motion timeline','play','Timeline','Customize stage order and playback.','Workbench > Motion > Motion timeline. Add selected edges or components; configure color, duration, gap and direction. Preview and stop as needed.','studio'],
 ['Arrange','Bring to front','front42','Right-click','Move the selection above all other objects.','Right-click the element, select Bring to front. Use Undo to reverse. Background frames still permit children and connectors above them.','properties'],
 ['Arrange','Bring forward','forward42','Right-click','Move the selection up one stacking level.','Right-click > Bring forward. Compare overlapping objects and undo if needed.','properties'],
 ['Arrange','Send backward','backward42','Right-click','Move down one stacking position.','Right-click > Send backward. This does not detach connectors or delete an object.','properties'],
 ['Arrange','Send to back','back42','Right-click','Place objects at the back of the stacking order.','Right-click > Send to back. Use layer controls for whole-layer ordering.','properties'],
 ['Arrange','Align and distribute','group42','Inspector > Align & distribute','Center objects neatly, distribute equal spacing.','Single object: align to containing frame or visible canvas. Multiple objects: align to selection bounds. Three or more: distribute horizontally/vertically.','properties'],
 ['Arrange','Group / ungroup','group42','Ctrl+G / Ctrl+Shift+G','Move related objects as one selection.','Shift-click objects, then Group. Select a grouped item and Ungroup to edit independently.','properties'],
 ['Arrange','Individual lock','lock','Context or Inspector','Protect an element or connector against accidental movement.','Choose Lock under More actions or the selection toolbar. Use badge or Workbench > Locked objects to unlock. Layer locks are separate.','studio'],
 ['Arrange','Layers','layers42','Workspace > View','Structure the board into named layers.','Open Layers to add, rename, activate, hide, lock, reorder or move selected objects between layers. Hidden layers also hide incident links.','properties'],
 ['Arrange','Copy, cut, paste','copy42','Ctrl+C / X / V','Duplicate reusable content with internal connections intact.','Select visible unlocked content. Copy or cut, then paste near the last canvas pointer; internal edges and original geometry are preserved.','help'],
 ['Arrange','Duplicate / delete','trash42','Ctrl+D / Delete','Create another editable copy or remove selected objects.','Duplicate preserves included internal links and contained items. Delete removes selected items and their unlocked attached connectors. Use Undo if needed.','help'],
 ['Arrange','Undo / redo','undoBtn','Ctrl+Z / Ctrl+Y','Recover from editing mistakes.','Use Undo and Redo beneath the tool rail, or Ctrl+Shift+Z to redo. New edits clear redo history.','undoBtn'],
 ['Inspector','Inspector','props','Shift+I','Change the selection properties without hunting through menus.','Open Inspector. Sections change for shapes, nodes, text, connectors, ink or blank canvas. Expand only the sections needed. Drag the resize grip to change width.','properties'],
 ['Inspector','Paint fill and palette','grid42','Right-click > Paint fill','Set reusable colors, preserve the chosen style.','Right-click the selected shape or open Inspector > Paint fill. Pick a swatch or custom hex color. The usual style controls support stroke, opacity and corners.','properties'],
 ['Inspector','Text styling','text','Ctrl+B / I / U','Style labels and text for readable diagrams.','Open Text & label for typeface, size, color, bold/italic/underline, align and caption where supported. Select multiple items for batch styles.','properties'],
 ['Inspector','Connector styling','connector','Inspector > Style','Adjust appearance and flow independent of nodes.','Select a connector then use Stroke, Thickness, Pattern, arrow markers and Motion. Set explicit source and destination ports in Arrange.','properties'],
 ['Library','Unified component and icon library','libraryToggle','Library / Icons','Search architecture components and Lucide plus provider-imported assets together.','Open library from either entrance. Search the local collection, click or drag to canvas. Import trusted PNG, SVG and GIF assets.','icons4'],
 ['Library','Online licensed icons','search41','Library > Online','Find additional SVG, PNG and animated GIF icons with provenance.','Use online search only for the query you explicitly enter. Review source/license, import selected asset, and retain required attribution. Uploaded board contents stay local.','icons4'],
 ['Library','Official cloud icons','libraryToggle','Azure / AWS / GCP','Use provider original service icons.','Follow provider links and import original SVGs or extracted folder. Imported files remain local and provider terms still apply.','icons4'],
 ['Library','Templates and starters','temps4','Gallery','Start from editable architecture and flows.','Open templates, browse cloud, design, security, operations or motion. Choose an example to create an editable page, then Play Flow if included.','temps4'],
 ['Documentation','Comments and pins','comment','Comment or pin tool','Attach local discussion threads and review notes to a location.','Choose Comment or Pin then select the canvas location. Add a name, comment and reply; author initials and timestamps identify the local discussion. This is not a live multi-user service.','data-tool=comment'],
 ['Documentation','Mind map','nodes50','Mind map tool','Organize ideas hierarchically.','Create a topic tree, add branches, and edit the resulting native shapes and connectors. Use the layout controls for readability.','mindMap50'],
 ['Documentation','Notepad','book41','Notepad tool','Keep formatted multiline design notes on the board.','Insert Notepad; edit content in the text panel. Indent/outdent and align lines. It is an editable board object rather than a screenshot.','notepad50'],
 ['Documentation','Excel tables','grid42','Excel table tool','Put tabular data on the canvas as a native grid.','Import supported XLSX or CSV; review and edit table cells locally. Formulas are not executed. Use table import limits to prevent large files.','spreadsheet50'],
 ['Assistant','Mint AI Assist','spark41','Mint AI button','Generate editable architectures from explicit text, or optionally Gemini.','Start with a local path or example. For Gemini, describe required services, flows and constraints, consent and verify, then review the graph and apply as a new editable page.','assist'],
 ['Assistant','PNG to editable diagram','image','Mint AI Assist > Image','Recover components and connections from a reference drawing.','Select a non-confidential PNG, review the explicit image-sharing notice, verify and generate. The result is a proposed editable graph; verify labels and connections before applying.','assist'],
 ['Assistant','Voice dictation','text','Mint AI microphone','Use speech as prompt input.','Choose Microphone if supported, authorize browser microphone if desired, review transcribed text. Nothing submits automatically.','assist'],
 ['Workbench','Workbench menus','book41','Hover or tap','Access categorized tools without opening a crowded modal.','Hover Workbench for Learn, Design, Analyze, Motion, Exchange and Workspace. Glyphs identify commands; the chevron marks submenus. On narrow screens tap to drill down and use Back. Focus and keyboard arrows also work.','studio'],
 ['Workbench','Validation and dependency review','props','Workbench > Analyze','Inspect local diagram structure without claiming live infrastructure health.','Analyze inventory, dependencies and local validation. Use review as guidance, not proof of security or production status.','studio'],
 ['Workbench','File import and export','save42','Ctrl+S / Ctrl+O','Save or transfer editable diagrams.','File > Open or Save .arch. Browser recovery is per origin; Save As downloads/links a local copy where supported. Export PNG/SVG/JSON/animation; keep editable .arch for round-trip.','files'],
 ['Workbench','Window controls','view42','Minimize / maximize / close','Keep workbench and inspector panels tidy.','Window controls are at the right. Minimize to its labelled bottom-left task strip; restore or close from that strip. Maximize expands the panel.','studio'],
 ['Workbench','Settings','props','Workspace menu > Settings','Tune appearance, controls and local recovery.','Hover the right-side three-dot workspace menu, choose Settings. Switch dark/high contrast, motion, snapping and recovery. Checkboxes align with labels.','prefs4'],
 ['Workbench','Board title and emoji','book41','Unified top header','Identify an architecture page.','Edit the displayed name. Click the prominent board icon, search emoji names or browse categories, then choose or clear an emoji. It persists in the .arch document.','emoji50'],
 ['Workbench','Presentation','play','Present','Show selected board or frames.','Use Present; navigate frames or pages with arrows; exit to return to design. Animation can be paused and reduced-motion preference is respected.','present'],
 ['Workbench','Pages','copy42','Bottom-left page picker','Separate designs in one document.','Use page picker, add or duplicate page. Save .arch to keep all pages.','newPage'],
 ['Workbench','Local recovery and privacy','shield','File / Workbench','Preserve data locally without accidental cloud sharing.','Browser recovery is not cloud sync. Export .arch before changing domains. Gemini is optional; never include credentials or confidential architecture in an external request.','studio']
];
Object.assign(icons,{nodes50:'M12 3v4M5 13v-3h14v3M5 13a4 4 0 1 0 .01 0M19 13a4 4 0 1 0 .01 0M10 2h4v4h-4',lock:'M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4',shield:'M12 2l9 4-2 10-7 6-7-6L3 6zM8 12l3 3 5-6'});
const guideSlug50=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function guideIcon50(row){
 const [,name,glyph]=row;const svg=make50('div','guideGlyph50');const img=make50('img');img.alt=name+' tool icon';img.width=64;img.height=64;img.src='help-icons/'+guideSlug50(name)+'.png';
 img.onerror=()=>{svg.replaceChildren();const path=icons[glyph]||icons.book41;svg.innerHTML='<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#087966" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'};
 svg.append(img);return svg
}
function launchGuide50(target){
 const b=target.startsWith('data-tool=')?dock.querySelector('[data-tool="'+target.split('=')[1]+'"]'):$(target);
 if(!b||b.disabled){status('This control is contextual; choose the appropriate element first.');return}
 desk.close();b.click()
}
guide=function(){
 sheet('User Guide');content.classList.add('guide50');
 const intro=make50('div','guideIntro50');intro.append(make50('h2','','Make every diagram easier to understand'),make50('p','','Choose a topic to see the actual tool icon, why it matters, how to use it and relevant shortcuts.'));
 const input=make50('input');input.id='find4';input.placeholder='Find any tool, action, shortcut or board label';input.setAttribute('aria-label','Search tools and instructions');intro.append(input);content.append(intro);
 const filters=make50('div','guideFilters50');const cards=make50('section','guideCards50');content.append(filters,cards);
 let filter='All';const groups=['All',...new Set(guideRows50.map(r=>r[0]))];
 for(const g of groups){const b=action(g,()=>{filter=g;draw()},filters);b.dataset.guideFilter=g}
 function draw(){
 const q=input.value.trim().toLowerCase();cards.replaceChildren();for(const b of filters.children)b.setAttribute('aria-pressed',String(b.dataset.guideFilter===filter));
 for(const row of guideRows50){const [group,title,glyph,shortcut,why,how,target]=row;if(filter!=='All'&&filter!==group||q&&!row.join(' ').toLowerCase().includes(q))continue;
 const card=make50('article','guideCard50');card.dataset.guideTool=guideSlug50(title);card.append(guideIcon50(row));const body=make50('div','guideCopy50');const meta=make50('div','guideMeta50');meta.append(make50('span','',group),make50('kbd','',shortcut));body.append(meta,make50('h3','',title),make50('p','',why),make50('p','guideSteps50',how));const b=action('Open tool',()=>launchGuide50(target),body);b.className='guideOpen50';card.append(body);cards.append(card)}
 if(q){for(const n of model.items.filter(visible).filter(n=>[n.label,n.text,n.tag,n.layer].some(v=>v?.toLowerCase().includes(q))).slice(0,20))action('Find on board: '+(n.text||n.label),()=>{desk.close();setTool('select');selectItem(n.id);focusItems([n])},cards)}
 if(!cards.children.length)cards.append(make50('p','','No matching tools. Try “arrange”, “image”, “export” or a shortcut.'));
 }
 input.oninput=draw;draw();input.focus()
};
$('findBtn4').onclick=guide;

// DiagramMint 4.6.1: one unified header, file flyout above every canvas control.
const header51=document.querySelector('.app-header');
const identity51=$('boardIdentity50'),workspace51=$('rightTools'),files51=$('files'),overflow51=$('prefs4'),mint51=$('assist');
// Preserve all existing button IDs, handlers and document properties.
// The logo stays in the favicon, app title metadata and product pages, not canvas chrome.
header51.querySelector('.app-title')?.remove();
header51.classList.add('unifiedHeader51');
header51.setAttribute('aria-label','DiagramMint document and workspace controls');
identity51.setAttribute('aria-label','Editable diagram name and emoji');
header51.append(identity51,workspace51,overflow51);
const primary51=['findIcons','examples','properties'].map(id=>$(id)).filter(Boolean);
workspace51.prepend(...primary51);
workspace51.setAttribute('aria-label','Workspace tools');
overflow51.querySelector('path')?.setAttribute('d',icons.more41);
overflow51.title='More workspace options';overflow51.setAttribute('aria-label','More workspace options');
overflow51.setAttribute('aria-haspopup','menu');
files51.title='File menu';files51.setAttribute('aria-label','File menu');files51.setAttribute('aria-haspopup','menu');
// Only one visible Mint button, outside the unified header. Keep the prior rail
// control in DOM for backwards compatibility; its ID is no longer exposed.
railAI.hidden=true;
aiRail50.append(mint51);mint51.title='Mint AI Assist';mint51.setAttribute('aria-label','Mint AI Assist');
const mintLabel51=mint51.querySelector('span');if(mintLabel51)mintLabel51.textContent='Mint AI Assist';
// Menu opens by hover without swallowing the first click. Keyboard and touch pin
// the menu open; clicking again, clicking outside or Escape dismisses it.
let fileHover51=null,fileGrace51=null,fileMode51='';
function clearFileTimers51(){clearTimeout(fileHover51);clearTimeout(fileGrace51)}
function hideFiles51(){clearFileTimers51();closeFileChild45(true);fileMode51='';files51.setAttribute('aria-expanded','false')}
function openFiles51(mode){
 clearFileTimers51();menu4.hidden=true;close41();actions.hidden=false;
 fileMode51=mode;files51.setAttribute('aria-expanded','true');
}
files51.addEventListener('pointerenter',e=>{
 if(e.pointerType!=='mouse'||fileMode51==='pinned')return;
 clearFileTimers51();fileHover51=setTimeout(()=>openFiles51('hover'),130);
});
function scheduleFileHide51(e){
 if(e.pointerType!=='mouse')return;
 clearTimeout(fileHover51);clearTimeout(fileGrace51);
 if(fileMode51!=='hover')return;
 fileGrace51=setTimeout(()=>{
  if(!files51.matches(':hover')&&!actions.matches(':hover')&&!fileChild45.matches(':hover'))hideFiles51();
 },420);
}
files51.addEventListener('pointerleave',scheduleFileHide51);
for(const el of [actions,fileChild45]){
 el.addEventListener('pointerenter',clearFileTimers51);
 el.addEventListener('pointerleave',scheduleFileHide51);
}
files51.addEventListener('click',e=>{
 e.stopPropagation();
 if(!actions.hidden&&fileMode51==='pinned'){hideFiles51();return}
 openFiles51('pinned');
});
for(const el of [$('studio'),overflow51]){
 el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!actions.hidden)hideFiles51()});
 el.addEventListener('click',()=>{if(!actions.hidden)hideFiles51()},true);
}
new MutationObserver(()=>{
 if(actions.hidden){fileMode51='';files51.setAttribute('aria-expanded','false')}
 else files51.setAttribute('aria-expanded','true');
}).observe(actions,{attributes:true,attributeFilter:['hidden']});
// Position the workspace and emoji flyouts under the entire unified header,
 // including the compact second row on touch devices. Keep aria state exact.
let overflowCall51=false,overflowMode51='',closeOverflowOnClick51=false;
window.addEventListener('pointerdown',e=>{closeOverflowOnClick51=overflow51.contains(e.target)&&!menu4.hidden&&overflowMode51==='pinned'},true);
const originalShow51=showMenu4;
showMenu4=function(...args){
 const result=originalShow51(...args);
 if(!overflowCall51){overflowMode51='';overflow51.setAttribute('aria-expanded','false')}
 return result;
};
function belowHeader51(){
 if(menu4.hidden)return;
 const r=header51.getBoundingClientRect(),m=menu4.getBoundingClientRect();
 placeMenu42(menu4,m.left,Math.max(m.top,r.bottom+7));
}
const originalTop51=top4;
top4=function(which=''){
 overflowCall51=true;
 try{const result=originalTop51(which);belowHeader51();overflow51.setAttribute('aria-expanded','true');if(!overflowMode51)overflowMode51='hover';return result}
 finally{overflowCall51=false}
};
overflow51.onclick=()=>{if(closeOverflowOnClick51||!menu4.hidden&&overflowMode51==='pinned'){closeOverflowOnClick51=false;menu4.hidden=true;close41();overflowMode51='';overflow51.setAttribute('aria-expanded','false');return}top4();overflowMode51='pinned'};
const originalEmoji51=emoji50.onclick;
emoji50.onclick=()=>{originalEmoji51();belowHeader51()};
new MutationObserver(()=>{if(menu4.hidden){overflowMode51='';overflow51.setAttribute('aria-expanded','false')}}).observe(menu4,{attributes:true,attributeFilter:['hidden']});
files51.setAttribute('aria-expanded','false');
// Responsive chrome uses the measured header instead of unrelated hard-coded
// top/right bars, ensuring the separate AI rail and menu never cover each other.
function measureHeader51(){
 if(!header51.getClientRects().length)return;
 const bottom=Math.ceil(header51.getBoundingClientRect().bottom);
 document.documentElement.style.setProperty('--headerBottom51',bottom+'px');
}
new ResizeObserver(measureHeader51).observe(header51);
window.addEventListener('resize',measureHeader51);
measureHeader51();
document.title='DiagramMint · Architecture Studio v4.6.1';
if(credit50)credit50.textContent='Developed by Abhinay | v4.6.1';

// DiagramMint 4.6.2: semantic menu rows with one icon, one label and one optional chevron.
Object.assign(icons,{
 doc52:'M5 3h9l5 5v13H5zM14 3v6h5M8 13h8M8 17h6',cut52:'M6 6a3 3 0 1 0 0 .1M6 18a3 3 0 1 0 0 .1M8 8l12 12M8 16L20 4',paste52:'M8 5H5v16h14V5h-3M8 3h8v5H8zM9 12h6M9 16h6',
 bucket52:'M4 12l8-8 8 8-8 8zM9 3l6 6M4 12h16M21 15q-4 4 0 6q4-2 0-6z',lock52:'M6 10h12v10H6zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',unlink52:'M9 15l6-6M7 13l-2 2a4 4 0 0 0 6 6l2-2M11 5l2-2a4 4 0 0 1 6 6l-2 2M3 4l18 16',
 alignL52:'M4 3v18M7 7h12M7 12h8M7 17h12',alignC52:'M12 3v18M5 7h14M8 12h8M5 17h14',alignR52:'M20 3v18M5 7h12M9 12h8M5 17h12',
 alignT52:'M3 4h18M7 7v12M12 7v8M17 7v12',alignM52:'M3 12h18M7 5v14M12 8v8M17 5v14',alignB52:'M3 20h18M7 5v12M12 9v8M17 5v12',
 distH52:'M3 5v14M21 5v14M7 7h3v10H7zM14 7h3v10h-3z',distV52:'M5 3h14M5 21h14M7 7h10v3H7zM7 14h10v3H7z',backMenu52:'M15 5l-7 7 7 7M8 12h13',
 palette52:'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4q-1-2 2-2h2a3 3 0 0 0 3-3 9 9 0 0 0-9-9zM7 9h.1M11 6h.1M16 7h.1M6 14h.1',
 keyboard52:'M3 6h18v12H3zM6 9h.1M9 9h.1M12 9h.1M15 9h.1M18 9h.1M6 12h.1M9 12h.1M12 12h.1M15 12h.1M18 12h.1M8 15h8',
 shield52:'M12 3l8 4v6q0 5-8 8-8-3-8-8V7zM8 12l3 3 5-6',history52:'M4 9a8 8 0 1 1 0 6M4 3v6h6M12 8v5l3 2',stop52:'M6 6h12v12H6z',pause52:'M9 5v14M15 5v14',printer52:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 12h1',chart52:'M3 4v17h18M6 17v-5M11 17V8M16 17V5',warning52:'M12 3l10 18H2zM12 9v5M12 17h.1',server52:'M4 4h16v7H4zM4 13h16v7H4zM7 7h.1M7 16h.1',link52:'M10 7l2-2a5 5 0 0 1 7 7l-2 2M14 17l-2 2a5 5 0 0 1-7-7l2-2M8 16l8-8',settings52:'M4 7h16M4 17h16M9 4v6M16 14v6',check52:'M5 12l4 4L19 6',scale52:'M4 20L20 4M4 14v6h6M14 4h6v6',code52:'M8 5l-6 7 6 7M16 5l6 7-6 7M14 3l-4 18',smile52:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 10h.1M16 10h.1M8 15q4 4 8 0'
});
Object.assign(glyph42,{
 More:'doc52',Cut:'cut52',Copy:'copy42',Paste:'paste52','Paint fill':'bucket52','Stroke color':'palette52','More actions':'doc52',
 'Save As':'save42','Download copy':'download42','Download .arch copy':'download42','Open linked .arch':'folder42','File autosave':'save42','Unlink file':'unlink52','Export':'download42','PNG scale':'scale52','File menu':'backMenu52','Main menu':'backMenu52','Workbench':'book41','Recovery options':'history52',
 Left:'alignL52',Center:'alignC52',Right:'alignR52',Top:'alignT52',Middle:'alignM52',Bottom:'alignB52','Distribute horizontal':'distH52','Distribute vertical':'distV52',
 'Save as stencil':'save42','Simulate failure':'warning52','Open detail page':'doc52','Review component':'book41','Lock selection':'lock52',
 'Frames & lanes':'frame','Compare & history':'history52','Failure simulation':'warning52','Explain & review':'book41','Inventory & costs':'chart52','Kubernetes topology':'server52','Local review room':'comment','Present diagram':'play','Import text or XML':'folder42',Mermaid:'code52','draw.io':'code52',Scaffolds:'frame','Print / PDF':'printer52','Privacy & saving':'shield52','Licenses and notices':'doc52',Stencils:'libraryToggle',
 Learn:'book41',Design:'palette52',Analyze:'chart52',Exchange:'link52',Workspace:'layers42','Locked objects':'lock52','Architecture validation':'check52','Keyboard shortcuts':'keyboard52','Stop timeline':'stop52','Pause / resume motion':'pause52',Settings:'settings52','Snap and guides':'grid42'
});
const cleanLabel52=s=>String(s||'').trim().replace(/^[<\u2039]\s*/,'').replace(/\s+[>\u203a]$/,'').replace(/^Save As[.\u2026]+$/,'Save As');
icon42=function(name){
 const label=cleanLabel52(name);
 const k=glyph42[label]||'doc52';
 return '<svg class="glyph42" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(icons[k]||icons.doc52)+'"/></svg>'
};
// Match the floating selection toolbar to the semantic menu glyph language.
for(const b of [more42,edgeMore42]){b.dataset.glyph=icon42('More actions');b.querySelector('svg')?.remove();b.insertAdjacentHTML('afterbegin',b.dataset.glyph)}
if(typeof lockButton49!=='undefined'){lockButton49.replaceChildren();lockButton49.insertAdjacentHTML('afterbegin',icon42('Lock selection'));lockButton49.append(document.createTextNode('Lock'));lockButton49.classList.add('tool42')}
const breaks52=new Set(['Cut','Group','Bring to front','Arrange','More actions','Delete','Undo','Fit board','Export','Open .arch','Save local copy','Settings','Export animated SVG','Recovery options','Distribute horizontal']);
function row52(b,name,options={}){
 const label=cleanLabel52(name),parent=options.parent??/[>\u203a]$/.test(name.trim()),back=/^[<\u2039]/.test(name.trim());
 const controls=[...b.children].filter(e=>e.matches('input,select'));
 b.replaceChildren();b.classList.add('menuRow52');b.dataset.command52=label;
 if(back)b.dataset.back52='true';else delete b.dataset.back52;
 b.insertAdjacentHTML('afterbegin',icon42(back?'Main menu':label));
 const text=document.createElement('span');text.className='menuLabel52';text.textContent=label;b.append(text);
 const tail=document.createElement('span');tail.className='menuTail52';tail.setAttribute('aria-hidden','true');
 if(parent){
  b.dataset.submenu='true';b.setAttribute('aria-haspopup','menu');if(!b.hasAttribute('aria-expanded'))b.setAttribute('aria-expanded','false');
  tail.innerHTML='<svg viewBox="0 0 16 16" class="chevron52" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 }else{delete b.dataset.submenu;b.removeAttribute('aria-haspopup');b.removeAttribute('aria-expanded');if(shortcut42[label])tail.textContent=shortcut42[label]}
 b.append(...controls);if(!controls.length)b.append(tail);
 b.classList.toggle('break42',breaks52.has(label));b.classList.toggle('danger42',label==='Delete');
 if(b.tagName==='BUTTON'){b.setAttribute('role','menuitem');b.setAttribute('aria-label',label);b.title=long42[label]||label}
 else b.title=label;
 return b
}
decorateMenu42=function(b,name){b.classList.add('row42');row52(b,name)};
function fileRows52(){
 for(const b of [...actions.querySelectorAll(':scope > button,:scope > label'),...fileChild45.querySelectorAll(':scope > button,:scope > label')]){
  if(b.classList.contains('menuRow52'))continue;
  const s=b==fileExport45?'Export':b==backFile45?'< File menu':b===resolutionRow45?'PNG scale':b.textContent.trim();
  b.classList.add('fileRow42');row52(b,s,{parent:b===fileExport45});
 }
}
fileRows52();actions.setAttribute('role','menu');actions.setAttribute('aria-label','File');
const previousSyncFile52=syncFileControls44;
syncFileControls44=function(){previousSyncFile52();row52($('saveAs44'),recovered44()?'Save As':'Download copy')};
syncFileControls44();
function clearCompact52(root){root.classList.remove('compactRoot52');root.removeAttribute('aria-hidden')}
function placeAdjacent52(root,child,owner,back){
 const gap=5,margin=8,r=root.getBoundingClientRect(),a=owner.getBoundingClientRect();
 child.style.width='';child.style.maxWidth='';
 clearCompact52(root);if(back)back.hidden=true;
 let w=child.offsetWidth,right=innerWidth-margin-r.right-gap,left=r.left-margin-gap,side=right>=w?'right':left>=w?'left':'';
 // A narrower but readable adjacent column is preferable to overlapping the parent.
 if(!side&&innerWidth>=530&&Math.max(left,right)>=190){side=right>=left?'right':'left';child.style.width=Math.floor(Math.max(left,right))+'px';w=child.offsetWidth}
 if(!side){
  root.classList.add('compactRoot52');root.setAttribute('aria-hidden','true');if(back)back.hidden=false;
  placeMenu42(child,r.left,r.top);child.dataset.placement52='drilldown';
 }else{
  placeMenu42(child,side==='right'?r.right+gap:r.left-w-gap,a.top-5);child.dataset.placement52=side;
 }
 clampPopup52(child);
}
// Font/layout changes after the first measurement must never push the popup off-screen.
function clampPopup52(el){
 if(el.hidden||!el.getClientRects().length)return;
 const r=el.getBoundingClientRect(),margin=8;
 const left=Math.max(margin,Math.min(r.left,innerWidth-r.width-margin));
 const minTop=Math.max(margin,header51.getBoundingClientRect().bottom+7);
 const top=Math.max(Math.min(minTop,innerHeight-r.height-margin),Math.min(r.top,innerHeight-r.height-margin));
 if(Math.abs(r.left-left)>.5)el.style.left=left+'px';
 if(Math.abs(r.top-top)>.5)el.style.top=top+'px';
}
const observedMenus52=new ResizeObserver(entries=>{for(const e of entries)clampPopup52(e.target)});
for(const el of [menu4,child41,fileChild45])observedMenus52.observe(el);
const originalShow52=showMenu4;
showMenu4=function(...args){const result=originalShow52(...args);clampPopup52(menu4);requestAnimationFrame(()=>clampPopup52(menu4));return result};
const closeBefore52=close41;
close41=function(){closeBefore52();clearCompact52(menu4)};
function backRow52(panel,owner,label){
 const b=action('< '+label,()=>{close41();owner.focus({preventScroll:true})},panel);b.classList.add('row42');row52(b,'< '+label);panel.prepend(b);return b
}
sub41=function(owner,group,focus=false){
 close41();if(menu4.hidden||!owner.isConnected)return;
 owner41=owner;owner.setAttribute('aria-expanded','true');child41.replaceChildren();child41.hidden=false;
 child41.setAttribute('role','menu');child41.setAttribute('aria-label',owner.dataset.command52+' options');
 const back=backRow52(child41,owner,menu4.dataset.caption==='Workbench'?'Workbench':'Main menu');
 for(const [label,fn] of Object.entries(group)){
  const b=action(label,()=>{close41();menu4.hidden=true;fn()},child41);b.disabled=!fn;decorateMenu42(b,label)
 }
 placeAdjacent52(menu4,child41,owner,back);
 if(focus||child41.dataset.placement52==='drilldown')child41.querySelector('button:enabled:not([hidden])')?.focus({preventScroll:true})
};
hoverMenus41=function(groups){
 for(const b of menu4.querySelectorAll(':scope > .menuRow52')){
  const group=groups[b.dataset.command52]||groups[b.dataset.command52?.split(' ')[0]];
  b.onpointerenter=e=>{if(e.pointerType!=='mouse')return;clearTimeout(hover41);clearTimeout(leave41);hover41=setTimeout(()=>{if(group&&innerWidth>=530)sub41(b,group);else close41()},105)};
  if(!group)continue;
  b.setAttribute('aria-haspopup','menu');
  b.onclick=e=>{e.stopPropagation();sub41(b,group,true)};
  b.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();sub41(b,group,true)}};
 }
};
openFill50=function(owner,focus=false){
 close41();owner41=owner;owner.setAttribute('aria-expanded','true');child41.replaceChildren();child41.hidden=false;
 const edge=getEdge(selectedEdge);child41.setAttribute('role','group');child41.setAttribute('aria-label',edge?'Stroke color':'Paint fill');
 const back=backRow52(child41,owner,'Main menu');
 child41.append(make50('strong','submenuTitle50',edge?'Stroke color':'Paint fill'));
 palette50(child41,c=>{close41();menu4.hidden=true;if(edge&&!locked41(edge)){commit();edge.color=c;render()}else fillObjects50(c)},edge?.color||targets4()[0]?.fill);
 placeAdjacent52(menu4,child41,owner,back);
 if(focus||child41.dataset.placement52==='drilldown')child41.querySelector('button:enabled:not([hidden])')?.focus({preventScroll:true})
};
attachFillMenu50=function(){
 const b=[...menu4.children].find(b=>['Paint fill','Stroke color'].includes(b.dataset.command52));if(!b)return;
 b.setAttribute('aria-haspopup','menu');
 b.onpointerenter=e=>{if(e.pointerType==='mouse'&&innerWidth>=530){clearTimeout(hover41);clearTimeout(leave41);hover41=setTimeout(()=>openFill50(b),105)}};
 b.onclick=e=>{e.stopPropagation();openFill50(b,true)};
 b.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();openFill50(b,true)}}
};
const priorOpenFile52=openFileChild45,priorCloseFile52=closeFileChild45;
closeFileChild45=function(closeRoot=false){priorCloseFile52(closeRoot);clearCompact52(actions)};
openFileChild45=function(focus=false){
 priorOpenFile52(false);if(fileChild45.hidden)return;
 placeAdjacent52(actions,fileChild45,fileExport45,backFile45);
 if(focus||fileChild45.dataset.placement52==='drilldown')fileChild45.querySelector('button:enabled:not([hidden])')?.focus({preventScroll:true});
};
for(const b of actions.querySelectorAll(':scope > button,:scope > label'))if(b!==fileExport45)b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')closeFileChild45(false)});
for(const [root,child] of [[menu4,child41],[actions,fileChild45]])new MutationObserver(()=>{if(child.hidden)clearCompact52(root)}).observe(child,{attributes:true,attributeFilter:['hidden']});
window.addEventListener('resize',()=>{if(!child41.hidden&&owner41?.isConnected)placeAdjacent52(menu4,child41,owner41,child41.querySelector('[data-back52]'));if(!fileChild45.hidden)placeAdjacent52(actions,fileChild45,fileExport45,backFile45)});
// Keyboard navigation includes File-root and visible child rows only. Native select/color controls retain normal keys.
window.addEventListener('keydown',e=>{
 if(!['ArrowUp','ArrowDown','Home','End','ArrowLeft','Escape'].includes(e.key)||e.target.closest('input,select,textarea'))return;
 const root=!fileChild45.hidden?fileChild45:!actions.hidden?actions:!child41.hidden?child41:null;
 if(!root||!root.contains(document.activeElement))return;
 if(root===child41&&(e.key==='ArrowLeft'||e.key==='Escape')){const owner=owner41;close41();if(e.key==='Escape')menu4.hidden=true;owner?.focus({preventScroll:true});e.preventDefault();e.stopImmediatePropagation();return}
 if(root===fileChild45&&(e.key==='ArrowLeft'||e.key==='Escape')){closeFileChild45(e.key==='Escape');(e.key==='Escape'?files51:fileExport45).focus({preventScroll:true});e.preventDefault();e.stopImmediatePropagation();return}
 if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
 const items=[...root.querySelectorAll('button:enabled')].filter(b=>!b.hidden&&b.getClientRects().length&&getComputedStyle(b).visibility!=='hidden');
 if(!items.length)return;
 const i=items.indexOf(document.activeElement),next=e.key==='Home'?0:e.key==='End'?items.length-1:(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
 items[next].focus();e.preventDefault();e.stopImmediatePropagation()
},true);
files51.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();openFiles51('pinned');actions.querySelector('button:enabled')?.focus()}});
document.title='DiagramMint \u00b7 Architecture Studio v4.6.2';
if(credit50)credit50.textContent='Developed by Abhinay | v4.6.2';


// DiagramMint 4.6.2 — local, Unicode-only board emoji picker.
const emojiData52={
 'Tech & architecture':[
  '🏗️|Construction|architecture building project engineering','🧩|Puzzle piece|component module integration','🖥️|Desktop computer|desktop server workstation','☁️|Cloud|hosting infrastructure azure aws gcp cloud computing','⚡|High voltage|energy performance lightning','🔐|Locked with key|security identity secure access','📊|Bar chart|analytics dashboard metrics','🎯|Direct hit|target goal objective','🌐|Globe with meridians|web internet network','🗺️|World map|map diagram topology location','🔗|Link|connection edge chain integration','📌|Pushpin|pin location','🧠|Brain|AI machine learning intelligence','📝|Memo|notes document plan','💻|Laptop|computer developer workstation','⌨️|Keyboard|typing coding','🖱️|Computer mouse|cursor pointer','💾|Floppy disk|save storage backup','💽|Computer disk|storage database media','💿|Optical disk|storage cd media','📡|Satellite antenna|network communication signal','🛰️|Satellite|network space orbit','🖨️|Printer|print paper','📱|Mobile phone|app mobile device','🔋|Battery|power energy','🔌|Electric plug|integration adapter connector','📶|Antenna bars|signal wireless network','🧮|Abacus|calculate math finance','🤖|Robot|AI automation assistant agent','🛠️|Hammer and wrench|tools build configure fix','⚙️|Gear|settings configuration process','🧰|Toolbox|tools toolkit operations','🧪|Test tube|test lab experiment','🔬|Microscope|research inspect analysis','🛡️|Shield|security defense protection','🔑|Key|access identity authentication','🔒|Locked|secure private','🔓|Unlocked|open access'
 ],
 'Work & objects':[
  '📋|Clipboard|checklist task requirements','📂|Open file folder|files documents folder','📁|File folder|directory storage','🗂️|Card index dividers|organize archive','📄|Page facing up|document file report','📑|Bookmark tabs|sections index','📚|Books|knowledge reference library','📖|Open book|guide manual reading','🗒️|Spiral notepad|notes checklist planner','📅|Calendar|schedule date deadline','📆|Tear-off calendar|date schedule','🗓️|Spiral calendar|planning timeline','⏰|Alarm clock|time reminder','⏱️|Stopwatch|speed duration performance','⌛|Hourglass|wait duration time','⏳|Hourglass not done|working progress','📈|Chart increasing|growth trend success','📉|Chart decreasing|decline trend','🧾|Receipt|invoice finance record','💼|Briefcase|business work portfolio','✏️|Pencil|edit writing diagram','🖊️|Pen|draw writing','🖌️|Paintbrush|design color art','📐|Triangular ruler|measure design architecture','📏|Straight ruler|measure align','✂️|Scissors|cut trim','📎|Paperclip|attach link document','🔍|Magnifying glass|search inspect find','💡|Light bulb|idea innovation brainstorm','🧲|Magnet|attract connector','🧱|Brick|wall building layer','📦|Package|box delivery container','🚪|Door|entrance gateway access','🗃️|Card file box|archive data storage','🏷️|Label|tag metadata name','🔖|Bookmark|saved reference'
 ],
 'Symbols & status':[
  '◇|Diamond outline|legacy board icon default geometric','✅|Check mark button|done complete success approved','☑️|Check box|checklist verified','✔️|Check mark|done success','❌|Cross mark|error failure remove','❗|Exclamation mark|important alert','❓|Question mark|help unknown question','⚠️|Warning|risk caution alert','🚫|Prohibited|blocked restricted','⛔|No entry|deny stopped restricted','🔴|Red circle|critical stop alert','🟠|Orange circle|warning status','🟡|Yellow circle|pending caution','🟢|Green circle|healthy status success','🔵|Blue circle|information status','🟣|Purple circle|status design','⚫|Black circle|status dark','⚪|White circle|status light','🟩|Green square|healthy complete','🟥|Red square|error critical','🟨|Yellow square|pending caution','🟦|Blue square|information','⭐|Star|favorite highlight important','✨|Sparkles|new highlight creative','💫|Dizzy|sparkle motion','🔥|Fire|hot incident trending','💥|Collision|burst impact failure','🔔|Bell|notification alert','🔕|Bell with slash|silent muted','♻️|Recycling|reuse repeat green cycle','♾️|Infinity|continuous endless devops','➡️|Right arrow|direction forward','⬅️|Left arrow|direction backward','⬆️|Up arrow|direction up','⬇️|Down arrow|direction down','🔄|Counterclockwise arrows|refresh sync loop','🔁|Repeat button|loop cycle','▶️|Play button|start run motion','⏸️|Pause button|pause hold','⏹️|Stop button|stop halt','🔶|Large orange diamond|decision shape','🔷|Large blue diamond|decision shape'
 ],
 'People & faces':[
  '😀|Grinning face|happy smile','😊|Smiling face|happy pleased','🙂|Slightly smiling face|friendly smile','😎|Smiling face with sunglasses|cool','🤔|Thinking face|question decide plan','🧐|Face with monocle|inspect curious analysis','🤝|Handshake|agreement collaboration team','👍|Thumbs up|approve positive','👋|Waving hand|hello welcome','👏|Clapping hands|celebration success','🙌|Raising hands|celebrate success','💪|Flexed biceps|strength effort','👤|Bust in silhouette|user identity account','👥|Busts in silhouette|users people team','🧑|Person|user human member','👨‍💻|Man technologist|developer engineer coding','👩‍💻|Woman technologist|developer engineer coding','🧑‍🔧|Mechanic|operations repair technician','🧑‍🎓|Student|learning education','🧑‍🏫|Teacher|guide mentor learning','🕵️|Detective|investigate analyze security','👷|Construction worker|engineer building work','🧑‍🚀|Astronaut|exploration launch space','🏆|Trophy|win award milestone','🥇|First place medal|award success','🎉|Party popper|celebration release','🎊|Confetti ball|celebration milestone'
 ],
 'Nature & space':[
  '🌱|Seedling|growth start green','🌿|Herb|green leaf nature','🍃|Leaf in wind|nature flow','🌳|Deciduous tree|hierarchy green nature','🌲|Evergreen tree|forest nature','🌵|Cactus|desert resilience','🌸|Cherry blossom|spring flower','🌻|Sunflower|flower sun','🍀|Four leaf clover|luck green','🌍|Globe Europe Africa|world earth global','🌎|Globe Americas|world earth global','🌏|Globe Asia Australia|world earth global','🌊|Water wave|flow ocean','💧|Droplet|water liquid data flow','🌤️|Sun behind small cloud|weather cloud','☀️|Sun|day light bright','🌙|Crescent moon|night dark','🌟|Glowing star|space highlight','🌈|Rainbow|color diversity','⛰️|Mountain|goal summit landscape','🪐|Ringed planet|space system orbit','☄️|Comet|space fast motion','🚀|Rocket|launch release deploy','🦾|Mechanical arm|robot automation'
 ],
 'Places & transport':[
  '🏢|Office building|enterprise business office','🏛️|Classical building|architecture governance institution','🏠|House|home local private','🏭|Factory|industrial manufacturing automation','🏥|Hospital|healthcare service','🏫|School|education learning','🏪|Convenience store|retail commerce','🏦|Bank|finance data security','🏙️|Cityscape|city system architecture','🌆|Cityscape at dusk|city urban','🌉|Bridge at night|bridge connection integration','🚗|Automobile|transport client mobile','🚚|Delivery truck|logistics delivery','🚆|Train|transport pipeline','✈️|Airplane|travel transfer','🚢|Ship|shipping container delivery','🚲|Bicycle|travel transport','🛣️|Motorway|route road path','🛤️|Railway track|path pipeline route','🧭|Compass|direction navigation roadmap','🚦|Vertical traffic light|status routing'
 ],
 'Media & ideas':[
  '🎨|Artist palette|design color style','🎭|Performing arts|creative presentation','🎬|Clapper board|video animation motion','📷|Camera|image photo capture','🎥|Movie camera|video capture','🎞️|Film frames|animation sequence','🎵|Musical note|audio sound','🎧|Headphone|audio listen','🎤|Microphone|voice audio speech','📣|Megaphone|announcement communication','💬|Speech balloon|comment chat discussion','🗨️|Left speech bubble|comment chat conversation','💭|Thought balloon|idea reasoning','✉️|Envelope|mail message','📧|E-mail|notification message email','📨|Incoming envelope|message receive','📤|Outbox tray|export send upload','📥|Inbox tray|import receive download','🔭|Telescope|explore future research','🎓|Graduation cap|education achievement','📢|Loudspeaker|announcement alert'
 ]
};
const emojiEntries52=Object.entries(emojiData52).flatMap(([category,rows])=>rows.map(row=>{
 const [emoji,name,keywords='']=row.split('|');return {emoji,name,keywords,category};
}));
const emojiLookup52=new Map(emojiEntries52.map(e=>[e.emoji,e]));
const emojiMake52=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el};
const emojiPicker52=emojiMake52('section','emojiPicker52');emojiPicker52.id='emojiPicker52';emojiPicker52.hidden=true;
emojiPicker52.setAttribute('role','dialog');emojiPicker52.setAttribute('aria-labelledby','emojiTitle52');emojiPicker52.setAttribute('aria-modal','false');
const emojiHeading52=emojiMake52('header','emojiHeading52'),emojiTitle52=emojiMake52('strong','','Board emoji');emojiTitle52.id='emojiTitle52';
const emojiClose52=emojiMake52('button','emojiClose52','×');emojiClose52.type='button';emojiClose52.setAttribute('aria-label','Close emoji picker');
emojiHeading52.append(emojiTitle52,emojiClose52);
const emojiInputWrap52=emojiMake52('div','emojiInputWrap52'),emojiSearch52=emojiMake52('input','emojiSearch52');emojiSearch52.type='search';emojiSearch52.id='emojiSearch52';emojiSearch52.placeholder='Search emojis…';emojiSearch52.autocomplete='off';emojiSearch52.setAttribute('aria-label','Search emojis');
const emojiSearchIcon52=emojiMake52('span','emojiSearchIcon52','⌕');emojiSearchIcon52.setAttribute('aria-hidden','true');emojiInputWrap52.append(emojiSearchIcon52,emojiSearch52);
const emojiCategories52=emojiMake52('nav','emojiCategories52');emojiCategories52.setAttribute('aria-label','Emoji categories');
const emojiGridWrap52=emojiMake52('div','emojiGridWrap52');emojiGridWrap52.id='emojiGridWrap52';emojiGridWrap52.setAttribute('aria-label','Emoji choices');
const emojiCount52=emojiMake52('small','emojiCount52');emojiCount52.setAttribute('aria-live','polite');
const emojiFooter52=emojiMake52('div','emojiFooter52'),emojiCurrent52=emojiMake52('span','emojiCurrent52'),emojiClear52=emojiMake52('button','emojiClear52','Clear emoji');emojiClear52.type='button';
emojiFooter52.append(emojiCurrent52,emojiClear52);emojiPicker52.append(emojiHeading52,emojiInputWrap52,emojiCategories52,emojiGridWrap52,emojiCount52,emojiFooter52);document.body.append(emojiPicker52);
emoji50.setAttribute('aria-haspopup','dialog');emoji50.setAttribute('aria-controls','emojiPicker52');emoji50.setAttribute('aria-expanded','false');
let emojiCategory52='All',emojiRoving52=null;
function emojiName52(emoji){return emojiLookup52.get(emoji)?.name||'Custom emoji'}
function updateEmojiControl52(){
 const value=model.emoji50||'';
 emoji50.textContent=value||'☺';
 emoji50.classList.toggle('emojiEmpty52',!value);
 const label=value?'Board emoji: '+emojiName52(value)+'. Change emoji':'Choose board emoji';
 emoji50.title=label;emoji50.setAttribute('aria-label',label);
 emojiCurrent52.replaceChildren(emojiMake52('span','emojiCurrentGlyph52',value||'☺'),emojiMake52('span','',value?emojiName52(value):'No emoji selected'));
 emojiClear52.disabled=!value;
 for(const b of emojiGridWrap52.querySelectorAll('[data-emoji52]'))b.setAttribute('aria-pressed',String(b.dataset.emoji52===value));
}
function closeEmojiPicker52(restore=false){
 if(emojiPicker52.hidden)return;
 emojiPicker52.hidden=true;emoji50.setAttribute('aria-expanded','false');
 if(restore&&emoji50.getClientRects().length)emoji50.focus({preventScroll:true});
}
function selectEmoji52(value){
 if((model.emoji50||'')!==value){
  commit();if(value)model.emoji50=value;else delete model.emoji50;
  render();status(value?'Board emoji updated.':'Board emoji cleared.');
 }
 closeEmojiPicker52(true);
}
function emojiVisibleEntries52(){
 const q=emojiSearch52.value.trim().toLocaleLowerCase(),terms=q.split(/\s+/).filter(Boolean),source=[...emojiEntries52];
 const current=model.emoji50;if(current&&!emojiLookup52.has(current))source.unshift({emoji:current,name:'Current custom emoji',keywords:'custom current board',category:'Current'});
 return source.filter(e=>(emojiCategory52==='All'||e.category===emojiCategory52)&&terms.every(t=>(e.emoji+' '+e.name+' '+e.keywords+' '+e.category).toLocaleLowerCase().includes(t)));
}
function renderEmojiGrid52(focus=false){
 const entries=emojiVisibleEntries52(),previous=emojiRoving52;emojiGridWrap52.replaceChildren();
 const group=emojiMake52('div','emojiGrid52');group.setAttribute('role','group');group.setAttribute('aria-label',emojiCategory52==='All'?'Matching emojis':emojiCategory52+' emojis');
 const selected=model.emoji50||'';
 for(const e of entries){
  const b=emojiMake52('button','emojiChoice52',e.emoji);b.type='button';b.dataset.emoji52=e.emoji;b.title=e.name;b.setAttribute('aria-label',e.name);b.setAttribute('aria-pressed',String(e.emoji===selected));b.tabIndex=-1;
  b.addEventListener('click',()=>selectEmoji52(e.emoji));
  b.addEventListener('focus',()=>setEmojiRoving52(b,false));
  group.append(b);
 }
 if(entries.length)emojiGridWrap52.append(group);else emojiGridWrap52.append(emojiMake52('p','emojiNoResults52','No matching emojis. Try another search or category.'));
 const choice=[...group.children].find(b=>b.dataset.emoji52===previous)||[...group.children].find(b=>b.dataset.emoji52===selected)||group.firstElementChild;
 if(choice)setEmojiRoving52(choice,focus);else emojiRoving52=null;
 emojiGridWrap52.scrollTop=0;
 emojiCount52.textContent=entries.length+' emoji'+(entries.length===1?'':'s');
 updateEmojiControl52();
}
function setEmojiRoving52(b,focus=true){
 if(!b)return;
 for(const c of emojiGridWrap52.querySelectorAll('[data-emoji52]'))c.tabIndex=c===b?0:-1;
 emojiRoving52=b.dataset.emoji52;
 if(focus){b.focus({preventScroll:true});b.scrollIntoView({block:'nearest',inline:'nearest'})}
}
function renderEmojiCategories52(){
 emojiCategories52.replaceChildren();
 const names=['All',...Object.keys(emojiData52)];
 if(model.emoji50&&!emojiLookup52.has(model.emoji50))names.unshift('Current');
 for(const name of names){
  const b=emojiMake52('button','emojiCategory52',name);b.type='button';b.dataset.category52=name;b.setAttribute('aria-pressed',String(emojiCategory52===name));
  b.addEventListener('click',()=>{emojiCategory52=name;emojiRoving52=null;for(const item of emojiCategories52.querySelectorAll('button'))item.setAttribute('aria-pressed',String(item.dataset.category52===name));renderEmojiGrid52()});emojiCategories52.append(b);
 }
}
function placeEmojiPicker52(){
 if(emojiPicker52.hidden)return;
 const anchor=emoji50.getBoundingClientRect(),head=(document.querySelector('.app-header.unifiedHeader51')||emoji50).getBoundingClientRect();
 const vv=window.visualViewport,w=Math.min(innerWidth,vv?.width||innerWidth),h=Math.min(innerHeight,vv?.height||innerHeight),ox=vv?.offsetLeft||0,oy=vv?.offsetTop||0,margin=8;
 const width=Math.min(382,Math.max(200,w-2*margin)),top=Math.max(oy+margin,head.bottom+8),available=Math.max(145,oy+h-top-margin);
 emojiPicker52.style.width=width+'px';emojiPicker52.style.maxHeight=Math.min(490,available)+'px';emojiPicker52.style.left=clamp(anchor.left,ox+margin,Math.max(ox+margin,ox+w-width-margin))+'px';
 emojiPicker52.style.top=(top+Math.min(0,oy+h-top-margin-145))+'px';
}
function openEmojiPicker52(e){
 if(!emojiPicker52.hidden){closeEmojiPicker52(true);return}
 // Keep the header flyouts mutually exclusive.
 if(typeof hideFiles51==='function')hideFiles51();menu4.hidden=true;close41();
 emojiCategory52='All';emojiRoving52=model.emoji50||null;emojiSearch52.value='';emojiPicker52.hidden=false;emoji50.setAttribute('aria-expanded','true');
 renderEmojiCategories52();renderEmojiGrid52();placeEmojiPicker52();
 // Mouse/keyboard users can type immediately; tapping doesn't force a mobile keyboard.
 if(!matchMedia('(pointer:coarse)').matches||e?.detail===0)emojiSearch52.focus({preventScroll:true});
}
emoji50.onclick=openEmojiPicker52;
emoji50.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();e.stopPropagation();openEmojiPicker52({detail:0})}});
emojiPicker52.addEventListener('keydown',e=>e.stopPropagation());
emojiClose52.onclick=()=>closeEmojiPicker52(true);emojiClear52.onclick=()=>selectEmoji52('');
emojiSearch52.addEventListener('input',()=>{emojiRoving52=null;renderEmojiGrid52()});
emojiSearch52.addEventListener('keydown',e=>{
 if(e.key==='ArrowDown'){const first=emojiGridWrap52.querySelector('[data-emoji52]');if(first){e.preventDefault();e.stopPropagation();setEmojiRoving52(first)}}
 if(e.key==='Enter'){const first=emojiGridWrap52.querySelector('[data-emoji52]');if(first){e.preventDefault();e.stopPropagation();first.click()}}
});
emojiGridWrap52.addEventListener('keydown',e=>{
 const current=e.target.closest('[data-emoji52]');if(!current)return;
 const items=[...emojiGridWrap52.querySelectorAll('[data-emoji52]')],index=items.indexOf(current);let next=index;
 const firstTop=items[0]?.getBoundingClientRect().top,cols=Math.max(1,items.filter(x=>Math.abs(x.getBoundingClientRect().top-firstTop)<2).length);
 switch(e.key){case 'ArrowLeft':next=index-1;break;case 'ArrowRight':next=index+1;break;case 'ArrowUp':next=index-cols;break;case 'ArrowDown':next=index+cols;break;case 'Home':next=e.ctrlKey?0:Math.floor(index/cols)*cols;break;case 'End':next=e.ctrlKey?items.length-1:Math.min(items.length-1,Math.floor(index/cols)*cols+cols-1);break;default:return}
 e.preventDefault();e.stopImmediatePropagation();setEmojiRoving52(items[clamp(next,0,items.length-1)]);
});
emojiCategories52.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 const all=[...emojiCategories52.querySelectorAll('button')],index=all.indexOf(e.target);if(index<0)return;
 e.preventDefault();e.stopImmediatePropagation();const next=e.key==='Home'?0:e.key==='End'?all.length-1:clamp(index+(e.key==='ArrowLeft'?-1:1),0,all.length-1);all[next].focus();
});
window.addEventListener('keydown',e=>{if(!emojiPicker52.hidden&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeEmojiPicker52(true)}},true);
document.addEventListener('pointerdown',e=>{if(!emojiPicker52.hidden&&!emojiPicker52.contains(e.target)&&!emoji50.contains(e.target))closeEmojiPicker52()},true);
for(const b of [$('files'),$('prefs4'),$('studio')])b?.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!emojiPicker52.hidden)closeEmojiPicker52()});
window.addEventListener('resize',placeEmojiPicker52);window.visualViewport?.addEventListener('resize',placeEmojiPicker52);window.visualViewport?.addEventListener('scroll',placeEmojiPicker52);
new ResizeObserver(placeEmojiPicker52).observe(document.querySelector('.app-header'));
const previousEmojiSync52=syncBoard;
syncBoard=function(){previousEmojiSync52();updateEmojiControl52();if(!emojiPicker52.hidden&&document.body.classList.contains('presenting'))closeEmojiPicker52()};
updateEmojiControl52();

// 4.6.2: explicit independent arrows and exact whole-shape translation.
// Detached routes retain their absolute commands/coordinates, never the IDs
// of the objects they previously connected. Pen strokes remain headless.
function arrowShape52(e){return !!e&&e.arrow52===true&&e.type==='freeform'&&Array.isArray(e.points)}
function independentArrow52(e){return arrowShape52(e)&&!e.from&&!e.to}
function resolvedArrowPoints52(e){
 const points=e.points.map(p=>p.slice());
 for(const [which,index] of [['from',0],['to',points.length-1]]){const id=e[which]||e[which+'52'],port=e[which+'Port']||e[which+'Port52'],n=id&&getItem(id);if(n&&port)points[index]=portPoint(n,port)}
 return points
}
function stripArrowAttachment52(e){for(const k of ['from52','to52','fromPort52','toPort52'])delete e[k];e.from=e.to=null;e.fromPort=e.toPort=null;return e}
function validStoredPort52(port){
 return typeof port==='string'&&(Object.hasOwn(anchorLegacy52,port)||!!decodeAnchor52(port))
}
const opArity52={M:1,L:1,Q:2,C:3};
function parsePath52(path){
 const ops=[],points=[],rx=/[MLQC]|[-+]?(?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:[eE][-+]?[0-9]+)?/g;
 const tokens=String(path).match(rx)||[];
 if(String(path).replace(rx,'').replace(/[\s,]/g,''))return null;
 for(let i=0;i<tokens.length;){
  const op=tokens[i++],count=opArity52[op];if(!count||(!ops.length?op!=='M':op==='M')||i+count*2>tokens.length)return null;
  ops.push(op);for(let j=0;j<count;j++){const x=Number(tokens[i++]),y=Number(tokens[i++]);if(!Number.isFinite(x)||!Number.isFinite(y)||Math.abs(x)>1000000||Math.abs(y)>1000000)return null;points.push([x,y])}
 }
 return ops.length>1&&ops.length<=500&&points.length>=2?{ops:ops.join(''),points}:null;
}
function validPathOps52(e){
 if(e.pathOps52==null)return true;
 if(!arrowShape52(e)||typeof e.pathOps52!=='string'||!/^M[LQC]{1,499}$/.test(e.pathOps52)||!Array.isArray(e.points))return false;
 return [...e.pathOps52].reduce((n,op)=>n+opArity52[op],0)===e.points.length;
}
function pathData52(ops,points){
 if(!ops||!points)return '';
 let i=0;return [...ops].map(op=>op+' '+points.slice(i,(i+=opArity52[op])).map(p=>p.join(' ')).join(' ')).join(' ');
}
function captureArrowShape52(e){
 if(!e)return null;let shape;
 if(arrowShape52(e)){shape={points:resolvedArrowPoints52(e),ops:e.pathOps52||''}}
 else if(!e.from&&!e.to&&e.points?.length){shape={points:e.points.map(p=>p.slice()),ops:''}}
 else if(e.from&&e.to&&e.type==='freeform'&&e.points?.length){
  // The original free-form curve is computed from authored points and attached ends.
  // Translating those points (with resolved endpoint coordinates) preserves its curve.
  const a=getItem(e.from),b=getItem(e.to);if(!a||!b)return null;
  const ps=e.points.map(p=>p.slice());ps[0]=edgePort49(e,'from');ps[ps.length-1]=edgePort49(e,'to');shape={points:ps,ops:''};
 }else if(e.from&&e.to){const path=edgesEl.querySelector('.edge[data-edge-id="'+CSS.escape(e.id)+'"]')?.getAttribute('d')||edgePath(e);shape=parsePath52(path)}
 if(!shape||shape.points.length<2)return null;
 if(e.label||Number.isFinite(e.lx)){const q=edgeLabelPos(e);if(q.every(Number.isFinite))shape.label=q.slice()}
 return shape
}
const previousPath52=edgePath;
edgePath=function(e){if(arrowShape52(e)){const ps=resolvedArrowPoints52(e);if(e.pathOps52&&validPathOps52(e))return pathData52(e.pathOps52,ps);return smoothPath(normalizeFreeformPoints(ps))}return previousPath52(e)};
const previousMarker52=markerAttr;
markerAttr=function(e,which){if(!independentArrow52(e))return previousMarker52(e,which);const v=e[which+'Marker'];return ['arrow','circle','diamond'].includes(v)?' marker-'+which+'="url(#m-'+v+')"':''};
const previousDefs52=markerDefs;markerDefs=function(){return previousDefs52().replace('orient="auto"','orient="auto-start-reverse"')};
const previousLabel52=edgeLabelPos;
edgeLabelPos=function(e,d=null){
 if(!independentArrow52(e))return previousLabel52(e,d);
 if(Number.isFinite(e.lx)&&Number.isFinite(e.ly))return [e.lx,e.ly];
 const p=document.createElementNS(ns45,'path');p.setAttribute('d',d||edgePath(e));const q=p.getPointAtLength(p.getTotalLength()/2);return [q.x,q.y-12];
};
const previousValidate52=validElement45;
validElement45=function(n,isEdge){
 if(!previousValidate52(n,isEdge))return false;
 if(n.arrow52!=null&&(typeof n.arrow52!=='boolean'||!isEdge))return false;
 if(n.arrow52===true&&(!arrowShape52(n)||n.points.length<2||!!n.from!==!!n.to))return false;
 for(const k of ['from','to']){const id=n[k+'52'],port=n[k+'Port52'];if(id!=null||port!=null){if(!independentArrow52(n)||typeof id!=='string'||!/^[-\w]{1,100}$/.test(id)||!validStoredPort52(port))return false}}
 if(n.from52&&n.to52)return false;
 if(!validPathOps52(n))return false;
 for(const k of ['startMarker','endMarker'])if(n[k]!=null&&!['none','arrow','circle','diamond'].includes(n[k]))return false;
 return true
};
const prevFile52=validFile;
validFile=function(m,child=false){if(!prevFile52(m,child))return false;const ids=new Set(m.items.map(n=>n.id));return m.edges.every(e=>(!e.from52||ids.has(e.from52))&&(!e.to52||ids.has(e.to52)))};
const prevExtent52=exportExtent44;
exportExtent44=function(e){
 const out=prevExtent52(e);if(independentArrow52(e)&&e.label){const [x,y]=edgeLabelPos(e);out.push({x:x-Math.min(500,e.label.length*4),y:y-20,width:Math.min(1000,e.label.length*8),height:25})}
 return out
};
function previewArrowHeads52(e){
 for(const k of ['start','end']){const mark=e[k+'Marker'];if((e.from||e.to||independentArrow52(e))&&['arrow','circle','diamond'].includes(mark))ghostPath49.setAttribute('marker-'+k,'url(#m-'+mark+')');else ghostPath49.removeAttribute('marker-'+k)}
}
const prevAnimate52=animateRoute;
animateRoute=function(e,d,plane){
 if(!independentArrow52(e))return prevAnimate52(e,d,plane);
 // Same purely visual renderer and styling as connected routes, without
 // mutating the persisted relationship fields.
 if(!edgeEffects45.includes(e.motion))return;
 const view={...e,from:'independent-arrow-preview'};prevAnimate52(view,d,plane);
 const el=plane.querySelector('.flow4[data-edge-id="'+CSS.escape(e.id)+'"]');
 if(el&&!e.once&&!(e.span>1))el.style.animationDelay=-(model.edges.indexOf(e)%7)*.29+'s';
}
function reverseArrow52(e){
 if(!independentArrow52(e)||locked41(e))return;commit();
 const oldFrom=e.from52,oldTo=e.to52,oldFromPort=e.fromPort52,oldToPort=e.toPort52;
 e.points=resolvedArrowPoints52(e);for(const k of ['from52','to52','fromPort52','toPort52'])delete e[k];
 if(oldFrom){e.to52=oldFrom;e.toPort52=oldFromPort}if(oldTo){e.from52=oldTo;e.fromPort52=oldToPort}
 if(!e.pathOps52)e.points=e.points.slice().reverse();
 else{
  const segments=[],ops=[...e.pathOps52];let idx=1,start=e.points[0];
  for(const op of ops.slice(1)){const part=e.points.slice(idx,idx+opArity52[op]);idx+=part.length;segments.push({op,start,part});start=part.at(-1)}
  const reversed=[start],newOps=['M'];for(const s of segments.reverse()){
   newOps.push(s.op);if(s.op==='Q')reversed.push(s.part[0]);else if(s.op==='C')reversed.push(s.part[1],s.part[0]);reversed.push(s.start)
  }e.points=reversed;e.pathOps52=newOps.join('');
 }render();status('Arrow direction reversed. Undo is available.')
}
function duplicateArrow52(e){
 if(!independentArrow52(e)||locked41(e))return;
 commit();const q=structuredClone(e);q.id=uid();q.z=Math.max(10,...stack41().map(n=>n.z||0))+1;q.points=resolvedArrowPoints52(e).map(([x,y])=>[x+30,y+30]);stripArrowAttachment52(q);if(Number.isFinite(q.lx)){q.lx+=30;q.ly+=30}delete q.locked49;model.edges.push(q);selectedEdge=q.id;render();status('Independent arrow duplicated.')
}
const prevDuplicate52=duplicateSelected;duplicateSelected=function(){const e=getEdge(selectedEdge);return independentArrow52(e)?duplicateArrow52(e):prevDuplicate52()};
$('duplicateSelected').onclick=duplicateSelected;
function extendArrowInspector52(){
 const e=getEdge(selectedEdge);if(!independentArrow52(e))return;
 format4.querySelector('h3').textContent='Independent arrow';
 const addSection=(name)=>{const d=make50('details','inspectSection42');d.open=true;d.append(make50('summary','',name));const body=make50('div','inspectBody42');d.append(body);format4.append(d);return body};
 function field(parent,name,key,opts,def){
  const lab=make50('label','',name),ctl=document.createElement(Array.isArray(opts)?'select':'input');ctl.setAttribute('aria-label',name);
  if(Array.isArray(opts)){for(const v of opts)ctl.add(new Option(v,v))}else ctl.type=opts;
  if(ctl.type==='checkbox')ctl.checked=!!e[key];else ctl.value=e[key]??def;
  if(ctl.type==='number'){ctl.min='1';ctl.max='60';ctl.step='1'}
  if(ctl.type==='text')ctl.maxLength=500;
  ctl.onchange=()=>{const current=getEdge(e.id);if(!current||locked41(current))return;commit();current[key]=ctl.type==='checkbox'?ctl.checked:ctl.type==='number'?clamp(+ctl.value,1,60):ctl.value;render()};
  lab.append(ctl);parent.append(lab)
 }
 const style=addSection('Style - arrow heads');
 field(style,'Start arrow','startMarker',['none','arrow','circle','diamond'],'none');field(style,'End arrow','endMarker',['none','arrow','circle','diamond'],'arrow');field(style,'Arrow label','label','text','');
 action('Reverse direction',()=>reverseArrow52(e),style);
 style.append(make50('p','alignHint50','Green/blue handles edit one end. Drag the central square or any part of the body to translate the whole arrow.'));
 const motionBody=addSection('Motion - standalone arrow');
 field(motionBody,'Animation','motion',['Off','Pulse','Dashes','Trace','Reveal','Comet'],'Off');field(motionBody,'Seconds','seconds','number',3);field(motionBody,'Motion color','light','color','#26cdaa');field(motionBody,'Play once','once','checkbox',false);field(motionBody,'Reverse motion','reverse','checkbox',false);field(motionBody,'Pause flow','hold','checkbox',false);
 action('Flow animation',()=>motion41([e]),motionBody);action('Motion timeline',timelineEditor45,motionBody);action('Add to timeline',applyStepFromSelection45,motionBody);
}
let arrowGesture52=null;
function resetArrowGesture52(){
 const g=arrowGesture52;arrowGesture52=null;ghost49.hidden=true;ghostPath49.removeAttribute('d');ghostPath49.removeAttribute('marker-start');ghostPath49.removeAttribute('marker-end');
 if(g){touches.delete(g.pointer);try{canvas.releasePointerCapture(g.pointer)}catch{}};showAnchorMarker52(null);canvas.classList.remove('arrowDrawing52')
}
function startFreeArrow52(ev){
 if(tool!=='arrow52'||ev.button!==0||!canvas.contains(ev.target)||space||document.body.classList.contains('presenting')||document.querySelector('dialog[open]')||ev.target.closest('input,textarea,[contenteditable]'))return;
 ev.preventDefault();ev.stopImmediatePropagation();
 const p=canvasPoint(ev.clientX,ev.clientY);arrowGesture52={kind:'draw',pointer:ev.pointerId,client:[ev.clientX,ev.clientY],origin:p,model,moved:false};context.hidden=true;canvas.classList.add('arrowDrawing52');
 try{canvas.setPointerCapture(ev.pointerId)}catch{}
}
function freeArrowData52(g,p){
 if(g.kind==='draw')return {from:null,to:null,type:'freeform',arrow52:true,points:[g.origin,p],style:'solid',width:2.5,color:'#355c71',alpha:1,startMarker:'none',endMarker:'arrow',label:''};
 const next=structuredClone(g.original);next.points=resolvedArrowPoints52(next);next.points[g.index]=p;
 const which=g.index===0?'from':g.index===next.points.length-1?'to':null;if(which){delete next[which+'52'];delete next[which+'Port52']}
 return next
}
function freeEndCandidate52(g,ev){
 if(g.kind!=='control')return null;const e=getEdge(g.id);if(!e||!independentArrow52(e))return null;
 const which=g.index===0?'from':g.index===e.points.length-1?'to':null;if(!which)return null;
 const probe={...e,from:e.from52||null,to:e.to52||null};
 const c=candidate49(probe,which,ev.clientX,ev.clientY);return c?{which,...c}:null
}
function linkFreeEnd52(g,next,c){
 if(!c)return next;next[c.which+'52']=c.n.id;next[c.which+'Port52']=c.port;next.points[g.index]=c.point.slice();
 if(next.from52&&next.to52){next.from=next.from52;next.to=next.to52;next.fromPort=next.fromPort52;next.toPort=next.toPort52;for(const k of ['from52','to52','fromPort52','toPort52'])delete next[k]}
 return next
}
function startFreeEnd52(ev,e,index){
 if(ev.button!==0||locked41(e)||!arrowShape52(e)||(!independentArrow52(e)&&(index===0||index===e.points.length-1))||document.body.classList.contains('presenting'))return;
 ev.preventDefault();ev.stopImmediatePropagation();arrowGesture52={kind:'control',id:e.id,index,pointer:ev.pointerId,client:[ev.clientX,ev.clientY],original:structuredClone(e),model,moved:false};context.hidden=true;
 try{canvas.setPointerCapture(ev.pointerId)}catch{}
}
document.addEventListener('pointerdown',startFreeArrow52,true);
document.addEventListener('pointermove',ev=>{
 const g=arrowGesture52;if(!g||ev.pointerId!==g.pointer)return;ev.preventDefault();ev.stopImmediatePropagation();
 if(g.model!==model){resetArrowGesture52();return}
 if(!g.moved&&Math.hypot(ev.clientX-g.client[0],ev.clientY-g.client[1])<6)return;g.moved=true;
 const p=canvasPoint(ev.clientX,ev.clientY),candidate=freeEndCandidate52(g,ev),next=linkFreeEnd52(g,freeArrowData52(g,p),candidate);preview49(edgePath(next));previewArrowHeads52(next)
},true);
document.addEventListener('pointerup',ev=>{
 const g=arrowGesture52;if(!g||ev.pointerId!==g.pointer)return;ev.preventDefault();ev.stopImmediatePropagation();
 const p=canvasPoint(ev.clientX,ev.clientY);resetArrowGesture52();if(g.model!==model||!g.moved){if(g.kind==='draw')status('Drag to draw an independent arrow.');return}
 const candidate=freeEndCandidate52(g,ev),next=linkFreeEnd52(g,freeArrowData52(g,p),candidate);showAnchorMarker52(null);
 if(g.kind==='draw'){
  if(Math.hypot(p[0]-g.origin[0],p[1]-g.origin[1])*zoom<6)return;
  commit();next.id=uid();next.layer=model.active||'Architecture';next.z=Math.max(10,...stack41().map(n=>n.z||0))+1;model.edges.push(next);selected.clear();selectedEdge=next.id;setTool('select');render();status('Independent arrow added. It is not attached to any object.')
 }else{
  const e=getEdge(g.id);if(!arrowShape52(e)||locked41(e))return;commit();for(const k of ['points','from','to','fromPort','toPort','from52','to52','fromPort52','toPort52']){if(next[k]===undefined)delete e[k];else e[k]=next[k]}
  render();status(candidate?(e.from&&e.to?'Both ends attached. This is now a connector; Undo restores the independent arrow.':'One end attached; drag the other end to complete a connector.'):'Arrow geometry updated.')
 }
},true);
document.addEventListener('pointercancel',ev=>{if(arrowGesture52?.pointer===ev.pointerId){resetArrowGesture52();renderSelection45();status('Arrow drawing cancelled.')}},true);
window.addEventListener('blur',()=>{if(arrowGesture52)resetArrowGesture52()});
window.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&arrowGesture52){ev.preventDefault();ev.stopImmediatePropagation();resetArrowGesture52();setTool('select');renderSelection45();status('Arrow drawing cancelled.')}},true);
const previousArrowTool52=setTool;setTool=function(t){if(t!=='arrow52'&&arrowGesture52)resetArrowGesture52();const r=previousArrowTool52(t);if(t==='arrow52')status('Free arrow: drag anywhere on the canvas. No automatic attachment.');return r};
Object.assign(icons,{freeArrow52:'M4 20L20 4M12 4H20V12'});
const arrowTool52=document.createElement('button');arrowTool52.type='button';arrowTool52.id='freeArrow52';arrowTool52.className='dock-button';arrowTool52.dataset.tool='arrow52';icon(arrowTool52,'freeArrow52','Free arrow');
const connectorTool52=dock.querySelector('[data-tool="connector"]');connectorTool52?.after(arrowTool52);if(!connectorTool52)dock.append(arrowTool52);arrowTool52.onclick=()=>setTool('arrow52');
labelRail50();
function moveButton52(e,x,y){const b=document.createElement('button');b.type='button';b.className='moveArrow52';b.dataset.moveArrow52=e.id;b.title=e.from?'Move whole arrow (detaches both ends)':'Move whole arrow';b.setAttribute('aria-label',b.title);b.textContent='\u2725';boardPos49(b,x,y);b.onpointerdown=ev=>startBody49(ev,e);b.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();ins.classList.remove('is-collapsed')}};overlay49.append(b)}
function freeControl52(e,index,end=false){
 const p=resolvedArrowPoints52(e)[index];if(!p)return;
 const b=document.createElement('button');b.type='button';b.className=end?'endpoint49 '+(index===0?'start49':'end49'):'pathControl52';b.dataset.arrowControl52=index;b.dataset.edge52=e.id;b.title=end?'Move or attach '+(index===0?'start':'end')+' of independent arrow':'Reshape arrow control point';b.setAttribute('aria-label',b.title);boardPos49(b,...p);b.onpointerdown=ev=>startFreeEnd52(ev,e,index);overlay49.append(b);
}
const previousSync52=syncEndpoint49;
syncEndpoint49=function(){
 previousSync52();for(const el of edgesEl.querySelectorAll('.edge[data-edge-id]'))el.classList.toggle('selected52',independentArrow52(getEdge(el.dataset.edgeId))&&selectedEdge===el.dataset.edgeId);
 if(gesture49||arrowGesture52||tool!=='select'||document.body.classList.contains('presenting'))return;
 const e=getEdge(selectedEdge);if(!e||locked41(e)||!shown(e))return;
 const p=edgesEl.querySelector('.edge[data-edge-id="'+CSS.escape(e.id)+'"]');if(!p)return;
 const len=p.getTotalLength();if(!Number.isFinite(len)||len<.01)return;
 // Existing elbow midpoint circles are replaced with a consistent central move handle.
 for(const old of p.parentElement.querySelectorAll('[data-edge-mid]'))old.remove();
 if(arrowShape52(e)){
  if(independentArrow52(e)){freeControl52(e,0,true);freeControl52(e,e.points.length-1,true)}
  const interior=e.points.length-2,step=Math.max(1,Math.ceil(interior/12));for(let j=1;j<e.points.length-1;j+=step)freeControl52(e,j)
 }
 const nearby=[...overlay49.querySelectorAll('.endpoint49,.pathControl52')].map(b=>[parseFloat(b.style.left),parseFloat(b.style.top)]),other=[...p.parentElement.querySelectorAll('.edge-control')].map(b=>[+b.getAttribute('cx'),+b.getAttribute('cy')]);
 let q=p.getPointAtLength(len/2),good=false;for(const f of [.5,.43,.57,.34,.66]){
  const c=p.getPointAtLength(len*f);if([...nearby,...other].every(([x,y])=>Math.hypot(x-c.x,y-c.y)>20/zoom)){q=c;good=true;break}
 }
 moveButton52(e,q.x,q.y+(good?0:-20/zoom))
};


// The eraser belongs to the pen tool; independent arrows are ordinary
// selectable objects and can only be deleted through selection commands.
const prevErase52=erase4;erase4=function(ev){prevErase52(ev);if(!rubbing)return;for(const id of [...rubbing])if(independentArrow52(getEdge(id))){rubbing.delete(id);for(const p of edgesEl.querySelectorAll('[data-edge-id="'+CSS.escape(id)+'"]')){p.style.visibility='';if(p.classList.contains('edge-hit'))p.setAttribute('stroke-width','14')}}};

// Preserve a partially linked arrow when its only linked node is deleted.
const prevDeleteArrow52=deleteSelected;deleteSelected=function(){
 const links=model.edges.filter(e=>independentArrow52(e)&&(selected.has(e.from52)||selected.has(e.to52)));
 if(links.some(locked41)){status('Unlock the attached arrow before deleting its component.');return}
 const snapshots=links.map(e=>[e.id,resolvedArrowPoints52(e),e.from52,e.to52]);const r=prevDeleteArrow52();
 let changed=false;for(const [id,points,from,to] of snapshots){const e=getEdge(id);if(!e)continue;if(from&&!getItem(from)){e.points[0]=points[0];delete e.from52;delete e.fromPort52;changed=true}if(to&&!getItem(to)){e.points[e.points.length-1]=points.at(-1);delete e.to52;delete e.toPort52;changed=true}}
 if(changed)render();return r
};
$('deleteSelected').onclick=deleteSelected;edgeDelete42.onclick=deleteSelected;

const resetBendsButton52=document.querySelector('.connector-toolbar button:last-child');if(resetBendsButton52){const oldReset52=resetBendsButton52.onclick;resetBendsButton52.onclick=ev=>{const e=getEdge(selectedEdge);if(!arrowShape52(e)||!e.from||!e.to)return oldReset52?.(ev);if(locked41(e))return;commit();e.type='elbow';for(const k of ['points','pathOps52','arrow52','bend','midX','controls','waypoints','lx','ly'])delete e[k];render();status('Connector reset to automatic routing.')}}


// DiagramMint 4.6.2 — Free-form connectivity.
// Legacy four side ports keep their exact bounding-box semantics. New custom
// points are compact, schema-validated normalized coordinates in the same
// fromPort/toPort fields. Every endpoint retains its own reference space.
const anchorLegacy52={left:[0,.5],right:[1,.5],top:[.5,0],bottom:[.5,1]};
const anchorDirections52={left:[-1,0],right:[1,0],top:[0,-1],bottom:[0,1]};
const anchorGuideNames52=['top-left','top','top-right','right','bottom-right','bottom','bottom-left','left'];
const anchorGuideXY52=[[0,0],[.5,0],[1,0],[1,.5],[1,1],[.5,1],[0,1],[0,.5]];
const anchorModes52=['box','visible'];
const anchorModeNow52=()=>model.anchorMode52==='visible'?'visible':'box';
function decodeAnchor52(value){
 const m=typeof value==='string'&&/^a52([bv])_(\d{5})_(\d{5})$/.exec(value);
 if(!m)return null;const x=Number(m[2]),y=Number(m[3]);
 return x<=10000&&y<=10000?{mode:m[1]==='v'?'visible':'box',x:x/10000,y:y/10000}:null;
}
function encodeAnchor52(x,y,mode='box'){
 const unit=value=>String(Math.round(clamp(Number(value)||0,0,1)*10000)).padStart(5,'0');
 return 'a52'+(mode==='visible'?'v':'b')+'_'+unit(x)+'_'+unit(y);
}
const anchorPriorValidElement52=validElement45;
validElement45=function(n,isEdge){
 if(!isEdge||!n||typeof n!=='object')return anchorPriorValidElement52(n,isEdge);
 let checked=n;
 for(const key of ['fromPort','toPort']){
  const value=n[key];if(value==null)continue;if(typeof value!=='string')return false;if(Object.hasOwn(anchorLegacy52,value))continue;
  const decoded=decodeAnchor52(value);if(!decoded)return false;
  if(!n.from||!n.to)return false;
  if(checked===n)checked={...n};checked[key]='left';
 }
 return anchorPriorValidElement52(checked,isEdge);
};
const anchorPriorValidFile52=validFile;
validFile=function(m,child=false){
 if(m&&typeof m==='object'&&m.anchorMode52!=null&&!anchorModes52.includes(m.anchorMode52))return false;
 return anchorPriorValidFile52(m,child);
};
const anchorIntrinsicCache52=new Map(),anchorNativeExtent52=new WeakMap(),anchorVectorCache52=new Map();
function keepAnchorCache52(cache,key,value){if(cache.size>=70)cache.delete(cache.keys().next().value);cache.set(key,value);return value}
function svgGeometry52(src){
 if(!/^data:image\/svg\+xml;base64,/i.test(src||'')||src.length>450000)return null;
 if(anchorVectorCache52.has(src))return anchorVectorCache52.get(src);
 let measurement=null,host=null;
 try{
  if(!safeAsset45(src))return keepAnchorCache52(anchorVectorCache52,src,null);
  const raw=new TextDecoder().decode(Uint8Array.from(atob(src.slice(src.indexOf(',')+1)),x=>x.charCodeAt(0)));
  const doc=new DOMParser().parseFromString(raw,'image/svg+xml'),original=doc.documentElement;
  const vb=(original.getAttribute('viewBox')||'').trim().split(/[\s,]+/).map(Number);
  // Measure geometry only. Do not mount imported style, links, custom filters,
  // scripts, images or other active/external content in the editor DOM.
  const allowed=new Set(['svg','g','path','rect','circle','ellipse','polygon','polyline','line','title','desc']);
  const attrs=new Set(['x','y','width','height','rx','ry','cx','cy','r','x1','y1','x2','y2','d','points','transform','viewBox','preserveAspectRatio','fill','stroke','stroke-width','fill-rule','clip-rule','opacity','fill-opacity','stroke-opacity','stroke-linecap','stroke-linejoin']);
  if(vb.length!==4||!vb.every(Number.isFinite)||vb[2]<=0||vb[3]<=0||[...original.querySelectorAll('*')].some(e=>!allowed.has(e.localName)))throw Error('Complex vector');
  function copy(e){
   if(!allowed.has(e.localName))throw Error('Unsupported geometry');
   const c=document.createElementNS(ns45,e.localName);
   for(const at of e.attributes){if(attrs.has(at.localName)&&!/(url\s*\(|javascript:|https?:|data:)/i.test(at.value))c.setAttribute(at.localName,at.value)}
   for(const child of e.children)c.append(copy(child));
   return c;
  }
  const svg=copy(original);svg.setAttribute('width','100');svg.setAttribute('height','100');
  host=document.createElement('div');host.className='anchorMeasure52';host.append(svg);document.body.append(host);
  const b=svg.getBBox(),x0=clamp((b.x-vb[0])/vb[2],0,1),y0=clamp((b.y-vb[1])/vb[3],0,1),x1=clamp((b.x+b.width-vb[0])/vb[2],0,1),y1=clamp((b.y+b.height-vb[1])/vb[3],0,1);
  if(x1-x0>.001&&y1-y0>.001)measurement={aspect:vb[2]/vb[3],x0,y0,x1,y1,kind:'vector'};
 }catch{}finally{host?.remove()}
 return keepAnchorCache52(anchorVectorCache52,src,measurement);
}
function imageAspect52(src,el){
 if(!src)return null;
 if(el?.naturalWidth&&el.naturalHeight)return keepAnchorCache52(anchorIntrinsicCache52,src,el.naturalWidth/el.naturalHeight);
 if(anchorIntrinsicCache52.has(src))return anchorIntrinsicCache52.get(src);
 keepAnchorCache52(anchorIntrinsicCache52,src,null);
 const img=new Image();img.onload=()=>{
  if(!img.naturalWidth||!img.naturalHeight)return;
  keepAnchorCache52(anchorIntrinsicCache52,src,img.naturalWidth/img.naturalHeight);
  requestAnimationFrame(()=>{if(!drag&&!edgeDrag&&!gesture49&&!drawing&&!wire){
   for(const n of model.items.filter(n=>n.src===src)){const node=nodesEl.querySelector('[data-id="'+CSS.escape(n.id)+'"]');if(node)drawAnchorGuides52(n,node)}
   if(model.edges.some(e=>decodeAnchor52(e.fromPort)?.mode==='visible'||decodeAnchor52(e.toPort)?.mode==='visible'||decodeAnchor52(e.fromPort52)?.mode==='visible'||decodeAnchor52(e.toPort52)?.mode==='visible')){renderEdges();syncEndpoint49()}
  }});
 };img.src=src;return null;
}
function fitRectAnchor52(r,aspect){
 if(!Number.isFinite(aspect)||aspect<=0)return {...r};
 let w=r.w,h=r.h;if(w/h>aspect)w=h*aspect;else h=w/aspect;
 return {x:r.x+(r.w-w)/2,y:r.y+(r.h-h)/2,w,h};
}
function sourceArtRect52(r,src,el){
 const geom=svgGeometry52(src),fitted=fitRectAnchor52(r,geom?.aspect||imageAspect52(src,el));
 if(geom)return {x:fitted.x+geom.x0*fitted.w,y:fitted.y+geom.y0*fitted.h,w:(geom.x1-geom.x0)*fitted.w,h:(geom.y1-geom.y0)*fitted.h,kind:'vector'};
 return {...fitted,kind:'image bounds'};
}
function nativeIconExtent52(n,el){
 const old=anchorNativeExtent52.get(n);if(old)return old;
 if(!el)return null;
 const g=el.querySelector(':scope > svg > g'),d=Math.min(n.height*.63,n.width*.65);if(!g||!d)return null;
 try{
  const b=g.getBBox(),x0=clamp(b.x/d,0,1),y0=clamp(b.y/d,0,1),x1=clamp((b.x+b.width)/d,0,1),y1=clamp((b.y+b.height)/d,0,1);
  if(x1-x0>.002&&y1-y0>.002){const result={x0,y0,x1,y1};anchorNativeExtent52.set(n,result);return result}
 }catch{}
 return null;
}
function anchorRect52(n,mode){
 const box={x:n.x,y:n.y,w:n.width,h:n.height,kind:'box'};
 if(mode!=='visible')return box;
 const el=nodesEl.querySelector('[data-id="'+CSS.escape(n.id)+'"]');
 if(n.kind==='node'&&n.iconOnly){
  const d=Math.min(n.height*.63,n.width*.65),r={x:n.x+(n.width-d)/2,y:n.y,w:d,h:d};
  if(n.src)return sourceArtRect52(r,n.src);
  const q=nativeIconExtent52(n,el);
  return q?{x:r.x+r.w*q.x0,y:r.y+r.h*q.y0,w:r.w*(q.x1-q.x0),h:r.h*(q.y1-q.y0),kind:'vector'}:{...r,kind:'icon bounds'};
 }
 if(n.kind==='image'){
  let left=6,top=6,right=6,bottom=6;
  if(el){const c=getComputedStyle(el),num=k=>parseFloat(c[k])||0;left=num('paddingLeft')+num('borderLeftWidth');top=num('paddingTop')+num('borderTopWidth');right=num('paddingRight')+num('borderRightWidth');bottom=num('paddingBottom')+num('borderBottomWidth')}
  const r={x:n.x+left,y:n.y+top,w:Math.max(1,n.width-left-right),h:Math.max(1,n.height-top-bottom)};
  return sourceArtRect52(r,n.src,el?.querySelector('img'));
 }
 return box;
}
function rotateAnchor52(n,p,inverse=false){
 const [cx,cy]=centerOf(n),a=(n.rotation||0)*Math.PI/180*(inverse?-1:1),x=p[0]-cx,y=p[1]-cy;
 return [cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a)];
}
const priorPortPoint52=portPoint;
portPoint=function(n,port){
 const q=decodeAnchor52(port);if(!q)return priorPortPoint52(n,port);
 const r=anchorRect52(n,q.mode);return rotateAnchor52(n,[r.x+q.x*r.w,r.y+q.y*r.h]);
};
function polygonGuide52(n,uv){
 // Intersect the ray from the center with the true standard polygon outline.
 const dx=uv[0]-.5,dy=uv[1]-.5,points=(polygons[n.shape]||'').split(' ').map(p=>p.split(',').map(x=>Number(x)/100));
 let best=Infinity;
 for(let i=0;i<points.length;i++){
  const a=points[i],b=points[(i+1)%points.length],sx=b[0]-a[0],sy=b[1]-a[1],den=dx*sy-dy*sx;
  if(Math.abs(den)<1e-8)continue;
  const ax=a[0]-.5,ay=a[1]-.5,t=(ax*sy-ay*sx)/den,u=(ax*dy-ay*dx)/den;
  if(t>=0&&u>=-1e-6&&u<=1+1e-6)best=Math.min(best,t);
 }
 return Number.isFinite(best)?[clamp(.5+dx*best,0,1),clamp(.5+dy*best,0,1)]:uv;
}
function anchorUVs52(n,mode){
 return anchorGuideXY52.map(uv=>{
  if(mode!=='visible'||n.kind!=='shape')return uv;
  if(n.shape==='ellipse'){
   const dx=uv[0]-.5,dy=uv[1]-.5,d=Math.hypot(dx,dy)||1;return [.5+dx/d*.5,.5+dy/d*.5];
  }
  if(polygons[n.shape])return polygonGuide52(n,uv);
  return uv;
 });
}
function anchorGuides52(n,mode=anchorModeNow52()){
 const r=anchorRect52(n,mode);
 return anchorUVs52(n,mode).map((uv,i)=>{
  const name=anchorGuideNames52[i],port=mode==='box'&&Object.hasOwn(anchorLegacy52,name)?name:encodeAnchor52(uv[0],uv[1],mode),local=[r.x+r.w*uv[0],r.y+r.h*uv[1]],point=rotateAnchor52(n,local);
  return {name,port,local,point,uv};
 });
}
function freeAnchor52(n,x,y,mode=anchorModeNow52()){
 const r=anchorRect52(n,mode),p=rotateAnchor52(n,[x,y],true),guides=anchorGuides52(n,mode);
 let best=null,dist=Infinity;
 for(const g of guides){const d=Math.hypot(g.point[0]-x,g.point[1]-y);if(d<dist){best=g;dist=d}}
 const threshold=Math.min(12/Math.max(.04,zoom),Math.min(r.w,r.h)*.19);
 if(best&&dist<=threshold)return best.port;
 const u=(p[0]-r.x)/Math.max(.001,r.w),v=(p[1]-r.y)/Math.max(.001,r.h);
 // A deliberate click inside the chosen reference stays inside. Clicking
 // outside artwork in visible mode clamps to its actual measured bounds;
 // choosing a contextual link from another object uses the nearest guide.
 if((u<0||u>1||v<0||v>1)&&mode==='box')return best?.port||'right';
 return encodeAnchor52(u,v,mode);
}
nearestPort=function(n,x,y){return freeAnchor52(n,x,y)};
const priorWireDown52=wireDown;
wireDown=function(ev,n,port){return priorWireDown52(ev,n,port||freeAnchor52(n,...canvasPoint(ev.clientX,ev.clientY)))};
function anchorSide52(n,port,otherPoint){
 const d=decodeAnchor52(port),legacy=anchorLegacy52[port];if(!d&&legacy)return port;
 const at=portPoint(n,port),r=visualBounds43(n),pref=otherPoint?[otherPoint[0]-at[0],otherPoint[1]-at[1]]:[0,0];
 const distances={left:Math.abs(at[0]-r.left),right:Math.abs(r.right-at[0]),top:Math.abs(at[1]-r.top),bottom:Math.abs(r.bottom-at[1])};
 const minSize=Math.min(r.width,r.height),best=Object.keys(distances).sort((a,b)=>{
  const pa=anchorDirections52[a],pb=anchorDirections52[b],scale=Math.hypot(...pref)||1,pen=k=>-(k[0]*pref[0]+k[1]*pref[1])/scale*Math.max(0,minSize*.17);
  return distances[a]+pen(pa)-distances[b]-pen(pb);
 });return best[0]||'right';
}
function outsideAnchor52(n,point,port,other){
 let side=anchorSide52(n,port,other),dir=anchorDirections52[side]||anchorDirections52.right;
 if(!decodeAnchor52(port)&&n.rotation){const q=n.rotation*Math.PI/180;dir=[dir[0]*Math.cos(q)-dir[1]*Math.sin(q),dir[0]*Math.sin(q)+dir[1]*Math.cos(q)]}
 const r=visualBounds43(n);
 return Math.abs(dir[0])>=Math.abs(dir[1])?[dir[0]>=0?r.right+18:r.left-18,point[1]]:[point[0],dir[1]>=0?r.bottom+18:r.top-18];
}
const hasFreeAnchor52=e=>!!(decodeAnchor52(e.fromPort)||decodeAnchor52(e.toPort));
function routeFreeAnchor52(e,a,b,items,occupied=null){
 const fp=e.fromPort||'right',tp=e.toPort||'left',start=portPoint(a,fp),end=portPoint(b,tp),exit=outsideAnchor52(a,start,fp,end),entry=outsideAnchor52(b,end,tp,start);
 const bounds={l:Math.min(start[0],end[0])-420,r:Math.max(start[0],end[0])+420,t:Math.min(start[1],end[1])-420,b:Math.max(start[1],end[1])+420};
 const obs=items.filter(n=>n!==a&&n!==b&&!['frame','comment','pin'].includes(n.kind)).map(n=>pad43(n)).filter(o=>o.l<bounds.r&&o.r>bounds.l&&o.t<bounds.b&&o.b>bounds.t);
 const dist=o=>Math.max(0,o.l-Math.max(exit[0],entry[0]),Math.min(exit[0],entry[0])-o.r)+Math.max(0,o.t-Math.max(exit[1],entry[1]),Math.min(exit[1],entry[1])-o.b);
 obs.sort((x,y)=>dist(x)-dist(y));
 const all=[pad43(a,6),pad43(b,6),...obs.slice(0,26)],anchors=[exit,...(e.waypoints||[]),entry],out=[start];
 for(let i=1;i<anchors.length;i++){const p=anchors[i-1],q=anchors[i],active=all.filter(o=>![p,q].some(r=>r[0]>o.l&&r[0]<o.r&&r[1]>o.t&&r[1]<o.b));out.push(...(occupied?track47(p,q,active,occupied):track43(p,q,active)))}
 return compact43([...out,end]);
}
const priorRouteAnchor52=routePoints43;routePoints43=function(e,a,b){return hasFreeAnchor52(e)?routeFreeAnchor52(e,a,b,model.items.filter(visible)):priorRouteAnchor52(e,a,b)};
const priorSmartAnchor52=points47;points47=function(e,a,b,items,occupied=[]){return hasFreeAnchor52(e)?routeFreeAnchor52(e,a,b,items,occupied):priorSmartAnchor52(e,a,b,items,occupied)};
const anchorMarker52=document.createElement('div');anchorMarker52.id='anchorMarker52';anchorMarker52.hidden=true;anchorMarker52.setAttribute('aria-hidden','true');overlay49.append(anchorMarker52);
function showAnchorMarker52(point,snap=false){if(!point){anchorMarker52.hidden=true;return}anchorMarker52.hidden=false;anchorMarker52.classList.toggle('snap52',snap);boardPos49(anchorMarker52,...point)}
const connectableAnchor52=n=>n&&visible(n)&&!locked41(n)&&['node','shape','image','text'].includes(n.kind);
candidate49=function(e,which,x,y){
 const p=canvasPoint(x,y),other=e[which==='from'?'to':'from'],usable=n=>connectableAnchor52(n)&&n.id!==other;
 for(const el of document.elementsFromPoint(x,y)){
  const box=el.closest?.('.node[data-id]'),n=box&&getItem(box.dataset.id);
  if(usable(n)){const port=el.closest?.('[data-port]')?.dataset.port||freeAnchor52(n,...p),point=portPoint(n,port);showAnchorMarker52(point,anchorGuides52(n).some(g=>g.port===port));return {n,port,point}}
 }
 let best=null,dist=16/Math.max(.04,zoom);
 for(const n of model.items.filter(usable))for(const guide of anchorGuides52(n)){const d=Math.hypot(guide.point[0]-p[0],guide.point[1]-p[1]);if(d<dist){dist=d;best={n,port:guide.port,point:guide.point}}}
 showAnchorMarker52(best?.point,!!best);return best;
};
const priorClearGestureAnchor52=clearGesture49;clearGesture49=function(){showAnchorMarker52(null);return priorClearGestureAnchor52()};
const priorCancelWireAnchor52=cancelWire;cancelWire=function(){showAnchorMarker52(null);return priorCancelWireAnchor52()};
document.addEventListener('pointermove',ev=>{
 if(!(wire||armed||drawing?.mode==='connector'))return;
 const n=objectAt(ev.clientX,ev.clientY),source=wire?.id||armed?.id||drawing?.source?.id;
 if(!connectableAnchor52(n)||n.id===source){showAnchorMarker52(null);return}
 const p=freeAnchor52(n,...canvasPoint(ev.clientX,ev.clientY)),point=portPoint(n,p);
 showAnchorMarker52(point,anchorGuides52(n).some(g=>g.port===p));
});
for(const type of ['pointerup','pointercancel'])document.addEventListener(type,()=>showAnchorMarker52(null));
window.addEventListener('blur',()=>showAnchorMarker52(null));
function drawAnchorGuides52(n,el){
 if(!el||!['node','shape','image','text'].includes(n.kind))return;
 for(const p of el.querySelectorAll('.connection-port'))p.remove();
 const mode=anchorModeNow52();
 for(const g of anchorGuides52(n,mode)){
  const span=document.createElement('span');span.className='connection-port anchorGuide52';span.dataset.port=g.port;span.dataset.guide52=g.name;
  span.setAttribute('aria-hidden','true');span.title='Connect at '+g.name.replace('-',' ');
  span.style.left=100*(g.local[0]-n.x)/n.width+'%';span.style.top=100*(g.local[1]-n.y)/n.height+'%';
  const offsetX=g.local[0]-n.x<2?-1:n.x+n.width-g.local[0]<2?1:0,offsetY=g.local[1]-n.y<2?-1:n.y+n.height-g.local[1]<2?1:0;
  if(offsetX&&offsetY){span.classList.add('cornerGuide52');span.style.setProperty('--ax52',offsetX);span.style.setProperty('--ay52',offsetY)}
  el.append(span);
 }
}
const priorAnchorItem52=renderItem;renderItem=function(n){priorAnchorItem52(n);const el=nodesEl.querySelector('[data-id="'+CSS.escape(n.id)+'"]');if(el){if(n.kind==='node'&&n.iconOnly&&!n.src)anchorNativeExtent52.delete(n);drawAnchorGuides52(n,el)}};
const priorAddNeighbor52=addNeighbor;
addNeighbor=function(port){
 const custom=decodeAnchor52(port),n=chosen();if(!custom||!n)return priorAddNeighbor52(port);
 const count=model.edges.length,side=anchorSide52(n,port);priorAddNeighbor52(side);
 const e=model.edges[count];if(e&&e.from===n.id){e.fromPort=port;render()}
};
const priorAnchorLive52=liveMove;liveMove=function(){const result=priorAnchorLive52();if(drag){const ids=drag.resize?[drag.id]:drag.ids||[];for(const id of ids){const n=getItem(id),el=nodesEl.querySelector('[data-id="'+CSS.escape(id)+'"]');if(n&&el)drawAnchorGuides52(n,el)}}return result};
function anchorLabel52(port){const q=decodeAnchor52(port);if(!q)return String(port||'');return (q.mode==='visible'?'Artwork':'Box')+' '+Math.round(q.x*1000)/10+'%, '+Math.round(q.y*1000)/10+'%'}
function anchorPortOptions52(n,current){
 const choices=[],seen=new Set();
 for(const mode of ['box','visible'])for(const g of anchorGuides52(n,mode)){if(seen.has(g.port))continue;seen.add(g.port);choices.push([g.port,(mode==='visible'?'Artwork':'Box')+' · '+g.name.replace('-',' ')])}
 if(current&&!seen.has(current))choices.push([current,'Custom · '+anchorLabel52(current)]);
 return choices;
}
function editableAnchor52(n,port){return decodeAnchor52(port)||{mode:'box',x:anchorLegacy52[port]?.[0]??1,y:anchorLegacy52[port]?.[1]??.5}}
ports43=function(e){
 const a=getItem(e.from),b=getItem(e.to);if(!a||!b)return;
 const all=model.items.filter(n=>connectableAnchor52(n));const items=(other,current)=>[...new Set([current,...all])].filter(n=>n!==other).map(n=>[n.id,n.label||n.text||n.kind]);
 function row(name,choices,value,fn){
  const lab=document.createElement('label'),sel=document.createElement('select');lab.textContent=name;sel.setAttribute('aria-label',name);
  for(const [v,t] of choices)sel.add(new Option(t,v));sel.value=value;sel.onchange=()=>{commit();fn(sel.value);render()};lab.append(sel);format4.append(lab);
 }
 row('Source component',items(b,a),a.id,v=>e.from=v);row('Target component',items(a,b),b.id,v=>e.to=v);
 for(const [which,n,title,fallback] of [['from',a,'Start','right'],['to',b,'End','left']]){
  const key=which+'Port',current=e[key]||fallback,q=editableAnchor52(n,current);
  row(title+' port',anchorPortOptions52(n,current),current,v=>{e[key]=v});
  row(title+' anchor space',[['box','Bounding box'],['visible','Visible artwork']],q.mode,v=>{e[key]=encodeAnchor52(q.x,q.y,v)});
  for(const [axis,caption] of [['x','X (%)'],['y','Y (%)']]){
   const lab=document.createElement('label'),input=document.createElement('input');lab.textContent=title+' anchor '+caption;input.type='number';input.min=0;input.max=100;input.step=.1;input.value=Math.round(q[axis]*1000)/10;input.setAttribute('aria-label',lab.textContent);
   input.onchange=()=>{const number=Number(input.value);if(!Number.isFinite(number))return;const now=editableAnchor52(n,e[key]||fallback);now[axis]=clamp(number/100,0,1);commit();e[key]=encodeAnchor52(now.x,now.y,now.mode);render()};lab.append(input);format4.append(lab);
  }
 }
};
const anchorModeWrap52=document.createElement('label');anchorModeWrap52.className='anchorModeWrap52';const anchorModeStrong52=document.createElement('strong');anchorModeStrong52.textContent='Free-form connectivity';
const anchorModeSelect52=document.createElement('select');anchorModeSelect52.id='anchorMode52';anchorModeSelect52.setAttribute('aria-label','Free-form connectivity reference');anchorModeSelect52.add(new Option('Bounding box','box'));anchorModeSelect52.add(new Option('Visible artwork / shape','visible'));
const anchorModeHint52=document.createElement('small');anchorModeWrap52.append(anchorModeStrong52,anchorModeSelect52,anchorModeHint52);const anchorToolbar52=document.querySelector('.connector-toolbar');anchorToolbar52.insertBefore(anchorModeWrap52,anchorToolbar52.querySelector('button:last-child')||null);
function refreshAnchorMode52(){anchorModeSelect52.value=anchorModeNow52();anchorModeHint52.textContent=anchorModeNow52()==='visible'?'Uses measured vector artwork; complex SVG/raster uses image bounds. Click or drag anywhere in it.':'Click or drag anywhere inside the element. The eight guides snap only when nearby.'}
anchorModeSelect52.onchange=()=>{const mode=anchorModeSelect52.value;if(!anchorModes52.includes(mode)||mode===anchorModeNow52())return;commit();model.anchorMode52=mode;render();status('Free-form connectivity: '+(mode==='visible'?'visible artwork':'bounding box')+'. Existing endpoints retain their own reference.')};
const oldAnchorSyncBoard52=syncBoard;syncBoard=function(){oldAnchorSyncBoard52();refreshAnchorMode52()};refreshAnchorMode52();



// A connector that intentionally enters an opaque element must remain visible
// inside it. Newly authored custom links sit just above their endpoint objects,
// without changing old diagrams or overriding an explicitly reordered edge.
function elevateAnchorEdge52(e){
 if(!e||!e.from||!e.to||!hasFreeAnchor52(e)||e.z!=null&&e.z!==5)return false;
 const a=getItem(e.from),b=getItem(e.to);if(!a||!b)return false;
 e.z=Math.max(a.z??5,b.z??5)+.5;return true;
}
const priorAnchorConnect52=connectPair;
connectPair=function(...args){
 const count=model.edges.length,result=priorAnchorConnect52(...args);
 if(model.edges.length>count&&elevateAnchorEdge52(model.edges.at(-1)))render();
 return result;
};
const priorAnchorFinish52=finishDrawing;
finishDrawing=function(...args){
 const count=model.edges.length,result=priorAnchorFinish52(...args);
 if(model.edges.length>count&&elevateAnchorEdge52(model.edges.at(-1)))render();
 return result;
};
const priorAnchorReattach52=reattach49;
reattach49=function(e,...args){
 const ok=priorAnchorReattach52(e,...args);
 if(ok&&elevateAnchorEdge52(getEdge(e.id)))render();
 return ok;
};


// In connector mode, an elevated arrow can visually cross its endpoint object.
// Treat the shape underneath as the connective hit target instead of requiring
// the pointer to dodge a prior stroke. Selection mode still selects/moves the
// topmost arrow normally; only connector gestures use this fallback.
const priorAnchorObjectAt52=objectAt;
objectAt=function(clientX,clientY){
 const first=priorAnchorObjectAt52(clientX,clientY);
 if(connectableAnchor52(first))return first;
 const hit=document.elementFromPoint(clientX,clientY);
 if(tool!=='connector'&&!wire&&!armed&&drawing?.mode!=='connector'&&!hit?.closest?.('.edge,.edge-hit'))return first;
 for(const el of document.elementsFromPoint(clientX,clientY)){
  const node=el.closest?.('.node[data-id]'),n=node&&getItem(node.dataset.id);
  if(connectableAnchor52(n))return n;
 }
 return first;
};
document.addEventListener('pointerdown',ev=>{
 if(tool!=='connector'||ev.button!==0||!canvas.contains(ev.target)||!ev.target.closest?.('.edge,.edge-hit'))return;
 const n=objectAt(ev.clientX,ev.clientY);if(!connectableAnchor52(n))return;
 ev.preventDefault();ev.stopImmediatePropagation();
 const port=freeAnchor52(n,...canvasPoint(ev.clientX,ev.clientY));
 if(connector==='freeform'&&!armed)beginConnector(ev,n,port);else wireDown(ev,n,port);
},true);


ins.classList.add('is-collapsed')
if(innerWidth<900)side.classList.add('is-collapsed')
renderPalette()
let previous
try{previous=JSON.parse(localStorage.getItem(key)||localStorage.getItem('portfolio.archforge.demo.v44')||localStorage.getItem('portfolio.archforge.demo.v43')||localStorage.getItem('portfolio.archforge.demo.v42')||localStorage.getItem('portfolio.archforge.demo.v41')||localStorage.getItem('portfolio.archforge.demo.v4')||localStorage.getItem('portfolio.archforge.demo.v3')||localStorage.getItem('portfolio.archforge.demo.v2')||localStorage.getItem('portfolio.archforge.demo.v1'))}catch{}
if(previous&&validFile(previous)){model=previous;render();$('fitView').click();status('Restored local board.')}
else {build('Order processing',parse(demo));undoStack=[]}


})();
