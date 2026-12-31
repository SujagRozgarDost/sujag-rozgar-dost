importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
const CACHE="sujag-rozgar-dost-v5";
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll([".","index.html","app.js","jobs.json","manifest.webmanifest","logo.png"])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)))});

// Daily background check (installed app): one notification a day with recent jobs
self.addEventListener("periodicsync",e=>{
  if(e.tag==="srd-daily")e.waitUntil(dailyCheck());
});
async function dailyCheck(){
  try{
    const r=await fetch("jobs.json",{cache:"no-store"});
    const d=await r.json();
    const jobs=(d.jobs||[]).filter(j=>new Date(j.lastDate+"T23:59:59")>=new Date());
    const recent=jobs.slice().sort((a,b)=>String(b.postedAt).localeCompare(String(a.postedAt))).slice(0,3);
    const names=recent.map(j=>j.title).join(", ");
    await self.registration.showNotification("Sujag Rozgar Dost — Every Job, On Time",{
      body:jobs.length+" jobs are open. Recent: "+names,
      icon:"logo.png",badge:"icon-192.png",tag:"srd-daily"});
  }catch(e){}
}
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window"}).then(cs=>{
    for(const c of cs){if("focus" in c)return c.focus();}
    return clients.openWindow(".");
  }));
});

// Closed-app push from free Cloudflare Worker
self.addEventListener("push",e=>{
  let d={title:"Sujag Rozgar Dost — Every Job, On Time",body:"New jobs are open. Tap to see.",url:"."};
  try{d={...d,...e.data.json()};}catch(err){}
  e.waitUntil(self.registration.showNotification(d.title,{
    body:d.body,icon:"logo.png",badge:"icon-192.png",tag:"srd-push",data:{url:d.url}}));
});
