import test from 'node:test';
import assert from 'node:assert/strict';
import {nodes,questions,questionById} from '../integrations/accounting/content/index.js';
import {exhibits} from '../integrations/accounting/content/homework.js';
import {addAttempt,emptyState,nodeScore,parseAmount,reviewItems,validState} from '../integrations/accounting/core.js';

test('every concept uses two distinct homework variants in both languages',()=>{
  assert.equal(questionById.size,194);
  assert.equal(new Set(questions.map(q=>q.prompt)).size,194);
  for(const n of nodes){
    assert.equal(n.questions.length,2);
    assert.deepEqual(n.english.questions,n.questions);
    for(const q of n.questions){
      assert.match(q.id,/-hw1-[12]$/);
      assert.ok(q.focus&&q.zh&&q.en&&q.ref);
      if(q.caseId)assert.ok(exhibits[q.caseId]);
      if(q.options)assert.ok(q.options[q.answer]&&[2,4].includes(q.options.length));
      else if(q.fields)assert.ok(Object.values(q.fields).every(Number.isFinite));
      else assert.ok(q.model);
    }
  }
});
test('new ids isolate prior progress and preserve review for written and numeric items',()=>{
  const n=nodes.find(n=>n.id==='l8-sl-uop');
  let s=addAttempt(emptyState(),{...n.questions[0],id:n.id+'-q1'},n.id,1,false);
  assert.equal(nodeScore(s,n).seen,0);
  for(const q of n.questions)s=addAttempt(s,q,n.id,0,false);
  assert.equal(reviewItems(s,questions).length,2);
  for(const q of n.questions)s=addAttempt(s,q,n.id,1,false);
  assert.ok(validState(s));
  assert.equal(nodeScore(s,n).independent,2);
});
test('cash signs, comma groups and zero are unambiguous',()=>{
  for(const value of ['', '1,2','4x',' '])assert.ok(Number.isNaN(parseAmount(value)));
  assert.equal(parseAmount('−21,000'),-21000);
  assert.equal(parseAmount('0'),0);
  assert.equal(parseAmount('.75'),0.75);
});
test('shared cases reconcile across steps and methods',()=>{
  const answers=id=>Object.values(questionById.get(id+'-hw1-1').fields);
  const [product,service]=answers('l4-step-allocation');
  const [first,second]=answers('l4-step-control');
  assert.deepEqual([product,service],[540000*5/6,540000/6]);
  assert.equal(first,product+service*16/40);
  assert.equal(first+second,540000);
  assert.deepEqual(answers('l7-dta'),[648000,648000*.25,600000*.25,48000*.25]);
  assert.deepEqual(answers('l8-sl-uop'),[150000/5/2,150000/50000*8000]);
  assert.deepEqual(answers('l8-accelerated'),[180000*2/5/2,150000*5/15/2]);
});
