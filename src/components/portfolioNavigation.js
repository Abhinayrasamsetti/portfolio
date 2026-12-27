/* Local-only destinations. User input never becomes an arbitrary URL. */
export const PORTFOLIO_SECTIONS = [
  {id:'top', label:'Home', description:'Introduction and professional overview', keywords:'whoami hero intro home'},
  {id:'projects', label:'Selected work', description:'Atlas, DiagramMint and enterprise project case studies', keywords:'work portfolio projects case studies'},
  {id:'atlas-lab', label:'Atlas incident lab', description:'Try a simulated incident investigation and recovery', keywords:'atlas lab incident detection recovery scenario simulation'},
  {id:'architecture', label:'Architecture explorer', description:'Understand service components and operational dependencies', keywords:'architecture diagram topology infrastructure design kubernetes'},
  {id:'playground', label:'Architecture playground', description:'Experiment with simulated service dependencies', keywords:'playground simulation dependencies toggle'},
  {id:'experience', label:'Experience', description:'Professional roles, responsibilities and delivery history', keywords:'experience work job career architect servicenow ltimindtree'},
  {id:'career', label:'Career dashboard', description:'Professional impact and career timeline', keywords:'career metrics outcomes engagement impact'},
  {id:'skills', label:'Technical skills', description:'Cloud, automation, AIOps, ITSM and security toolkit', keywords:'skills technical expertise technology devops cloud programming'},
  {id:'certifications', label:'Certifications & recognition', description:'Credentials, awards and accomplishments', keywords:'certifications credentials awards recognition gcp'},
  {id:'about', label:'About', description:'Delivery, architecture and operations approach', keywords:'about overview profile'},
  {id:'education', label:'Education', description:'Academic background and ongoing postgraduate study', keywords:'education degree mca bsc university college manipal kakinada'},
  {id:'assistant', label:'Ask Abhinay', description:'Portfolio chat and simulated terminal workspace', keywords:'ask assistant chat gemini help ai terminal shell cli commands'},
  {id:'contact', label:'Contact', description:'Public contact links and recruiter profile', keywords:'contact email github linkedin recruiter'},
]
const ids = new Set(PORTFOLIO_SECTIONS.map(s=>s.id).concat('recruiter-profile','archforge'))
const aliases = Object.freeze({
  home:'top', top:'top', work:'projects', projects:'projects', atlas:'projects', archforge:'archforge', 'arch-forge':'archforge', diagrammint:'archforge', 'diagram-mint':'archforge', lab:'atlas-lab', 'atlas-lab':'atlas-lab',
  architecture:'architecture', playground:'playground', experience:'experience', career:'career', skills:'skills',
  certifications:'certifications', certs:'certifications',
  about:'about', education:'education', terminal:'assistant', ask:'assistant', assistant:'assistant', contact:'contact',
})
export function resolveSection(name) {
  const key=String(name||'').trim().toLowerCase().replace(/^#/,'')
  return Object.prototype.hasOwnProperty.call(aliases,key) ? aliases[key] : null
}
export function navigatePortfolio(id) {
  if(!ids.has(id))return false
  if(id==='archforge')window.dispatchEvent(new CustomEvent('portfolio:select-project',{detail:'architecture-builder'}))
  const target=document.getElementById(id==='archforge'?'projects':id)
  if(!target)return false
  const url=new URL(window.location.href)
  url.hash=id
  if(url.href!==window.location.href)window.history.pushState(null,'',url)
  // Section focus is intentional for keyboard and screen-reader navigation.
  const temporary=!target.hasAttribute('tabindex')
  if(temporary){
    target.setAttribute('tabindex','-1')
    target.addEventListener('blur',()=>target.removeAttribute('tabindex'),{once:true})
  }
  target.focus({preventScroll:true})
  const paused=document.documentElement.dataset.motion==='paused'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({behavior:paused?'instant':'smooth',block:'start'})
  return true
}
