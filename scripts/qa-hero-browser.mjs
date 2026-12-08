import {createRequire} from 'node:module';import {spawn} from 'node:child_process';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {createCertifiedLevel} from '../dist/lab/engine.js';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const server=spawn(process.execPath,['dev-server.mjs','--host','127.0.0.1','--port','4790'],{stdio:'ignore'});let browser;
try{
 for(let i=0;i<40;i++){try{if((await fetch('http://127.0.0.1:4790/lab/')).ok)break}catch{}await new Promise(r=>setTimeout(r,150))}
 browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),headless:true,args:['--disable-gpu','--no-first-run']});
 await mkdir('qa-career-output',{recursive:true});
 const page=await browser.newPage({viewport:{width:390,height:844},locale:'en-US'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{crypto.getRandomValues=a=>{a[0]=72;return a}});
 await page.goto('http://127.0.0.1:4790/lab/');await page.locator('[data-avatar=female]').click();await page.locator('[data-start-career]').click();await page.locator('#tutorial-go').click();
 const lane=page.locator('#lab-hero-lane'),actor=page.locator('.lab-hero-actor');
 assert(await lane.isVisible());assert.equal(await lane.getAttribute('data-avatar'),'female');assert.equal(await lane.evaluate(e=>getComputedStyle(e).pointerEvents),'none');
 assert.equal(await page.evaluate(async()=>{const i=new Image();i.src='hero-female.webp';await i.decode();return i.naturalWidth}),1536);
 const puzzle=createCertifiedLevel(['Fe','Na','Cl'],1,72,[]);let first=true; assert.deepEqual(await page.locator('[data-tube]').evaluateAll(bs=>bs.map(b=>Array.from(b.querySelectorAll('.token'),x=>x.textContent))),puzzle.waves[0].tubes);
 for(const [a,b] of puzzle.waves[0].solution){await page.locator('[data-tube="'+a+'"]').click();if(first){await page.waitForFunction(()=>document.querySelector('.lab-hero-actor').dataset.pose==='inspect');await page.screenshot({path:'qa-career-output/hero-inspecting.png'});first=false}
 await page.locator('[data-tube="'+b+'"]').click();await page.waitForFunction(()=>!document.querySelector('.pouring'));await page.waitForTimeout(1900);
 if(await page.locator('#next').isVisible())break;}
 await page.locator('#next').waitFor({timeout:12000});assert(await page.locator('.lab-hero-reward-sprite').isVisible());await page.screenshot({path:'qa-career-output/hero-victory.png'});
 await page.locator('#next').click();assert(await lane.isVisible());await page.locator('#lab-button').click();await page.locator('[data-change]').click();await page.locator('[data-avatar=male]').click();await page.locator('[data-close]').click();assert.equal(await lane.getAttribute('data-avatar'),'male');
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.getElementById('lab-hero-lane').dataset.reduced==='true',{},{timeout:7000});assert.equal(await actor.evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
 assert.deepEqual(errors,[]);console.log('PASS: hero sprite decoded, active-tube inspection, full level victory, avatar switch, reduced motion, no page errors');await page.close();
}finally{await browser?.close();server.kill()}
