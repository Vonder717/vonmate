// Generado por tools/build-web.mjs: no editar a mano.
const VERSION="vonmate-159fce397583";
const FILES=["./","brillantes.json","chess.js","cursos/alien.json","cursos/blackburne.json","cursos/carokann.json","cursos/escocesa.json","cursos/espanola.json","cursos/fegatellonegras.json","cursos/friedliver.json","cursos/gambitodama.json","cursos/italiana.json","cursos/londres.json","cursos/siciliana.json","cursos/traxler.json","fonts/archivo-latin-400-normal.woff2","fonts/archivo-latin-600-normal.woff2","fonts/archivo-latin-700-normal.woff2","fonts/cormorant-garamond-latin-500-italic.woff2","fonts/cormorant-garamond-latin-600-italic.woff2","fonts/cormorant-garamond-latin-600-normal.woff2","fonts/fonts.css","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","index.html","manifest.webmanifest","sf17.js","sf17.wasm","stockfish.js","trampas.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Primero lo guardado; si falta, internet. Al abrir la app sin internet, cualquier dirección de la app muestra index.html.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const nav=e.request.mode==='navigate',opt={ignoreSearch:true,ignoreVary:true};
  e.respondWith(caches.open(VERSION).then(async c=>{
    const r=await c.match(e.request,opt)||(nav&&(await c.match('index.html',opt)||await c.match('./',opt)));
    if(r)return r;
    try{const res=await fetch(e.request);if(res.ok&&!res.redirected)c.put(e.request,res.clone()).catch(()=>{});return res}
    catch(err){const f=nav&&await c.match('index.html',opt);if(f)return f;throw err}
  }));
});
