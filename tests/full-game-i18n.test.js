import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const locales=['en','es','pt-BR','hi','id','tr','ja','ko','de','fr','ar','th','vi','zh-Hans','ru'];
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const dictionaries=Object.fromEntries(locales.map(locale=>[locale,JSON.parse(read('dist/i18n/'+locale+'.json'))]));
const refKeys=Object.keys(dictionaries.en);
const chem=['Fe₂O₃','H₂SO₄','FeCl₃','SiO₂','XeF₂','NH₃','NaCl','FeO','MgO','H₂O','CO₂','SO₂','Na⁺','Cl⁻','Mg²⁺','Fe³⁺','Fe²⁺','N₂','O₃','O₂','H₂'];
const formulaRegex=new RegExp(chem.join('|'),'g');
import {ELEMENTS} from '../dist/elements-data.js';
test('all 118 chemical element names are available in every locale and English matches PubChem',()=>{
 for(const entry of Object.values(ELEMENTS)){
  for(const locale of locales)assert(dictionaries[locale][entry.name],locale+' missing '+entry.name);
  assert.equal(dictionaries.en[entry.name],entry.english,entry.name+' official English name');
 }
});

test('full ChemLab catalogs cover all 16 locales and 1205 UI, science, city and element-name phrases',()=>{
 assert.equal(locales.length+1,16);
 assert.equal(refKeys.length,1205);
 for(const locale of locales){
  const dict=dictionaries[locale];
  assert.deepEqual(Object.keys(dict),refKeys,'Full original phrase catalog must match English for '+locale);
  assert.equal(Object.keys(dict).length,1205);
  for(const [source,target]of Object.entries(dict)){
   assert(typeof target==='string'&&target.trim().length,'Missing translation '+locale+' '+source);
   assert(!target.includes('⟪CHEMFORM'),'Leaked scientific placeholder '+locale);
   if(locale!=='ru')assert.doesNotMatch(target,/[ІіЇїЄєҐґ]/u,'Ukrainian-specific letters in '+locale+' '+source);
  }
 }
});

test('chemical formulas, ionic notation and valence numerals are preserved in all 15 target languages',()=>{
 for(const locale of locales)for(const [source,target]of Object.entries(dictionaries[locale])){
  const tokens=[...source.matchAll(formulaRegex)].map(x=>x[0]);
  for(const token of tokens)assert(target.includes(token),'Broken chemistry '+locale+' formula '+token+' in '+source);
  const valence=/^(I|II|III|IV|V)\s+у\s+/u.exec(source)?.[1];
  if(valence)assert(target.includes(valence),'Missing valence numeral '+locale+' '+source+' translated as '+target);
 }
});

test('the reported artifacts screen, progress labels and upgrade descriptions are translated',()=>{
 const en=dictionaries.en;
 const expected={
  'СКАРБИ ЛАБОРАТОРІЇ':'LABORATORY TREASURES',
  'Колекція артефактів':'Artifact Collection',
  'Невідомий артефакт':'Unknown Artifact',
  'Приховані досягнення':'Hidden Achievements',
  'Реакцій проведено:':'Reactions completed:',
  '· До наступної реліквії:':'· Until next relic:',
  'Перша іскра':'First Spark',
  'За горизонтом':'Beyond the Horizon',
  'Збирач осаду':'Precipitate Collector',
  '+5 монет за кожну реакцію на ступінь':'+5 coins per reaction per upgrade tier'
 };
 for(const [key,value]of Object.entries(expected))assert.equal(en[key],value,key);
 for(const locale of locales)for(const key of Object.keys(expected))assert(dictionaries[locale][key],locale+' missing '+key);
});

test('main game and city-free edition ship every locale for offline switching',()=>{
 const mainHtml=read('dist/index.html');
 const mainSW=read('dist/sw.js');
 const mainJS=read('dist/lab-localization.js');
 const builder=read('scripts/build-lab.mjs');
 assert.match(mainHtml,/lab-localization\.js\?v=61/);
 assert.match(mainSW,/chemlab-release-61-full-i18n/);
 assert.match(builder,/chemlab-lab-8-full-i18n/);
 assert.match(mainJS,/const loadCatalog=async/);
 assert.match(mainJS,/chemlab_locale_v1/);
 assert.match(builder,/lab-localization\.js/);
 for(const locale of locales){
  assert(mainSW.includes("'i18n/"+locale+".json'"),'main offline cache missing '+locale);
  assert(builder.includes('localeCodes.map(code=>'),'lab builder must declare offline languages');
 }
});
