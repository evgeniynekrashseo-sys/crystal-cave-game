// Live scientific reference audit. Run manually before publishing educational chemistry updates.
// Primary source: PubChem NIH periodic table, accessible via IUPAC FAIR Chemistry Cookbook.
// Oxidation states are explicitly source-listed examples, NOT a full valence table.
import {mkdir,writeFile} from 'node:fs/promises';
import {ELEMENTS} from '../dist/elements-data.js';
const url='https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV';
function csvRows(text){
 const rows=[];let row=[],cell='',quoted=false;
 for(let i=0;i<text.length;i++){
  const c=text[i];
  if(quoted){if(c==='"'&&text[i+1]==='"'){cell+='"';i++;}else if(c==='"')quoted=false;else cell+=c;}
  else if(c==='"')quoted=true;
  else if(c===','){row.push(cell);cell='';}
  else if(c==='\n'){row.push(cell.replace(/\r$/,''));rows.push(row);row=[];cell='';}
  else cell+=c;
 }
 if(cell||row.length){row.push(cell);rows.push(row);}
 if(quoted)throw Error('Malformed PubChem CSV quotes');
 const [head,...data]=rows;
 return data.filter(x=>x.length>1).map(cells=>Object.fromEntries(head.map((column,i)=>[column.replace(/^\uFEFF/,''),cells[i]??''])));
}
const response=await fetch(url,{signal:AbortSignal.timeout(30000),headers:{Accept:'text/csv'}});
if(!response.ok)throw Error('PubChem returned HTTP '+response.status);
const reference=csvRows(await response.text());
if(reference.length!==118)throw Error('PubChem table must contain 118 records; received '+reference.length);
const fields={number:'AtomicNumber',english:'Name',mass:'AtomicWeight',oxidation:'OxidationStates',state:'StandardState',family:'GroupBlock',configuration:'ElectronConfiguration'};
const mismatches=[];
for(const e of reference){
 const symbol=e.Symbol,local=ELEMENTS[symbol];
 if(!local){mismatches.push({symbol,field:'missing',reference:e.AtomicNumber});continue;}
 for(const [field,refColumn]of Object.entries(fields)){
  const expected=String(e[refColumn]??'').trim();
  const actual=String(local[field]??'').trim();
  if(actual!==expected)mismatches.push({symbol,field,expected,actual});
 }
}
const report={source:url,checkedAt:new Date().toISOString(),referenceElements:reference.length,gameElements:Object.keys(ELEMENTS).length,checkedFields:Object.keys(fields),fieldChecks:118*Object.keys(fields).length,mismatches,verdict:mismatches.length||Object.keys(ELEMENTS).length!==118?'BLOCK_RELEASE':'PASS',notes:['Oxidation states from PubChem may omit known compounds; do not treat them as an exhaustive list of valences.','For synthetic elements, atomic weight is often the mass of a selected isotope or a predicted value.','IUPAC standard atomic weights and PubChem periodic mass values can differ by rounding and conventions.']};
await mkdir('qa-output',{recursive:true});
await writeFile('qa-output/science-reference.json',JSON.stringify(report,null,2));
console.log(JSON.stringify({...report,mismatches:mismatches.slice(0,25)},null,2));
if(report.verdict!=='PASS')process.exitCode=1;
