const C="rf-v4";
const PRE=["index.html","manifest.json","icon-192.png","icon-512.png","fajr.mp3"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function rg(r,res){const h=r.headers.get("range"),m=h&&/^bytes=(\d+)-(\d*)$/.exec(h);if(!m||!res||res.status!==200)return res;
return res.arrayBuffer().then(b=>{const L=b.byteLength,s=+m[1],e=m[2]?Math.min(+m[2],L-1):L-1;if(s>e)return res;return new Response(b.slice(s,e+1),{status:206,headers:{"Content-Type":res.headers.get("Content-Type")||"audio/mpeg","Content-Range":"bytes "+s+"-"+e+"/"+L,"Content-Length":String(e-s+1)}})})}
self.addEventListener("fetch",e=>{
const r=e.request;if(r.method!=="GET")return;
const u=new URL(r.url);
if(!(u.origin===location.origin||u.hostname==="www.gstatic.com"))return;
e.respondWith(fetch(r).then(res=>{
if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{})}
return res
}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m?rg(r,m):(r.mode==="navigate"?caches.match("index.html"):Response.error()))))
});

self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){try{d={data:{body:e.data.text()}}}catch(y){}}
const n=Object.assign({},d.notification||{},d.data||{});
e.waitUntil(self.registration.showNotification(n.title||"رجال الفجر",{body:n.body||"",icon:"icon-192.png",badge:"icon-192.png",tag:n.tag||"rf",dir:"rtl",lang:"ar",renotify:false}))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const c of l){if("focus" in c)return c.focus()}return clients.openWindow("./")}))});
