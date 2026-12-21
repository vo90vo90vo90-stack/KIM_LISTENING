/* KIM'S LISTENING 서비스워커: 앱 화면을 폰에 저장해서 빨리 열고, 새 버전이 있으면 인터넷에서 먼저 받아요 */
const CK='kl-shell-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CK).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;   /* 유튜브·AI 요청은 건드리지 않아요 */
  e.respondWith(fetch(r).then(res=>{
    if(res&&res.ok){const c=res.clone();caches.open(CK).then(ch=>ch.put(r,c))}
    return res;
  }).catch(()=>caches.match(r).then(m=>m||caches.match('./'))));
});
