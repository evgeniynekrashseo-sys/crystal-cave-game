const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const {spawn}=require('node:child_process'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),port=4308;
const locales=['uk','en','es','pt-BR','hi','id','tr','ja','ko','de','fr','ar','th','vi','zh-Hans','ru'];
const selectors=[['modules','#lab-button'],['daily quests','#quests-button'],['reactor','#reactor-button'],['periodic table','#atlas'],['settings','#settings']];
(async()=>{
 const server=spawn(process.execPath,['dev-server.mjs','--port',String(port)],{cwd:root,stdio:'ignore'});
 let browser;const reports=[];
 try{
  await new Promise(r=>setTimeout(r,700));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||chromium.executablePath(),args:['--no-sandbox','--disable-gpu']});
  for(const locale of locales){
   const context=await browser.newContext({viewport:{width:390,height:844}});
   await context.addInitScript(lang=>{
    localStorage.setItem('chemlab_lab_locale_v1',lang);
    localStorage.setItem('chemlab_lab_tutorial_v1','1');
    localStorage.setItem('chemlab_lab_sound','false');
    localStorage.setItem('chemlab_lab_v50',JSON.stringify({level:6,gold:1500,discovered:['Na','Cl','Fe','O','C','H','Au','Li','He','Be','B']}));
   },locale);
   const page=await context.newPage();
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://localhost:'+port+'/lab/',{waitUntil:'domcontentloaded'});
   for(const [name,selector]of selectors){
    try{
     await page.locator(selector).click({timeout:8500});
     await page.waitForTimeout(180);
     const body=await page.locator('#modalbody').innerText();
     const residual=locale==='uk'?[]:locale==='ru'?body.match(/[ІіЇїЄєҐґ]/gu)||[]:body.match(/[А-Яа-яІіЇїЄєҐґ]/gu)||[];
     reports.push({locale,name,residual:residual.length,content:body.slice(0,1350),failure:residual.length?'Untranslated Cyrillic':''});
     if(residual.length)console.log('RESIDUAL '+locale+' '+name+' count='+residual.length+' '+JSON.stringify(body.slice(0,330)));
     await page.locator('#close').click();
    }catch(e){reports.push({locale,name,failure:e.message.slice(0,180)});console.log('FAIL '+locale+' '+name+' '+e.message.slice(0,170));}
   }
   if(errors.length)console.log('RUNTIME '+locale+' '+errors.slice(0,3).join('; '));
   await context.close();
  }
 }catch(e){console.log('FATAL '+e.stack);process.exitCode=1}
 finally{
  if(browser)await browser.close();server.kill();
  fs.mkdirSync(path.join(root,'qa-output'),{recursive:true});
  fs.writeFileSync(path.join(root,'qa-output/multilingual-modal-report.json'),JSON.stringify(reports,null,2));
  const failed=reports.filter(x=>x.failure);
  console.log('RESULT screens='+reports.length+' failures='+failed.length+' examples='+JSON.stringify(failed.slice(0,10).map(x=>({locale:x.locale,screen:x.name,residual:x.residual,failure:x.failure}))));
  if(failed.length)process.exitCode=1;
 }
})().catch(e=>{console.error(e.stack);process.exitCode=1});
