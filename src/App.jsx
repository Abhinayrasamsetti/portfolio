import {useState,useEffect,useRef} from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Certifications from './components/Certifications.jsx'
import Education from './components/Education.jsx'
import Footer from './components/Footer.jsx'
import Recruiter from './components/Recruiter.jsx'
import CareerDashboard from './components/CareerDashboard.jsx'
import PortfolioAssistant from './components/PortfolioAssistant.jsx'
import CommandPalette from './components/CommandPalette.jsx'
import './recruiter.css'
import './portfolio-motion.css'
import usePortfolioMotion from './usePortfolioMotion.js'

const themeKey='portfolio-theme'
const motionKey='portfolio-motion-paused'
const reducedMotion=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false
function initialPause(){try{return localStorage.getItem(motionKey)==='true'}catch{return false}}
const systemTheme=()=>window.matchMedia?.('(prefers-color-scheme: dark)').matches?'dark':'light'
function initialTheme(){
  try {const t=localStorage.getItem(themeKey);if(t==='dark'||t==='light')return t}catch{}
  return systemTheme()
}
function initialView(){return new URLSearchParams(window.location.search).get('view')==='recruiter'}
export default function App() {
  const [theme,setTheme]=useState(initialTheme)
  const [palette,setPalette]=useState('original')
  const [recruiter,setRecruiter]=useState(initialView)
  const [pauseMotion,setPauseMotion]=useState(initialPause)
  const [reduceMotion,setReduceMotion]=useState(reducedMotion)
  const motionPaused=pauseMotion||reduceMotion
  const shown=useRef(false)
  const themeTimer=useRef(null)
  usePortfolioMotion(motionPaused,recruiter)
  useEffect(()=>()=>{clearTimeout(themeTimer.current);delete document.documentElement.dataset.themeTransition},[])
  useEffect(()=>{
    document.documentElement.dataset.theme=theme
    document.documentElement.style.colorScheme=theme
  },[theme])
  useEffect(()=>{document.documentElement.dataset.palette=palette},[palette])
  useEffect(()=>{
    // Browser back/forward cache can restore an old document without remount.
    // A fresh open or restored document must start with the original palette.
    const resetPalette=event=>{if(event.persisted)setPalette('original')}
    window.addEventListener('pageshow',resetPalette)
    return()=>window.removeEventListener('pageshow',resetPalette)
  },[])
  useEffect(()=>{
    document.documentElement.dataset.motion=motionPaused?'paused':'active'
  },[motionPaused])
  useEffect(()=>{
    const media=window.matchMedia?.('(prefers-reduced-motion: reduce)');if(!media)return
    const update=()=>setReduceMotion(media.matches)
    media.addEventListener?.('change',update)
    return()=>media.removeEventListener?.('change',update)
  },[])
  useEffect(()=>{
    const onChange=()=>setRecruiter(initialView())
    window.addEventListener('popstate',onChange)
    return()=>window.removeEventListener('popstate',onChange)
  },[])
  useEffect(()=>{
    if(shown.current){
      window.scrollTo({top:0,behavior:'instant'})
      if(recruiter)document.getElementById('recruiter-profile')?.focus({preventScroll:true})
      else document.getElementById('top')?.focus({preventScroll:true})
    }
    shown.current=true
  },[recruiter])
  function toggleTheme(){
    if(!motionPaused){
      clearTimeout(themeTimer.current)
      document.documentElement.dataset.themeTransition='true'
      themeTimer.current=setTimeout(()=>{delete document.documentElement.dataset.themeTransition},330)
    }
    const next=theme==='dark'?'light':'dark'
    setTheme(next)
    try{localStorage.setItem(themeKey,next)}catch{}
  }
  function changePalette(next){
    if(next!=='original'&&next!=='monochrome')return
    setPalette(next)
  }
  function toggleMotion(){
    if(reduceMotion)return
    const next=!pauseMotion;setPauseMotion(next)
    try{localStorage.setItem(motionKey,String(next))}catch{}
  }
  function changeView(next){
    if(next===recruiter)return
    const url=new URL(window.location.href)
    if(next)url.searchParams.set('view','recruiter');else url.searchParams.delete('view')
    url.hash=''
    window.history.pushState(null,'',url)
    setRecruiter(next)
  }
  return (
    <>
      <a className="skip-link" href={recruiter?'#recruiter-profile':'#projects'}>Skip to content</a>
      <Nav theme={theme} onTheme={toggleTheme} recruiter={recruiter} onRecruiter={()=>changeView(!recruiter)}/>
      {recruiter ? <Recruiter onReturn={()=>changeView(false)}/> : <>
      <Hero onRecruiter={()=>changeView(true)} motionPaused={motionPaused} motionDisabled={reduceMotion} onMotionToggle={toggleMotion}/>
      <main>
        <Projects/>
        <CareerDashboard/>
        <Skills/>
        <Certifications/>
        <About/>
        <Education/>
        <PortfolioAssistant motionPaused={motionPaused}/>
      </main>
      </>}
      <Footer palette={palette} onPalette={changePalette} recruiter={recruiter} onRecruiter={()=>changeView(true)}/>
      <CommandPalette recruiter={recruiter} onViewChange={changeView} onThemeToggle={toggleTheme} onMotionToggle={toggleMotion} motionPaused={motionPaused} motionDisabled={reduceMotion}/>
    </>
  )
}
