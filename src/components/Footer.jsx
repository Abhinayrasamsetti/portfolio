import {useEffect,useState} from 'react'
export default function Footer({onRecruiter,recruiter}) {
  const [year,setYear]=useState(()=>new Date().getFullYear())
  useEffect(()=>{
    let timer
    const synchronize=()=>{
      clearTimeout(timer)
      const now=new Date()
      setYear(now.getFullYear())
      const nextYear=new Date(now.getFullYear()+1,0,1)
      timer=setTimeout(synchronize,Math.max(1,Math.min(86400000,nextYear-now+25)))
    }
    synchronize()
    document.addEventListener('visibilitychange',synchronize)
    window.addEventListener('pageshow',synchronize)
    return()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',synchronize);window.removeEventListener('pageshow',synchronize)}
  },[])
  return (
    <footer id="contact" className="footer">
      <div className="wrap">
        <div className="eyebrow" style={{ justifyContent: 'center' }}>CONNECT / CONTACT</div>
        <h2 className="footer-title">Let's build something<br />that stays up.</h2>
        <p className="footer-sub">
          Implementation architecture, Agentic AIOps, cloud platforms, ServiceNow, and DevOps.
          Based in Hyderabad, India — reachable anywhere.
        </p>
        <div className="footer-links">
          <a className="btn btn-primary" href="mailto:rasamsettiabhinay125@gmail.com">rasamsettiabhinay125@gmail.com</a>
          <a className="btn btn-ghost" href="https://www.linkedin.com/in/abhinayrasamsetti" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn btn-ghost" href="https://github.com/Abhinayrasamsetti" target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn btn-ghost" href="tel:+918341698393">+91 83416 98393</a>
          {!recruiter&&<button type="button" className="btn btn-ghost" onClick={onRecruiter}>Recruiter profile</button>}
        </div>
        {!recruiter&&<nav className="footer-nav" aria-label="More portfolio sections"><a href="#skills">Expertise</a><a href="#career">Career dashboard</a><a href="#certifications">Credentials</a><a href="#playground">Architecture playground</a><a href="#assistant">Ask Abhinay · Chat / Terminal</a><a href="#about">About</a><a href="#education">Education</a></nav>}
        <div className="footer-meta">
          © {year} Jagadeeswar Abhinay Rasamsetti · Built with React · Deployed on GitHub Pages
        </div>
      </div>
    </footer>
  )
}
