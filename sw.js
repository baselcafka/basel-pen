/* باسل بن — service worker: بيفتح من غير نت */
var C='basel-pen-v8';
var SHELL=["./", "./index.html", "./core1.js", "./core2.js", "./core3.js", "./f_lint.js", "./f_pace.js", "./lang.js", "./lib.js", "./manifest.webmanifest", "./icon.svg"];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){return c.addAll(SHELL).catch(function(){})}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET')return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r,{cache:'no-store'}).then(function(res){
      var cp=res.clone();
      caches.open(C).then(function(c){c.put('./index.html',cp)});
      return res;
    }).catch(function(){
      return caches.match('./index.html').then(function(m){return m||caches.match('./')});
    }));
    return;
  }
  var isJS=/\.js($|\?)/.test(r.url);
  if(isJS){
    e.respondWith(fetch(r,{cache:'no-store'}).then(function(res){
      if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}
      return res;
    }).catch(function(){return caches.match(r)}));
    return;
  }
  e.respondWith(caches.match(r).then(function(m){
    return m||fetch(r).then(function(res){
      if(res&&res.ok&&res.type==='basic'){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}
      return res;
    }).catch(function(){return m});
  }));
});
