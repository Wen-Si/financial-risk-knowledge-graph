/**
 * 金融风险知识图谱数据
 * 节点类别: risk(风险) / product(产品) / market(市场) / tool(管理工具)
 */
window.KG_DATA = {
  nodes: [
    // ============ 金融风险 (risk) ============
    { id: 'credit_risk', label: '信用风险', group: 'risk', desc: '借款人或交易对手未能履行合约义务，导致本金或利息损失的风险。是金融体系中最核心的风险之一，广泛存在于贷款、债券、担保等业务中。' },
    { id: 'market_risk', label: '市场风险', group: 'risk', desc: '因市场价格（利率、汇率、股票价格、商品价格）不利变动而使表内表外业务发生损失的风险，包括利率风险、汇率风险、股票风险和商品风险。' },
    { id: 'liquidity_risk', label: '流动性风险', group: 'risk', desc: '金融机构无法以合理成本及时获得充足资金以应对资产增长或支付到期债务的风险，分为融资流动性风险和市场流动性风险。' },
    { id: 'operational_risk', label: '操作风险', group: 'risk', desc: '由不完善或失败的内部程序、人员、系统或外部事件导致损失的风险，包括内部欺诈、外部欺诈、就业制度、客户/产品/业务操作等。' },
    { id: 'interest_risk', label: '利率风险', group: 'risk', desc: '市场利率变动导致金融工具价值或收益波动的风险，是银行和债券投资者面临的主要风险，影响净利息收入和经济价值。' },
    { id: 'fx_risk', label: '汇率风险', group: 'risk', desc: '因外汇汇率波动导致外币资产或负债价值发生变化的风险，分为交易风险、折算风险和经济风险，影响跨国企业和外汇投资者。' },
    { id: 'systemic_risk', label: '系统性风险', group: 'risk', desc: '一个或多个金融机构破产或市场失灵，通过金融机构间相互关联导致整个金融体系受损的风险，具有传染性和破坏性，如2008年金融危机。' },
    { id: 'compliance_risk', label: '合规风险', group: 'risk', desc: '金融机构因未能遵守法律法规、监管规则或内部制度而可能遭受法律制裁、监管处罚或声誉损失的风险。' },
    { id: 'inflation_risk', label: '通胀风险', group: 'risk', desc: '通货膨胀导致货币购买力下降，使投资实际收益缩水的风险，对固定收益投资和现金资产影响尤为显著。' },
    { id: 'country_risk', label: '国家风险', group: 'risk', desc: '因跨国交易中债务人所在国的政治、经济或社会环境变化，导致债务人无法或不愿偿还债务的风险，含主权风险与转移风险。' },
    { id: 'tech_risk', label: '技术风险', group: 'risk', desc: '因信息技术系统故障、网络安全漏洞、数据泄露等技术因素导致损失的风险，在数字化转型背景下日益突出。' },
    { id: 'credit_spread_risk', label: '信用利差风险', group: 'risk', desc: '信用利差扩大导致信用类债券价格下跌的风险，反映市场对信用风险整体定价的变化。' },

    // ============ 金融产品 (product) ============
    { id: 'stock', label: '股票', group: 'product', desc: '股份有限公司发行的代表股东权益的有价证券，股东享有分红和表决权，收益不确定，风险较高，是权益类融资的核心工具。' },
    { id: 'bond', label: '债券', group: 'product', desc: '发行人向投资者借款的债务凭证，承诺按期支付利息并到期偿还本金，风险相对较低，是固定收益投资的主要品种。' },
    { id: 'fund', label: '基金', group: 'product', desc: '由基金管理人集合投资者资金进行分散投资的专业理财工具，包括股票型、债券型、混合型、货币型等，实现专业化管理和风险分散。' },
    { id: 'futures', label: '期货', group: 'product', desc: '买卖双方约定在未来特定时间以约定价格交割一定数量标的资产的标准化合约，具有杠杆效应，可用于套期保值和投机。' },
    { id: 'options', label: '期权', group: 'product', desc: '赋予买方在未来特定时间以约定价格买入或卖出标的资产权利的合约，买方风险有限收益无限，卖方则相反。' },
    { id: 'insurance', label: '保险', group: 'product', desc: '通过缴纳保费将个体风险转移给保险公司的金融安排，提供风险保障功能，包括人寿保险、财产保险、健康保险等。' },
    { id: 'deposit', label: '存款', group: 'product', desc: '储户将资金存入银行并获取利息的金融行为，受存款保险制度保护，风险极低，是基础的安全资产和支付手段。' },
    { id: 'forex', label: '外汇', group: 'product', desc: '不同国家货币之间的兑换与交易，是全球交易量最大的金融市场，涉及即期、远期、掉期等多种交易方式。' },
    { id: 'trust', label: '信托', group: 'product', desc: '委托人将财产委托给受托人管理和处分，为受益人利益服务的制度安排，可实现资产隔离、财富传承和投融资功能。' },
    { id: 'wmp', label: '理财产品', group: 'product', desc: '银行或金融机构发行的集合投资产品，按风险等级分为PR1-PR5，投资于债券、货币市场、非标资产等，收益与风险各异。' },
    { id: 'etf', label: 'ETF基金', group: 'product', desc: '交易型开放式指数基金，跟踪特定指数，可在交易所实时买卖，兼具基金分散风险和股票流动性的特点。' },
    { id: 'swap', label: '互换', group: 'product', desc: '双方约定在未来一段时间内交换现金流的金融合约，常见有利率互换和货币互换，用于风险管理和资产负债管理。' },
    { id: 'repo', label: '回购协议', group: 'product', desc: '卖出证券并约定未来买回的短期融资工具，本质是以证券为抵押的借款，是货币市场重要的流动性调节工具。' },

    // ============ 金融市场 (market) ============
    { id: 'stock_market', label: '股票市场', group: 'market', desc: '股票发行和交易的市场，分为一级市场（发行）和二级市场（交易），是企业融资和投资者配置资产的重要平台，反映经济景气度。' },
    { id: 'bond_market', label: '债券市场', group: 'market', desc: '债券发行和流通的市场，包括国债、金融债、企业债等，是直接融资和货币政策传导的重要渠道，提供基准利率参考。' },
    { id: 'forex_market', label: '外汇市场', group: 'market', desc: '不同货币兑换交易的市场，全球日交易量超7万亿美元，24小时运转，是国际贸易和资本流动的基础设施。' },
    { id: 'futures_market', label: '期货市场', group: 'market', desc: '标准化期货合约交易的市场，提供价格发现和风险管理功能，覆盖商品期货和金融期货两大类。' },
    { id: 'money_market', label: '货币市场', group: 'market', desc: '短期（通常一年以内）资金借贷市场，包括同业拆借、票据、回购等，调节短期流动性，是央行公开市场操作的主战场。' },
    { id: 'commodity_market', label: '大宗商品市场', group: 'market', desc: '能源、金属、农产品等大宗原材料交易市场，价格受供需、地缘政治、气候等影响，是通胀的先行指标。' },
    { id: 'derivatives_market', label: '衍生品市场', group: 'market', desc: '期货、期权、互换等衍生工具交易的市场，价值依赖于基础资产，主要用于套期保值、套利和投机。' },

    // ============ 风险管理工具 (tool) ============
    { id: 'hedging', label: '风险对冲', group: 'tool', desc: '通过建立与现有头寸相反的衍生品头寸来抵消潜在损失的风险管理策略，如用期货对冲价格风险、用期权对冲下行风险。' },
    { id: 'diversification', label: '分散投资', group: 'tool', desc: '将资金配置于不同资产类别、行业、地区以降低非系统性风险的策略，是现代投资组合理论的核心思想。' },
    { id: 'risk_assessment', label: '风险评估', group: 'tool', desc: '运用定量和定性方法识别、计量、监测风险的过程，包括VaR、压力测试、信用评级等，是风险管理的基础环节。' },
    { id: 'stress_test', label: '压力测试', group: 'tool', desc: '在极端但可能发生的不利情景下评估金融机构损失承受能力的方法，是巴塞尔协议要求的 重要风险管理工具。' },
    { id: 'stop_loss', label: '止损策略', group: 'tool', desc: '预设价格阈值，当投资亏损达到该水平时自动平仓以限制损失的交易纪律，是控制下行风险的有效手段。' },
    { id: 'var', label: 'VaR风险价值', group: 'tool', desc: '在给定置信水平和持有期内，投资组合可能遭受的最大损失的统计度量，是市场风险量化管理的国际标准方法。' }
  ],

  edges: [
    // 风险 → 产品 (产品面临的风险)
    { from: 'credit_risk', to: 'bond', label: '影响' },
    { from: 'credit_risk', to: 'wmp', label: '影响' },
    { from: 'credit_risk', to: 'trust', label: '影响' },
    { from: 'credit_spread_risk', to: 'bond', label: '影响' },
    { from: 'market_risk', to: 'stock', label: '影响' },
    { from: 'market_risk', to: 'bond', label: '影响' },
    { from: 'market_risk', to: 'forex', label: '影响' },
    { from: 'market_risk', to: 'fund', label: '影响' },
    { from: 'interest_risk', to: 'bond', label: '影响' },
    { from: 'interest_risk', to: 'wmp', label: '影响' },
    { from: 'fx_risk', to: 'forex', label: '影响' },
    { from: 'fx_risk', to: 'fund', label: '影响' },
    { from: 'liquidity_risk', to: 'stock', label: '影响' },
    { from: 'liquidity_risk', to: 'bond', label: '影响' },
    { from: 'liquidity_risk', to: 'fund', label: '影响' },
    { from: 'operational_risk', to: 'fund', label: '影响' },
    { from: 'operational_risk', to: 'wmp', label: '影响' },
    { from: 'tech_risk', to: 'stock', label: '影响' },
    { from: 'inflation_risk', to: 'deposit', label: '侵蚀' },
    { from: 'inflation_risk', to: 'bond', label: '侵蚀' },
    { from: 'country_risk', to: 'bond', label: '影响' },
    { from: 'compliance_risk', to: 'wmp', label: '约束' },
    { from: 'compliance_risk', to: 'trust', label: '约束' },

    // 产品 → 市场 (产品交易的市场)
    { from: 'stock', to: 'stock_market', label: '交易于' },
    { from: 'etf', to: 'stock_market', label: '交易于' },
    { from: 'bond', to: 'bond_market', label: '交易于' },
    { from: 'forex', to: 'forex_market', label: '交易于' },
    { from: 'futures', to: 'futures_market', label: '交易于' },
    { from: 'futures', to: 'derivatives_market', label: '属于' },
    { from: 'options', to: 'derivatives_market', label: '属于' },
    { from: 'swap', to: 'derivatives_market', label: '属于' },
    { from: 'repo', to: 'money_market', label: '交易于' },
    { from: 'deposit', to: 'money_market', label: '关联' },
    { from: 'futures', to: 'commodity_market', label: '标的' },

    // 产品 → 产品 (产品间关联)
    { from: 'fund', to: 'stock', label: '投资' },
    { from: 'fund', to: 'bond', label: '投资' },
    { from: 'etf', to: 'stock', label: '跟踪' },
    { from: 'wmp', to: 'bond', label: '投资' },
    { from: 'wmp', to: 'repo', label: '配置' },
    { from: 'insurance', to: 'bond', label: '配置' },

    // 风险 → 风险 (风险关联)
    { from: 'market_risk', to: 'interest_risk', label: '包含' },
    { from: 'market_risk', to: 'fx_risk', label: '包含' },
    { from: 'credit_risk', to: 'credit_spread_risk', label: '相关' },
    { from: 'liquidity_risk', to: 'systemic_risk', label: '诱发' },
    { from: 'credit_risk', to: 'systemic_risk', label: '诱发' },
    { from: 'tech_risk', to: 'operational_risk', label: '属于' },

    // 工具 → 风险/产品 (管理工具应用)
    { from: 'hedging', to: 'futures', label: '运用' },
    { from: 'hedging', to: 'options', label: '运用' },
    { from: 'hedging', to: 'swap', label: '运用' },
    { from: 'hedging', to: 'market_risk', label: '管理' },
    { from: 'hedging', to: 'fx_risk', label: '管理' },
    { from: 'diversification', to: 'fund', label: '体现' },
    { from: 'diversification', to: 'etf', label: '体现' },
    { from: 'diversification', to: 'systemic_risk', label: '缓解' },
    { from: 'risk_assessment', to: 'credit_risk', label: '评估' },
    { from: 'risk_assessment', to: 'market_risk', label: '评估' },
    { from: 'stress_test', to: 'liquidity_risk', label: '测试' },
    { from: 'stress_test', to: 'systemic_risk', label: '测试' },
    { from: 'stop_loss', to: 'stock', label: '保护' },
    { from: 'stop_loss', to: 'market_risk', label: '控制' },
    { from: 'var', to: 'market_risk', label: '度量' },
    { from: 'var', to: 'stock', label: '度量' },

    // 市场 → 市场 (市场关联)
    { from: 'money_market', to: 'bond_market', label: '联动' },
    { from: 'stock_market', to: 'derivatives_market', label: '联动' },
    { from: 'commodity_market', to: 'futures_market', label: '支撑' }
  ]
};
