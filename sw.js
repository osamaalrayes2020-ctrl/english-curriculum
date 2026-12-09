/* Curriculum service worker. Cache prefix cur- (scoped: never touches other apps' caches on this origin). */
const PREFIX='cur-';
const C='cur-v13';
const FILES=["gen.js", "icon-192.png", "icon-512.png", "index.html", "lesson1.js", "lesson13.js", "lesson14.js", "lesson15.js", "lesson16.js", "lesson17.js", "lesson18.js", "lesson19.js", "lesson2.js", "lesson20.js", "lesson21.js", "lesson22.js", "lesson23.js", "lesson3.js", "lesson4.js", "lesson5.js", "lesson50.js", "lesson6.js", "lesson7.js", "lesson8.js", "manifest.json", "audio/l13_s1.mp3", "audio/l13_s2.mp3", "audio/l13_s3.mp3", "audio/l14_s1.mp3", "audio/l14_s2.mp3", "audio/l14_s3.mp3", "audio/l15_s1.mp3", "audio/l15_s2.mp3", "audio/l15_s3.mp3", "audio/l16_s1.mp3", "audio/l16_s2.mp3", "audio/l16_s3.mp3", "audio/l17_s1.mp3", "audio/l17_s2.mp3", "audio/l17_s3.mp3", "audio/l18_s1.mp3", "audio/l18_s2.mp3", "audio/l18_s3.mp3", "audio/l19_s1.mp3", "audio/l19_s2.mp3", "audio/l19_s3.mp3", "audio/l20_s1.mp3", "audio/l20_s2.mp3", "audio/l20_s3.mp3", "audio/l21_s1.mp3", "audio/l21_s2.mp3", "audio/l21_s3.mp3", "audio/l22_s1.mp3", "audio/l22_s2.mp3", "audio/l22_s3.mp3", "audio/l23_s1.mp3", "audio/l23_s2.mp3", "audio/l23_s3.mp3", "audio/l5_s5.mp3", "audio/l6_s11.mp3", "audio/l6_s12.mp3", "audio/l6_s4.mp3", "audio/l6_s7.mp3", "audio/l7_s2.mp3", "audio/l7_s4.mp3", "audio/l7_s7.mp3", "audio/l8_s1.mp3", "audio/l8_s2.mp3", "audio/l8_s5.mp3", "audio/l8_s6.mp3", "audio/l8_s9.mp3"];
const mine=k=>k.startsWith(PREFIX);
async function grab(cache,old,f){
 if(await cache.match(f,{ignoreSearch:true}))return;
 if(old){const h=await old.match(f,{ignoreSearch:true});if(h){await cache.put(f,h);return;}}
 let err;
 for(let i=0;i<3;i++){
  try{const r=await fetch(new Request(f,{cache:'reload'}));if(r.ok){await cache.put(f,r);return;}err=new Error(f+' '+r.status);}catch(e){err=e;}
  await new Promise(res=>setTimeout(res,400*(i+1)));
 }
 throw err;
}
self.addEventListener('install',e=>{
 e.waitUntil((async()=>{
  const cache=await caches.open(C);
  const names=(await caches.keys()).filter(k=>mine(k)&&k!==C).sort();
  const old=names.length?await caches.open(names[names.length-1]):null;
  const q=FILES.slice();
  const worker=async()=>{while(q.length){await grab(cache,old,q.shift());}};
  await Promise.all(Array.from({length:6},worker));
  /* only reached when every file is cached: install succeeds, then the new worker takes over */
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',e=>{
 e.waitUntil((async()=>{
  const ks=await caches.keys();
  await Promise.all(ks.filter(k=>mine(k)&&k!==C).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin)return;
 e.respondWith((async()=>{
  const cache=await caches.open(C);
  const hit=await cache.match(e.request,{ignoreSearch:true});
  if(hit)return hit;
  try{
   const r=await fetch(e.request);
   if(r.ok)cache.put(e.request,r.clone());
   return r;
  }catch(err){
   const nav=e.request.mode==='navigate'?await cache.match('index.html'):null;
   if(nav)return nav;
   throw err;
  }
 })());
});
