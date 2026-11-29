// Run with PLAYWRIGHT_PATH and CHROMIUM_PATH set on QA host.
// Regression test for mixed Ukrainian/English upgrade cards in TestFlight 508.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const {spawn}=require('node:child_process'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const root=path.resolve(__dirname,'..'),port=4207;
 const server=spawn(process.execPath,['dev-server.mjs','--port',String(port)],{cwd:root,stdio:'ignore'});
 let browser;
 try{
  await new Promise(r=>setTimeout(r,750));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox','--disable-gpu']});
  const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
  await context.addInitScript(()=>{
   localStorage.setItem('chemlab_lab_locale_v1','en');
   localStorage.setItem('chemlab_lab_sound','false');
   localStorage.setItem('chemlab_lab_tutorial_v1','1');
   localStorage.setItem('chemlab_lab_world_v1',JSON.stringify({upgrades:{collector:5,reactor:5,spectrometer:4}}));
  });
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+r.url());});
  await page.goto('http://localhost:'+port+'/lab/',{waitUntil:'domcontentloaded'});
  await page.locator('#lab-button').click();
  await page.locator('.upgrade-card').last().waitFor();
  const expected=[
   ['Precipitate Collector','Tier 5 / 5','+5 coins per reaction per upgrade tier'],
   ['Reactor','Tier 5 / 5','+1 reaction per game level per upgrade tier'],
   ['Spectrometer','Tier 4 / 5','+1 crystal per crystal reaction per upgrade tier']
  ];
  for(const [i,parts] of expected.entries()){
   const text=await page.locator('.upgrade-card').nth(i).innerText();
   for(const phrase of parts)assert(text.includes(phrase),'Card '+i+' missing '+phrase+': '+text);
   assert.doesNotMatch(text,/[А-Яа-яІіЇїЄєҐґ]/u,'Card '+i+' retains Ukrainian text');
  }
  let modal=await page.locator('#modalbody').innerText();
  for(const phrase of ['Laboratory equipment','Upgrade your research modules using earned coins.','Artifacts','Themes'])assert(modal.includes(phrase),'Missing English UI '+phrase);
  assert.equal((await page.locator('#close').innerText()).trim(),'Close');
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  await page.reload({waitUntil:'domcontentloaded'});
  await page.locator('#lab-button').click();
  await page.locator('.upgrade-card').last().waitFor();
  assert.doesNotMatch(await page.locator('#modalbody').innerText(),/[А-Яа-яІіЇїЄєҐґ]/u,'English upgrade panel becomes mixed on reload');
  assert.deepEqual(errors,[]);
  console.log('PASS English module upgrade modal: 3/3 cards fully translated, 5/5+5/5+4/5 progress preserved, no browser errors, reload PASS');
 }finally{if(browser)await browser.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
