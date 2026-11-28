import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SUBSTANCES,createMission,formulaMove,settleMission,missionProgress,recommendedMissionMove,missionsFor} from '../dist/mission.js';
import {POOL} from '../dist/engine.js';

test('NaCl guidance shows the exact missing atoms and a distinct cleanup phase',()=>{
 const quest=SUBSTANCES.find(q=>q.id==='salt');
 let tubes=[[],['Na'],['Cl'],[],[],[],[]];
 assert.deepEqual(missionProgress(tubes,quest).missing,['Na','Cl']);
 let next=formulaMove(tubes,1,0,quest);
 let state=settleMission(next,quest,false);
 assert.equal(state.formula,false);
 assert.deepEqual(missionProgress(state.tubes,quest).missing,['Cl']);
 next=formulaMove(state.tubes,2,0,quest);
 state=settleMission(next,quest,false);
 assert.equal(state.formula,true);
 const progress=missionProgress(state.tubes,quest,true);
 assert.equal(progress.phase,'cleanup');
 assert.equal(progress.placed,2);
 assert.equal(progress.missing.length,0);
 assert.equal(progress.complete,true);
 assert.equal(formulaMove(state.tubes,2,0,quest,true),null,'claimed reactor remains closed');
});

test('every available formula quest has a guided path to completion within its move budget',()=>{
 for(const quest of SUBSTANCES){
  const stage=createMission(quest,quest.level,POOL);
  let board=stage.tubes,claimed=false,done=false,turns=0,formulas=0;
  while(!done&&turns<=stage.moves){
   const plan=recommendedMissionMove(board,quest,claimed);
   assert(plan,quest.id+' must offer a guided solution after '+turns+' steps');
   const next=formulaMove(board,plan.from,plan.to,quest,claimed);
   assert(next,quest.id+' hint must be a legal move');
   const result=settleMission(next,quest,claimed);
   if(result.formula){claimed=true;formulas++;}
   board=result.tubes;done=result.done;turns++;
  }
  assert(done,quest.id+' must finish within '+stage.moves+' moves');
  assert.equal(formulas,1,quest.id+' formula must be claimed exactly once');
  assert(board.every(t=>!t.length),quest.id+' must clear all tubes');
 }
});

test('claimed formula cannot be reassembled after the initial synthesis',()=>{
 const quest=SUBSTANCES.find(q=>q.id==='salt');
 assert.equal(formulaMove([[],['Na'],['Cl'],[],[],[],[]],1,0,quest,true),null);
 assert(missionsFor(6,POOL,['salt']).every(q=>q.id!=='salt'));
});

test('mission bonus remains pending until the entire level is won',()=>{
 const app=readFileSync(new URL('../dist/app.js',import.meta.url),'utf8');
 assert(app.includes('missionCoins+=45'));
 assert(app.includes('save.gold+=reward+missionCoins'));
 assert(app.includes('missionCoins=0;seed=exact?seed:newSeed()'));
 assert(!app.includes('missionRewards.push(quest);save.gold+=45'));
 assert(app.includes('recommendedMissionMove(tubes,quest,missionClaimed)'));
});
