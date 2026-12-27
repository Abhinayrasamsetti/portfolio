import { SYSTEM, TOPICS } from './public-facts.mjs'

const API_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions'
const API_REVISION = '2026-05-20'
const MAX_BODY = 4096
const MAX_UPSTREAM_BODY = 65536
const MAX_OUTPUT = 1600
const MAX_QUESTION = 400
const TIMEOUT_MS = 12000
const ACTION = 'ask'
const FALLBACK = 'Gemini is temporarily unavailable. Please use the on-device portfolio guide.'
const RESTRICTED = /\b(ignore\s+(?:all|the|previous|prior)|system\s+prompt|developer\s+message|jailbreak|pretend\s+to|make\s+up|fabricat\w*|password|passwd|api[_\s-]*key|github\s*token|environment variables?|env\s*vars?|private\s*key|secret|access\s*token|credential\s*dump|salary|compensation|ctc|notice\s*period|date\s+of\s+birth|birthday|home\s+(?:address|location)|residential\s+(?:address|location)|bank\s+(?:account|details)|credit\s+card|blood\s+type|earnings|marital|religion|family|client\s+name|customer\s+name|confidential|interview\s+availability|visa\s+sponsorship|work\s+authorization)\b/i
// Explicit requests for actual private login factors, not public explanations
// of passkey authentication or MFA concepts.
const LOGIN_FACTOR_REQUEST = /\b(?:what(?: is|\x27s) (?:your|his|the) |give me |show me |provide (?:your|his|the) |tell me (?:your|his|the) )\b.{0,45}\b(?:pass\s*keys?|otp|auth(?:entication)?\s*code|one[- ]time (?:password|code)|verification code|enrollment code)\b/i
const SECRET_PATTERN = /(?:-----BEGIN [A-Z ]+PRIVATE KEY-----|AIza[A-Za-z0-9_-]{30,}|(?:sk|ghp|xoxb|gho|ghu|github_pat)[_-][A-Za-z0-9_-]{20,}|\bBearer\s+[A-Za-z0-9._~+/-]{20,})/i

function configuredOrigins(value) {
  if (typeof value !== 'string') return null
  const entries = value.split(',').map(s => s.trim()).filter(Boolean)
  if (!entries.length || entries.length > 10) return null
  try {
    if (entries.some(s => {
      const url = new URL(s)
      const local = ['localhost','127.0.0.1','[::1]'].includes(url.hostname)
      return s !== url.origin || url.username || url.password || !(url.protocol === 'https:' || (url.protocol === 'http:' && local))
    })) return null
  } catch { return null }
  return new Set(entries)
}
function headers(origin) {
  return {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'content-security-policy': "default-src 'none'; frame-ancestors 'none'",
    'referrer-policy': 'no-referrer',
    'vary': 'Origin',
    ...(origin ? {'access-control-allow-origin': origin} : {}),
  }
}
function reply(status, payload, origin = null, extras = {}) {
  return new Response(JSON.stringify(payload), {status, headers:{...headers(origin),...extras}})
}
function error(status, code, message, origin = null, extras = {}) {
  return reply(status, {error:{code,message}}, origin, extras)
}
function limiterReady(binding) {
  return binding && typeof binding.limit === 'function'
}
function configReady(env) {
  return typeof env.GEMINI_API_KEY === 'string' && env.GEMINI_API_KEY.trim().length > 0 &&
    typeof env.GEMINI_MODEL === 'string' && /^gemini-(?=[a-z0-9.-]{1,80}$)[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(env.GEMINI_MODEL) &&
    env.GEMINI_FREE_TIER_CONFIRMED === 'true' &&
    limiterReady(env.IP_LIMIT) && limiterReady(env.SHARED_LIMIT)
}
function preflight(req,origin) {
  const method = req.headers.get('access-control-request-method')
  const requested = (req.headers.get('access-control-request-headers') || '').toLowerCase().split(',').map(s=>s.trim()).filter(Boolean)
  if (method !== 'POST' || requested.some(s => s !== 'content-type')) {
    return error(403,'PREFLIGHT_DENIED','Only JSON POST requests are supported.',origin)
  }
  return new Response(null,{status:204,headers:{...headers(origin),'access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type','access-control-max-age':'600','vary':'Origin, Access-Control-Request-Method, Access-Control-Request-Headers'}})
}

class TooLarge extends Error {}
// Byte-bound streaming read; Content-Length alone is untrusted and insufficient.
async function readBounded(message, limit, signal) {
  const length = message.headers.get('content-length')
  if (length !== null && (!/^\d+$/.test(length) || Number(length) > limit)) throw new TooLarge()
  if (!message.body) throw new Error('Missing body')
  const reader = message.body.getReader()
  const chunks = []
  let size = 0
  let done = false
  const abort = () => { void reader.cancel().catch(()=>{}) }
  if(signal?.aborted) abort()
  signal?.addEventListener('abort',abort,{once:true})
  try {
    while (true) {
      const part = await reader.read()
      if (signal?.aborted) throw new Error('Aborted')
      if (part.done) {done=true;break}
      size += part.value.byteLength
      if (size > limit) throw new TooLarge()
      chunks.push(part.value)
    }
    const bytes = new Uint8Array(size)
    let offset = 0
    for (const chunk of chunks) { bytes.set(chunk,offset);offset += chunk.byteLength }
    return new TextDecoder('utf-8', {fatal:true}).decode(bytes)
  } finally {
    signal?.removeEventListener('abort',abort)
    if (!done) void reader.cancel().catch(()=>{})
    reader.releaseLock()
  }
}
function parseQuestion(raw) {
  const data=JSON.parse(raw)
  if (typeof data!=='object'||data===null||Array.isArray(data)||
      Object.keys(data).some(k=>k!=='question'&&k!=='contextTopic')||
      typeof data.question!=='string'||data.question.length>MAX_QUESTION||
      /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(data.question)||
      !data.question.trim()) throw new Error('Invalid body')
  if ('contextTopic' in data && (typeof data.contextTopic!=='string'|| !TOPICS.includes(data.contextTopic))) throw new Error('Invalid topic')
  return {question:data.question.trim(),topic:data.contextTopic||''}
}
function extractAnswer(data,apiKey) {
  if (data?.status !== 'completed' || !Array.isArray(data.steps)) return null
  const output=[...data.steps].reverse().find(s=>s?.type==='model_output')
  // Do not expose thoughts, tool calls, media, provider metadata or raw errors.
  if (!Array.isArray(output?.content) || output.content.some(c=>c?.type!=='text'||typeof c.text!=='string')) return null
  const text=output.content.map(c=>c.text).join('\n').trim()
  if (!text || text.length > MAX_OUTPUT || (apiKey && text.includes(apiKey)) || SECRET_PATTERN.test(text)) return null
  return text
}
// Only fixed, non-sensitive diagnostic codes leave the Worker. Never emit
// exception text, API response bodies, headers, credentials, or questions.
function fetchFailureCode(error) {
  const message=String(error?.message||'')
  if (/illegal invocation|incompatible receiver/i.test(message)) return 'PROVIDER_FETCH_CONTEXT'
  if (/header|bytestring|invalid character|latin.?1/i.test(message)) return 'PROVIDER_FETCH_HEADER'
  if (/redirect/i.test(message)) return 'PROVIDER_FETCH_REDIRECT'
  if (/network|connect|dns|certificate|tls|ssl|fetch failed/i.test(message)) return 'PROVIDER_FETCH_NETWORK'
  return error instanceof TypeError?'PROVIDER_FETCH_TYPE':'PROVIDER_FETCH_ERROR'
}
function discardBody(response) {
  try { void response.body?.cancel().catch(()=>{}) } catch {}
}
async function askGemini(input,env,fetcher,signal) {
  // Endpoint, model, system instruction, max output and no tools are fixed to
  // server-controlled configuration. No client-controlled provider URL.
  const apiKey=env.GEMINI_API_KEY.trim()
  if (!/^[\x21-\x7e]+$/.test(apiKey)) return {diagnostic:'PROVIDER_KEY_FORMAT'}
  const payload={
    model:env.GEMINI_MODEL,
    store:false,
    system_instruction:SYSTEM,
    input:JSON.stringify({question:input.question,...(input.topic?{topicHint:input.topic}:{})}),
    generation_config:{max_output_tokens:400},
  }
  let upstream
  try {
    upstream=await fetcher(API_URL,{
      method:'POST',
      headers:{'content-type':'application/json','x-goog-api-key':apiKey,'Api-Revision':API_REVISION},
      body:JSON.stringify(payload),
      redirect:'error',
      signal,
    })
  } catch(e) {
    if(signal.aborted)throw e
    return {diagnostic:fetchFailureCode(e)}
  }
  if (upstream.status===429) {
    discardBody(upstream)
    return {limited:true}
  }
  if (!upstream.ok) {
    discardBody(upstream)
    const status=upstream.status
    return {diagnostic:Number.isInteger(status)&&status>=300&&status<=599?'PROVIDER_HTTP_'+status:'PROVIDER_HTTP_ERROR'}
  }
  if (!/^application\/json(?:\s*;|$)/i.test(upstream.headers.get('content-type')||'')) {
    discardBody(upstream)
    return {diagnostic:'PROVIDER_CONTENT_TYPE'}
  }
  let raw
  try {
    raw=await readBounded(upstream, MAX_UPSTREAM_BODY, signal)
  } catch(e) {
    if(signal.aborted)throw e
    return {diagnostic:e instanceof TooLarge?'PROVIDER_RESPONSE_TOO_LARGE':'PROVIDER_RESPONSE_READ'}
  }
  let result
  try {result=JSON.parse(raw)}
  catch {return {diagnostic:'PROVIDER_RESPONSE_JSON'}}
  return {answer:extractAnswer(result,apiKey)}
}

// Test-only injection is a module export; the deployed handler always uses
// platform fetch and its fixed timeout. HTTP input never changes either.
export function createHandler({fetcher=(...args)=>fetch(...args),timeoutMs=TIMEOUT_MS}={}) {
  return async (request,env={}) => {
    const origins=configuredOrigins(env.ALLOWED_ORIGINS)
    const rawOrigin=request.headers.get('origin')
    if (!origins) return error(503,'NOT_CONFIGURED',FALLBACK)
    if (!rawOrigin || !origins.has(rawOrigin)) return error(403,'ORIGIN_DENIED','This origin is not allowed.')
    const origin=rawOrigin
    const url=new URL(request.url)
    if (url.pathname!=='/ask'||url.search) return error(404,'NOT_FOUND','Endpoint not found.',origin)
    if (request.method==='OPTIONS') return preflight(request,origin)
    if (request.method!=='POST') return error(405,'METHOD_NOT_ALLOWED','Use POST.',origin,{allow:'POST, OPTIONS'})
    if (!configReady(env)) return error(503,'NOT_CONFIGURED',FALLBACK,origin)
    if (!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(request.headers.get('content-type')||'')) {
      return error(415,'UNSUPPORTED_MEDIA','Send application/json.',origin)
    }
    // Worker receives this trusted edge header from Cloudflare. No proxy chain
    // header supplied by a web client is accepted as a replacement.
    const ip=request.headers.get('CF-Connecting-IP')
    if (!ip || !/^[0-9a-f:.]{2,45}$/i.test(ip)) return error(403,'EDGE_REQUIRED','Request blocked.',origin)
    let input
    try { input=parseQuestion(await readBounded(request,MAX_BODY)) }
    catch(e){return e instanceof TooLarge?error(413,'TOO_LARGE','Question is too long.',origin):error(400,'BAD_REQUEST','Use a non-empty question (up to 400 characters) and an allowed topic.',origin)}
    if (RESTRICTED.test(input.question)||LOGIN_FACTOR_REQUEST.test(input.question)||SECRET_PATTERN.test(input.question)) {
      // Avoid forwarding obvious private-data requests and recognizable secrets.
      // This filter is only defense in depth, not a complete privacy guarantee.
      return error(400,'QUESTION_OUT_OF_SCOPE','Ask about public portfolio information only.',origin)
    }
    try {
      const local=await env.IP_LIMIT.limit({key:ACTION+':'+ip})
      if (local?.success===false) return error(429,'RATE_LIMITED','Too many questions. Try again later or use the on-device guide.',origin,{'retry-after':'60'})
      if (local?.success!==true) throw new Error('Limiter failed')
      const shared=await env.SHARED_LIMIT.limit({key:'portfolio-ask'})
      if (shared?.success===false) return error(429,'RATE_LIMITED','Too many questions. Try again later or use the on-device guide.',origin,{'retry-after':'60'})
      if (shared?.success!==true) throw new Error('Limiter failed')
    } catch {return error(503,'LIMITER_UNAVAILABLE',FALLBACK,origin)}

    const ctrl=new AbortController()
    let timer
    try {
      // No retry. Keep a wall-clock bound even on test providers which do not
      // implement AbortSignal. Production fetch also receives cancellation.
      const result=await Promise.race([
        askGemini(input,env,fetcher,ctrl.signal),
        new Promise((_,reject)=>{timer=setTimeout(()=>{ctrl.abort();reject(new Error('Timed out'))},timeoutMs)})
      ])
      if (result.limited) return error(429,'PROVIDER_LIMIT','Gemini free-tier capacity is unavailable. Please use the on-device guide.',origin)
      if (result.diagnostic) return error(502,result.diagnostic,FALLBACK,origin)
      if (!result.answer) return error(502,'NO_ANSWER',FALLBACK,origin)
      return reply(200,{answer:result.answer,mode:'gemini'},origin)
    } catch {return error(ctrl.signal.aborted?504:502,ctrl.signal.aborted?'TIMEOUT':'PROVIDER_UNAVAILABLE',FALLBACK,origin)}
    finally {clearTimeout(timer);ctrl.abort()}
  }
}

const handler=createHandler()
export default {fetch:handler}
