import {useEffect,useState} from 'react'
import {careerTenure,worldTime} from './experienceTime.js'
import './experience-clock.css'

export default function ExperienceClock(){
  const [now,setNow]=useState(Date.now)
  useEffect(()=>{
    const update=()=>setNow(Date.now())
    const timer=setInterval(update,1000)
    document.addEventListener('visibilitychange',update)
    return()=>{clearInterval(timer);document.removeEventListener('visibilitychange',update)}
  },[])
  const tenure=careerTenure(now), clocks=worldTime(now)
  const units=[[tenure.years,'yrs'],[tenure.months,'mo'],[tenure.days,'days'],[tenure.hours,'hrs']]
  return <section className="career-live" aria-label="Live professional experience and world clocks">
    <div className="career-live-tenure">
      <div className="career-live-label">PROFESSIONAL EXPERIENCE <span className="portfolio-live-badge"><i className="portfolio-live-dot" aria-hidden="true"/>LIVE</span></div>
      <div className="career-live-count" aria-label={`${tenure.years} years, ${tenure.months} months, ${tenure.days} days, ${tenure.hours} hours`}>{units.map(([n,label])=><div key={label}><strong>{n}</strong><small>{label}</small></div>)}</div>
      <small className="career-live-since">Since 27 Sep 2023 · 09:00 IST</small>
    </div>
    {[['india','INDIA','IST · UTC+05:30'],['tokyo','TOKYO, JAPAN','JST · UTC+09:00']].map(([id,city,zone])=><div className="career-live-clock" key={id}>
      <div className="career-live-label">{city}<span>{zone}</span></div>
      <time dateTime={new Date(now).toISOString()}>{clocks[id].time}</time>
      <small className="career-live-since">{clocks[id].date}</small>
    </div>)}
  </section>
}
