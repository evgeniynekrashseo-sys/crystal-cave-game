import {readFile,writeFile,mkdir,rm,copyFile} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
const root=resolve(import.meta.dirname,'..'),source=resolve(root,'dist'),out=resolve(root,'dist/lab');
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
const files=new Map();
function replace(text,from,to){if(!text.includes(from))throw Error('Standalone build anchor missing: '+from.slice(0,90));return text.replace(from,to)}
let app=(await readFile(resolve(source,'app.js'),'utf8')).replace(/\r\n?/g,'\n');
app=app.replace(/^import \{initCity\}.*\n/m,'');
app=replace(app,'const prefs=readPreferences();','const prefs={...readPreferences(),cityEnabled:false};');
app=replace(app,"document.querySelectorAll('#city-button,#lab-button').forEach(el=>el.hidden=!prefs.cityEnabled);",'');
app=app.replace(/^settlement=initCity\(.*\n/m,'').replace(/^\$\('city-button'\).*\n/m,'').replace(/^\$\('lab-button'\).*\n/m,'');
const settingsStart=app.indexOf('<button class="secondary" id="city-toggle"'),settingsEnd=app.indexOf('<button class="secondary" id="backup-export"',settingsStart);
if(settingsStart<0||settingsEnd<0)throw Error('Settings anchors missing');
app=app.slice(0,settingsStart)+app.slice(settingsEnd);
app=app.replace(/\$\('city-toggle'\)\.onclick=\(\)=>\{.*?\};\n/,'').replace(/ \$\('calm-toggle'\)\.onclick=.*?\};\n/,'');
for(const [a,b]of [
 ['Синтезуй речовини, щоб покращити поселення','Збирай формули, отримуй монети та відкривай нові елементи'],
 
 ['Відкриття для міста:','Зібрані формули:'],['Покращення вже діють у поселенні.','Нагороди за синтез уже додано до балансу.'],
 ['Твоя ціль — місто відкриттів','Твоя ціль — відкрити 118 елементів'],['проводь реакції та розвивай Місто','проводь реакції та вдосконалюй лабораторію']
])app=replace(app,a,b);
app="import {initCareer} from './career.js?v=200';\n"+app;
app=replace(app,'start();showTutorial();','const career=initCareer({core:()=>save,persist,render,locked:()=>locked,available:()=>Math.max(0,ended?save.gold:Math.min(save.gold,...history.map(h=>h.gold))),adjustHistory:delta=>{if(!ended)for(const h of history)h.gold+=delta;},modules:()=>world.lab()});start();career.start(showTutorial);');
app=replace(app,"$('next').onclick=()=>start();","$('next').onclick=()=>start();const careerWin=document.createElement('button');careerWin.className='secondary';careerWin.textContent=document.getElementById('career-title').textContent;careerWin.onclick=()=>career.open();document.getElementById('modalbody').append(careerWin);");
app="import {initLabHero} from './lab-hero.js?v=201';\n"+app;
app=replace(app,'const prefs={...readPreferences(),cityEnabled:false};','let hero;const prefs={...readPreferences(),cityEnabled:false};');
app=replace(app,'start();career.start(showTutorial);','hero=initLabHero({core:()=>save,prefs:()=>prefs,locked:()=>locked});start();career.start(showTutorial);');
app=replace(app,'function render(){','function render(){hero?.sync();');
app=replace(app,"world.onStart();$('modal').close();render();","world.onStart();$('modal').close();render();hero?.event('start');");
app=replace(app,'const b=Number(button.dataset.tube);','const b=Number(button.dataset.tube);if(selected<0)hero?.event(\'select\',b);');
app=replace(app,'render();tone(160);return;',"render();tone(160);hero?.event('error',b);return;");
app=app.replaceAll('try{await liquid.pour(a,b,next,gurgle)}',"hero?.event('pour',b);try{await liquid.pour(a,b,next,gurgle)}");
app=replace(app,'async function synthesisFx(completed,rewardEach){',"async function synthesisFx(completed,rewardEach){if(completed.length)hero?.event('reaction',completed[0].index);");
app=replace(app,'if(reaction){','if(reaction){hero?.event(\'reaction\',b);');
app=replace(app,"careerWin.onclick=()=>career.open();","careerWin.onclick=()=>career.open();hero?.event('win');hero?.reward(document.getElementById('modalbody'));");
app=replace(app,'function lose(){','function lose(){hero?.event(\'error\');');
app=replace(app,"if(!next){say(b===0?","if(!next){hero?.event('error',b);say(b===0?");
files.set('app.js',app);
let engine=(await readFile(resolve(source,'engine.js'),'utf8')).replace(/\r\n?/g,'\n');
engine="import {normalizeCareer} from './career-state.js';\n"+engine;
engine=replace(engine,'const d=defaults();','const d=defaults();d.career=normalizeCareer(raw?.career);');
files.set('engine.js',engine);
let expansion=await readFile(resolve(source,'expansion.js'),'utf8');
const start=expansion.indexOf(' function lab(){'),end=expansion.indexOf(' function styles()',start);
if(start<0||end<0)throw Error('Lab modules anchor missing');
expansion=expansion.slice(0,start)+` function lab(){show('<h2>Обладнання лабораторії</h2><p>Покращуй дослідницькі модулі за зароблені монети.</p>'+UPGRADES.map(u=>\`<section class="upgrade-card"><span class="upgrade-icon">\${u.icon}</span><div><strong>\${u.name}</strong><small>Ступінь \${meta.upgrades[u.id]} / 5<br>\${u.description}</small></div><button data-upgrade="\${u.id}" \${meta.upgrades[u.id]>=5||api.core().gold<u.base*(meta.upgrades[u.id]+1)?'disabled':''}>\${meta.upgrades[u.id]>=5?'MAX':u.base*(meta.upgrades[u.id]+1)+' ✦'}</button></section>\`).join('')+'<button class="primary" id="relics">Артефакти →</button><button class="secondary" id="styles">Оформлення</button>');document.querySelectorAll('[data-upgrade]').forEach(b=>b.onclick=()=>{if(buyUpgrade(api.core(),meta,b.dataset.upgrade)){save();sync();api.render();lab();}});$('relics').onclick=relics;$('styles').onclick=styles;}\n`+expansion.slice(end);
files.set('expansion.js',expansion);
let mission=await readFile(resolve(source,'mission.js'),'utf8');
mission=mission.replace(/benefit:'[^']*'/g,"benefit:'Зібрана формула: +45 монет за синтез'").replace('Вода для поселення','Будова молекули води');files.set('mission.js',mission);
let html=(await readFile(resolve(source,'index.html'),'utf8')).replace(/\r\n?/g,'\n');
html=html.replace(/^.*rel="preload".*\n/gm,'').replace(/^.*href="settlement.css[^\n]*\n/gm,'').replace(/<button id="city-button">.*?<\/button>/,'').replace('⌂</span>Місто','⚙</span>Модулі').replace('crystal-cave-game/"','crystal-cave-game/lab/"');
html=replace(html,'  <script type="module" src="app.js?v=61"></script>','  <script src="lab-localization.js"></script>\n  <script type="module" src="app.js?v=61"></script>');
files.set('lab-localization.js',await readFile(resolve(root,'scripts/lab-localization.js'),'utf8'));
html=replace(html,'</head>','  <link rel="stylesheet" href="career.css?v=200">\n</head>');
html=replace(html,'⚙</span>Модулі','⚗</span><small id="career-title">My Lab</small>');
html=replace(html,'</head>','  <link rel="stylesheet" href="lab-hero.css?v=201">\n</head>');
html=replace(html,'    <section id="board"','    <div id="lab-hero-lane" class="lab-hero-lane" aria-hidden="true" hidden><div class="lab-hero-actor" data-pose="idle"><div class="lab-hero-body"><div class="lab-hero-sprite"></div><div class="lab-hero-male"></div></div><span class="lab-hero-signal"></span></div></div>\n    <section id="board"');
files.set('index.html',html);
files.set('privacy.html',await readFile(resolve(root,'scripts/lab-privacy.html'),'utf8'));
files.set('manifest.webmanifest',await readFile(resolve(source,'manifest.webmanifest'),'utf8'));
const localeCodes=['en','es','pt-BR','hi','id','tr','ja','ko','de','fr','ar','th','vi','zh-Hans','ru'];
const queue=['index.html','manifest.webmanifest','privacy.html','icon.svg','icons/app-192.png','icons/app-512.png',...localeCodes.map(code=>'i18n/'+code+'.json')];const visited=new Set();
while(queue.length){let p=queue.shift().split(/[?#]/)[0].replace(/^\.\//,'');if(!p||visited.has(p)||/^(https?:|data:|#)/.test(p))continue;if(p.includes('..')||/^(city|settlement|world-design)/.test(p))throw Error('City dependency in standalone build: '+p);visited.add(p);
 await mkdir(dirname(resolve(out,p)),{recursive:true});
 if(/\.(js|css|html|webmanifest)$/.test(p)){
  let text=files.get(p)??await readFile(resolve(source,p),'utf8');
  if(p.endsWith('.js'))text=text.replaceAll('chemlab_','chemlab_lab_');
  await writeFile(resolve(out,p),text);
  const patterns=p.endsWith('.js')?[/from\s*['"]([^'"]+)['"]/g,/['"]([^'"]+\.(?:webp|png|svg))['"]/g]:p.endsWith('.html')?[/\b(?:src|href)="([^"]+)"/g]:p.endsWith('.css')?[/url\(['"]?([^)'"\s]+)['"]?\)/g]:[];
  for(const re of patterns)for(const m of text.matchAll(re))queue.push(m[1]);
 }else await copyFile(resolve(source,p),resolve(out,p));
}
const assets=['./',...[...visited].sort()];
await writeFile(resolve(out,'sw.js'),`const CACHE='chemlab-lab-20-career-hero';const ASSETS=${JSON.stringify(assets)};self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('chemlab-lab-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});`);
await writeFile(resolve(out,'release.json'),JSON.stringify({edition:'laboratory-only',version:'2.0.0',city:false,assets:assets.length,storagePrefix:'chemlab_lab_',signed:false},null,2));
console.log('Built laboratory-only edition:',assets.length,'files in dist/lab');
