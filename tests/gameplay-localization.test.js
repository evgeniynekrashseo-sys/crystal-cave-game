import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {REACTION_MODES,SUBSTANCES} from '../dist/mission.js';
import {RECIPES,ARTIFACTS} from '../dist/progression.js';
function translator(locale){
 const source=readFileSync(new URL('../scripts/lab-localization.js',import.meta.url),'utf8');
 const context={localStorage:{getItem:()=>locale},navigator:{language:'uk'},document:{documentElement:{},head:{append(){}},createElement:()=>({}),readyState:'loading',addEventListener(){}},MutationObserver:class{},globalThis:null};context.globalThis=context;
 vm.runInNewContext(source.replace('  const start=async()=>{','  globalThis.translate=localizeText;\n  const start=async()=>{'),context);return context.translate;
}
test('English hints and reaction phases contain no Ukrainian and preserve formula/counts',()=>{
 const t=translator('en');
 const messages=[
 'Рекомендований хід: колба 3 → колба 1 · спочатку обери режим «Підігрів»',
 'Можливий хід: колба 2 → колба 7',
 'Формула NaCl готова · очисть колби (4 шарів)',
 '✓ Формулу зібрано · залишилося очистити 4 шарів',
 'Формула 1/3 · ще потрібно: H + O',
 'Збери H₂O у колбі 01 · 1/3',
 'Місія NaCl: збери потрібні атоми у колбі 01, потім очисть решту колб. Звичайний «Реактор» — окремий режим.',
 '✓ NaCl зібрано! Очисть решту колб. Нагорода нарахується після завершення експерименту.',
 '❄ Колба 3 відкриється через 2 успішні ходи',
 '⚗ Крос-реакція: Полярне серце · +25 монет · колбу заморожено на 1 хід',
 'Колба реактора заморожена на один хід. Зроби будь-яке успішне переливання у головоломці.',
 'Реакція вже зібрана на цьому рівні',
 'Крок 2/2 · Збирай решту шарів у четвірки. Формула вже зарахована.',
 'Крок 1/2 · Перенеси потрібні атоми в колбу 01, потім очисть інші колби.',
 ...Object.values(REACTION_MODES).map(m=>'☼ '+m.name),...RECIPES.map(r=>r.name),...ARTIFACTS.map(a=>a.name),...SUBSTANCES.map(q=>q.name+' · '+q.formula)
 ];
 for(const message of messages){assert.doesNotMatch(t(message),/[А-Яа-яІіЇїЄєҐґ]/u,message);assert.equal(t(t(message)),t(message),'observer translation must be idempotent');}
 assert.equal(t(messages[0]),'Recommended move: tube 3 → tube 1 · first select mode «Heat»');
 assert.equal(t(messages[5]),'Collect H₂O in tube 01 · 1/3');
 assert.match(t(messages[9]),/\+25 coins/);
});
test('Ukrainian remains intact and English fallback does not override other locales',()=>{
 const message='Рекомендований хід: колба 2 → колба 1';
 assert.equal(translator('uk')(message),message);
 assert.equal(translator('de')('Підказка'),'Tipp');
 assert.equal(translator('en')('  Підказка  '),'  Hint  ');
});
