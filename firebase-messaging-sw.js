importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");
firebase.initializeApp({
  apiKey:"AIzaSyAIb9Ir9jquhyCCBhQZilU4hohzAGVR53M",
  authDomain:"sujag-rozgar-dost.firebaseapp.com",
  projectId:"sujag-rozgar-dost",
  storageBucket:"sujag-rozgar-dost.firebasestorage.app",
  messagingSenderId:"874822682084",
  appId:"1:874822682084:web:c2561b21a3e9897809f3f1"
});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(payload=>{
  const n=payload.notification||{};
  self.registration.showNotification(n.title||"Sujag Rozgar Dost — Every Job, On Time",{
    body:n.body||"New jobs are open. Tap to see.",
    icon:"logo.png",badge:"icon-192.png",tag:"srd-push",
    data:{url:(payload.data&&payload.data.url)||"."}});
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window"}).then(list=>{
    for(const c of list){if("focus" in c)return c.focus();}
    return clients.openWindow(e.notification.data&&e.notification.data.url||".");
  }));
});
