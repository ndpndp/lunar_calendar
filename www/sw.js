// Lưu sẵn mọi file để app chạy offline. Đổi VERSION mỗi lần cập nhật code.
const VERSION="lich-am-v1";
const FILES=["./","./index.html","./manifest.webmanifest","./icon.svg","./icon-192.png","./icon-512.png","./icon-maskable.png","./fonts/barlow-condensed-latin-700-normal.woff2","./fonts/barlow-condensed-latin-ext-700-normal.woff2","./fonts/barlow-condensed-vietnamese-700-normal.woff2","./fonts/be-vietnam-pro-latin-400-normal.woff2","./fonts/be-vietnam-pro-latin-600-normal.woff2","./fonts/be-vietnam-pro-latin-700-normal.woff2","./fonts/be-vietnam-pro-latin-ext-400-normal.woff2","./fonts/be-vietnam-pro-latin-ext-600-normal.woff2","./fonts/be-vietnam-pro-latin-ext-700-normal.woff2","./fonts/be-vietnam-pro-vietnamese-400-normal.woff2","./fonts/be-vietnam-pro-vietnamese-600-normal.woff2","./fonts/be-vietnam-pro-vietnamese-700-normal.woff2","./fonts/fonts.css"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.endsWith(".apk"))return;
 // trang chính: ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu
 if(e.request.mode==="navigate"){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put("./index.html",c));return r}).catch(()=>caches.match("./index.html")));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
