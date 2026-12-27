// Career tenure is calendar-based in IST, not approximated by 365-day years.
export const CAREER_START_MS = Date.parse('2023-09-27T09:00:00+05:30')
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000
const DAY = 86400000
const HOUR = 3600000
const MINUTE = 60000
const localDate = ms => new Date(ms + IST_OFFSET_MS)
export function careerTenure(now = Date.now()) {
  const elapsed = Math.max(CAREER_START_MS, Number(now))
  const start = localDate(CAREER_START_MS), current = localDate(elapsed)
  let months = Math.max(0, (current.getUTCFullYear() - start.getUTCFullYear()) * 12 + current.getUTCMonth() - start.getUTCMonth())
  const anniversary = n => new Date(Date.UTC(start.getUTCFullYear(),start.getUTCMonth()+n,start.getUTCDate(),start.getUTCHours(),start.getUTCMinutes())).getTime()-IST_OFFSET_MS
  if (anniversary(months) > elapsed) months = Math.max(0,months - 1)
  let rest = elapsed - anniversary(months)
  const days = Math.floor(rest/DAY); rest %= DAY
  const hours = Math.floor(rest/HOUR); rest %= HOUR
  const minutes = Math.floor(rest/MINUTE)
  return {years:Math.floor(months/12),months:months%12,days,hours,minutes}
}
const formatter = (timeZone,options) => new Intl.DateTimeFormat('en-GB',{timeZone,...options})
const times = {
  india: formatter('Asia/Kolkata',{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}),
  tokyo: formatter('Asia/Tokyo',{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}),
}
const dates = {
  india: formatter('Asia/Kolkata',{weekday:'short',day:'2-digit',month:'short'}),
  tokyo: formatter('Asia/Tokyo',{weekday:'short',day:'2-digit',month:'short'}),
}
export function worldTime(now) {
  const date=new Date(now)
  return Object.fromEntries(Object.keys(times).map(city=>[city,{time:times[city].format(date),date:dates[city].format(date)}]))
}
