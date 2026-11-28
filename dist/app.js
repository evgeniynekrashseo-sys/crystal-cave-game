import {readPreferences,PREF_KEY,makeBackup,restoreBackup} from './preferences.js?v=58';
import {missionsFor,createMission,formulaMove,settleMission,missionProgress,recommendedMissionMove,REACTION_MODES,conditionReady,missionTier} from './mission.js?v=59';
import {LiquidRenderer,bubblingSound} from './liquid.js?v=58';
import {initCity} from './city.js?v=56';
import {initExpansion} from './expansion.js?v=27';
import {tint,NAMES} from './progression.js?v=27';
import {experimentChallenge,experimentResult,clone,collectCompleted,completionReward,levelOutcome,createCertifiedLevel,budget,normalize,mechanicBlock,moveWithMechanics} from './engine.js?v=57';
const $=id=>document.getElementById(id);let save;try{save=normalize(JSON.parse(localStorage.getItem('chemlab_v50')))}catch{save=normalize(null)}
const prefs=readPreferences();let reactionMode='none';
const liquid=new LiquidRenderer(prefs.liquidMotion);
let settlement;let world;let missionQueue=[],missionIndex=-1,missionClaimed=false,missionRewards=[],missionCoins=0;
const activeMission=()=>missionIndex>=0?missionQueue[missionIndex]:null;let sortingUsed=0;let levelRun,puzzle,waveIndex=0,tubes,moves,history=[],selected=-1,assisted=false,reserve=false,locked=false,ended=false,completedLevel=false,seed=0,sound=true,ctx,storageWarn=false,mechanicState={frozenTurns:0,catalystClaimed:false,completed:0,crossFrozenTurns:0,crossFrozenTube:-1};
const persist=()=>{try{localStorage.setItem('chemlab_v50',JSON.stringify(save))}catch{storageWarn=true;}};
const say=s=>$('feedback').textContent=s;
function tone(f=500){if(!sound)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(f,ctx.currentTime);o.frequency.exponentialRampToValueAtTime(f*.55,ctx.currentTime+.15);g.gain.setValueAtTime(.045,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.2);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.21)}catch{}}
function gurgle(){if(!sound)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume().catch(()=>{});bubblingSound(ctx)}catch{}}
function newSeed(){return crypto.getRandomValues(new Uint32Array(1))[0]}
function waveState(completed=mechanicState.completed||0){return{frozenTurns:puzzle.mechanics.frozen?.turns||0,catalystClaimed:false,completed,crossFrozenTurns:0,crossFrozenTube:-1};}
function start(exact=false){if(locked)return;$('level-sheet').open=false;missionQueue=missionsFor(save.level,save.discovered,save.completedMissions);missionIndex=-1;missionClaimed=false;missionRewards=[];missionCoins=0;seed=exact?seed:newSeed();const symbols=world.symbols();if(!exact||!levelRun||levelRun.level!==save.level)levelRun=createCertifiedLevel(symbols,save.level,seed,exact?[]:save.recentPuzzles);waveIndex=0;puzzle=levelRun.waves[waveIndex];tubes=clone(puzzle.tubes);moves=levelRun.waves.reduce((sum,wave)=>sum+budget(wave,save.level),0);sortingUsed=0;history=[];selected=-1;assisted=false;reserve=false;ended=false;completedLevel=false;mechanicState={frozenTurns:puzzle.mechanics.frozen?.turns||0,catalystClaimed:false,completed:0,crossFrozenTurns:0,crossFrozenTube:-1};save.recentPuzzles=[...save.recentPuzzles.filter(k=>k!==levelRun.key),levelRun.key].slice(-3);persist();world.onStart();$('modal').close();render();say(storageWarn?'Збереження недоступне у цьому браузері':'Торкнись колби, потім обери, куди перелити');}
function mechanicTags(){
 if(activeMission())return [`Місія ${missionIndex+1} / ${missionQueue.length}`,`Колба 01 · ${activeMission().formula}`];
 const tags=[`Складність ${'◆'.repeat(puzzle.profile.rank)}`];
 if(levelRun.waves.length>1)tags.push(`Хвиля ${waveIndex+1} / ${levelRun.waves.length}`);
 if(puzzle.mechanics.frozen)tags.push(mechanicState.frozenTurns?`❄ Кріо-замок · ${mechanicState.frozenTurns} ${mechanicState.frozenTurns===1?'хід':'ходи'}`:'✓ Кріо-замок відкрито');
 if(puzzle.mechanics.catalyst)tags.push(`✦ Каталізатор ${puzzle.mechanics.catalyst.target} · +${puzzle.mechanics.catalyst.bonus} ходи`);
 if(puzzle.mechanics.stabilizer)tags.push(`⇣ Стабілізатор приймає лише ${puzzle.mechanics.stabilizer.target}`);
 return tags;
}
function advanceMechanics(){
 const notices=[];
 if(mechanicState.frozenTurns>0){
   mechanicState.frozenTurns--;
   if(!mechanicState.frozenTurns)notices.push('❄ Кріо-замок відкрито');
 }
 if(mechanicState.crossFrozenTurns>0){
   mechanicState.crossFrozenTurns--;
   if(!mechanicState.crossFrozenTurns){notices.push('❄ Реакційний лід розтанув');mechanicState.crossFrozenTube=-1;}
 }
 const catalyst=puzzle.mechanics.catalyst;
 if(catalyst&&!mechanicState.catalystClaimed){
   const tube=tubes[catalyst.tube];
   if(tube?.length===4&&tube.every(s=>s===catalyst.target)){
     mechanicState.catalystClaimed=true;
     moves+=catalyst.bonus;
     notices.push(`✦ Каталізатор: +${catalyst.bonus} ходи`);
     tone(720);
   }
 }
 return notices.join(' · ');
}
async function synthesisFx(completed,rewardEach){
 const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?160:760;
 for(const {index,symbol} of completed){
   const tube=document.querySelector(`[data-tube="${index}"]`);
   if(!tube)continue;
   tube.classList.add('synthesizing');
   const rect=tube.getBoundingClientRect(),fx=document.createElement('div');
   fx.className='synthesis-reward';
   fx.style.left=`${rect.left+rect.width/2}px`;
   fx.style.top=`${rect.top+rect.height*.38}px`;
   fx.innerHTML=`<b>+${rewardEach} ✦</b><small>${symbol} · СИНТЕЗ</small>`;
   document.body.append(fx);
   setTimeout(()=>fx.remove(),duration+180);
 }
 navigator.vibrate?.([18,35,28]);
 tone(940);
 await new Promise(resolve=>setTimeout(resolve,duration));
}
async function refillWave(){
 const completed=mechanicState.completed;
 waveIndex++;
 const nextWave=levelRun?.waves?.[waveIndex];
 if(!nextWave){
   // A stale/corrupt run must never leave the player on an empty board.
   waveIndex=Math.max(0,(levelRun?.waves?.length||1)-1);
   puzzle=levelRun?.waves?.[waveIndex]||puzzle;
   tubes=[];
   locked=false;
   return false;
 }
 puzzle=nextWave;
 tubes=clone(puzzle.tubes);
 if(reserve)tubes.push([]);
 mechanicState=waveState(completed);
 selected=-1;
 render();
 $('board').classList.add('refilling');
 tone(610);
 await new Promise(resolve=>setTimeout(resolve,matchMedia('(prefers-reduced-motion: reduce)').matches?120:620));
 $('board').classList.remove('refilling');
 render();
 return true;
}
function render(){
 document.querySelectorAll('#city-button,#lab-button').forEach(el=>el.hidden=!prefs.cityEnabled);
 const complete=mechanicState.completed||0;
 $('gold').textContent=save.gold;
 $('level').textContent=String(save.level).padStart(2,'0');
 $('moves').textContent=moves;
 $('completed').textContent=`${complete} / ${levelRun.totalGroups}`;
 $('mastery').textContent=save.nug;
 $('discovered').textContent=`${save.discovered.length} / 118`;
 $('chapter').textContent=save.level<4?'РОЗДІЛ I · ПЕРШЕ СВІТЛО':save.level<8?'РОЗДІЛ II · СПЕКТР':save.level<15?'РОЗДІЛ III · РЕЗОНАНС':save.level<25?'РОЗДІЛ IV · ВЕЛИКИЙ СИНТЕЗ':save.level<45?'РОЗДІЛ V · ЛАНЦЮГОВА РЕАКЦІЯ':'РОЗДІЛ VI · КВАНТОВИЙ РУБІЖ';
 $('level-modifier').innerHTML=mechanicTags().map(tag=>`<span>${tag}</span>`).join('');
 $('game').dataset.density=tubes.length>=9?'dense':'normal';
 $('undo').disabled=!history.length||locked||ended;
 $('reserve').disabled=reserve||locked||ended||!!activeMission();
 $('hint').disabled=locked||ended;
 $('restart').disabled=locked;
 $('board').innerHTML=tubes.map((t,i)=>{
   const done=t.length===4&&t.every(s=>s===t[0]);
   const frozen=!activeMission()&&((puzzle.mechanics.frozen?.tube===i&&mechanicState.frozenTurns>0)||(mechanicState.crossFrozenTube===i&&mechanicState.crossFrozenTurns>0));
   const catalyst=!activeMission()&&puzzle.mechanics.catalyst?.tube===i&&!mechanicState.catalystClaimed;
   const gate=!activeMission()&&puzzle.mechanics.stabilizer?.tube===i;
   const badge=activeMission()&&i===0?activeMission().formula:frozen?'❄':gate?`⇣${puzzle.mechanics.stabilizer.target}`:catalyst?`✦${puzzle.mechanics.catalyst.target}`:'';
   const note=frozen?', кріо-замок':gate?`, стабілізатор лише для ${puzzle.mechanics.stabilizer.target}`:catalyst?', каталізатор':'';
   return `<button class="tube-wrap ${selected===i?'selected':''} ${done?'done':''} ${frozen?'frozen-tube':''} ${catalyst?'catalyst-tube':''} ${gate?'gate-tube':''}" data-tube="${i}" aria-label="Колба ${i+1}: ${t.length?t.join(', '):'порожня'}${note}" aria-pressed="${selected===i}" ${frozen?'aria-disabled="true"':''}><img class="glass-sprite" src="tube-glass.webp" alt="" aria-hidden="true"><span class="rim"></span><span class="tube"><canvas class="liquid-canvas" aria-hidden="true"></canvas>${t.map(s=>`<span class="token" style="--c:${tint(s)}">${s}</span>`).join('')}</span>${badge?`<span class="tube-badge">${badge}</span>`:''}<span class="tube-number">${done?'✓':String(i+1).padStart(2,'0')}</span></button>`;
 }).join('');
 liquid.sync(tubes,selected);
 const brief=$('experiment-brief');
 if(brief){
  const challenge=experimentChallenge(save.level);
  $('goal-summary').textContent=activeMission()?`Замовлення · ${activeMission().formula}`:missionQueue.length?`Далі · ${missionQueue.map(q=>q.formula).join(' · ')}`:`Бонус · ${challenge.name}`;
  const target=Math.ceil(levelRun.waves.reduce((n,w)=>n+w.solution.length,0)*1.2);
  const detail=challenge.precision?`Сортування: ${sortingUsed} / ${target} ходів для бонусу`:assisted?'Допомогу використано. Основні нагороди залишаються доступними.':challenge.description;
  brief.innerHTML=`<div><b>${challenge.name}</b><span>+${challenge.bonus} монет</span></div><p>${detail}</p><progress max="${levelRun.totalGroups}" value="${complete}" aria-label="Зібрано груп"></progress>`;
  brief.hidden=!!activeMission()||ended;
 }
 const quest=activeMission(),card=$('formula-quest');card.hidden=completedLevel||(!quest&&!missionQueue.length);
 if(completedLevel){$('objective').textContent='Експеримент завершено';card.innerHTML='';return;}
 if(quest){
  const progress=missionProgress(tubes,quest,missionClaimed);
  $('objective').textContent=missionClaimed?`Формула ${quest.formula} готова · очисть колби (${progress.remaining} шарів)`:`Збери ${quest.formula} у колбі 01 · ${progress.placed}/${progress.total}`;
  const status=missionClaimed?`✓ Формулу зібрано · залишилося очистити ${progress.remaining} шарів`:`Формула ${progress.placed}/${progress.total} · ще потрібно: ${progress.missing.join(' + ')}`;
  const guidance=missionClaimed?'Крок 2/2 · Збирай решту шарів у четвірки. Формула вже зарахована.':'Крок 1/2 · Перенеси потрібні атоми в колбу 01, потім очисть інші колби.';
  const rewardInfo=prefs.cityEnabled?quest.benefit:'Бонус +45 монет за формулу буде нараховано після завершення експерименту';
  card.innerHTML=`<b>${quest.name} · ${quest.formula}</b><span>${status}</span><small>${guidance}</small><small>${rewardInfo}</small>${!missionClaimed?'<small>Звичайний «Реактор» — окремий режим і не завершує цю місію.</small>':''}${quest.condition&&!missionClaimed?`<div class="reaction-console"><b>${missionTier(save.level)} · ${REACTION_MODES[quest.condition].name}</b><span>Обери режим до додавання атомів. Це умовні правила гри.</span><div>${Object.entries(REACTION_MODES).filter(([id])=>id!=='none').map(([id,m])=>`<button data-reaction-mode="${id}" aria-pressed="${reactionMode===id}" class="${reactionMode===id?'chosen':''}">${m.icon} ${m.name}</button>`).join('')}</div></div>`:''}<details><summary>Хімічна довідка</summary><p>${quest.science}</p></details>`;
 }
 else {$('objective').textContent='Збери по 4 однакові елементи у колбах';card.innerHTML=missionQueue.length?`<b>${prefs.cityEnabled?'Замовлення міста':'Дослідницький цикл'}</b><span>Після сортування: ${missionQueue.map(q=>q.formula).join(' · ')}</span><small>Синтезуй речовини, щоб покращити поселення</small>`:'';}
 card.querySelectorAll('[data-reaction-mode]').forEach(button=>button.onclick=()=>{if(locked)return;reactionMode=button.dataset.reactionMode;render();say(conditionReady(quest,reactionMode)?'Реактор готовий. Збирай формулу.':'Звір режим із завданням.');});
}
$('board').addEventListener('click',async e=>{
 const button=e.target.closest('[data-tube]');
 if(!button||locked||ended)return;
 const b=Number(button.dataset.tube);
 if(activeMission()){await missionClick(b);return;}
 const frozen=(puzzle.mechanics.frozen?.tube===b&&mechanicState.frozenTurns>0)||(mechanicState.crossFrozenTube===b&&mechanicState.crossFrozenTurns>0);
 if(selected<0){
   if(frozen){const turns=mechanicState.crossFrozenTube===b?mechanicState.crossFrozenTurns:mechanicState.frozenTurns;say(`❄ Колба ${b+1} відкриється через ${turns} ${turns===1?'успішний хід':'успішні ходи'}`);tone(190);return;}
   if(tubes[b].length){selected=b;tone(420);render();say(`Колба ${b+1} обрана · обери колбу з ${tubes[b].at(-1)} або порожню`);}
   return;
 }
 if(selected===b){selected=-1;render();return;}
 const a=selected,block=mechanicBlock(tubes,a,b,puzzle.mechanics,mechanicState);
 const next=moveWithMechanics(tubes,a,b,puzzle.mechanics,mechanicState);
 if(!next){
   const sourceSymbol=tubes[a]?.at(-1),targetSymbol=tubes[b]?.at(-1);
   if(!['frozen','cross-frozen'].includes(block)&&sourceSymbol&&targetSymbol&&sourceSymbol!==targetSymbol){
     const reaction=world.crossReaction(sourceSymbol,targetSymbol);
     if(reaction){
       selected=-1;
       if(reaction.recipe.type==='freeze'){mechanicState.crossFrozenTube=b;mechanicState.crossFrozenTurns=1;}
       if(reaction.recipe.type==='blast')moves++;
       render();
       say(`⚗ Крос-реакція: ${reaction.text}${reaction.recipe.type==='blast'?' · +1 хід':''}${reaction.recipe.type==='freeze'?' · колбу заморожено на 1 хід':''}`);
       return;
     }
   }
   if(block==='frozen')say(`❄ Кріо-замок ще активний: ${mechanicState.frozenTurns} ${mechanicState.frozenTurns===1?'хід':'ходи'}`);
   else if(block==='cross-frozen')say('❄ Колба заморожена крос-реакцією до наступного успішного ходу');
   else if(block==='stabilizer')say(`⇣ Стабілізатор цієї колби приймає лише ${puzzle.mechanics.stabilizer.target}`);
   else{
     if(tubes[b].length&&!frozen)selected=b;
     say('Переливай на такий самий елемент або в порожню колбу');
   }
   render();tone(160);return;
 }
 locked=true;
 history.push({tubes:clone(tubes),moves,sortingUsed,gold:save.gold,waveIndex,mechanicState:{...mechanicState}});
 navigator.vibrate?.(12);
 try{await liquid.pour(a,b,next,gurgle)}catch{gurgle();}
 tubes=next;
 sortingUsed++;
 moves--;
 selected=-1;
 const mechanicNotice=advanceMechanics();
 const synthesis=collectCompleted(tubes);
 let synthesisNotice='';
 if(synthesis.completed.length){
   const rewardEach=completionReward(save.level);
   render();
   await synthesisFx(synthesis.completed,rewardEach);
   tubes=synthesis.tubes;
   mechanicState.completed+=synthesis.completed.length;
   const reward=completionReward(save.level,synthesis.completed.length);
   save.gold+=reward;
   persist();
   synthesisNotice=`⚗ Чистий синтез: +${reward} монет`;
 }
 const outcome=levelOutcome(tubes,waveIndex,levelRun.waves.length);
 try{world.onMove()}catch{persist()}
if(outcome==='wave'){
   const refilled=await refillWave();
   locked=false;
   render();
   if(!refilled){if(missionQueue.length)beginMission(0);else win();return;}
   say(`Нова хвиля ${waveIndex+1} / ${levelRun.waves.length} · у колбах з’явилися нові елементи`);
   return;
 }
 locked=false;
 render();
 if(outcome==='win'){if(missionQueue.length)beginMission(0);else win();return;}
 else if(moves<=0)lose();
 else say([synthesisNotice,mechanicNotice].filter(Boolean).join(' · ')||'Добре! Продовжуй збирати однакові елементи');
});
function beginMission(index){
 missionIndex=index;missionClaimed=false;reactionMode='none';const stage=createMission(activeMission(),save.level,save.discovered);tubes=stage.tubes;moves=stage.moves;selected=-1;history=[];ended=false;locked=false;$('level-sheet').open=true;render();say(`Місія ${activeMission().formula}: збери потрібні атоми у колбі 01, потім очисть решту колб. Звичайний «Реактор» — окремий режим.`);
}
async function missionClick(b){
 const quest=activeMission();
 if(selected<0){if(b===0){say(missionClaimed?'Формулу вже зібрано. Очисть решту колб.':'Колба 01 — реактор місії. Обери потрібний атом в іншій колбі.');return;}if(tubes[b].length){selected=b;render();}return;}
 if(selected===b){selected=-1;render();return;}
 if(b===0&&missionClaimed){say('Формулу вже зараховано. Тепер очисть решту колб.');return;}
 if(b===0&&!conditionReady(quest,reactionMode)){say('Для цієї формули обери режим: '+REACTION_MODES[quest.condition].name);return;}
 const a=selected,next=formulaMove(tubes,a,b,quest,missionClaimed);
 if(!next){say(b===0?'Цього елемента вже достатньо або його немає у формулі.':'Переливай на такий самий елемент або у вільну колбу.');return;}
 locked=true;history.push({tubes:clone(tubes),moves,gold:save.gold,waveIndex,mechanicState:{...mechanicState},missionIndex,missionClaimed,missionRewards:[...missionRewards],missionCoins});
 try{await liquid.pour(a,b,next,gurgle)}catch{gurgle()}
 tubes=next;moves--;selected=-1;const result=settleMission(tubes,quest,missionClaimed);
 if(result.formula||result.completed.length){render();await synthesisFx([...result.completed,...(result.formula?[{index:0,symbol:quest.formula}]:[])],result.formula?45:completionReward(save.level));}
 tubes=result.tubes;if(result.formula){missionClaimed=true;missionRewards.push(quest);missionCoins+=45;}missionCoins+=completionReward(save.level,result.completed.length);persist();locked=false;render();
 if(result.done){if(missionIndex+1<missionQueue.length){beginMission(missionIndex+1);return;}win();return;}
 if(moves<=0){lose();return;}say(result.formula?`✓ ${quest.formula} зібрано! Очисть решту колб. Нагорода нарахується після завершення експерименту.`:missionClaimed?'Збирай решту шарів по 4. Реактор місії вже завершено.':'Потрібні атоми — у колбу 01; інші шари збирай по 4.');
}
function modal(html){$('modal').classList.remove('wide');$('modalbody').innerHTML=html;$('close').textContent=completedLevel?'Наступний експеримент →':'Закрити';if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0;}
$('close').onclick=()=>{if(completedLevel)start();else $('modal').close();};
function win(){
 if(ended)return;
 ended=true;
 completedLevel=true;
 // Commit formula progress with the completed experiment, never with a partial
 // reaction that can still be undone or fail during impurity cleanup.
 save.completedMissions=[...new Set([...save.completedMissions,...missionRewards.map(q=>q.id)])];
 missionQueue=[];missionIndex=-1;missionClaimed=false;reactionMode='none';
 $('level-sheet').open=false;
 const l=save.level,result=experimentResult(l,{assisted,used:sortingUsed,par:levelRun.waves.reduce((n,w)=>n+w.solution.length,0)}),reward=70+l*8+Math.min(80,moves*3)+result.bonus,known=new Set(save.discovered);
 save.gold+=reward+missionCoins;save.xp+=25+l*2;save.score+=100+l*10+moves*5;save.streak++;save.bestStreak=Math.max(save.streak,save.bestStreak);if(!assisted)save.nug++;save.level++;
 // Meta progression is secondary: even a storage/UI failure must never block level completion.
 let unlocked=null;
 try{unlocked=world.onWin(!assisted)}catch{unlocked=save.discovered.find(symbol=>!known.has(symbol))||null}
 settlement?.won(save.level);for(const q of missionRewards)settlement?.discover(q.id);
 persist();
 try{render()}catch{}
 $('level').textContent=String(l).padStart(2,'0');
 tone(880);
 modal(`<div class="eyebrow">${unlocked?'НОВИЙ ЕЛЕМЕНТ ПЕРІОДИЧНОЇ ТАБЛИЦІ':'ЕКСПЕРИМЕНТ '+l+' ЗАВЕРШЕНО'}</div>${unlocked?`<div class="unlock-orbit" style="--el:${tint(unlocked)}"><small>${save.discovered.length}</small><b>${unlocked}</b></div><h2>Відкрито ${NAMES[unlocked]||unlocked}</h2><p>Елемент ${unlocked} додано до періодичної таблиці та наступних експериментів · +3 ◈</p><button class="primary" id="open-map">Відкрити у таблиці →</button>`:`<div class="reward">✦</div><h2>Чистий синтез!</h2>`}${missionRewards.length?`<p>Відкриття для міста: ${missionRewards.map(q=>q.formula).join(', ')}<br>Покращення вже діють у поселенні.</p>`:''}<div class="experiment-stars" aria-label="${result.stars} з 3 зірок">${'★'.repeat(result.stars)}${'☆'.repeat(3-result.stars)}</div><p>${result.met?`${result.challenge.name}: +${result.bonus} монет за додаткову ціль`:'Додаткову ціль можна підкорити в наступному експерименті'}</p><p>+${reward+missionCoins} монет${missionCoins?` (включно з ${missionCoins} монетами за місії)`:''} · +${25+l*2} XP<br>${assisted?'Експеримент із підтримкою':'+1 кристал майстерності'} · Серія ${save.streak}</p><button class="secondary" id="next">Експеримент ${save.level} →</button>`);
 if(unlocked)$('open-map').onclick=()=>world.atlas(unlocked);
 $('next').onclick=()=>start();
}
function lose(){ended=true;completedLevel=false;save.streak=0;persist();render();modal('<div class="reward">↻</div><h2>Спробуй інший шлях</h2><p>Ходи закінчилися. Цей експеримент має розв’язок. Почни ще раз або візьми нову комбінацію.</p><button class="primary" id="retry">Повторити цей рівень</button><button class="secondary" id="shuffle">Нова комбінація</button>');$('retry').onclick=()=>start(true);$('shuffle').onclick=()=>start();}
$('undo').onclick=()=>{if(locked||ended||!history.length)return;const h=history.pop();sortingUsed=h.sortingUsed??sortingUsed;waveIndex=h.waveIndex;puzzle=levelRun.waves[waveIndex];tubes=h.tubes;moves=h.moves;save.gold=h.gold;mechanicState=h.mechanicState;if(h.missionIndex!==undefined){missionIndex=h.missionIndex;missionClaimed=h.missionClaimed;missionRewards=h.missionRewards;missionCoins=h.missionCoins??missionCoins;}assisted=true;selected=-1;persist();render();say('Хід скасовано · монети за синтез повернено');};
$('hint').onclick=()=>{
 if(locked||ended)return;
 const quest=activeMission();
 if(quest){
  const recommended=recommendedMissionMove(tubes,quest,missionClaimed);
  if(recommended){
   assisted=true;selected=recommended.from;render();
   for(const i of [recommended.from,recommended.to])document.querySelector(`[data-tube="${i}"]`)?.classList.add('hinted');
   say(`Рекомендований хід: колба ${recommended.from+1} → колба ${recommended.to+1}${recommended.to===0&&!conditionReady(quest,reactionMode)?` · спочатку обери режим «${REACTION_MODES[quest.condition].name}»`:''}`);return;
  }
  say('Розв’язок не знайдено для поточного стану. Скасуй останній хід або перезапусти місію.');return;
 }
 assisted=true;for(let a=0;a<tubes.length;a++)for(let b=0;b<tubes.length;b++)if(moveWithMechanics(tubes,a,b,puzzle.mechanics,mechanicState)){selected=a;render();for(const i of [a,b])document.querySelector(`[data-tube="${i}"]`)?.classList.add('hinted');say(`Можливий хід: колба ${a+1} → колба ${b+1}`);return}
 say('Немає доступних ходів. Скасуй хід або додай колбу');
};
$('reserve').onclick=()=>{if(reserve||locked||ended||activeMission())return;reserve=true;assisted=true;tubes.push([]);selected=-1;render();say('Резервна колба готова · використано допомогу');};
$('restart').onclick=()=>{if(locked)return;modal('<h2>Почати заново?</h2><p>Поточні ходи буде скинуто. Монети та відкриття збережуться.</p><button class="primary" id="same">Та сама комбінація</button><button class="secondary" id="new">Нова комбінація</button>');$('same').onclick=()=>start(true);$('new').onclick=()=>start();};
$('collection').onclick=()=>world.atlas();
$('settings').onclick=()=>{modal(`<h2>Лабораторія</h2><p>Збери 4 однакові символи в одній колбі. Завершена речовина синтезується, зникає та приносить монети. Переноситься верхня група однакових символів. Перемога без допомоги дає кристал майстерності.</p><button class="secondary" id="sound">Звук: ${sound?'увімкнено':'вимкнено'}</button><button class="secondary" id="liquid-motion">Анімація рідини: ${{full:'повна',reduced:'зменшена',system:'як на пристрої'}[prefs.liquidMotion]}</button><button class="secondary" id="city-toggle" role="switch" aria-checked="${prefs.cityEnabled}">Місто: ${prefs.cityEnabled?'увімкнено':'вимкнено'}</button><p class="fine">Коли місто вимкнено, виробництво на паузі. Будівлі, персонажі, артефакти та квести зберігаються. Формули доступні в обох режимах.</p><button class="secondary" id="calm-toggle" role="switch" aria-checked="${prefs.calm}">Спокійна анімація міста: ${prefs.calm?'так':'ні'}</button><button class="secondary" id="backup-export">Завантажити копію прогресу</button><label class="backup-import">Відновити копію<input id="backup-import" type="file" accept="application/json,.json"></label><p id="backup-status" role="status"></p><a href="privacy.html" target="_blank" rel="noopener">Приватність і підтримка</a><p>Оформлення колб · ${save.nug} кристалів</p><div class="skins">${[['default',0,'Класичне скло'],['neon',3,'Неонове скло'],['violet',6,'Фіолетове скло'],['gold',10,'Золоте скло']].map(([s,n,title])=>`<button data-skin="${s}" ${save.nug<n?'disabled':''}>${title} ${n?'· '+n+' ✦':''}</button>`).join('')}</div><p>Рекордна серія: ${save.bestStreak} · Рахунок: ${save.score}<br>Прогрес зберігається на цьому пристрої</p>`);$('liquid-motion').onclick=()=>{const modes=['full','reduced','system'];prefs.liquidMotion=modes[(modes.indexOf(prefs.liquidMotion)+1)%modes.length];liquid.setMotion(prefs.liquidMotion);try{localStorage.setItem(PREF_KEY,JSON.stringify(prefs))}catch{say('Не вдалося зберегти налаштування.')}render();$('settings').click()};$('city-toggle').onclick=()=>{prefs.cityEnabled=!prefs.cityEnabled;try{localStorage.setItem(PREF_KEY,JSON.stringify(prefs))}catch{say('Не вдалося зберегти налаштування.')}render();$('settings').click()};
 $('calm-toggle').onclick=()=>{prefs.calm=!prefs.calm;try{localStorage.setItem(PREF_KEY,JSON.stringify(prefs))}catch{}$('settings').click()};
 $('backup-export').onclick=()=>{const blob=new Blob([JSON.stringify(makeBackup(localStorage),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='ChemLab-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 $('backup-import').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>4000000)throw Error('Файл завеликий.');const data=JSON.parse(await file.text());if(!confirm('Замінити поточний прогрес даними з цієї копії?'))return;restoreBackup(data,localStorage);location.reload()}catch(error){$('backup-status').textContent=error.message||'Не вдалося відновити копію.'}};
 $('sound').onclick=()=>{sound=!sound;$('sound').textContent=`Звук: ${sound?'увімкнено':'вимкнено'}`;try{localStorage.setItem('chemlab_sound',String(sound))}catch{}};document.querySelectorAll('[data-skin]').forEach(b=>{if(b.tagName==='BUTTON')b.onclick=()=>{const s=b.dataset.skin;$('game').dataset.skin=s;try{localStorage.setItem('chemlab_cosmetic',s)}catch{};b.textContent+=' ✓';}});};
try{sound=localStorage.getItem('chemlab_sound')!=='false';const s=localStorage.getItem('chemlab_cosmetic');const thresholds={default:0,neon:3,violet:6,gold:10};if(s in thresholds&&save.nug>=thresholds[s])$('game').dataset.skin=s}catch{}
world=initExpansion({core:()=>save,persist,render,modal,say,tone,attempt:()=>({ended,locked})});
settlement=initCity({enabled:()=>prefs.cityEnabled,calm:()=>prefs.calm,core:()=>save,canOpen:()=>!locked,render,trade(amount){save.gold+=amount;history=[];persist();render()}});
$('city-button').onclick=settlement.open;
$('lab-button').onclick=settlement.open;
function showTutorial(){let seen=false;try{seen=localStorage.getItem('chemlab_tutorial_v1')==='1'}catch{}if(seen)return;modal(`<div class="eyebrow">ЛАСКАВО ПРОСИМО ДО CHEMLAB</div><div class="tutorial-orb">⚗</div><h2>Твоя ціль — місто відкриттів</h2><p>Сортуй елементи у пробірках, збирай по 4 однакові шари та запускай синтез. Завершені групи зникають і дають монети.</p><div class="tutorial-steps"><div><b>1</b><span>Торкнись пробірки, щоб взяти верхній шар.</span></div><div><b>2</b><span>Перелий його на такий самий елемент або в порожню колбу.</span></div><div><b>3</b><span>Відкривай елементи на карті, проводь реакції та розвивай Місто.</span></div></div><p class="fine">Реакції позначені як наукові формули; деякі ефекти — ігрова симуляція для безпечного навчання.</p><button class="primary" id="tutorial-go">Почати перший експеримент →</button>`);$('tutorial-go').onclick=()=>{try{localStorage.setItem('chemlab_tutorial_v1','1')}catch{}$('modal').close();say('Підказка: спочатку знайди колбу з вільним місцем або таким самим верхнім елементом')};}
start();showTutorial();if('serviceWorker'in navigator&&!window.Capacitor?.isNativePlatform?.())navigator.serviceWorker.register('./sw.js?v=56').catch(()=>{});


