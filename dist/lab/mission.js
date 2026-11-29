// Formula quests use atom counts. Collecting a formula is a puzzle abstraction,
// not a claim that pouring pure elements together makes the substance safely.
export const SUBSTANCES=[
 {id:'salt',level:5,name:'Харчова сіль',formula:'NaCl',atoms:['Na','Cl'],benefit:'Зібрана формула: +45 монет за синтез',science:'NaCl — йонна сполука: у кристалі співвідношення йонів Na⁺ та Cl⁻ дорівнює 1:1. Ступені окиснення: Na +1, Cl −1. У грі відтворюємо формульний склад, а не спосіб синтезу.'},
 {id:'water',level:10,name:'Будова молекули води',formula:'H₂O',atoms:['H','H','O'],benefit:'Зібрана формула: +45 монет за синтез',science:'H₂O містить два атоми Гідрогену й один Оксигену. Формула не означає, що вода питна: для цього потрібні очищення й контроль якості.'},
 {id:'greenhouse',level:15,name:'Вуглекислий газ',formula:'CO₂',atoms:['C','O','O'],benefit:'Зібрана формула: +45 монет за синтез',science:'CO₂ бере участь у фотосинтезі. Збагачення повітря теплиць потребує контрольованих умов. Бонус урожаю — ігрове спрощення.'},
 {id:'ammonia',level:20,name:'Аміак',formula:'NH₃',atoms:['N','H','H','H'],benefit:'Зібрана формула: +45 монет за синтез',science:'N₂ + 3H₂ ⇌ 2NH₃. Промисловий процес Габера—Боша потребує спеціальних умов і каталізатора. Тут збирається лише склад молекули.'},
 {id:'glass',level:25,name:'Основа скла',formula:'SiO₂',atoms:['Si','O','O'],benefit:'Зібрана формула: +45 монет за синтез',science:'SiO₂ — силіцій діоксид, основний компонент звичайного скла. Виробництво скла також потребує інших компонентів і високої температури.'},
 {id:'oxygen',level:30,name:'Дихання долини',formula:'O₂',atoms:['O','O'],condition:'light',benefit:'Зібрана формула: +45 монет за синтез',science:'O₂ — молекула кисню. Світло в цій задачі — умовний ігровий ключ; складання атомів не є лабораторною інструкцією.'},
 {id:'magnesia',level:35,name:'Захисна кераміка',formula:'MgO',atoms:['Mg','O'],condition:'heat',benefit:'Зібрана формула: +45 монет за синтез',science:'MgO — магній оксид, компонент вогнетривких матеріалів. Підігрів тут позначає режим головоломки, а не реальний рецепт.'},
 {id:'hydrogen',level:40,name:'Енергетичний резерв',formula:'H₂',atoms:['H','H'],condition:'catalyst',benefit:'Зібрана формула: +45 монет за синтез',science:'H₂ — молекулярний водень. Каталізатор у цій задачі — ігровий ключ, а не опис способу отримання водню.'},
 {id:'hematite',level:45,name:'Слід старої майстерні',formula:'FeO',atoms:['Fe','O'],condition:'heat',benefit:'Зібрана формула: +45 монет за синтез',science:'FeO — формула оксиду Феруму(II), відомого як вюстит: Fe +2, O −2. Гематит — інша сполука, Fe₂O₃ (Ферум(III) оксид). У природі склад вюститу може відхилятися від FeO.'},
 {id:'sulfur',level:50,name:'Аналіз вулканічного сліду',formula:'SO₂',atoms:['S','O','O'],condition:'cool',benefit:'Зібрана формула: +45 монет за синтез',science:'SO₂ — токсичний сульфур діоксид. Ми вивчаємо лише склад молекули; охолодження тут є умовним правилом задачі.'},
 {id:'nitrogen',level:55,name:'Атмосферна станція',formula:'N₂',atoms:['N','N'],condition:'cool',benefit:'Зібрана формула: +45 монет за синтез',science:'N₂ — основна складова земної атмосфери. Сортування атомів є моделлю складу, не синтезом речовини.'},
 {id:'ozone',level:60,name:'Щит над долиною',formula:'O₃',atoms:['O','O','O'],condition:'light',benefit:'Зібрана формула: +45 монет за синтез',science:'O₃ — озон, інша форма існування Оксигену. У природі важливі фотохімічні процеси. Тут не відтворюються реальні умови реакції.'}

];
export function completedMissionsForSave(raw){
 // Level 5 always required salt with the three starting elements. Other old
 // completions cannot be inferred from today's discovered elements or level.
 const completed=Array.isArray(raw?.completedMissions)?raw.completedMissions:raw?.level>5?['salt']:[];
 return [...new Set(completed.filter(id=>SUBSTANCES.some(q=>q.id===id)))];
}
export function missionsFor(level,discovered,completed=[]){
 const pool=SUBSTANCES.filter(q=>!completed.includes(q.id)&&q.level<=level&&q.atoms.every(s=>discovered.includes(s)));
 return pool.slice(0,level>=40?3:level>=20?2:1);
}
export function formulaMatches(tube,quest){return tube.length===quest.atoms.length&&quest.atoms.every(s=>tube.filter(x=>x===s).length===quest.atoms.filter(x=>x===s).length);}
export function formulaMove(t,a,b,quest,claimed=false){if(a===b||a===0||!t[a]?.length||!t[b]||t[b].length>=4||(claimed&&b===0))return null;const s=t[a].at(-1);if(b===0){if(t[0].filter(x=>x===s).length>=quest.atoms.filter(x=>x===s).length)return null;const next=t.map(x=>[...x]);next[0].push(next[a].pop());return next;}if(t[b].length&&t[b].at(-1)!==s)return null;const next=t.map(x=>[...x]);let n=0;for(let i=t[a].length-1;i>=0&&t[a][i]===s;i--)n++;n=Math.min(n,4-t[b].length);next[b].push(...next[a].splice(-n));return next;}
export function createMission(quest,level,discovered){const blockers=discovered.filter(s=>!quest.atoms.includes(s));const count=Math.min(blockers.length,level>=30?2:1),tubes=Array.from({length:7},()=>[]);for(let i=0;i<count;i++){tubes[1+i*2]=[blockers[i],blockers[i]];tubes[2+i*2]=[blockers[i],blockers[i]];}const shift=level%4;quest.atoms.forEach((s,i)=>tubes[1+(i+shift)%4].push(s));return {tubes,moves:quest.atoms.length+count+Math.max(2,7-Math.floor(level/10))};}
export function settleMission(t,quest,claimed=false){const tubes=t.map(x=>[...x]);const formula=!claimed&&formulaMatches(tubes[0],quest);if(formula)tubes[0]=[];const completed=[];for(let i=1;i<tubes.length;i++)if(tubes[i].length===4&&tubes[i].every(s=>s===tubes[i][0])){completed.push({index:i,symbol:tubes[i][0]});tubes[i]=[];}return {tubes,formula,completed,done:(claimed||formula)&&tubes.every(x=>!x.length)};}


/** Two visible phases: assemble the formula, then clear the remaining tubes.
 * Quests are gameplay models of composition, never real reaction instructions.
 */
export function missionProgress(tubes,quest,claimed=false){
 const needed=new Map();
 for(const symbol of quest.atoms)needed.set(symbol,(needed.get(symbol)||0)+1);
 const placed=claimed?quest.atoms.length:(tubes[0]||[]).length;
 if(!claimed)for(const symbol of tubes[0]||[])needed.set(symbol,Math.max(0,(needed.get(symbol)||0)-1));
 const missing=claimed?[]:[...needed].flatMap(([symbol,count])=>Array(count).fill(symbol));
 const remaining=tubes.slice(1).reduce((sum,tube)=>sum+tube.length,0);
 return {phase:claimed?'cleanup':'formula',placed,total:quest.atoms.length,missing,remaining,complete:claimed&&remaining===0};
}

/** Find a route to a finished mission, not just an arbitrary legal move.
 * Called only on explicit hint request to keep frame animation responsive.
 */
export function recommendedMissionMove(tubes,quest,claimed=false,maxStates=30000){
 const fingerprint=(board,done)=>String(done)+'/'+board.map(t=>t.join(',')).join('|');
 const queue=[{board:tubes.map(t=>[...t]),claimed,first:null}],seen=new Set([fingerprint(tubes,claimed)]);
 for(let cursor=0;cursor<queue.length&&cursor<maxStates;cursor++){
  const state=queue[cursor];
  for(let source=1;source<state.board.length;source++){
   for(let target=0;target<state.board.length;target++){
    const next=formulaMove(state.board,source,target,quest,state.claimed);
    if(!next)continue;
    const result=settleMission(next,quest,state.claimed),nowClaimed=state.claimed||result.formula;
    const first=state.first||{from:source,to:target};
    if(result.done)return first;
    const key=fingerprint(result.tubes,nowClaimed);
    if(!seen.has(key)){seen.add(key);queue.push({board:result.tubes,claimed:nowClaimed,first});}
   }
  }
 }
 return null;
}

export const REACTION_MODES={none:{name:'Без активації',icon:'○'},light:{name:'Світло',icon:'☼'},heat:{name:'Підігрів',icon:'↑'},cool:{name:'Охолодження',icon:'❄'},catalyst:{name:'Каталізатор',icon:'✧'}};
export function conditionReady(quest,mode){return !quest.condition||quest.condition===mode;}
export function missionTier(level){return level<20?'Склад речовини':level<30?'Серія формул':level<45?'Режими реактора':level<60?'Матеріалознавство':'Атмосферний цикл';}
