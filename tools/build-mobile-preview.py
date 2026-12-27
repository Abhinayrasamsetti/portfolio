from pathlib import Path
import tempfile
import base64,json,mimetypes,re
root=Path('dist')
html=(root/'index.html').read_text()
script_match=re.search(r'<script type="module" crossorigin src="/portfolio/([^"]+)"></script>',html)
css_match=re.search(r'<link rel="stylesheet" crossorigin href="/portfolio/([^"]+)">',html)
assert script_match and css_match
js=(root/script_match[1]).read_text()
css=(root/css_match[1]).read_text()
def data_uri(p):
 mime=mimetypes.guess_type(p.name)[0] or 'application/octet-stream'
 return 'data:'+mime+';base64,'+base64.b64encode(p.read_bytes()).decode()
for p in (root/'fonts').glob('*.woff2'):
 css=css.replace('/portfolio/fonts/'+p.name,data_uri(p))
assets={}
for parent in ('assistant-character',):
 for p in (root/parent).rglob('*'):
  if p.is_file() and p.suffix in {'.png','.webp','.svg','.jpg'}:
   assets[str(p.relative_to(root))]=[mimetypes.guess_type(p.name)[0],base64.b64encode(p.read_bytes()).decode()]
logo=root/'projects'/'diagrammint-logo.svg'
assets['projects/diagrammint-logo.svg']=['image/svg+xml',base64.b64encode(logo.read_bytes()).decode()]
p=(Path(tempfile.gettempdir())/'archforge-portfolio-offline.html')
assets['archforge-preview/standalone.html']=['text/html',base64.b64encode(p.read_bytes()).decode()]
startup='window.__PORTFOLIO_STANDALONE__=true;window.__PORTFOLIO_ASSETS__={};for(const [name,[type,code]] of Object.entries('+json.dumps(assets,separators=(',',':'))+')){const bytes=Uint8Array.from(atob(code),c=>c.charCodeAt(0));window.__PORTFOLIO_ASSETS__[name]=URL.createObjectURL(new Blob([bytes],{type}));}'
html=html.replace('/portfolio/favicon.svg',data_uri(root/'favicon.svg'))
html=html.replace(css_match[0],'<style>'+css+'</style>')
html=html.replace(script_match[0],'<script>'+startup+'</script>\n<script type="module">'+re.sub(r'</script',r'<\\/script',js,flags=re.I)+'</script>')
out=Path('Abhinay-Portfolio-Mobile-Preview.html')
out.write_text(html)
assert out.stat().st_size < 5*1024*1024
print('Mobile HTML size:',out.stat().st_size,'embedded assets:',len(assets))
