// Generado por tools/build-web.mjs: no editar a mano.
const VERSION="vonmate-8ad773bb410d";
const FILES=["./","chess.js","cursos/alien.json","cursos/carokann.json","cursos/escocesa.json","cursos/espanola.json","cursos/gambitodama.json","cursos/italiana.json","cursos/londres.json","cursos/siciliana.json","fonts/archivo-latin-400-normal.woff2","fonts/archivo-latin-600-normal.woff2","fonts/archivo-latin-700-normal.woff2","fonts/cormorant-garamond-latin-500-italic.woff2","fonts/cormorant-garamond-latin-600-italic.woff2","fonts/cormorant-garamond-latin-600-normal.woff2","fonts/fonts.css","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","index.html","manifest.webmanifest","sf17.js","sf17.wasm","stockfish.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res}))));
});
