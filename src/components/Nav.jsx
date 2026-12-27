import { useState, useEffect } from 'react'
const links = [['Work','#projects'],['Lab','#atlas-lab'],['Architecture','#architecture'],['Experience','#experience'],['Career','#career'],['Ask Abhinay','#assistant']]
function ThemeIcon({dark}){
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">{dark?<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>:<path d="M20.5 14.6A9.1 9.1 0 0 1 9.4 3.5a9.1 9.1 0 1 0 11.1 11.1Z"/>}</svg>
}
export default function Nav({theme,onTheme,recruiter,onRecruiter}) {
  const [open,setOpen]=useState(false)
  useEffect(()=>{const cb=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',cb);return()=>window.removeEventListener('keydown',cb)},[])
  useEffect(()=>setOpen(false),[recruiter])
  const menuLinks=recruiter?[['Profile','#recruiter-profile'],['Contact','#contact']]:links
  return <nav className="nav" aria-label="Main navigation">
    <div className="wrap nav-inner">
      <a href="#top" className="nav-brand" aria-label="Abhinay, home" onClick={recruiter?e=>{e.preventDefault();onRecruiter()}:undefined}><span className="brand-mark">A<span>.</span></span><span>abhinay<span className="brand-accent">.dev</span><small>ENGINEER / ARCHITECT</small></span></a>
      <div className={'nav-links '+(open?'open':'')} id="navigation">
        {menuLinks.map(([l,h])=><a key={h} href={h} onClick={()=>setOpen(false)}>{l}</a>)}
        {!recruiter&&<>
          <a className="nav-mobile-only" href="#playground" onClick={()=>setOpen(false)}>Architecture playground</a>
          <a className="nav-mobile-only" href="#skills" onClick={()=>setOpen(false)}>Expertise</a>
          <a href="#contact" onClick={()=>setOpen(false)}>Contact</a>
        </>}
      </div>
      <div className="nav-tools">
        <button type="button" className="command-palette-trigger" onClick={()=>window.dispatchEvent(new CustomEvent('portfolio:open-command-palette'))} aria-label="Open command palette (Control or Command K)" title="Open command palette (Ctrl/Command + K)"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><kbd>Ctrl K</kbd></button>
        <button className="theme-toggle" type="button" onClick={onTheme} aria-label={theme==='dark'?'Switch to light theme':'Switch to dark theme'} title={theme==='dark'?'Light theme':'Dark theme'}><ThemeIcon dark={theme==='dark'}/></button>
        <button className="recruiter-toggle" type="button" aria-pressed={recruiter} onClick={onRecruiter}>{recruiter?'Full portfolio':'Recruiter'}<span aria-hidden="true">→</span></button>
        <button className="nav-toggle" onClick={()=>setOpen(v=>!v)} aria-controls="navigation" aria-expanded={open} aria-label={open?'Close menu':'Open menu'}>{open?'×':'☰'}</button>
      </div>
    </div>
  </nav>
}
