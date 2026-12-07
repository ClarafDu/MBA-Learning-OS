import {lectures8} from './lecture-8.js';
import {expandedTerms} from './glossary-expanded.js';

// Course-aligned study definitions; not a substitute for the instructor's slides.
const coreTerms = `基础与报表|Assets|资产|企业控制、预期带来未来经济利益的资源。|Resources controlled by an entity that are expected to provide future economic benefits.|l2-equation-entity
基础与报表|Liabilities|负债|企业因过去事项承担的现时义务。|Present obligations arising from past events.|l2-equation-entity
基础与报表|Equity|所有者权益|资产减去负债后归属于所有者的剩余权益。|The residual interest in assets after deducting liabilities.|l2-equation-entity
基础与报表|Accounting equation|会计恒等式|资产＝负债＋所有者权益；每笔分录都要保持平衡。|Assets = liabilities + equity; every entry preserves this balance.|l2-equation-entity
基础与报表|Balance sheet / Statement of financial position|资产负债表|反映某一时点的资产、负债和权益，像一张照片。|Reports assets, liabilities and equity at a point in time: a snapshot.|l1-statement-geography
基础与报表|Income statement|利润表|反映一段期间的收入、费用和利润。|Reports revenues, expenses and profit over a period.|l3-statements
基础与报表|Statement of cash flows|现金流量表|解释一段期间现金的流入和流出，分经营、投资、筹资。|Explains cash inflows and outflows from operating, investing and financing activities.|l3-cash-flow
基础与报表|Retained earnings (RE)|留存收益|累计赚得并留在企业内的利润；不是一个现金账户。|Accumulated earnings retained in the business; not a cash account.|l2-retained-earnings
基础与报表|Contributed capital|投入资本|所有者向企业投入的资本，不是企业赚取的收入。|Capital contributed by owners, rather than revenue earned by the business.|l2-retained-earnings
基础与报表|Dividends|股利／分红|向所有者分配收益，减少留存收益，不是经营费用。|Distributions to owners that reduce retained earnings, not operating expenses.|l7-retained-earnings
基础与报表|GAAP|公认会计原则|指导确认、计量、列报与披露的会计原则。|Accounting principles guiding recognition, measurement, presentation and disclosure.|l1-gaap
记账与时间|Debit (Dr)|借方|账户左侧；资产和费用通常借增，不能理解为一律增加。|The left side of an account; assets and expenses normally increase with debits, but not every account does.|l2-debits-credits
记账与时间|Credit (Cr)|贷方|账户右侧；负债、权益和收入通常贷增。|The right side of an account; liabilities, equity and revenue normally increase with credits.|l2-debits-credits
记账与时间|Double-entry bookkeeping|复式记账|每笔业务借方金额合计等于贷方金额合计。|Total debits equal total credits for every transaction.|l2-debits-credits
记账与时间|Journal entry|会计分录|按借贷账户和金额记录业务，再过账到各账户。|A record of debit and credit accounts and amounts, later posted to accounts.|l2-journal-posting
记账与时间|Accrual basis|权责发生制|根据经济活动发生情况确认收入费用，不只看收付款时间。|Recognises revenue and expenses based on economic activity, not just cash timing.|l3-cash-profit
记账与时间|Adjusting entry|调整分录|期末让账户反映已赚收入、已发生费用等应计或递延事项。|A period-end entry to reflect accruals and deferrals such as earned revenue or incurred expenses.|l6-insurance-timeline
记账与时间|Prepaid expenses|预付费用|先付款、以后享受服务；未耗用部分仍是资产。|Payments for future services; the unused portion remains an asset.|l6-prepaid
记账与时间|Accrued expenses|应计费用|费用已发生但尚未支付；通常同时形成负债。|Expenses incurred but not yet paid, usually creating a liability.|l6-accruals
收入与往来|Revenue|收入|通过履约赚得的收入，不等于当期收到的现金。|Revenue earned through performance, not necessarily cash received in the period.|l4-step-control
收入与往来|Accounts receivable (A/R)|应收账款|向客户收款的无条件权利，只需等待时间流逝即可到期。|An unconditional right to payment from a customer; only the passage of time is required.|l4-contract-asset
收入与往来|Accounts payable (A/P)|应付账款|已取得商品或服务、尚未向供应商支付的欠款。|Amounts owed to suppliers for goods or services already received.|l5-payables
收入与往来|Performance obligation|履约义务|合同中向客户转让可明确区分商品或服务的承诺。|A promise to transfer a distinct good or service to a customer.|l4-step-obligations
收入与往来|Transaction price|交易价格|企业预期因向客户转让商品或服务而有权取得的对价。|The consideration an entity expects to be entitled to for transferring goods or services.|l4-step-price
收入与往来|Stand-alone selling price (SSP)|单独售价|单独出售商品或服务的价格，用相对比例分摊交易价格。|The price of selling a good or service separately, used for relative allocation.|l4-step-allocation
收入与往来|Transfer of control|控制权转移|客户能够主导使用并获得主要剩余利益，是收入确认的核心。|The customer can direct use and obtain substantially all remaining benefits: central to revenue recognition.|l4-step-control
收入与往来|Contract asset|合同资产|已履约，但收款权还取决于时间以外的条件。|A right to consideration for performance that is conditional on more than the passage of time.|l4-contract-asset
收入与往来|Contract liability / Unearned revenue|合同负债／预收收入|先收到或到期应收客户对价，但仍欠客户商品或服务。|Consideration received or due before the promised goods or services are transferred.|l4-contract-liability
存货与费用|Inventory|存货|准备出售的商品或生产相关物料；卖出前通常是资产。|Goods held for sale or materials used in production; normally an asset before sale.|l5-inventory
存货与费用|Cost of goods sold (COGS)|销售成本|已售商品对应的成本；不是当期全部采购付款。|The cost assigned to goods sold, not all cash paid for purchases in the period.|l5-inventory
存货与费用|Gross profit|毛利|收入减去销售成本；尚未扣除其他经营费用。|Revenue less COGS, before other operating expenses.|l3-profit-ladder
存货与费用|FIFO (First-in, first-out)|先进先出法|假设最早购入的存货成本先结转，不一定代表实物流动。|Assigns the earliest inventory costs to goods sold, regardless of physical flow.|l5-cost-flow
存货与费用|Weighted-average cost|加权平均成本法|按成本和数量计算平均单位成本，用于成本分配。|Uses a quantity-weighted average unit cost to allocate inventory costs.|l5-cost-flow
存货与费用|Net realisable value (NRV)|可变现净值|预计售价减去完工及销售所需成本，不等于售价。|Estimated selling price less costs of completion and sale; not selling price alone.|l5-write-down
存货与费用|Write-down|减记／跌价|降低资产账面价值；存货按课程中的成本与可变现净值孰低处理。|A reduction in carrying amount; course inventory is assessed at the lower of cost and NRV.|l5-write-down
存货与费用|Operating expenses (Opex)|经营费用|日常经营产生的费用，如销售、管理及研发费用。|Expenses from ordinary operations, such as selling, administration and R&D.|l6-operating-expenses
存货与费用|Capitalisation|资本化|将符合条件的支出先确认为资产，以后随耗用转为费用。|Recognising qualifying expenditure as an asset, then expensing it as benefits are consumed.|l6-capitalization
存货与费用|Depreciation|折旧|将有形长期资产的可折旧金额在使用年限内系统分配。|Systematic allocation of a tangible long-lived asset's depreciable amount over its useful life.|l3-depreciation
存货与费用|Accumulated depreciation|累计折旧|历年累计的折旧，是抵减资产账户，不是负债。|Cumulative depreciation: a contra-asset account, not a liability.|l3-depreciation
周转与现金|Working capital|营运资金|流动资产减流动负债；不等于现金余额。|Current assets less current liabilities; not the cash balance.|l5-ccc
周转与现金|Days sales outstanding (DSO)|应收账款周转天数|衡量销售后平均多久收款；与存货天数和付款天数组合使用。|Measures average collection time after sales; used with inventory and payable days.|l4-receivable-days
周转与现金|Days inventory outstanding (DIO)|存货周转天数|衡量存货平均占用多少天，通常为平均存货÷销售成本×期间天数。|Average inventory holding time, typically average inventory / COGS × days in the period.|l5-turnover
周转与现金|Days payable outstanding (DPO)|应付账款周转天数|衡量平均多久向供应商付款；计算分母按课程口径确认。|Average time to pay suppliers; follow the course convention for the denominator.|l5-payable-days
周转与现金|Cash conversion cycle (CCC)|现金转换周期|DIO＋DSO－DPO：从付出货款到收回销售款的资金占用时间。|DIO + DSO − DPO: the time between paying suppliers and collecting from customers.|l5-ccc
税与每股指标|Principal|本金|借款原始或未偿还金额；偿还本金本身不是利息费用。|The original or outstanding loan amount; repaying principal is not interest expense.|l7-interest-accrual
税与每股指标|Interest expense|利息费用|资金使用期间发生的借款成本，未付款也可能已经应计。|Borrowing cost incurred over time, which may accrue before payment.|l7-interest-accrual
税与每股指标|Tax expense / Tax payable|所得税费用／应交所得税|税费是当期损益项目；应交税是尚未清偿的负债，两者不必相等。|Tax expense affects period profit; tax payable is an unpaid liability. They need not be equal.|l7-tax-payable
税与每股指标|Temporary difference|暂时性差异|资产或负债的账面金额与计税基础之差，会在未来转回。|A difference between carrying amount and tax base that reverses in future periods.|l7-tax-differences
税与每股指标|Permanent difference|永久性差异|会计与税务处理不同且不会在以后转回的差异。|A difference between accounting and tax treatment that does not reverse later.|l7-permanent-tax
税与每股指标|Deferred tax asset (DTA)|递延所得税资产|未来符合确认条件的税收利益；不是所有暂时性差异都能无条件确认为资产。|A future tax benefit subject to recognition criteria; not every difference qualifies automatically.|l7-dta
税与每股指标|Deferred tax liability (DTL)|递延所得税负债|由应纳税暂时性差异导致的未来所得税义务。|A future income tax obligation arising from taxable temporary differences.|l7-dtl-formula
税与每股指标|Earnings per share (EPS)|每股收益|基本EPS＝归属于普通股股东的利润÷加权平均流通普通股数。|Basic EPS = profit attributable to ordinary shareholders / weighted-average ordinary shares outstanding.|l7-basic-eps
税与每股指标|Diluted EPS|稀释每股收益|考虑具有稀释作用的潜在普通股对每股收益的影响。|EPS reflecting the effect of dilutive potential ordinary shares.|l7-diluted-eps
税与每股指标|Price-to-earnings ratio (P/E)|市盈率|每股价格÷每股收益；不是收益率，也不是保证回报。|Price per share / EPS; not an earnings yield or a guaranteed return.|l7-pe
税与每股指标|Other comprehensive income (OCI)|其他综合收益|按准则计入净利润之外的特定收益费用，仍属于综合收益。|Specified income and expenses recognised outside net income but within comprehensive income.|l7-oci
税与每股指标|Accumulated OCI (AOCI)|累计其他综合收益|历期OCI累计形成的权益部分，不等于留存收益。|The equity component accumulating OCI across periods, distinct from retained earnings.|l7-aoci`.split('\n').map(row=>{const [group,en,zh,meaning,meaningEn,nodeId]=row.split('|');return {group,en,zh,meaning,meaningEn,nodeId};});

const lecture8Terms = [
 ['Assurance-type warranty','保证型保修','warranty'],
 ['Dismantling obligation','拆除复原义务','initial-cost'],
 ['Straight-line depreciation','直线法折旧','sl-uop'],
 ['Units-of-production method','工作量法','sl-uop'],
 ['Double-declining balance method (DDB)','双倍余额递减法','accelerated'],
 ['Sum-of-the-years’-digits depreciation (SYD)','年数总和法折旧','accelerated'],
 ['Recoverable amount','可收回金额','impairment'],
 ['Value in use','使用价值','impairment'],
 ['Revaluation surplus','重估盈余','revaluation'],
 ['Change in accounting estimate','会计估计变更','estimates-age'],
].map(([en,zh,slug]) => {
 const lesson = lectures8[0].nodes.find(node => node.id === 'l8-'+slug);
 return {group:'Lecture 8 · PP&E',en,zh,nodeId:lesson.id,meaning:lesson.summary,meaningEn:lesson.english.summary};
});
const lecture9Terms = [
 ['Purchased goodwill','外购商誉','goodwill','整体收购中的剩余金额，简单全资收购时用对价减可辨认净资产公允价值。','Residual purchase consideration after identifiable net assets in a simple whole-business acquisition.'],
 ['Indefinite useful life','使用寿命不确定','amortisation','无法预见经济利益流入期限的终点；课件模型要求每年测试减值。','No foreseeable limit to the period of economic benefit; the lecture model requires annual impairment testing.'],
 ['Indirect method','间接法','working-capital','从净利润出发，调节非现金项目、非经营损益和经营性营运资金。','Reconcile profit to operating cash flow using noncash items, nonoperating gains or losses and operating working capital.'],
 ['Direct method','直接法','direct','按主要类别列出经营活动实际收现和付现。','Report major classes of operating cash receipts and payments.'],
].map(([en,zh,slug,meaning,meaningEn])=>({en,zh,nodeId:'l9-'+slug,meaning,meaningEn,group:'Lecture 9 · Cash flows'}));
const lecture10Terms = [
 ['Quick ratio','速动比率','liquidity','速动资产除以流动负债。','Quick assets divided by current liabilities.'],
 ['Equity multiplier','权益乘数','dupont','总资产除以股东权益，是杜邦分解的杠杆因子。','Total assets divided by equity, the leverage factor in DuPont analysis.'],
 ['Debt-service coverage ratio (DSCR)','偿债覆盖率','solvency','课件主例用 EBIT 除以利息与到期本金之和。','The main lecture example divides EBIT by interest plus principal due.'],
 ['Net operating profit after tax (NOPAT)','税后经营利润','returns','课件按 EBIT 乘以一减税率估算。','The lecture estimates EBIT multiplied by one minus the tax rate.'],
].map(([en,zh,slug,meaning,meaningEn])=>({en,zh,nodeId:'l10-'+slug,meaning,meaningEn,group:'Lecture 10 · Ratios'}));
const termKeys = new Set([...lecture8Terms,...lecture9Terms,...lecture10Terms].map(term => term.en.toLowerCase()));

export const glossary = [
 ...coreTerms,
 ...lecture8Terms,
 ...lecture10Terms.filter(t=>!coreTerms.some(c=>c.en.toLowerCase()===t.en.toLowerCase())),
 ...lecture9Terms.filter(t=>!coreTerms.some(c=>c.en.toLowerCase()===t.en.toLowerCase())),
 ...expandedTerms.filter(([en]) => !termKeys.has(en.toLowerCase())).map(([en, zh, traditional, lectures, fromDictionary]) => ({
  en, zh, traditional, lectures, fromDictionary,
  group: lectures.length || !fromDictionary ? '课件补充' : '开放词典',
 })),
];

export function matchesTerm(term, query) {
 return [term.en, term.zh, term.traditional, term.meaning, term.meaningEn, term.group]
  .join(' ').toLowerCase().includes(query.trim().toLowerCase());
}

export function glossaryHTML(esc, href, english = false) {
 const groups = new Map();
 for (const [index, term] of glossary.entries()) {
  const key = term.group === '开放词典' ? 'A–Z · ' + (term.en[0].match(/[a-z]/i)?.[0].toUpperCase() ?? '#') : term.group;
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push({index, term});
 }
 const row = ({index, term}) => {
  const info = term.nodeId
   ? `${esc(english ? term.meaningEn : term.meaning)}<br><a href="${href(term.nodeId)}">${english ? 'Read lesson' : '查看讲解'} →</a>`
   : [term.lectures.length ? 'Lecture ' + term.lectures.join(', ') : '', term.fromDictionary ? 'NAER' : 'Lecture 1–7'].filter(Boolean).join(' · ');
  const variant = term.traditional && term.traditional !== term.zh ? `<br><small lang="zh-Hant">${esc(term.traditional)}</small>` : '';
  return `<tr data-term="${index}"><td lang="en">${esc(term.en)}</td><td lang="zh-CN">${esc(term.zh)}${variant}</td><td>${info}</td></tr>`;
 };
 const table = entries => `<div class="glossary-scroll"><table class="glossary-table"><thead><tr><th scope="col">English</th><th scope="col">中文</th><th scope="col">${english ? 'Notes & source' : '解释与来源'}</th></tr></thead><tbody>${entries.map(row).join('')}</tbody></table></div>`;
 const sections = [...groups].map(([group, entries]) => {
  const title = english ? ({'课件补充':'From the slides'}[group] || group) : group;
  if (group === '课件补充' || group.startsWith('A–Z')) {
   return `<details class="glossary-group"><summary>${title} · ${entries.length}</summary>${table(entries)}</details>`;
  }
  return `<section class="glossary-group"><h2>${title}</h2>${table(entries)}</section>`;
 }).join('');
 return `<div class="page-heading"><div><h1>会计术语中英对照 / Accounting glossary</h1><p>${english ? 'Start with course terms or search the full dictionary in English or Chinese.' : '先复习课内词汇，也可以用英文、中文或缩写搜索全部词条。'}</p></div></div>
 <label class="search-field"><span aria-hidden="true">⌕</span><input type="search" id="glossary-search" aria-label="Search terms / 搜索术语" placeholder="搜索中文、English 或缩写，如 DTA"></label>
 <p id="glossary-results" role="status">${glossary.length} terms / 个术语</p>
 <p class="small muted">${english ? 'Dictionary source: NAER Accounting Terminology. Simplified Chinese added and entries deduplicated.' : '开放词典来自國家教育研究院「會計學學術名詞」，已去重并补充简体写法。'} <a class="text-link" href="https://data.gov.tw/dataset/15404">${english ? 'Dataset' : '数据来源'}</a> · <a class="text-link" href="https://data.gov.tw/license">Open Government Data License 1.0</a></p>
 ${sections}<p id="glossary-empty" class="empty" hidden>${english ? 'No matching terms.' : '没有匹配的术语。'}</p>`;
}
