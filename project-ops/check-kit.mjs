import fs from 'node:fs';
import assert from 'node:assert/strict';
const root='project-ops/';
for(const p of ['START-HERE.md','POLICY.md','ARCHITECTURE.md','STATE.md','BACKLOG.json','RUNBOOK.md','HANDOFF.md','prompts/WORKER.md','prompts/COORDINATOR-REVIEWER.md','profiles/WORKER.md','skills/rental-research/SKILL.md','fixtures/qualification.json'])assert.ok(fs.existsSync(root+p),p);
const tasks=JSON.parse(fs.readFileSync(root+'BACKLOG.json'));
const ids=new Set(tasks.map(t=>t.id));assert.equal(ids.size,tasks.length);
for(const t of tasks){for(const k of ['objective','baseline','role','inputs','writes','deliverables','checks','acceptance','bounds','escalation'])assert.ok(t[k]?.length,`${t.id}: ${k}`);for(const d of t.dependencies)assert.ok(ids.has(d));if(t.dependencies.every(d=>tasks.find(x=>x.id===d).status==='done'))for(const p of t.inputs)assert.ok(fs.existsSync(p),p);}
const seen=new Set(),active=new Set();function visit(id){assert.ok(!active.has(id),'Dependency cycle');if(seen.has(id))return;active.add(id);tasks.find(t=>t.id===id).dependencies.forEach(visit);active.delete(id);seen.add(id);}tasks.forEach(t=>visit(t.id));
const rows=JSON.parse(fs.readFileSync('data/listings.json')),reports=JSON.parse(fs.readFileSync('data/due-diligence.json'));
assert.equal(new Set(reports.map(r=>r.id)).size,reports.length);for(const r of reports){assert.ok(rows.some(x=>x.id===r.id));assert.ok(r.sources.every(x=>/^https:\/\//.test(x.url)));}
const fixture=JSON.parse(fs.readFileSync(root+'fixtures/qualification.json'));
assert.equal(rows.length,fixture.positive.expectedCandidates);assert.equal(reports.length,fixture.positive.expectedReports);assert.ok(!fs.existsSync(fixture.missingInput.path),'Missing-input fixture must remain absent');
console.log(JSON.stringify({result:'PASS',contracts:tasks.length,candidates:rows.length,reports:reports.length,missingInput:'absent as intended'}));
