/* Local-only destinations. User input never becomes an arbitrary URL. */
export const PORTFOLIO_SECTIONS = [
  {id:'top', label:'Home', description:'Introduction and professional overview', keywords:'whoami hero intro home'},
  {id:'projects', label:'Selected work', description:'Atlas, DiagramMint, AgentHiveQ, ModelFluxQ and enterprise project case studies', keywords:'work portfolio projects case studies'},
  {id:'atlas-lab', label:'Atlas incident lab', description:'Try a simulated incident investigation and recovery', keywords:'atlas lab incident detection recovery scenario simulation'},
  {id:'architecture', label:'Architecture explorer', description:'Understand service components and operational dependencies', keywords:'architecture diagram topology infrastructure design kubernetes'},
  {id:'playground', label:'Architecture playground', description:'Experiment with simulated service dependencies', keywords:'playground simulation dependencies toggle'},
  {id:'career', label:'Career dashboard', description:'Professional roles, delivery responsibilities, impact and career timeline', keywords:'experience work job career architect servicenow ltimindtree metrics outcomes engagement impact'},
  {id:'skills', label:'Technical skills', description:'Cloud, automation, AIOps, ITSM and security toolkit', keywords:'skills technical expertise technology devops cloud programming'},
  {id:'certifications', label:'Certifications & recognition', description:'Credentials, awards and accomplishments', keywords:'certifications credentials awards recognition gcp'},
  {id:'about', label:'About', description:'Delivery, architecture and operations approach', keywords:'about overview profile'},
  {id:'education', label:'Education', description:'Academic background and ongoing postgraduate study', keywords:'education degree mca bsc university college manipal kakinada'},
  {id:'assistant', label:'Ask Abhinay', description:'Portfolio chat and simulated terminal workspace', keywords:'ask assistant chat gemini help ai terminal shell cli commands'},
  {id:'contact', label:'Contact', description:'Public contact links and recruiter profile', keywords:'contact email github linkedin recruiter'},
]
const ids = new Set(PORTFOLIO_SECTIONS.map(s=>s.id).concat('recruiter-profile','archforge','agenthiveq','modelfluxq','atlas'))
const aliases = Object.freeze({
  home:'top', top:'top', work:'projects', projects:'projects', atlas:'atlas', agenthiveq:'agenthiveq', modelfluxq:'modelfluxq', archforge:'archforge', 'arch-forge':'archforge', diagrammint:'archforge', 'diagram-mint':'archforge', lab:'atlas-lab', 'atlas-lab':'atlas-lab',
  architecture:'architecture', playground:'playground', experience:'career', career:'career', skills:'skills',
  certifications:'certifications', certs:'certifications',
  about:'about', education:'education', terminal:'assistant', ask:'assistant', assistant:'assistant', contact:'contact',
})
export function resolveSection(name) {
  const key=String(name||'').trim().toLowerCase().replace(/^#/,'')
  return Object.prototype.hasOwnProperty.call(aliases,key) ? aliases[key] : null
}
export function navigatePortfolio(id) {
  if(id==='experience')id='career'
  if(!ids.has(id))return false
  const product={'archforge':'architecture-builder','agenthiveq':'agenthiveq','modelfluxq':'modelfluxq','atlas':'atlas','atlas-lab':'atlas','architecture':'atlas','playground':'atlas'}[id]
  if(product)window.dispatchEvent(new CustomEvent('portfolio:select-project',{detail:product}))
  const targetId=['archforge','agenthiveq','modelfluxq','atlas'].includes(id)?'projects':id
  const url=new URL(window.location.href)
  url.hash=id
  if(url.href!==window.location.href)window.history.pushState(null,'',url)
  const focusTarget=()=>{
    const target=document.getElementById(targetId);if(!target)return false
    const temporary=!target.hasAttribute('tabindex')
    if(temporary){target.setAttribute('tabindex','-1');target.addEventListener('blur',()=>target.removeAttribute('tabindex'),{once:true})}
    target.focus({preventScroll:true})
    const paused=document.documentElement.dataset.motion==='paused'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({behavior:paused?'instant':'smooth',block:'start'})
    return true
  }
  if(!focusTarget()){
    if(!product||!document.getElementById('projects'))return false
    requestAnimationFrame(()=>requestAnimationFrame(focusTarget))
  }
  return true
}
