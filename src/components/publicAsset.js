// Bundled mobile preview supplies object URLs; normal hosted builds use Vite's base.
export function publicAsset(path) {
  return window.__PORTFOLIO_ASSETS__?.[path] || import.meta.env.BASE_URL+path
}
export function standalonePreview() {
  return window.__PORTFOLIO_STANDALONE__===true || window.location.protocol==='file:'
}
