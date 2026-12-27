export const lectures10 = [
  {
    "id": "l10",
    "number": 10,
    "title": "年报解读与财务比率分析",
    "en": "Annual Reports and Financial Ratio Analysis",
    "description": "结合附注与管理层讨论，分析流动性、偿债能力、利润率与资产效率，用杜邦分解释读股东回报。",
    "descriptionEn": "Read notes and management commentary, analyse liquidity, coverage, margins and turnover, and explain equity returns through DuPont analysis.",
    "source": "Lecture 10.pdf",
    "pages": 68,
    "nodes": [
      {
        "id": "l10-notes",
        "title": "附注与管理层讨论",
        "en": "Footnotes and MD&A",
        "pages": [
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l1-annual-audit"
        ],
        "summary": "附注是财务报表的一部分，解释会计政策、估计及报表项目明细。",
        "explanation": [
          "附注是财务报表的一部分，解释会计政策、估计及报表项目明细。",
          "管理层讨论与分析（MD&A）从管理层角度解释业绩、风险与展望。阅读年报时应核对审计意见覆盖的范围。",
          "再把管理层解释与销售成本、存货变化对照。披露还涉及信息需求与竞争成本的权衡。"
        ],
        "rules": [
          "管理层讨论与分析（MD&A）从管理层角度解释业绩、风险与展望。阅读年报时应核对审计意见覆盖的范围。"
        ],
        "example": {
          "scenario": "两家公司毛利率差距扩大，一家公司在 MD&A 中归因于原料价格。",
          "steps": [
            "先查存货附注，看成本计量方法是否一致。",
            "再把管理层解释与销售成本、存货变化对照。披露还涉及信息需求与竞争成本的权衡。"
          ],
          "conclusion": "管理层讨论与分析（MD&A）从管理层角度解释业绩、风险与展望。阅读年报时应核对审计意见覆盖的范围。"
        },
        "pitfalls": [
          "再把管理层解释与销售成本、存货变化对照。披露还涉及信息需求与竞争成本的权衡。"
        ],
        "questions": [
          {
            "id": "l10-notes-q1",
            "hint": "管理层讨论与分析（MD&A）从管理层角度解释业绩、风险与展望。阅读年报时应核对审计意见覆盖的范围。",
            "explanations": [
              "折旧方法属于会计政策披露。",
              "正确。折旧方法属于会计政策披露。",
              "折旧方法属于会计政策披露。",
              "折旧方法属于会计政策披露。"
            ],
            "prompt": "Where would you check the depreciation method applied to equipment?",
            "zh": "从哪里查设备折旧方法？",
            "options": [
              "Cash flow totals",
              "Accounting policy notes",
              "Share price chart",
              "Dividend calendar"
            ],
            "answer": 1,
            "errorType": "概念与计算"
          },
          {
            "id": "l10-notes-q2",
            "hint": "管理层讨论与分析（MD&A）从管理层角度解释业绩、风险与展望。阅读年报时应核对审计意见覆盖的范围。",
            "explanations": [
              "正确。MD&A 提供管理层视角。",
              "MD&A 提供管理层视角。",
              "MD&A 提供管理层视角。",
              "MD&A 提供管理层视角。"
            ],
            "prompt": "Which section typically discusses management’s outlook for demand?",
            "zh": "哪一部分通常讨论管理层对需求的展望？",
            "options": [
              "MD&A",
              "Inventory count sheet",
              "Trial balance",
              "Journal entries"
            ],
            "answer": 0,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "Notes form part of the financial statements and explain accounting policies, estimates and line-item detail.",
          "explanation": [
            "Notes form part of the financial statements and explain accounting policies, estimates and line-item detail.",
            "MD&A presents management’s view of results, risks and outlook. Check the auditor’s report for the scope of the opinion.",
            "Compare the narrative with cost of sales and inventory movements. Disclosure balances user needs against competitive costs."
          ],
          "rules": [
            "MD&A presents management’s view of results, risks and outlook. Check the auditor’s report for the scope of the opinion."
          ],
          "example": {
            "scenario": "Two firms report diverging margins. One attributes the change to input prices in MD&A.",
            "steps": [
              "Check the inventory notes for differences in cost methods.",
              "Compare the narrative with cost of sales and inventory movements. Disclosure balances user needs against competitive costs."
            ],
            "conclusion": "MD&A presents management’s view of results, risks and outlook. Check the auditor’s report for the scope of the opinion."
          },
          "pitfalls": [
            "Compare the narrative with cost of sales and inventory movements. Disclosure balances user needs against competitive costs."
          ],
          "questions": [
            {
              "id": "l10-notes-q1",
              "hint": "MD&A presents management’s view of results, risks and outlook. Check the auditor’s report for the scope of the opinion.",
              "explanations": [
                "Depreciation methods are disclosed in accounting policies.",
                "Correct. Depreciation methods are disclosed in accounting policies.",
                "Depreciation methods are disclosed in accounting policies.",
                "Depreciation methods are disclosed in accounting policies."
              ]
            },
            {
              "id": "l10-notes-q2",
              "hint": "MD&A presents management’s view of results, risks and outlook. Check the auditor’s report for the scope of the opinion.",
              "explanations": [
                "Correct. MD&A provides management’s perspective.",
                "MD&A provides management’s perspective.",
                "MD&A provides management’s perspective.",
                "MD&A provides management’s perspective."
              ]
            }
          ]
        }
      },
      {
        "id": "l10-comparison",
        "title": "怎样选择可比的比率",
        "en": "Choosing comparable ratios",
        "pages": [
          26,
          27,
          28,
          29,
          30,
          31,
          32,
          33
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l1-report-users"
        ],
        "summary": "比率把不同规模企业的报表项目放在可比较的尺度上。",
        "explanation": [
          "比率把不同规模企业的报表项目放在可比较的尺度上。",
          "先确定问题和使用者，再统一分子、分母、期间与会计政策。历史趋势和同业横向比较回答不同问题。",
          "贷款人判断短期还款能力，还需查流动性及回款速度。"
        ],
        "rules": [
          "先确定问题和使用者，再统一分子、分母、期间与会计政策。历史趋势和同业横向比较回答不同问题。"
        ],
        "example": {
          "scenario": "甲公司销售额较大，乙公司净利润率较高。",
          "steps": [
            "评价每元销售带来多少利润，应比较同口径的净利润率。",
            "贷款人判断短期还款能力，还需查流动性及回款速度。"
          ],
          "conclusion": "先确定问题和使用者，再统一分子、分母、期间与会计政策。历史趋势和同业横向比较回答不同问题。"
        },
        "pitfalls": [
          "贷款人判断短期还款能力，还需查流动性及回款速度。"
        ],
        "questions": [
          {
            "id": "l10-comparison-q1",
            "hint": "先确定问题和使用者，再统一分子、分母、期间与会计政策。历史趋势和同业横向比较回答不同问题。",
            "explanations": [
              "统一口径的多年数据能显示方向。",
              "正确。统一口径的多年数据能显示方向。",
              "统一口径的多年数据能显示方向。",
              "统一口径的多年数据能显示方向。"
            ],
            "prompt": "Which comparison best isolates a trend within one company?",
            "zh": "哪种比较最能看出同一家企业的趋势？",
            "options": [
              "One year across industries",
              "Consistent ratios over several years",
              "Absolute profit across firms",
              "Current share counts"
            ],
            "answer": 1,
            "errorType": "概念与计算"
          },
          {
            "id": "l10-comparison-q2",
            "hint": "先确定问题和使用者，再统一分子、分母、期间与会计政策。历史趋势和同业横向比较回答不同问题。",
            "explanations": [
              "先统一公式再比较。",
              "先统一公式再比较。",
              "正确。先统一公式再比较。",
              "先统一公式再比较。"
            ],
            "prompt": "Two reports label a ratio ROIC but use different earnings measures. What should an analyst do first?",
            "zh": "两份报告的 ROIC 分子不同，应先做什么？",
            "options": [
              "Average both ratios",
              "Choose the higher value",
              "Align the definitions",
              "Ignore the denominator"
            ],
            "answer": 2,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "Ratios put amounts from firms of different sizes on a comparable scale.",
          "explanation": [
            "Ratios put amounts from firms of different sizes on a comparable scale.",
            "Choose the user and question, then align numerators, denominators, periods and accounting policies. Time trends and peer comparisons answer different questions.",
            "A lender assessing near-term payment capacity also examines liquidity and collection speed."
          ],
          "rules": [
            "Choose the user and question, then align numerators, denominators, periods and accounting policies. Time trends and peer comparisons answer different questions."
          ],
          "example": {
            "scenario": "Firm A has higher sales while firm B has a higher net margin.",
            "steps": [
              "To evaluate earnings per sales dollar, compare consistently defined net margins.",
              "A lender assessing near-term payment capacity also examines liquidity and collection speed."
            ],
            "conclusion": "Choose the user and question, then align numerators, denominators, periods and accounting policies. Time trends and peer comparisons answer different questions."
          },
          "pitfalls": [
            "A lender assessing near-term payment capacity also examines liquidity and collection speed."
          ],
          "questions": [
            {
              "id": "l10-comparison-q1",
              "hint": "Choose the user and question, then align numerators, denominators, periods and accounting policies. Time trends and peer comparisons answer different questions.",
              "explanations": [
                "A consistent multiyear series reveals direction.",
                "Correct. A consistent multiyear series reveals direction.",
                "A consistent multiyear series reveals direction.",
                "A consistent multiyear series reveals direction."
              ]
            },
            {
              "id": "l10-comparison-q2",
              "hint": "Choose the user and question, then align numerators, denominators, periods and accounting policies. Time trends and peer comparisons answer different questions.",
              "explanations": [
                "Align the formulas before comparing.",
                "Align the formulas before comparing.",
                "Correct. Align the formulas before comparing.",
                "Align the formulas before comparing."
              ]
            }
          ]
        }
      },
      {
        "id": "l10-liquidity",
        "title": "短期偿债：流动与速动比率",
        "en": "Current and quick ratios",
        "pages": [
          34,
          35,
          36,
          37,
          38,
          39
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l3-assets"
        ],
        "summary": "流动比率 = 流动资产 ÷ 流动负债。速动比率只把课件定义的可迅速变现资产放入分子。",
        "explanation": [
          "流动比率 = 流动资产 ÷ 流动负债。速动比率只把课件定义的可迅速变现资产放入分子。",
          "课件的速动资产包括现金及等价物、短期可交易证券和应收款。存货、预付款不计入。",
          "两者的差距提示还款能力依赖存货变现；应收账款的可收回性也需要检查。"
        ],
        "rules": [
          "课件的速动资产包括现金及等价物、短期可交易证券和应收款。存货、预付款不计入。"
        ],
        "example": {
          "scenario": "流动资产 150，其中现金 30、应收 50、存货 60、预付 10。流动负债 100。",
          "steps": [
            "流动比率 = 150 ÷ 100 = 1.50；速动比率 = 80 ÷ 100 = 0.80。",
            "两者的差距提示还款能力依赖存货变现；应收账款的可收回性也需要检查。"
          ],
          "conclusion": "课件的速动资产包括现金及等价物、短期可交易证券和应收款。存货、预付款不计入。"
        },
        "pitfalls": [
          "两者的差距提示还款能力依赖存货变现；应收账款的可收回性也需要检查。"
        ],
        "questions": [
          {
            "id": "l10-liquidity-q1",
            "hint": "课件的速动资产包括现金及等价物、短期可交易证券和应收款。存货、预付款不计入。",
            "explanations": [
              "(15 + 45) ÷ 50 = 1.2。",
              "(15 + 45) ÷ 50 = 1.2。",
              "正确。(15 + 45) ÷ 50 = 1.2。",
              "(15 + 45) ÷ 50 = 1.2。"
            ],
            "prompt": "Cash is 15, receivables 45, inventory 40 and current liabilities 50. What is the quick ratio?",
            "zh": "现金 15、应收 45、存货 40、流动负债 50，速动比率是多少？",
            "options": [
              "0.3",
              "0.9",
              "1.2",
              "2.0"
            ],
            "answer": 2,
            "errorType": "概念与计算"
          },
          {
            "id": "l10-liquidity-q2",
            "hint": "课件的速动资产包括现金及等价物、短期可交易证券和应收款。存货、预付款不计入。",
            "explanations": [
              "存货通常要先卖出才能变现。",
              "存货通常要先卖出才能变现。",
              "存货通常要先卖出才能变现。",
              "正确。存货通常要先卖出才能变现。"
            ],
            "prompt": "Which item raises the current ratio numerator but is excluded from quick assets?",
            "zh": "哪项属于流动资产但不属于速动资产？",
            "options": [
              "Cash",
              "Trade receivables",
              "Short-term marketable securities",
              "Inventory"
            ],
            "answer": 3,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "Current ratio = current assets / current liabilities. The quick ratio restricts the numerator to readily realisable assets.",
          "explanation": [
            "Current ratio = current assets / current liabilities. The quick ratio restricts the numerator to readily realisable assets.",
            "The slides include cash and equivalents, short-term marketable securities and receivables. Inventory and prepayments are excluded.",
            "The gap flags reliance on inventory conversion. Also examine receivables collectibility."
          ],
          "rules": [
            "The slides include cash and equivalents, short-term marketable securities and receivables. Inventory and prepayments are excluded."
          ],
          "example": {
            "scenario": "Current assets of 150 comprise cash 30, receivables 50, inventory 60 and prepayments 10. Current liabilities are 100.",
            "steps": [
              "Current ratio = 150 / 100 = 1.50. Quick ratio = 80 / 100 = 0.80.",
              "The gap flags reliance on inventory conversion. Also examine receivables collectibility."
            ],
            "conclusion": "The slides include cash and equivalents, short-term marketable securities and receivables. Inventory and prepayments are excluded."
          },
          "pitfalls": [
            "The gap flags reliance on inventory conversion. Also examine receivables collectibility."
          ],
          "questions": [
            {
              "id": "l10-liquidity-q1",
              "hint": "The slides include cash and equivalents, short-term marketable securities and receivables. Inventory and prepayments are excluded.",
              "explanations": [
                "(15 + 45) / 50 = 1.2.",
                "(15 + 45) / 50 = 1.2.",
                "Correct. (15 + 45) / 50 = 1.2.",
                "(15 + 45) / 50 = 1.2."
              ]
            },
            {
              "id": "l10-liquidity-q2",
              "hint": "The slides include cash and equivalents, short-term marketable securities and receivables. Inventory and prepayments are excluded.",
              "explanations": [
                "Inventory normally needs to be sold before it converts into cash.",
                "Inventory normally needs to be sold before it converts into cash.",
                "Inventory normally needs to be sold before it converts into cash.",
                "Correct. Inventory normally needs to be sold before it converts into cash."
              ]
            }
          ]
        }
      },
      {
        "id": "l10-cycle",
        "title": "周转天数与现金转换周期",
        "en": "Turnover days and the cash conversion cycle",
        "pages": [
          37,
          38,
          39,
          40,
          41
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l5-ccc"
        ],
        "summary": "现金转换周期 = 存货持有天数 + 应收款回收天数 − 应付款付款天数。",
        "explanation": [
          "现金转换周期 = 存货持有天数 + 应收款回收天数 − 应付款付款天数。",
          "按一年 365 天计算，周转天数等于 365 除以相应的年周转率。供应商给予的付款期能缩短企业需要垫资的时间。",
          "现金转换周期 = 75 − 25 = 50 天。延后付款缩短该周期，还应考虑折扣和供应关系。"
        ],
        "rules": [
          "按一年 365 天计算，周转天数等于 365 除以相应的年周转率。供应商给予的付款期能缩短企业需要垫资的时间。"
        ],
        "example": {
          "scenario": "一批货平均放 45 天，售出后 30 天收现，公司平均 25 天付款。",
          "steps": [
            "经营周期 = 45 + 30 = 75 天。",
            "现金转换周期 = 75 − 25 = 50 天。延后付款缩短该周期，还应考虑折扣和供应关系。"
          ],
          "conclusion": "按一年 365 天计算，周转天数等于 365 除以相应的年周转率。供应商给予的付款期能缩短企业需要垫资的时间。"
        },
        "pitfalls": [
          "现金转换周期 = 75 − 25 = 50 天。延后付款缩短该周期，还应考虑折扣和供应关系。"
        ],
        "questions": [
          {
            "id": "l10-cycle-q1",
            "hint": "按一年 365 天计算，周转天数等于 365 除以相应的年周转率。供应商给予的付款期能缩短企业需要垫资的时间。",
            "explanations": [
              "正确。60 + 25 − 40 = 45。",
              "60 + 25 − 40 = 45。",
              "60 + 25 − 40 = 45。",
              "60 + 25 − 40 = 45。"
            ],
            "prompt": "Inventory, receivable and payable days are 60, 25 and 40. What is the cash cycle?",
            "zh": "存货、应收、应付天数分别为 60、25、40，现金周期是多少天？",
            "options": [
              "45",
              "85",
              "125",
              "75"
            ],
            "answer": 0,
            "errorType": "概念与计算"
          },
          {
            "id": "l10-cycle-q2",
            "hint": "按一年 365 天计算，周转天数等于 365 除以相应的年周转率。供应商给予的付款期能缩短企业需要垫资的时间。",
            "explanations": [
              "365 ÷ 10 = 36.5 天。",
              "正确。365 ÷ 10 = 36.5 天。",
              "365 ÷ 10 = 36.5 天。",
              "365 ÷ 10 = 36.5 天。"
            ],
            "prompt": "At annual receivables turnover of 10, average collection days on a 365-day basis are approximately what?",
            "zh": "应收账款年周转 10 次，按 365 天计算平均回款天数是多少？",
            "options": [
              "10",
              "36.5",
              "365",
              "3.65"
            ],
            "answer": 1,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "Cash conversion cycle = inventory days + collection days − payable days.",
          "explanation": [
            "Cash conversion cycle = inventory days + collection days − payable days.",
            "On a 365-day basis, days equal 365 divided by annual turnover. Supplier credit reduces the time the firm finances the cycle.",
            "Cash cycle = 75 − 25 = 50 days. Slower payment shortens the cycle but can affect discounts and supplier relationships."
          ],
          "rules": [
            "On a 365-day basis, days equal 365 divided by annual turnover. Supplier credit reduces the time the firm finances the cycle."
          ],
          "example": {
            "scenario": "Goods are held for 45 days, customers pay 30 days after sale and suppliers are paid in 25 days.",
            "steps": [
              "Operating cycle = 45 + 30 = 75 days.",
              "Cash cycle = 75 − 25 = 50 days. Slower payment shortens the cycle but can affect discounts and supplier relationships."
            ],
            "conclusion": "On a 365-day basis, days equal 365 divided by annual turnover. Supplier credit reduces the time the firm finances the cycle."
          },
          "pitfalls": [
            "Cash cycle = 75 − 25 = 50 days. Slower payment shortens the cycle but can affect discounts and supplier relationships."
          ],
          "questions": [
            {
              "id": "l10-cycle-q1",
              "hint": "On a 365-day basis, days equal 365 divided by annual turnover. Supplier credit reduces the time the firm finances the cycle.",
              "explanations": [
                "Correct. 60 + 25 − 40 = 45.",
                "60 + 25 − 40 = 45.",
                "60 + 25 − 40 = 45.",
                "60 + 25 − 40 = 45."
              ]
            },
            {
              "id": "l10-cycle-q2",
              "hint": "On a 365-day basis, days equal 365 divided by annual turnover. Supplier credit reduces the time the firm finances the cycle.",
              "explanations": [
                "365 / 10 = 36.5 days.",
                "Correct. 365 / 10 = 36.5 days.",
                "365 / 10 = 36.5 days.",
                "365 / 10 = 36.5 days."
              ]
            }
          ]
        }
      },
      {
        "id": "l10-solvency",
        "title": "杠杆与偿债覆盖率",
        "en": "Leverage and debt coverage",
        "pages": [
          42,
          43,
          44,
          45,
          46,
          47,
          48
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l7-interest-accrual"
        ],
        "summary": "负债／权益、负债／资产、资产／权益从不同角度反映资本结构。比较时先核对 debt 的定义。",
        "explanation": [
          "负债／权益、负债／资产、资产／权益从不同角度反映资本结构。比较时先核对 debt 的定义。",
          "利息保障倍数用 EBIT ÷ 利息费用。课件主例中的偿债覆盖率用 EBIT ÷（利息费用 + 到期本金）。",
          "计入本金后的覆盖率 = 120 ÷ 60 = 2 倍。银行与制造业的杠杆需要分别放回行业背景解释。"
        ],
        "rules": [
          "利息保障倍数用 EBIT ÷ 利息费用。课件主例中的偿债覆盖率用 EBIT ÷（利息费用 + 到期本金）。"
        ],
        "example": {
          "scenario": "企业 EBIT 为 120，本期利息 20，应还本金 40。",
          "steps": [
            "利息保障倍数 = 120 ÷ 20 = 6 倍。",
            "计入本金后的覆盖率 = 120 ÷ 60 = 2 倍。银行与制造业的杠杆需要分别放回行业背景解释。"
          ],
          "conclusion": "利息保障倍数用 EBIT ÷ 利息费用。课件主例中的偿债覆盖率用 EBIT ÷（利息费用 + 到期本金）。"
        },
        "pitfalls": [
          "计入本金后的覆盖率 = 120 ÷ 60 = 2 倍。银行与制造业的杠杆需要分别放回行业背景解释。"
        ],
        "questions": [
          {
            "id": "l10-solvency-q1",
            "hint": "利息保障倍数用 EBIT ÷ 利息费用。课件主例中的偿债覆盖率用 EBIT ÷（利息费用 + 到期本金）。",
            "explanations": [
              "90 ÷ (10 + 20) = 3。",
              "90 ÷ (10 + 20) = 3。",
              "正确。90 ÷ (10 + 20) = 3。",
              "90 ÷ (10 + 20) = 3。"
            ],
            "prompt": "EBIT is 90, interest 10 and principal due 20. Using the lecture’s EBIT-based DSCR, what is coverage?",
            "zh": "EBIT 为 90、利息 10、到期本金 20，课件 EBIT 口径的偿债覆盖率是多少？",
            "options": [
              "9",
              "4.5",
              "3",
              "0.33"
            ],
            "answer": 2,
            "errorType": "概念与计算"
          },
          {
            "id": "l10-solvency-q2",
            "hint": "利息保障倍数用 EBIT ÷ 利息费用。课件主例中的偿债覆盖率用 EBIT ÷（利息费用 + 到期本金）。",
            "explanations": [
              "利息保障倍数 = EBIT ÷ 利息费用。",
              "利息保障倍数 = EBIT ÷ 利息费用。",
              "利息保障倍数 = EBIT ÷ 利息费用。",
              "正确。利息保障倍数 = EBIT ÷ 利息费用。"
            ],
            "prompt": "Which ratio isolates the ability of EBIT to cover interest expense?",
            "zh": "哪个指标专门衡量 EBIT 对利息费用的保障？",
            "options": [
              "Current ratio",
              "Asset turnover",
              "Gross margin",
              "Times interest earned"
            ],
            "answer": 3,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "Debt/equity, debt/assets and assets/equity describe different aspects of financing. Verify what debt includes before comparing.",
          "explanation": [
            "Debt/equity, debt/assets and assets/equity describe different aspects of financing. Verify what debt includes before comparing.",
            "Interest coverage uses EBIT / interest expense. The main slide example uses EBIT / (interest expense + principal due) for debt-service coverage.",
            "Including principal gives 120 / 60 = 2 times. Interpret bank and manufacturer leverage against their respective industries."
          ],
          "rules": [
            "Interest coverage uses EBIT / interest expense. The main slide example uses EBIT / (interest expense + principal due) for debt-service coverage."
          ],
          "example": {
            "scenario": "EBIT is 120, interest is 20 and scheduled principal repayment is 40.",
            "steps": [
              "Interest coverage = 120 / 20 = 6 times.",
              "Including principal gives 120 / 60 = 2 times. Interpret bank and manufacturer leverage against their respective industries."
            ],
            "conclusion": "Interest coverage uses EBIT / interest expense. The main slide example uses EBIT / (interest expense + principal due) for debt-service coverage."
          },
          "pitfalls": [
            "Including principal gives 120 / 60 = 2 times. Interpret bank and manufacturer leverage against their respective industries."
          ],
          "questions": [
            {
              "id": "l10-solvency-q1",
              "hint": "Interest coverage uses EBIT / interest expense. The main slide example uses EBIT / (interest expense + principal due) for debt-service coverage.",
              "explanations": [
                "90 / (10 + 20) = 3.",
                "90 / (10 + 20) = 3.",
                "Correct. 90 / (10 + 20) = 3.",
                "90 / (10 + 20) = 3."
              ]
            },
            {
              "id": "l10-solvency-q2",
              "hint": "Interest coverage uses EBIT / interest expense. The main slide example uses EBIT / (interest expense + principal due) for debt-service coverage.",
              "explanations": [
                "Times interest earned = EBIT / interest expense.",
                "Times interest earned = EBIT / interest expense.",
                "Times interest earned = EBIT / interest expense.",
                "Correct. Times interest earned = EBIT / interest expense."
              ]
            }
          ]
        }
      },
      {
        "id": "l10-margins",
        "title": "毛利率、营业利润率与净利率",
        "en": "Three levels of profit margin",
        "pages": [
          49,
          50,
          51,
          52,
          53
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l3-profit-ladder"
        ],
        "summary": "三种利润率均以销售收入为分母。分子依次是毛利、营业利润、净利润。",
        "explanation": [
          "三种利润率均以销售收入为分母。分子依次是毛利、营业利润、净利润。",
          "从毛利到营业利润可以观察经营费用影响；从营业利润到净利润还要考虑利息、税及其他项目。",
          "净利率 = 45 ÷ 500 = 9%。判断哪一层下滑时，要保持收入分母一致。"
        ],
        "rules": [
          "从毛利到营业利润可以观察经营费用影响；从营业利润到净利润还要考虑利息、税及其他项目。"
        ],
        "example": {
          "scenario": "销售收入 500，销售成本 300，其他经营费用 125，净利润 45。",
          "steps": [
            "毛利率 = 200 ÷ 500 = 40%；营业利润率 = 75 ÷ 500 = 15%。",
            "净利率 = 45 ÷ 500 = 9%。判断哪一层下滑时，要保持收入分母一致。"
          ],
          "conclusion": "从毛利到营业利润可以观察经营费用影响；从营业利润到净利润还要考虑利息、税及其他项目。"
        },
        "pitfalls": [
          "净利率 = 45 ÷ 500 = 9%。判断哪一层下滑时，要保持收入分母一致。"
        ],
        "questions": [
          {
            "id": "l10-margins-q1",
            "hint": "从毛利到营业利润可以观察经营费用影响；从营业利润到净利润还要考虑利息、税及其他项目。",
            "explanations": [
              "(400 − 240 − 100) ÷ 400 = 15%。",
              "正确。(400 − 240 − 100) ÷ 400 = 15%。",
              "(400 − 240 − 100) ÷ 400 = 15%。",
              "(400 − 240 − 100) ÷ 400 = 15%。"
            ],
            "prompt": "Sales are 400, cost of sales 240 and other operating expenses 100. What is operating margin?",
            "zh": "收入 400、销售成本 240、其他经营费用 100，营业利润率是多少？",
            "options": [
              "40%",
              "15%",
              "25%",
              "60%"
            ],
            "answer": 1,
            "errorType": "概念与计算"
          },
          {
            "id": "l10-margins-q2",
            "hint": "从毛利到营业利润可以观察经营费用影响；从营业利润到净利润还要考虑利息、税及其他项目。",
            "explanations": [
              "正确。销售管理费用占比上升会压低营业利润率。",
              "销售管理费用占比上升会压低营业利润率。",
              "销售管理费用占比上升会压低营业利润率。",
              "销售管理费用占比上升会压低营业利润率。"
            ],
            "prompt": "Gross margin is stable but operating margin falls. Which change most directly explains the gap?",
            "zh": "毛利率稳定而营业利润率下降，哪项最能解释差距？",
            "options": [
              "Higher SG&A relative to sales",
              "Higher tax rate only",
              "Higher dividends",
              "New share issue"
            ],
            "answer": 0,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "All three margins use sales as denominator, with gross profit, operating profit and net income as the respective numerators.",
          "explanation": [
            "All three margins use sales as denominator, with gross profit, operating profit and net income as the respective numerators.",
            "Moving from gross to operating profit highlights operating expenses. Interest, tax and other items affect the bridge to net income.",
            "Net margin = 45 / 500 = 9%. Hold the sales denominator constant to locate deterioration."
          ],
          "rules": [
            "Moving from gross to operating profit highlights operating expenses. Interest, tax and other items affect the bridge to net income."
          ],
          "example": {
            "scenario": "Sales are 500, cost of sales 300, other operating expenses 125 and net income 45.",
            "steps": [
              "Gross margin = 200 / 500 = 40%. Operating margin = 75 / 500 = 15%.",
              "Net margin = 45 / 500 = 9%. Hold the sales denominator constant to locate deterioration."
            ],
            "conclusion": "Moving from gross to operating profit highlights operating expenses. Interest, tax and other items affect the bridge to net income."
          },
          "pitfalls": [
            "Net margin = 45 / 500 = 9%. Hold the sales denominator constant to locate deterioration."
          ],
          "questions": [
            {
              "id": "l10-margins-q1",
              "hint": "Moving from gross to operating profit highlights operating expenses. Interest, tax and other items affect the bridge to net income.",
              "explanations": [
                "(400 − 240 − 100) / 400 = 15%.",
                "Correct. (400 − 240 − 100) / 400 = 15%.",
                "(400 − 240 − 100) / 400 = 15%.",
                "(400 − 240 − 100) / 400 = 15%."
              ]
            },
            {
              "id": "l10-margins-q2",
              "hint": "Moving from gross to operating profit highlights operating expenses. Interest, tax and other items affect the bridge to net income.",
              "explanations": [
                "Correct. Higher SG&A per sales dollar reduces operating margin.",
                "Higher SG&A per sales dollar reduces operating margin.",
                "Higher SG&A per sales dollar reduces operating margin.",
                "Higher SG&A per sales dollar reduces operating margin."
              ]
            }
          ]
        }
      },
      {
        "id": "l10-dupont",
        "title": "资产周转率与杜邦分解",
        "en": "Asset turnover and DuPont analysis",
        "pages": [
          54,
          55,
          56,
          57,
          58,
          59,
          60,
          61,
          62,
          63
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l10-margins"
        ],
        "summary": "资产周转率 = 销售收入 ÷ 总资产，表示每元资产创造多少收入。ROA 和 ROE 分别衡量资产和权益对应的回报。",
        "explanation": [
          "资产周转率 = 销售收入 ÷ 总资产，表示每元资产创造多少收入。ROA 和 ROE 分别衡量资产和权益对应的回报。",
          "按净利润口径，ROA = 净利率 × 资产周转率；ROE = ROA × 权益乘数（资产／权益）。各步需保持资产与权益取数口径一致。",
          "权益乘数为 2，ROE = 24%。与净利润 24 ÷ 权益 100 勾稽。"
        ],
        "rules": [
          "按净利润口径，ROA = 净利率 × 资产周转率；ROE = ROA × 权益乘数（资产／权益）。各步需保持资产与权益取数口径一致。"
        ],
        "example": {
          "scenario": "净利润 24、销售收入 300、总资产 200、权益 100。",
          "steps": [
            "净利率 8%，周转率 1.5 次，ROA = 12%。",
            "权益乘数为 2，ROE = 24%。与净利润 24 ÷ 权益 100 勾稽。"
          ],
          "conclusion": "按净利润口径，ROA = 净利率 × 资产周转率；ROE = ROA × 权益乘数（资产／权益）。各步需保持资产与权益取数口径一致。"
        },
        "pitfalls": [
          "权益乘数为 2，ROE = 24%。与净利润 24 ÷ 权益 100 勾稽。"
        ],
        "questions": [
          {
            "id": "l10-dupont-q1",
            "hint": "按净利润口径，ROA = 净利率 × 资产周转率；ROE = ROA × 权益乘数（资产／权益）。各步需保持资产与权益取数口径一致。",
            "explanations": [
              "5% × 2 × 1.5 = 15%。",
              "5% × 2 × 1.5 = 15%。",
              "正确。5% × 2 × 1.5 = 15%。",
              "5% × 2 × 1.5 = 15%。"
            ],
            "prompt": "Margin is 5%, turnover 2 and the equity multiplier 1.5. What is ROE?",
            "zh": "净利率 5%，周转率 2，权益乘数 1.5，ROE 是多少？",
            "options": [
              "5%",
              "10%",
              "15%",
              "30%"
            ],
            "answer": 2,
            "errorType": "概念与计算"
          },
          {
            "id": "l10-dupont-q2",
            "hint": "按净利润口径，ROA = 净利率 × 资产周转率；ROE = ROA × 权益乘数（资产／权益）。各步需保持资产与权益取数口径一致。",
            "explanations": [
              "第三项因子是权益乘数。",
              "第三项因子是权益乘数。",
              "第三项因子是权益乘数。",
              "正确。第三项因子是权益乘数。"
            ],
            "prompt": "With net margin and turnover unchanged, what directly raises DuPont ROE?",
            "zh": "净利率与周转率不变，哪一项直接提高杜邦 ROE？",
            "options": [
              "Lower sales",
              "Lower asset turnover",
              "Higher tax expense alone",
              "Higher assets-to-equity ratio"
            ],
            "answer": 3,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "Asset turnover equals sales / assets, showing sales per unit of assets. ROA and ROE measure returns relative to assets and equity.",
          "explanation": [
            "Asset turnover equals sales / assets, showing sales per unit of assets. ROA and ROE measure returns relative to assets and equity.",
            "On a net-income basis, ROA = net margin × asset turnover. ROE = ROA × the equity multiplier (assets/equity). Use consistent balances throughout.",
            "The equity multiplier is 2, so ROE is 24%, matching 24 / 100."
          ],
          "rules": [
            "On a net-income basis, ROA = net margin × asset turnover. ROE = ROA × the equity multiplier (assets/equity). Use consistent balances throughout."
          ],
          "example": {
            "scenario": "Net income is 24, sales 300, assets 200 and equity 100.",
            "steps": [
              "Net margin is 8%, turnover is 1.5 times and ROA is 12%.",
              "The equity multiplier is 2, so ROE is 24%, matching 24 / 100."
            ],
            "conclusion": "On a net-income basis, ROA = net margin × asset turnover. ROE = ROA × the equity multiplier (assets/equity). Use consistent balances throughout."
          },
          "pitfalls": [
            "The equity multiplier is 2, so ROE is 24%, matching 24 / 100."
          ],
          "questions": [
            {
              "id": "l10-dupont-q1",
              "hint": "On a net-income basis, ROA = net margin × asset turnover. ROE = ROA × the equity multiplier (assets/equity). Use consistent balances throughout.",
              "explanations": [
                "5% × 2 × 1.5 = 15%.",
                "5% × 2 × 1.5 = 15%.",
                "Correct. 5% × 2 × 1.5 = 15%.",
                "5% × 2 × 1.5 = 15%."
              ]
            },
            {
              "id": "l10-dupont-q2",
              "hint": "On a net-income basis, ROA = net margin × asset turnover. ROE = ROA × the equity multiplier (assets/equity). Use consistent balances throughout.",
              "explanations": [
                "The third factor is the equity multiplier.",
                "The third factor is the equity multiplier.",
                "The third factor is the equity multiplier.",
                "Correct. The third factor is the equity multiplier."
              ]
            }
          ]
        }
      },
      {
        "id": "l10-returns",
        "title": "ROIC、替代利润口径与案例判断",
        "en": "ROIC, alternative earnings and case interpretation",
        "pages": [
          59,
          60,
          61,
          62,
          63,
          64,
          65,
          66,
          67,
          68
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l10-dupont"
        ],
        "summary": "课件先以净利润 ÷（权益 + 有息债务）计算 ROIC，再展示用税后经营利润 NOPAT 作分子的替代版本。",
        "explanation": [
          "课件先以净利润 ÷（权益 + 有息债务）计算 ROIC，再展示用税后经营利润 NOPAT 作分子的替代版本。",
          "在课件简化例中，EBIT = 净利润 + 利息 + 所得税费用，EBITDA 再加折旧和摊销，NOPAT = EBIT × (1 − 税率)。",
          "分析未知行业公司时，把回报率与利润率、周转及资产构成一起核对，并说明判断依据与置信度。"
        ],
        "rules": [
          "在课件简化例中，EBIT = 净利润 + 利息 + 所得税费用，EBITDA 再加折旧和摊销，NOPAT = EBIT × (1 − 税率)。"
        ],
        "example": {
          "scenario": "EBIT 80，税率 25%，折旧摊销 12，权益和有息债务合计 400。",
          "steps": [
            "EBITDA = 92；NOPAT = 60，用 NOPAT 的 ROIC = 60 ÷ 400 = 15%。",
            "分析未知行业公司时，把回报率与利润率、周转及资产构成一起核对，并说明判断依据与置信度。"
          ],
          "conclusion": "在课件简化例中，EBIT = 净利润 + 利息 + 所得税费用，EBITDA 再加折旧和摊销，NOPAT = EBIT × (1 − 税率)。"
        },
        "pitfalls": [
          "分析未知行业公司时，把回报率与利润率、周转及资产构成一起核对，并说明判断依据与置信度。"
        ],
        "questions": [
          {
            "id": "l10-returns-q1",
            "hint": "在课件简化例中，EBIT = 净利润 + 利息 + 所得税费用，EBITDA 再加折旧和摊销，NOPAT = EBIT × (1 − 税率)。",
            "explanations": [
              "正确。100 × 80% ÷ 500 = 16%。",
              "100 × 80% ÷ 500 = 16%。",
              "100 × 80% ÷ 500 = 16%。",
              "100 × 80% ÷ 500 = 16%。"
            ],
            "prompt": "EBIT is 100 and the tax rate is 20%. Capital is 500. What is NOPAT-based ROIC?",
            "zh": "EBIT 100，税率 20%，投入资本 500，NOPAT 口径的 ROIC 是多少？",
            "options": [
              "16%",
              "20%",
              "25%",
              "80%"
            ],
            "answer": 0,
            "errorType": "概念与计算"
          },
          {
            "id": "l10-returns-q2",
            "hint": "在课件简化例中，EBIT = 净利润 + 利息 + 所得税费用，EBITDA 再加折旧和摊销，NOPAT = EBIT × (1 − 税率)。",
            "explanations": [
              "加回折旧和摊销。",
              "正确。加回折旧和摊销。",
              "加回折旧和摊销。",
              "加回折旧和摊销。"
            ],
            "prompt": "Which adjustment converts EBIT to EBITDA?",
            "zh": "由 EBIT 得到 EBITDA 应做什么调整？",
            "options": [
              "Subtract cash taxes",
              "Add depreciation and amortisation",
              "Add principal repayments",
              "Subtract dividends"
            ],
            "answer": 1,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "The lecture first computes ROIC as net income / (equity + interest-bearing debt), then illustrates an alternative using NOPAT.",
          "explanation": [
            "The lecture first computes ROIC as net income / (equity + interest-bearing debt), then illustrates an alternative using NOPAT.",
            "In the simplified slide example, EBIT = net income + interest + tax expense. Add depreciation and amortisation for EBITDA. NOPAT = EBIT × (1 − tax rate).",
            "When matching anonymised companies to industries, cross-check returns with margins, turnover and asset composition, then explain the evidence and confidence level."
          ],
          "rules": [
            "In the simplified slide example, EBIT = net income + interest + tax expense. Add depreciation and amortisation for EBITDA. NOPAT = EBIT × (1 − tax rate)."
          ],
          "example": {
            "scenario": "EBIT is 80, tax rate 25%, D&A 12 and invested capital 400.",
            "steps": [
              "EBITDA is 92. NOPAT is 60 and NOPAT-based ROIC = 60 / 400 = 15%.",
              "When matching anonymised companies to industries, cross-check returns with margins, turnover and asset composition, then explain the evidence and confidence level."
            ],
            "conclusion": "In the simplified slide example, EBIT = net income + interest + tax expense. Add depreciation and amortisation for EBITDA. NOPAT = EBIT × (1 − tax rate)."
          },
          "pitfalls": [
            "When matching anonymised companies to industries, cross-check returns with margins, turnover and asset composition, then explain the evidence and confidence level."
          ],
          "questions": [
            {
              "id": "l10-returns-q1",
              "hint": "In the simplified slide example, EBIT = net income + interest + tax expense. Add depreciation and amortisation for EBITDA. NOPAT = EBIT × (1 − tax rate).",
              "explanations": [
                "Correct. 100 × 80% / 500 = 16%.",
                "100 × 80% / 500 = 16%.",
                "100 × 80% / 500 = 16%.",
                "100 × 80% / 500 = 16%."
              ]
            },
            {
              "id": "l10-returns-q2",
              "hint": "In the simplified slide example, EBIT = net income + interest + tax expense. Add depreciation and amortisation for EBITDA. NOPAT = EBIT × (1 − tax rate).",
              "explanations": [
                "Add depreciation and amortisation.",
                "Correct. Add depreciation and amortisation.",
                "Add depreciation and amortisation.",
                "Add depreciation and amortisation."
              ]
            }
          ]
        }
      },
      {
        "id": "l10-match",
        "pages": [
          66,
          67,
          68
        ],
        "title": "从财务特征识别企业",
        "en": "Matching firms to financial profiles",
        "lab": null,
        "related": [],
        "prerequisites": [
          "l10-dupont"
        ],
        "summary": "行业判断要把资产结构、周转速度和利润来源连起来。",
        "explanation": [
          "先找最有辨识度的资产，再用另一张表验证。每个配对写下两项证据、替代解释和 1 至 5 分的信心。"
        ],
        "rules": [],
        "example": {
          "scenario": "甲存货周转 12 天、净利率 2%，乙租金收入占 93%。",
          "steps": [
            "甲更像高频零售，乙更像物业出租。",
            "再查甲的收款天数和乙的投资性房地产占比。"
          ],
          "conclusion": "用杜邦分解检验低利润率能否靠周转弥补。"
        },
        "pitfalls": [
          "只看利润率无法锁定行业。"
        ],
        "english": {
          "summary": "Link asset composition, turnover and sources of income.",
          "explanation": [
            "Start with a distinctive asset and cross-check a second statement. Record evidence, an alternative and confidence from 1 to 5."
          ],
          "rules": [],
          "example": {
            "scenario": "A holds stock for 12 days at a 2% net margin. B earns 93% of revenue from rent.",
            "steps": [
              "A resembles a fast-moving retailer and B a property lessor.",
              "Check collection days at A and investment property at B."
            ],
            "conclusion": "Test whether turnover offsets thin margins using DuPont."
          },
          "pitfalls": [
            "Margin alone cannot identify an industry."
          ]
        }
      }
    ]
  }
];
