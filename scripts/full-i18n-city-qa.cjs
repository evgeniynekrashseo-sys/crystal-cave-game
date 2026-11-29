const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const {spawn}=require('node:child_process'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),port=4309,langs=['en','es','fr','ar','ja','ru'];
(async()=>{
 const server=spawn(process.execPath,['dev-server.mjs','--port',String(port)],{cwd:root,stdio:'ignore'});
 let browser;const report=[];
 try{
  await new Promise(r=>setTimeout(r,800));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||chromium.executablePath(),args:['--disable-gpu','--no-sandbox']});
  for(const lang of langs){
   const ctx=await browser.newContext({viewport:{width:390,height:844}});
   await ctx.addInitScript(l=>{localStorage.setItem('chemlab_locale_v1',l);localStorage.setItem('chemlab_tutorial_v1','1')},lang);
   const page=await ctx.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://localhost:'+port+'/',{waitUntil:'domcontentloaded',timeout:20000});
   await page.waitForTimeout(850);
   const base=await page.locator('body').innerText();
   const rem=lang==='ru'?base.match(/[ІіЇїЄєҐґ]/gu):base.match(/[А-Яа-яІіЇїЄєҐґ]/gu);
   const modal={lang,length:base.length,residual:rem?.length||0,errors:errors.slice(),cityShown:false,settings:null};
   if(await page.locator('#settings').count()){
    try{
     await page.locator('#settings').click({timeout:5000});
     await page.waitForTimeout(250);
     modal.settings=await page.locator('#modalbody').innerText();
     const res=lang==='ru'?modal.settings.match(/[ІіЇїЄєҐґ]/gu):modal.settings.match(/[А-Яа-яІіЇїЄєҐґ]/gu);
     modal.settingsResidual=res?.length||0;
     await page.locator('#close').click();
    }catch(e){modal.errors.push('settings '+e.message.slice(0,90))}
   }
   if(await page.locator('#city-button').count()){
    try{
     await page.evaluate(()=>document.getElementById('city-button')?.click());
     await page.waitForTimeout(1200);
     modal.cityShown=true;
     const content=await page.locator('body').innerText();
     modal.cityText=content.slice(0,500);
     const res=lang==='ru'?content.match(/[ІіЇїЄєҐґ]/gu):content.match(/[А-Яа-яІіЇїЄєҐґ]/gu);
     modal.cityResidual=res?.length||0;
    }catch(e){modal.errors.push('city '+e.message.slice(0,100))}
   }
   report.push(modal);
   console.log('LOCALE '+lang+' baseCyr='+modal.residual+' settingsCyr='+modal.settingsResidual+' cityCyr='+modal.cityResidual+' errors='+modal.errors.length);
   await ctx.close();
  }
 }catch(e){console.error('FATAL '+e.stack);process.exitCode=1}
 finally{if(browser)await browser.close();server.kill();fs.mkdirSync(path.join(root,'qa-output'),{recursive:true});fs.writeFileSync(path.join(root,'qa-output/main-mode-i18n-qa.json'),JSON.stringify(report,null,2));console.log('SUMMARY '+JSON.stringify(report.map(x=>({lang:x.lang,res:x.residual,settings:x.settingsResidual,city:x.cityResidual,errors:x.errors.slice(0,2)}))));if(report.some(x=>x.residual||x.settingsResidual||x.cityResidual||x.errors.length))process.exitCode=1;}
})().catch(e=>{console.error(e);process.exitCode=1});
