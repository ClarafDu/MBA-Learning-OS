export const KEY='mba-dmd-learning-v1';
export const empty=()=>({app:'dmd',version:1,notes:[],attempts:[],progress:{},last:null});
const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&/^[a-z0-9-]{1,100}$/.test(x);
const time=x=>Number.isFinite(x)&&x>=0;
export function valid(s){return object(s)&&s.app==='dmd'&&s.version===1&&Array.isArray(s.notes)&&s.notes.every(n=>object(n)&&id(n.id)&&typeof n.node==='string'&&typeof n.body==='string'&&n.body.length<=100000&&typeof n.kind==='string'&&time(n.at)&&typeof n.deleted==='boolean')&&Array.isArray(s.attempts)&&s.attempts.every(a=>object(a)&&id(a.id)&&id(a.question)&&typeof a.correct==='boolean'&&typeof a.hinted==='boolean'&&typeof a.value==='string'&&time(a.at))&&object(s.progress)&&Object.values(s.progress).every(p=>object(p)&&['learning','question','checked'].includes(p.status)&&time(p.at))&&(s.last===null||typeof s.last==='string');}
export function merge(a,b){if(!valid(a)||!valid(b))throw new Error('Invalid DMD backup');const records=(x,y)=>{const map=new Map(x.map(v=>[v.id,v]));for(const v of y)if(!map.has(v.id)||v.at>map.get(v.id).at)map.set(v.id,v);return [...map.values()];};const progress={...a.progress};for(const [k,v] of Object.entries(b.progress))if(!progress[k]||v.at>progress[k].at)progress[k]=v;return {...a,notes:records(a.notes,b.notes),attempts:records(a.attempts,b.attempts),progress,last:a.last||b.last};}
export const review=(s,questions,now=Date.now())=>questions.map(q=>{const attempts=s.attempts.filter(a=>a.question===q.id).sort((a,b)=>b.at-a.at);if(!attempts.some(a=>!a.correct||a.hinted))return null;const latest=attempts[0],needsWork=!latest.correct||latest.hinted;return {q,latest,needsWork,due:needsWork||now-latest.at>=3*86400000};}).filter(Boolean);
export function evaluate(q,value){if(q.type==='choice')return Number(value)===q.answer;const text=String(value).trim();return text!==''&&Number.isFinite(Number(text))&&Math.abs(Number(text)-q.answer)<=q.tolerance;}

export function numericValue(input) {
  const text=String(input).trim().replaceAll('−','-').replaceAll('％','%');
  const match=text.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:\s*\/\s*(\d+(?:\.\d+)?)|(%))?$/);
  if (!match) return NaN;
  return Number(match[1]) / (match[3] ? 100 : Number(match[2] ?? 1));
}

export function partCorrect(part,values,index) {
  return part.answer.every((answer,j)=>{
    const actual=numericValue(values[index+'-'+j]);
    return Math.abs(actual-answer)<=(Number.isInteger(answer)?0:0.000050001);
  });
}
