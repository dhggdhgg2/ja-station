/* 앱 화면을 저장해 두고 인터넷 없이 연다. 소리 파일은 화면 쪽(pwa.js)이 'ja-au'에 따로 저장한다 */
const VER='a7764a3e',C='ja-app-'+VER,REST=['manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
/* 옮겨진 주소로 받은 응답은 그대로 저장하면 사파리가 화면으로 쓰지 않으므로 새 응답으로 바꿔 담는다 */
const put=async(c,u)=>{const r=await fetch(new Request(u,{cache:'reload'}));if(!r.ok)throw Error(u);await c.put(u,r.redirected?new Response(await r.blob(),{headers:r.headers}):r)};
addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await put(c,'./');await Promise.allSettled(REST.map(u=>put(c,u)))})));
/* clients.claim()은 쓰지 않는다. 화면이 다시 열리는 동안 사파리 엔진에서 끝나지 않고 멈추는 일이 있었다. 처음 연 화면은 다음에 열 때부터 저장본을 쓴다 */
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ja-app-')&&n!==C).map(n=>caches.delete(n))))));
addEventListener('message',e=>{if(e.data==='skip')skipWaiting()});
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),b=new URL('./',location).pathname;if(r.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(b))return;const f=u.pathname.slice(b.length);
 const k=r.mode==='navigate'?(f===''||f==='index.html'?'./':null):REST.includes(f)?f:null;
 if(k)e.respondWith(caches.open(C).then(c=>c.match(k)).then(h=>h||fetch(r)))});
