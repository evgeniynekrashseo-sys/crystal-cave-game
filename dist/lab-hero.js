// Presentation-only hero controller; never writes game state or delays a move.
import {portrait,scientist} from './career-art.js';
export const clampPosition=x=>Math.max(13,Math.min(87,Number.isFinite(x)?x:50));
export const poseFor=kind=>({select:'inspect',pour:'inspect',reaction:'celebrate',win:'celebrate',error:'error',start:'idle',note:'write',upgrade:'celebrate'})[kind]||'idle';
export function initLabHero({core,prefs,locked}){
 const lane=document.getElementById('lab-hero-lane');
 if(!lane)return {sync(){},event(){},reward(){}};
 const actor=lane.querySelector('.lab-hero-actor'),body=lane.querySelector('.lab-hero-body'),male=lane.querySelector('.lab-hero-male'),signal=lane.querySelector('.lab-hero-signal');
 const mq=matchMedia('(prefers-reduced-motion: reduce)');
 let position=50,face=1,timer=0,epoch=0,busyUntil=0,previous='',avatar=null,step=0;
 const motion=()=>mq.matches||prefs().liquidMotion==='reduced';
 const closed=()=>document.hidden||!!document.querySelector('dialog[open]');
 function setPose(p){actor.dataset.pose=p;signal.textContent=p==='celebrate'?'✦':p==='error'?'?':p==='write'?'· · ·':''}
 function sync(){
  const c=core().career;if(!c)return;avatar=c.avatar;lane.hidden=!avatar;
  lane.dataset.avatar=avatar||'none';lane.dataset.rank=String(Math.min(4,Math.floor(Object.values(c.tiers).reduce((a,b)=>a+b,0)/8)));
  const signature=JSON.stringify([avatar,c.tiers.coat,c.tiers.goggles]);if(signature!==previous){previous=signature;male.innerHTML='<svg viewBox="202 50 108 190" aria-hidden="true">'+scientist('male',c.tiers)+'</svg>';body.dataset.coat=String(c.tiers.coat);body.dataset.goggles=String(c.tiers.goggles)}
  lane.dataset.reduced=String(motion());
 }
 function tubeX(i){const b=document.querySelector('[data-tube="'+i+'"]');if(!b)return position;const r=lane.getBoundingClientRect(),t=b.getBoundingClientRect();return r.width?clampPosition((t.left+t.width/2-r.left)/r.width*100):position}
 function go(x,pose,hold=850){
  if(!avatar)return;clearTimeout(timer);const token=++epoch;
  x=clampPosition(x);const delta=x-position;if(Math.abs(delta)>1)face=delta>0?1:-1;
  actor.style.setProperty('--hero-x',x+'%');actor.style.setProperty('--hero-face',face);
  const duration=motion()?0:Math.min(750,Math.max(180,Math.abs(delta)*9));
  actor.style.setProperty('--hero-travel',duration+'ms');
  position=x;busyUntil=performance.now()+duration+hold;setPose(!motion()&&Math.abs(delta)>4?'walk':pose);
  timer=setTimeout(()=>{if(token!==epoch)return;setPose(pose);timer=setTimeout(()=>{if(token===epoch)setPose('idle')},hold)},duration);
 }
 function event(kind,index){sync();if(!avatar)return;const p=poseFor(kind);const dest=Number.isInteger(index)?tubeX(index):position;
  if(kind==='start'){go(50,'idle',0);return}
  go(dest,p,kind==='win'?1600:kind==='reaction'?1100:kind==='error'?700:850);
 }
 function idle(){sync();if(!avatar||motion()||closed()||locked()||performance.now()<busyUntil)return;const stops=[20,52,80,38,65];const actions=['inspect','write','inspect','idle'];go(stops[step%stops.length],actions[step++%actions.length],1100)}
 let interval=setInterval(idle,4200);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);epoch++;setPose('idle')}});
 window.addEventListener('pagehide',()=>{clearTimeout(timer);clearInterval(interval);interval=0});window.addEventListener('pageshow',()=>{if(!interval)interval=setInterval(idle,4200)});
 function reward(host){if(!avatar||!host)return;const el=document.createElement('div');el.className='lab-hero-reward';el.dataset.avatar=avatar;el.setAttribute('aria-hidden','true');el.innerHTML=avatar==='female'?'<div class="lab-hero-reward-sprite"></div>':portrait('male');host.prepend(el)}
 sync();return {sync,event,reward};
}
