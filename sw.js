self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('fetch',function(e){if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(function(){return new Response('Internet aloqasi yo\u2018q',{headers:{'Content-Type':'text/plain;charset=utf-8'}})}))});
