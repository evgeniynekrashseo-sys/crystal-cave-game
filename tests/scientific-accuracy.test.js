import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ATOMIC,CHEMISTRY,chemistryFor} from '../dist/progression.js';
import {ELEMENTS} from '../dist/elements-data.js';
import {SUBSTANCES} from '../dist/mission.js';
import {elementLesson,lessonHTML} from '../dist/element-learning.js';

// IUPAC oxidation-state convention: sum over any neutral compound is zero.
// Oxidation states differ from valence. For elemental forms O₂, N₂, H₂, O₃ the OS is 0.
const STATES={
 salt:{Na:1,Cl:-1},water:{H:1,O:-2},greenhouse:{C:4,O:-2},
 ammonia:{N:-3,H:1},glass:{Si:4,O:-2},oxygen:{O:0},
 magnesia:{Mg:2,O:-2},hydrogen:{H:0},hematite:{Fe:2,O:-2},
 sulfur:{S:4,O:-2},nitrogen:{N:0},ozone:{O:0}
};
const SUBS=Object.fromEntries('₀₁₂₃₄₅₆₇₈₉'.split('').map((v,i)=>[v,String(i)]));
const normalizeFormula=s=>[...s].map(ch=>SUBS[ch]??ch).join('');
function atomCounts(formula){
 const source=normalizeFormula(formula),tokens=[...source.matchAll(/([A-Z][a-z]?)(\d*)/g)];
 if(tokens.map(x=>x[0]).join('')!==source||!tokens.length)throw Error('Invalid formula: '+formula);
 const counts={};
 for(const [,symbol,n]of tokens){counts[symbol]=(counts[symbol]||0)+(n?Number(n):1);}
 return counts;
}
function sideCounts(side){
 const total={};
 for(const term of side.split(/\s+\+\s+/)){
  const match=term.trim().match(/^(\d+)?\s*(.*)$/);
  const coefficient=Number(match[1]||1);
  for(const [symbol,count] of Object.entries(atomCounts(match[2])))total[symbol]=(total[symbol]||0)+count*coefficient;
 }
 return total;
}

test('118 element symbols and atomic numbers remain unique and valid',()=>{
 assert.equal(Object.keys(ELEMENTS).length,118);
 assert.equal(ATOMIC.length,118);
 assert.equal(new Set(ATOMIC).size,118);
 for(const [index,symbol] of ATOMIC.entries()){
  const el=ELEMENTS[symbol];
  assert(el,'Missing element '+symbol);
  assert.equal(el.number,index+1,symbol);
  assert.equal(typeof el.english,'string',symbol);
  assert(Number(el.mass)>0,'Positive atomic mass for '+symbol);
  assert(el.configuration&&el.family&&el.state,'Missing sourced physical properties for '+symbol);
  assert.equal(typeof el.oxidation,'string',symbol+' oxidation field');
  if(!el.oxidation.trim())assert.equal(symbol,'Nh','Only nihonium has no oxidation states in the current PubChem dataset');
 }
});

test('12 mission formulas match their displayed atom counts and neutral oxidation-state sums',()=>{
 assert.equal(SUBSTANCES.length,12);
 assert.deepEqual(new Set(SUBSTANCES.map(q=>q.id)),new Set(Object.keys(STATES)));
 for(const mission of SUBSTANCES){
  const actual=mission.atoms.reduce((a,s)=>(a[s]=(a[s]||0)+1,a),{});
  const stated=atomCounts(mission.formula);
  assert.deepEqual(actual,stated,mission.id+' formula must match puzzle composition');
  const ox=STATES[mission.id];
  assert.deepEqual(Object.keys(ox).sort(),Object.keys(stated).sort(),mission.id+' requires each element to have an oxidation state');
  const charge=Object.entries(stated).reduce((sum,[symbol,count])=>sum+count*ox[symbol],0);
  assert.equal(charge,0,mission.id+' must be neutral');
  const elemental=Object.keys(stated).length===1;
  for(const [symbol,state] of Object.entries(ox)){
   if(elemental)assert.equal(state,0,mission.id+' elemental allotropes must have oxidation state 0');
   else {
    const source=ELEMENTS[symbol].oxidation.split(',').map(s=>Number(s.trim()));
    assert(source.includes(state),mission.id+' '+symbol+' oxidation '+state+' missing from PubChem record');
   }
  }
 }
});

test('every displayed real-chemistry reactor equation is atom balanced and discoverable in either order',()=>{
 assert.equal(Object.keys(CHEMISTRY).length,5);
 for(const [key,entry] of Object.entries(CHEMISTRY)){
  const [a,b]=key.split('+');
  assert.deepEqual(chemistryFor(a,b),entry,key+' forward');
  assert.deepEqual(chemistryFor(b,a),entry,key+' reversed');
  const [reactants,products]=entry.equation.split('→');
  assert(reactants&&products,key+' has a complete equation');
  assert.deepEqual(sideCounts(reactants),sideCounts(products),key+' must conserve atoms');
 }
 assert.match(chemistryFor('Na','Cl').equation,/2NaCl/);
 assert.equal(chemistryFor('Na','Fe'),null,'unrelated fantasy reaction cannot masquerade as real chemistry');
});

test('teaching cards keep oxidation state separate from context-specific valence',()=>{
 const examples={Na:'NaCl',Cl:'NaCl',Fe:'FeO',O:'H₂O',C:'CO₂',N:'NH₃',Mg:'MgO',Si:'SiO₂',S:'SO₂'};
 for(const [symbol,compound]of Object.entries(examples)){
  assert(elementLesson(symbol).valenceExample?.includes(compound),symbol+' needs context-specific valence');
  const html=lessonHTML(symbol);
  assert.match(html,/Ступені окиснення за PubChem/);
  assert.match(html,/Приклад валентності в конкретній сполуці/);
 }
 assert.match(elementLesson('Xe').fact,/XeF₂.*\+2/,'xenon zero state is not exhaustive');
 assert.match(lessonHTML('Og'),/ізотопу/,'synthetic elements are not assigned a natural standard atomic weight');
});

test('FeO is wustite, not hematite; NaCl is an ionic formula unit, not a molecule',()=>{
 const iron=SUBSTANCES.find(q=>q.id==='hematite');
 assert.equal(iron.formula,'FeO','keep existing mission/save ID intact');
 assert.match(iron.science,/вюстит/);
 assert.match(iron.science,/Fe₂O₃/);
 const salt=SUBSTANCES.find(q=>q.id==='salt');
 assert.match(salt.science,/Na⁺/);
 assert.match(salt.science,/Cl⁻/);
 assert.match(salt.science,/1:1/);
});
