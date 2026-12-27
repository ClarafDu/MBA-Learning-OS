export const lectures11 = [
  {
    "id": "l11",
    "number": 11,
    "title": "读懂 3M 年报与金融投资",
    "en": "Reading the 3M Annual Report and Accounting for Investments",
    "description": "从年报结构进入合并资产负债表，比较债券、交易性股票和权益法，再核对应收与存货。",
    "descriptionEn": "Navigate a consolidated balance sheet, compare debt and equity investments, then examine receivables and inventories.",
    "source": "Lecture 11.pdf",
    "pages": 100,
    "nodes": [
      {
        "id": "l11-report",
        "pages": [
          4,
          5,
          8,
          10,
          11,
          16,
          22,
          24,
          26,
          28,
          30,
          32,
          40,
          42
        ],
        "title": "从股东信读到审计报告",
        "en": "Navigating an annual report",
        "lab": null,
        "related": [],
        "prerequisites": [
          "l10-notes"
        ],
        "summary": "用管理层的说法提出问题，再去报表和附注找证据。",
        "explanation": [
          "先核对财年和报告范围。股东信概括战略，分部信息拆分业务，风险因素说明不确定性，MD&A 解释变化，附注交代政策和估计。"
        ],
        "rules": [],
        "example": {
          "scenario": "股东信说销售增长来自销量。",
          "steps": [
            "在 MD&A 区分销量、价格和汇率影响。",
            "到分部附注对照各业务的销售增长。"
          ],
          "conclusion": "审计意见针对报表，不能保证管理层的预测。"
        },
        "pitfalls": [
          "年报发布日期与资产负债表日可能不同。"
        ],
        "english": {
          "summary": "Turn management claims into questions and test them against statements and notes.",
          "explanation": [
            "Check fiscal dates and scope. The letter outlines strategy, segments separate businesses, risk factors flag uncertainty, MD&A explains changes and notes document estimates."
          ],
          "rules": [],
          "example": {
            "scenario": "The letter credits sales growth to volume.",
            "steps": [
              "Separate volume, price and currency in MD&A.",
              "Compare segment growth in the notes."
            ],
            "conclusion": "The audit opinion covers statements and cannot guarantee forecasts."
          },
          "pitfalls": [
            "Publication and reporting dates may differ."
          ]
        }
      },
      {
        "id": "l11-balance",
        "pages": [
          44,
          46,
          47,
          49,
          50,
          51,
          52,
          53
        ],
        "title": "读懂 3M 合并资产负债表",
        "en": "Reading a consolidated balance sheet",
        "lab": null,
        "related": [],
        "prerequisites": [
          "l3-statements"
        ],
        "summary": "先看主体、日期和单位，再比较两年的余额。",
        "explanation": [
          "合并报表把母公司和受控制子公司视作一个经济整体，抵销集团内部往来。按项目名称区分流动与非流动，不靠行次猜。"
        ],
        "rules": [],
        "example": {
          "scenario": "母公司应收 80，其中子公司欠 20。子公司另有外部应收 15。",
          "steps": [
            "先加总 80 + 15 = 95。",
            "抵销内部 20，合并应收为 75。"
          ],
          "conclusion": "集团只能向外部客户收回 75。"
        },
        "pitfalls": [
          "两个时点的余额差额不等于期间销售额。"
        ],
        "english": {
          "summary": "Identify entity, date and units before comparing balances.",
          "explanation": [
            "Consolidation combines a parent and controlled subsidiaries and eliminates internal balances. Read classifications from captions."
          ],
          "rules": [],
          "example": {
            "scenario": "Parent receivables of 80 include 20 due from a subsidiary with 15 external receivables.",
            "steps": [
              "Combine 80 and 15 to get 95.",
              "Eliminate 20 internally to leave 75."
            ],
            "conclusion": "External customers owe the group 75."
          },
          "pitfalls": [
            "A change in balances is not period sales."
          ]
        }
      },
      {
        "id": "l11-cash",
        "pages": [
          54,
          55,
          56,
          57,
          80,
          81,
          82,
          83,
          93,
          94
        ],
        "title": "现金等价物与其他流动资产",
        "en": "Cash equivalents and other current assets",
        "lab": null,
        "related": [],
        "prerequisites": [
          "l3-assets"
        ],
        "summary": "把能随时支付的资金和需要等待变现的资产分开。",
        "explanation": [
          "现金等价物通常要求购入时距到期不超过三个月，能迅速换成已知金额且价值变动风险很小。其他流动资产要查附注明细。"
        ],
        "rules": [],
        "example": {
          "scenario": "年末有现金 60、符合条件的两个月国库券 15、预付保险 8。",
          "steps": [
            "现金及等价物为 75。",
            "三项流动资产合计 83。"
          ],
          "conclusion": "预付款换来未来服务，不能直接还债。"
        },
        "pitfalls": [
          "不要只看报表日剩余期限。"
        ],
        "english": {
          "summary": "Separate funds available for payment from assets requiring conversion.",
          "explanation": [
            "Cash equivalents generally mature within three months of acquisition, convert readily into known cash and carry insignificant value risk. Inspect other current assets in the notes."
          ],
          "rules": [],
          "example": {
            "scenario": "At year-end cash is 60, qualifying two-month bills 15 and prepaid insurance 8.",
            "steps": [
              "Cash and equivalents total 75.",
              "All three current assets total 83."
            ],
            "conclusion": "Prepayments buy services and cannot directly settle debt."
          },
          "pitfalls": [
            "Measure maturity from acquisition."
          ]
        }
      },
      {
        "id": "l11-bonds",
        "pages": [
          59,
          60,
          61,
          63,
          64,
          65,
          66,
          67,
          96,
          97
        ],
        "title": "债券与实际利率法",
        "en": "Bonds and effective interest",
        "lab": null,
        "related": [],
        "prerequisites": [
          "l1-bond-pricing"
        ],
        "summary": "买债券时，收到的票息和利润表中的利息收入可能不同。",
        "explanation": [
          "课件中面值 100,000 的五年债券票息率 7%，市场收益率 9%，折价买入。持有至到期按摊余成本计量时，折价随利息逐期摊回。"
        ],
        "rules": [],
        "example": {
          "scenario": "按课件近似买价 92,221，年末收息。忽略减值。",
          "steps": [
            "现金票息 100,000 × 7% = 7,000。实际利息约 92,221 × 9% = 8,300。",
            "借现金 7,000、债权投资约 1,300，贷利息收入约 8,300。"
          ],
          "conclusion": "期末账面额约 93,521，逐步靠近面值。"
        },
        "pitfalls": [
          "下一年用更新后的期初账面额乘实际利率。"
        ],
        "english": {
          "summary": "A bond investor can earn interest income different from the coupon received.",
          "explanation": [
            "The five-year example pays 7% on 100,000 while the market yields 9%. The investor buys at a discount and amortizes it into interest income."
          ],
          "rules": [],
          "example": {
            "scenario": "Use the approximate price of 92,221 and annual coupons. Ignore impairment.",
            "steps": [
              "Cash is 7,000. Effective income is about 8,300.",
              "Debit cash 7,000 and investment about 1,300. Credit interest income about 8,300."
            ],
            "conclusion": "Closing cost is about 93,521 and approaches par."
          },
          "pitfalls": [
            "Apply the yield to the updated opening balance each year."
          ]
        }
      },
      {
        "id": "l11-fair",
        "pages": [
          58,
          59,
          60,
          73,
          74,
          75,
          76,
          79,
          96,
          97
        ],
        "title": "债券公允价值变动去哪里",
        "en": "Debt investments and OCI",
        "lab": null,
        "related": [],
        "prerequisites": [
          "l11-bonds"
        ],
        "summary": "先确定计量类别，再决定市价变化进入净利润还是其他综合收益。",
        "explanation": [
          "在美国准则的债券例子中，交易类变动进损益，可供出售类非信用变动进 OCI，持有至到期类按摊余成本。IFRS 下债务工具还要看业务模式与合同现金流特征。"
        ],
        "rules": [],
        "example": {
          "scenario": "债券初始成本 100，期末摊余成本 102，市价 108。假设期初无估值差额，无信用损失。",
          "steps": [
            "若为可供出售债券，期末列示 108。",
            "估值调整 108 − 102 = 6，记入 OCI。"
          ],
          "conclusion": "利息收入单独进损益。"
        },
        "pitfalls": [
          "不能将 108 − 100 全部算成公允价值调整。"
        ],
        "english": {
          "summary": "Classification determines whether market changes enter profit or OCI.",
          "explanation": [
            "For US debt securities, trading marks enter earnings, noncredit AFS marks enter OCI and HTM uses amortized cost. Under IFRS assess business model and contractual cash flows."
          ],
          "rules": [],
          "example": {
            "scenario": "A debt security starts at 100. Closing amortized cost is 102 and fair value 108. No opening adjustment or credit loss.",
            "steps": [
              "An AFS debt security is shown at 108.",
              "The fair value adjustment of 6 enters OCI."
            ],
            "conclusion": "Interest income separately enters earnings."
          },
          "pitfalls": [
            "Using original cost would count amortization twice."
          ]
        }
      },
      {
        "id": "l11-trading",
        "pages": [
          73,
          74,
          75,
          98,
          99,
          100
        ],
        "title": "交易性股票的股利与市价",
        "en": "Trading equity investments",
        "lab": null,
        "related": [],
        "prerequisites": [
          "l7-oci"
        ],
        "summary": "短期交易持股要分开跟踪股利、股票市价和现金。",
        "explanation": [
          "按公允价值计入损益的普通股票，普通现金股利和未实现价格变化都影响当期利润。没有重大影响时不按持股比例分享被投资方净利润。"
        ],
        "rules": [],
        "example": {
          "scenario": "年初现金买股 100，收到股利 6，年底市价 96。忽略税费。",
          "steps": [
            "股利收入 6 减市价损失 4，净利润增加 2。",
            "现金减少 94，股票资产增加 96，总资产净增 2。"
          ],
          "conclusion": "资产净增与利润对权益的影响一致。"
        },
        "pitfalls": [
          "只看年末跌价会漏掉股利。"
        ],
        "english": {
          "summary": "Track dividends, market changes and cash separately.",
          "explanation": [
            "For trading shares ordinary dividends and unrealized price changes affect earnings. Do not add a share of the issuer’s earnings."
          ],
          "rules": [],
          "example": {
            "scenario": "Buy for 100, receive 6 in dividends and close at 96. Ignore taxes and fees.",
            "steps": [
              "Dividend income of 6 less a loss of 4 adds 2 to profit.",
              "Cash falls 94 and shares rise 96. Assets rise 2."
            ],
            "conclusion": "The net asset change agrees with the earnings effect."
          },
          "pitfalls": [
            "Include dividends even when the share price falls."
          ]
        }
      },
      {
        "id": "l11-equity",
        "pages": [
          73,
          74,
          98,
          99,
          100
        ],
        "title": "重大影响与权益法",
        "en": "Significant influence and the equity method",
        "lab": null,
        "related": [],
        "prerequisites": [
          "l11-trading"
        ],
        "summary": "权益法下，确认投资收益和收到现金发生在不同环节。",
        "explanation": [
          "先判断是否具有重大影响。简化情形下，按持股比例确认利润份额并增加投资，收到股利时将部分投资余额转成现金。"
        ],
        "rules": [],
        "example": {
          "scenario": "投资成本 100，持股 30%，被投资方当年赚 40，本公司收到股利 5。",
          "steps": [
            "借长期股权投资 12，贷投资收益 12。",
            "借现金 5，贷投资 5。期末投资为 107。"
          ],
          "conclusion": "利润确认一次，收股利不再确认第二次。"
        },
        "pitfalls": [
          "题目若给的是已收到的股利，不要再乘持股比例。"
        ],
        "english": {
          "summary": "Under the equity method earnings and distributions are separate events.",
          "explanation": [
            "Establish significant influence. In a simple case the investor increases the investment for its share of earnings and reduces it for dividends received."
          ],
          "rules": [],
          "example": {
            "scenario": "Cost is 100 for 30%. The investee earns 40 and the investor receives 5.",
            "steps": [
              "Debit investment 12 and credit equity income 12.",
              "Debit cash 5 and credit investment 5. Closing investment is 107."
            ],
            "conclusion": "Distributions do not create a second income item."
          },
          "pitfalls": [
            "Do not multiply investor receipts by ownership again."
          ]
        }
      },
      {
        "id": "l11-receivables",
        "pages": [
          84,
          85,
          86
        ],
        "title": "从应收净额还原坏账准备率",
        "en": "Receivables and allowance ratios",
        "lab": null,
        "related": [],
        "prerequisites": [
          "l4-receivable-days"
        ],
        "summary": "资产负债表上的应收净额已经扣掉了预计无法收回的部分。",
        "explanation": [
          "先将备抵加回净额，再用备抵除以总额。结合账龄、客户结构和核销情况检查准备率变化。"
        ],
        "rules": [],
        "example": {
          "scenario": "3M 例中，2022 年净额 4,532，备抵 174。",
          "steps": [
            "总额 4,532 + 174 = 4,706。",
            "174 ÷ 4,706 约为 3.70%，用展示数计算与讲义末位略有差别。"
          ],
          "conclusion": "比上年的约 3.9% 低，原因仍需核查。"
        },
        "pitfalls": [
          "准备率下降不一定说明客户信用改善。"
        ],
        "english": {
          "summary": "Net receivables already exclude estimated losses.",
          "explanation": [
            "Add the allowance back before calculating its percentage of gross balances. Check aging, customer mix and write-offs."
          ],
          "rules": [],
          "example": {
            "scenario": "In the 2022 example net receivables are 4,532 and the allowance is 174.",
            "steps": [
              "Gross receivables equal 4,706.",
              "174 divided by 4,706 rounds to 3.70% using displayed amounts."
            ],
            "conclusion": "This is below roughly 3.9% a year earlier. Investigate why."
          },
          "pitfalls": [
            "A smaller allowance ratio alone does not establish better credit."
          ]
        }
      },
      {
        "id": "l11-inventory",
        "pages": [
          87,
          88,
          89,
          90,
          91,
          92
        ],
        "title": "存货跌价与估值政策",
        "en": "Inventory valuation and write-downs",
        "lab": null,
        "related": [],
        "prerequisites": [
          "l5-write-down"
        ],
        "summary": "阅读存货附注时，先确认计价政策，再判断账面成本能否收回。",
        "explanation": [
          "在成本与可变现净值孰低的情形下，先估计售价，再扣完工和销售所需成本。比较企业毛利率时要留意跌价损失的列报。"
        ],
        "rules": [],
        "example": {
          "scenario": "课件示例成本 1,000，预计售价 880，后续成本 50。",
          "steps": [
            "可变现净值 880 − 50 = 830。",
            "借存货跌价损失 170，贷存货或跌价准备 170。"
          ],
          "conclusion": "期末存货净额 830。"
        },
        "pitfalls": [
          "只用售价和成本比较会少记损失。"
        ],
        "english": {
          "summary": "Identify the cost policy before assessing recoverability.",
          "explanation": [
            "Where lower of cost and NRV applies, deduct completion and selling costs from expected price. Check where losses enter margins."
          ],
          "rules": [],
          "example": {
            "scenario": "Cost is 1,000, expected price 880 and remaining costs 50.",
            "steps": [
              "NRV is 880 less 50, or 830.",
              "Debit loss 170 and credit inventory or its allowance 170."
            ],
            "conclusion": "Inventory closes at 830."
          },
          "pitfalls": [
            "Selling price alone understates the loss."
          ]
        }
      }
    ]
  }
];
