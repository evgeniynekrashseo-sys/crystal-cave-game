import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {UPGRADES} from '../dist/progression.js';

function translator(locale){
 const source=readFileSync(new URL('../scripts/lab-localization.js',import.meta.url),'utf8');
 const context={
  localStorage:{getItem:()=>locale},
  navigator:{language:'uk'},
  document:{documentElement:{},head:{append(){}},createElement:()=>({}),readyState:'loading',addEventListener(){}},
  MutationObserver:class{},globalThis:null
 };
 context.globalThis=context;
 vm.runInNewContext(source.replace('  const start=async()=>{','  globalThis.translate=localizeText;\n  const start=async()=>{'),context);
 return context.translate;
}

test('English upgrades module fully translates the exact text from the screenshot',()=>{
 const t=translator('en');
 const names=['Precipitate Collector','Reactor','Spectrometer'];
 const details=[
  '+5 coins per reaction per upgrade tier',
  '+1 reaction per game level per upgrade tier',
  '+1 crystal per crystal reaction per upgrade tier'
 ];
 assert.equal(UPGRADES.length,3);
 for(const [index,upgrade] of UPGRADES.entries()){
  const label=t(upgrade.name);
  const description=t(upgrade.description);
  assert.equal(label,names[index],upgrade.id+' name');
  assert.equal(description,details[index],upgrade.id+' description');
  assert.doesNotMatch(label+' '+description,/[А-Яа-яІіЇїЄєҐґ]/u,upgrade.id+' mixed-language card');
  assert.equal(t(label),label,upgrade.id+' repeat translations must be idempotent');
  assert.equal(t(description),description,upgrade.id+' repeat translations must be idempotent');
 }
 for(const current of [0,1,4,5]){
  const tier=t('Ступінь '+current+' / 5');
  assert.equal(tier,'Tier '+current+' / 5');
  assert.equal(t(tier),tier);
 }
 assert.equal(t('Обладнання лабораторії'),'Laboratory equipment');
 assert.equal(t('Покращуй дослідницькі модулі за зароблені монети.'),'Upgrade your research modules using earned coins.');
 assert.equal(t('Артефакти →'),'Artifacts →');
 assert.equal(t('Оформлення'),'Themes');
 assert.equal(t('Закрити'),'Close');
});

test('English upgrade translations do not alter the game economy or Ukrainian strings',()=>{
 const uk=translator('uk'),en=translator('en');
 for(const upgrade of UPGRADES){
  assert.equal(uk(upgrade.name),upgrade.name);
  assert.equal(uk(upgrade.description),upgrade.description);
  assert.equal(en(upgrade.base+' ✦'),upgrade.base+' ✦');
 }
 assert.equal(uk('Ступінь 5 / 5'),'Ступінь 5 / 5');
 assert.equal(en('MAX'),'MAX');
});
