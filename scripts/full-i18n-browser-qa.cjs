const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const {spawn}=require('node:child_process');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..'),port=4303;
const langs=['uk','en','es','pt-BR','hi','id','tr','ja','ko','de','fr','ar','th','vi','zh-Hans','ru'];
const report=[];
(async()=>{
 const server=spawn(process.execPath,['dev-server.mjs','--port',String(port)],{cwd:root,stdio:'ignore'});
 let browser;
 try{
  await new Promise(r=>setTimeout(r,1100));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||chromium.executablePath(),args:['--disable-gpu','--no-sandbox']});
  for(const locale of langs){
   const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
   await ctx.addInitScript(code=>{
    localStorage.setItem('chemlab_lab_locale_v1',code);
    localStorage.setItem('chemlab_lab_sound','false');
    localStorage.setItem('chemlab_lab_tutorial_v1','1');
    localStorage.setItem('chemlab_lab_v50',JSON.stringify({level:6,gold:1500,discovered:['Na','Cl','Fe','O','C','H','Au','Li','He','Be','B']}));
    localStorage.setItem('chemlab_lab_world_v1',JSON.stringify({upgrades:{collector:5,reactor:5,spectrometer:4},reactions:9,artifacts:['sun','orbit'],secrets:['first','explorer']}));
   },locale);
   const page=await ctx.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('response',response=>{if(response.status()>=400)errors.push('HTTP '+response.status()+' '+response.url())});
   await page.goto('http://localhost:'+port+'/lab/',{waitUntil:'domcontentloaded',timeout:15000});
   await page.locator('#lab-button').click();
   await page.locator('#relics').waitFor({timeout:10000});
   await page.locator('#relics').click();
   await page.locator('.relic-grid').waitFor({timeout:10000});
   await page.waitForTimeout(250);
   const text=await page.locator('#modalbody').innerText();
   const result={locale,length:text.length,english:text.includes('Artifact Collection'),ukrainianAlphabet:locale==='uk'?0:(text.match(/[ІіЇїЄєҐґ]/gu)||[]).length,allCyrillic:locale==='ru'||locale==='uk'?0:(text.match(/[А-Яа-яІіЇїЄєҐґ]/gu)||[]).length,lang:await page.locator('html').getAttribute('lang'),direction:await page.locator('html').getAttribute('dir'),errors:errors.slice(),first:text.slice(0,550)};
   if(locale==='en'){
    for(const phrase of ['LABORATORY TREASURES','Artifact Collection','Unknown Artifact','Reactions completed:','Hidden Achievements','First Spark','Beyond the Horizon']){
     if(!text.includes(phrase))errors.push('Missing English: '+phrase);
    }
   }
   if(locale==='ar'&&result.direction!=='rtl')errors.push('Arabic must set RTL');
   if(locale!=='ru'&&locale!=='uk'&&result.allCyrillic)errors.push('Non-Russian locale still has Cyrillic text');
   if(locale==='ru'&&result.ukrainianAlphabet)errors.push('Russian still has Ukrainian-specific letters');
   if(locale!=='uk'&&!text.includes('9'))errors.push('Reaction count was altered');
   if(result.lang!==locale)errors.push('Wrong HTML lang');
   result.errors=errors.slice();
   report.push(result);
   await ctx.close();
   console.log('LOCALE '+locale+' chars='+text.length+' cyr='+result.allCyrillic+' errors='+errors.length+' '+(errors.slice(0,2).join('; ')));
  }
 }catch(e){console.error('FATAL '+e.stack);process.exitCode=1}
 finally{
  if(browser)await browser.close();
  server.kill();
  fs.mkdirSync(path.join(root,'qa-output'),{recursive:true});
  fs.writeFileSync(path.join(root,'qa-output/full-i18n-browser-report.json'),JSON.stringify(report,null,2));
  console.log('RESULT '+report.filter(x=>!x.errors.length).length+'/'+langs.length+' languages pass');
  if(report.length!==langs.length||report.some(x=>x.errors.length))process.exitCode=1;
 }
})().catch(e=>{console.error(e.stack);process.exitCode=1});
