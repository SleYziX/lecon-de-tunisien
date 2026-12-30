"""Fabrique lecon-de-tunisien.html : l'application entière, polices comprises, en un seul fichier."""
import re,base64,urllib.request,pathlib
d=pathlib.Path(__file__).parent;s=(d/'index.html').read_text()
get=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36'})).read()
link=re.search(r'<link rel="stylesheet" href="([^"]+)">',s);css=get(link[1]).decode()
out='';seen={}
for name,face in re.findall(r'/\* ([\w-]+) \*/\s*(@font-face {.*?})',css,re.S):
    if name not in('latin','latin-ext','arabic'):continue
    u=re.search(r'url\((.*?)\)',face)[1];seen.setdefault(u,base64.b64encode(get(u)).decode())
    out+=face.replace(u,'data:font/woff2;base64,'+seen[u])
s=s.replace(link[0],'<style>'+out+'</style>').replace('<script src="contenu.js"></script>','<script>'+(d/'contenu.js').read_text()+'</script>')
assert 'https://fonts' not in s
(d/'lecon-de-tunisien.html').write_text(s);print(len(seen),'polices',len(s)//1024,'Ko')
