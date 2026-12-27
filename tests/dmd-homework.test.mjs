import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {numericValue,partCorrect} from '../integrations/dmd/state.js';

const load=async name=>JSON.parse(await readFile(new URL('../integrations/dmd/'+name,import.meta.url),'utf8'));
const {nodes}=await load('content.json');
const {skills,exercises}=await load('homework.json');

test('every DMD concept has two bilingual homework cases with keyed parts and distinct history',()=>{
  const ids=new Set(nodes.flatMap(n=>n.questions.map(q=>q.id)));
  const bilingual=text=>{
    assert.ok(text.zh.length&&text.en.length);
    assert.doesNotMatch(String(text.en),/[\u4e00-\u9fff]/);
  };
  assert.deepEqual(Object.keys(exercises).sort(),nodes.map(n=>n.id).sort());
  for(const node of nodes){
    const cases=exercises[node.id];
    assert.equal(cases.length,2);
    for(const q of cases){
      assert.ok(!ids.has(q.id));
      ids.add(q.id);
      if(q.source.startsWith("Lecture"))assert.equal(q.source,`Lecture ${node.source.slice(7,9)} · pp. ${node.pages[0]}–${node.pages.at(-1)}`);
      else assert.match(q.source,/^(09\/24|10\/15|11\/05|12\/10) · (Example|Exercise) \d+\.\d+$/);
      assert.equal(typeof q.extension,'boolean');
      bilingual(q.prompt);
      if(q.table){
        bilingual(q.table.headers);
        for(const row of q.table.rows){
          for(const lang of ['zh','en']) assert.equal(row.length,q.table.headers[lang].length);
          for(const cell of row) if(typeof cell!=='string')bilingual(cell);
        }
      }
      assert.ok(q.parts.length>=2&&q.parts.some(p=>p.answer));
      assert.ok(q.parts.filter(p=>!p.answer).length<=1);
      for(const [i,p] of q.parts.entries()){
        for(const text of [p.prompt,p.work,skills[p.skill].name,skills[p.skill].hint])bilingual(text);
        if(p.answer===null)continue;
        assert.ok(p.answer.length&&p.answer.every(Number.isFinite));
        const values=Object.fromEntries(p.answer.map((v,j)=>[i+'-'+j,v.toFixed(4)]));
        assert.ok(partCorrect(p,values,i),q.id);
        values[i+'-0']='';
        assert.ok(!partCorrect(p,values,i),q.id);
      }
    }
  }
});

test('homework grading accepts equivalent forms and checks every field in order',()=>{
  for(const value of ['1/4','25%','25％','0.25','.25']) assert.equal(numericValue(value),.25);
  for(const value of ['1/0','',null,'0x10','4/5/6','2%%']) assert.ok(!Number.isFinite(numericValue(value)));
  assert.equal(numericValue('−2'),-2);
  const {parts}=exercises.conditional[0];
  assert.ok(partCorrect(parts[2],{'2-0':'3/7'},2));
  assert.ok(!partCorrect(parts[2],{'2-0':'1/2'},2));
  const [bounds,size]=exercises['mean-ci'][0].parts;
  assert.deepEqual(bounds.answer,[9.4-2.064*.3,9.4+2.064*.3].map(v=>+v.toFixed(4)));
  assert.ok(!partCorrect(bounds,{'0-0':'10.0192','0-1':'8.7808'},0));
  assert.deepEqual(size.answer,[Math.ceil((2.576*1.5/(10/60))**2)]);
});

test('housing regression table reproduces the fitted equation and estimate',()=>{
  const {parts,table}=exercises['multiple-regression'][0];
  const [b0,b1,b2,b3]=parts[0].answer;
  const predict=(a,n,c)=>b0+b1*a+b2*n+b3*c;
  const rows=table.rows.map(r=>r.map(Number));
  const residuals=rows.map(([p,a,n,c])=>p-predict(a,n,c));
  for(let j=0;j<4;j++)assert.equal(residuals.reduce((s,r,i)=>s+r*(j?rows[i][j]:1),0),0);
  assert.equal(residuals.reduce((s,r)=>s+r*r,0),128);
  assert.deepEqual(parts[2].answer,[predict(85,3,4)]);
});
