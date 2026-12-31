// A configured proxy may hold the model credential on the server. The browser
// configuration is a public endpoint URL only, never a Gemini API key.
export const MAX_QUESTION = 400
export const MAX_ANSWER = 3000
export const REQUEST_TIMEOUT_MS = 12000
export function normalizeProxyUrl(raw, isDevelopment = false) {
  if (typeof raw !== 'string' || !raw.trim()) return null
  try {
    const url = new URL(raw.trim())
    const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
    if (url.protocol !== 'https:' && !(isDevelopment && url.protocol === 'http:' && loopback)) return null
    if (url.username || url.password || url.search || url.hash) return null
    if (!url.pathname.endsWith('/ask')) return null
    return url.toString()
  } catch { return null }
}
export const PROXY_URL = normalizeProxyUrl(
  import.meta.env?.VITE_PORTFOLIO_GEMINI_PROXY_URL,
  import.meta.env?.DEV === true,
)
import { TOPICS as ALLOWED_TOPICS } from '../../gemini-proxy/portfolio-knowledge.mjs'
const TOPICS = new Set(ALLOWED_TOPICS)
export async function askGemini(url, question, contextTopic, signal, fetchImplementation = fetch) {
  // Only the current question and known topic ID leave the browser. No prior
  // turns, visitor profile, private files or model key are passed to the proxy.
  if (!url || typeof question !== 'string' || !question.trim() || question.length > MAX_QUESTION) throw new Error('invalid-request')
  const body = { question: question.trim() }
  if (TOPICS.has(contextTopic)) body.contextTopic = contextTopic
  const response = await fetchImplementation(url, {
    method:'POST', headers:{'Content-Type':'application/json', 'Accept':'application/json'},
    body:JSON.stringify(body), signal, credentials:'omit', cache:'no-store',
    redirect:'error', referrerPolicy:'no-referrer',
  })
  if (response.status === 429) throw new Error('rate-limited')
  if (!response.ok) throw new Error('request-failed')
  const mime = response.headers.get('Content-Type') || ''
  const contentLength = response.headers.get('Content-Length')
  if (!/^application\/json(?:;|$)/i.test(mime) || (contentLength && (!/^\d+$/.test(contentLength) || Number(contentLength)>24000))) throw new Error('invalid-response')
  // Cap bytes before JSON parsing, even for responses without Content-Length.
  if (!response.body) throw new Error('invalid-response')
  const reader = response.body.getReader()
  const chunks = []
  let size = 0
  try {
    while (true) {
      const {done, value} = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > 24000) { await reader.cancel(); throw new Error('invalid-response') }
      chunks.push(value)
    }
  } finally {reader.releaseLock()}
  const bytes = new Uint8Array(size)
  let offset = 0
  for (const chunk of chunks) {bytes.set(chunk,offset);offset += chunk.byteLength}
  let data
  try { data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)) } catch { throw new Error('invalid-response') }
  if (!data || data.mode !== 'gemini' || typeof data.answer !== 'string' || !data.answer.trim() || data.answer.trim().length > MAX_ANSWER) throw new Error('invalid-response')
  // The deployed optional Worker may lag the published public facts. Correct
  // only the superseded professional manual-effort reduction claim, not other
  // percentages or any provider behavior.
  return data.answer.trim()
    .replace(/\b60\s*(?:%|percent|per\s+cent)(?:\s*\+)?(?=\s+(?:(?:reported\s+)?manual(?:\s+engineering)?\s+effort\s+reduction|reduction\s+in\s+manual(?:\s+engineering)?\s+effort))/gi,'30%')
    .replace(/(\b(?:manual(?:\s+engineering)?\s+effort\s+reduction\s*(?:of|by|was|is|:)?\s*|reduc(?:ed|ing|tion\s+in)\s+manual(?:\s+engineering)?\s+effort\s+(?:by|of)\s+))60\s*(?:%|percent|per\s+cent)(?:\s*\+)?/gi,(_match,prefix)=>prefix+'30%')
}
