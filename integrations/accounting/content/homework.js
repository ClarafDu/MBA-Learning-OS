// Original variants. References identify the exercise format, not official solutions.
export const exhibits={
  exhibit: 'Exhibit 1 · Closing balance sheet ($)\nTotal assets 206,000 · Liabilities 86,000 · Share capital 80,000\nExhibit 2 · Income statement ($)\nRevenue 73,000 · Total expenses 60,000 · Net income 13,000',
  contract: 'On Dec 1, 2025, Delta signs an enforceable contract for a functional machine and separate calibration. Rights and payment terms are clear, the contract has commercial substance and collection is probable. Other vendors can calibrate the machine.\nFixed price $540,000. Standalone prices $500,000 and $100,000, respectively. Payments are 20% at signing, 50% at delivery and 30% on completion. Production cost is $320,000.\nControl passes on Dec 20. The customer controls the machine as Delta enhances it. Calibration costs through Dec 31 are $16,000 with $24,000 still expected. Costs faithfully measure progress. Work ends in January 2026. Use the five-step model. No entries required.',
  machine: 'On June 30, Atlas puts a $180,000 machine into service. Residual value $30,000. Useful life 5 years or 50,000 units. Depreciation starts in the following month. Actual output from July to December is 8,000 units.',
  profiles: 'Exhibit · Two-year average figures\nA   Receivables 2% of assets · 4 collection days · Net margin 3% · Asset turnover 2.5×\nB   Receivables 28% of assets · 136 collection days · Net margin 8% · Asset turnover 0.75×',
  matching: 'Businesses: airline, consulting firm, grocery chain, jewelry store, lender, manufacturer, property lessor, software subscription firm. Each is used once.\nTwo-year averages · Asset shares use total assets. Income and cost shares use revenue.\nA   Inventory 18 days · Receivables 2 days · Net margin 2%\nB   Aircraft 57% of assets · Advance ticket sales 16% of assets\nC   Deferred fees 31% of assets · Inventory nil · Hosting costs 18% of revenue\nD   Investment property 84% of assets · Rent 93% of revenue\nE   Inventory 285 days · Gross margin 58% · Receivables 1 day\nF   Staff costs 67% of revenue · Unbilled advisory work 19% of assets\nG   Customer loans 75% of assets · Interest 86% of revenue\nH   Production plant 43% of assets · Work in process 12% of assets'
};

export const homework={
  'l10-match': [{"ref": "G.3", "focus": "资产与收入交叉验证", "prompt": "Which profile best fits a property lessor?", "zh": "收入和资产相互印证。", "en": "Rent and property corroborate each other.", "options": ["Rental income and investment property", "High payroll alone", "High cash alone", "Low profit alone"], "answer": 0}, {"ref": "G.4", "focus": "周转与回报", "prompt": "Net margin 2%, asset turnover 3 times and equity multiplier 2. Compute ROE.", "zh": "2% × 3 × 2 = 12%。", "en": "Multiply 2% by 3 and 2.", "fields": {"ROE (%)": 12}}],
  'l11-report': [{"ref": "4.4+", "focus": "定位经营解释", "prompt": "Where would management typically explain the reasons for a margin decline?", "zh": "管理层讨论解释变动原因。", "en": "MD&A discusses drivers.", "options": ["Dividend notice", "MD&A", "Share register", "Balance sheet title"], "answer": 1}, {"ref": "4.6+", "focus": "审计边界", "prompt": "An unmodified opinion guarantees next year’s growth.", "zh": "未来增长存在不确定性。", "en": "The opinion covers historical reporting.", "options": ["True", "False"], "answer": 1}],
  'l11-balance': [{"ref": "1.1+", "focus": "内部余额抵销", "prompt": "Parent and subsidiary report receivables of 120 and 30. Of these 25 are internal. Compute consolidated receivables.", "zh": "120 + 30 − 25。", "en": "Eliminate 25 from 150.", "fields": {"Receivables": 125}}, {"ref": "4.1+", "focus": "金额单位", "prompt": "A caption in millions shows 2.5. Enter the amount in dollars.", "zh": "2.5 乘一百万。", "en": "Multiply by one million.", "fields": {"Dollars": 2500000}}],
  'l11-cash': [{"ref": "4.7+", "focus": "期限起点", "prompt": "A bond bought nine months before maturity automatically becomes a cash equivalent in its final month.", "zh": "看购买日到到期日。", "en": "Use maturity at purchase.", "options": ["True", "False"], "answer": 1}, {"ref": "1.1+", "focus": "现金范围", "prompt": "Cash 90, qualifying bills 30, prepaid rent 12 and trading shares 20. Find cash and equivalents.", "zh": "90 + 30，排除预付和股票。", "en": "Include only cash and qualifying bills.", "fields": {"Cash and equivalents": 120}}],
  'l11-bonds': [{"ref": "6.I", "focus": "利息与摊销", "prompt": "An HTM bond opens at $96,000. Face $100,000, coupon 5%, effective yield 7%. Ignore tax and impairment. Compute annual amounts.", "zh": "96,000 × 7% − 5,000 = 1,720，折价摊销增加投资。", "en": "Add the 1,720 excess of income over cash to opening cost.", "fields": {"Coupon": 5000, "Interest income": 6720, "Closing cost": 97720}}, {"ref": "6.I", "focus": "溢价摊销", "prompt": "A bond at amortized cost opens at 105,000. Yield 4%, annual cash coupon 6,000. Ignore impairment. Find income and closing value.", "zh": "105,000 + 4,200 − 6,000。", "en": "The premium falls by 1,800.", "fields": {"Interest income": 4200, "Closing value": 103200}}],
  'l11-fair': [{"ref": "6.I+", "focus": "债券期末列报", "prompt": "US AFS debt has amortized cost 95 and fair value 98. No opening adjustment, tax or credit loss. Find carrying value and OCI gain.", "zh": "按公允价值列示，差额 3 进 OCI。", "en": "Report 98 and recognize 3 in OCI.", "fields": {"Carrying value": 98, "OCI gain": 3}}, {"ref": "6.I", "focus": "持有至到期", "prompt": "HTM amortized cost is 88 and fair value 92. No impairment. What is the balance sheet amount?", "zh": "持有至到期按摊余成本。", "en": "Use amortized cost.", "fields": {"Amount": 88}}],
  'l11-trading': [{"ref": "6.II", "focus": "交易性股票损益", "prompt": "Pay 80,000 for a 5% trading stake. Dividends received 3,000. Issuer profit 40,000. Closing value 76,000. Ignore tax. Enter signed changes.", "zh": "股利 3,000 减跌价 4,000。现金净支出 77,000 加股票 76,000。", "en": "Exclude issuer earnings. Add dividends to the price change.", "fields": {"Net income": -1000, "Cash": -77000, "Total assets": -1000}}, {"ref": "6.II", "focus": "未实现收益", "prompt": "Trading shares bought for 40,000 close at 45,000. No dividends or tax. Compute income and closing investment.", "zh": "未卖出也确认 5,000。", "en": "Mark the shares to market through profit.", "fields": {"Net income effect": 5000, "Investment": 45000}}],
  'l11-equity': [{"ref": "6.III", "focus": "权益法期末余额", "prompt": "Acquire 30% with significant influence for 90,000. Investee earns 50,000. Investor receives 6,000 dividends. Market value 104,000. No other adjustments.", "zh": "90,000 + 50,000 × 30% − 6,000。", "en": "Ignore market value and subtract actual distributions.", "fields": {"Equity income": 15000, "Closing investment": 99000}}, {"ref": "6.III", "focus": "股利口径", "prompt": "An associate earns 80,000 and distributes total dividends of 20,000. Investor owns 25% with significant influence. Compute the net increase in investment ignoring other changes.", "zh": "这次给的是总股利，按 25% 分摊。", "en": "Apply 25% to 80,000 less 20,000.", "fields": {"Increase": 15000}}],
  'l11-receivables': [{"ref": "1.1+", "focus": "备抵分母", "prompt": "Net receivables 9,600 and allowance 400. Compute gross receivables and allowance percentage.", "zh": "400 ÷ 10,000。", "en": "Add back the allowance before dividing.", "fields": {"Gross": 10000, "Rate (%)": 4}}, {"ref": "4.7+", "focus": "核销影响", "prompt": "Writing off a fully provided account against its allowance reduces net receivables again.", "zh": "总额和备抵同步减少。", "en": "Gross and allowance decrease equally.", "options": ["True", "False"], "answer": 1}],
  'l11-inventory': [{"ref": "4.B+", "focus": "跌价金额", "prompt": "Apply lower of cost and NRV. Cost 900, selling price 850, remaining selling costs 40. Compute loss and ending inventory.", "zh": "售价扣 40 后再比较。", "en": "Compare cost with 810.", "fields": {"Loss": 90, "Inventory": 810}}, {"ref": "4.7+", "focus": "孰低原则", "prompt": "Cost is 700 and NRV is 760. With no prior write-down, report inventory at the lower amount.", "zh": "不提前确认尚未实现的收益。", "en": "Retain historical cost.", "fields": {"Inventory": 700}}],
  'l1-business-events': [
    {"focus":"购买设备的现金分类","ref":"4.12","prompt":"A bakery issues shares for cash and uses the proceeds to buy an oven. Which activity is the purchase?","zh":"发行股票筹资，买烤箱取得长期资产。分开判断两笔现金流。","en":"The share issue raises financing. The oven is a long-term asset bought with investing cash.","options":["Operating","Investing","Financing","No cash flow"],"answer":1},
    {"focus":"非现金投资","ref":"4.12","prompt":"A machine acquired entirely by issuing shares is a cash outflow from investing activities.","zh":"以股换设备没有现金流，属于非现金交易。","en":"Shares exchanged for equipment transfer no cash.","options":["True","False"],"answer":1}
  ],
  'l1-capital-markets': [
    {"focus":"发行与二级市场","ref":"4.3+","prompt":"Which transaction increases cash on the issuing company’s books?","zh":"先找收款人。只有新股发行的现金进入公司。","en":"Identify the recipient. Only the new issue brings cash to the issuer.","options":["An investor resells a bond","A broker buys shares from a founder","The company sells newly issued shares for cash","Two funds exchange shares"],"answer":2},
    {"focus":"新股发行分录","ref":"4.3","prompt":"Which journal entry records the issue of no-par stock for $8,000 cash, all credited to share capital?","zh":"发行股票增加现金与权益，不产生销售收入。","en":"Financing increases cash and capital without revenue.","options":["Dr Capital / Cr Cash","Dr Cash / Cr Share Capital","Dr Cash / Cr Sales","Dr Equipment / Cr Capital"],"answer":1}
  ],
  'l1-time-value': [
    {"focus":"复利折现期数","ref":"4.I+","prompt":"At 10% compounded annually, what amount today is equivalent to $1,210 in two years?","zh":"折现两期，1,210 ÷ 1.10² = 1,000。乘法会算成终值。","en":"Discount twice. 1,210 ÷ 1.10² = 1,000. Multiplication gives a future value.","options":["$1,000","$1,100","$1,210","$1,464.10"],"answer":0},
    {"focus":"利率与现值方向","ref":"4.I+","prompt":"All else equal, an increase in the discount rate increases the present value of a fixed future receipt.","zh":"折现率上升令分母变大，现值下降。","en":"A larger discount factor in the denominator reduces present value.","options":["True","False"],"answer":1}
  ],
  'l1-equity-valuation': [
    {"focus":"下一期股利与增长率","ref":"4.I+","prompt":"A stock will pay $3 next year. Dividends grow at 2% forever. If the required return is 8%, the value today is _____.","zh":"3 已是下一期股利。3 ÷ (8% − 2%) = 50，别再增长一次。","en":"The $3 is already next year’s dividend. Divide by 0.08 − 0.02. Do not grow it again.","options":["$37.50","$30","$51","$50"],"answer":3},
    {"focus":"永续股利估值","ref":"4.I+","prompt":"A preferred share pays $5 annually forever, starting one year from now. At 10%, what is its present value?","zh":"永续等额股利 5 ÷ 10%。","en":"Divide the level annual dividend by the required return.","fields":{"Value":50}}
  ],
  'l1-bond-pricing': [
    {"focus":"票息与市场收益率","ref":"4.I+","prompt":"A three-year bond pays a 4% annual coupon. Comparable bonds yield 6%. At issue it should sell _____.","zh":"票息低于市场要求，投资者要靠折价弥补收益。","en":"A below-market coupon requires a discount to deliver the required yield.","options":["At par","Below par","Above par","At twice par"],"answer":1},
    {"focus":"溢价的条件","ref":"4.I+","prompt":"A bond issued at a premium normally has a coupon rate above the market yield at issuance.","zh":"票息超过市场要求，买方愿意多付。","en":"Above-market coupons justify a premium.","options":["True","False"],"answer":0}
  ],
  'l1-accounting-types': [
    {"focus":"内部报告的用途","ref":"4.6+","prompt":"Which report is most likely prepared for internal management only?","zh":"按使用者和用途判断。门店预算差异用于内部控制。","en":"Look at the intended user. Store budget variances support internal control.","options":["Published balance sheet","Annual report","Weekly budget variance by store","Filed corporate tax return"],"answer":2},
    {"focus":"报表外部使用者","ref":"4.6","prompt":"Which of the following may use published financial statements?","zh":"授信、就业与贸易信用都依赖企业信息。","en":"Credit, employment and supplier decisions all use reports.","options":["Lenders","Employees","Suppliers","All of the above"],"answer":3}
  ],
  'l1-gaap': [
    {"focus":"计量与确认","ref":"4.I+","prompt":"Which decision concerns measurement rather than recognition or disclosure?","zh":"计量问金额，确认问是否入账，披露问补充什么。","en":"Measurement sets the amount. Recognition decides whether to record an item.","options":["What amount to assign to a machine","Whether an asset exists","Which note explains the policy","Whether to record a liability"],"answer":0},
    {"focus":"损益与 OCI 列报","ref":"4.I+","prompt":"Choosing whether a loss belongs in profit or in OCI is primarily a presentation question.","zh":"问损失列在哪里，判断列报。","en":"The issue is where to report the loss.","options":["True","False"],"answer":0}
  ],
  'l1-reporting-framework': [
    {"focus":"从报表到比率","ref":"4.4+","prompt":"An analyst divides net income by revenue. Which step has the analyst performed?","zh":"两项已披露数字形成净利率，属于分析环节。","en":"Combining two reported figures into a net margin is analysis.","options":["Recording a sale","Preparing a journal entry","Auditing invoices","Interpreting reported performance"],"answer":3},
    {"focus":"原始凭证","ref":"4.4","prompt":"Which document provides evidence of a purchase before the bookkeeper records it?","zh":"发票是原始凭证，报表是处理结果。","en":"An invoice is source evidence. Reports follow recording.","options":["Income statement","Supplier invoice","Statement of equity","Closing trial balance"],"answer":1}
  ],
  'l1-annual-audit': [
    {"focus":"审计保证范围","ref":"4.6+","prompt":"An unmodified audit opinion guarantees that the company will earn a profit next year.","zh":"审计对报表有无重大错报提供合理保证，无法保证未来盈利。","en":"An audit provides reasonable assurance on material misstatements, not a profit forecast.","options":["True","False"],"answer":1},
    {"focus":"管理层与审计责任","ref":"4.6+","prompt":"Who has primary responsibility for preparing a company’s financial statements?","zh":"编报由管理层负责，审计师独立发表意见。","en":"Management prepares the statements. Auditors express an opinion.","options":["Management","External auditors","Customers","Bondholders"],"answer":0}
  ],
  'l1-statement-geography': [
    {"focus":"时点与未付余额","ref":"4.1","prompt":"Which statement reports the amount owed to suppliers as of December 31?","zh":"as of 指时点。应付账款是期末负债，向供应商付款才是现金流。","en":"As of signals a date. Payables are outstanding liabilities. Cash paid is a flow.","options":["Income statement","Statement of cash flows","Balance sheet","Statement of changes in equity"],"answer":2},
    {"focus":"权益期初期末变动","ref":"4.4","prompt":"Which statement reconciles opening equity with share issues, profit and distributions?","zh":"期初到期末的权益变化由权益变动表解释。","en":"The equity roll-forward includes both performance and owner transactions.","options":["Income statement","Cash flow statement","Balance sheet","Statement of changes in equity"],"answer":3}
  ],
  'l1-report-users': [
    {"focus":"买卖双方的债权债务","ref":"4.6","prompt":"Which party is most directly concerned with collection of a 30-day trade receivable from the company?","zh":"从交易对方看，公司的应付就是供应商的应收。","en":"Reverse the perspective. The buyer’s payable is the supplier’s receivable.","options":["A common shareholder","A supplier selling on credit","A new employee","A cash customer"],"answer":1},
    {"focus":"续贷依据","ref":"4.6","prompt":"An existing lender would most directly examine which issue before renewing a loan?","zh":"债权人先看还本付息能力。","en":"Debt service matters directly to lenders.","options":["Share color","Par value alone","Ability to meet payments","Number of directors alone"],"answer":2}
  ],
  'l2-equation-entity': [
    {"focus":"企业边界与非现金投入","ref":"2.1","prompt":"On May 1, Lee started a business with $18,000 cash and a van worth $12,000. Lee kept a personal car worth $9,000. Prepare the opening entry.","zh":"只记转给企业的资源。两项借方合计 30,000，私人汽车排除。","en":"Include only contributed assets. The two debits total 30,000. Exclude the private car.","model":"Dr Cash 18,000 · Dr Vehicles 12,000 / Cr Lee, Capital 30,000"},
    {"focus":"个人消费与企业费用","ref":"4.3+","prompt":"Paying a sole proprietor’s personal grocery bill from business cash always reduces business net income.","zh":"私人消费按提款处理，减少权益。","en":"A personal drawing reduces capital directly.","options":["True","False"],"answer":1}
  ],
  'l2-retained-earnings': [
    {"focus":"留存收益滚动计算","ref":"1.1","prompt":"Opening retained earnings were $62,000. Net income was $14,000. Dividends declared were $5,000 and new shares issued were $9,000. Find ending retained earnings.","zh":"62,000 + 14,000 − 5,000。发行股份增加投入资本。","en":"62,000 + 14,000 − 5,000. New shares affect contributed capital.","fields":{"Ending RE":71000}},
    {"focus":"分红超过利润","ref":"4.20","prompt":"A profitable company can report a decline in retained earnings if dividends declared exceed net income.","zh":"本期净增量为利润减股利。","en":"Distributions can exceed earnings.","options":["True","False"],"answer":0}
  ],
  'l2-asset-accounts': [
    {"focus":"购入时的资产确认","ref":"2.3","prompt":"May 3. Lee paid $1,800 for office supplies. Record them as an asset. Use Office Supplies and Cash.","zh":"先记录未耗用资产。领用后才转费用。","en":"Unused supplies are an asset until consumed.","model":"Dr Office Supplies 1,800 / Cr Cash 1,800"},
    {"focus":"按耗用量调整","ref":"2.3+","prompt":"Of $1,800 in supplies purchased, $500 remains unused. No opening supplies existed. Record the adjusting entry.","zh":"已耗用额为 1,800 − 500。期末只留下 500。","en":"Expense the 1,300 consumed and retain 500.","model":"Dr Supplies Expense 1,300 / Cr Office Supplies 1,300"}
  ],
  'l2-liability-equity-accounts': [
    {"focus":"流动负债识别","ref":"4.5","prompt":"Which of the following is most likely a current liability?","zh":"已取得劳动但未付薪，近期有付款义务。预付是资产。","en":"Unpaid work creates a near-term obligation. Prepayments are assets.","options":["Prepaid insurance","Retained earnings","Office supplies","Wages due next Friday"],"answer":3},
    {"focus":"收款与履约先后","ref":"4.16","prompt":"Cash received for lessons next month increases revenue immediately even though no service has been provided.","zh":"未履约先记合同负债。","en":"An advance creates an obligation to teach.","options":["True","False"],"answer":1}
  ],
  'l2-debits-credits': [
    {"focus":"借贷方向与收现","ref":"2.24","prompt":"May 24. The agency earned commissions of $9,600 and collected the entire amount immediately. Prepare the entry using Cash and Commission Revenue.","zh":"资产增加记借，收入增加记贷。当天收讫无应收余额。","en":"Debit the cash increase and credit earned revenue. No receivable remains.","model":"Dr Cash 9,600 / Cr Commission Revenue 9,600"},
    {"focus":"正常余额方向","ref":"4.13+","prompt":"Which account normally increases with a credit?","zh":"收入贷增，其他三项借增。","en":"Revenue increases on the credit side. Assets and expenses increase on the debit side.","options":["Prepaid rent","Wages expense","Fees earned","Cash"],"answer":2}
  ],
  'l2-capital-purchases': [
    {"focus":"混合支付的复合分录","ref":"2.1+","prompt":"May 5. A company acquired equipment for $40,000, paid $15,000 in cash and signed a note for the remainder. Prepare the entry.","zh":"资产按全部对价入账。未付部分有正式票据。","en":"Record the full acquisition cost and credit the signed note for the unpaid balance.","model":"Dr Equipment 40,000 / Cr Cash 15,000 · Cr Notes Payable 25,000"},
    {"focus":"借款与购置的净影响","ref":"2.1+","prompt":"The firm borrowed $15,000 from a bank and immediately used $10,000 to acquire a machine for cash. Compute the net changes.","zh":"借款增加资产负债，购机只是两种资产互换。","en":"Borrowing increases both sides. Buying the machine exchanges assets.","fields":{"Cash increase":5000,"Total asset increase":15000,"Liability increase":15000}}
  ],
  'l2-revenue-expense-transactions': [
    {"focus":"赊销与部分收款","ref":"2.24+","prompt":"May 20. Services of $8,000 were completed. The customer paid $3,000 and will pay the balance next month. Prepare the entry.","zh":"履约决定收入，收款决定借方在现金与应收之间的分配。","en":"Performance determines revenue. Split the debit between cash and the amount still due.","model":"Dr Cash 3,000 · Dr Accounts Receivable 5,000 / Cr Service Revenue 8,000"},
    {"focus":"回款时的账户变化","ref":"4.14","prompt":"Collecting an existing trade receivable increases sales revenue a second time.","zh":"借现金贷应收，收入已在履约时确认。","en":"Collection replaces the receivable with cash.","options":["True","False"],"answer":1}
  ],
  'l2-settlement-dividends': [
    {"focus":"业主提款","ref":"2.30","prompt":"May 30. Lee withdrew $900 from the sole proprietorship for personal use. Use Lee, Withdrawals and Cash.","zh":"业主提款减少权益，不进当期费用。","en":"A personal withdrawal reduces equity and bypasses profit.","model":"Dr Lee, Withdrawals 900 / Cr Cash 900"},
    {"focus":"宣告后的股利支付","ref":"2.30+","prompt":"The company paid a previously declared cash dividend of $6,000. Prepare the entry.","zh":"宣告已影响留存收益，支付时只冲负债。","en":"Settlement clears the liability created at declaration.","model":"Dr Dividends Payable 6,000 / Cr Cash 6,000"}
  ],
  'l2-journal-posting': [
    {"focus":"已付工资与期末应计","ref":"2.28","prompt":"May 28. Record $4,800 paid for May salaries. May 31. Accrue an additional $600 earned but unpaid. Prepare both entries.","zh":"当月费用合计 5,400，现金只付 4,800，负债留下 600。","en":"Expense totals 5,400. Only 4,800 was paid, leaving 600 payable.","model":"May 28  Dr Salaries Expense 4,800 / Cr Cash 4,800\nMay 31  Dr Salaries Expense 600 / Cr Salaries Payable 600"},
    {"focus":"现金账户过账","ref":"2.28+","prompt":"Cash begins at $8,000. Post debits of $3,500 and credits of $2,000 and $600. Find its ending debit balance.","zh":"现金正常借方余额，加借方、减贷方。","en":"Cash is debit-normal. Add debits and deduct credits.","fields":{"Ending cash":8900}}
  ],
  'l2-statements-cycle': [
    {"focus":"用恒等式倒推期初权益","ref":"1.1","prompt":"The company has no other equity accounts and declared no dividends. Determine ending and beginning retained earnings.","zh":"先用恒等式倒推 206,000 − 86,000 − 80,000，再减当期净利润。","en":"Subtract liabilities and share capital from assets, then reverse the 13,000 profit.","fields":{"Ending RE":40000,"Beginning RE":27000},"caseId":"exhibit"},
    {"focus":"结账后保留的余额","ref":"4.20","prompt":"Which balance is carried forward after closing?","zh":"收入费用结清，留存收益属于永久账户。","en":"Permanent equity accounts survive closing.","options":["Sales revenue","Retained earnings","Rent expense","Wages expense"],"answer":1}
  ],
  'l3-statements': [
    {"focus":"时点与期间","ref":"4.4","prompt":"Which pair reports amounts for a period rather than at a single date?","zh":"收入与经营现金流都累计一段期间。现金余额只看某天。","en":"Revenue and operating cash flow accumulate over time. Cash on hand is a balance.","options":["Cash and equipment","Sales and operating cash flow","Receivables and sales","Payables and inventory"],"answer":1},
    {"focus":"销售成本归属报表","ref":"4.1","prompt":"Which statement would show the cost of goods sold during April?","zh":"销售成本反映期间经营成果。","en":"Cost of sales enters period performance.","options":["Income statement","Balance sheet","Statement of equity","Bank statement"],"answer":0}
  ],
  'l3-cash-profit': [
    {"focus":"应收变动与收现","ref":"1.2","prompt":"Sales were $82,000. Receivables rose from $9,000 to $15,000. There were no advances, write-offs or other adjustments. How much cash was collected from customers?","zh":"期初应收 + 销售 − 期末应收 = 76,000。应收增加代表少收了现金。","en":"Opening receivables plus sales less ending receivables gives 76,000. The increase remains uncollected.","fields":{"Collections":76000}},
    {"focus":"跨期收款","ref":"4.12","prompt":"Cash collected this year on last year’s credit sales increases this year’s operating cash flow without increasing this year’s revenue.","zh":"回款计入经营现金，收入上年已确认。","en":"Operating receipts follow collection. Revenue was earned last year.","options":["True","False"],"answer":0}
  ],
  'l3-sales-cost': [
    {"focus":"产品和服务毛利率","ref":"4.11","prompt":"Net sales are $2,400, product cost of sales $900, service cost of sales $540, SG&A $240 and R&D $120. What is the gross profit margin?","zh":"两类销售成本都扣。毛利 960 除以 2,400。25% 已扣期间费用。","en":"Deduct both costs of sales. Gross profit is 960 on sales of 2,400. The 25% option deducts operating expenses too.","options":["25%","60%","40%","50%"],"answer":2},
    {"focus":"利润表首行","ref":"4.8","prompt":"Which item normally appears before the deduction of cost of sales?","zh":"净销售收入是计算毛利的起点。","en":"Gross profit starts from net sales.","options":["Net income","Operating profit","Total assets","Net sales revenue"],"answer":3}
  ],
  'l3-profit-ladder': [
    {"focus":"逐层计算四级利润","ref":"1.2","prompt":"Exhibit 2 ($). Sales 120,000, cost of sales 72,000, SG&A 18,000, R&D 6,000, interest expense 2,000, income tax 5,500. Compute the following subtotals. Interest is nonoperating.","zh":"先扣销售成本，再扣经营费用 24,000，再扣利息，最后扣税。留存收益属于权益。","en":"Deduct cost of sales, operating expenses of 24,000, interest and then tax. Retained earnings belong in equity.","fields":{"Gross profit":48000,"Operating income":24000,"Pretax income":22000,"Net income":16500}},
    {"focus":"税前与税后利润","ref":"4.9","prompt":"Operating income plus nonoperating gains less all nonoperating expenses, before tax, equals _____.","zh":"还有所得税没有扣，不是净利润。","en":"Income tax still needs to be deducted.","options":["Gross profit","Retained earnings","Pretax income","Net income"],"answer":2}
  ],
  'l3-assets': [
    {"focus":"预收款与预付资产","ref":"4.7","prompt":"Which item should NOT be classified as an asset at year-end?","zh":"先圈 NOT。预收款对应尚未履约的合同负债，收到的现金本身仍是资产。","en":"The unearned fee is a liability for work still owed. The cash received is itself an asset.","options":["An obligation to perform prepaid work next year","Unused prepaid rent","Merchandise held for resale","Trade receivables"],"answer":0},
    {"focus":"预付与耗用时点","ref":"4.7","prompt":"Which balance remains a current asset if office space for the next three months has already been paid for?","zh":"未耗用的租赁权利保留在资产中。","en":"The unexpired benefit remains an asset.","options":["Rent expense","Prepaid rent","Rent payable","Deferred revenue"],"answer":1}
  ],
  'l3-liabilities-equity': [
    {"focus":"应付股利的分类","ref":"4.2","prompt":"Which account is NOT included in shareholders’ equity?","zh":"已宣告未付股利是对股东的负债。AOCI 属于权益。","en":"A declared unpaid dividend is a liability. AOCI is an equity balance.","options":["Common stock","Retained earnings","Accumulated other comprehensive income","Dividends payable"],"answer":3},
    {"focus":"股利宣告的双重影响","ref":"4.5","prompt":"Declaring a cash dividend payable next month increases current liabilities and decreases equity.","zh":"宣告形成应付义务，同时减少留存收益。","en":"Declaration creates a payable and reduces retained earnings.","options":["True","False"],"answer":0}
  ],
  'l3-depreciation': [
    {"focus":"累计额和本期费用","ref":"1.1","prompt":"Gross equipment increased from $90,000 to $114,000. Accumulated depreciation increased from $12,000 to $17,000. No disposals occurred. Find ending net equipment and current depreciation expense.","zh":"净额扣期末累计折旧 17,000。本期费用取累计额的增量。","en":"Subtract the closing allowance of 17,000. Only the increase of 5,000 is this period’s expense.","fields":{"Net equipment":97000,"Depreciation expense":5000}},
    {"focus":"抵减账户余额方向","ref":"4.7+","prompt":"Accumulated depreciation normally has a debit balance because the related equipment is an asset.","zh":"累计折旧是抵减资产，正常余额在贷方。","en":"A contra asset normally carries a credit.","options":["True","False"],"answer":1}
  ],
  'l3-cash-flow': [
    {"focus":"间接法的使用范围","ref":"4.12","prompt":"Under the indirect method, net income is reconciled to which of the following?","zh":"净利润先调整非现金项目与经营营运资金变动。资本支出属于投资活动。","en":"Adjust profit for noncash items and operating working capital. Capital spending belongs in investing.","options":["Net investing cash flow","Net operating cash flow","Net financing cash flow","Free cash flow"],"answer":1},
    {"focus":"倒求筹资净额","ref":"1.1","prompt":"Opening cash $26,000, closing cash $31,000, operating inflow $18,000, investing outflow $21,000. Compute signed financing cash flow. Ignore exchange effects.","zh":"净增 5,000 减经营 18,000 再加回投资流出 21,000。","en":"Solve 5,000 = 18,000 − 21,000 + financing.","fields":{"Financing cash flow":8000}}
  ],
  'l4-credit-sales': [
    {"focus":"赊销的借方账户","ref":"4.14","prompt":"A credit sale of merchandise is recorded. The debit directly paired with Sales Revenue is _____.","zh":"赊销形成收款权。结转存货是另一笔分录。","en":"Credit sales create a receivable. Recording cost and inventory is a separate entry.","options":["Accounts receivable","Inventory","Cost of goods sold","Accounts payable"],"answer":0},
    {"focus":"坏账核销与应收余额","ref":"1.1","prompt":"Beginning receivables $32,000, credit sales $210,000, collections $194,000, write-offs $3,000. Compute ending gross receivables.","zh":"期初加赊销，扣回款与核销。核销没有现金流入。","en":"Deduct both collections and write-offs from opening balances plus billings.","fields":{"Receivables":45000}}
  ],
  'l4-receivable-days': [
    {"focus":"平均余额与周转天数","ref":"4.15","prompt":"All $730,000 of sales are on credit. Beginning and ending net receivables are $50,000 and $96,000. Use 365 days. Compute both measures.","zh":"平均应收 73,000。销售额除以平均应收，再用 365 除以周转率。","en":"Average receivables are 73,000. Divide credit sales by this average and 365 by the turnover.","fields":{"Turnover (times)":10,"Collection period (days)":36.5}},
    {"focus":"周转率和天数反向变化","ref":"4.15","prompt":"If sales are unchanged and average receivables double, collection days are halved.","zh":"周转率减半，收款天数翻倍。","en":"Turnover halves, so days double.","options":["True","False"],"answer":1}
  ],
  'l4-step-contract': [
    {"focus":"合同可执行性","ref":"3.1","prompt":"Step 1. Identify the contract. Would a cancellable, wholly unperformed quote with no penalty for either party qualify on its own? Explain.","zh":"区分双方有约束力的承诺与可无偿撤销的报价。不必等到收款。","en":"Check enforceability, commitments, rights, payment terms, commercial substance and probable collection.","model":"The signed enforceable agreement qualifies. A quote cancellable by either party without compensation before any performance does not.","caseId":"contract"},
    {"focus":"定金与合同成立","ref":"4.I+","prompt":"An enforceable customer agreement can qualify as a contract even if the customer has paid no deposit.","zh":"合同成立取决于承诺、权利和收款可能性等条件。","en":"A deposit is not an essential contract criterion.","options":["True","False"],"answer":0}
  ],
  'l4-step-obligations': [
    {"focus":"履约义务是否可区分","ref":"3.2","prompt":"Step 2. How many performance obligations are there? Identify them and explain your answer.","zh":"商品可单独使用且服务可区分。收款分三次不代表三项义务。","en":"Both promises are distinct. Three payment milestones do not create three promises.","model":"Two. The unit works independently. Calibration is separately identifiable and a different supplier could perform it.","caseId":"contract"},
    {"focus":"重大整合服务","ref":"4.I+","prompt":"A supplier must significantly integrate hardware and software into one combined output. Which count is most appropriate for these promises?","zh":"重大整合使两项承诺在合同中不可区分。","en":"Significant integration indicates one combined promise.","options":["One","Two because invoiced separately","Three including payment","Zero until collection"],"answer":0}
  ],
  'l4-step-price': [
    {"focus":"合同对价和单独售价","ref":"3.3","prompt":"Step 3. Determine the transaction price for the entire arrangement.","zh":"取固定合同对价。单独售价之和 600,000 只用于分摊。","en":"Use the fixed consideration. The 600,000 standalone total supplies weights only.","fields":{"Transaction price":540000},"caseId":"contract"},
    {"focus":"代收税款","ref":"3.3+","prompt":"A vendor charges $105,000 including $5,000 collected solely on behalf of a tax authority. Find the transaction price.","zh":"排除代第三方收取的税款。","en":"Exclude amounts collected for the tax authority.","fields":{"Transaction price":100000}}
  ],
  'l4-step-allocation': [
    {"focus":"相对售价与折扣","ref":"3.4","prompt":"Step 4. Allocate the transaction price based on relative standalone selling prices.","zh":"500,000 和 100,000 的比例为 5∶1。按此分摊 540,000，核对两项之和。","en":"Split 540,000 in a 5 to 1 ratio. The allocations must sum to the contract price.","fields":{"Equipment":450000,"Calibration":90000},"caseId":"contract"},
    {"focus":"两项商品分摊","ref":"3.4+","prompt":"A bundle sells for $76,000. Standalone prices are $60,000 for A and $20,000 for B. Allocate the price proportionately.","zh":"按 75% 与 25% 分配折扣。","en":"Allocate in the 3 to 1 standalone ratio.","fields":{"A":57000,"B":19000}}
  ],
  'l4-step-control': [
    {"focus":"跨年确认与履约进度","ref":"3.5","prompt":"Step 5. Determine revenue for 2025 and 2026, respectively. No journal entries are required.","zh":"设备交付确认 450,000。服务进度 16,000 ÷ 40,000 = 40%，本年另计 36,000，余款次年确认。","en":"Delivery earns 450,000. Cost progress is 40%, so recognize another 36,000 this year and 54,000 next year.","fields":{"Revenue 2025":486000,"Revenue 2026":54000},"caseId":"contract"},
    {"focus":"交货与收款时点","ref":"4.16+","prompt":"A customer pays on Dec 28. Control of a point-in-time product transfers on Jan 3. In which month is revenue earned?","zh":"按控制权日期确认。收款先形成负债。","en":"Recognize revenue at transfer of control.","options":["December","January","Half in each month","On contract signing"],"answer":1}
  ],
  'l4-contract-asset': [
    {"focus":"已履约的附条件权利","ref":"3.5+","prompt":"All scheduled amounts through delivery have been collected. The final payment is conditional on completion. What net contract asset is reported on December 31?","zh":"已履约 486,000 减已收 540,000 × 70%。余额仍附履约条件，尚非无条件应收。","en":"Revenue of 486,000 exceeds receipts of 378,000. The right to the balance remains conditional on completion.","fields":{"Contract asset":108000},"caseId":"contract"},
    {"focus":"无条件收款权","ref":"4.14+","prompt":"Only the passage of time is required before consideration is due for work already performed. The right is a contract asset rather than a receivable.","zh":"只剩时间条件就是无条件应收款。","en":"Time alone means the right is unconditional.","options":["True","False"],"answer":1}
  ],
  'l4-contract-liability': [
    {"focus":"预收款贷方账户","ref":"4.16","prompt":"Before any work begins, a customer pays a nonrefundable service deposit. Which account is credited on receipt?","zh":"借现金，贷合同负债。不可退还也不等于履约完毕。","en":"Debit cash and credit a contract liability. A nonrefundable deposit does not complete the work.","options":["Cash","Sales revenue","Contract liability","Accrued payroll"],"answer":2},
    {"focus":"预收与按月结转","ref":"2.24+","prompt":"Dec 1. Collect $9,000 in advance for three equal months of service starting today. Record receipt and the Dec 31 adjustment.","zh":"一个月履约转收入，余下负债 6,000。","en":"Release one third as earned and retain the remaining obligation.","model":"Dr Cash 9,000 / Cr Contract Liability 9,000\nDr Contract Liability 3,000 / Cr Service Revenue 3,000"}
  ],
  'l4-over-time': [
    {"focus":"控制权与时段履约","ref":"3.5","prompt":"Which promise is satisfied over time and which at a point in time? Justify the distinction.","zh":"设备看控制权转移日，服务看客户是否控制正在改良的资产。","en":"Link each pattern to control. Payment dates alone establish neither pattern.","model":"Equipment revenue is recognized on delivery. Calibration revenue is recognized as work progresses because the customer controls the asset being enhanced.","caseId":"contract"},
    {"focus":"同步消耗服务","ref":"4.I+","prompt":"A customer simultaneously receives and consumes daily cleaning services. Revenue should normally be recognized over time.","zh":"客户同步受益，无须等合同终止。","en":"The customer consumes the benefits as cleaning occurs.","options":["True","False"],"answer":0}
  ],
  'l4-progress': [
    {"focus":"投入法分母","ref":"3.5","prompt":"Using the cost input method, compute the percentage completed and service revenue earned through December 31.","zh":"服务进度的分母是 16,000 + 24,000。设备生产成本不进分母。90,000 × 40%。","en":"Use only calibration costs of 16,000 and 24,000. Multiply the 90,000 allocation by 40%.","fields":{"Completion (%)":40,"Service revenue":36000},"caseId":"contract"},
    {"focus":"累计与本期收入","ref":"3.5+","prompt":"A $300,000 service contract qualifies for over-time recognition. Cost to date is $45,000, estimated cost to complete $105,000. Prior revenue is $36,000. Compute cumulative and current revenue.","zh":"累计进度 30%。本期扣除前期已确认 36,000。","en":"Apply 30% to the price then remove prior revenue.","fields":{"Cumulative":90000,"Current":54000}}
  ],
  'l4-premature-revenue': [
    {"focus":"未完成部分的高估额","ref":"3.5+","prompt":"The controller recorded the entire contract price as December sales. By how much is current-year revenue overstated?","zh":"服务分摊 90,000，其中 60% 尚未完成。不要用未收款比例 30%。","en":"60% of the 90,000 service obligation remains. The unpaid percentage is irrelevant.","fields":{"Overstatement":54000},"caseId":"contract"},
    {"focus":"提前确认对负债的影响","ref":"4.16+","prompt":"An unearned cash advance is credited to revenue by mistake. Ignoring taxes, which effect follows?","zh":"漏记合同负债且高估收入，现金记录正确。","en":"Cash is correct. The missing credit understates liabilities and overstates revenue.","options":["Assets understated","Profit understated","Liabilities overstated","Liabilities understated"],"answer":3}
  ],
  'l5-inventory': [
    {"focus":"可供销售成本","ref":"1.1","prompt":"Beginning inventory is $24,000, purchases $84,000 and ending inventory $29,000. No other changes occurred. Compute cost of goods sold.","zh":"期初加购入是可供销售金额，再扣期末未售部分。","en":"Goods available cost 108,000. Remove the 29,000 still held.","fields":{"Cost of goods sold":79000}},
    {"focus":"销售的两笔分录","ref":"2.3+","prompt":"Under a perpetual system, goods costing $7,000 are sold on credit for $11,000. Prepare both entries.","zh":"售价和成本分别入账，毛利 4,000。","en":"Separate revenue from the cost released from inventory.","model":"Dr Accounts Receivable 11,000 / Cr Sales 11,000\nDr Cost of Goods Sold 7,000 / Cr Inventory 7,000"}
  ],
  'l5-product-cost': [
    {"focus":"制造费用归属","ref":"4.11+","prompt":"A factory incurs materials of $24,000, direct labor $16,000, factory depreciation $5,000 and sales salaries $7,000. Which amount is manufacturing cost?","zh":"厂房设备折旧进制造费用，销售人员工资属于期间费用。","en":"Include factory depreciation in overhead. Exclude sales salaries.","options":["$40,000","$52,000","$45,000","$47,000"],"answer":2},
    {"focus":"采购成本边界","ref":"4.11+","prompt":"Which item is normally excluded from the purchase cost of resale goods?","zh":"广告属于销售活动，不将商品运至可售状态。","en":"Advertising promotes sales after the goods are ready.","options":["Freight in","Nonrefundable import duty","Advertising to customers","Supplier invoice net of discounts"],"answer":2}
  ],
  'l5-cost-flow': [
    {"focus":"剩余数量与成本层","ref":"1.1+","prompt":"Exhibit. Opening inventory 100 units at $4, purchases 100 units at $6, sales 120 units. Compute ending inventory under each periodic method.","zh":"剩 80 件。先进先出留下最新批次每件 6，平均成本每件 5。","en":"80 units remain. FIFO leaves the latest $6 units. The weighted average is $5.","fields":{"FIFO":480,"Weighted average":400}},
    {"focus":"涨价下的成本差异","ref":"4.I+","prompt":"When unit costs rise steadily and inventory remains, FIFO generally reports higher ending inventory than periodic weighted average.","zh":"先进先出留下较新的高价批次。","en":"FIFO leaves more recent higher costs on hand.","options":["True","False"],"answer":0}
  ],
  'l5-write-down': [
    {"focus":"可变现净值和跌价损失","ref":"4.B+","prompt":"Goods costing $32,000 can be sold for $31,000 after completion costs of $2,000 and selling costs of $1,000. Apply lower of cost and NRV. Compute both amounts.","zh":"售价扣完工与销售费用得 28,000，成本超过可变现净值 4,000。","en":"Deduct completion and selling costs from 31,000. Write down cost to 28,000.","fields":{"NRV":28000,"Write-down":4000}},
    {"focus":"税前扣除时点","ref":"4.B+","prompt":"An inventory loss recorded now but deductible only on sale is always a permanent difference.","zh":"未来销售时可抵扣，属于暂时性差异。","en":"Future deductibility means the difference reverses.","options":["True","False"],"answer":1}
  ],
  'l5-turnover': [
    {"focus":"成本口径与存货天数","ref":"4.15+","prompt":"Sales are $1,460,000 and cost of sales is $730,000. Average inventory is $100,000. Compute turnover and holding days using 365 days.","zh":"存货按成本计，分子选销售成本。365 ÷ 7.3 = 50。","en":"Match inventory at cost to cost of sales. Divide 365 by 7.3.","fields":{"Turnover (times)":7.3,"Days held":50}},
    {"focus":"固定分子的周转率","ref":"4.15+","prompt":"Which change increases inventory turnover with cost of sales held constant?","zh":"销售成本除以平均存货，分母下降则比率上升。","en":"With cost fixed, reduce the denominator.","options":["Lower average inventory","Higher average inventory","Higher payables alone","Lower sales alone"],"answer":0}
  ],
  'l5-payables': [
    {"focus":"赊购和付款","ref":"2.3+","prompt":"June 4. Buy inventory on account for $12,000 under a perpetual system. June 20. Pay $9,000 of this invoice. Prepare both entries.","zh":"赊购先记应付，付款冲减负债。尚欠 3,000。","en":"Recognize a payable on purchase and reduce it on settlement. The remaining debt is 3,000.","model":"June 4  Dr Inventory 12,000 / Cr Accounts Payable 12,000\nJune 20  Dr Accounts Payable 9,000 / Cr Cash 9,000"},
    {"focus":"应付变动倒推付现","ref":"1.1","prompt":"All purchases are on credit. Trade payables rise from $14,000 to $19,000 while purchases total $65,000. Find payments to suppliers.","zh":"14,000 + 65,000 − 19,000，增加的应付尚未支付。","en":"Payables growth of 5,000 reduces payments relative to purchases.","fields":{"Payments":60000}}
  ],
  'l5-payable-days': [
    {"focus":"日均采购与供应商融资","ref":"G.3","prompt":"Two firms have identical annual credit purchases of $365,000. Average trade payables are $24,000 for A and $60,000 for B. Which firm uses more supplier credit? Give the days and justify.","zh":"日均赊购 1,000。应付余额越大，供应商垫资越久，不能直接断定违约。","en":"Divide each balance by daily purchases of 1,000. Longer terms do not by themselves prove delinquency.","model":"A takes 24 days and B takes 60 days. B uses 36 more days of supplier financing."},
    {"focus":"结算速度","ref":"4.I+","prompt":"At unchanged purchase volume, paying suppliers sooner reduces the number of days payable outstanding.","zh":"付款提前使应付平均占用缩短。","en":"Earlier settlement shortens supplier financing.","options":["True","False"],"answer":0}
  ],
  'l5-ccc': [
    {"focus":"应付天数的符号","ref":"G.3","prompt":"A store holds inventory 48 days, collects in 23 days and pays suppliers in 35 days. Compute its cash conversion cycle now and after a 10-day extension of supplier terms, all else equal.","zh":"48 + 23 − 35 = 36。应付天数延长 10 天，现金占用缩短 10 天。","en":"Add holding and collection days, then subtract payable days. Longer credit cuts the funding gap.","fields":{"Current CCC":36,"Revised CCC":26}},
    {"focus":"拉长现金周期的因素","ref":"4.I+","prompt":"All else equal, which change lengthens the cash conversion cycle?","zh":"存货停留更久，回款前资金占用增加。","en":"More inventory days increase the cycle.","options":["Faster collection","Slower inventory sales","Longer supplier terms","Lower inventory days"],"answer":1}
  ],
  'l6-operating-expenses': [
    {"focus":"经营费用和利息","ref":"4.9","prompt":"Sales are $90,000, cost of sales $50,000, SG&A $9,000, R&D $6,000 and nonoperating interest expense $2,000. Operating income is _____.","zh":"毛利 40,000 减两类经营费用 15,000，利息留到下一层。","en":"Subtract both operating costs from gross profit of 40,000. Interest comes later.","options":["$40,000","$25,000","$23,000","$31,000"],"answer":1},
    {"focus":"折旧按用途列报","ref":"4.9+","prompt":"Depending on equipment use, depreciation can be included in which line when the related goods have been sold?","zh":"生产、管理、研发设备按用途归类。生产成本随产品售出转入销售成本。","en":"Function determines classification. Factory depreciation reaches cost of sales on sale.","options":["Cost of sales","SG&A","R&D expense","All of the above"],"answer":3}
  ],
  'l6-prepaid': [
    {"focus":"预付租金跨期结转","ref":"2.10","prompt":"Dec 1. Pay $12,000 in advance for six months of office rent starting today. Prepare the initial entry and Dec 31 adjustment.","zh":"先付取得权利，月末消耗六分之一。期末资产 10,000。","en":"Record the right first. One month expires, leaving a 10,000 asset.","model":"Dec 1  Dr Prepaid Rent 12,000 / Cr Cash 12,000\nDec 31  Dr Rent Expense 2,000 / Cr Prepaid Rent 2,000"},
    {"focus":"账户名称与报表分类","ref":"4.7","prompt":"The word “expense” in Prepaid Expense means the entire balance has already reduced earnings.","zh":"未耗用部分仍是资产。","en":"The unexpired portion remains an asset.","options":["True","False"],"answer":1}
  ],
  'l6-insurance-timeline': [
    {"focus":"保障起算日和天数","ref":"2.10+","prompt":"On Nov 5 a firm pays $3,600 for 360 days of coverage beginning Nov 11. Use actual covered days including Nov 11 and Nov 30. Compute November expense and remaining prepaid insurance.","zh":"每天 10，生效日至月底共 20 天。付款日至生效前不能计费。","en":"Expense 20 covered days at $10. Payment before coverage does not start the expense.","fields":{"Expense":200,"Prepaid insurance":3400}},
    {"focus":"生效前付款","ref":"4.13+","prompt":"A premium paid on Dec 20 provides coverage only from Jan 1. Which amount of that premium is December insurance expense?","zh":"保障尚未开始，十二月不摊销。","en":"No coverage has expired.","options":["Zero","Full premium","One month","Twelve days"],"answer":0}
  ],
  'l6-capitalization': [
    {"focus":"错误资本化影响","ref":"5.3a","prompt":"Routine cleaning of $3,200 was capitalized by mistake. No depreciation has been posted. Ignoring taxes, by how much are assets and profit overstated?","zh":"本应费用化却增加资产，少记费用与多记资产金额相等。","en":"The improper debit increased equipment and omitted an equal maintenance expense.","fields":{"Assets":3200,"Profit":3200}},
    {"focus":"新增未来经济利益","ref":"5.3a","prompt":"Which payment is most likely to be capitalized?","zh":"新增未来产能区别于维持原有功能。","en":"Additional capacity creates a benefit beyond routine upkeep.","options":["Weekly cleaning","Upgrade increasing capacity","Ordinary repainting","Routine oil change"],"answer":1}
  ],
  'l6-expense-payable': [
    {"focus":"外部供应商账单","ref":"2.28+","prompt":"June 30. An outside advertising firm completed its work and sent a $4,200 invoice due next month. Prepare the entry using Accounts Payable.","zh":"服务已收到、有供应商账单，用应付账款。付款日再冲销。","en":"Recognize the service when received and credit the invoiced supplier balance.","model":"Dr Advertising Expense 4,200 / Cr Accounts Payable 4,200"},
    {"focus":"支付前期账单","ref":"4.13+","prompt":"Last month’s booked supplier invoice is paid today. What is credited?","zh":"借记应付清偿债务，贷记现金。","en":"Settlement debits the invoice payable and credits cash.","options":["Advertising expense","Accounts payable","Cash","Accrued wages"],"answer":2}
  ],
  'l6-accruals': [
    {"focus":"前期计提后的支付","ref":"4.13","prompt":"Last month the company accrued unpaid salaries. When it pays those salaries this month, the debit should be _____.","zh":"上期已经计费，本期支付只减少应付薪酬。","en":"Expense was booked last month. The debit now clears the payroll liability.","options":["Salary expense","Cash","Salaries payable","Accounts receivable"],"answer":2},
    {"focus":"跨期工资分录","ref":"2.30","prompt":"Unpaid wages earned in December are $2,300. They will be paid in January. Record both entries.","zh":"费用属于劳动发生的月份，次月不重复计费。","en":"Recognize expense in December and settle only the payable in January.","model":"Dec 31  Dr Wages Expense 2,300 / Cr Wages Payable 2,300\nJanuary  Dr Wages Payable 2,300 / Cr Cash 2,300"}
  ],
  'l6-warranties': [
    {"focus":"保证型保修初始计提","ref":"2.30+","prompt":"A store makes $250,000 of sales with assurance warranties. Claims are probable and reliably estimated at 2% of sales. Prepare the year-end accrual assuming no claims yet.","zh":"本期销售触发义务。250,000 × 2%，尚未索赔也要估计。","en":"The sale creates the obligation. Accrue 2% of sales before cash repairs.","model":"Dr Warranty Expense 5,000 / Cr Warranty Liability 5,000"},
    {"focus":"动用已有准备","ref":"4.I+","prompt":"Actual repairs covered by a previously sufficient assurance provision always create a second warranty expense.","zh":"实际维修冲减原来预计负债。","en":"Use the existing liability for covered repairs.","options":["True","False"],"answer":1}
  ],
  'l6-disclosure': [
    {"focus":"费用合并列示","ref":"4.4+","prompt":"If depreciation is included in SG&A instead of a separate line, the company must have recorded no depreciation.","zh":"按功能合并列示会隐藏费用性质，可查附注及间接法现金流量表。","en":"Functional reporting can aggregate depreciation. Inspect notes and the indirect cash flow reconciliation.","options":["True","False"],"answer":1},
    {"focus":"附注拆分","ref":"4.4+","prompt":"Where would an analyst usually find a detailed breakdown of an aggregated expense caption?","zh":"附注补充报表项目明细和政策。","en":"Notes disaggregate captions and explain policies.","options":["Stock price chart","Notes to the accounts","Dividend notice","Bank deposit slip"],"answer":1}
  ],
  'l7-interest-accrual': [
    {"focus":"利息期间与应计","ref":"2.30+","prompt":"On Oct 1 a company borrowed $80,000 at 9% annually. Principal and interest are due next April. Prepare the adjusting entry on Dec 31.","zh":"80,000 × 9% × 3/12。未支付也要确认三个月的费用。","en":"Accrue three months at 9% on 80,000. No cash moves in December.","model":"Dr Interest Expense 1,800 / Cr Interest Payable 1,800"},
    {"focus":"本金偿还与费用","ref":"4.13+","prompt":"Repayment of loan principal is an interest expense.","zh":"本金偿还减少负债，仅利息属于借款成本。","en":"Principal repayment reduces debt. Only interest is a borrowing cost.","options":["True","False"],"answer":1}
  ],
  'l7-interest-presentation': [
    {"focus":"利息和税前利润","ref":"4.9+","prompt":"Operating income is $34,000. Interest expense of $2,500 is nonoperating. There are no other items before tax. Pretax income is _____.","zh":"从营业利润扣除非经营利息。所得税尚未扣除。","en":"Subtract nonoperating interest from operating income before considering taxes.","options":["$31,500","$36,500","$34,000","$2,500"],"answer":0},
    {"focus":"非经营项目影响范围","ref":"4.9","prompt":"Interest expense is classified as nonoperating in this question. Which subtotal remains unchanged if only interest expense rises?","zh":"利息在营业利润之后扣除。","en":"Interest is deducted below operating profit.","options":["Pretax income","Operating income","Net income with no tax","Income after interest"],"answer":1}
  ],
  'l7-tax-payable': [
    {"focus":"应交税余额与实付","ref":"1.1","prompt":"Opening income tax payable was $4,000 and ending payable was $7,500. Current tax expense was $18,000. No other changes occurred. Compute cash paid for income taxes.","zh":"期初应交 + 当期计提 − 期末应交。未付余额增加 3,500。","en":"Opening payable plus current tax less closing payable. The increase of 3,500 remains unpaid.","fields":{"Taxes paid":14500}},
    {"focus":"所得税负债列报","ref":"4.19","prompt":"Income tax payable at year-end is an expense line in the income statement.","zh":"期末应交余额是负债，利润表列示所得税费用。","en":"Tax payable is a liability. Tax expense appears on the income statement.","options":["True","False"],"answer":1}
  ],
  'l7-tax-differences': [
    {"focus":"税会差异能否转回","ref":"4.B","prompt":"Two independent companies each record a $20,000 expense. A pays a permanently nondeductible fine. B records an impairment deductible only upon disposal. Classify each difference and explain whether it reverses.","zh":"关键在未来能否扣除。永久差异无递延税，B 未来有抵扣机会。","en":"Ask whether future tax relief is possible. Only B has a future deduction.","model":"A is permanent and never reverses. B is deductible and temporary because tax relief occurs on disposal."},
    {"focus":"未来抵扣条件","ref":"4.10","prompt":"Which event can give rise to deferred tax under the conditions described?","zh":"前三项永不转回，最后一项只错开年度。","en":"Only the delayed deduction reverses.","options":["Permanently exempt interest","A never-deductible fine","A permanent extra R&D deduction","An expense deductible next year only"],"answer":3}
  ],
  'l7-dta': [
    {"focus":"减值加回与递延税资产","ref":"4.B","prompt":"Scenario B. Pretax book income of $600,000 already includes an impairment loss of $48,000. Tax deduction is allowed only on disposal. Assume 25% tax, sufficient future taxable profit and no other differences. Compute the following.","zh":"先加回 48,000 得 648,000。应交 162,000 减新增递延所得税资产 12,000 得费用 150,000。","en":"Add back 48,000. Current tax is 162,000. The future deduction creates a 12,000 benefit, reducing expense to 150,000.","fields":{"Taxable income":648000,"Current tax payable":162000,"Tax expense":150000,"New DTA":12000}},
    {"focus":"递延税资产转回","ref":"4.B+","prompt":"A $12,000 provision was previously expensed and created a DTA at 25%. It is fully paid and deducted this year. How much of that DTA reverses?","zh":"抵扣已兑现，转回原递延所得税资产 12,000 × 25%。","en":"The deduction is now used. Reverse the original benefit.","fields":{"Reversal":3000}}
  ],
  'l7-dtl-formula': [
    {"focus":"加速税折旧与负债","ref":"4.B+","prompt":"Pretax book income is $600,000. Tax depreciation exceeds book depreciation by $40,000 and reverses later. The rate is 25% with no other differences. Compute the amounts.","zh":"税务先多扣 40,000，当期少缴 10,000，未来转回。费用为应交加新增递延所得税负债。","en":"Deduct the extra 40,000 now. Add the 10,000 deferred liability increase to current tax.","fields":{"Taxable income":560000,"Current tax payable":140000,"New DTL":10000,"Tax expense":150000}},
    {"focus":"递延变动正负号","ref":"4.18","prompt":"For tax effects recognized solely in profit or loss, current tax is $26,000, DTL increases $4,000 and DTA increases $1,500. Compute tax expense.","zh":"当期税额 + 递延负债增加 − 递延资产增加。","en":"Add the liability increase and subtract the asset increase.","fields":{"Tax expense":28500}}
  ],
  'l7-permanent-tax': [
    {"focus":"研发额外扣除","ref":"4.A","prompt":"Scenario A. Pretax book income of $600,000 already reflects qualified R&D of $48,000. An extra 100% deduction is permanent. Assume 25% tax and no other differences. Compute the amounts.","zh":"只再扣一次 48,000。永久优惠没有转回，费用等于当期税额。","en":"Take one extra deduction of 48,000. It never reverses, so current tax equals expense.","fields":{"Taxable income":552000,"Current tax payable":138000,"Tax expense":138000,"Deferred tax":0}},
    {"focus":"永久不得扣除","ref":"4.A+","prompt":"A permanently nondeductible fine of $10,000 was expensed in pretax income of $90,000. No other differences exist. The tax rate is 25%. Compute taxable income and tax expense.","zh":"永久不得扣除，加回罚款。不形成递延税。","en":"Add the fine back permanently. No deferred tax arises.","fields":{"Taxable income":100000,"Tax expense":25000}}
  ],
  'l7-retained-earnings': [
    {"focus":"宣告与支付金额","ref":"4.20","prompt":"Opening retained earnings were $38,000. Net income was $9,000. Cash dividends of $3,000 were declared but only $1,000 paid. Ending retained earnings are _____.","zh":"宣告时减全额。支付时冲应付股利，避免再扣。","en":"Subtract all 3,000 declared. Settlement reduces the payable.","options":["$46,000","$44,000","$47,000","$43,000"],"answer":1},
    {"focus":"分配和净利润","ref":"4.20","prompt":"Paying dividends already declared reduces current-period net income.","zh":"利润分配绕过损益表，付款只清偿负债。","en":"A distribution is not an expense. Payment clears a liability.","options":["True","False"],"answer":1}
  ],
  'l7-basic-eps': [
    {"focus":"普通股收益与时间权重","ref":"1.2+","prompt":"Net income was $93,000 and preferred dividends $3,000. There were 40,000 common shares on Jan 1 and 20,000 more issued on July 1. Find the weighted average and basic EPS.","zh":"新增股份只计半年。普通股收益 90,000 除以 50,000。","en":"Weight the July shares for half a year and divide 90,000 by 50,000.","fields":{"Weighted shares":50000,"Basic EPS":1.8}},
    {"focus":"期末股数陷阱","ref":"4.I+","prompt":"A company issues additional shares on the last day of the year. Basic EPS always uses the ending share count for the full year.","zh":"按实际流通时间加权。","en":"Weight shares by time outstanding.","options":["True","False"],"answer":1}
  ],
  'l7-diluted-eps': [
    {"focus":"假设转换后的分子分母","ref":"4.I+","prompt":"Basic EPS is $3 on $120,000 available to 40,000 shares. Conversion would add 10,000 shares and save $5,000 after-tax interest. What is diluted EPS?","zh":"假设转换，分子加回税后利息，分母加股数。125,000 ÷ 50,000，确有稀释。","en":"Add after-tax interest and the new shares. 125,000 over 50,000 is below basic EPS.","options":["$3.00","$2.40","$3.125","$2.50"],"answer":3},
    {"focus":"反稀释排除","ref":"4.I+","prompt":"A potential common share that would increase EPS for a profitable company is included in diluted EPS.","zh":"反稀释项目应排除。","en":"Exclude instruments that would be antidilutive.","options":["True","False"],"answer":1}
  ],
  'l7-pe': [
    {"focus":"每股收益与股利","ref":"4.15+","prompt":"A share sells for $36. Annual EPS is $2.40 and dividends per share are $1.20. The trailing P/E is _____.","zh":"36 ÷ 2.40，用每股收益作分母。股利不参与。","en":"Divide price by earnings per share. Dividends are irrelevant.","options":["30×","6.67×","15×","3.33×"],"answer":2},
    {"focus":"跨公司市盈率","ref":"4.15+","prompt":"A higher price per share always implies a higher P/E, even across firms with different positive EPS.","zh":"同时看分子与分母，每股收益也可能更高。","en":"Higher earnings per share may offset the higher price.","options":["True","False"],"answer":1}
  ],
  'l7-oci': [
    {"focus":"境外经营报表折算","ref":"4.17","prompt":"A parent translates a foreign operation with a different functional currency for consolidation. Before disposal, where is the resulting translation difference initially recognized?","zh":"先分清境外经营报表折算与单笔外币交易。前者的折算差额进入 OCI。","en":"This is translation of a foreign operation, distinct from settlement of a foreign invoice.","options":["Other comprehensive income","Sales revenue","Financing cash flow","Operating expense"],"answer":0},
    {"focus":"成本模式减值列报","ref":"4.17","prompt":"Which item ordinarily enters net income under the cost model rather than OCI?","zh":"成本模式设备减值进当期损益。股东投入直接增加权益。","en":"An impairment under the cost model enters profit. Owner contributions bypass profit.","options":["Foreign operation translation reserve movement","Upward land revaluation under a revaluation model with no past loss","Equipment impairment loss under the cost model","Owner contribution"],"answer":2}
  ],
  'l7-aoci': [
    {"focus":"当期 OCI 与累计余额","ref":"1.1+","prompt":"Beginning AOCI was $8,000. The only OCI item is a $3,000 after-tax translation loss. Net income is $22,000. Find ending AOCI and total comprehensive income.","zh":"累计余额 8,000 − 3,000。本期综合收益 22,000 − 3,000。","en":"AOCI starts from its opening balance. Comprehensive income starts from current profit.","fields":{"Ending AOCI":5000,"Comprehensive income":19000}},
    {"focus":"权益归属","ref":"4.2","prompt":"Accumulated other comprehensive income is ordinarily included in shareholders’ equity.","zh":"OCI 是本期变动，AOCI 是累计余额。","en":"AOCI accumulates OCI in equity.","options":["True","False"],"answer":0}
  ],
  'l8-warranty': [
    {"focus":"保修准备增减分录","ref":"2.30+","prompt":"An assurance warranty liability opens at $9,000. Cash repairs of $4,000 were covered by it. New sales require an additional provision of $7,000. Prepare both entries.","zh":"维修动用准备，新销售才计提。负债期末 12,000。","en":"Use the provision for repairs and expense the new estimate. Closing liability is 12,000.","model":"Dr Warranty Liability 4,000 / Cr Cash 4,000\nDr Warranty Expense 7,000 / Cr Warranty Liability 7,000"},
    {"focus":"倒推实际赔付","ref":"1.1+","prompt":"Opening warranty liability is $12,000. New expense is $8,000 and closing liability $14,000. No other changes occurred. Compute cash claims paid.","zh":"期初加计提再减期末。支出与估计费用不同。","en":"Opening provision plus accrual less closing provision yields claims settled.","fields":{"Claims paid":6000}}
  ],
  'l8-matching': [
    {"focus":"折旧时点对利润的影响","ref":"5.2","prompt":"Compare accelerated and straight-line depreciation in terms of net income early and late in an asset’s life. Use one or two sentences. No calculations.","zh":"比较同一资产的期间分布。早期多提、后期少提，总额相同。","en":"Hold the depreciable base constant and compare timing in both periods.","model":"With the same cost, life and residual value, accelerated depreciation generally lowers early profit and raises later profit relative to straight-line. Total depreciation is unchanged."},
    {"focus":"折旧总额","ref":"5.2","prompt":"Assuming equal lives, cost and residual value, accelerated depreciation increases the total depreciation recorded over the entire life.","zh":"总额取决于原值和残值，方法改变分摊时点。","en":"Only timing changes for a fully depreciated asset.","options":["True","False"],"answer":1}
  ],
  'l8-initial-cost': [
    {"focus":"达到可使用状态的成本","ref":"5.3a+","prompt":"A machine costs $80,000. Freight is $2,000, installation $4,000 and staff training $3,000. A legal restoration obligation with present value $5,000 is recognized at acquisition. Determine the initial equipment cost.","zh":"80,000 + 2,000 + 4,000 + 5,000。培训费用不计入设备成本。","en":"Include freight, installation and the present restoration obligation. Expense training.","fields":{"Initial cost":91000}},
    {"focus":"员工培训","ref":"5.3a+","prompt":"Which expenditure should normally be expensed immediately?","zh":"培训使员工掌握操作，机器本身已具备使用条件。","en":"Training prepares personnel rather than the equipment.","options":["Necessary freight","Site preparation","Initial installation","Training operators"],"answer":3}
  ],
  'l8-sl-uop': [
    {"focus":"时间与实际工作量","ref":"5.1ab","prompt":"Compute year-one depreciation under straight-line and units of production, respectively.","zh":"直线法 (180,000 − 30,000) ÷ 5 × 6/12。工作量法每件 3，实际产量不再折半。","en":"Prorate annual straight-line expense of 30,000. Multiply 8,000 actual units by $3 without another time adjustment.","fields":{"Straight-line":15000,"Units of production":24000},"caseId":"machine"},
    {"focus":"工作量法分录","ref":"5.1ab","prompt":"Prepare the adjusting entry at Dec 31 under units of production.","zh":"每件 (180,000 − 30,000) ÷ 50,000 = 3，乘实际 8,000 件。贷累计折旧。","en":"Multiply 8,000 by $3 and credit accumulated depreciation, leaving equipment at cost.","model":"Dr Depreciation Expense 24,000 / Cr Accumulated Depreciation 24,000","caseId":"machine"}
  ],
  'l8-accelerated': [
    {"focus":"折旧基数与半年折算","ref":"5.1cd","prompt":"Compute year-one depreciation under double-declining balance and sum-of-the-years’ digits, respectively.","zh":"双倍余额递减用 180,000 × 2/5 × 6/12。年数总和用 150,000 × 5/15 × 6/12。","en":"DDB starts with 180,000 at 40%. SYD applies 5/15 to 150,000. Prorate both for six months.","fields":{"Double-declining":36000,"Sum of digits":25000},"caseId":"machine"},
    {"focus":"双倍法的残值下限","ref":"5.1cd","prompt":"Prepare the Dec 31 entry under double-declining balance. Explain whether residual value is subtracted before applying the rate.","zh":"期初账面乘双倍直线率再折半。残值是下限，起算时不扣。","en":"Apply the double rate to carrying value before residual value, subject to the floor.","model":"Dr Depreciation Expense 36,000 / Cr Accumulated Depreciation 36,000. Apply 40% to opening cost for six months. Residual value is a floor.","caseId":"machine"}
  ],
  'l8-tax-depr': [
    {"focus":"计税基础和负债","ref":"4.B+","prompt":"A machine costs $200,000. First-year depreciation is $30,000 for reporting and $50,000 for tax. Assume a 25% rate, no other differences and future reversal. Determine the balances.","zh":"资产账面高于计税基础 20,000，未来可扣金额少，形成 5,000 递延税负债。","en":"Book value exceeds tax base by 20,000. Multiply this taxable difference by 25%.","fields":{"Carrying amount":170000,"Tax base":150000,"DTL":5000}},
    {"focus":"暂时性差异转回","ref":"4.B+","prompt":"Tax depreciation catches up in reverse and a taxable temporary difference falls from $20,000 to $8,000. At 25%, how much does the DTL decrease?","zh":"差异缩小 12,000，乘 25%。","en":"Multiply the decrease in the difference by the tax rate.","fields":{"Decrease":3000}}
  ],
  'l8-subsequent': [
    {"focus":"日常维护和生产改良","ref":"5.3a","prompt":"Jan 1. Pay cash for routine servicing of $2,000, ordinary repainting of $1,000 and an upgrade that increases output costing $15,000. Prepare one compound entry.","zh":"恢复原状的两项当期计费，提升产能的改良资本化。","en":"Expense the two routine items. Capitalize only the productivity enhancement.","model":"Dr Maintenance Expense 3,000 · Dr Equipment 15,000 / Cr Cash 18,000"},
    {"focus":"延长寿命","ref":"5.3a","prompt":"An overhaul extending useful life by three years is always routine maintenance.","zh":"延长受益期的合格后续支出应资本化。","en":"The extended benefit supports capitalization when recognition conditions hold.","options":["True","False"],"answer":1}
  ],
  'l8-impairment': [
    {"focus":"可收回金额的选择","ref":"4.B+","prompt":"Under the cost model, equipment has a carrying amount of $90,000. Fair value less costs of disposal is $63,000 and value in use is $75,000. Apply the higher amount as recoverable amount. Compute both figures.","zh":"先取两种回收途径的较高值，再与账面比较。减值损失计入当期损益。","en":"Take the higher recovery amount. Charge the 15,000 shortfall to profit or loss.","fields":{"Recoverable amount":75000,"Impairment loss":15000}},
    {"focus":"损失与资产净额","ref":"4.B","prompt":"A machine carried at cost less depreciation incurs an impairment loss. Where is the loss itself reported?","zh":"损失进损益，资产负债表反映减值后的账面金额。","en":"The loss enters profit. The balance sheet shows the reduced carrying amount.","options":["Income statement","Statement of cash flows as a payment","Share capital","AOCI"],"answer":0}
  ],
  'l8-disposal': [
    {"focus":"出售前补提及清账","ref":"5.3b","prompt":"On Jan 1, equipment cost $195,000 and accumulated depreciation was $15,000. Remaining life is five years and residual value $20,000. Use straight-line. On Oct 1 it is sold for $162,000 cash. Record depreciation through Sept 30 and the sale.","zh":"年折旧 32,000，九个月 24,000。出售时账面 156,000，收益 6,000。清掉原值与全部累计折旧。","en":"Nine months of 32,000 annual expense leaves 156,000 carrying value. Remove cost and all accumulated depreciation.","model":"Dr Depreciation Expense 24,000 / Cr Accumulated Depreciation 24,000\nDr Cash 162,000 · Dr Accumulated Depreciation 39,000 / Cr Equipment 195,000 · Cr Gain 6,000"},
    {"focus":"处置年度净影响","ref":"5.3c","prompt":"Maintenance of $3,000, depreciation of $24,000 and a sale gain of $6,000 occur this year. A $15,000 upgrade was capitalized and its depreciation is included above. Ignore tax. Compute the signed change in net income.","zh":"6,000 − 3,000 − 24,000。改良已资本化，不重复扣款。","en":"Subtract maintenance and depreciation from the gain. Do not charge the upgrade twice.","fields":{"Change in income":-21000}}
  ],
  'l8-revaluation': [
    {"focus":"首次重估的列报","ref":"4.17+","prompt":"Under the revaluation model, land rises from $70,000 to $88,000 on first revaluation. No prior loss exists. The increase is reported initially in _____.","zh":"首次向上重估无前期损失可转回，经 OCI 累计至重估盈余。","en":"With no prior loss to reverse, the increase goes through OCI to revaluation surplus.","options":["Net sales","Other comprehensive income","Retained earnings directly","Investing cash flow"],"answer":1},
    {"focus":"未变现重估","ref":"4.17+","prompt":"A first upward revaluation of land with no prior loss creates an operating cash inflow.","zh":"重估只是账面调整，没有收款。","en":"A revaluation changes the carrying value without a receipt.","options":["True","False"],"answer":1}
  ],
  'l8-estimates-age': [
    {"focus":"估计变更后的折旧基数","ref":"5.3b","prompt":"On Jan 1 a machine has cost $180,000 and accumulated depreciation $15,000. A $15,000 improvement is capitalized that day. Remaining life is revised to five years and residual value to $20,000. Compute prospective straight-line depreciation.","zh":"先取账面 165,000，加改良再减新残值，除以剩余五年。以前年度不重算。","en":"Use (165,000 + 15,000 − 20,000) ÷ 5. Leave prior depreciation intact.","fields":{"Revised annual depreciation":32000}},
    {"focus":"未来适用","ref":"5.3b","prompt":"A change in the estimated remaining life based on new information normally requires restating prior depreciation.","zh":"估计变更采用未来适用，错误更正另论。","en":"Apply new estimates prospectively.","options":["True","False"],"answer":1}
  ],
  'l9-goodwill': [
    {"focus":"可辨认净资产","ref":"1.1+","prompt":"A buyer pays $580,000 for 100% of a business. Identifiable assets at fair value total $710,000 and assumed liabilities $190,000. No other interests exist. Determine goodwill.","zh":"先算可辨认净资产 520,000，再用对价减净额。","en":"Subtract liabilities from identifiable assets before comparing the net amount with consideration.","fields":{"Goodwill":60000}},
    {"focus":"内部商誉","ref":"4.7+","prompt":"A firm’s internally generated reputation is automatically recognized as goodwill whenever sales increase.","zh":"内部积累的声誉不能凭销售增长单独确认商誉。","en":"Organic growth alone does not create recognized acquisition goodwill.","options":["True","False"],"answer":1}
  ],
  'l9-amortisation': [
    {"focus":"经济寿命与起算月份","ref":"5.1a+","prompt":"A $96,000 license is ready for use on April 1. Legal protection runs eight years, economic benefits four years. Use straight-line from April and zero residual value. Compute amortization through Dec 31.","zh":"经济寿命更短，96,000 ÷ 4 × 9/12。","en":"Use the shorter economic life of four years and nine months in service.","fields":{"Amortization":18000}},
    {"focus":"不确定寿命减值","ref":"4.I+","prompt":"Under a model requiring annual impairment tests for indefinite-lived intangibles, which treatment applies while life remains indefinite?","zh":"寿命不确定需持续复核与减值测试。","en":"Continue impairment testing and reassess the indefinite life.","options":["Amortize over one year","Test annually without routine amortization","Charge full cost immediately","Ignore impairment"],"answer":1}
  ],
  'l9-digital': [
    {"focus":"控制与市场价格","ref":"4.7+","prompt":"A quoted price for a public dataset alone proves that a company controls an identifiable intangible asset.","zh":"价格只说明计量线索。还要判断权利、控制与预期利益。","en":"A price does not establish control over benefits or the right to restrict access.","options":["True","False"],"answer":1},
    {"focus":"排他权证据","ref":"4.7+","prompt":"Which fact most directly supports control over a data license?","zh":"看能否获取利益并限制他人使用，仍须满足其他确认条件。","en":"Enforceable restrictions support control. Other recognition criteria still apply.","options":["High download volume","Large marketing budget","Enforceable exclusive access rights","A competitor’s valuation"],"answer":2}
  ],
  'l9-working-capital': [
    {"focus":"经营资产与负债的符号","ref":"1.1","prompt":"Net income was $74,000. Receivables rose $8,000, inventory fell $3,000 and trade payables fell $6,000. No other adjustments are required. Compute operating cash flow.","zh":"74,000 − 8,000 + 3,000 − 6,000。应收占用现金，存货下降释放现金，应付减少耗用现金。","en":"Subtract the receivables increase, add the inventory release and deduct the reduction of supplier credit.","fields":{"CFO":63000}},
    {"focus":"应付增加的影响","ref":"4.12","prompt":"Under the indirect method, an increase in operating payables is generally added to profit, all else equal.","zh":"已确认成本尚未付款，相比利润保留现金。","en":"Deferred payment preserves operating cash.","options":["True","False"],"answer":0}
  ],
  'l9-noncash': [
    {"focus":"处置损益与全额收款","ref":"5.3c+","prompt":"Net income of $50,000 includes depreciation of $12,000 and a machine disposal gain of $4,000. Cash proceeds were $21,000. No other changes occurred. Find the two cash flows.","zh":"间接法加回折旧、扣收益。投资流入填处置全款，不能只填收益。","en":"Add back depreciation and remove the gain from profit. Investing reports all proceeds.","fields":{"Operating cash flow":58000,"Investing inflow":21000}},
    {"focus":"非现金费用加回","ref":"4.12","prompt":"Depreciation added back in the indirect method is itself a cash receipt.","zh":"调回非现金费用只消除扣减影响。","en":"The adjustment reverses a noncash expense and creates no receipt.","options":["True","False"],"answer":1}
  ],
  'l9-direct': [
    {"focus":"客户收款和供应商付款","ref":"1.2","prompt":"Sales are $100,000 and cost of sales is $60,000. Receivables rose $9,000, inventory rose $4,000 and trade payables rose $7,000. No other flows exist. Compute direct-method operating amounts. Enter payments as a positive amount.","zh":"收款 100,000 − 9,000。采购 60,000 + 4,000，减应付增加得到付款 57,000。","en":"Collections equal sales less the receivables increase. Purchases equal cost plus inventory growth. Deduct the increase in payables.","fields":{"Customer receipts":91000,"Supplier payments":57000,"Net CFO":34000}},
    {"focus":"两种方法的净额","ref":"4.12","prompt":"For identical underlying transactions, changing from direct to indirect presentation changes net operating cash flow.","zh":"展示起点不同，经营净额相同。","en":"Both methods reconcile to the same operating total.","options":["True","False"],"answer":1}
  ],
  'l9-invest-finance': [
    {"focus":"非现金购置与分类","ref":"1.1+","prompt":"Shares issued for cash $70,000, equipment bought for cash $45,000, bank principal repaid $16,000, equipment acquired by signing a note $9,000. Report signed net flows.","zh":"发行减还本是筹资净流入。签票据取得设备无现金交换。","en":"Net share proceeds against debt repayment. Omit the noncash note acquisition.","fields":{"Investing":-45000,"Financing":54000}},
    {"focus":"筹资现金流","ref":"4.12+","prompt":"Which event normally creates a financing inflow?","zh":"发行债券获得债务资金。出售旧设备属投资流入。","en":"Bond issuance raises financing. Equipment sale is investing.","options":["Cash service revenue","Selling old machinery","Collecting a receivable","Issuing bonds for cash"],"answer":3}
  ],
  'l9-reconciliation': [
    {"focus":"期初至期末现金勾稽","ref":"1.1","prompt":"Beginning cash $18,000. Net income $30,000, depreciation $8,000, increase in receivables $5,000. Equipment purchases paid in cash $24,000 and new cash borrowings $10,000. No other changes. Reconcile cash.","zh":"30,000 + 8,000 − 5,000 得经营净额，再减设备款、加筹资，最后加期初现金。","en":"Compute operating cash first, subtract equipment and add borrowing. Only then add beginning cash.","fields":{"CFO":33000,"Net change":19000,"Ending cash":37000}},
    {"focus":"自由现金流与现金净变动","ref":"1.1","prompt":"Exhibit. CFO $42,000, investing outflow $55,000 entirely for equipment, financing inflow $20,000. Use CFO less capital spending for free cash flow. Compute both signed changes.","zh":"自由现金流 42,000 − 55,000。净变动还需加筹资 20,000。","en":"Subtract capital spending for FCF. Include financing only for the cash change.","fields":{"Free cash flow":-13000,"Net cash change":7000}}
  ],
  'l10-notes': [
    {"focus":"经营特征与附注验证","ref":"G.1","prompt":"Match profiles A and B to a grocery chain and an engineering contractor. Cite two indicators per match and name one note you would inspect. Rate your confidence from 1 to 5.","zh":"用经营逻辑解释两组数据，附注用来检验推断。评分反映确信程度，无固定分值。","en":"Connect both clues to the business model. Use the note to test the match. Confidence is personal.","model":"A fits groceries with fast collections and low margins. B fits contracting with slow collections and high receivables. Check revenue recognition or receivable aging. Give a confidence score.","caseId":"profiles"},
    {"focus":"八组企业配对与理由","ref":"G.2","prompt":"Match each business to one profile. For each match, cite one distinguishing financial clue, explain it and rate your confidence from 1 (low) to 5 (high). Start with any profile.","zh":"每个配对都要写出数据、业务原因和信心分。先锁定贷款、投资性房地产、飞机等特征，再用库存天数与人员费用区分其余公司。","en":"Give one data point, an operating reason and a confidence score per match. Start with distinctive asset classes, then use holding periods and staff costs.","model":"A grocery chain — fast cash sales and thin margins.\nB airline — aircraft and advance ticket balances.\nC software subscription firm — deferred fees with negligible stock.\nD property lessor — rental income on investment property.\nE jewelry store — inventory held for months at high margins.\nF consulting firm — labor costs and unbilled client work.\nG lender — loans and interest dominate.\nH manufacturer — production assets and work in process.","caseId":"matching"}
  ],
  'l10-comparison': [
    {"focus":"半年流量年化","ref":"G.4","prompt":"Company A reports annual revenue of $900 and average assets of $450. B reports six-month revenue of $600 and average assets of $500. Assume uniform sales. Compare asset turnover on an annual basis.","zh":"B 的半年收入乘二，平均资产不用乘二。先统一期间再比较。","en":"Annualize the six-month flow only. Do not double the average balance.","fields":{"A (times)":2,"B annualized (times)":2.4}},
    {"focus":"共同比分母","ref":"G.4","prompt":"A common-size balance sheet normally expresses inventory as a percentage of revenue.","zh":"共同比资产负债表以总资产为基数，利润表以收入为基数。","en":"Balance sheets use total assets. Income statements use revenue.","options":["True","False"],"answer":1}
  ],
  'l10-liquidity': [
    {"focus":"两种偿债口径","ref":"G.3","prompt":"Cash 45, short-term investments 15, net trade receivables 60, inventory 90, prepaid rent 30, current liabilities 150. Compute the current ratio and the quick ratio using the first three assets.","zh":"流动资产 240，速动资产 120。两项都除以 150，预付租金不算速动。","en":"Divide 240 and 120 by the same current liabilities. Exclude inventory and prepayments from quick assets.","fields":{"Current ratio":1.6,"Quick ratio":0.8}},
    {"focus":"到期时间与资产变现","ref":"G.3","prompt":"A current ratio above one by itself proves that every short-term obligation will be paid on time.","zh":"要考虑存货变现、应收回款与负债到期日。","en":"Asset liquidity and payment dates matter.","options":["True","False"],"answer":1}
  ],
  'l10-cycle': [
    {"focus":"回款周期的双重证据","ref":"G.3","prompt":"Which profile has the shorter collection period? Match it to a cash retailer or a project contractor and justify with a second indicator. Rate confidence from 1 to 5.","zh":"回款天数短与应收占比低互相印证。只凭净利率不能判断回款速度。","en":"Use the short collection period together with the small receivables balance.","model":"A collects in 4 days and fits the retailer. Its receivables are only 2% of assets. Include your confidence score.","caseId":"profiles"},
    {"focus":"天数计算的不同分母","ref":"G.4","prompt":"Annual sales are 730 and cost of sales 365. Receivables are 40 and inventory 35. Use these balances, 365 days and cost of sales for inventory. Find both periods.","zh":"应收按日均收入 2，存货按日均成本 1。","en":"Use daily sales of 2 for receivables and daily cost of 1 for inventory.","fields":{"Receivable days":20,"Inventory days":35}}
  ],
  'l10-solvency': [
    {"focus":"有息债务与利息保障","ref":"G.4","prompt":"Short-term debt 30, long-term debt 120, trade payables 40, total assets 500, net income 32, interest expense 8, income tax 8. Use interest-bearing debt. Compute the two ratios.","zh":"有息债务 150，不加应付账款。利息保障倍数 (32 + 8 + 8) ÷ 8。","en":"Exclude trade payables from debt. Reconstruct earnings before interest and tax, then divide by interest.","fields":{"Debt to assets (%)":30,"Interest coverage (times)":6}},
    {"focus":"保障倍数比较","ref":"G.3","prompt":"Which profile shows weaker interest coverage, all else equal?","zh":"分别为 0.8、2、3、4 倍。第一组经营成果不足以覆盖利息。","en":"Coverage is 0.8, 2, 3 and 4 times respectively. Only the first falls below one.","options":["EBIT 8 and interest 10","EBIT 20 and interest 10","EBIT 18 and interest 6","EBIT 12 and interest 3"],"answer":0}
  ],
  'l10-margins': [
    {"focus":"利润层级与共同分母","ref":"G.1","prompt":"Prepare common-size margins. Revenue 800, cost of sales 480, operating expenses excluding cost of sales 200, interest 20 and tax 25. No other items.","zh":"毛利 320、营业利润 120、净利润 75。每层均以收入 800 为分母。","en":"Use revenue for all three denominators. The successive subtotals are 320, 120 and 75.","fields":{"Gross margin (%)":40,"Operating margin (%)":15,"Net margin (%)":9.375}},
    {"focus":"同层级利润率比较","ref":"G.1","prompt":"A retailer has a 24% gross margin and a 2% net margin. A consultant has a 14% net margin. Which measure permits a direct comparison of bottom-line profitability?","zh":"同口径比较税后利润占收入的比例。","en":"Match the level of profit before comparing firms.","options":["Retail gross vs consulting net","Both net margins","Revenue alone","Both total assets"],"answer":1}
  ],
  'l10-dupont': [
    {"focus":"周转率弥补低利润率","ref":"G.4","prompt":"Two firms have identical equity multipliers of 2. Use the profiles to compute ROE under the three-factor DuPont model.","zh":"A 为 3% × 2.5 × 2。B 为 8% × 0.75 × 2。低利润率可由高周转弥补。","en":"Multiply margin, turnover and leverage. Faster asset use offsets the lower margin at A.","fields":{"ROE A (%)":15,"ROE B (%)":12},"caseId":"profiles"},
    {"focus":"权益乘数效应","ref":"G.4","prompt":"Holding margin and turnover constant, raising the equity multiplier from 1.5 to 2 increases positive ROE without improving operating efficiency.","zh":"杜邦分解中变化来自杠杆项。","en":"The leverage factor changes while operations stay fixed.","options":["True","False"],"answer":0}
  ],
  'l10-returns': [
    {"focus":"资产收益与投入资本","ref":"G.3","prompt":"An analyst claims that B must earn more per dollar of assets because its margin is higher. Evaluate the claim using both profiles. State why this comparison alone cannot establish ROIC.","zh":"净利率乘资产周转率得到 ROA。投入资本回报率还需要税后经营利润与投入资本。","en":"Multiply net margin by turnover. A higher margin alone cannot determine returns or substitute for operating profit.","model":"A earns 7.5% on assets versus 6% for B. ROIC requires after-tax operating profit and invested capital.","caseId":"profiles"},
    {"focus":"税后经营收益","ref":"G.4+","prompt":"Operating profit is $120, the tax rate 25% and average invested capital $600. Compute after-tax operating profit and ROIC.","zh":"120 × 75% = 90，除以投入资本 600。","en":"Apply the operating tax rate before dividing by invested capital.","fields":{"NOPAT":90,"ROIC (%)":15}}
  ]
};
