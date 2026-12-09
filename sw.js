/* باسل بن — service worker: بيفتح من غير نت */
var C='basel-pen-v16';
var SHELL=["./", "./index.html", "./lib.js?v=59e1b46f", "./lang.js?v=2502322a", "./f_blurb.js?v=69c64397", "./f_cnt.js?v=7cb5282f", "./f_diff.js?v=c0176934", "./f_docx.js?v=267a377b", "./f_epub.js?v=9119621c", "./f_gloss.js?v=01f02f44", "./f_iv.js?v=8c15bf1f", "./f_lint.js?v=e4ca63dd", "./f_pace.js?v=20316887", "./f_pron.js?v=c31faba7", "./f_punc.js?v=c75e385e", "./f_rep.js?v=f64803e8", "./f_rl.js?v=6a7cf6ad", "./f_tiles.js?v=e39bc037", "./f_tl.js?v=9e8067f6", "./core1.js?v=20e5de27", "./core2.js?v=0656c090", "./core3.js?v=c0cbb6e2", "./manifest.webmanifest", "./icon.svg"];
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
