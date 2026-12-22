import {mountLab,labInfo,disposeLabs} from './labs.js';
import {KEY,empty,valid,merge,review,evaluate} from './state.js';
const root=new URL('./',import.meta.url).pathname,mba=new URL('../',import.meta.url).pathname;
const [course,caseData,classes,topics]=await Promise.all(['content.json','cases.json','classes.json','topics.json'].map(file=>fetch(new URL('./'+file,import.meta.url)).then(r=>{if(!r.ok)throw Error('Content unavailable');return r.json();})));
const cases=caseData.cases,byCase=new Map(cases.map(c=>[c.id,c]));
const nodes=course.nodes,groups=course.groups,byId=new Map(nodes.map(n=>[n.id,n])),questions=nodes.flatMap(n=>n.questions.map(q=>({...q,node:n.id}))),byQ=new Map(questions.map(q=>[q.id,q]));
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let language='zh',state=empty(),storageAvailable=true,corruptBackup=null,rawState=null;try{language=localStorage.getItem('mba-learning-language')==='en'?'en':'zh';rawState=localStorage.getItem(KEY);if(rawState){const saved=JSON.parse(rawState);if(valid(saved))state=saved;else{corruptBackup=rawState;storageAvailable=false;}}}catch{storageAvailable=false;corruptBackup=rawState;}
const I=(z,e)=>language==='en'?e:z,T=b=>b?.[language]??'',url=route=>root+route+(route&&!route.endsWith('/')?'/':'');
const labShort=labInfo;
const drafts=new Map();let toastTimer,noteTimer,noteEditing=null,mixed=null;
function persist(){if(corruptBackup)return false;try{localStorage.setItem(KEY,JSON.stringify(state));storageAvailable=true;return true;}catch{storageAvailable=false;toast(I('本机保存不可用，请立即导出备份。','Local saving is unavailable. Export a backup now.'));return false;}}
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),4500);}
function route(){return decodeURIComponent(location.pathname.slice(root.length)).replace(/\/$/,'');}
function go(r){flushNote();flushDecision();history.pushState(null,'',url(r));render();window.scrollTo({top:0,behavior:'instant'});$('#main').focus({preventScroll:true});}
function status(n){return state.progress[n.id]?.status||'unstarted';}
function statusText(s){return {unstarted:I('未开始','Not started'),learning:I('学习中','Learning'),question:I('仍有疑问','Questions remain'),checked:I('已自测','Self-checked')}[s];}
function nodeLink(id){const n=byId.get(id);return n?`<a href="${url('learn/'+id)}" data-route="learn/${id}">${esc(T(n.title))} →</a>`:'';}
function head(k,title,sub){return `<header class="lesson-top"><p class="eyebrow">${esc(k)}</p><h1>${esc(title)}</h1><p class="muted">${esc(sub)}</p></header>`;}
function source(n){return `${esc(n.source)} · PDF ${I('第','pages')} ${n.pages.join(', ')} ${I('页','')} · ${I('课件概念的原创讲解；例题为教学自编。','Original explanations of slide concepts; worked examples are authored teaching exercises.')}`;}
function navIcon(route){const paths={'':'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',classes:'M4 4h16v17H4z M8 2v4 M16 2v4 M4 9h16 M8 13h8 M8 17h5',labs:'M3 20V4 M3 20h18 M6 16l4-8 4 5 6-9',cases:'M4 7h16v14H4z M8 7V3h8v4 M4 12h16 M10 12v3h4v-3',review:'M4 10a8 8 0 1 1 1 8 M4 4v6h6',notes:'M5 3h14v18H5z M9 8h6 M9 12h6 M9 16h4'};return `<svg viewBox="0 0 24 24" focusable="false"><path d="${paths[route]||paths['']}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;}
function header(){
 document.documentElement.lang=language==='en'?'en':'zh-CN';
 for(const mark of document.querySelectorAll('#brand-mark,#mobile-brand-mark')){mark.textContent='$';mark.setAttribute('aria-label',I('金色美元符号','Gold dollar symbol'));mark.classList.remove('english');}
 for(const brand of document.querySelectorAll('.brand>span:last-child'))brand.innerHTML=I('经济学','Economics')+'<small>ECONOMICS · DECISIONS</small>';
 $('#nav-label').textContent=I('我的学习空间','MY LEARNING SPACE');
 $('#side-note').innerHTML=`<p>${I('先作一个判断，<br>再看条件如何改变答案。','Make a decision.<br>See how conditions change it.')}</p><a href="${url('about')}" data-route="about">${I('资料与备份','Sources & backup')} ↗</a>`;
 $('#language').textContent=I('English','中文');$('#language').setAttribute('aria-label',I('Switch to English','切换为中文'));$('.skip').textContent=I('跳到学习内容','Skip to learning content');
 const r=route(),active=r.startsWith('classes/')?'classes':r==='practice'?'review':r.startsWith('learn/')?'':r.startsWith('cases/')?'cases':r;
 $('#breadcrumb').textContent=I('经济学 · 自学空间','Economics · Learning studio');
 $('.sidebar').setAttribute('aria-label',I('学习导航','Study navigation'));$('#nav').setAttribute('aria-label',I('学习导航','Study navigation'));
 $('#nav').innerHTML=[['',I('知识地图','Map')],['classes',I('课堂笔记','Classes')],['cases',I('知识可视','Visuals')],['labs',I('互动模型','Models')],['review',I('模拟测试','Mock test')],['notes',I('我的记录','Notes')]].map(([p,t])=>`<a href="${url(p)}" data-route="${p}" ${active===p?'aria-current="page"':''}><span class="nav-icon" aria-hidden="true">${navIcon(p)}</span><span class="nav-text">${t}</span></a>`).join('');
 $('#footer').innerHTML=`<span><span class="currency-mark">$</span> ${I('经济学 · 理解选择背后的条件','Economics · Understand the conditions behind choices')}</span><a href="${mba}map/?course=managerial-economics">← MBA Learning OS</a><a href="${url('about')}" data-route="about">${I('资料与备份','Sources & backup')}</a><a href="https://github.com/ClarafDu/MBA-Learning-OS" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`;
}
function art(){return `<div class="hero-art"><div class="art-label">${I('同一个问题，换一个条件。','SAME QUESTION. DIFFERENT CONDITIONS.')}</div><svg viewBox="0 0 470 260" role="img" aria-label="${I('价格与数量示意，需求下降、供给上升，两线交于均衡点。','Illustration of downward demand and upward supply meeting at equilibrium.')}"><path d="M45 25V215H435" stroke="#9bb7d0" fill="none"/><path d="M65 50L400 200" stroke="#4c6d8a" stroke-width="3"/><path d="M65 195L400 60" stroke="#c18a42" stroke-width="3"/><circle cx="235" cy="126" r="7" fill="#4c6d8a"/><path d="M235 126V215M45 126H235" stroke="#9bb7d0" stroke-dasharray="5 5"/><text x="22" y="30" fill="#4c6d8a" font-size="18">P</text><text x="430" y="240" fill="#4c6d8a" font-size="18">Q</text><text x="255" y="118" fill="#4c6d8a" font-size="18">${I('选择的交点','Choices meet')}</text></svg><div class="art-caption"><span>MARKETS → FIRMS → GAMES → INCENTIVES</span><span>01 — 04</span></div></div>`;}
// Keep each check in the existing timestamped progress map for backup and merge.
const sectionKey=(c,i)=>'class-'+c.date+'-'+i;
const completed=(c,i)=>state.progress[sectionKey(c,i)]?.status==='checked';
const percent=c=>Math.round(100*c.sections.filter((_,i)=>completed(c,i)).length/c.sections.length);
const classRoute=c=>'classes/'+c.date;
function classStrip(current){
 return `<section class="class-strip" aria-label="${I('课堂笔记','Class notes')}">
 <div class="class-heading"><h2><a data-route="classes" href="${url('classes')}">${I('课堂笔记','Class notes')}</a> <small>${classes.length} ${I('讲','classes')}</small></h2>
 <button id="earlier" aria-label="${I('向前滑动','Earlier classes')}">←</button>
 <button id="later" aria-label="${I('向后滑动','Later classes')}">→</button></div>
 <div class="class-row">${classes.map((c,i)=>`<a class="class-card" data-route="${classRoute(c)}" href="${url(classRoute(c))}" ${c===current?'aria-current="page"':''}>
 <small>${I('第 '+(i+1)+' 讲','Class '+(i+1))}</small>
 <time datetime="${c.date}">${c.date.slice(5).replace('-',' / ')}</time>
 <b>${esc(T(c.title))}</b>
 <span><progress aria-label="${I('学习进度','Progress')}" max="100" value="${percent(c)}"></progress><strong>${percent(c)}%</strong></span></a>`).join('')}</div></section>`;
}
function bindStrip(){
 const row=$('.class-row'),prev=$('#earlier'),next=$('#later');
 const update=()=>{prev.disabled=row.scrollLeft<1;next.disabled=row.scrollLeft+row.clientWidth>=row.scrollWidth-1;};
 const shift=sign=>row.scrollBy({left:sign*(row.children[1].offsetLeft-row.children[0].offsetLeft)});
 prev.onclick=()=>shift(-1);
 next.onclick=()=>shift(1);
 row.onscroll=update;
 const active=row.querySelector('[aria-current],[aria-pressed=true]');
 if(active)row.scrollLeft=active.offsetLeft-row.firstElementChild.offsetLeft;
 window.onresize=update;
 update();
}
function classPage(c){
 const index=classes.indexOf(c);
 document.title=c.date+' · '+T(c.title)+' · Economics';
 const neighbor=(other,label)=>other?`<a data-route="${classRoute(other)}" href="${url(classRoute(other))}">${label} · ${other.date.slice(5)}</a>`:'<span></span>';
 $('#main').innerHTML=classStrip(c)+head(c.date+' / '+I('第 '+(index+1)+' 讲','Class '+(index+1)),T(c.title),T(c.question))+
 `<article class="class-body"><p class="meta">${I('根据课堂录音整理，时间为录音定位参考。每勾选一节，进度增加 25%，保存在当前浏览器。','Adapted from class recordings. Times are approximate. Each section checked adds 25% in this browser.')}</p>
 ${c.sections.map((s,i)=>`<section class="lesson-section">
 <div class="eyebrow">0${i+1} / ${s.time}</div><h2>${esc(T(s.title))}</h2><p>${esc(T(s.body))}</p>
 <div class="class-tools">${nodeLink(s.node)}<label><input type="checkbox" value="${i}" ${completed(c,i)?'checked':''}> ${I('已学完本节','Completed')}</label></div></section>`).join('')}
 <nav class="pager">${neighbor(classes[index-1],I('← 上一讲','← Previous'))}<output>${percent(c)}%</output>${neighbor(classes[index+1],I('下一讲 →','Next →'))}</nav></article>`;
 bindStrip();
 $('.class-body').onchange=({target})=>{
  state.progress[sectionKey(c,target.value)]={status:target.checked?'checked':'learning',at:Date.now()};
  persist();
  const card=$('.class-card[aria-current]'),value=percent(c);
  card.querySelector('progress').value=value;
  card.querySelector('strong').textContent=$('.class-body output').textContent=value+'%';
 };
}
let mapMode='topics';
let selectedTopic='t0';
function topicStrip(){
 return `<section class="class-strip" aria-label="${I('课件大纲','Course outline')}">
 <div class="class-heading"><h2>${I('课件大纲','Course outline')} <small>${I('左滑查看更多','Swipe for more')}</small></h2>
 <button id="earlier" aria-label="${I('上一专题','Earlier topics')}">←</button>
 <button id="later" aria-label="${I('下一专题','Later topics')}">→</button></div>
 <div class="class-row">${topics.map((t,i)=>{
  const ids=[...new Set(t.items.map(item=>item.node))];
  const progress=Math.round(100*ids.filter(id=>status(byId.get(id))==='checked').length/ids.length);
  return `<button class="class-card topic-card" data-select="t${i}" aria-pressed="${selectedTopic==='t'+i}">
  <small>0${i+1} · ${I('第 '+t.sessions+' 课','Sessions '+t.sessions)}</small>
  <b>${esc(T(t.title))}</b><small>${t.items.length} ${I('个复习要点','study points')}</small>
  <span><progress aria-label="${I('已自测比例','Self-checked')}" max="100" value="${progress}"></progress><strong>${progress}%</strong></span></button>`;
 }).join('')}</div></section>`;
}
function topicTree(){
 return topics.map((t,i)=>{
  const label=I('大纲第 '+t.sessions+' 课','Sessions '+t.sessions);
  return `<details class="tree-module" data-group="t${i}" ${i===0?'open':''}>
  <summary><span class="number">0${i+1}</span><span><b>${esc(T(t.title))}</b><small>${i<7?I('课件 ','Lecture ')+(i+1)+' · ':''}${label}</small></span><span class="badge">${t.items.length}</span></summary>
  <div class="tree-branches">${t.items.map((item,j)=>`<article class="tree-leaf" data-node="${item.node}" data-topic="${i}" data-item="${j}">
  <span class="index">${i+1}.${j+1}</span><div><b>${esc(T(item.title))}</b><p>${esc(T(item.body))}</p>
  <div class="leaf-meta"><span class="badge">${i<7?'PDF p. '+item.ref:I('大纲第 '+item.ref+' 课','Session '+item.ref)}</span>${nodeLink(item.node)}<span>${statusText(status(byId.get(item.node)))}</span></div></div></article>`).join('')}</div></details>`;
 }).join('');
}
function map(){
 const topical=mapMode==='topics';
 const branches=topical?topics:groups;
 const last=byId.get(state.last),count=nodes.filter(n=>status(n)!=='unstarted').length;
 $('#main').innerHTML=`<section class="hero"><div><p class="eyebrow">YOUR ECONOMICS DECISION STUDIO</p><h1>${I('每个商业选择，<br>都有背后的经济逻辑。','Every business choice<br>has an economic logic.')}</h1><p>${I('把供需、定价、竞争和激励连起来。从知识树理解模型，也从真实问题的案例改编与熟悉场景开始思考。','Connect markets, pricing, competition and incentives. Follow the knowledge tree, or start with adapted course cases and familiar business scenarios.')}</p><div class="actions"><a class="primary" href="${url('learn/'+(last?.id||'economic-system'))}" data-route="learn/${last?.id||'economic-system'}">${last?I('继续：','Continue: ')+esc(T(last.title)):I('从课程全貌开始','Start with the big picture')} →</a><a class="button secondary" href="${url('cases')}" data-route="cases">${I('先做一个商业判断','Make a business decision')} ↗</a></div></div>${art()}</section>
 <div class="stats"><div><strong>4</strong><span>${I('课程模块','course modules')}</span></div><div><strong>${nodes.length}</strong><span>${I('双语知识点','bilingual concepts')}</span></div><div><strong>${cases.length}</strong><span>${I('决策案例','decision cases')}</span></div><div><strong>${questions.length}</strong><span>${I('配套练习','practice questions')}</span></div></div>
 <section id="knowledge-map"><div class="tree-root"><span class="currency-mark" aria-label="Dollar">$</span><h2>${I('经济学知识树','Economics knowledge tree')}</h2><p>${I('按 7 份专题课件和教学大纲复习，或切换到原有 4 个模块。进度按关联知识点中已标记「已自测」的比例计算。','Explore seven decks and the syllabus or switch to four modules. Progress shows the share of linked concepts marked self-checked.')}</p>
 <div class="actions" style="justify-content:center">${[['topics','课件与大纲','Lectures'],['modules','四大模块','Modules']].map(([id,z,e])=>`<button data-mode="${id}" aria-pressed="${mapMode===id}" class="${mapMode===id?'primary':''}">${I(z,e)}</button>`).join('')}</div></div>
 ${topical?topicStrip():''}
 <div class="toolbar"><label class="sr-only" for="search">${I('搜索知识树','Search the tree')}</label><input id="search" type="search" placeholder="${I('搜索概念、英文术语、公式…','Search concepts, English terms or formulas…')}"><label class="sr-only" for="group-filter">${I('模块','Module')}</label><select id="group-filter"><option value="">${topical?I('全部专题','All topics'):I('全部模块','All modules')}</option>${branches.map((g,i)=>`<option value="${topical?'t'+i:g.id}">${esc(T(g.title))}</option>`).join('')}</select><label class="sr-only" for="status-filter">${I('状态','Status')}</label><select id="status-filter"><option value="">${I('全部状态','All statuses')}</option>${['unstarted','learning','question','checked'].map(v=>`<option value="${v}">${statusText(v)}</option>`).join('')}</select></div><p id="map-count" class="meta" role="status"></p>
 ${topical?topicTree():groups.map((g,j)=>`<details class="tree-module" data-group="${g.id}" open><summary><span class="number">0${j+1}</span><span><b>${esc(T(g.title))}</b><small>${esc(T(g.label))}</small></span><span class="badge">${nodes.filter(n=>n.group===g.id).length}</span></summary><div class="tree-branches">${nodes.filter(n=>n.group===g.id).map((n,i)=>`<article class="tree-leaf" data-node="${n.id}"><span class="index">${j+1}.${i+1}</span><div><a class="leaf-title" href="${url('learn/'+n.id)}" data-route="learn/${n.id}">${esc(T(n.title))} ↗</a><p>${esc(T(n.goal))}</p><div class="leaf-meta"><span class="badge">${statusText(status(n))}</span><span>${I('先修：','Builds on: ')}${n.prerequisites.map(id=>esc(T(byId.get(id)?.title))).join(' · ')||I('从这里开始','Start here')}</span></div></div></article>`).join('')}</div></details>`).join('')}
 <p id="no-results" class="empty" hidden>${I('没有匹配的知识点。','No matching concepts.')}</p></section><section class="panel"><h2>${I('按自己的节奏连接知识。','Connect ideas at your own pace.')}</h2><p>${I(`已开始 ${count}/${nodes.length} 个知识点。状态由你标记，案例判断与少量练习不等于全面掌握。`,`You have started ${count}/${nodes.length} concepts. Status is self-reported; case decisions and a few exercises do not establish comprehensive mastery.`)}</p><div class="actions"><a class="button" href="${url('practice')}" data-route="practice">${I('综合练习','Mixed practice')}</a><a href="${url('about')}" data-route="about">${I('查看来源与备份','Sources & backup')} →</a></div></section>`;
 if(topical){
  $('#group-filter').value=selectedTopic;
  bindStrip();
 }
 document.querySelectorAll('[data-mode]').forEach(btn=>btn.onclick=()=>{
  mapMode=btn.dataset.mode;
  map();
  $('#knowledge-map').scrollIntoView();
 });
 const filter=()=>{const term=$('#search').value.toLowerCase().trim(),g=$('#group-filter').value,s=$('#status-filter').value;let total=0;document.querySelectorAll('[data-node]').forEach(card=>{const n=byId.get(card.dataset.node),item=topics[card.dataset.topic]?.items[card.dataset.item],ok=(!g||card.closest('[data-group]').dataset.group===g)&&(!s||status(n)===s)&&JSON.stringify([n.title,n.goal,n.formula,n.symbols,item]).toLowerCase().includes(term);card.hidden=!ok;if(ok)total++;});document.querySelectorAll('[data-group]').forEach(section=>{section.hidden=![...section.querySelectorAll('[data-node]')].some(c=>!c.hidden);if(term||g||s)section.open=true;});$('#map-count').textContent=topical?I(`${total} 个复习要点`,`${total} study points`):I(`${total} 个知识点`,`${total} concepts`);$('#no-results').hidden=total>0;};
 if(topical){
  const group=$('#group-filter');
  const choose=value=>{
   selectedTopic=group.value=value;
   for(const btn of document.querySelectorAll('[data-select]')){
    const selected=btn.dataset.select===value;
    btn.setAttribute('aria-pressed',String(selected));
    if(selected)btn.scrollIntoView({block:'nearest',inline:'nearest'});
   }
   filter();
  };
  for(const btn of document.querySelectorAll('[data-select]'))btn.onclick=()=>{
   $('#search').value=$('#status-filter').value='';
   choose(btn.dataset.select);
  };
  group.onchange=()=>choose(group.value);
  $('#search').oninput=()=>choose('');
 }
 for(const id of ['search','group-filter','status-filter'])$('#'+id).addEventListener('input',filter);filter();
}
function question(q,index){const d=drafts.get(q.id)||{};const correct=evaluate(q,d.value);return `<form class="question" data-question="${q.id}"><div class="eyebrow">${I('练习','QUESTION')} ${index+1} · ${q.type==='number'?I('数值计算','CALCULATE'):I('理解与判断','REASON')}</div><h3>${esc(T(q.prompt))}</h3>${q.type==='choice'?`<fieldset ${d.submitted?'disabled':''}><legend class="sr-only">${I('选择一个答案','Choose an answer')}</legend>${q.options.map((o,j)=>`<label><input type="radio" name="answer" value="${j}" ${String(d.value)===String(j)?'checked':''} required><span>${String.fromCharCode(65+j)} · ${esc(T(o))}</span></label>`).join('')}</fieldset>`:`<label class="sr-only" for="answer-${q.id}">${I('数值答案','Numeric answer')}</label><input id="answer-${q.id}" type="number" name="answer" step="any" inputmode="decimal" value="${esc(d.value??'')}" ${d.submitted?'disabled':''} required><p class="meta">${I('按题目单位填写；百分数、小数与带符号弹性依题意区分。允许末位舍入误差。','Use the requested units; distinguish percentages, decimals and signed elasticity. Small rounding tolerance applies.')}</p>`}<div class="actions">${d.submitted?`<button type="button" data-action="retry" data-id="${q.id}">${I('重新独立作答','Try independently again')}</button>`:`<button class="primary" type="submit">${I('确认答案','Check answer')}</button><button class="text-button" type="button" data-action="hint" data-id="${q.id}">${I('给我提示','Give me a hint')}${d.level?' '+d.level+'/3':''}</button>`}<button class="text-button" type="button" data-action="question-note" data-id="${q.id}">${I('记下疑问','Note a question')}</button></div>${d.level?`<div class="hint"><b>${I('提示','Hint')} ${d.level}/3</b><p>${esc(d.level===1?T(q.hint):d.level===2?T(byId.get(q.node)?.formula)||T(q.hint):T(q.why))}</p></div>`:''}${d.submitted?`<div class="feedback ${correct?'':'wrong'}" role="status"><strong>${correct?(d.level?I('答对了 · 使用过提示','Correct · with a hint'):I('答对了 · 独立完成','Correct · independently')):I('这次还没答对，看看思路。','Not quite yet. Follow the reasoning.')}</strong><p>${I('正确答案','Answer')}: ${q.type==='choice'?String.fromCharCode(65+q.answer)+' · '+esc(T(q.options[q.answer])):q.answer}</p><p>${esc(T(q.why))}</p><p class="meta">${!correct||d.level?I('已加入复习。先补概念，再换一道题检验。','Added to review. Revisit the concept, then try another question.'):I('已保存本次作答。原题答对不等于陌生情境也能独立完成。','Attempt saved. Success here does not establish transfer to unfamiliar problems.')}</p>${!correct?`<label>${I('这次卡在哪里？','Where did you get stuck?')}<select data-error="${d.attemptId}">${[['concept','概念或符号','Concept or notation'],['model','模型或条件','Model or assumptions'],['calculation','数学计算','Calculation'],['english','英文题意','English wording'],['interpretation','结果解释','Interpretation']].map(([v,z,e])=>`<option value="${v}">${I(z,e)}</option>`).join('')}</select></label>`:''}</div>`:''}</form>`;}

function demoLinks(n){
 const link=(path,label)=>{
  const target=url(path)+'?from='+n.id;
  return `<a href="${target}" data-demo>${esc(label)} ↗</a>`;
 };
 const related=cases.filter(c=>c.concepts.includes(n.id));
 return `<details class="demo-links"><summary>${I('可选演示','Optional demos')}</summary>
 ${link('labs',I('互动模型 · ','Models · ')+I(...labShort[n.lab]))}
 ${related.map(c=>link('cases/'+c.id,I('知识可视 · ','Visuals · ')+T(c.title))).join('')}</details>`;
}
function demoOrigin(){
 return byId.get(new URLSearchParams(location.search).get('from'));
}
function addReturnLinks(stage){
 const n=demoOrigin();
 if(!n)return;
 const link=`<a class="return-lesson" href="${url('learn/'+n.id)}" data-route="learn/${n.id}">← ${I('返回讲解 · ','Return to lesson · ')}${esc(T(n.title))}</a>`;
 $('#main').insertAdjacentHTML('afterbegin',link);
 stage.insertAdjacentHTML('afterend',link);
}
function lesson(n){state.last=n.id;if(!state.progress[n.id])state.progress[n.id]={status:'learning',at:Date.now()};persist();document.title=`${T(n.title)} · Economics`;const index=nodes.indexOf(n);$('#main').innerHTML=`<a href="${url('')}" data-route="">← ${I('完整知识地图','Full knowledge map')}</a>${head(T(groups.find(g=>g.id===n.group).label),T(n.title),T(n.goal))}<div class="lesson-layout"><article class="lesson-body"><section class="lesson-section" id="understand"><p class="eyebrow">01 · UNDERSTAND</p><h2>${I('先用直觉理解','Build the intuition')}</h2>${n.body.map(p=>`<p>${esc(T(p))}</p>`).join('')}</section><section class="lesson-section" id="formula"><p class="eyebrow">02 · READ THE FORMULA</p><h2>${I('公式与符号，一项项读','Read every symbol')}</h2><pre class="formula">${esc(T(n.formula))}</pre><ul class="symbol-list">${n.symbols.map(s=>`<li>${esc(T(s))}</li>`).join('')}</ul>${n.pitfalls.map(p=>`<p class="pitfall">${esc(T(p))}</p>`).join('')}</section><section class="lesson-section" id="example"><p class="eyebrow">03 · FOLLOW THE REASONING</p><h2>${I('从题意到解释，分步走','From question to interpretation')}</h2><p>${esc(T(n.example.scenario))}</p><ol class="steps">${n.example.steps.map(s=>`<li><span>${esc(T(s))}</span></li>`).join('')}</ol><p class="meta">${I('本站原创教学例题，不是老师作业答案。','An original teaching example, not an instructor assignment solution.')}</p>${demoLinks(n)}</section><section class="lesson-section" id="practice"><p class="eyebrow">04 · TRY IT YOURSELF</p><h2>${I('现在，自己试一试','Now try it yourself')}</h2>${n.questions.map((q,i)=>question({...q,node:n.id},i)).join('')}</section><section class="lesson-section" id="note"><h2>${I('我的理解与疑问','My understanding & questions')}</h2>${noteForm(n.id)}<div id="lesson-notes">${noteList(n.id)}</div></section><p class="source">${source(n)}</p><nav class="pager">${index>0?nodeLink(nodes[index-1].id):'<span></span>'}${index<nodes.length-1?nodeLink(nodes[index+1].id):`<a href="${url('')}" data-route="">${I('回到地图','Back to map')} →</a>`}</nav></article><aside class="lesson-aside"><section class="panel"><h3>${I('先补这些','Prerequisites')}</h3>${n.prerequisites.length?n.prerequisites.map(nodeLink).join(''):`<p>${I('从这里开始就可以。','You can start here.')}</p>`}<h3>${I('我的状态','My status')}</h3><label class="sr-only" for="lesson-status">${I('学习状态','Study status')}</label><select class="status-control" id="lesson-status">${['learning','question','checked'].map(s=>`<option value="${s}" ${status(n)===s?'selected':''}>${statusText(s)}</option>`).join('')}</select></section><section class="panel"><h3>${I('接着连接','Connect next')}</h3>${nodes.filter(x=>x.prerequisites.includes(n.id)).map(x=>nodeLink(x.id)).join('')||I('可回地图选择下一节。','Choose the next concept on the map.')}</section><section class="panel toc"><h3>${I('这一节','On this page')}</h3>${[['understand','直觉理解','Intuition'],['formula','公式与符号','Formula & symbols'],['example','分步例题','Worked example'],['practice','独立练习','Practice'],['note','我的记录','My notes']].map(([id,z,e])=>`<a href="#${id}">${I(z,e)}</a>`).join('')}</section></aside></div>`;$('#lesson-status').addEventListener('change',e=>{state.progress[n.id]={status:e.target.value,at:Date.now()};persist();});bindNote();}
function noteForm(node=''){const n=state.notes.find(x=>x.id===noteEditing&&!x.deleted);return `<form class="note-form" id="note-form" data-node="${node}" data-edit="${n?.id||''}"><label>${I('记录类型','Note type')}<select name="kind">${[['understanding','理解','Understanding'],['question','疑问','Question'],['class','课堂补充','Class addition'],['quick','随手记','Quick note']].map(([v,z,e])=>`<option value="${v}" ${n?.kind===v?'selected':''}>${I(z,e)}</option>`).join('')}</select></label><label class="sr-only" for="note-body">${I('笔记正文','Note text')}</label><textarea id="note-body" name="body" maxlength="100000" placeholder="${I('写下现在的理解，或还没想明白的问题…','Write what you understand, or the question you still have…')}">${esc(n?.body||'')}</textarea><div class="actions"><button class="primary" type="submit">${I('保存记录','Save note')}</button><button type="button" data-action="new-note">${I('另写一条','Start another note')}</button><span class="meta" id="save-status" role="status">${I('输入后自动保存在当前浏览器。','Auto-saves in this browser as you type.')}</span></div></form>`;}
function noteList(node=null){const notes=state.notes.filter(n=>!n.deleted&&(node===null||n.node===node)).sort((a,b)=>b.at-a.at);return notes.length?notes.map(n=>`<article class="panel note-card" data-note="${n.id}"><span class="meta">${new Date(n.at).toLocaleString(language==='en'?'en-GB':'zh-CN')}</span><p data-user-text>${esc(n.body)}</p>${n.node?nodeLink(n.node):''}<div class="actions"><button class="text-button" data-action="edit-note" data-id="${n.id}">${I('编辑','Edit')}</button><button class="text-button" data-action="delete-note" data-id="${n.id}">${I('删除','Delete')}</button></div></article>`).join(''):`<p class="meta">${I('记录可以不完整，先把问题留下。','Notes can be unfinished. Capture the question first.')}</p>`;}
function flushNote(){clearTimeout(noteTimer);const form=$('#note-form');if(!form)return;const body=form.elements.body.value.trim();if(!body)return;const id=form.dataset.edit||crypto.randomUUID(),node=form.dataset.node||'',kind=form.elements.kind.value,old=state.notes.find(n=>n.id===id);if(old&&old.body===body&&old.kind===kind)return;const saved={id,node,kind,body,at:Date.now(),deleted:false};if(old)Object.assign(old,saved);else state.notes.push(saved);form.dataset.edit=id;if(persist())$('#save-status').textContent=I('已保存在当前浏览器。','Saved in this browser.');}
function bindNote(){const form=$('#note-form');form.addEventListener('input',()=>{clearTimeout(noteTimer);$('#save-status').textContent=I('正在保存…','Saving…');noteTimer=setTimeout(flushNote,450);});form.addEventListener('submit',e=>{e.preventDefault();flushNote();toast(I('记录已保存。','Note saved.'));if($('#lesson-notes'))$('#lesson-notes').innerHTML=noteList(form.dataset.node);});}
function notesPage(){document.title='Economics · '+I('我的记录','My notes');$('#main').innerHTML=head('YOUR THINKING, KEPT',I('把理解，留在这里。','Keep your thinking here.'),I('笔记保留原文，不随语言切换翻译。记录保存在当前浏览器，请定期导出备份。','Notes keep your original words when the interface changes. Records stay in this browser; export backups regularly.'))+`<section class="panel">${noteForm('')}</section><div class="actions"><button data-action="export-md">${I('导出 Markdown','Export Markdown')}</button><a href="${url('about')}" data-route="about">${I('完整备份与恢复','Full backup & restore')} →</a></div><div id="all-notes">${noteList()}</div>${decisionsList()}`;bindNote();}
function labsPage(){document.title='Economics · '+I('数形实验','Visual labs');$('#main').innerHTML=head('MOVE A PARAMETER, SEE THE REASON',I('让变化，解释公式。','Let a change explain a formula.'),I('每个实验都先猜、再操作、再解释。数值结果与图形同步，假设和范围在图下说明。','Predict, experiment, then explain. Values update with the visuals; assumptions and scope appear below each experiment.'))+`<div class="toolbar"><label for="lab-select">${I('选择实验','Choose an experiment')}</label><select id="lab-select">${Object.keys(labInfo).map(id=>`<option value="${id}">${I(...labShort[id])}</option>`).join('')}</select></div><div class="lab" id="lab-stage"></div><section class="panel" id="lab-related"></section>`;const draw=()=>{const id=$('#lab-select').value;mountLab($('#lab-stage'),id,language);$('#lab-related').innerHTML=`<h2>${I('回到相关知识点','Connect to these concepts')}</h2>${nodes.filter(n=>n.lab===id).map(n=>`<span class="route-tag">${nodeLink(n.id)}</span>`).join('')}`;};const origin=demoOrigin();
 if(origin)$('#lab-select').value=origin.lab;
 $('#lab-select').addEventListener('change',draw);draw();
 addReturnLinks($('#lab-stage'));}

function reviewPage(){const items=review(state,questions);document.title='Economics · '+I('模拟测试','Mock test');$('#main').innerHTML=head('RECALL, REASON, RECONNECT',I('模拟测试','Mock test'),I('错误与提示后的答对会进入这里。独立答对后保留，供三天后再复测；这是可选建议。','Wrong answers and hinted successes enter review. Independent success stays available for an optional retest after three days.'))+`<p class="meta">${items.filter(x=>x.needsWork).length} ${I('待巩固','need work')} · ${items.filter(x=>x.due).length} ${I('可复测','ready to revisit')}</p><a class="button" href="${url('practice')}" data-route="practice">${I('开始模拟测试','Start mock test')} →</a>`+(items.length?items.map(r=>`<section class="panel"><span class="badge">${r.needsWork?I('待巩固','Needs work'):I('最近独立答对','Last answered independently')}</span><h2>${esc(T(byId.get(r.q.node).title))}</h2>${nodeLink(r.q.node)}<details><summary>${I('展开并重新作答','Open and retry')}</summary>${question(r.q,questions.indexOf(r.q))}</details></section>`).join(''):`<div class="empty">${I('还没有复习记录。可以从任一知识点的练习开始。','No review items yet. Start with practice in any concept.')}</div>`);}
function practice(){document.title='Economics · '+I('综合练习','Mixed practice');if(!mixed){$('#main').innerHTML=head('CHOOSE, RECALL, APPLY',I('换一个问题，检验理解。','Check your understanding with a new question.'),I('选择范围后随机抽题。可切换语言，使用提示会单独记录；结果不预测考试成绩。','Choose a scope for random questions. Language can be switched and hints are tracked; results do not predict exam scores.'))+`<form class="panel" id="mixed-setup"><label>${I('练习范围','Practice scope')}<select name="group"><option value="">${I('全部章节','All modules')}</option>${groups.map(g=>`<option value="${g.id}">${esc(T(g.title))}</option>`).join('')}</select></label><label>${I('题数','Questions')}<select name="count"><option>5</option><option>10</option><option>20</option></select></label><button class="primary">${I('开始练习','Start practice')}</button></form>`;$('#mixed-setup').addEventListener('submit',e=>{e.preventDefault();const group=e.target.elements.group.value,pool=questions.filter(q=>!group||byId.get(q.node).group===group);for(let j=pool.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[pool[j],pool[k]]=[pool[k],pool[j]];}mixed=pool.slice(0,Number(e.target.elements.count.value));for(const q of mixed)drafts.delete(q.id);render();});}else $('#main').innerHTML=head('MIXED PRACTICE',I('先自己做，再看解释。','Try first, then read the explanation.'),I(`${mixed.length} 道本站练习；每次提交立即保存。`,`${mixed.length} original practice questions; each submission saves immediately.`))+mixed.map((q,i)=>`<section class="panel">${nodeLink(q.node)}${question(q,i)}</section>`).join('')+`<button data-action="finish-mixed" class="primary">${I('结束并查看结果','Finish & view results')}</button>`;}
function download(name,text,type){const blob=new Blob([text],{type}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
function about(){
 document.title=I('资料与备份','Sources & backup')+' · Economics';
 $('#main').innerHTML=head('SOURCE-BASED, LEARNER-OWNED',I('资料有出处，判断有条件。','Traceable sources. Conditional conclusions.'),I('依据四份模块课件、七份专题课件、教学大纲及 11 堂课的录音笔记整理。原始文件不公开。','Based on four modules, seven lecture decks, the syllabus and notes from 11 class recordings. Source files remain private.'))+`<section class="panel"><h2>${I('课程与案例边界','Course and case scope')}</h2><p>${I('Module 1：供需框架48页；Module 2：成本收益与定价106页；Module 3：博弈与竞争106页；Module 4：信息与激励65页，共325页。40个知识点、80道原创练习、12个决策案例、12个互动模型。','Module 1: demand–supply, 48 pages; Module 2: costs, benefits and pricing, 106 pages; Module 3: games and competition, 106 pages; Module 4: information and incentives, 65 pages. Total 325 pages; 40 concepts, 80 authored questions, 12 decision cases and 12 interactive models.')}</p><p>${I('来源按PDF文件页序从1计数。讲解与练习为原创学习辅助，不是教师原文、原题答案或确认的考试范围。课件案例改编明确标识，部分重设数字；熟悉商业场景是教学模拟。本站没有把未经核验的企业新闻当作事实案例。','References count PDF pages from 1. Explanations and exercises are authored study aids, not verbatim slides, instructor answer keys or confirmed exam scope. Adapted slide cases are labeled and may reset numbers; familiar business scenarios are teaching simulations. Unverified business news is not presented as factual evidence.')}</p><p>${I('模型都附假设。案例中的开放判断没有自动AI评分；反馈说明条件与权衡。决定记录用于反思，不代表经营建议。','Every model states assumptions. Open case decisions are not automatically AI-scored; feedback describes conditions and tradeoffs. Decision records support reflection, not business advice.')}</p><details><summary>${I('逐知识点来源','Sources by concept')}</summary>${nodes.map(n=>`<p class="source">${nodeLink(n.id)}<br>${source(n)}</p>`).join('')}</details></section>
 <section class="panel"><h2>${I('本机记录与完整备份','Local records & full backup')}</h2><p>${I('没有登录、数据库或自动跨设备同步。知识笔记、错题、学习状态与案例决策保存在当前浏览器；清理网站数据、无痕模式或换设备可能丢失。JSON用于合并恢复，Markdown供阅读。','No login, database or automatic cross-device sync. Notes, attempts, status and case decisions stay in this browser; clearing data, private mode or device changes can lose records. JSON supports merge restore; Markdown is for reading.')}</p><div class="actions"><button data-action="export-json" class="primary">${I('导出完整JSON','Export full JSON')}</button><button data-action="export-md">${I('导出笔记与决策','Export notes & decisions')}</button><label class="button secondary">${I('合并导入JSON','Merge JSON backup')}<input type="file" accept="application/json,.json" id="import-backup" class="sr-only"></label></div><p class="meta">${I('只接受经济学备份，原有会计与DMD记录分开保存。相同记录保留较新编辑及删除标记；同时编辑仍可能冲突。','Only Economics backups are accepted; Accounting and DMD records remain separate. For identical records, newer edits and deletion markers win; simultaneous edits can still conflict.')}</p></section>`;
 $('#import-backup').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const incoming=JSON.parse(await file.text());state=merge(state,incoming);if(persist())toast(I('备份已合并。','Backup merged.'));}catch{toast(I('不是有效的经济学备份，原记录未更改。','Invalid Economics backup. Existing records were not changed.'));}e.target.value='';});
}
function caseKind(c){return c.kind==='slides'?I('课件案例改编','Adapted slide case'):I('原创教学模拟','Original teaching simulation');}
function caseCard(c){return `<article class="case-card"><div class="tags"><span>${caseKind(c)}</span><span>Module ${c.chapter}</span>${c.id.startsWith('cafe-')?`<span>${I('咖啡店主线','Café journey')}</span>`:''}</div><h3><a href="${url('cases/'+c.id)}" data-route="cases/${c.id}">${esc(T(c.title))} ↗</a></h3><p>${esc(T(c.question))}</p><span class="meta">${state.decisions[c.id]?I('已有决策记录','Decision recorded'):I('先判断，再分析','Decide first, then analyze')}</span></article>`;}
function casesPage(){
 document.title=I('知识可视','Visuals')+' · Economics';
 $('#main').innerHTML=head('DECIDE → MODEL → RECONSIDER',I('知识可视','Visuals'),I('课件案例深入拆解，熟悉场景串起四个模块。案例明确区分改编与模拟；你的理由比猜一个答案更重要。','Unpack slide cases and connect four modules through familiar scenarios. Adaptations and simulations are labeled; your reasoning matters more than guessing an answer.'))+`<section class="panel"><h2>${I('一家咖啡店，四次视角转换。','One café, four changes of perspective.')}</h2><div class="journey-steps">${cases.filter(c=>c.id.startsWith('cafe-')).map((c,i)=>`<a href="${url('cases/'+c.id)}" data-route="cases/${c.id}"><b>0${i+1}</b><span>${esc(T(c.title))}</span></a>`).join('')}</div></section><div class="toolbar"><label class="sr-only" for="case-search">${I('搜索案例','Search cases')}</label><input id="case-search" type="search" placeholder="${I('搜索问题或概念…','Search a problem or concept…')}"><label class="sr-only" for="case-filter">${I('案例类型','Case type')}</label><select id="case-filter"><option value="">${I('全部案例','All cases')}</option><option value="slides">${I('课件案例改编','Slide adaptations')}</option><option value="simulation">${I('原创教学模拟','Teaching simulations')}</option></select><label class="sr-only" for="case-module">${I('模块','Module')}</label><select id="case-module"><option value="">${I('全部模块','All modules')}</option>${groups.map((g,i)=>`<option value="${i+1}">Module ${i+1}</option>`).join('')}</select></div><p id="case-count" class="meta" role="status"></p><div class="case-grid">${cases.map(c=>`<div data-case="${c.id}">${caseCard(c)}</div>`).join('')}</div><p class="empty" id="case-empty" hidden>${I('没有匹配案例。','No matching cases.')}</p>`;
 const filter=()=>{let total=0;const term=$('#case-search').value.toLowerCase(),kind=$('#case-filter').value,moduleChoice=$('#case-module').value;document.querySelectorAll('[data-case]').forEach(card=>{const c=byCase.get(card.dataset.case),ok=(!kind||c.kind===kind)&&(!moduleChoice||c.chapter===Number(moduleChoice))&&JSON.stringify([c.title,c.question,c.concepts.map(id=>byId.get(id).title)]).toLowerCase().includes(term);card.hidden=!ok;if(ok)total++;});$('#case-count').textContent=I(`${total} 个案例`,`${total} cases`);$('#case-empty').hidden=total>0;};for(const id of ['case-search','case-filter','case-module'])$('#'+id).addEventListener('input',filter);filter();
}
function decisionOptions(c,value){return `<option value="-1">${I('选择一个方案（也可先阅读）','Choose an option (or read first)')}</option>${c.options.map((o,i)=>`<option value="${i}" ${value===i?'selected':''}>${esc(T(o.label))}</option>`).join('')}`;}
function casePage(c){
 const d=state.decisions[c.id]||{initial:-1,final:-1,before:'',after:'',transfer:''};
 document.title=T(c.title)+' · Economics';
 $('#main').innerHTML=`<a href="${url('cases')}" data-route="cases">← ${I('知识可视','Visuals')}</a>${head('MODULE '+c.chapter+' · '+caseKind(c),T(c.title),T(c.question))}<div class="tags"><span>${caseKind(c)}</span><span>${I('教学数据与明确假设','Teaching data & explicit assumptions')}</span></div><form id="decision-form" data-id="${c.id}">
 <section class="lesson-section"><p class="eyebrow">01 · YOUR FIRST DECISION</p><h2>${I('先说你会怎样做','What would you do first?')}</h2><p>${esc(T(c.context))}</p><label for="initial-choice">${I('初始方案','Initial choice')}</label><select id="initial-choice" name="initial">${decisionOptions(c,d.initial)}</select><label for="before-reason">${I('最初理由：你依赖了哪些假设，还缺什么信息？','Initial reasoning: what assumptions and missing information matter?')}</label><textarea id="before-reason" name="before" maxlength="30000" placeholder="${I('决策者、目标、约束、替代方案…','Decision maker, objective, constraints, alternatives…')}">${esc(d.before)}</textarea><div class="hint" id="initial-feedback" ${d.initial<0?'hidden':''}>${d.initial>=0?esc(T(c.options[d.initial].feedback)):''}</div></section>
 <section class="lesson-section"><p class="eyebrow">02 · OPEN THE INFORMATION</p><h2>${I('补充信息，检查直觉','Add information and test intuition')}</h2><details id="case-information"><summary>${I('展开数据与假设','Reveal data and assumptions')}</summary>${c.information.map(p=>`<p>${esc(T(p))}</p>`).join('')}</details><div class="lab case-lab" id="case-lab"></div><details id="case-analysis"><summary>${I('展开分步分析与条件','Reveal reasoning and conditions')}</summary><ol class="steps">${c.analysis.map(p=>`<li><span>${esc(T(p))}</span></li>`).join('')}</ol><p class="meta">${I('实验与案例可能使用不同的教学参数；以各自写明的需求、成本和假设为准。','The experiment and case may use different teaching parameters; use the demand, costs and assumptions stated for each.')}</p></details></section>
 <section class="lesson-section"><p class="eyebrow">03 · RECONSIDER & TRANSFER</p><h2>${I('现在，你会改变判断吗？','Would you change your decision now?')}</h2><label for="final-choice">${I('分析后的方案','Choice after analysis')}</label><select id="final-choice" name="final">${decisionOptions(c,d.final)}</select><label for="after-reason">${I('修正理由：哪个条件改变了答案？什么情况下结论会反转？','Revised reasoning: what condition changed your answer, and when would it reverse?')}</label><textarea id="after-reason" name="after" maxlength="30000">${esc(d.after)}</textarea><p class="pitfall">${esc(T(c.transfer))}</p><label for="transfer-reason">${I('换个场景，写下你的分析','Write your analysis of the transfer question')}</label><textarea id="transfer-reason" name="transfer" maxlength="30000">${esc(d.transfer)}</textarea><div class="actions"><button class="primary" type="submit">${I('保存决策记录','Save decision record')}</button><span class="meta" role="status" id="decision-status">${I('输入后自动保存在当前浏览器。开放判断无自动评分。','Auto-saves in this browser. Open decisions are not automatically graded.')}</span></div></section></form>
 <section class="panel"><h2>${I('回到知识树','Connect to the knowledge tree')}</h2><div class="actions">${c.concepts.map(nodeLink).join('')}</div></section><p class="source">${esc(caseSource(c))}</p>${c.id.startsWith('cafe-')?`<nav class="pager">${cases.filter(x=>x.id.startsWith('cafe-')&&x.id!==c.id).map(x=>`<a href="${url('cases/'+x.id)}" data-route="cases/${x.id}">${esc(T(x.title))}</a>`).join('')}</nav>`:''}`;
 addReturnLinks($('#case-lab'));
 mountLab($('#case-lab'),c.lab,language,c.labParams||{});
 const form=$('#decision-form');
 form.addEventListener('input',e=>{if(!['initial','final','before','after','transfer'].includes(e.target.name))return;const i=Number(form.elements.initial.value);$('#initial-feedback').hidden=i<0;$('#initial-feedback').textContent=i>=0?T(c.options[i].feedback):'';flushDecision();});
 form.addEventListener('submit',e=>{e.preventDefault();flushDecision();toast(I('决策记录已保存。','Decision record saved.'));});
}
function caseSource(c){return language==='zh'?c.source:c.source.replace(/^.*? \/ /,'').replace('，关联',' · ');}
function flushDecision(){
 const form=$('#decision-form');if(!form)return;
 const old=state.decisions[form.dataset.id],value={initial:Number(form.elements.initial.value),final:Number(form.elements.final.value),before:form.elements.before.value,after:form.elements.after.value,transfer:form.elements.transfer.value};
 if(value.initial===-1&&value.final===-1&&!value.before&&!value.after&&!value.transfer&&!old)return;
 if(old&&Object.keys(value).every(k=>old[k]===value[k]))return;
 state.decisions[form.dataset.id]={...value,at:Date.now()};const ok=persist();$('#decision-status').textContent=ok?I('已保存在当前浏览器。','Saved in this browser.'):I('保存失败，请导出备份。','Save failed. Export a backup.');
}
function decisionMarkdown(){return '\n# '+I('案例决策记录','Case decision records')+'\n\n'+Object.entries(state.decisions).map(([id,d])=>{const c=byCase.get(id),label=i=>i>=0&&c?T(c.options[i]?.label):I('未选择','Not chosen');return `## ${c?T(c.title):id}\n\n${I('初始方案','Initial')}: ${label(d.initial)}\n\n${d.before}\n\n${I('分析后方案','Revised')}: ${label(d.final)}\n\n${d.after}\n\n${I('迁移分析','Transfer')}: ${d.transfer}\n`;}).join('\n');}
function decisionsList(){return `<section class="panel"><h2>${I('案例决策记录','Case decision records')}</h2>${Object.keys(state.decisions).length?Object.entries(state.decisions).sort((a,b)=>b[1].at-a[1].at).map(([id,d])=>{const c=byCase.get(id);return c?`<article class="decision-entry"><h3><a href="${url('cases/'+id)}" data-route="cases/${id}">${esc(T(c.title))} →</a></h3><p>${I('最初：','Initial: ')}${d.initial>=0?esc(T(c.options[d.initial].label)):I('未选择','Not chosen')} → ${I('分析后：','Revised: ')}${d.final>=0?esc(T(c.options[d.final].label)):I('未选择','Not chosen')}</p><p class="user-text">${esc(d.after||d.before||d.transfer)}</p></article>`:'';}).join(''):`<p>${I('从知识可视开始，记录你最初与分析后的判断。','Start in Visuals to record your initial and revised decisions.')}</p>`}</section>`;}

function render(){window.onresize=null;disposeLabs();header();noteEditing=null;const r=route();document.title='💲 '+I('经济学 · 自学空间','Economics · Decision studio');if(!r)map();else if(r==='classes'||r.startsWith('classes/'))classPage(classes.find(c=>classRoute(c)===r)||classes[0]);else if(r==='cases')casesPage();else if(r.startsWith('cases/')){const c=byCase.get(r.slice(6));if(c)casePage(c);else $('#main').innerHTML=head('NOT FOUND',I('案例不存在','Case not found'),I('请回到案例列表。','Return to the case list.'));}else if(r==='continue'){go(state.last?'learn/'+state.last:'');return;}else if(r.startsWith('learn/')){const n=byId.get(r.slice(6));if(n)lesson(n);else $('#main').innerHTML=head('NOT FOUND',I('知识点不存在','Concept not found'),I('请从完整地图重新进入。','Please return to the full map.'));}else if(r==='labs')labsPage();else if(r==='notes')notesPage();else if(r==='review')reviewPage();else if(r==='practice')practice();else about();if(!storageAvailable)$('#main').insertAdjacentHTML('afterbegin',`<p class="pitfall" role="alert">${I('当前浏览器无法可靠保存记录，请导出备份。','This browser cannot reliably save records. Export a backup.')}</p>`);}
$('#language').addEventListener('click',()=>{flushNote();flushDecision();const note=$('#note-form'),draft=note?{body:note.elements.body.value,kind:note.elements.kind.value,edit:note.dataset.edit,node:note.dataset.node}:null;const labChoice=$('#lab-select')?.value,params=[...document.querySelectorAll('[data-param]')].map(el=>[el.dataset.param,el.value]);language=language==='zh'?'en':'zh';try{localStorage.setItem('mba-learning-language',language);}catch{}render();if(draft&&$('#note-form')){const form=$('#note-form');form.elements.body.value=draft.body;form.elements.kind.value=draft.kind;form.dataset.edit=draft.edit;form.dataset.node=draft.node;}if(labChoice&&$('#lab-select')){$('#lab-select').value=labChoice;$('#lab-select').dispatchEvent(new Event('change'));}for(const [key,value] of params){const input=document.querySelector(`[data-param="${key}"]`);if(input)input.value=value;}document.querySelector('[data-param]')?.dispatchEvent(new Event('input',{bubbles:true}));});
document.addEventListener('click',e=>{
 if(e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
  const demo=e.target.closest('a[data-demo]');
  if(demo){
   e.preventDefault();
   flushNote();
   history.replaceState({...history.state,lessonY:scrollY},'');
   history.pushState({fromLesson:true},'',demo.href);
   render();
   const stage=$('#case-lab')||$('#lab-stage');
   stage.scrollIntoView({block:'start'});
   return;
  }
  if(e.target.closest('.return-lesson')&&history.state?.fromLesson){
   e.preventDefault();
   history.back();
   return;
  }
 }
 const link=e.target.closest('a[data-route]');if(link&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();go(link.dataset.route);return;}const btn=e.target.closest('[data-action]');if(!btn)return;const {action,id}=btn.dataset;if(action==='hint'||action==='retry'){const q=byQ.get(id),d=drafts.get(id)||{};if(action==='hint'){d.level=Math.min(3,(d.level||0)+1);const form=btn.closest('form');const value=new FormData(form).get('answer');if(value!==null)d.value=value;drafts.set(id,d);}else drafts.delete(id);const form=btn.closest('form'),i=[...document.querySelectorAll('[data-question]')].indexOf(form);form.outerHTML=question(q,i);}
 if(action==='question-note'){const q=byQ.get(id);if(route()!=='learn/'+q.node)go('learn/'+q.node);const form=$('#note-form');flushNote();form.dataset.edit='';form.elements.kind.value='question';form.elements.body.value=T(q.prompt)+'\n';$('#note').scrollIntoView();form.elements.body.focus();}
 if(action==='new-note'){flushNote();const form=$('#note-form');form.reset();form.elements.body.value='';form.dataset.edit='';if($('#all-notes'))$('#all-notes').innerHTML=noteList();if($('#lesson-notes'))$('#lesson-notes').innerHTML=noteList(form.dataset.node);}
 if(action==='edit-note'){flushNote();const n=state.notes.find(n=>n.id===id&&!n.deleted),form=$('#note-form');form.dataset.edit=id;form.dataset.node=n.node;form.elements.body.value=n.body;form.elements.kind.value=n.kind;form.scrollIntoView();form.elements.body.focus();}
 if(action==='delete-note'){const n=state.notes.find(n=>n.id===id);n.deleted=true;n.at=Date.now();persist();if($('#note-form')?.dataset.edit===id){$('#note-form').reset();$('#note-form').dataset.edit='';}btn.closest('[data-note]').remove();toast(I('记录已删除，备份合并会保留删除标记。','Note deleted; merge backups retain the deletion marker.'));}
 if(action==='export-json'){flushNote();flushDecision();download('Economics-backup-'+new Date().toISOString().slice(0,10)+'.json',corruptBackup||JSON.stringify(state,null,2),'application/json');}
 if(action==='export-md'){flushNote();flushDecision();download('Economics-notes.md','# Economics\n\n'+state.notes.filter(n=>!n.deleted).map(n=>`## ${n.node?T(byId.get(n.node)?.title)||n.node:I('随手记','Quick note')}\n\n${n.body}\n`).join('\n')+decisionMarkdown(),'text/markdown');}
 if(action==='finish-mixed'){const answered=mixed.filter(q=>drafts.get(q.id)?.submitted),independent=answered.filter(q=>{const d=drafts.get(q.id);return !d.level&&evaluate(q,d.value);});$('#main').innerHTML=head('PRACTICE REFLECTION',I('看看还需要补哪里。','See what to revisit next.'),I(`已提交 ${answered.length}/${mixed.length} 题，无提示答对 ${independent.length} 题。`,`Submitted ${answered.length}/${mixed.length}; ${independent.length} correct independently.`))+`<a class="button" href="${url('review')}" data-route="review">${I('查看复习','Open review')} →</a><p>${I('成绩仅反映这组本站练习，不代表考试预测或全面掌握。','These results describe only this practice set, not exam performance or comprehensive mastery.')}</p>`;mixed=null;}
});
document.addEventListener('submit',e=>{const form=e.target;if(!form.matches('[data-question]'))return;e.preventDefault();const id=form.dataset.question,q=byQ.get(id),value=new FormData(form).get('answer');if(value===null||String(value).trim()==='')return;const d=drafts.get(id)||{},attempt={id:crypto.randomUUID(),question:id,value:String(value),correct:evaluate(q,value),hinted:!!d.level,at:Date.now(),error:'concept'};state.attempts.push(attempt);drafts.set(id,{...d,value,submitted:true,attemptId:attempt.id});persist();const index=[...document.querySelectorAll('[data-question]')].indexOf(form);form.outerHTML=question(q,index);});
document.addEventListener('input',e=>{const form=e.target.closest('[data-question]');if(form&&e.target.name==='answer'){const id=form.dataset.question,d=drafts.get(id)||{};drafts.set(id,{...d,value:e.target.value});}});
document.addEventListener('change',e=>{if(e.target.matches('[data-error]')){const attempt=state.attempts.find(a=>a.id===e.target.dataset.error);if(attempt){attempt.error=e.target.value;persist();}}});
window.addEventListener('popstate',()=>{
 flushNote();flushDecision();render();
 if(route().startsWith('learn/')&&history.state?.lessonY!=null){
  $('.demo-links').open=true;
  window.scrollTo({top:history.state.lessonY,behavior:'instant'});
 }
});window.addEventListener('pagehide',()=>{flushNote();flushDecision();});render();
