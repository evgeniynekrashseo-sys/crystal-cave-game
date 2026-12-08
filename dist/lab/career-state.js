// Additive ChemLab career save; existing currency and progression remain intact.
export const SLOTS=[['coat','scientist',90],['goggles','scientist',120],['bench','lab',110],['lights','lab',95],['shelves','lab',130],['reactor','equipment',160],['glass','equipment',100],['scope','equipment',190]];
const n=(x,max=1000000)=>Number.isFinite(x)?Math.min(max,Math.max(0,Math.floor(x))):0;
const day=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s));
export function normalizeCareer(r={}){r=r&&typeof r==='object'?r:{};return {version:1,avatar:['male','female'].includes(r.avatar)?r.avatar:null,tiers:Object.fromEntries(SLOTS.map(([id])=>[id,n(r.tiers?.[id],4)])),daily:day(r.daily)?r.daily:'',streak:n(r.streak),best:n(r.best),bosses:Array.isArray(r.bosses)?[...new Set(r.bosses.filter(x=>Number.isInteger(x)&&x>=10&&x<=100000&&x%10===0))]:[]};}
export const rank=c=>Math.min(4,Math.floor(Object.values(c.tiers).reduce((a,b)=>a+b,0)/8));
export function price(c,id){const s=SLOTS.find(x=>x[0]===id),t=c.tiers[id];return !s||t>=4?null:Math.floor(s[2]*[1,2.2,4.4,8][t]);}
export function buy(core,id,available=core.gold){const c=core.career=normalizeCareer(core.career),p=price(c,id);if(p===null||!Number.isFinite(available)||core.gold<p||available<p)return false;core.gold-=p;c.tiers[id]++;return true;}
export const utcDay=(d=new Date())=>d.toISOString().slice(0,10);
export function seed(key){let h=2166136261;for(const c of String(key)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
export const equipmentBonus=c=>5*(c.tiers.reactor+c.tiers.scope);
export function award(core,kind,key,today=utcDay()){const c=core.career=normalizeCareer(core.career);
 if(kind==='daily'&&day(key)&&key===today&&key>c.daily){const yesterday=new Date(Date.parse(today)-86400000).toISOString().slice(0,10);c.streak=c.daily===yesterday?c.streak+1:1;c.best=Math.max(c.best,c.streak);c.daily=key;const g=150+(c.streak%7===0?150:0)+equipmentBonus(c);core.gold+=g;return g;}
 if(kind==='boss'&&Number.isInteger(key)&&key>=10&&key%10===0&&key<core.level&&!c.bosses.includes(key)){c.bosses.push(key);const g=300+equipmentBonus(c);core.gold+=g;return g;}return 0;
}
