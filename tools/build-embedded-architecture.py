from pathlib import Path
import tempfile
import re, hashlib, base64,json
site=Path('public/archforge-preview')
doc=(site/'index.html').read_text()
notices='\n\n'.join(p.name+'\n'+'='*len(p.name)+'\n'+p.read_text() for p in [site/'THIRD-PARTY-NOTICES.txt',site/'LICENSE',*sorted((site/'licenses').glob('*'))])
scripts=[]
favicon='data:image/svg+xml;base64,'+base64.b64encode((site/'favicon.svg').read_bytes()).decode()
doc=doc.replace('href="favicon.svg"','href="'+favicon+'"')
def css(m):return '<style>\n'+(site/m[1]).read_text().replace("url('favicon.svg')","url('"+favicon+"')")+'\n</style>'
def js(m):
 v=(site/m[1]).read_text()
 if m[1]=='app.js':
  old="window.open(new URL('THIRD-PARTY-NOTICES.txt',document.baseURI),'_blank','noopener,noreferrer')"
  assert v.count(old)>=1
  v=v.replace(old,"output('Licenses and notices',"+json.dumps(notices)+",'THIRD-PARTY-NOTICES.txt')")
  icons={p.stem:'data:image/png;base64,'+base64.b64encode(p.read_bytes()).decode() for p in (site/'help-icons').glob('*.png')}
  v=v.replace("'help-icons/'+guideSlug50(name)+'.png'","("+json.dumps(icons,separators=(',',':'))+")[guideSlug50(name)]")
  v=v.replace("'diagrammint-logo.svg'",repr('data:image/svg+xml;base64,'+base64.b64encode((site/'diagrammint-logo.svg').read_bytes()).decode()))
 v='\n'+re.sub(r'</script',r'<\\/script',v,flags=re.I)+'\n'
 scripts.append(v)
 return '<script>'+v+'</script>'
doc=re.sub(r'<link rel="stylesheet" href="([^"]+)">',css,doc)
doc=re.sub(r'<script src="([^"]+)"></script>',js,doc)
assert len(scripts)>=4
hashes=' '.join("'sha256-"+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode()+"'" for s in scripts)
doc=doc.replace("script-src 'self';",f"script-src {hashes};")
doc=doc.replace("connect-src 'self' https://api.iconify.design https://commons.wikimedia.org https://upload.wikimedia.org;","connect-src https://api.iconify.design https://commons.wikimedia.org https://upload.wikimedia.org;")
(Path(tempfile.gettempdir())/'archforge-portfolio-offline.html').write_text(doc)
print('Offline editor:',len(doc.encode()))
