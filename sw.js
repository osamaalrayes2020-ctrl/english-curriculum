const C='cur-v85';
const FILES=[
"gen.js",
"icon-192.png",
"icon-512.png",
"index.html",
"lesson1.js",
"lesson10.js",
"lesson100.js",
"lesson101.js",
"lesson11.js",
"lesson12.js",
"lesson13.js",
"lesson14.js",
"lesson15.js",
"lesson16.js",
"lesson17.js",
"lesson18.js",
"lesson19.js",
"lesson2.js",
"lesson20.js",
"lesson21.js",
"lesson22.js",
"lesson23.js",
"lesson24.js",
"lesson25.js",
"lesson26.js",
"lesson27.js",
"lesson28.js",
"lesson29.js",
"lesson3.js",
"lesson30.js",
"lesson31.js",
"lesson32.js",
"lesson33.js",
"lesson34.js",
"lesson35.js",
"lesson36.js",
"lesson37.js",
"lesson38.js",
"lesson39.js",
"lesson4.js",
"lesson40.js",
"lesson41.js",
"lesson42.js",
"lesson43.js",
"lesson44.js",
"lesson45.js",
"lesson46.js",
"lesson47.js",
"lesson48.js",
"lesson49.js",
"lesson5.js",
"lesson50.js",
"lesson51.js",
"lesson52.js",
"lesson53.js",
"lesson54.js",
"lesson55.js",
"lesson56.js",
"lesson57.js",
"lesson58.js",
"lesson59.js",
"lesson6.js",
"lesson60.js",
"lesson61.js",
"lesson62.js",
"lesson63.js",
"lesson64.js",
"lesson65.js",
"lesson66.js",
"lesson67.js",
"lesson68.js",
"lesson69.js",
"lesson7.js",
"lesson70.js",
"lesson71.js",
"lesson72.js",
"lesson73.js",
"lesson74.js",
"lesson75.js",
"lesson76.js",
"lesson77.js",
"lesson78.js",
"lesson79.js",
"lesson8.js",
"lesson80.js",
"lesson81.js",
"lesson82.js",
"lesson83.js",
"lesson84.js",
"lesson85.js",
"lesson86.js",
"lesson87.js",
"lesson88.js",
"lesson89.js",
"lesson9.js",
"lesson90.js",
"lesson91.js",
"lesson92.js",
"lesson93.js",
"lesson94.js",
"lesson95.js",
"lesson96.js",
"lesson97.js",
"lesson98.js",
"lesson99.js",
"manifest.json"
];
const AUDIO_CACHE='cur-audio-v1';
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);for(const f of FILES){const r=await fetch(f,{cache:'reload'});if(!r.ok)throw new Error('precache '+f);await c.put(f,r)}await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('cur-')&&k!==C&&k!==AUDIO_CACHE).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin)return;
 e.respondWith((async()=>{
  const isAudio=u.pathname.indexOf('/audio/')>-1;
  if(isAudio){
   const ac=await caches.open(AUDIO_CACHE);
   const hit=await ac.match(u.href);
   if(hit)return hit;
   const r=await fetch(new Request(u.href,{credentials:'same-origin'}));
   if(r.ok&&r.status===200)await ac.put(u.href,r.clone());
   return r;
  }
  const hit=await caches.match(e.request);
  if(hit)return hit;
  return fetch(e.request);
 })());
});
