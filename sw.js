/* オフラインでも開けるようにする（いつも最新版を先に取りに行き、つながらないときだけ保存したものを使う） */
const C='games-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 e.respondWith((async()=>{try{const res=await fetch(r,r.mode==='navigate'?{cache:'no-cache'}:{});if(res&&res.ok&&res.type==='basic'){const c=await caches.open(C);c.put(r,res.clone())}return res}
  catch(err){const hit=await caches.match(r,{ignoreSearch:true});if(hit)return hit;if(r.mode==='navigate'){return new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#120d14;color:#f3e9d2;font-family:sans-serif;padding:40px;text-align:center"><h2>ネットにつながっていません</h2><p>一度開いたことのあるゲームは、つながっていなくても遊べます。<br>つながったら、もう一度開いてください。</p></body>',{headers:{'Content-Type':'text/html; charset=utf-8'}})}throw err}})())});
