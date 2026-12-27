import {lessonHTML} from './lesson.js';
import {derivationHTML} from './derivations.js';
import {mountLab,labInfo,disposeLabs} from './labs.js';
import {KEY,empty,valid,merge,review,evaluate,numericValue,partCorrect} from './state.js';
const root=new URL('./',import.meta.url).pathname,mba=new URL('../',import.meta.url).pathname;
const [course,mediaData,glossary,derivations,homework]=await Promise.all([fetch(new URL('./content.json',import.meta.url)).then(r=>{if(!r.ok)throw Error('Content unavailable');return r.json();}),fetch(new URL('./media.json',import.meta.url)).then(r=>{if(!r.ok)throw Error('Resources unavailable');return r.json();}),fetch(new URL('./glossary.json',import.meta.url)).then(r=>{if(!r.ok)throw Error('Glossary unavailable');return r.json();}),fetch(new URL('./derivations.json',import.meta.url)).then(r=>{if(!r.ok)throw Error('Derivations unavailable');return r.json();}),fetch(new URL('./homework.json',import.meta.url)).then(r=>{if(!r.ok)throw Error('Homework unavailable');return r.json();})]);
// Retain earlier attempts in review without drawing legacy items in new sessions.
const legacy=course.nodes.flatMap(n=>n.questions.map(q=>({...q,node:n.id})));
const nodes=course.nodes.map(n=>({...n,questions:homework.exercises[n.id]})),groups=course.groups,media=mediaData.resources,byId=new Map(nodes.map(n=>[n.id,n])),questions=nodes.flatMap(n=>n.questions.map(q=>({...q,node:n.id}))),reviewQuestions=[...questions,...legacy],byQ=new Map(reviewQuestions.map(q=>[q.id,q]));
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let language='zh',state=empty(),storageAvailable=true,corruptBackup=null,rawState=null;try{language=localStorage.getItem('mba-learning-language')==='en'?'en':'zh';rawState=localStorage.getItem(KEY);if(rawState){const saved=JSON.parse(rawState);if(valid(saved))state=saved;else{corruptBackup=rawState;storageAvailable=false;}}}catch{storageAvailable=false;corruptBackup=rawState;}
const I=(z,e)=>language==='en'?e:z,T=b=>b?.[language]??'',url=route=>root+route+(route&&!route.endsWith('/')?'/':'');
const labShort={gtc:['产能与影子价格','Capacity and shadow prices'],logistic:['逻辑回归曲线','Logistic curve'],regression:['回归直线与残差','Regression line and residuals'],proportion:['比例与一百格','Proportions'],spread:['中心与波动','Center & spread'],decision:['决策树','Decision tree'],bayes:['贝叶斯更新','Bayes update'],binomial:['高尔顿板与二项分布','Binomial & Galton board'],uniform:['均匀分布','Uniform distribution'],normal:['正态分布','Normal distribution'],portfolio:['相关与总波动','Correlation & risk'],clt:['中心极限定理','Central limit theorem'],ci:['置信区间','Confidence intervals'],test:['检验与 p 值','Tests & p-values']};
const drafts=new Map();let toastTimer,noteTimer,noteEditing=null,mixed=null;
function persist(){if(corruptBackup)return false;try{localStorage.setItem(KEY,JSON.stringify(state));storageAvailable=true;return true;}catch{storageAvailable=false;toast(I('本机保存不可用，请立即导出备份。','Local saving is unavailable. Export a backup now.'));return false;}}
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),4500);}
function route(){return decodeURIComponent(location.pathname.slice(root.length)).replace(/\/$/,'');}
function go(r){flushNote();history.pushState(null,'',url(r));render();window.scrollTo({top:0,behavior:'instant'});$('#main').focus({preventScroll:true});}
function status(n){return state.progress[n.id]?.status||'unstarted';}
function statusText(s){return {unstarted:I('未开始','Not started'),learning:I('学习中','Learning'),question:I('仍有疑问','Questions remain'),checked:I('已自测','Self-checked')}[s];}
function nodeLink(id){const n=byId.get(id);return n?`<a href="${url('learn/'+id)}" data-route="learn/${id}">${esc(T(n.title))} →</a>`:'';}
function head(k,title,sub){return `<header class="lesson-top"><p class="eyebrow">${esc(k)}</p><h1>${esc(title)}</h1><p class="muted">${esc(sub)}</p></header>`;}
function source(n){return n.group==='foundation'?I('为本课程补充的必要基础；非老师课件原文。','Essential foundations authored for this course; not verbatim slides.'):`${esc(n.source)} · PDF ${I('第','pages')} ${n.pages.join(', ')} ${I('页','')} · ${n.group==='regression-practice'?I('12月10日课件预习','December 10 slide preview'):n.group==='regression-output'?I('12月3日课件预习','December 3 slide preview'):n.group==='regression'?I('11月26日课件预习','November 26 slide preview'):n.group==='testing'?I('11月5日课件预习','November 5 slide preview'):I('课件概念的原创讲解','Original explanation of slide concepts')}`;}
function navIcon(route){const paths={'':'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',labs:'M3 20V4 M3 20h18 M6 16l4-8 4 5 6-9',glossary:'M3 4h7l2 2 2-2h7v16h-7l-2 2-2-2H3z M12 6v16',videos:'M4 4h16v16H4z M10 8l6 4-6 4z',review:'M4 10a8 8 0 1 1 1 8 M4 4v6h6',notes:'M5 3h14v18H5z M9 8h6 M9 12h6 M9 16h4'};return `<svg viewBox="0 0 24 24" focusable="false"><path d="${paths[route]||paths['']}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;}
function header(){document.documentElement.lang=language==='en'?'en':'zh-CN';for(const mark of document.querySelectorAll('#brand-mark,#mobile-brand-mark')){mark.textContent=I('数','Math');mark.classList.toggle('english',language==='en');}$('#nav-label').textContent=I('我的学习空间','MY LEARNING SPACE');$('#side-note').innerHTML=`<p>${I('让图形解释公式，<br>让理解连接决策。','See the formula.<br>Connect it to a decision.')}</p><a href="${url('about')}" data-route="about">${I('资料与备份','Sources & backup')} ↗</a>`;$('#language').textContent=I('English','中文');$('#language').setAttribute('aria-label',I('Switch to English','切换为中文'));$('.skip').textContent=I('跳到学习内容','Skip to learning content');const r=route();$('#breadcrumb').textContent=I('DMD · 学习空间','DMD · Learning studio');$('.sidebar').setAttribute('aria-label',I('学习导航','Study navigation'));$('#nav').setAttribute('aria-label',I('学习导航','Study navigation'));$('#nav').innerHTML=[['',I('知识地图','Map')],['labs',I('数形实验','Visual labs')],['videos',I('视频参考','Videos')],['glossary',I('术语对照','Terms')],['review',I('错题复习','Review')],['notes',I('我的记录','Notes')]].map(([p,t])=>`<a href="${url(p)}" data-route="${p}" ${(r.startsWith('learn/')?'':r==='formulas'?'labs':r)===p?'aria-current="page"':''}><span class="nav-icon" aria-hidden="true">${navIcon(p)}</span><span class="nav-text">${t}</span></a>`).join('');$('#footer').innerHTML=`<span>DMD · ${I('数','Math')} — ${I('先理解，再独立完成。','Understand, then solve independently.')}</span><a href="${mba}map/?course=data-models-decisions">← MBA Learning OS</a><a href="${url('about')}" data-route="about">${I('资料、范围与备份','Sources, scope & backup')}</a><a href="https://github.com/ClarafDu/MBA-Learning-OS" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`;}
function startPanel() {
  const last = byId.get(state.last);
  const remaining = nodes.filter(n => status(n) !== 'checked');
  const current = last && status(last) !== 'checked' ? last :
    remaining.find(n => nodes.indexOf(n) > nodes.indexOf(last)) || remaining[0];
  const next = current || last || nodes[0];
  const foundations = nodes.filter(n => n.group === 'foundation');
  const pending = review(state, reviewQuestions).filter(item => item.needsWork).length;
  return `<section class="start-panel">
    <div class="resume">
      <p class="eyebrow">${last ? I('继续学习','CONTINUE LEARNING') : I('零基础第一课','START HERE')}</p>
      <h1>${esc(T(next.opening))}</h1>
      <p>${esc(T(next.title))}</p>
      <div class="actions">
        <a class="primary" href="${url('learn/'+next.id)}" data-route="learn/${next.id}">${last ? I('接着学','Continue') : I('从这里开始','Start here')} →</a>
        <a href="#knowledge-map">${I('按讲次找课','Browse lectures')} ↓</a>
      </div>
    </div>
    <div class="starter-list">
      <h2>${I('先学这五节','Five foundation lessons')}</h2>
      <ol>${foundations.map((n,index)=>`<li><a href="${url('learn/'+n.id)}" data-route="learn/${n.id}">
        <span class="step-dot">${status(n)==='checked'?'✓':index+1}</span>
        <span>${esc(T(n.title))}</span><small>${status(n)==='unstarted'?'↗':statusText(status(n))}</small>
      </a></li>`).join('')}</ol>
    </div>
  </section>
  <div class="study-links">
    <a href="${url('practice')}" data-route="practice">${I('综合练习','Mixed practice')} →</a>
    <a href="${url('review')}" data-route="review">${I('待巩固','Review')} · ${pending}</a>
    <a href="${mba}dmd-framework/">${I('查看教材完整框架','View the complete textbook framework')} →</a>
  </div>`;
}
const chapterExamples = {
  "foundation": [
    [
      {
        "zh": "标价200元，打八折后再减20元。实付多少？比原价少百分之几？",
        "en": "An item costs 200. A 20% discount is followed by a 20-unit coupon. Find the final price and percentage saved."
      },
      {
        "zh": "把八折写成0.8。折扣率乘原价，200×0.8=160元。",
        "en": "Paying 80% means multiplying the original price by 0.8: 200×0.8=160."
      },
      {
        "zh": "优惠券是固定金额，在折后价上做减法：160−20=140元。",
        "en": "Subtract the fixed coupon after applying the discount: 160−20=140."
      },
      {
        "zh": "节省的比例用原价作分母：(200−140)÷200=30%。",
        "en": "Use the original price as the base: (200−140)/200=30%."
      }
    ]
  ],
  "decision": [
    [
      {
        "zh": "方案A稳赚38元。方案B有60%概率赚80元，剩下40%概率亏20元。只按期望收益选哪个？",
        "en": "Option A pays 38 for sure. B earns 80 with probability 60% and loses 20 otherwise. Which maximizes expected payoff?"
      },
      {
        "zh": "画决策树。A和B是可选方案；盈利和亏损是B下的随机结果。",
        "en": "Draw a tree. A and B are choices; profit and loss are chance outcomes under B."
      },
      {
        "zh": "从树末端回算。期望是概率加权平均，B为0.6×80+0.4×(−20)=40元。",
        "en": "Work backward. Expected payoff is the probability-weighted average: 0.6×80+0.4×(−20)=40."
      },
      {
        "zh": "40>38，所以按期望收益选B。40元是长期平均，单次仍可能亏20元。",
        "en": "Choose B because 40>38. The 40 is a long-run average; a single choice can still lose 20."
      }
    ],
    [
      {
        "zh": "100件产品中10件有缺陷。检测标记8件缺陷品和9件合格品。被标记后有缺陷的概率是多少？",
        "en": "Of 100 products, 10 are defective. A check flags 8 defective items and 9 sound items. What is the chance a flagged item is defective?"
      },
      {
        "zh": "先确定条件是“已标记”，因此只看8+9=17件被标记产品。",
        "en": "Condition on being flagged. The relevant group has 8+9=17 products."
      },
      {
        "zh": "分子是同时有缺陷且被标记的8件，条件概率是8÷17≈47.1%。",
        "en": "The numerator counts the 8 flagged defects, so the conditional probability is 8/17≈47.1%."
      },
      {
        "zh": "10%是检测前的先验概率，47.1%是标记后的后验概率。8÷10=80%回答的是反过来的问题。",
        "en": "The prior is 10% and the posterior after a flag is 47.1%. The reverse conditional is 8/10=80%."
      }
    ]
  ],
  "discrete": [
    [
      {
        "zh": "四位顾客各自独立地以25%概率购买。恰好两人购买的概率和平均购买人数是多少？",
        "en": "Four customers independently buy with probability 25% each. Find the probability exactly two buy and the expected count."
      },
      {
        "zh": "设X为购买人数。次数固定、成功概率相同且彼此独立，所以用二项分布。",
        "en": "Let X count buyers. Fixed trials, common success probability and independence make this binomial."
      },
      {
        "zh": "指定两人买且另两人不买，概率为0.25²×0.75²。任选两人的组合有6种，所以P(X=2)=6×0.25²×0.75²≈21.09%。",
        "en": "One specified pair buys with probability 0.25²×0.75². Six pairs are possible, giving P(X=2)≈21.09%."
      },
      {
        "zh": "期望人数是四个0/1购买变量的期望之和：4×0.25=1人。",
        "en": "Add the expectations of the four purchase indicators: 4×0.25=1 buyer."
      }
    ]
  ],
  "continuous": [
    [
      {
        "zh": "零件长度服从正态分布，均值100毫米，标准差5毫米。长度超过110毫米的概率是多少？",
        "en": "Part length is normal with mean 100 mm and SD 5 mm. Find the chance it exceeds 110 mm."
      },
      {
        "zh": "先画出110右侧阴影。要算的是右尾面积。",
        "en": "Shade to the right of 110. That area is the target probability."
      },
      {
        "zh": "标准化z=(110−100)÷5=2，表示阈值比均值高2个标准差。",
        "en": "Standardize: z=(110−100)/5=2. The cutoff is two SDs above the mean."
      },
      {
        "zh": "标准正态表给左侧Φ(2)≈0.97725，右尾为1−0.97725≈2.28%。",
        "en": "The table gives left area Φ(2)≈0.97725. Subtract from 1 for a right tail of about 2.28%."
      }
    ]
  ],
  "sampling": [
    [
      {
        "zh": "单笔订单均值100元、标准差20元。独立抽100笔，若正态近似适用，样本平均超过104元的概率是多少？",
        "en": "Order values have mean 100 and SD 20. For 100 independent observations, approximate the probability the sample mean exceeds 104."
      },
      {
        "zh": "所求是平均值的概率。抽样分布中心仍为100，但标准误为20÷√100=2元。",
        "en": "The target is the sample mean. Its sampling distribution has mean 100 and SE 20/√100=2."
      },
      {
        "zh": "中心极限定理支持对同分布、有限方差样本的均值作大样本正态近似。用标准误换算：z=(104−100)÷2=2。",
        "en": "The CLT supports a large-sample normal approximation for iid data with finite variance. Divide by the SE: z=(104−100)/2=2."
      },
      {
        "zh": "右尾约1−Φ(2)=2.28%。近似针对样本均值，精度取决于原分布。",
        "en": "The right tail is about 1−Φ(2)=2.28%. Accuracy depends on the population distribution."
      }
    ]
  ],
  "estimation": [
    [
      {
        "zh": "从正态总体独立抽25笔订单，均值50元，样本标准差10元。构造总体均值的95%置信区间。",
        "en": "An independent normal sample of 25 orders has mean 50 and sample SD 10. Find a 95% CI for the population mean."
      },
      {
        "zh": "总体σ未知，用样本s估计标准误：10÷√25=2元。选t分布，自由度25−1=24。",
        "en": "Population σ is unknown. Estimate SE as 10/√25=2 and use t with 24 degrees of freedom."
      },
      {
        "zh": "双尾各留2.5%，临界值约2.064。误差界为2.064×2=4.128元。",
        "en": "Leave 2.5% in each tail. The critical value is about 2.064 and the margin is 2.064×2=4.128."
      },
      {
        "zh": "50±4.128给出[45.87,54.13]元。95%描述这种构造方法的长期覆盖率。",
        "en": "50±4.128 gives [45.87,54.13]. The 95% describes long-run coverage of the method."
      }
    ]
  ],
  "testing": [
    [
      {
        "zh": "独立随机调查100人，62人支持。用双侧比例z检验判断支持率是否不同于50%，显著性水平5%。",
        "en": "In an independent random survey, 62 of 100 approve. At 5%, use a two-sided proportion z test against 50%."
      },
      {
        "zh": "设H₀:p=0.50，H₁:p≠0.50。先确定双侧，因为关心两个方向的差异。",
        "en": "Set H₀:p=0.50 and H₁:p≠0.50. Use two tails because departures in either direction matter."
      },
      {
        "zh": "样本比例是0.62。原假设期望成功与失败各50，正态近似合理。用p₀算标准误√(0.5×0.5÷100)=0.05，z=(0.62−0.50)÷0.05=2.4。",
        "en": "The sample proportion is 0.62. Both expected null counts are 50, supporting the approximation. Null SE=√(0.5×0.5/100)=0.05, so z=2.4."
      },
      {
        "zh": "双侧p≈2×(1−Φ(2.4))=0.0164。小于0.05，拒绝H₀，有证据表明支持率不同于50%。",
        "en": "Two-sided p≈2×(1−Φ(2.4))=0.0164. Reject H₀ at 0.05, with evidence of a difference from 50%."
      }
    ]
  ],
  "regression": [[{"zh": "用 (1,4)、(2,5)、(3,8) 拟合配送成本，预测 x=2 的成本，并计算该点残差。", "en": "Fit delivery cost to (1,4), (2,5), (3,8). Predict at x=2 and compute its residual."}, {"zh": "以 x 解释 y。先求 x̄=2，ȳ=17/3，再计算 Sxx=2、Sxy=4。", "en": "Use x to predict y. Compute x̄=2, ȳ=17/3, Sxx=2 and Sxy=4."}, {"zh": "最小二乘斜率为4÷2=2；截距为17/3−2×2=5/3。代入 x=2 得 ŷ=17/3。", "en": "OLS slope is 4/2=2 and intercept is 17/3−2×2=5/3. At x=2, ŷ=17/3."}, {"zh": "残差为5−17/3=−2/3，表示模型高估约0.67。", "en": "The residual is 5−17/3=−2/3, so the model overpredicts by about 0.67."}]],
  "regression-output": [[{"zh": "门店模型 n=23、k=2、SST=180、SSE=60，读出拟合度并计算整体检验统计量。", "en": "A store model has n=23, k=2, SST=180 and SSE=60. Report fit and the overall test statistic."}, {"zh": "先分清拟合问题与推断问题。由 SST=SSR+SSE 得 SSR=120。", "en": "Separate fit from inference. Use SST=SSR+SSE to get SSR=120."}, {"zh": "R²=120/180≈66.7%；F=(120/2)/(60/20)=20。", "en": "R²=120/180≈66.7%; F=(120/2)/(60/20)=20."}, {"zh": "在经典模型下，用 F(2,20) 右尾求 p≈0.000017；在5%水平拒绝所有斜率为零的原假设。", "en": "Use the F(2,20) right tail, p≈0.000017. Reject the null of all slopes zero at 5%."}]],
  "regression-practice": [[{"zh": "两天实际销量为100和50杯，预测90和60杯。求平均绝对相对预测误差。", "en": "Two days sold 100 and 50 cups. Predictions were 90 and 60. Find average absolute relative prediction error."}, {"zh": "第一天差10杯，相对误差10/100=10%。", "en": "Day one misses by 10 cups, or 10/100=10%."}, {"zh": "第二天也差10杯，相对误差10/50=20%。", "en": "Day two also misses by 10 cups, or 10/50=20%."}, {"zh": "平均为15%，小销量日的相对偏差更大。", "en": "The mean is 15%. The lower-volume day has the larger relative error."}]]
};
function chapterProgress(items) {
 const done = items.filter(n => status(n) === 'checked').length;
 return `<span>${I('已自测','Self-checked')} ${done}/${items.length} · <strong>${Math.round(100 * done / items.length)}%</strong></span><progress aria-label="${I('已自测进度','Self-checked progress')}" value="${done}" max="${items.length}"></progress>`;
}
function chapterOverview() {
 return `<div class="chapter-overview"><h2>${I('课程全貌','Course overview')}</h2><p>${chapterProgress(nodes)}</p><p class="muted">${I('横向滑动查看章节，点击卡片筛选。','Scroll horizontally to browse chapters. Select a card to filter.')}</p><div class="chapter-scroll" tabindex="0" role="region" aria-label="${I('章节卡片','Chapter cards')}">${groups.map(g => `<button type="button" data-chapter="${g.id}"><small>${esc(T(g.label))}</small><strong>${esc(T(g.title))}</strong>${chapterProgress(nodes.filter(n => n.group === g.id))}</button>`).join('')}</div></div>`;
}
function workedChapter(id) {
 const labels = [I('读题与选方法','Identify the task and choose a method'), I('列式并代入','Set up and substitute'), I('写出答案并解释','Answer and interpret')];
 const example=nodes.find(n=>n.group===id).example;
 return (chapterExamples[id]||[[example.scenario,...example.steps]]).slice(0,1).map(([prompt, ...steps]) => `<details class="panel chapter-example"><summary>${I('章节例题','Chapter example')} · ${esc(T(prompt))}</summary><ol>${steps.map((step, i) => `<li><strong>${labels[i]||I('核对结论','Check the result')}</strong><p>${esc(T(step))}</p></li>`).join('')}</ol></details>`).join('');
}

function map() {
 $('#main').innerHTML=`${startPanel()}<section id="knowledge-map">${chapterOverview()}<div class="toolbar"><label class="sr-only" for="search">${I('搜索知识地图','Search the map')}</label><input id="search" type="search" placeholder="${I('搜索概念、英文术语或符号…','Search concepts, terms or notation…')}"><label class="sr-only" for="group-filter">${I('章节','Module')}</label><select id="group-filter"><option value="">${I('全部章节','All modules')}</option>${groups.map(g=>`<option value="${g.id}">${esc(T(g.title))}</option>`).join('')}</select><label class="sr-only" for="status-filter">${I('学习状态','Study status')}</label><select id="status-filter"><option value="">${I('全部状态','All statuses')}</option>${['unstarted','learning','question','checked'].map(s=>`<option value="${s}">${statusText(s)}</option>`).join('')}</select></div><p id="map-count" class="meta" role="status"></p>${groups.map((g,j)=>`<section class="map-section" data-group="${g.id}"><div class="group-heading"><span class="number">${String(j).padStart(2,'0')}</span><h2>${esc(T(g.title))}</h2><small>${esc(T(g.label))}</small></div>${g.id==='regression'?`<a class="route-tag" href="${url('glossary')}?group=regression">${I('查看回归术语与读法','Regression terms and pronunciation')} →</a>`:''}${workedChapter(g.id)}<div class="node-grid">${nodes.filter(n=>n.group===g.id).map((n,i)=>`<a class="node-card" data-node="${n.id}" href="${url('learn/'+n.id)}" data-route="learn/${n.id}"><span class="index">${String(j).padStart(2,'0')}.${String(i+1).padStart(2,'0')} · ${n.group==='foundation'?I('基础补给','FOUNDATION'):I('课程知识','COURSE CONCEPT')}</span><h3>${esc(T(n.title))}</h3><p>${esc(T(n.opening))}</p><div class="bottom"><span class="badge ${status(n)==='question'?'question':''}">${statusText(status(n))}</span><span>${I('进入学习','Explore')} ↗</span></div></a>`).join('')}</div></section>`).join('')}<p id="no-results" class="empty" hidden>${I('没有匹配的知识点，试试英文术语或更短的词。','No matching concepts. Try an English term or a shorter word.')}</p></section>`;for(const button of document.querySelectorAll('[data-chapter]')) button.addEventListener('click',()=>{
 const select=$('#group-filter');
 select.value=select.value===button.dataset.chapter?'':button.dataset.chapter;
 filter();
 const section=select.value&&document.querySelector(`.map-section[data-group="${select.value}"]`);
 if(section&&!section.hidden) section.scrollIntoView({block:'start'});
 });const filter=()=>{for(const button of document.querySelectorAll('[data-chapter]')) button.setAttribute('aria-pressed',String(button.dataset.chapter===$('#group-filter').value));const term=$('#search').value.toLowerCase().trim(),g=$('#group-filter').value,s=$('#status-filter').value;let count=0;document.querySelectorAll('[data-node]').forEach(card=>{const n=byId.get(card.dataset.node),ok=(!g||n.group===g)&&(!s||status(n)===s)&&JSON.stringify([groups.find(g=>g.id===n.group).label,n.id,n.title,n.goal,n.opening,n.formula,n.symbols,n.body]).toLowerCase().includes(term);card.hidden=!ok;if(ok)count++;});document.querySelectorAll('[data-group]').forEach(section=>section.hidden=![...section.querySelectorAll('[data-node]')].some(c=>!c.hidden));$('#map-count').textContent=I(`${count} 个知识点`,`${count} concepts`);$('#no-results').hidden=count>0;};['search','group-filter','status-filter'].forEach(id=>$('#'+id).addEventListener('input',filter));filter();}
function errorPicker(attemptId) {
  const selected=state.attempts.find(a=>a.id===attemptId)?.error;
  return `<label>${I('这次卡在哪里？','Where did you get stuck?')}<select data-error="${attemptId}">${[['concept','概念或符号','Concept or notation'],['model','模型或条件','Model or assumptions'],['calculation','数学计算','Calculation'],['english','英文题意','English wording'],['interpretation','结果解释','Interpretation']].map(([v,z,e])=>`<option value="${v}" ${v===selected?'selected':''}>${I(z,e)}</option>`).join('')}</select></label>`;
}

function homeworkTable(table,id) {
  const headers=T(table.headers),rows=table.rows.map(row=>row.map(x=>typeof x==='string'?x:T(x)));
  const csv=[headers,...rows].map(row=>row.map(x=>'"'+x.replaceAll('"','""')+'"').join(',')).join('\r\n');
  return `<div class="hw-table"><table>
    <thead><tr>${headers.map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div><a class="hw-csv" download="${id}.csv" href="data:text/csv;charset=utf-8,%EF%BB%BF${encodeURIComponent(csv)}">↓ ${I('下载数据表，供 Excel 练习','Download data for Excel')} · CSV</a>`;
}

function homeworkQuestion(q,index) {
  const d=drafts.get(q.id)||{},values=d.values||{},checked=d.pending||d.submitted;
  const written=q.parts.some(p=>!p.answer);
  const parts=q.parts.map((p,i)=>{
    const skill=homework.skills[p.skill],letter='('+String.fromCharCode(97+i)+')';
    const fields=p.answer?p.answer.map((_,j)=>{
      const name=i+'-'+j;
      return `<input type="text" required autocomplete="off" name="${name}" aria-label="${letter} ${I('答案','Answer')} ${j+1}"
        placeholder="${I('答案','Answer')}${p.answer.length>1?' '+(j+1):''}" value="${esc(values[name])}">`;
    }).join(''):`<textarea rows="2" name="${i}" aria-label="${letter} ${I('简答','Explanation')}" placeholder="${I('在这里或纸上写出理由，核对后自评','Write here or on paper, then compare and self-assess')}">${esc(values[i])}</textarea>`;
    const correct=checked&&p.answer&&partCorrect(p,values,i);
    const result=p.answer?(correct?I('正确','Correct'):I('需要再算','Recheck')):I('参考作答','Model response');
    return `<fieldset ${checked?'disabled':''}>
      <legend><b>${letter}</b> ${esc(T(p.prompt))}</legend>
      <div class="hw-inputs">${fields}</div>
      ${checked||d.level?`<div class="${checked?'feedback'+(p.answer&&!correct?' wrong':''):'hint'}">
        <strong>${checked?result:I('考点','Skill')} · ${esc(T(skill.name))}</strong>
        <p>${esc(T(skill.hint))}</p>
        ${checked?`<p class="hw-work">${esc(T(p.work)).replaceAll(' / ','<br>')}</p>
        ${p.answer?`<b>${I('答案','Answer')}　${p.answer.map(n=>Number(n.toFixed(6))).join('　')}</b>`:''}`:''}
      </div>`:''}
    </fieldset>`;
  }).join('');
  const exercise=q.extension?I('同风格拓展','Related extension'):I('作业仿题','Homework practice');
  const numerics=q.parts.filter(p=>p.answer);
  const score=checked?q.parts.filter((p,i)=>p.answer&&partCorrect(p,values,i)).length:0;
  return `<form class="question homework" data-question="${q.id}" data-index="${index}">
    <div class="hw-ref"><b>${I('练习','Exercise')} ${index+1} · ${exercise}</b><span>${I('参考','Based on')} ${esc(q.source)}</span></div>
    <h3>${esc(T(q.prompt))}</h3>
    ${q.table?homeworkTable(q.table,q.id):''}
    <div class="hw-tools"><p class="meta">${I('多空按题目顺序填写。可填 0.25、25% 或 1/4。需要近似时，最后保留至少 4 位小数。','Use the requested order. Accepts 0.25, 25% or 1/4. Round only at the end to at least four decimal places.')}</p>
    ${checked?'':d.level?`<span class="meta">${I('已查看考点','Hint used')}</span>`:`<button type="button" data-action="skills" data-id="${q.id}">${I('拆解考点','Show skills')} · ${I('计作提示','Counts as hint')}</button>`}</div>
    ${parts}
    ${checked?`<div class="hw-result" role="status">
      <b>${I('计算小问答对','Numeric parts correct')} ${score}/${numerics.length}</b>
      ${d.pending?`<p>${I('请对照参考作答，自评简答部分后保存整题。','Compare your explanation with the model response, then self-assess to save this attempt.')}</p>`:
        `<p>${d.correct&&!d.level?I('独立完成，已保存。','Completed independently and saved.'):I('已加入复习。可以回看例题，再独立重做。','Added to review. Revisit the example and retry independently.')}</p>
        ${written?I('简答自评','Self-assessment')+' · '+(d.self?I('要点齐全','Covered key points'):I('需要巩固','Needs work')):''}
        ${!d.correct?errorPicker(d.attemptId):''}`}
    </div>`:''}
    <div class="actions">
      ${d.pending?`<button class="primary" type="submit" value="yes">${I('简答要点齐全','Covered key points')}</button>
        <button type="submit" value="no">${I('简答需要巩固','Explanation needs work')}</button>`:
        d.submitted?`<button type="button" data-action="retry" data-id="${q.id}">${I('重新独立作答','Retry independently')}</button>`:
        `<button class="primary" type="submit">${I('核对各小问','Check all parts')}</button>`}
      <button class="text-button" type="button" data-action="question-note" data-id="${q.id}">${I('记下疑问','Note a question')}</button>
    </div>
  </form>`;
}

function submitHomework(form,q,self) {
  const d=drafts.get(q.id)||{},index=Number(form.dataset.index);
  if (!d.pending) {
    for (const input of form.querySelectorAll('input')) {
      if (!Number.isFinite(numericValue(input.value))) {
        input.setCustomValidity(I('请输入数字、百分数或分母非零的分数。','Use a number, percentage or fraction with a nonzero denominator.'));
        input.reportValidity();
        return;
      }
    }
    d.values=Object.fromEntries(new FormData(form));
  }
  d.pending=q.parts.some(p=>!p.answer)&&!self;
  if (!d.pending) {
    d.submitted=true;
    d.self=self==='yes';
    d.correct=q.parts.every((p,i)=>p.answer?partCorrect(p,d.values,i):d.self);
    d.attemptId=crypto.randomUUID();
    state.attempts.push({id:d.attemptId,question:q.id,value:JSON.stringify({answers:d.values,self:d.self}),
      correct:d.correct,hinted:!!d.level,at:Date.now(),error:'concept'});
    persist();
    updatePractice(byId.get(q.node));
  }
  drafts.set(q.id,d);
  form.outerHTML=homeworkQuestion(q,index);
  const updated=$('[data-question="'+q.id+'"]');
  const target=updated.querySelector(self?'.hw-result':'.feedback.wrong')||updated.querySelector('.feedback');
  target.scrollIntoView({block:'center'});
}

function question(q,index){if(q.parts)return homeworkQuestion(q,index);const d=drafts.get(q.id)||{};const correct=evaluate(q,d.value);return `<form class="question" data-question="${q.id}"><div class="eyebrow">${I('练习','QUESTION')} ${index+1} · ${q.type==='number'?I('数值计算','CALCULATE'):I('理解与判断','REASON')}</div><h3>${esc(T(q.prompt))}</h3>${q.type==='choice'?`<fieldset ${d.submitted?'disabled':''}><legend class="sr-only">${I('选择一个答案','Choose an answer')}</legend>${q.options.map((o,j)=>`<label><input type="radio" name="answer" value="${j}" ${String(d.value)===String(j)?'checked':''} required><span>${String.fromCharCode(65+j)} · ${esc(T(o))}</span></label>`).join('')}</fieldset>`:`<label class="sr-only" for="answer-${q.id}">${I('数值答案','Numeric answer')}</label><input id="answer-${q.id}" type="number" name="answer" step="any" inputmode="decimal" value="${esc(d.value??'')}" ${d.submitted?'disabled':''} required><p class="meta">${I('比例请用小数，按题目单位填写；允许末位舍入误差。','Use a decimal for proportions and the requested units; small rounding tolerance applies.')}</p>`}<div class="actions">${d.submitted?`<button type="button" data-action="retry" data-id="${q.id}">${I('重新独立作答','Try independently again')}</button>`:`<button class="primary" type="submit">${I('确认答案','Check answer')}</button><button class="text-button" type="button" data-action="hint" data-id="${q.id}">${I('给我提示','Give me a hint')}${d.level?' '+d.level+'/3':''}</button>`}<button class="text-button" type="button" data-action="question-note" data-id="${q.id}">${I('记下疑问','Note a question')}</button></div>${d.level?`<div class="hint"><b>${I('提示','Hint')} ${d.level}/3</b><p>${esc(d.level===1?T(q.hint):d.level===2?T(byId.get(q.node)?.formula)||T(q.hint):T(q.why))}</p></div>`:''}${d.submitted?`<div class="feedback ${correct?'':'wrong'}" role="status"><strong>${correct?(d.level?I('答对了 · 使用过提示','Correct · with a hint'):I('答对了 · 独立完成','Correct · independently')):I('这次还没答对，看看思路。','Not quite yet. Follow the reasoning.')}</strong><p>${I('正确答案','Answer')}: ${q.type==='choice'?String.fromCharCode(65+q.answer)+' · '+esc(T(q.options[q.answer])):q.answer}</p><p>${esc(T(q.why))}</p><p class="meta">${!correct||d.level?I('已加入复习。先补概念，再换一道题检验。','Added to review. Revisit the concept, then try another question.'):I('已保存本次作答。原题答对不等于陌生情境也能独立完成。','Attempt saved. Success here does not establish transfer to unfamiliar problems.')}</p>${!correct?`${errorPicker(d.attemptId)}`:''}</div>`:''}</form>`;}
function mediaCard(m){return `<article class="media-card" data-media="${m.id}"><div class="tags"><span>${m.kind==='video'?I('视频','VIDEO'):m.kind==='reference'?I('图文参考','ILLUSTRATED REFERENCE'):I('互动演示','INTERACTIVE')}</span><span>${esc(m.provider)}</span><span>${esc(T(m.language))}</span>${m.teacherSource?`<span>${I('老师课件参考','SLIDE REFERENCE')}</span>`:`<span>${I('补充参考','SUPPLEMENT')}</span>`}</div><h3>${esc(T(m.title))}</h3><p><b>${I('重点看什么：','Watch for: ')}</b>${esc(T(m.guide))}</p><p><b>${I('看完试一试：','Try afterward: ')}</b>${esc(T(m.after))}</p><div class="actions"><a class="button secondary" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">${I('打开原始资源','Open original resource')} ↗</a>${m.videoId?`<button type="button" data-action="embed" data-id="${m.id}">${I('在此加载视频','Load video here')}</button>`:''}${m.localizedUrl?`<a class="button secondary" href="${esc(m.localizedUrl)}" target="_blank" rel="noopener noreferrer">${esc(T(m.localizedLabel))} ↗</a>`:''}${m.fallbackUrl?`<a href="${esc(m.fallbackUrl)}" target="_blank" rel="noopener noreferrer">${I('配套讲解','Companion lesson')} ↗</a>`:''}</div><details><summary>${I('语言、字幕与核验说明','Language, captions & verification')}</summary><p>${esc(T(m.captions))}</p><p>${esc(T(m.verification))}</p>${m.teacherSource?`<p>${esc(m.teacherSource)}</p>`:''}<p>${I('外站播放可能受网络、地区或提供方设置影响；站内图解与实验可继续使用。','Playback may depend on network, region or provider settings. The site’s own explanations and experiments remain available.')}</p></details><div class="embed-slot"></div></article>`;}
function termHelp(n) {
  const related = glossary.terms.filter(term => term.node === n.id);
  if (!related.length) return '';
  return `<div class="term-help">
    <h3>${I('点开看术语','Explore the terms')}</h3>
    ${related.map(term=>`<details>
      <summary>${esc(term.zh)} · ${esc(term.en)}</summary>
      <strong>${esc(term.symbol)}</strong>${term.reading ? ' · '+esc(T(term.reading)) : ''}
      <p>${esc(T(term.meaning))}</p><p>${esc(T(term.memory))}</p>
    </details>`).join('')}
  </div>`;
}

function lesson(n) {
  state.last = n.id;
  const progress = state.progress[n.id] ??= {status:'learning', at:Date.now()};
  const steps = [
    ['scene',I('看情景','Story')], ['understand',I('读公式','Concepts')],
    ['example',I('跟例题','Example')], ['practice',I('做自测','Practice')],
    ['video',I('看视频','Videos')]
  ];
  const next = nodes[nodes.indexOf(n)+1];
  const entry = derivations.entries[n.id];
  const videos = n.media.map(id=>media.find(m=>m.id===id)).filter(m=>m?.kind==='video');
  document.title = T(n.title)+' · DMD';
  $('#main').innerHTML = `
    <div class="lesson-crumb"><a href="${url('')}" data-route="">← ${I('知识地图','Map')}</a>
      <span>${esc(T(groups.find(g=>g.id===n.group).label))}</span></div>
    <header class="study-heading"><h1>${esc(T(n.title))}</h1>
      <label>${I('学习状态','Status')}
        <select id="lesson-status">${['learning','question','checked'].map(s=>`<option value="${s}" ${progress.status===s?'selected':''}>${statusText(s)}</option>`).join('')}</select>
      </label>
    </header>
    <nav class="study-steps" aria-label="${I('本节学习步骤','Lesson steps')}">
      ${steps.map(([id,label],i)=>`<a href="#${id}" data-step="${id}"><span>${i===4?'▶':i+1}</span>${label}</a>`).join('')}
    </nav>
    <div class="lesson-layout guided">
      <article class="lesson-body">
        ${lessonHTML(n,entry,language,videos.map(mediaCard).join(''),{glossary:termHelp(n)})}
        <section class="lesson-section" id="practice">
          <h2>${I('作业题型练习','Homework practice')}</h2>
          <p>${I('先独立读题，再按小问作答。仿题沿用作业题型并更换数据，拓展题借用相近情境练习其他考点。','Read the case and answer each part. Practice cases use new data in the homework format. Extensions use related settings to test additional skills.')}</p>
          <p class="practice-count" role="status"></p>
          ${n.questions.map((q,i)=>question({...q,node:n.id},i)).join('')}
          <div class="practice-end"></div>
        </section>
        <div class="step-controls"></div>
        <details id="note" class="panel"><summary>${I('我的理解与疑问','My notes and questions')}</summary>
          ${noteForm(n.id)}<div id="lesson-notes">${noteList(n.id)}</div>
        </details>
        <p class="source">${source(n)}</p>
      </article>
      <aside class="lesson-aside">
        <section class="panel help-links">
          ${n.prerequisites.length?`<h3>${I('先补这些','Prerequisites')}</h3>${n.prerequisites.map(nodeLink).join('')}`:''}
          <h3>${I('学习工具','Study tools')}</h3>
          <a href="${url('glossary')}?group=${n.group}">${I('本章术语对照','Chapter glossary')} →</a>
          ${n.lab?`<a href="${url('labs')}?lab=${n.lab}">${I('配套数形实验','Related visual lab')} →</a>`:''}
          <a href="#note" data-step="note">${I('记下疑问','Write a note')} →</a>
        </section>
        ${next?`<section class="panel"><h3>${I('下一节','Next lesson')}</h3>${nodeLink(next.id)}</section>`:''}
      </aside>
    </div>`;
  const body = $('.lesson-body');
  for (const title of body.querySelectorAll('.lesson-section h2')) title.textContent = title.textContent.replace(/^\d+\. /,'');
  $('#scene h2').textContent = T(n.opening);
  const goal = T(n.goal);
  if (!n.body.some(point=>T(point)===goal)) {
    $('#scene').insertAdjacentHTML('beforeend',`<p class="scene-goal">${esc(goal)}</p>`);
  }
  const alternate = language==='zh'?'en':'zh';
  $('#example .worked-case > p').insertAdjacentHTML('afterend',`
    <details class="prompt-translation">
      <summary>${I('对照英文题干','Read the Chinese prompt')}</summary>
      <p lang="${alternate}">${esc(entry.example.scenario[alternate])}</p>
    </details>`);
  const solution = $('#example .steps');
  const count = solution.children.length;
  let shown = Number.isInteger(progress.shown) ? Math.max(0,Math.min(count,progress.shown)) : 0;
  solution.insertAdjacentHTML('afterend','<div class="reveal-controls actions"></div>');
  solution.setAttribute('aria-live','polite');
  function reveal() {
    [...solution.children].forEach((row,i)=>row.hidden=i>=shown);
    $('.reveal-controls').innerHTML = `<span class="meta">${shown} / ${count}</span>
      ${shown<count?`<button class="primary" data-reveal="one">${shown?I('下一步','Next step'):I('看第一步','Show first step')}</button>`:''}
      <button data-reveal="all">${shown===count?I('收起再试','Hide and retry'):I('看完整解答','Show all steps')}</button>`;
  }
  reveal();
  $('.reveal-controls').onclick = event => {
    const action = event.target.closest('button')?.dataset.reveal;
    if (!action) return;
    shown = action==='one' ? shown+1 : shown===count ? 0 : count;
    progress.shown = shown;
    progress.at = Date.now();
    persist();
    reveal();
    $('.reveal-controls button').focus({preventScroll:true});
    $('.reveal-controls').scrollIntoView({block:'nearest'});
  };
  function showStep(id,focus) {
    const index = steps.findIndex(([key])=>key===id);
    if (index<0) return;
    for (const [key] of steps) {
      $('#'+key).hidden = key!==id;
      $('[data-step="'+key+'"]').setAttribute('aria-current',key===id?'step':'false');
    }
    const back = steps[index-1];
    const forward = steps[index+1];
    $('.step-controls').innerHTML = `
      ${back?`<a href="#${back[0]}" data-step="${back[0]}">← ${back[1]}</a>`:'<span></span>'}
      ${index<3?`<a class="primary" href="#${forward[0]}" data-step="${forward[0]}">${forward[1]} →</a>`:
        next?`<a class="primary" href="${url('learn/'+next.id)}" data-route="learn/${next.id}">${I('下一节','Next lesson')} →</a>`:`<a href="${url('')}" data-route="">${I('回到地图','Back to map')}</a>`}`;
    progress.step = id;
    progress.at = Date.now();
    persist();
    if (id!=='video') {
      for(const slot of body.querySelectorAll('.embed-slot')) slot.replaceChildren();
      for(const button of body.querySelectorAll('[data-action="embed"]')) button.disabled=false;
    }
    if (focus) {
      const title = $('#'+id+' h2');
      title.tabIndex = -1;
      title.focus({preventScroll:true});
      $('.study-steps').scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  const hash = location.hash.slice(1);
  const initial = [hash,progress.step,'scene'].find(id=>steps.some(([key])=>key===id));
  showStep(initial,false);
  updatePractice(n);
  if (hash==='note') { $('#note').open=true; $('#note').scrollIntoView(); }
  $('#main').onclick = event => {
    const link = event.target.closest('[data-step]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const id = link.dataset.step;
    history.replaceState(null,'','#'+id);
    if (id==='note') {
      $('#note').open=true;
      $('#note-body').focus();
    } else showStep(id,true);
  };
  $('#lesson-status').onchange = event => {
    progress.status = event.target.value;
    progress.at = Date.now();
    persist();
    updatePractice(n);
  };
  bindNote();
}

function updatePractice(n) {
  if (!n || !$('.practice-end')) return;
  const latest=n.questions.map(q=>state.attempts.findLast(a=>a.question===q.id)).filter(Boolean);
  const done=latest.filter(a=>a.correct&&!a.hinted).length;
  $('.practice-count').textContent=I(`已作答 ${latest.length}/${n.questions.length} · 独立答对 ${done} 题`,`Attempted ${latest.length}/${n.questions.length} · ${done} correct without hints`);
  $('.practice-end').innerHTML=`
    ${latest.length>done?`<a href="#example" data-step="example">${I('回看分步例题','Revisit the example')} →</a>`:''}
    ${latest.length===n.questions.length && status(n)!=='checked'?`<button id="mark-checked">${I('标记为已自测','Mark as self-checked')}</button>`:''}`;
  const mark=$('#mark-checked');
  if (mark) mark.onclick=()=>{
    $('#lesson-status').value='checked';
    $('#lesson-status').dispatchEvent(new Event('change'));
    toast(I('已更新学习进度','Progress saved'));
  };
}
function noteForm(node=''){const n=state.notes.find(x=>x.id===noteEditing&&!x.deleted);return `<form class="note-form" id="note-form" data-node="${node}" data-edit="${n?.id||''}"><label>${I('记录类型','Note type')}<select name="kind">${[['understanding','理解','Understanding'],['question','疑问','Question'],['class','课堂补充','Class addition'],['quick','随手记','Quick note']].map(([v,z,e])=>`<option value="${v}" ${n?.kind===v?'selected':''}>${I(z,e)}</option>`).join('')}</select></label><label class="sr-only" for="note-body">${I('笔记正文','Note text')}</label><textarea id="note-body" name="body" maxlength="100000" placeholder="${I('写下现在的理解，或还没想明白的问题…','Write what you understand, or the question you still have…')}">${esc(n?.body||'')}</textarea><div class="actions"><button class="primary" type="submit">${I('保存记录','Save note')}</button><button type="button" data-action="new-note">${I('另写一条','Start another note')}</button><span class="meta" id="save-status" role="status">${I('输入后自动保存在当前浏览器。','Auto-saves in this browser as you type.')}</span></div></form>`;}
function noteList(node=null){const notes=state.notes.filter(n=>!n.deleted&&(node===null||n.node===node)).sort((a,b)=>b.at-a.at);return notes.length?notes.map(n=>`<article class="panel note-card" data-note="${n.id}"><span class="meta">${new Date(n.at).toLocaleString(language==='en'?'en-GB':'zh-CN')}</span><p data-user-text>${esc(n.body)}</p>${n.node?nodeLink(n.node):''}<div class="actions"><button class="text-button" data-action="edit-note" data-id="${n.id}">${I('编辑','Edit')}</button><button class="text-button" data-action="delete-note" data-id="${n.id}">${I('删除','Delete')}</button></div></article>`).join(''):`<p class="meta">${I('记录可以不完整，先把问题留下。','Notes can be unfinished. Capture the question first.')}</p>`;}
function flushNote(){clearTimeout(noteTimer);const form=$('#note-form');if(!form)return;const body=form.elements.body.value.trim();if(!body)return;const id=form.dataset.edit||crypto.randomUUID(),node=form.dataset.node||'',kind=form.elements.kind.value,old=state.notes.find(n=>n.id===id);if(old&&old.body===body&&old.kind===kind)return;const saved={id,node,kind,body,at:Date.now(),deleted:false};if(old)Object.assign(old,saved);else state.notes.push(saved);form.dataset.edit=id;if(persist())$('#save-status').textContent=I('已保存在当前浏览器。','Saved in this browser.');}
function bindNote(){const form=$('#note-form');form.addEventListener('input',()=>{clearTimeout(noteTimer);$('#save-status').textContent=I('正在保存…','Saving…');noteTimer=setTimeout(flushNote,450);});form.addEventListener('submit',e=>{e.preventDefault();flushNote();toast(I('记录已保存。','Note saved.'));if($('#lesson-notes'))$('#lesson-notes').innerHTML=noteList(form.dataset.node);});}
function notesPage(){document.title='DMD · '+I('我的记录','My notes');$('#main').innerHTML=head('YOUR THINKING, KEPT',I('把理解，留在这里。','Keep your thinking here.'),I('笔记保留原文，不随语言切换翻译。记录保存在当前浏览器，请定期导出备份。','Notes keep your original words when the interface changes. Records stay in this browser; export backups regularly.'))+`<section class="panel">${noteForm('')}</section><div class="actions"><button data-action="export-md">${I('导出 Markdown','Export Markdown')}</button><a href="${url('about')}" data-route="about">${I('完整备份与恢复','Full backup & restore')} →</a></div><div id="all-notes">${noteList()}</div>`;bindNote();}
function labNavigation(){ $('#main').insertAdjacentHTML('afterbegin',`<nav class="lab-navigation" aria-label="${I('数形实验内容','Visual lab sections')}">${[['labs',I('动态演示','Interactive labs')],['formulas',I('公式讲解','Formula explanations')]].map(([r,label])=>`<a href="${url(r)}" data-route="${r}" ${route()===r?'aria-current="page"':''}>${label}</a>`).join('')}</nav>`);}
function labsPage(){document.title='DMD · '+I('数形实验','Visual labs');$('#main').innerHTML=head('MOVE A PARAMETER, SEE THE REASON',I('让变化，解释公式。','Let a change explain a formula.'),I('每个实验都先猜、再操作、再解释。数值结果与图形同步，假设和范围在图下说明。','Predict, experiment, then explain. Values update with the visuals; assumptions and scope appear below each experiment.'))+`<div class="toolbar"><label for="lab-select">${I('选择实验','Choose an experiment')}</label><select id="lab-select">${Object.keys(labInfo).map(id=>`<option value="${id}">${I(...labShort[id])}</option>`).join('')}</select></div><div class="lab" id="lab-stage"></div><section class="panel" id="lab-related"></section>`;labNavigation();const draw=()=>{const id=$('#lab-select').value;mountLab($('#lab-stage'),id,language);$('#lab-related').innerHTML=`<h2>${I('回到相关知识点','Connect to these concepts')}</h2>${nodes.filter(n=>n.lab===id).map(n=>`<span class="route-tag">${nodeLink(n.id)}</span>`).join('')}`;};const requested=new URLSearchParams(location.search).get('lab');if(Object.hasOwn(labInfo,requested))$('#lab-select').value=requested;$('#lab-select').addEventListener('change',draw);draw();}
let formulaQuery='',formulaGroup='';
function formulasPage(){document.title='DMD · '+I('公式讲解','Formula explanations');$('#main').innerHTML=head('READ → UNDERSTAND → APPLY',I('公式讲解','Formula explanations'),I('从符号开始，弄清为什么、什么时候用，再跟着例题一步一步算。每项均含逐步推导与计算题；定义、建模规则和近似条件会明确标注。','Start with notation, understand why and when to use a formula, then follow a worked example. Each item includes a step-by-step derivation and a calculation problem. Definitions, modeling rules and approximation conditions are labeled.'))+`<div class="toolbar"><label class="sr-only" for="formula-search">${I('搜索公式','Search formulas')}</label><input id="formula-search" type="search" value="${esc(formulaQuery)}" placeholder="${I('公式 / 符号 / 关键词','Formula / symbol / keyword')}"><label class="sr-only" for="formula-group">${I('章节','Module')}</label><select id="formula-group"><option value="">${I('全部章节','All modules')}</option>${groups.map(g=>`<option value="${g.id}" ${formulaGroup===g.id?'selected':''}>${esc(T(g.title))}</option>`).join('')}</select><button id="formula-reset" type="button">${I('重置筛选','Reset filters')}</button></div><p id="formula-count" class="meta" role="status" aria-live="polite"></p><div id="formula-list"></div><p id="formula-empty" class="empty" hidden>${I('没有匹配的公式，试试其他关键词或重置筛选。','No matching formulas. Try another keyword or reset the filters.')}</p><section class="panel formula-references"><h2>${I('推导说明与参考','Derivation notes & references')}</h2><p>${esc(T(derivations.scope))}</p>${derivations.references.map(r=>`<p><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)} ↗</a></p>`).join('')}</section>`;labNavigation();const filter=()=>{formulaQuery=$('#formula-search').value;formulaGroup=$('#formula-group').value;const q=formulaQuery.trim().toLocaleLowerCase(),items=nodes.filter(n=>(!formulaGroup||n.group===formulaGroup)&&JSON.stringify([n.title,n.formula,n.symbols,n.goal,n.body,derivations.entries[n.id]]).toLocaleLowerCase().includes(q));$('#formula-count').textContent=I(`显示 ${items.length} / ${nodes.length} 项公式与模型`,`Showing ${items.length} / ${nodes.length} formulas and models`);$('#formula-list').innerHTML=items.map(n=>`<article class="panel formula-card"><p class="eyebrow">${esc(T(groups.find(g=>g.id===n.group).title))}</p><h2>${esc(T(n.title))}</h2><p>${esc(T(n.goal))}</p><pre class="formula">${esc(T(n.formula))}</pre><details><summary>${I('展开：逐步推导与计算题','Open: step-by-step derivation & calculation')}</summary><h3>${I('先认识符号','Read the notation')}</h3><ul>${n.symbols.map(v=>`<li>${esc(T(v))}</li>`).join('')}</ul><h3>${I('为什么这样算，什么时候用','Why it works and when to use it')}</h3>${n.body.map(v=>`<p>${esc(T(v))}</p>`).join('')}${derivationHTML(derivations.entries[n.id],language)}<h3>${I('使用前检查与易错点','Checks and common mistakes')}</h3><ul>${n.pitfalls.map(v=>`<li>${esc(T(v))}</li>`).join('')}</ul><p class="source">${source(n)}</p></details><div class="actions">${nodeLink(n.id)}${n.lab?`<a href="${url('labs')}?lab=${encodeURIComponent(n.lab)}" >${I('进入配套数形实验','Open the related visual lab')} →</a>`:''}</div></article>`).join('');$('#formula-empty').hidden=items.length>0;};$('#formula-search').addEventListener('input',filter);$('#formula-group').addEventListener('change',filter);$('#formula-reset').addEventListener('click',()=>{$('#formula-search').value='';$('#formula-group').value='';filter();$('#formula-search').focus();});filter();}
let glossaryQuery='',glossaryGroup=groups.find(g=>g.id===new URLSearchParams(location.search).get('group'))?.id || '';
function glossaryPage(){document.title='DMD · '+I('中英术语表','Bilingual glossary');$('#main').innerHTML=head('WORDS → MEANING → MEMORY',I('术语中英对照表','Chinese–English glossary'),I('中文与英文始终并排显示。先用一句话理解，再看记忆提醒，最后回到知识点结合图形和例题。','Chinese and English terms stay together. Read the plain explanation, use the memory cue, then revisit the concept with visuals and examples.'))+`<div class="toolbar"><label class="sr-only" for="term-search">${I('搜索术语','Search terms')}</label><input id="term-search" type="search" value="${esc(glossaryQuery)}" placeholder="${I('中文 / English / σ / SE','中文 / English / σ / SE')}"><label class="sr-only" for="term-group">${I('章节','Module')}</label><select id="term-group"><option value="">${I('全部章节','All modules')}</option>${groups.map(g=>`<option value="${g.id}" ${glossaryGroup===g.id?'selected':''}>${esc(T(g.title))}</option>`).join('')}</select><button id="term-reset" type="button">${I('重置筛选','Reset filters')}</button></div><p class="meta" id="term-count" role="status" aria-live="polite"></p><table class="glossary-table"><caption class="sr-only">${I('DMD术语中英对照、符号、理解与记忆提醒','DMD bilingual terms, notation, explanations and memory cues')}</caption><thead><tr>${['中文','English',I('符号 / 缩写','Notation'),I('理解与记忆','Understand & remember'),I('相关知识点','Related concept')].map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody id="term-rows"></tbody></table><p id="term-empty" class="empty" hidden>${I('没有匹配的术语。试试更短的词，或重置筛选。','No matching terms. Try a shorter query or reset the filters.')}</p>`;const filter=()=>{glossaryQuery=$('#term-search').value;glossaryGroup=$('#term-group').value;const query=glossaryQuery.trim().toLocaleLowerCase(),terms=glossary.terms.filter(t=>(!glossaryGroup||t.group===glossaryGroup)&&JSON.stringify([t.zh,t.en,t.symbol,t.reading,t.meaning,t.memory]).toLocaleLowerCase().includes(query));$('#term-count').textContent=I(`显示 ${terms.length} / ${glossary.terms.length} 个术语`,`Showing ${terms.length} / ${glossary.terms.length} terms`);$('#term-rows').innerHTML=terms.map(t=>`<tr><th scope="row" lang="zh-CN">${esc(t.zh)}</th><td lang="en">${esc(t.en)}</td><td data-label="${I('符号 / 缩写','Notation')}"><span class="term-symbol">${esc(t.symbol)}</span>${t.reading?`<p class="term-memory">${I('读法：','Read as: ')}${esc(T(t.reading))}</p>`:''}</td><td data-label="${I('理解与记忆','Understand & remember')}"><p>${esc(T(t.meaning))}</p><p class="term-memory"><b>${I('记忆提醒：','Remember: ')}</b>${esc(T(t.memory))}</p></td><td data-label="${I('相关知识点','Related concept')}">${nodeLink(t.node)}</td></tr>`).join('');$('#term-empty').hidden=terms.length>0;};$('#term-search').addEventListener('input',filter);$('#term-group').addEventListener('change',filter);$('#term-reset').addEventListener('click',()=>{$('#term-search').value='';$('#term-group').value='';filter();$('#term-search').focus();});filter();}
let videoGroup='', videoQuery='';
function videosPage() {
  document.title='DMD · '+I('视频参考','Video references');
  const last = byId.get(state.last);
  $('#main').innerHTML = `
    <header class="study-heading"><h1>${I('视频参考','Video references')}</h1></header>
    ${last?`<div class="video-resume"><span>${I('上次学到','Last lesson')} · ${esc(T(last.title))}</span>
      <a href="${url('learn/'+last.id)}#video">${I('看本节视频','Watch lesson videos')} →</a></div>`:''}
    <div class="toolbar">
      <input type="search" id="find-video" value="${esc(videoQuery)}" aria-label="${I('搜索视频与知识点','Search videos and topics')}" placeholder="${I('搜索视频或知识点，如「标准误」','Search videos or topics, e.g. standard error')}">
      <select id="video-group" aria-label="${I('按讲次筛选','Filter by lecture')}">
        <option value="">${I('全部资源','All resources')}</option>
        ${groups.map(g=>`<option value="${g.id}" ${videoGroup===g.id?'selected':''}>${esc(T(g.label))} · ${esc(T(g.title))}</option>`).join('')}
      </select>
      <button id="clear-video">${I('清除筛选','Reset')}</button>
    </div>
    <p class="meta" id="video-count" role="status"></p>
    <div id="video-list"></div>`;
  function filter() {
    videoGroup=$('#video-group').value;
    videoQuery=$('#find-video').value;
    const query=videoQuery.trim().toLowerCase();
    const matches=[];
    for(const m of media) {
      const linked=nodes.filter(n=>n.media.includes(m.id)&&(!videoGroup||n.group===videoGroup));
      if(videoGroup&&!linked.length) continue;
      if(!JSON.stringify([m.title,m.guide,m.provider,linked.map(n=>[n.id,n.title,n.formula,n.body])]).toLowerCase().includes(query)) continue;
      matches.push(`<section class="panel video-result">${mediaCard(m)}
        ${linked.length?`<div class="video-links">${I('回到课程','Study the topic')}${linked.map(n=>`<span class="route-tag">${nodeLink(n.id)}</span>`).join('')}</div>`:''}
      </section>`);
    }
    $('#video-count').textContent=matches.length?I(`找到 ${matches.length} 项资源`,`${matches.length} resources`):I('试试更短的关键词，或清除筛选。','Try a shorter search or reset the filters.');
    $('#video-list').innerHTML=matches.join('');
  }
  $('#find-video').oninput=filter;
  $('#video-group').onchange=filter;
  $('#clear-video').onclick=()=>{ $('#find-video').value=''; $('#video-group').value=''; filter(); };
  filter();
}
function reviewPage(){const items=review(state,reviewQuestions);document.title='DMD · '+I('复习','Review');$('#main').innerHTML=head('RECALL, REASON, RECONNECT',I('把错题，变成理解。','Turn mistakes into understanding.'),I('错误与提示后的答对会进入这里。独立答对后保留，供三天后再复测；这是可选建议。','Wrong answers and hinted successes enter review. Independent success stays available for an optional retest after three days.'))+`<p class="meta">${items.filter(x=>x.needsWork).length} ${I('待巩固','need work')} · ${items.filter(x=>x.due).length} ${I('可复测','ready to revisit')}</p><a class="button" href="${url('practice')}" data-route="practice">${I('开始综合练习','Start mixed practice')} →</a>`+(items.length?items.map(r=>`<section class="panel"><span class="badge">${r.needsWork?I('待巩固','Needs work'):I('最近独立答对','Last answered independently')}</span><h2>${esc(T(byId.get(r.q.node).title))}</h2>${nodeLink(r.q.node)}<details><summary>${I('展开并重新作答','Open and retry')}</summary>${question(r.q,reviewQuestions.indexOf(r.q))}</details></section>`).join(''):`<div class="empty">${I('还没有复习记录。可以从任一知识点的练习开始。','No review items yet. Start with practice in any concept.')}</div>`);}
function practice(){document.title='DMD · '+I('综合练习','Mixed practice');if(!mixed){$('#main').innerHTML=head('CHOOSE, RECALL, APPLY',I('换一个问题，检验理解。','Check your understanding with a new question.'),I('选择范围后随机抽题。可切换语言，使用提示会单独记录；结果不预测考试成绩。','Choose a scope for random questions. Language can be switched and hints are tracked; results do not predict exam scores.'))+`<form class="panel" id="mixed-setup"><label>${I('练习范围','Practice scope')}<select name="group"><option value="">${I('全部章节','All modules')}</option>${groups.map(g=>`<option value="${g.id}">${esc(T(g.title))}</option>`).join('')}</select></label><label>${I('题数','Questions')}<select name="count"><option>5</option><option>10</option><option>20</option></select></label><button class="primary">${I('开始练习','Start practice')}</button></form>`;$('#mixed-setup').addEventListener('submit',e=>{e.preventDefault();const group=e.target.elements.group.value,pool=questions.filter(q=>!group||byId.get(q.node).group===group);for(let j=pool.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[pool[j],pool[k]]=[pool[k],pool[j]];}mixed=pool.slice(0,Number(e.target.elements.count.value));for(const q of mixed)drafts.delete(q.id);render();});}else $('#main').innerHTML=head('MIXED PRACTICE',I('先自己做，再看解释。','Try first, then read the explanation.'),I(`${mixed.length} 道练习。有简答的小问请自评后保存。`,`${mixed.length} cases. For written parts, self-assess to save.`))+mixed.map((q,i)=>`<section class="panel">${nodeLink(q.node)}${question(q,i)}</section>`).join('')+`<button data-action="finish-mixed" class="primary">${I('结束并查看结果','Finish & view results')}</button>`;}
function download(name,text,type){const blob=new Blob([text],{type}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
function about(){document.title='DMD · '+I('资料与备份','Sources & backup');$('#main').innerHTML=head('SOURCE-BASED, LEARNER-OWNED',I('资料有出处，记录归自己。','Traceable sources. Your own records.'),I('主资料：IMBA / 05DMD。网站发布原创讲解与例题，原始 PDF 与个人笔记不随源码发布。','Primary sources: IMBA / 05DMD. The website publishes original explanations and examples, not source PDFs or personal study records.'))+`<section class="panel"><h2>${I('覆盖与边界','Coverage & boundaries')}</h2><p>${I('63 个双语知识点、126 道自编题，覆盖必要基础及 Lecture 1–13 的主要概念。Lecture 7 为11月5日预习，非课堂完成记录。扩展教材章节与选读分布不冒充已授或考试范围。','63 bilingual concepts and 126 original questions cover essential foundations and the main concepts in Lectures 1–13. Lecture 7 is preparation for November 5, not a record of a completed class. Textbook extensions and optional distributions are not represented as taught or confirmed exam content.')}</p><p>${I('优先使用 lecture6-1029new.pdf 的47页版本；来源页码采用 PDF 文件页序，从1开始。例题是自编教学材料，不是教师原题答案。','Uses the revised 47-page lecture6-1029new.pdf. Page references count PDF pages from 1. Worked examples are original teaching aids, not instructor answer keys.')}</p><p>${I('正态记号统一 N(μ,σ²)，显式区分方差与标准差。课件疑似笔误、近似条件与补充解释在相应节点说明。','Normal notation is N(μ,σ²), explicitly distinguishing variance from SD. Possible slide typos, approximation conditions and supplementary explanations are identified beside the relevant concepts.')}</p><details><summary>${I('逐知识点来源','Sources by concept')}</summary>${nodes.map(n=>`<p class="source">${nodeLink(n.id)}<br>${source(n)}</p>`).join('')}</details><p class="meta">${I('计算工具官方参考','Official tool references')}: <a href="https://support.microsoft.com/en-us/excel/functions/norm-dist-function" target="_blank" rel="noopener noreferrer">NORM.DIST</a> · <a href="https://support.microsoft.com/en-us/excel/functions/norm-inv-function" target="_blank" rel="noopener noreferrer">NORM.INV</a> · <a href="https://support.microsoft.com/en-us/excel/functions/stdev-s-function" target="_blank" rel="noopener noreferrer">STDEV.S</a></p></section><section class="panel"><h2>${I('本机记录与完整备份','Local records & full backup')}</h2><p>${I('当前没有登录、数据库或跨设备自动同步。换浏览器、清理网站数据或使用无痕模式可能丢失记录。JSON 可合并恢复，Markdown 供阅读。','There is no login, database or automatic cross-device sync. Changing browsers, clearing site data or private browsing may lose records. JSON supports merge restore; Markdown is for reading.')}</p><div class="actions"><button data-action="export-json" class="primary">${I('导出完整 JSON','Export full JSON')}</button><button data-action="export-md">${I('导出笔记 Markdown','Export notes Markdown')}</button><label class="button secondary">${I('合并导入 JSON','Merge JSON backup')}<input type="file" accept="application/json,.json" id="import-backup" class="sr-only"></label></div><p class="meta">${I('同一记录以更新的编辑时间为准，保留删除标记。导入前会验证格式；不同设备同时编辑仍可能冲突。','For identical record IDs, later edits win and deletion markers are retained. Format is validated before merging; simultaneous cross-device edits can still conflict.')}</p></section>`;$('#import-backup').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const incoming=JSON.parse(await file.text());const merged=merge(state,incoming);state=merged;persist();toast(I('备份已合并。','Backup merged.'));}catch{toast(I('不是有效的 DMD 备份，原记录未更改。','Invalid DMD backup. Existing records were not changed.'));}e.target.value='';});}
function render(){$('#main').onclick=null;disposeLabs();header();noteEditing=null;const r=route();document.title='DMD · '+I('数','Math');if(!r)map();else if(r.startsWith('learn/')){const n=byId.get(r.slice(6));if(n)lesson(n);else $('#main').innerHTML=head('NOT FOUND',I('知识点不存在','Concept not found'),I('请从完整地图重新进入。','Please return to the full map.'));}else if(r==='labs')labsPage();else if(r==='formulas')formulasPage();else if(r==='videos')videosPage();else if(r==='glossary')glossaryPage();else if(r==='notes')notesPage();else if(r==='review')reviewPage();else if(r==='practice')practice();else about();if(!storageAvailable)$('#main').insertAdjacentHTML('afterbegin',`<p class="pitfall" role="alert">${I('当前浏览器无法可靠保存记录，请导出备份。','This browser cannot reliably save records. Export a backup.')}</p>`);}
$('#language').addEventListener('click',()=>{flushNote();const expanded=[...document.querySelectorAll('details[open] .homework')].map(f=>f.dataset.question);const noteOpen=$('#note')?.open;const note=$('#note-form'),draft=note?{body:note.elements.body.value,kind:note.elements.kind.value,edit:note.dataset.edit,node:note.dataset.node}:null;const labChoice=$('#lab-select')?.value,params=[...document.querySelectorAll('[data-param]')].map(el=>[el.dataset.param,el.value]);language=language==='zh'?'en':'zh';try{localStorage.setItem('mba-learning-language',language);}catch{}render();for(const id of expanded){const section=$('[data-question="'+id+'"]')?.closest('details');if(section)section.open=true;}if(noteOpen&&$('#note'))$('#note').open=true;if(draft&&$('#note-form')){const form=$('#note-form');form.elements.body.value=draft.body;form.elements.kind.value=draft.kind;form.dataset.edit=draft.edit;form.dataset.node=draft.node;}if(labChoice&&$('#lab-select')){$('#lab-select').value=labChoice;$('#lab-select').dispatchEvent(new Event('change'));}for(const [key,value] of params){const input=document.querySelector(`[data-param="${key}"]`);if(input)input.value=value;}document.querySelector('[data-param]')?.dispatchEvent(new Event('input',{bubbles:true}));});
document.addEventListener('click',e=>{const link=e.target.closest('a[data-route]');if(link&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();go(link.dataset.route);return;}const btn=e.target.closest('[data-action]');if(!btn)return;const {action,id}=btn.dataset;if(action==='skills'){
   const form=btn.closest('form'),d=drafts.get(id)||{};
   d.level=1;
   d.values=Object.fromEntries(new FormData(form));
   drafts.set(id,d);
   form.outerHTML=homeworkQuestion(byQ.get(id),Number(form.dataset.index));
   $('[data-question="'+id+'"] .hint').scrollIntoView({block:'nearest'});
 }
 if(action==='hint'||action==='retry'){const q=byQ.get(id),d=drafts.get(id)||{};if(action==='hint'){d.level=Math.min(3,(d.level||0)+1);const form=btn.closest('form');const value=new FormData(form).get('answer');if(value!==null)d.value=value;drafts.set(id,d);}else drafts.delete(id);const form=btn.closest('form'),i=[...document.querySelectorAll('[data-question]')].indexOf(form);form.outerHTML=question(q,Number(form.dataset.index??i));
   if(q.parts)$('[data-question="'+id+'"] :is(input,textarea)').focus();
 }
 if(action==='question-note'){const q=byQ.get(id);if(route()!=='learn/'+q.node)go('learn/'+q.node);const form=$('#note-form');flushNote();form.dataset.edit='';form.elements.kind.value='question';form.elements.body.value=[T(q.prompt),...(q.parts||[]).map(p=>T(p.prompt)),''].join('\n');$('#note').open=true;$('#note').scrollIntoView();form.elements.body.focus();}
 if(action==='new-note'){flushNote();const form=$('#note-form');form.reset();form.elements.body.value='';form.dataset.edit='';if($('#all-notes'))$('#all-notes').innerHTML=noteList();if($('#lesson-notes'))$('#lesson-notes').innerHTML=noteList(form.dataset.node);}
 if(action==='edit-note'){flushNote();const n=state.notes.find(n=>n.id===id&&!n.deleted),form=$('#note-form');form.dataset.edit=id;form.dataset.node=n.node;form.elements.body.value=n.body;form.elements.kind.value=n.kind;form.scrollIntoView();form.elements.body.focus();}
 if(action==='delete-note'){const n=state.notes.find(n=>n.id===id);n.deleted=true;n.at=Date.now();persist();if($('#note-form')?.dataset.edit===id){$('#note-form').reset();$('#note-form').dataset.edit='';}btn.closest('[data-note]').remove();toast(I('记录已删除，备份合并会保留删除标记。','Note deleted; merge backups retain the deletion marker.'));}
 if(action==='export-json'){flushNote();download('DMD-backup-'+new Date().toISOString().slice(0,10)+'.json',corruptBackup||JSON.stringify(state,null,2),'application/json');}
 if(action==='export-md'){flushNote();download('DMD-notes.md','# DMD\n\n'+state.notes.filter(n=>!n.deleted).map(n=>`## ${n.node?T(byId.get(n.node)?.title)||n.node:I('随手记','Quick note')}\n\n${n.body}\n`).join('\n'),'text/markdown');}
 if(action==='embed'){const m=media.find(x=>x.id===id);const slot=btn.closest('[data-media]').querySelector('.embed-slot');slot.innerHTML=`<iframe class="player" title="${esc(T(m.title))}" src="https://www.youtube-nocookie.com/embed/${m.videoId}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe><p class="meta">${I('若无法播放，请打开原始资源或配套讲解。','If playback fails, open the original resource or companion lesson.')}</p>`;btn.disabled=true;}
 if(action==='finish-mixed'){
   const pending=mixed.find(q=>drafts.get(q.id)?.pending);
   if(pending){
     $('[data-question="'+pending.id+'"] .hw-result').scrollIntoView({block:'center'});
     toast(I('请先核对这道题的简答并自评。','Please self-assess this written answer first.'));
     return;
   }
   const answered=mixed.filter(q=>drafts.get(q.id)?.submitted),independent=answered.filter(q=>{const d=drafts.get(q.id);return !d.level&&d.correct;});$('#main').innerHTML=head('PRACTICE REFLECTION',I('看看还需要补哪里。','See what to revisit next.'),I(`已提交 ${answered.length}/${mixed.length} 题，无提示答对 ${independent.length} 题。`,`Submitted ${answered.length}/${mixed.length}; ${independent.length} correct independently.`))+`<a class="button" href="${url('review')}" data-route="review">${I('查看复习','Open review')} →</a><p>${I('成绩仅反映这组本站练习，不代表考试预测或全面掌握。','These results describe only this practice set, not exam performance or comprehensive mastery.')}</p>`;mixed=null;}
});
document.addEventListener('submit',e=>{const form=e.target;if(!form.matches('[data-question]'))return;e.preventDefault();const id=form.dataset.question,q=byQ.get(id),value=new FormData(form).get('answer');if(q.parts)return submitHomework(form,q,e.submitter?.value);if(value===null||String(value).trim()==='')return;const d=drafts.get(id)||{},attempt={id:crypto.randomUUID(),question:id,value:String(value),correct:evaluate(q,value),hinted:!!d.level,at:Date.now(),error:'concept'};state.attempts.push(attempt);drafts.set(id,{...d,value,submitted:true,attemptId:attempt.id});persist();const index=[...document.querySelectorAll('[data-question]')].indexOf(form);form.outerHTML=question(q,index);updatePractice(byId.get(q.node));});
document.addEventListener('input',e=>{const form=e.target.closest('[data-question]');if(form?.classList.contains('homework')){
    e.target.setCustomValidity('');
    const id=form.dataset.question,d=drafts.get(id)||{};
    d.values=Object.fromEntries(new FormData(form));
    drafts.set(id,d);
  }else if(form&&e.target.name==='answer'){const id=form.dataset.question,d=drafts.get(id)||{};drafts.set(id,{...d,value:e.target.value});}});
document.addEventListener('change',e=>{if(e.target.matches('[data-error]')){const attempt=state.attempts.find(a=>a.id===e.target.dataset.error);if(attempt){attempt.error=e.target.value;persist();}}});
window.addEventListener('popstate',()=>{flushNote();render();});window.addEventListener('pagehide',flushNote);render();
