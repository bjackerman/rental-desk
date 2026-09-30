import fs from 'node:fs';
import assert from 'node:assert/strict';
import ts from 'typescript';
const source=fs.readFileSync('lib/rentals.ts','utf8');
const js=ts.transpile(source,{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022});
const {validate,score,upfront,defaults,inReadinessView}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
const rows=JSON.parse(fs.readFileSync('data/listings.json','utf8'));
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
for(const r of rows){validate(r);assert.ok(r.beds>=2&&r.baths>=1.5);assert.ok(score(r)>=0&&score(r)<=100);assert.ok(upfront(r).high>=upfront(r).low);}
const fixture={...rows[0],base:1500,monthly:1560,deposit:1500,appFee:50,adminFee:200,otherUpfront:0,feesKnown:true};
assert.equal(upfront(fixture).low,3360);assert.equal(upfront(fixture).high,3360);
assert.equal(upfront({...fixture,deposit:0}).low,1860);
assert.throws(()=>validate({...fixture,base:-1}));assert.throws(()=>validate({...fixture,url:'javascript:alert(1)'}));
assert.equal(score(fixture,Object.fromEntries(Object.keys(defaults).map(k=>[k,0]))),0);
const coverage=JSON.parse(fs.readFileSync('data/searches.json','utf8'));
assert.ok(coverage.every(x=>x.displayResultsCount===x.totalMatchingCount));
console.log(JSON.stringify({validated:rows.length,queries:coverage.length,knownOverBudget:rows.filter(x=>x.monthly>2200).length,feesIncluded:rows.filter(x=>x.feesKnown).length,managerAdvertised:rows.filter(x=>x.availability.startsWith('Advertised')).length}));

assert.equal(Object.values(defaults).reduce((a,b)=>a+b,0),100);
for(const availability of ['Unknown','Conflicting: NOW and Join Waitlist','Not ready by deadline','Advertised 2026-09-24'])assert.equal(inReadinessView({...fixture,availability},'Appears available by Sep 23'),false);
assert.equal(inReadinessView({...fixture,availability:'Confirmed by manager'},'Appears available by Sep 23'),true);
assert.equal(inReadinessView({...fixture,availability:'Not ready by deadline'},'Not ready'),true);
assert.equal(inReadinessView({...fixture,availability:'Advertised NOW'},'Appears available by Sep 23'),true);
assert.equal(score({...fixture,availability:'Unknown'}),score({...fixture,availability:'Confirmed by manager'}));
assert.ok(score({...fixture,monthly:1500})>score({...fixture,monthly:2200}));

for(const availability of ['Search-filter match; readiness unconfirmed','Advertised 2026-09-23','Advertised 2026-09-14'])assert.equal(inReadinessView({...fixture,availability},'Appears available by Sep 23'),true);
console.log('Source-available under monthly ceiling:',rows.filter(r=>inReadinessView(r,'Appears available by Sep 23')&&r.monthly<=2200&&!r.priceReview).length);
console.log(rows.filter(r=>inReadinessView(r,'Appears available by Sep 23')&&r.monthly<=2200&&!r.priceReview).sort((a,b)=>score(b)-score(a)).slice(0,12).map(r=>({name:r.name,id:r.id,monthly:r.monthly,score:score(r),address:r.address})));assert.equal(inReadinessView({...fixture,moveInDate:'2026-10-01'},'Available by desired date','2026-10-01'),true);
assert.equal(inReadinessView({...fixture,moveInDate:'2026-10-02'},'Available by desired date','2026-10-01'),false);
assert.equal(inReadinessView({...fixture,availability:'Unknown'},'All dates','2026-10-01'),true);
assert.equal(inReadinessView({...fixture,availability:'Search-filter match; readiness unconfirmed'},'Available by desired date','2026-09-22'),false);
assert.throws(()=>validate({...fixture,moveInDate:'2026-02-30'}));
assert.equal(validate({...fixture,moveInDate:''}).moveInDate,'');
