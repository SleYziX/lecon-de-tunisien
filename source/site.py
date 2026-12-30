"""Fabrique à la racine du dépôt l'application installable (écran d'accueil, hors connexion). Lancer hors-connexion.py avant."""
import pathlib,hashlib,json
d=pathlib.Path(__file__).parent;o=d.parent;s=(d/'lecon-de-tunisien.html').read_text()
head='''<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icone-180.png"><link rel="icon" href="icone-192.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Tunisien"><meta name="theme-color" content="#0f5aa6">
<script>if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js'))</script>
'''
assert s.count('</title>')==1
s=s.replace('</title>','</title>\n'+head);(o/'index.html').write_text(s)
(o/'manifest.webmanifest').write_text(json.dumps({"name":"Leçon de tunisien","short_name":"Tunisien","lang":"fr","start_url":"./","scope":"./","display":"standalone","background_color":"#0f5aa6","theme_color":"#0f5aa6","icons":[{"src":f"icone-{n}.png","sizes":f"{n}x{n}","type":"image/png"}for n in(192,512)]},ensure_ascii=False,indent=1))
v=hashlib.sha256(s.encode()).hexdigest()[:10]
(o/'sw.js').write_text('''// Garde l'application sur l'appareil : elle s'ouvre sans réseau et se met à jour quand il revient.
const V='tunisien-%s',F=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tunisien-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
'''%v)
(o/'.nojekyll').write_text('')
