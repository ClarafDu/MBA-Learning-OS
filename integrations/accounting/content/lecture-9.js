export const lectures9 = [
  {
    "id": "l9",
    "number": 9,
    "title": "无形资产与现金流量表",
    "en": "Intangible Assets and Cash Flows",
    "description": "从商誉、摊销与数字资产出发，用直接法和间接法把净利润与现金收支连起来。",
    "descriptionEn": "Study goodwill, amortisation and digital assets, then reconcile income and cash using both cash flow methods.",
    "source": "Lecture 9.pdf",
    "pages": 104,
    "nodes": [
      {
        "id": "l9-goodwill",
        "title": "购买商誉与可辨认资产",
        "en": "Purchased goodwill",
        "pages": [
          5,
          6,
          7,
          8,
          9,
          10
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l2-equation-entity"
        ],
        "summary": "购买可辨认的专利或许可权时，直接归属的注册费等计入取得成本。",
        "explanation": [
          "购买可辨认的专利或许可权时，直接归属的注册费等计入取得成本。",
          "在简单的全资收购中，商誉等于购买对价减去可辨认净资产的公允价值。",
          "商誉 = 150 − 130 = 20。内部培养的声誉不能按此公式自行入账。"
        ],
        "rules": [
          "在简单的全资收购中，商誉等于购买对价减去可辨认净资产的公允价值。"
        ],
        "example": {
          "scenario": "收购价 150，可辨认资产公允价值 180，承担负债 50。",
          "steps": [
            "净资产 = 180 − 50 = 130。",
            "商誉 = 150 − 130 = 20。内部培养的声誉不能按此公式自行入账。"
          ],
          "conclusion": "在简单的全资收购中，商誉等于购买对价减去可辨认净资产的公允价值。"
        },
        "pitfalls": [
          "商誉 = 150 − 130 = 20。内部培养的声誉不能按此公式自行入账。"
        ],
        "questions": [
          {
            "id": "l9-goodwill-q1",
            "hint": "在简单的全资收购中，商誉等于购买对价减去可辨认净资产的公允价值。",
            "explanations": [
              "正确。200 − 155 = 45。",
              "200 − 155 = 45。",
              "200 − 155 = 45。",
              "200 − 155 = 45。"
            ],
            "prompt": "A buyer pays 200 for a whole business with identifiable net assets worth 155. What goodwill arises?",
            "zh": "收购价 200，可辨认净资产公允价值 155，商誉是多少？",
            "options": [
              "45",
              "155",
              "200",
              "355"
            ],
            "answer": 0,
            "errorType": "概念与计算"
          },
          {
            "id": "l9-goodwill-q2",
            "hint": "在简单的全资收购中，商誉等于购买对价减去可辨认净资产的公允价值。",
            "explanations": [
              "注册费直接归属于取得专利。",
              "正确。注册费直接归属于取得专利。",
              "注册费直接归属于取得专利。",
              "注册费直接归属于取得专利。"
            ],
            "prompt": "Which amount belongs in the initial cost of a purchased patent?",
            "zh": "哪项支出计入外购专利的初始成本？",
            "options": [
              "Annual advertising",
              "Direct registration fee",
              "Annual sales commissions",
              "Dividend paid"
            ],
            "answer": 1,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "Direct acquisition costs such as registration fees form part of the cost of a purchased identifiable right.",
          "explanation": [
            "Direct acquisition costs such as registration fees form part of the cost of a purchased identifiable right.",
            "For a simple acquisition of 100% of a business, goodwill equals consideration less fair value of identifiable net assets.",
            "Goodwill = 150 − 130 = 20. Internally developed reputation does not create purchased goodwill."
          ],
          "rules": [
            "For a simple acquisition of 100% of a business, goodwill equals consideration less fair value of identifiable net assets."
          ],
          "example": {
            "scenario": "Price is 150, identifiable assets have fair value 180 and liabilities assumed are 50.",
            "steps": [
              "Net identifiable assets = 180 − 50 = 130.",
              "Goodwill = 150 − 130 = 20. Internally developed reputation does not create purchased goodwill."
            ],
            "conclusion": "For a simple acquisition of 100% of a business, goodwill equals consideration less fair value of identifiable net assets."
          },
          "pitfalls": [
            "Goodwill = 150 − 130 = 20. Internally developed reputation does not create purchased goodwill."
          ],
          "questions": [
            {
              "id": "l9-goodwill-q1",
              "hint": "For a simple acquisition of 100% of a business, goodwill equals consideration less fair value of identifiable net assets.",
              "explanations": [
                "Correct. 200 − 155 = 45.",
                "200 − 155 = 45.",
                "200 − 155 = 45.",
                "200 − 155 = 45."
              ]
            },
            {
              "id": "l9-goodwill-q2",
              "hint": "For a simple acquisition of 100% of a business, goodwill equals consideration less fair value of identifiable net assets.",
              "explanations": [
                "The registration fee is directly attributable to acquiring the patent.",
                "Correct. The registration fee is directly attributable to acquiring the patent.",
                "The registration fee is directly attributable to acquiring the patent.",
                "The registration fee is directly attributable to acquiring the patent."
              ]
            }
          ]
        }
      },
      {
        "id": "l9-amortisation",
        "title": "有限寿命、摊销与减值",
        "en": "Useful life, amortisation and impairment",
        "pages": [
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l8-matching"
        ],
        "summary": "有限寿命无形资产从可供使用时开始摊销，方法应反映经济利益消耗方式。",
        "explanation": [
          "有限寿命无形资产从可供使用时开始摊销，方法应反映经济利益消耗方式。",
          "若消耗模式不能可靠确定，通常采用直线法。使用寿命不确定的无形资产按课件模型每年测试减值。",
          "完整使用两年后，若无减值，账面价值为 36。"
        ],
        "rules": [
          "若消耗模式不能可靠确定，通常采用直线法。使用寿命不确定的无形资产按课件模型每年测试减值。"
        ],
        "example": {
          "scenario": "许可证成本 60，残值为零，可用 5 年。",
          "steps": [
            "直线法每年摊销 60 ÷ 5 = 12。",
            "完整使用两年后，若无减值，账面价值为 36。"
          ],
          "conclusion": "若消耗模式不能可靠确定，通常采用直线法。使用寿命不确定的无形资产按课件模型每年测试减值。"
        },
        "pitfalls": [
          "完整使用两年后，若无减值，账面价值为 36。"
        ],
        "questions": [
          {
            "id": "l9-amortisation-q1",
            "hint": "若消耗模式不能可靠确定，通常采用直线法。使用寿命不确定的无形资产按课件模型每年测试减值。",
            "explanations": [
              "48 ÷ 6 = 8。",
              "正确。48 ÷ 6 = 8。",
              "48 ÷ 6 = 8。",
              "48 ÷ 6 = 8。"
            ],
            "prompt": "A finite-life licence costs 48, has no residual value and lasts six years. Find annual straight-line expense.",
            "zh": "许可证成本 48，残值为零，寿命 6 年。直线法年摊销是多少？",
            "options": [
              "6",
              "8",
              "42",
              "48"
            ],
            "answer": 1,
            "errorType": "概念与计算"
          },
          {
            "id": "l9-amortisation-q2",
            "hint": "若消耗模式不能可靠确定，通常采用直线法。使用寿命不确定的无形资产按课件模型每年测试减值。",
            "explanations": [
              "寿命不确定时不按固定年限摊销，须测试减值。",
              "寿命不确定时不按固定年限摊销，须测试减值。",
              "正确。寿命不确定时不按固定年限摊销，须测试减值。",
              "寿命不确定时不按固定年限摊销，须测试减值。"
            ],
            "prompt": "Which treatment fits an indefinite-life trademark in the lecture model?",
            "zh": "按课件模型，使用寿命不确定的商标如何后续处理？",
            "options": [
              "Amortise over ten years",
              "Expense immediately",
              "Annual impairment test",
              "Record goodwill"
            ],
            "answer": 2,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "Amortise a finite-life intangible when available for use, following its expected consumption pattern.",
          "explanation": [
            "Amortise a finite-life intangible when available for use, following its expected consumption pattern.",
            "Use straight-line when the pattern cannot be reliably determined. The lecture model tests indefinite-life intangibles annually for impairment.",
            "After two full years the carrying amount is 36 before impairment."
          ],
          "rules": [
            "Use straight-line when the pattern cannot be reliably determined. The lecture model tests indefinite-life intangibles annually for impairment."
          ],
          "example": {
            "scenario": "A licence costs 60, has zero residual value and lasts five years.",
            "steps": [
              "Annual straight-line amortisation is 60 / 5 = 12.",
              "After two full years the carrying amount is 36 before impairment."
            ],
            "conclusion": "Use straight-line when the pattern cannot be reliably determined. The lecture model tests indefinite-life intangibles annually for impairment."
          },
          "pitfalls": [
            "After two full years the carrying amount is 36 before impairment."
          ],
          "questions": [
            {
              "id": "l9-amortisation-q1",
              "hint": "Use straight-line when the pattern cannot be reliably determined. The lecture model tests indefinite-life intangibles annually for impairment.",
              "explanations": [
                "48 ÷ 6 = 8.",
                "Correct. 48 ÷ 6 = 8.",
                "48 ÷ 6 = 8.",
                "48 ÷ 6 = 8."
              ]
            },
            {
              "id": "l9-amortisation-q2",
              "hint": "Use straight-line when the pattern cannot be reliably determined. The lecture model tests indefinite-life intangibles annually for impairment.",
              "explanations": [
                "Test annually for impairment instead of scheduling amortisation.",
                "Test annually for impairment instead of scheduling amortisation.",
                "Correct. Test annually for impairment instead of scheduling amortisation.",
                "Test annually for impairment instead of scheduling amortisation."
              ]
            }
          ]
        }
      },
      {
        "id": "l9-digital",
        "title": "加密资产与数据资源",
        "en": "Crypto assets and data resources",
        "pages": [
          19,
          20,
          21,
          22,
          23,
          24,
          25,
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
          "l9-amortisation"
        ],
        "summary": "读数字资产案例时，先辨认资产用途、适用准则和报告期间。",
        "explanation": [
          "读数字资产案例时，先辨认资产用途、适用准则和报告期间。",
          "课件比较美国旧减值模型与新规则：符合新规则范围的加密资产按公允价值计量，变动进入净利润。",
          "中国课件案例中的数据资源还要看用途与确认条件，可涉及存货、无形资产或开发支出。"
        ],
        "rules": [
          "课件比较美国旧减值模型与新规则：符合新规则范围的加密资产按公允价值计量，变动进入净利润。"
        ],
        "example": {
          "scenario": "某项适用新规则的加密资产账面值 70，期末公允价值 85，期间未出售。",
          "steps": [
            "本期确认公允价值收益 15，没有相应收现。",
            "中国课件案例中的数据资源还要看用途与确认条件，可涉及存货、无形资产或开发支出。"
          ],
          "conclusion": "课件比较美国旧减值模型与新规则：符合新规则范围的加密资产按公允价值计量，变动进入净利润。"
        },
        "pitfalls": [
          "中国课件案例中的数据资源还要看用途与确认条件，可涉及存货、无形资产或开发支出。"
        ],
        "questions": [
          {
            "id": "l9-digital-q1",
            "hint": "课件比较美国旧减值模型与新规则：符合新规则范围的加密资产按公允价值计量，变动进入净利润。",
            "explanations": [
              "100 − 90 = 10。",
              "100 − 90 = 10。",
              "100 − 90 = 10。",
              "正确。100 − 90 = 10。"
            ],
            "prompt": "An in-scope crypto asset rises from 90 to 100 under fair value through earnings. What is the gain?",
            "zh": "适用公允价值变动计入损益的加密资产从 90 涨到 100，收益是多少？",
            "options": [
              "0",
              "90",
              "100",
              "10"
            ],
            "answer": 3,
            "errorType": "概念与计算"
          },
          {
            "id": "l9-digital-q2",
            "hint": "课件比较美国旧减值模型与新规则：符合新规则范围的加密资产按公允价值计量，变动进入净利润。",
            "explanations": [
              "日常持有以供销售的产品符合存货用途。",
              "正确。日常持有以供销售的产品符合存货用途。",
              "日常持有以供销售的产品符合存货用途。",
              "日常持有以供销售的产品符合存货用途。"
            ],
            "prompt": "Qualifying data products are held for sale in ordinary business. Which category fits?",
            "zh": "符合确认条件且在日常经营中持有待售的数据产品如何分类？",
            "options": [
              "Goodwill",
              "Inventory",
              "Treasury shares",
              "Tax payable"
            ],
            "answer": 1,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "Read a digital asset case by identifying the asset’s use, reporting framework and period.",
          "explanation": [
            "Read a digital asset case by identifying the asset’s use, reporting framework and period.",
            "The lecture contrasts the historical US impairment model with fair value through earnings for crypto assets within the new rule’s scope.",
            "For the Chinese data-resource cases, use and recognition criteria determine presentation as inventory, intangible assets or development expenditure."
          ],
          "rules": [
            "The lecture contrasts the historical US impairment model with fair value through earnings for crypto assets within the new rule’s scope."
          ],
          "example": {
            "scenario": "An in-scope crypto asset starts at 70 and closes at fair value 85 without a sale.",
            "steps": [
              "Recognise a gain of 15 with no related cash receipt.",
              "For the Chinese data-resource cases, use and recognition criteria determine presentation as inventory, intangible assets or development expenditure."
            ],
            "conclusion": "The lecture contrasts the historical US impairment model with fair value through earnings for crypto assets within the new rule’s scope."
          },
          "pitfalls": [
            "For the Chinese data-resource cases, use and recognition criteria determine presentation as inventory, intangible assets or development expenditure."
          ],
          "questions": [
            {
              "id": "l9-digital-q1",
              "hint": "The lecture contrasts the historical US impairment model with fair value through earnings for crypto assets within the new rule’s scope.",
              "explanations": [
                "100 − 90 = 10.",
                "100 − 90 = 10.",
                "100 − 90 = 10.",
                "Correct. 100 − 90 = 10."
              ]
            },
            {
              "id": "l9-digital-q2",
              "hint": "The lecture contrasts the historical US impairment model with fair value through earnings for crypto assets within the new rule’s scope.",
              "explanations": [
                "Products held for ordinary sale fit inventory.",
                "Correct. Products held for ordinary sale fit inventory.",
                "Products held for ordinary sale fit inventory.",
                "Products held for ordinary sale fit inventory."
              ]
            }
          ]
        }
      },
      {
        "id": "l9-working-capital",
        "title": "从净利润到经营现金流：营运资金",
        "en": "Operating working capital and CFO",
        "pages": [
          35,
          36,
          37,
          38,
          39,
          40,
          41,
          42,
          43,
          44,
          45,
          46,
          47,
          48,
          49,
          50,
          51,
          52,
          53,
          54,
          55,
          56,
          57,
          58,
          59,
          60
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l3-cash-profit"
        ],
        "summary": "间接法以净利润为起点，把已计入利润但尚未收付的经营项目调回到现金口径。",
        "explanation": [
          "间接法以净利润为起点，把已计入利润但尚未收付的经营项目调回到现金口径。",
          "经营性应收、存货或预付增加通常扣除；经营性应付、预收或应计负债增加通常加回。",
          "经营现金流 = 100 − 18 + 7 = 89。借款要按筹资活动另行分析。"
        ],
        "rules": [
          "经营性应收、存货或预付增加通常扣除；经营性应付、预收或应计负债增加通常加回。"
        ],
        "example": {
          "scenario": "净利润 100，应收增加 18，应付供应商款增加 7，无其他调整。",
          "steps": [
            "赊销尚未收现，减去 18；采购款尚未付出，加回 7。",
            "经营现金流 = 100 − 18 + 7 = 89。借款要按筹资活动另行分析。"
          ],
          "conclusion": "经营性应收、存货或预付增加通常扣除；经营性应付、预收或应计负债增加通常加回。"
        },
        "pitfalls": [
          "经营现金流 = 100 − 18 + 7 = 89。借款要按筹资活动另行分析。"
        ],
        "questions": [
          {
            "id": "l9-working-capital-q1",
            "hint": "经营性应收、存货或预付增加通常扣除；经营性应付、预收或应计负债增加通常加回。",
            "explanations": [
              "50 − 8 = 42。",
              "50 − 8 = 42。",
              "正确。50 − 8 = 42。",
              "50 − 8 = 42。"
            ],
            "prompt": "Profit is 50 and inventory rises 8 with all purchases paid. With no other adjustments, what is CFO?",
            "zh": "净利润 50，存货增加 8，全部采购均付现。无其他调整时经营现金流是多少？",
            "options": [
              "58",
              "50",
              "42",
              "8"
            ],
            "answer": 2,
            "errorType": "概念与计算"
          },
          {
            "id": "l9-working-capital-q2",
            "hint": "经营性应收、存货或预付增加通常扣除；经营性应付、预收或应计负债增加通常加回。",
            "explanations": [
              "正确。收回以前的应收款会增加经营现金流。",
              "收回以前的应收款会增加经营现金流。",
              "收回以前的应收款会增加经营现金流。",
              "收回以前的应收款会增加经营现金流。"
            ],
            "prompt": "Trade receivables fall by 6 solely through collections. What is the indirect adjustment?",
            "zh": "因收款导致应收账款减少 6，间接法如何调整？",
            "options": [
              "Add 6",
              "Subtract 6",
              "Add 12",
              "No adjustment"
            ],
            "answer": 0,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "The indirect method starts with net income and adjusts operating accruals to a cash basis.",
          "explanation": [
            "The indirect method starts with net income and adjusts operating accruals to a cash basis.",
            "Generally subtract increases in operating receivables, inventory and prepayments; add increases in operating payables, advances and accruals.",
            "CFO = 100 − 18 + 7 = 89. Analyse loan financing separately."
          ],
          "rules": [
            "Generally subtract increases in operating receivables, inventory and prepayments; add increases in operating payables, advances and accruals."
          ],
          "example": {
            "scenario": "Net income is 100, trade receivables rise 18 and supplier payables rise 7, with no other adjustments.",
            "steps": [
              "Subtract 18 for uncollected sales and add 7 for unpaid purchases.",
              "CFO = 100 − 18 + 7 = 89. Analyse loan financing separately."
            ],
            "conclusion": "Generally subtract increases in operating receivables, inventory and prepayments; add increases in operating payables, advances and accruals."
          },
          "pitfalls": [
            "CFO = 100 − 18 + 7 = 89. Analyse loan financing separately."
          ],
          "questions": [
            {
              "id": "l9-working-capital-q1",
              "hint": "Generally subtract increases in operating receivables, inventory and prepayments; add increases in operating payables, advances and accruals.",
              "explanations": [
                "50 − 8 = 42.",
                "50 − 8 = 42.",
                "Correct. 50 − 8 = 42.",
                "50 − 8 = 42."
              ]
            },
            {
              "id": "l9-working-capital-q2",
              "hint": "Generally subtract increases in operating receivables, inventory and prepayments; add increases in operating payables, advances and accruals.",
              "explanations": [
                "Correct. Collections of prior receivables increase operating cash flow.",
                "Collections of prior receivables increase operating cash flow.",
                "Collections of prior receivables increase operating cash flow.",
                "Collections of prior receivables increase operating cash flow."
              ]
            }
          ]
        }
      },
      {
        "id": "l9-noncash",
        "title": "非现金费用与处置收益",
        "en": "Noncash items and disposal gains",
        "pages": [
          61,
          62,
          63,
          64,
          65,
          66,
          67,
          68,
          69,
          70,
          71,
          72,
          73,
          74,
          75,
          76,
          77,
          78,
          79,
          80
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l8-disposal"
        ],
        "summary": "折旧、摊销、减值和以权益结算的股份支付可能减少净利润，却没有相同金额的当期现金支出。",
        "explanation": [
          "折旧、摊销、减值和以权益结算的股份支付可能减少净利润，却没有相同金额的当期现金支出。",
          "间接法加回已扣除的非现金费用。处置设备的收益从净利润扣除，处置收到的全部现金列投资活动。",
          "投资现金流入为 38，不能只列收益 8。"
        ],
        "rules": [
          "间接法加回已扣除的非现金费用。处置设备的收益从净利润扣除，处置收到的全部现金列投资活动。"
        ],
        "example": {
          "scenario": "设备账面价值 30，售价 38；净利润 60 已含出售收益，另含折旧费用 10。",
          "steps": [
            "收益 = 38 − 30 = 8。经营现金流 = 60 + 10 − 8 = 62。",
            "投资现金流入为 38，不能只列收益 8。"
          ],
          "conclusion": "间接法加回已扣除的非现金费用。处置设备的收益从净利润扣除，处置收到的全部现金列投资活动。"
        },
        "pitfalls": [
          "投资现金流入为 38，不能只列收益 8。"
        ],
        "questions": [
          {
            "id": "l9-noncash-q1",
            "hint": "间接法加回已扣除的非现金费用。处置设备的收益从净利润扣除，处置收到的全部现金列投资活动。",
            "explanations": [
              "80 + 12 − 5 = 87。",
              "80 + 12 − 5 = 87。",
              "正确。80 + 12 − 5 = 87。",
              "80 + 12 − 5 = 87。"
            ],
            "prompt": "Profit is 80 after depreciation of 12 and an equipment sale gain of 5. With no other changes, CFO equals?",
            "zh": "净利润 80 已扣折旧 12，含设备处置收益 5，无其他调整时 CFO 是多少？",
            "options": [
              "63",
              "73",
              "87",
              "97"
            ],
            "answer": 2,
            "errorType": "概念与计算"
          },
          {
            "id": "l9-noncash-q2",
            "hint": "间接法加回已扣除的非现金费用。处置设备的收益从净利润扣除，处置收到的全部现金列投资活动。",
            "explanations": [
              "未实现收益增加利润却没有收现。",
              "未实现收益增加利润却没有收现。",
              "未实现收益增加利润却没有收现。",
              "正确。未实现收益增加利润却没有收现。"
            ],
            "prompt": "Which item is normally subtracted in an indirect reconciliation?",
            "zh": "间接法下通常应扣除哪一项？",
            "options": [
              "Depreciation",
              "Noncash impairment expense",
              "Equity-settled compensation expense",
              "Unrealised fair value gain included in profit"
            ],
            "answer": 3,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "Depreciation, amortisation, impairment and equity-settled compensation can reduce income without a matching current cash payment.",
          "explanation": [
            "Depreciation, amortisation, impairment and equity-settled compensation can reduce income without a matching current cash payment.",
            "Add back noncash charges included in profit. Subtract an equipment disposal gain and report all cash proceeds in investing activities.",
            "Investing inflow is the full 38 in proceeds."
          ],
          "rules": [
            "Add back noncash charges included in profit. Subtract an equipment disposal gain and report all cash proceeds in investing activities."
          ],
          "example": {
            "scenario": "Equipment with carrying amount 30 sells for 38. Net income of 60 includes the gain and depreciation expense of 10.",
            "steps": [
              "Gain = 38 − 30 = 8. CFO = 60 + 10 − 8 = 62.",
              "Investing inflow is the full 38 in proceeds."
            ],
            "conclusion": "Add back noncash charges included in profit. Subtract an equipment disposal gain and report all cash proceeds in investing activities."
          },
          "pitfalls": [
            "Investing inflow is the full 38 in proceeds."
          ],
          "questions": [
            {
              "id": "l9-noncash-q1",
              "hint": "Add back noncash charges included in profit. Subtract an equipment disposal gain and report all cash proceeds in investing activities.",
              "explanations": [
                "80 + 12 − 5 = 87.",
                "80 + 12 − 5 = 87.",
                "Correct. 80 + 12 − 5 = 87.",
                "80 + 12 − 5 = 87."
              ]
            },
            {
              "id": "l9-noncash-q2",
              "hint": "Add back noncash charges included in profit. Subtract an equipment disposal gain and report all cash proceeds in investing activities.",
              "explanations": [
                "An unrealised gain increases profit without a cash receipt.",
                "An unrealised gain increases profit without a cash receipt.",
                "An unrealised gain increases profit without a cash receipt.",
                "Correct. An unrealised gain increases profit without a cash receipt."
              ]
            }
          ]
        }
      },
      {
        "id": "l9-direct",
        "title": "直接法与间接法的勾稽",
        "en": "Reconciling direct and indirect CFO",
        "pages": [
          81,
          82,
          83,
          84,
          85,
          86
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l9-working-capital"
        ],
        "summary": "直接法列示向客户收现、向供应商和员工付现等主要现金流。",
        "explanation": [
          "直接法列示向客户收现、向供应商和员工付现等主要现金流。",
          "间接法解释净利润为何与经营现金流不同。用相同分类口径，两种方法得到同一经营现金流。",
          "间接法：净利润 32 减应收增加 12，也是 20。"
        ],
        "rules": [
          "间接法解释净利润为何与经营现金流不同。用相同分类口径，两种方法得到同一经营现金流。"
        ],
        "example": {
          "scenario": "销售收入 100，全部经营费用 68 且均已付现，应收增加 12。",
          "steps": [
            "直接法：客户收现 88，减经营付款 68，净额 20。",
            "间接法：净利润 32 减应收增加 12，也是 20。"
          ],
          "conclusion": "间接法解释净利润为何与经营现金流不同。用相同分类口径，两种方法得到同一经营现金流。"
        },
        "pitfalls": [
          "间接法：净利润 32 减应收增加 12，也是 20。"
        ],
        "questions": [
          {
            "id": "l9-direct-q1",
            "hint": "间接法解释净利润为何与经营现金流不同。用相同分类口径，两种方法得到同一经营现金流。",
            "explanations": [
              "150 − 20 = 130。",
              "150 − 20 = 130。",
              "正确。150 − 20 = 130。",
              "150 − 20 = 130。"
            ],
            "prompt": "Sales are 150 and receivables rise 20 solely from sales and collections. Cash collected is?",
            "zh": "销售额 150，应收增加 20，且仅有销售与回款，客户收现是多少？",
            "options": [
              "170",
              "150",
              "130",
              "20"
            ],
            "answer": 2,
            "errorType": "概念与计算"
          },
          {
            "id": "l9-direct-q2",
            "hint": "间接法解释净利润为何与经营现金流不同。用相同分类口径，两种方法得到同一经营现金流。",
            "explanations": [
              "正确。从净利润出发调节至经营现金流。",
              "从净利润出发调节至经营现金流。",
              "从净利润出发调节至经营现金流。",
              "从净利润出发调节至经营现金流。"
            ],
            "prompt": "Which starting point identifies the indirect method taught in class?",
            "zh": "课件中经营现金流间接法从哪项开始？",
            "options": [
              "Net income",
              "Supplier payments",
              "Share issues",
              "Cash sales only"
            ],
            "answer": 0,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "The direct method shows major operating cash receipts and payments.",
          "explanation": [
            "The direct method shows major operating cash receipts and payments.",
            "The indirect method explains the gap between profit and CFO. Both methods give the same CFO under consistent classification.",
            "Indirect: profit of 32 less the receivables increase of 12 also gives 20."
          ],
          "rules": [
            "The indirect method explains the gap between profit and CFO. Both methods give the same CFO under consistent classification."
          ],
          "example": {
            "scenario": "Revenue is 100, operating expenses of 68 are paid in cash and receivables rise 12.",
            "steps": [
              "Direct: receipts of 88 less payments of 68 gives 20.",
              "Indirect: profit of 32 less the receivables increase of 12 also gives 20."
            ],
            "conclusion": "The indirect method explains the gap between profit and CFO. Both methods give the same CFO under consistent classification."
          },
          "pitfalls": [
            "Indirect: profit of 32 less the receivables increase of 12 also gives 20."
          ],
          "questions": [
            {
              "id": "l9-direct-q1",
              "hint": "The indirect method explains the gap between profit and CFO. Both methods give the same CFO under consistent classification.",
              "explanations": [
                "150 − 20 = 130.",
                "150 − 20 = 130.",
                "Correct. 150 − 20 = 130.",
                "150 − 20 = 130."
              ]
            },
            {
              "id": "l9-direct-q2",
              "hint": "The indirect method explains the gap between profit and CFO. Both methods give the same CFO under consistent classification.",
              "explanations": [
                "Correct. Reconcile net income to operating cash flow.",
                "Reconcile net income to operating cash flow.",
                "Reconcile net income to operating cash flow.",
                "Reconcile net income to operating cash flow."
              ]
            }
          ]
        }
      },
      {
        "id": "l9-invest-finance",
        "title": "投资、筹资与生命周期",
        "en": "Investing, financing and lifecycle signals",
        "pages": [
          87,
          88,
          89,
          90,
          91,
          92,
          93,
          94,
          95,
          96,
          97,
          98,
          99,
          100,
          101
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l3-cash-flow"
        ],
        "summary": "现金购建或出售长期资产通常属于投资活动。借款、还本金、发行或回购股份通常属于筹资活动。",
        "explanation": [
          "现金购建或出售长期资产通常属于投资活动。借款、还本金、发行或回购股份通常属于筹资活动。",
          "阅读利息与股利时先看报表所用准则与分类政策。用经营、投资、筹资三类净额判断企业如何取得和使用现金。",
          "这种符号组合可见于成熟企业，仍要核对具体交易和多年趋势。"
        ],
        "rules": [
          "阅读利息与股利时先看报表所用准则与分类政策。用经营、投资、筹资三类净额判断企业如何取得和使用现金。"
        ],
        "example": {
          "scenario": "经营净流入 90，购置设备付现 50，用现金回购股票 20。",
          "steps": [
            "投资净流出 50，筹资净流出 20，现金净增 20。",
            "这种符号组合可见于成熟企业，仍要核对具体交易和多年趋势。"
          ],
          "conclusion": "阅读利息与股利时先看报表所用准则与分类政策。用经营、投资、筹资三类净额判断企业如何取得和使用现金。"
        },
        "pitfalls": [
          "这种符号组合可见于成熟企业，仍要核对具体交易和多年趋势。"
        ],
        "questions": [
          {
            "id": "l9-invest-finance-q1",
            "hint": "阅读利息与股利时先看报表所用准则与分类政策。用经营、投资、筹资三类净额判断企业如何取得和使用现金。",
            "explanations": [
              "归还借款本金属于筹资流出。",
              "归还借款本金属于筹资流出。",
              "正确。归还借款本金属于筹资流出。",
              "归还借款本金属于筹资流出。"
            ],
            "prompt": "Which payment is a financing cash flow?",
            "zh": "哪笔付款属于筹资活动？",
            "options": [
              "Inventory purchase",
              "Equipment purchase",
              "Loan principal repayment",
              "Salary payment"
            ],
            "answer": 2,
            "errorType": "概念与计算"
          },
          {
            "id": "l9-invest-finance-q2",
            "hint": "阅读利息与股利时先看报表所用准则与分类政策。用经营、投资、筹资三类净额判断企业如何取得和使用现金。",
            "explanations": [
              "70 − 35 − 15 = 20。",
              "正确。70 − 35 − 15 = 20。",
              "70 − 35 − 15 = 20。",
              "70 − 35 − 15 = 20。"
            ],
            "prompt": "CFO is +70, CFI is −35 and CFF is −15. Ignoring FX, what is the cash change?",
            "zh": "经营、投资、筹资现金流分别为 70、−35、−15，忽略汇率，现金变动是多少？",
            "options": [
              "120",
              "20",
              "50",
              "−20"
            ],
            "answer": 1,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "Cash purchases and sales of long-lived assets generally belong in investing. Borrowings, principal repayments and share issues or repurchases generally belong in financing.",
          "explanation": [
            "Cash purchases and sales of long-lived assets generally belong in investing. Borrowings, principal repayments and share issues or repurchases generally belong in financing.",
            "Check the applicable framework and classification policy for interest and dividends. Compare the three categories to identify sources and uses of cash.",
            "This pattern is consistent with maturity; verify transactions and trends across years."
          ],
          "rules": [
            "Check the applicable framework and classification policy for interest and dividends. Compare the three categories to identify sources and uses of cash."
          ],
          "example": {
            "scenario": "CFO is positive 90, equipment purchases cost 50 and cash share repurchases total 20.",
            "steps": [
              "CFI is −50, CFF is −20 and cash increases by 20.",
              "This pattern is consistent with maturity; verify transactions and trends across years."
            ],
            "conclusion": "Check the applicable framework and classification policy for interest and dividends. Compare the three categories to identify sources and uses of cash."
          },
          "pitfalls": [
            "This pattern is consistent with maturity; verify transactions and trends across years."
          ],
          "questions": [
            {
              "id": "l9-invest-finance-q1",
              "hint": "Check the applicable framework and classification policy for interest and dividends. Compare the three categories to identify sources and uses of cash.",
              "explanations": [
                "Repaying loan principal is a financing outflow.",
                "Repaying loan principal is a financing outflow.",
                "Correct. Repaying loan principal is a financing outflow.",
                "Repaying loan principal is a financing outflow."
              ]
            },
            {
              "id": "l9-invest-finance-q2",
              "hint": "Check the applicable framework and classification policy for interest and dividends. Compare the three categories to identify sources and uses of cash.",
              "explanations": [
                "70 − 35 − 15 = 20.",
                "Correct. 70 − 35 − 15 = 20.",
                "70 − 35 − 15 = 20.",
                "70 − 35 − 15 = 20."
              ]
            }
          ]
        }
      },
      {
        "id": "l9-reconciliation",
        "title": "综合练习：编制现金流量表",
        "en": "Practice: build a cash flow statement",
        "pages": [
          102,
          103,
          104
        ],
        "lab": null,
        "related": [],
        "prerequisites": [
          "l9-noncash"
        ],
        "summary": "编表前把资料分为利润调整、长期资产现金交易、债权人和股东现金交易。",
        "explanation": [
          "编表前把资料分为利润调整、长期资产现金交易、债权人和股东现金交易。",
          "将三类现金流净额加到期初现金，与期末现金核对。题目如给出汇率影响，另行纳入勾稽。",
          "期末现金 = 40 + 32 − 18 + 10 = 64。"
        ],
        "rules": [
          "将三类现金流净额加到期初现金，与期末现金核对。题目如给出汇率影响，另行纳入勾稽。"
        ],
        "example": {
          "scenario": "期初现金 40，净利润 30，折旧 6，应收增加 4；机器购置付现 18，借款收到 10。",
          "steps": [
            "经营现金流 = 30 + 6 − 4 = 32。投资现金流 −18，筹资现金流 +10。",
            "期末现金 = 40 + 32 − 18 + 10 = 64。"
          ],
          "conclusion": "将三类现金流净额加到期初现金，与期末现金核对。题目如给出汇率影响，另行纳入勾稽。"
        },
        "pitfalls": [
          "期末现金 = 40 + 32 − 18 + 10 = 64。"
        ],
        "questions": [
          {
            "id": "l9-reconciliation-q1",
            "hint": "将三类现金流净额加到期初现金，与期末现金核对。题目如给出汇率影响，另行纳入勾稽。",
            "explanations": [
              "25 + 36 − 20 − 8 = 33。",
              "正确。25 + 36 − 20 − 8 = 33。",
              "25 + 36 − 20 − 8 = 33。",
              "25 + 36 − 20 − 8 = 33。"
            ],
            "prompt": "Opening cash is 25. CFO is 36, CFI is −20 and CFF is −8. With no FX effect, closing cash equals?",
            "zh": "期初现金 25，三类流量分别为 36、−20、−8，无汇率影响。期末现金是多少？",
            "options": [
              "8",
              "33",
              "53",
              "89"
            ],
            "answer": 1,
            "errorType": "概念与计算"
          },
          {
            "id": "l9-reconciliation-q2",
            "hint": "将三类现金流净额加到期初现金，与期末现金核对。题目如给出汇率影响，另行纳入勾稽。",
            "explanations": [
              "这是非现金投资与筹资交易，应与现金流量区分披露。",
              "这是非现金投资与筹资交易，应与现金流量区分披露。",
              "这是非现金投资与筹资交易，应与现金流量区分披露。",
              "正确。这是非现金投资与筹资交易，应与现金流量区分披露。"
            ],
            "prompt": "Equipment is acquired solely by issuing shares. What cash flow arises on acquisition?",
            "zh": "企业完全通过发行股份取得设备，本次取得产生什么现金流？",
            "options": [
              "Investing outflow",
              "Financing inflow",
              "Both an inflow and outflow",
              "No cash flow"
            ],
            "answer": 3,
            "errorType": "概念与计算"
          }
        ],
        "english": {
          "summary": "Sort the data into profit adjustments, cash transactions in long-lived assets, and cash transactions with lenders and owners.",
          "explanation": [
            "Sort the data into profit adjustments, cash transactions in long-lived assets, and cash transactions with lenders and owners.",
            "Add the three cash flow totals to opening cash and reconcile to closing cash, including exchange effects separately when given.",
            "Closing cash = 40 + 32 − 18 + 10 = 64."
          ],
          "rules": [
            "Add the three cash flow totals to opening cash and reconcile to closing cash, including exchange effects separately when given."
          ],
          "example": {
            "scenario": "Opening cash is 40. Profit is 30, depreciation 6 and receivables increase 4. Equipment costs 18 cash and a loan brings in 10.",
            "steps": [
              "CFO = 30 + 6 − 4 = 32. CFI is −18 and CFF is +10.",
              "Closing cash = 40 + 32 − 18 + 10 = 64."
            ],
            "conclusion": "Add the three cash flow totals to opening cash and reconcile to closing cash, including exchange effects separately when given."
          },
          "pitfalls": [
            "Closing cash = 40 + 32 − 18 + 10 = 64."
          ],
          "questions": [
            {
              "id": "l9-reconciliation-q1",
              "hint": "Add the three cash flow totals to opening cash and reconcile to closing cash, including exchange effects separately when given.",
              "explanations": [
                "25 + 36 − 20 − 8 = 33.",
                "Correct. 25 + 36 − 20 − 8 = 33.",
                "25 + 36 − 20 − 8 = 33.",
                "25 + 36 − 20 − 8 = 33."
              ]
            },
            {
              "id": "l9-reconciliation-q2",
              "hint": "Add the three cash flow totals to opening cash and reconcile to closing cash, including exchange effects separately when given.",
              "explanations": [
                "This is a noncash investing and financing transaction disclosed separately.",
                "This is a noncash investing and financing transaction disclosed separately.",
                "This is a noncash investing and financing transaction disclosed separately.",
                "Correct. This is a noncash investing and financing transaction disclosed separately."
              ]
            }
          ]
        }
      }
    ]
  }
];
