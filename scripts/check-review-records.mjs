import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {REVIEW_RECORDS} from '../src/content/review-records.ts';
assert.equal(REVIEW_RECORDS.length,35);
assert.equal(new Set(REVIEW_RECORDS.map(r=>r.path)).size,35);
assert.equal(REVIEW_RECORDS.filter(r=>r.priority==='First review').length,8);
for(const record of REVIEW_RECORDS){
  const html=readFileSync(`dist/client${record.path}index.html`,'utf8');
  assert.match(html,/Editorial responsibility and review status/,record.path);
  assert.ok(html.includes(`dateTime="${record.contentDate}"`)||html.includes(`datetime="${record.contentDate}"`),record.path);
  assert.match(html,/Independent safeguarding review/,record.path);
  assert.match(html,/Not completed/,record.path);
  assert.doesNotMatch(html,/"reviewedBy"|expert.approved|clinically.approved/i,record.path);
  if(record.deviceRelevant)assert.match(html,/No hands-on device or child-account test is recorded/,record.path);
}
const standards=readFileSync('dist/client/editorial-standards/index.html','utf8');
for(const id of ['responsibility','sources','dates','independent-review','corrections','maintenance']) assert.ok(standards.includes(`id="${id}"`));
assert.ok(readFileSync('dist/client/about/index.html','utf8').includes('id="publisher"'));
console.log('PASS: all 35 review records retain their actual content dates; 8 first-review pages; no fabricated expert approval or device testing.');
