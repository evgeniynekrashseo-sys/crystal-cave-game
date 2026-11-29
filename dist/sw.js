const CACHE='chemlab-release-61-full-i18n';
const ASSETS=['lab-localization.js?v=61','i18n/en.json','i18n/es.json','i18n/pt-BR.json','i18n/hi.json','i18n/id.json','i18n/tr.json','i18n/ja.json','i18n/ko.json','i18n/de.json','i18n/fr.json','i18n/ar.json','i18n/th.json','i18n/vi.json','i18n/zh-Hans.json','i18n/ru.json','settlement-factory.js?v=49','factory-evolution-v48.webp','city-campaign.js?v=47','settlement-geometry.js?v=47','settlement-compounds.js?v=49','settlement-field-layout.js?v=45','settlement-footprints.js?v=44','settlement-crops.js?v=43','settlement-crop-renderer.js?v=45','city-fields-v42.webp','city-architecture-v42.webp','settlement-art-direction.js?v=50','settlement-layout.js?v=50','city-motion-v40.webp','settlement-motion.js?v=50','city-functions-v38.webp','terrain-meadow-v36.webp','settlement-construction.js?v=48','world-design.js?v=42','world-buildings-v34.webp','world-nature-v34.webp','world-people-v34.webp','coastal-settlement-v27.png','coastal-infrastructure-v27.png','settlement-river.js?v=51','river-materials-v26.png','city-story.js?v=47','preferences.js?v=27','preferences.js?v=58','settlement-chronicles-v25.png','privacy.html','icons/app-192.png','icons/app-512.png','./','index.html','style.css?v=27','app.js?v=61','liquid.js?v=27','liquid.js?v=58','expansion.js?v=27','progression.js?v=27','progression.js?v=60','engine.js?v=60','engine.js?v=27','city.js?v=56','city-building-panel.js?v=47','city-hud.js?v=27','settlement-model.js?v=47','settlement.css?v=34','settlement-renderer.js?v=56','settlement-camera.js?v=47','settlement-ground.js?v=36','settlement-life.js?v=55','settlement-life-v21.png','icons/stone.svg','settlement-meadow-v18.png','mission.js?v=60','mission.js?v=27','settlement-sprites-alpha.png','settlement-details-alpha.png','resource-wood-v16.png','resource-food-v16.png','resource-coin-v16.png','elements-data.js?v=27','element-learning.js?v=60','city-research.js?v=27','lab.webp','tube-glass.webp','manifest.webmanifest','icon.svg','icons/people.svg','icons/water.svg','icons/chemistry.svg','icons/build.svg','icons/discoveries.svg','icons/city.svg','icons/zoom-in.svg','icons/zoom-out.svg','icons/center.svg'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key.startsWith('chemlab-release-')&&key!==CACHE).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
  event.respondWith(fetch(event.request).catch(()=>caches.match(event.request).then(response=>response||Response.error())));
});


