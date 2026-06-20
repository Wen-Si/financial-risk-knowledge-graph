/**
 * 金融风险知识图谱数据 (扩展版)
 * 节点类别: risk(风险) / product(产品) / market(市场) / tool(管理工具) / model(风险建模) / ai(AI金融科技)
 * 总计: 308 节点 / 629 边
 */
window.KG_DATA = {
  nodes: [
  {
    "id": "credit_risk",
    "label": "信用风险",
    "group": "risk",
    "desc": "借款人或交易对手未能履行合约义务，导致本金或利息损失的风险。是金融体系中最核心的风险之一。"
  },
  {
    "id": "market_risk",
    "label": "市场风险",
    "group": "risk",
    "desc": "因市场价格（利率、汇率、股票价格、商品价格）不利变动而使表内表外业务发生损失的风险。"
  },
  {
    "id": "liquidity_risk",
    "label": "流动性风险",
    "group": "risk",
    "desc": "金融机构无法以合理成本及时获得充足资金以应对资产增长或支付到期债务的风险。"
  },
  {
    "id": "operational_risk",
    "label": "操作风险",
    "group": "risk",
    "desc": "由不完善或失败的内部程序、人员、系统或外部事件导致损失的风险。"
  },
  {
    "id": "interest_risk",
    "label": "利率风险",
    "group": "risk",
    "desc": "市场利率变动导致金融工具价值或收益波动的风险，影响净利息收入和经济价值。"
  },
  {
    "id": "fx_risk",
    "label": "汇率风险",
    "group": "risk",
    "desc": "因外汇汇率波动导致外币资产或负债价值发生变化的风险，分为交易风险、折算风险和经济风险。"
  },
  {
    "id": "systemic_risk",
    "label": "系统性风险",
    "group": "risk",
    "desc": "一个或多个金融机构破产或市场失灵，通过相互关联导致整个金融体系受损的风险。"
  },
  {
    "id": "compliance_risk",
    "label": "合规风险",
    "group": "risk",
    "desc": "金融机构因未能遵守法律法规、监管规则或内部制度而可能遭受法律制裁或处罚的风险。"
  },
  {
    "id": "inflation_risk",
    "label": "通胀风险",
    "group": "risk",
    "desc": "通货膨胀导致货币购买力下降，使投资实际收益缩水的风险。"
  },
  {
    "id": "country_risk",
    "label": "国家风险",
    "group": "risk",
    "desc": "因跨国交易中债务人所在国的政治、经济或社会环境变化导致债务人无法偿还的风险。"
  },
  {
    "id": "tech_risk",
    "label": "技术风险",
    "group": "risk",
    "desc": "因信息技术系统故障、网络安全漏洞、数据泄露等技术因素导致损失的风险。"
  },
  {
    "id": "credit_spread_risk",
    "label": "信用利差风险",
    "group": "risk",
    "desc": "信用利差扩大导致信用类债券价格下跌的风险。"
  },
  {
    "id": "default_risk",
    "label": "违约风险",
    "group": "risk",
    "desc": "债务人无法按时足额偿还本金或利息的可能性，是信用风险最直接的表现形式。"
  },
  {
    "id": "settlement_risk",
    "label": "结算风险",
    "group": "risk",
    "desc": "交易一方在交收日未能履行交割义务的风险，亦称Herstatt风险。"
  },
  {
    "id": "basis_risk",
    "label": "基差风险",
    "group": "risk",
    "desc": "套期保值工具与被对冲资产价格变动不完全一致导致的风险。"
  },
  {
    "id": "volatility_risk",
    "label": "波动率风险",
    "group": "risk",
    "desc": "资产价格波动幅度变化导致期权等衍生品价值波动的风险。"
  },
  {
    "id": "equity_risk",
    "label": "股票风险",
    "group": "risk",
    "desc": "股票价格下跌导致投资组合价值缩水的风险。"
  },
  {
    "id": "commodity_risk",
    "label": "商品价格风险",
    "group": "risk",
    "desc": "大宗商品价格波动对企业经营成本或投资收益造成不利影响的风险。"
  },
  {
    "id": "prepayment_risk",
    "label": "提前偿付风险",
    "group": "risk",
    "desc": "借款人提前偿还贷款导致投资者再投资收益率下降的风险。"
  },
  {
    "id": "reinvestment_risk",
    "label": "再投资风险",
    "group": "risk",
    "desc": "投资到期后，再投资时市场利率低于原投资利率导致收益下降的风险。"
  },
  {
    "id": "concentration_risk",
    "label": "集中度风险",
    "group": "risk",
    "desc": "投资组合过度集中于某一资产、行业或交易对手导致风险分散不足的风险。"
  },
  {
    "id": "contagion_risk",
    "label": "传染风险",
    "group": "risk",
    "desc": "一个金融机构或市场的危机通过关联渠道传播至其他机构或市场的风险。"
  },
  {
    "id": "model_risk",
    "label": "模型风险",
    "group": "risk",
    "desc": "因模型假设错误、参数估计不准、模型误用导致决策失误和损失的风险。"
  },
  {
    "id": "legal_risk",
    "label": "法律风险",
    "group": "risk",
    "desc": "因合同无效、法律变更、诉讼等法律因素导致损失的风险。"
  },
  {
    "id": "reputational_risk",
    "label": "声誉风险",
    "group": "risk",
    "desc": "负面事件导致公众对金融机构信任度下降的风险。"
  },
  {
    "id": "strategic_risk",
    "label": "战略风险",
    "group": "risk",
    "desc": "因商业决策不当或外部环境变化超出预期导致企业目标无法实现的风险。"
  },
  {
    "id": "underwriting_risk",
    "label": "承保风险",
    "group": "risk",
    "desc": "保险公司保费定价不足以覆盖未来赔付和费用的风险。"
  },
  {
    "id": "climate_risk",
    "label": "气候风险",
    "group": "risk",
    "desc": "由气候变化和向低碳经济转型引发的金融风险，分为物理风险和转型风险。"
  },
  {
    "id": "cyber_risk",
    "label": "网络安全风险",
    "group": "risk",
    "desc": "因网络攻击、数据泄露等恶意行为导致金融机构遭受损失的风险。"
  },
  {
    "id": "geopolitical_risk",
    "label": "地缘政治风险",
    "group": "risk",
    "desc": "因国际政治冲突、贸易战、制裁等地缘政治事件导致金融市场波动的风险。"
  },
  {
    "id": "tail_risk",
    "label": "尾部风险",
    "group": "risk",
    "desc": "发生概率极低但一旦发生冲击极大的极端事件风险。"
  },
  {
    "id": "gap_risk",
    "label": "缺口风险",
    "group": "risk",
    "desc": "资产与负债在期限、利率敏感性或货币上不匹配导致的风险。"
  },
  {
    "id": "correlation_risk",
    "label": "相关性风险",
    "group": "risk",
    "desc": "市场压力下资产间相关性急剧上升导致分散化效果消失的风险。"
  },
  {
    "id": "yield_curve_risk",
    "label": "收益率曲线风险",
    "group": "risk",
    "desc": "收益率曲线形状非预期变化影响固定收益组合价值的风险。"
  },
  {
    "id": "sovereign_risk",
    "label": "主权风险",
    "group": "risk",
    "desc": "主权国家政府无法或不愿履行其债务义务的风险。"
  },
  {
    "id": "funding_risk",
    "label": "融资风险",
    "group": "risk",
    "desc": "金融机构无法以合理利率获得持续融资支持的风险。"
  },
  {
    "id": "redemption_risk",
    "label": "赎回风险",
    "group": "risk",
    "desc": "开放式基金面临大规模赎回时被迫折价抛售资产的风险。"
  },
  {
    "id": "third_party_risk",
    "label": "第三方风险",
    "group": "risk",
    "desc": "依赖外部供应商或服务商导致的风险，包括外包风险和供应链中断。"
  },
  {
    "id": "regulatory_risk",
    "label": "监管风险",
    "group": "risk",
    "desc": "因监管政策变化对金融机构业务模式和资本要求产生不利影响的风险。"
  },
  {
    "id": "sanctions_risk",
    "label": "制裁风险",
    "group": "risk",
    "desc": "国际组织和国家政府实施经济金融制裁导致的合规和业务风险。"
  },
  {
    "id": "pandemic_risk",
    "label": "大流行风险",
    "group": "risk",
    "desc": "全球性传染病疫情对经济活动、供应链和金融市场造成系统性冲击的风险。"
  },
  {
    "id": "event_risk",
    "label": "事件风险",
    "group": "risk",
    "desc": "突发重大事件导致证券价格剧烈波动的风险。"
  },
  {
    "id": "business_risk",
    "label": "经营风险",
    "group": "risk",
    "desc": "企业经营活动中由收入波动、成本上升、竞争加剧等因素导致的盈利不确定性。"
  },
  {
    "id": "social_risk",
    "label": "社会风险",
    "group": "risk",
    "desc": "社会结构变化、人口老龄化、贫富差距扩大等社会因素对金融体系稳定性的威胁。"
  },
  {
    "id": "governance_risk",
    "label": "治理风险",
    "group": "risk",
    "desc": "因公司治理结构不完善、内部控制失效导致的经营和财务风险。"
  },
  {
    "id": "data_privacy_risk",
    "label": "数据隐私风险",
    "group": "risk",
    "desc": "在数据采集、存储、处理和传输过程中违反隐私法规或泄露客户信息的风险。"
  },
  {
    "id": "esg_risk",
    "label": "ESG风险",
    "group": "risk",
    "desc": "环境（E）、社会（S）和治理（G）因素对投资价值和金融稳定的综合影响。"
  },
  {
    "id": "greenwashing_risk",
    "label": "漂绿风险",
    "group": "risk",
    "desc": "金融机构或企业夸大其环保表现以吸引ESG投资，一旦被揭露会引发声誉危机。"
  },
  {
    "id": "shadow_banking_risk",
    "label": "影子银行风险",
    "group": "risk",
    "desc": "非银行金融机构从事类银行信贷业务但缺乏相应监管导致的风险。"
  },
  {
    "id": "real_estate_risk",
    "label": "房地产风险",
    "group": "risk",
    "desc": "房地产市场大幅波动导致抵押贷款违约和银行资产质量恶化的风险。"
  },
  {
    "id": "sovereign_debt_risk",
    "label": "主权债务风险",
    "group": "risk",
    "desc": "主权国家债务规模不可持续，面临违约或重组风险。"
  },
  {
    "id": "capital_flow_risk",
    "label": "资本流动风险",
    "group": "risk",
    "desc": "跨境资本大规模快速流入或流出对国内金融稳定和汇率造成冲击的风险。"
  },
  {
    "id": "misconduct_risk",
    "label": "行为风险",
    "group": "risk",
    "desc": "金融机构员工或管理层的不当行为（市场操纵、内幕交易、误导销售）导致的风险。"
  },
  {
    "id": "ai_risk",
    "label": "AI风险",
    "group": "risk",
    "desc": "人工智能系统在金融应用中可能产生的算法偏见、黑箱决策和模型失控风险。"
  },
  {
    "id": "deflation_risk",
    "label": "通缩风险",
    "group": "risk",
    "desc": "物价持续下跌导致企业利润下降、投资萎缩和债务负担加重的风险。"
  },
  {
    "id": "foreign_investment_risk",
    "label": "对外投资风险",
    "group": "risk",
    "desc": "跨境投资中由东道国政策变化、法律不确定性、汇率波动等因素导致的综合风险。"
  },
  {
    "id": "exchange_rate_regime_risk",
    "label": "汇率制度风险",
    "group": "risk",
    "desc": "固定汇率制度下维持汇率稳定的成本和压力导致货币危机或资本外逃的风险。"
  },
  {
    "id": "counterparty_risk",
    "label": "对手方风险",
    "group": "risk",
    "desc": "交易对手在交易结算前违约或未能履行合约义务的风险，是衍生品和证券融资交易的核心风险。"
  },
  {
    "id": "wrong_way_risk",
    "label": "错向风险",
    "group": "risk",
    "desc": "交易对手信用质量与风险敞口同时恶化的风险，即对手方违约概率与风险暴露金额正相关。"
  },
  {
    "id": "right_way_risk",
    "label": "顺向风险",
    "group": "risk",
    "desc": "交易对手信用质量改善时风险敞口也同时减小的情形，是错向风险的反面概念。"
  },
  {
    "id": "rollover_risk",
    "label": "展期风险",
    "group": "risk",
    "desc": "短期债务到期后无法以合理利率续借，导致融资成本上升或流动性枯竭的风险。"
  },
  {
    "id": "fire_sale_risk",
    "label": "甩卖风险",
    "group": "risk",
    "desc": "金融机构被迫以极低价格快速出售资产，导致资产价格螺旋下跌并引发连锁反应的风险。"
  },
  {
    "id": "moral_hazard",
    "label": "道德风险",
    "group": "risk",
    "desc": "因有保险或救助预期而过度冒险的行为倾向，在金融机构太大而不能倒时尤为突出。"
  },
  {
    "id": "valuation_risk",
    "label": "估值风险",
    "group": "risk",
    "desc": "因金融工具公允价值计量不确定、估值模型偏差或市场流动性不足导致资产价格偏离真实价值的风险。"
  },
  {
    "id": "repricing_risk",
    "label": "重定价风险",
    "group": "risk",
    "desc": "资产和负债到期日或利率重定价时间不匹配导致利率不利变动时净利息收入波动的风险。"
  },
  {
    "id": "stock",
    "label": "股票",
    "group": "product",
    "desc": "股份有限公司发行的代表股东权益的有价证券，收益不确定，风险较高。"
  },
  {
    "id": "bond",
    "label": "债券",
    "group": "product",
    "desc": "发行人向投资者借款的债务凭证，承诺按期支付利息并到期偿还本金。"
  },
  {
    "id": "fund",
    "label": "基金",
    "group": "product",
    "desc": "由基金管理人集合投资者资金进行分散投资的专业理财工具。"
  },
  {
    "id": "futures",
    "label": "期货",
    "group": "product",
    "desc": "买卖双方约定在未来特定时间以约定价格交割一定数量标的资产的标准化合约。"
  },
  {
    "id": "options",
    "label": "期权",
    "group": "product",
    "desc": "赋予买方在未来特定时间以约定价格买入或卖出标的资产权利的合约。"
  },
  {
    "id": "insurance",
    "label": "保险",
    "group": "product",
    "desc": "通过缴纳保费将个体风险转移给保险公司的金融安排。"
  },
  {
    "id": "deposit",
    "label": "存款",
    "group": "product",
    "desc": "储户将资金存入银行并获取利息的金融行为，受存款保险制度保护。"
  },
  {
    "id": "forex",
    "label": "外汇",
    "group": "product",
    "desc": "不同国家货币之间的兑换与交易，全球交易量最大的金融市场。"
  },
  {
    "id": "trust",
    "label": "信托",
    "group": "product",
    "desc": "委托人将财产委托给受托人管理和处分，为受益人利益服务的制度安排。"
  },
  {
    "id": "wmp",
    "label": "理财产品",
    "group": "product",
    "desc": "银行或金融机构发行的集合投资产品，按风险等级分为PR1-PR5。"
  },
  {
    "id": "etf",
    "label": "ETF基金",
    "group": "product",
    "desc": "交易型开放式指数基金，跟踪特定指数，可在交易所实时买卖。"
  },
  {
    "id": "swap",
    "label": "互换",
    "group": "product",
    "desc": "双方约定在未来一段时间内交换现金流的金融合约。"
  },
  {
    "id": "repo",
    "label": "回购协议",
    "group": "product",
    "desc": "卖出证券并约定未来买回的短期融资工具，以证券为抵押的借款。"
  },
  {
    "id": "treasury_bond",
    "label": "国债",
    "group": "product",
    "desc": "中央政府发行的债券，以国家信用为担保，风险极低。"
  },
  {
    "id": "corporate_bond",
    "label": "企业债",
    "group": "product",
    "desc": "非金融企业发行的债务工具，信用风险高于国债。"
  },
  {
    "id": "convertible_bond",
    "label": "可转债",
    "group": "product",
    "desc": "在一定条件下可转换为发行公司股票的债券，兼具债权和股权特征。"
  },
  {
    "id": "abs",
    "label": "资产支持证券",
    "group": "product",
    "desc": "以基础资产未来现金流为支撑发行的证券，实现风险隔离和信用增级。"
  },
  {
    "id": "mbs",
    "label": "住房抵押贷款证券",
    "group": "product",
    "desc": "以住房抵押贷款池为底层资产的证券化产品。"
  },
  {
    "id": "cds",
    "label": "信用违约互换",
    "group": "product",
    "desc": "买方支付保费购买对特定债务工具违约风险的保险，信用衍生品的核心品种。"
  },
  {
    "id": "clo",
    "label": "贷款抵押债券",
    "group": "product",
    "desc": "以杠杆贷款池为底层资产的证券化产品，通过分层实现信用增级。"
  },
  {
    "id": "structured_note",
    "label": "结构化票据",
    "group": "product",
    "desc": "嵌入衍生品结构的债务工具，可根据投资者风险偏好定制收益结构。"
  },
  {
    "id": "reits",
    "label": "REITs",
    "group": "product",
    "desc": "房地产投资信托基金，投资于商业地产并分配租金收入和资产增值。"
  },
  {
    "id": "hedge_fund",
    "label": "对冲基金",
    "group": "product",
    "desc": "采用多种投资策略追求绝对收益的私募基金，杠杆使用灵活。"
  },
  {
    "id": "private_equity",
    "label": "私募股权",
    "group": "product",
    "desc": "投资于非上市企业股权，通过改善经营和退出获利。"
  },
  {
    "id": "mmf",
    "label": "货币基金",
    "group": "product",
    "desc": "投资于短期高流动性货币市场工具的开放式基金。"
  },
  {
    "id": "annuity",
    "label": "年金",
    "group": "product",
    "desc": "保险公司提供的定期支付产品，用于养老规划和长寿风险管理。"
  },
  {
    "id": "forwards",
    "label": "远期合约",
    "group": "product",
    "desc": "双方约定在未来特定日期以约定价格买卖资产的场外交易合约。"
  },
  {
    "id": "irs",
    "label": "利率互换",
    "group": "product",
    "desc": "双方交换固定利率与浮动利率现金流的场外衍生品，利率风险管理最重要工具。"
  },
  {
    "id": "ccs",
    "label": "货币互换",
    "group": "product",
    "desc": "双方交换不同币种本金和利息的场外衍生品，用于管理外汇风险。"
  },
  {
    "id": "total_return_swap",
    "label": "总收益互换",
    "group": "product",
    "desc": "一方支付资产总收益，另一方支付固定利率的衍生品合约。"
  },
  {
    "id": "index_futures",
    "label": "股指期货",
    "group": "product",
    "desc": "以股票指数为标的的期货合约，用于对冲系统性风险。"
  },
  {
    "id": "commodity_futures",
    "label": "商品期货",
    "group": "product",
    "desc": "以大宗商品为标的的期货合约，覆盖能源、金属、农产品。"
  },
  {
    "id": "stock_options",
    "label": "股票期权",
    "group": "product",
    "desc": "以个股为标的的期权合约，可用于收益增强和下行保护。"
  },
  {
    "id": "fx_options",
    "label": "外汇期权",
    "group": "product",
    "desc": "以汇率为标的的期权合约，用于管理汇率风险。"
  },
  {
    "id": "crypto_asset",
    "label": "加密资产",
    "group": "product",
    "desc": "基于区块链技术的数字资产，包括比特币、以太坊等，波动性极高。"
  },
  {
    "id": "stablecoin",
    "label": "稳定币",
    "group": "product",
    "desc": "锚定法币或资产篮子以维持价格稳定的加密资产。"
  },
  {
    "id": "green_bond",
    "label": "绿色债券",
    "group": "product",
    "desc": "募集资金专项用于环境友好项目的债券，可持续金融的重要工具。"
  },
  {
    "id": "sustainability_bond",
    "label": "可持续发展债券",
    "group": "product",
    "desc": "同时包含绿色和社会效益项目的债券，体现ESG投资理念。"
  },
  {
    "id": "covered_bond",
    "label": "担保债券",
    "group": "product",
    "desc": "以优质资产池为担保并保留在银行资产负债表上的债券，享有双重追索权。"
  },
  {
    "id": "perpetual_bond",
    "label": "永续债",
    "group": "product",
    "desc": "无固定到期日的债券，按期支付利息但不偿还本金，银行补充一级资本的工具。"
  },
  {
    "id": "warrant",
    "label": "权证",
    "group": "product",
    "desc": "赋予持有人在特定日期以特定价格认购或认沽标的证券的权利。"
  },
  {
    "id": "adr",
    "label": "美国存托凭证",
    "group": "product",
    "desc": "在美国市场发行的代表外国公司股票的凭证，方便美国投资者投资海外公司。"
  },
  {
    "id": "metal_account",
    "label": "黄金积存",
    "group": "product",
    "desc": "以黄金为标的的积存投资产品，投资者按约定定期买入黄金份额。"
  },
  {
    "id": "reverse_repo",
    "label": "逆回购",
    "group": "product",
    "desc": "买入证券并约定未来卖回的交易，央行流动性回收工具。"
  },
  {
    "id": "otc_derivative",
    "label": "场外衍生品",
    "group": "product",
    "desc": "在场外市场双边协商交易的衍生品合约，定制化强但信用风险较高。"
  },
  {
    "id": "etp",
    "label": "交易所交易产品",
    "group": "product",
    "desc": "包括ETF、ETN和ETC在内的交易型产品，提供对各类资产指数的便捷投资渠道。"
  },
  {
    "id": "social_bond",
    "label": "社会债券",
    "group": "product",
    "desc": "募集资金用于社会公益项目的债券，影响力投资的重要载体。"
  },
  {
    "id": "cat_bond",
    "label": "巨灾债券",
    "group": "product",
    "desc": "将保险风险转移至资本市场的工具，若触发特定巨灾事件则投资者损失部分本金。"
  },
  {
    "id": "leveraged_etf",
    "label": "杠杆ETF",
    "group": "product",
    "desc": "通过衍生品放大指数每日收益倍数的ETF产品，具有复利效应和波动率衰减风险。"
  },
  {
    "id": "inverse_etf",
    "label": "反向ETF",
    "group": "product",
    "desc": "做空指数的ETF产品，通过衍生品实现对指数反向收益的追踪，适合短期对冲。"
  },
  {
    "id": "crypto_futures",
    "label": "加密货币期货",
    "group": "product",
    "desc": "以比特币、以太坊等加密资产为标的的期货合约，波动性极高，杠杆效应显著。"
  },
  {
    "id": "weather_derivative",
    "label": "天气衍生品",
    "group": "product",
    "desc": "以气温、降雨量等天气指标为标的的衍生品合约，用于对冲天气相关经营风险。"
  },
  {
    "id": "vix_futures",
    "label": "VIX期货",
    "group": "product",
    "desc": "以波动率指数（VIX）为标的的期货合约，用于对冲市场波动率风险或做多市场恐慌情绪。"
  },
  {
    "id": "stock_market",
    "label": "股票市场",
    "group": "market",
    "desc": "股票发行和交易的市场，分为一级市场（发行）和二级市场（交易）。"
  },
  {
    "id": "bond_market",
    "label": "债券市场",
    "group": "market",
    "desc": "债券发行和流通的市场，是直接融资和货币政策传导的重要渠道。"
  },
  {
    "id": "forex_market",
    "label": "外汇市场",
    "group": "market",
    "desc": "不同货币兑换交易的市场，全球日交易量超7万亿美元，24小时运转。"
  },
  {
    "id": "futures_market",
    "label": "期货市场",
    "group": "market",
    "desc": "标准化期货合约交易的市场，提供价格发现和风险管理功能。"
  },
  {
    "id": "money_market",
    "label": "货币市场",
    "group": "market",
    "desc": "短期资金借贷市场，调节短期流动性，央行公开市场操作的主战场。"
  },
  {
    "id": "commodity_market",
    "label": "大宗商品市场",
    "group": "market",
    "desc": "能源、金属、农产品等大宗原材料交易市场，通胀的先行指标。"
  },
  {
    "id": "derivatives_market",
    "label": "衍生品市场",
    "group": "market",
    "desc": "期货、期权、互换等衍生工具交易的市场，名义本金规模远超基础资产市场。"
  },
  {
    "id": "interbank_market",
    "label": "银行间市场",
    "group": "market",
    "desc": "金融机构之间进行资金拆借、债券和外汇交易的批发市场。"
  },
  {
    "id": "otc_market",
    "label": "场外交易市场",
    "group": "market",
    "desc": "非集中交易、双边协商的金融交易市场，衍生品交易的主要场所。"
  },
  {
    "id": "a_share_market",
    "label": "A股市场",
    "group": "market",
    "desc": "中国内地注册企业发行、以人民币计价并在沪深交易所上市的股票市场。"
  },
  {
    "id": "h_share_market",
    "label": "H股市场",
    "group": "market",
    "desc": "中国内地注册企业在香港发行上市的股票市场，国际投资者参与中国企业的桥梁。"
  },
  {
    "id": "nasdaq",
    "label": "纳斯达克",
    "group": "market",
    "desc": "美国以科技股为主的证券交易所，全球第二大交易所，以高成长性著称。"
  },
  {
    "id": "nyse",
    "label": "纽约证券交易所",
    "group": "market",
    "desc": "全球市值最大的证券交易所，以蓝筹股和传统行业公司为主。"
  },
  {
    "id": "crypto_exchange",
    "label": "加密货币交易所",
    "group": "market",
    "desc": "比特币、以太坊等加密资产交易平台，24/7运营，波动性极高。"
  },
  {
    "id": "carbon_market",
    "label": "碳交易市场",
    "group": "market",
    "desc": "碳排放配额和减排信用交易的市场，应对气候变化的市场化机制。"
  },
  {
    "id": "gold_market",
    "label": "黄金市场",
    "group": "market",
    "desc": "黄金现货和衍生品交易市场，作为避险资产和通胀对冲工具地位独特。"
  },
  {
    "id": "repo_market",
    "label": "回购市场",
    "group": "market",
    "desc": "以证券为抵押的短期融资市场，是金融机构流动性管理核心渠道。"
  },
  {
    "id": "bond_connect",
    "label": "债券通",
    "group": "market",
    "desc": "连接内地与香港债券市场的互联互通机制，推动人民币国际化。"
  },
  {
    "id": "stock_connect",
    "label": "股票通",
    "group": "market",
    "desc": "沪港通、深港通等互联互通机制，实现内地与香港股票市场双向开放。"
  },
  {
    "id": "etf_market",
    "label": "ETF市场",
    "group": "market",
    "desc": "ETF的发行与交易市场，全球规模超10万亿美元，被动投资的核心载体。"
  },
  {
    "id": "structured_market",
    "label": "结构化产品市场",
    "group": "market",
    "desc": "挂钩衍生品结构的定制化金融产品发行和交易市场。"
  },
  {
    "id": "insurance_market",
    "label": "保险市场",
    "group": "market",
    "desc": "保险产品承保、再保险和风险转移的市场，社会保障体系的重要组成部分。"
  },
  {
    "id": "p2p_lending",
    "label": "P2P借贷市场",
    "group": "market",
    "desc": "个人对个人直接借贷的互联网金融模式，在中国曾爆发式增长后被严格整顿。"
  },
  {
    "id": "private_credit_market",
    "label": "私募信贷市场",
    "group": "market",
    "desc": "非银行金融机构向企业提供贷款的市场，近年来在全球快速增长。"
  },
  {
    "id": "reit_market",
    "label": "REITs市场",
    "group": "market",
    "desc": "房地产投资信托基金的发行和交易市场，提供低门槛房地产投资渠道。"
  },
  {
    "id": "sovereign_bond_market",
    "label": "主权债券市场",
    "group": "market",
    "desc": "各国政府发行的国债交易市场，提供无风险利率基准。"
  },
  {
    "id": "fx_swap_market",
    "label": "外汇掉期市场",
    "group": "market",
    "desc": "外汇掉期和远期交易市场，全球外汇市场交易量最大的部分。"
  },
  {
    "id": "cds_market",
    "label": "CDS市场",
    "group": "market",
    "desc": "信用违约互换交易市场，CDS利差是信用风险的重要市场价格指标。"
  },
  {
    "id": "shanghai_gold_exchange",
    "label": "上海金交所",
    "group": "market",
    "desc": "中国唯一的黄金交易所，提供贵金属现货和延期交易，中国黄金市场定价中心。"
  },
  {
    "id": "dalian_commodity_exchange",
    "label": "大商所",
    "group": "market",
    "desc": "大连商品交易所，中国最大的农产品期货交易市场，铁矿石期货全球影响力大。"
  },
  {
    "id": "zhengzhou_commodity_exchange",
    "label": "郑商所",
    "group": "market",
    "desc": "郑州商品交易所，以农产品期货为主，PTA、甲醇等化工品期货活跃，是中国中部大宗商品定价中心。"
  },
  {
    "id": "shfe",
    "label": "上期所",
    "group": "market",
    "desc": "上海期货交易所，以金属期货为核心，铜、铝、黄金、原油期货交易活跃，能源类期货品种丰富。"
  },
  {
    "id": "cffex",
    "label": "中金所",
    "group": "market",
    "desc": "中国金融期货交易所，上市股指期货和国债期货等金融衍生品，是金融期货风险管理核心平台。"
  },
  {
    "id": "dark_pool",
    "label": "暗池交易",
    "group": "market",
    "desc": "非公开显示报价的另类交易系统，为机构投资者提供大宗交易匿名执行渠道，降低市场冲击成本。"
  },
  {
    "id": "eurobond_market",
    "label": "欧洲债券市场",
    "group": "market",
    "desc": "在发行人所在国之外发行的国际债券交易市场，不受单一国家监管，是全球债券市场重要组成部分。"
  },
  {
    "id": "hedging",
    "label": "风险对冲",
    "group": "tool",
    "desc": "通过建立与现有头寸相反的衍生品头寸来抵消潜在损失的风险管理策略。"
  },
  {
    "id": "diversification",
    "label": "分散投资",
    "group": "tool",
    "desc": "将资金配置于不同资产类别、行业、地区以降低非系统性风险的策略。"
  },
  {
    "id": "risk_assessment",
    "label": "风险评估",
    "group": "tool",
    "desc": "运用定量和定性方法识别、计量、监测风险的过程。"
  },
  {
    "id": "stress_test",
    "label": "压力测试",
    "group": "tool",
    "desc": "在极端但可能发生的不利情景下评估金融机构损失承受能力的方法。"
  },
  {
    "id": "stop_loss",
    "label": "止损策略",
    "group": "tool",
    "desc": "预设价格阈值，当投资亏损达到该水平时自动平仓以限制损失的交易纪律。"
  },
  {
    "id": "var",
    "label": "VaR风险价值",
    "group": "tool",
    "desc": "在给定置信水平和持有期内，投资组合可能遭受的最大损失的统计度量。"
  },
  {
    "id": "cvar",
    "label": "CVaR/预期损失",
    "group": "tool",
    "desc": "条件风险价值，度量超过VaR部分损失的期望值，克服了VaR不满足次可加性的缺陷。"
  },
  {
    "id": "sensitivity_analysis",
    "label": "敏感性分析",
    "group": "tool",
    "desc": "评估单一风险因子变化对组合价值影响的方法，如久期和Delta。"
  },
  {
    "id": "scenario_analysis",
    "label": "情景分析",
    "group": "tool",
    "desc": "设定多个合理情景评估资产组合表现的定性定量结合方法。"
  },
  {
    "id": "backtesting",
    "label": "回测检验",
    "group": "tool",
    "desc": "将模型预测结果与实际发生值进行对比，检验风险模型准确性的方法。"
  },
  {
    "id": "monte_carlo",
    "label": "蒙特卡洛模拟",
    "group": "tool",
    "desc": "通过大量随机抽样模拟资产价格路径以评估风险分布的数值方法。"
  },
  {
    "id": "historical_simulation",
    "label": "历史模拟法",
    "group": "tool",
    "desc": "用历史价格变动序列直接计算组合风险分布的方法，不依赖分布假设。"
  },
  {
    "id": "credit_scoring",
    "label": "信用评分",
    "group": "tool",
    "desc": "基于借款人特征和历史数据量化信用风险的工具，FICO分数是最知名的个人信用评分。"
  },
  {
    "id": "credit_rating",
    "label": "信用评级",
    "group": "tool",
    "desc": "专业评级机构对发行人偿债能力和意愿的评估，分为投资级与投机级。"
  },
  {
    "id": "pd_lgd_ead",
    "label": "PD/LGD/EAD",
    "group": "tool",
    "desc": "信用风险量化三大核心参数：违约概率、违约损失率和违约风险敞口。"
  },
  {
    "id": "expected_loss",
    "label": "预期损失",
    "group": "tool",
    "desc": "在正常经营环境下可预见的平均信用损失，计算公式为PD×LGD×EAD。"
  },
  {
    "id": "unexpected_loss",
    "label": "非预期损失",
    "group": "tool",
    "desc": "实际损失超出预期损失的部分，需通过经济资本覆盖。"
  },
  {
    "id": "economic_capital",
    "label": "经济资本",
    "group": "tool",
    "desc": "金融机构基于内部模型评估的覆盖非预期损失所需资本。"
  },
  {
    "id": "regulatory_capital",
    "label": "监管资本",
    "group": "tool",
    "desc": "监管机构要求金融机构持有的最低资本额度，巴塞尔协议III规定了核心指标。"
  },
  {
    "id": "basel_iii",
    "label": "巴塞尔协议III",
    "group": "tool",
    "desc": "国际银行业监管框架，强化资本质量、引入杠杆率和流动性标准。"
  },
  {
    "id": "risk_appetite",
    "label": "风险偏好框架",
    "group": "tool",
    "desc": "机构层面设定的愿意承担风险的类型和总量，风险管理的顶层设计。"
  },
  {
    "id": "risk_limits",
    "label": "风险限额",
    "group": "tool",
    "desc": "对各类风险设定的量化约束，是风险偏好框架的落地工具。"
  },
  {
    "id": "kri",
    "label": "关键风险指标",
    "group": "tool",
    "desc": "用于监测风险水平变化的量化指标，风险预警和风险报告的核心内容。"
  },
  {
    "id": "early_warning",
    "label": "早期预警系统",
    "group": "tool",
    "desc": "通过监测先行指标和异常信号提前识别风险积聚的系统。"
  },
  {
    "id": "three_lines",
    "label": "三道防线",
    "group": "tool",
    "desc": "业务部门、风险管理职能、内部审计构成的风险管理治理架构。"
  },
  {
    "id": "rcsa",
    "label": "风险控制自评",
    "group": "tool",
    "desc": "RCSA，业务部门自行识别和评估风险与控制措施的过程，操作风险管理核心工具。"
  },
  {
    "id": "risk_culture",
    "label": "风险文化",
    "group": "tool",
    "desc": "组织内关于风险管理的共同价值观、信念和行为准则。"
  },
  {
    "id": "cro",
    "label": "首席风险官",
    "group": "tool",
    "desc": "CRO，负责机构全面风险管理的最高管理者，直接向董事会报告。"
  },
  {
    "id": "duration",
    "label": "久期管理",
    "group": "tool",
    "desc": "通过调整固定收益组合的久期来控制利率风险，资产负债管理的核心工具。"
  },
  {
    "id": "immunization",
    "label": "免疫策略",
    "group": "tool",
    "desc": "通过匹配资产与负债的久期和凸性，使组合价值对利率变动免疫的策略。"
  },
  {
    "id": "risk_budgeting",
    "label": "风险预算",
    "group": "tool",
    "desc": "将总风险限额按策略或资产类别分配的方法，确保风险承担与预期收益匹配。"
  },
  {
    "id": "ifrs9",
    "label": "IFRS 9",
    "group": "tool",
    "desc": "国际财务报告准则第9号，引入预期损失模型替代已发生损失模型。"
  },
  {
    "id": "solvency_ii",
    "label": "偿付能力II",
    "group": "tool",
    "desc": "欧盟保险业监管框架，采用三支柱结构，基于风险确定资本要求。"
  },
  {
    "id": "liquidity_coverage",
    "label": "流动性覆盖率",
    "group": "tool",
    "desc": "LCR，衡量银行在压力情景下30天内可动用优质流动性资产覆盖净现金流出的能力。"
  },
  {
    "id": "nsfr",
    "label": "净稳定资金比率",
    "group": "tool",
    "desc": "NSFR，衡量银行可用稳定资金来源与所需稳定资金匹配程度的指标。"
  },
  {
    "id": "collateral_mgmt",
    "label": "抵押品管理",
    "group": "tool",
    "desc": "对交易中抵押品的估值、追加、替换和优化管理。"
  },
  {
    "id": "netting",
    "label": "净额结算",
    "group": "tool",
    "desc": "将交易双方之间的多笔债权债务相互抵销后按净额结算。"
  },
  {
    "id": "ccp",
    "label": "中央对手方",
    "group": "tool",
    "desc": "CCP，在衍生品交易中充当买卖双方共同对手方，集中管理对手方风险。"
  },
  {
    "id": "var_backtesting",
    "label": "VaR回测",
    "group": "tool",
    "desc": "检验VaR模型准确性的方法，巴塞尔采用交通灯法评估。"
  },
  {
    "id": "kupiec_test",
    "label": "Kupiec检验",
    "group": "tool",
    "desc": "基于似然比统计量检验VaR例外数是否符合预期置信水平的统计方法。"
  },
  {
    "id": "christoffersen_test",
    "label": "Christoffersen检验",
    "group": "tool",
    "desc": "检验VaR例外数不仅无条件覆盖正确，且例外序列独立的回测方法，比Kupiec检验更严格。"
  },
  {
    "id": "loss_distribution",
    "label": "损失分布法",
    "group": "tool",
    "desc": "基于历史损失数据拟合损失频率和严重度分布，计算操作风险资本要求的高级计量方法。"
  },
  {
    "id": "risk_dashboard",
    "label": "风险仪表盘",
    "group": "tool",
    "desc": "将关键风险指标、限额使用情况和风险趋势集中可视化展示的管理工具，支持实时风险监控。"
  },
  {
    "id": "risk_reporting",
    "label": "风险报告",
    "group": "tool",
    "desc": "定期向管理层和监管机构汇报风险状况、限额使用和风险事件的制度性安排，是风险治理的重要环节。"
  },
  {
    "id": "traded_risk_control",
    "label": "交易风控",
    "group": "tool",
    "desc": "对交易过程中的市场风险、信用风险和操作风险进行实时监控和限额管理的系统。"
  },
  {
    "id": "black_scholes",
    "label": "Black-Scholes模型",
    "group": "model",
    "desc": "期权定价的开创性模型，基于无套利原理和伊藤引理推导，获1997年诺贝尔经济学奖。"
  },
  {
    "id": "binomial_tree",
    "label": "二叉树模型",
    "group": "model",
    "desc": "通过构建资产价格上升/下降的离散时间树来定价期权的数值方法。"
  },
  {
    "id": "heston_model",
    "label": "Heston模型",
    "group": "model",
    "desc": "随机波动率模型，假设波动率遵循均值回归过程，能捕捉波动率微笑和偏斜。"
  },
  {
    "id": "vasicek_model",
    "label": "Vasicek模型",
    "group": "model",
    "desc": "经典利率期限结构模型，假设短期利率遵循均值回归的OU过程。"
  },
  {
    "id": "cir_model",
    "label": "CIR模型",
    "group": "model",
    "desc": "Cox-Ingersoll-Ross利率模型，改进了Vasicek模型利率非负，广泛应用于利率衍生品定价。"
  },
  {
    "id": "hull_white",
    "label": "Hull-White模型",
    "group": "model",
    "desc": "扩展Vasicek模型，通过引入时变参数精确拟合初始收益率曲线。"
  },
  {
    "id": "garch",
    "label": "GARCH模型",
    "group": "model",
    "desc": "广义自回归条件异方差模型，捕获金融时间序列的波动率聚集现象。"
  },
  {
    "id": "egarch",
    "label": "EGARCH模型",
    "group": "model",
    "desc": "指数GARCH模型，能捕获波动率的非对称效应（杠杆效应）。"
  },
  {
    "id": "dcc_garch",
    "label": "DCC-GARCH",
    "group": "model",
    "desc": "动态条件相关GARCH模型，估计多资产间时变相关系数。"
  },
  {
    "id": "copula",
    "label": "Copula函数",
    "group": "model",
    "desc": "连接边缘分布与联合分布的数学工具，用于建模多变量间的非线性依赖结构。"
  },
  {
    "id": "gaussian_copula",
    "label": "高斯Copula",
    "group": "model",
    "desc": "最常用的Copula函数，CDO定价的基础工具，2008年危机中因低估尾部依赖受批评。"
  },
  {
    "id": "t_copula",
    "label": "t-Copula",
    "group": "model",
    "desc": "学生t-Copula，能捕捉尾部依赖，比高斯Copula更适合金融风险建模。"
  },
  {
    "id": "merton_model",
    "label": "Merton模型",
    "group": "model",
    "desc": "将公司股权视为资产的看涨期权，结构化信用风险模型的奠基之作。"
  },
  {
    "id": "kmv_model",
    "label": "KMV模型",
    "group": "model",
    "desc": "基于Merton框架的信用风险模型，通过股票市场数据估计企业违约概率EDF。"
  },
  {
    "id": "creditmetrics",
    "label": "CreditMetrics",
    "group": "model",
    "desc": "J.P.Morgan开发的信用风险模型，基于信用评级迁移矩阵评估信用组合VaR。"
  },
  {
    "id": "credit_risk_plus",
    "label": "CreditRisk+",
    "group": "model",
    "desc": "瑞士信贷开发的精算式信用风险模型，假设违约服从泊松分布。"
  },
  {
    "id": "reduced_form",
    "label": "简约模型",
    "group": "model",
    "desc": "将违约视为外生随机事件（由强度过程驱动），适合信用衍生品定价。"
  },
  {
    "id": "cox_model",
    "label": "Cox比例风险模型",
    "group": "model",
    "desc": "生存分析核心模型，用于估计违约时间的影响因素。"
  },
  {
    "id": "logistic_reg",
    "label": "Logistic回归",
    "group": "model",
    "desc": "经典二分类模型，输出违约概率（0-1之间），信用评分卡和PD模型基础方法。"
  },
  {
    "id": "random_forest",
    "label": "随机森林",
    "group": "model",
    "desc": "基于决策树的集成学习模型，在信用评估和欺诈检测中表现优异。"
  },
  {
    "id": "xgboost",
    "label": "XGBoost",
    "group": "model",
    "desc": "极端梯度提升模型，以高效并行计算和正则化著称，违约预测性能标杆。"
  },
  {
    "id": "svm",
    "label": "支持向量机",
    "group": "model",
    "desc": "通过寻找最优超平面进行分类的模型，擅长处理高维非线性问题。"
  },
  {
    "id": "neural_network",
    "label": "神经网络",
    "group": "model",
    "desc": "模拟人脑神经元结构的深度学习模型，在信用评估和风险管理中日益重要。"
  },
  {
    "id": "lstm",
    "label": "LSTM",
    "group": "model",
    "desc": "长短期记忆神经网络，擅长处理序列数据和时间依赖，金融时间序列预测表现出色。"
  },
  {
    "id": "transformer",
    "label": "Transformer",
    "group": "model",
    "desc": "基于自注意力机制的深度学习架构，在金融文本分析和市场预测中展现强大能力。"
  },
  {
    "id": "bayesian_network",
    "label": "贝叶斯网络",
    "group": "model",
    "desc": "基于概率图模型的不确定性推理框架，适用于操作风险情景分析。"
  },
  {
    "id": "markov_chain",
    "label": "马尔可夫链",
    "group": "model",
    "desc": "描述系统状态转移的随机过程，广泛应用于信用评级迁移和利率模型。"
  },
  {
    "id": "hmm",
    "label": "隐马尔可夫模型",
    "group": "model",
    "desc": "假设观测序列由隐藏状态序列驱动的模型，用于市场状态识别。"
  },
  {
    "id": "stochastic_vol",
    "label": "随机波动率模型",
    "group": "model",
    "desc": "假设波动率本身是随机过程的一类模型，更好地拟合期权市场波动率微笑。"
  },
  {
    "id": "jump_diffusion",
    "label": "跳跃扩散模型",
    "group": "model",
    "desc": "在连续扩散过程基础上加入随机跳跃项，能捕捉资产价格的突然大幅变动。"
  },
  {
    "id": "ou_process",
    "label": "OU过程",
    "group": "model",
    "desc": "Ornstein-Uhlenbeck均值回归过程，广泛应用于利率、波动率和大宗商品价格建模。"
  },
  {
    "id": "ito_calculus",
    "label": "伊藤积分",
    "group": "model",
    "desc": "随机微积分的基础工具，为随机微分方程求解提供数学框架。"
  },
  {
    "id": "feynman_kac",
    "label": "Feynman-Kac公式",
    "group": "model",
    "desc": "连接偏微分方程与随机过程的数学定理，衍生品定价的核心。"
  },
  {
    "id": "finite_difference",
    "label": "有限差分法",
    "group": "model",
    "desc": "求解偏微分方程的数值方法，适用于美式期权和奇异期权定价。"
  },
  {
    "id": "genetic_algorithm",
    "label": "遗传算法",
    "group": "model",
    "desc": "模拟自然选择和遗传机制的优化算法，用于投资组合优化和模型选择。"
  },
  {
    "id": "particle_filter",
    "label": "粒子滤波",
    "group": "model",
    "desc": "基于蒙特卡洛的序贯状态估计方法，适用于非线性非高斯动态系统。"
  },
  {
    "id": "kalman_filter",
    "label": "卡尔曼滤波",
    "group": "model",
    "desc": "线性动态系统的最优状态估计方法，高频交易信号处理和利率期限结构估计。"
  },
  {
    "id": "pca",
    "label": "主成分分析",
    "group": "model",
    "desc": "PCA降维技术，将高度相关的风险因子分解为独立主成分，利率曲线建模基础。"
  },
  {
    "id": "factor_model",
    "label": "因子模型",
    "group": "model",
    "desc": "将资产收益分解为共同因子和特质收益的模型，风险分解和组合优化核心工具。"
  },
  {
    "id": "eigenvalue",
    "label": "特征值分析",
    "group": "model",
    "desc": "通过协方差矩阵特征值分解识别主要风险方向，PCA和风险预算的数学基础。"
  },
  {
    "id": "shrinkage",
    "label": "收缩估计",
    "group": "model",
    "desc": "将样本协方差矩阵向结构化目标矩阵收缩，提高估计稳健性的方法。"
  },
  {
    "id": "lasso",
    "label": "LASSO回归",
    "group": "model",
    "desc": "带L1正则化的线性回归，实现变量选择和稀疏性。"
  },
  {
    "id": "gradient_boosting",
    "label": "梯度提升",
    "group": "model",
    "desc": "序贯集成学习方法，每步拟合前一步残差，表格数据建模最强方法之一。"
  },
  {
    "id": "autoencoder",
    "label": "自编码器",
    "group": "model",
    "desc": "无监督神经网络，通过重构输入学习低维表示，用于异常检测和风险因子发现。"
  },
  {
    "id": "gan",
    "label": "生成对抗网络",
    "group": "model",
    "desc": "GAN可生成逼真的金融情景数据，用于压力测试情景生成和稀有事件模拟。"
  },
  {
    "id": "evt",
    "label": "极值理论",
    "group": "model",
    "desc": "专门研究极端事件统计规律的数学理论，尾部风险量化的重要方法。"
  },
  {
    "id": "pot",
    "label": "POT方法",
    "group": "model",
    "desc": "Peaks Over Threshold，极值理论中超过阈值的超额值建模方法。"
  },
  {
    "id": "block_maxima",
    "label": "区间极值法",
    "group": "model",
    "desc": "极值理论中取固定区间最大值的建模方法，适合低频极端事件。"
  },
  {
    "id": "importance_sampling",
    "label": "重要性抽样",
    "group": "model",
    "desc": "方差缩减技术，大幅提高蒙特卡洛模拟估计尾部风险效率。"
  },
  {
    "id": "regime_switching",
    "label": "区制转换模型",
    "group": "model",
    "desc": "假设经济或市场在不同状态间切换，能更好地捕捉市场结构性变化。"
  },
  {
    "id": "liquidity_adj_var",
    "label": "流动性调整VaR",
    "group": "model",
    "desc": "在传统VaR基础上加入流动性成本调整的风险度量，更真实反映市场流动性风险对组合的影响。"
  },
  {
    "id": "coherent_risk_measure",
    "label": "一致性风险度量",
    "group": "model",
    "desc": "满足单调性、次可加性、正齐次性和平移不变性的风险度量，CVaR是典型代表，VaR不满足次可加性。"
  },
  {
    "id": "spectral_risk_measure",
    "label": "谱风险度量",
    "group": "model",
    "desc": "通过风险厌恶函数对分位数进行加权平均的风险度量，是一致性风险度量的推广，更灵活反映风险偏好。"
  },
  {
    "id": "expected_shortfall",
    "label": "预期短缺",
    "group": "model",
    "desc": "ES与CVaR等价，度量超过VaR部分损失的期望值，巴塞尔协议III已采用ES替代VaR作为市场风险度量标准。"
  },
  {
    "id": "deep_hedging",
    "label": "深度对冲",
    "group": "model",
    "desc": "利用深度神经网络直接优化对冲策略，端到端学习最优对冲比率，比传统Delta对冲更灵活高效。"
  },
  {
    "id": "machine_learning",
    "label": "机器学习",
    "group": "ai",
    "desc": "AI的核心分支，通过算法从数据中学习模式和规律，在信用评分、欺诈检测等广泛应用。"
  },
  {
    "id": "deep_learning",
    "label": "深度学习",
    "group": "ai",
    "desc": "使用多层神经网络的机器学习方法，擅长处理非结构化数据（文本、图像、语音）。"
  },
  {
    "id": "nlp",
    "label": "自然语言处理",
    "group": "ai",
    "desc": "NLP使计算机理解和生成人类语言，在金融中用于新闻情感分析、财报解读和合规监控。"
  },
  {
    "id": "reinforcement_learning",
    "label": "强化学习",
    "group": "ai",
    "desc": "通过与环境交互最大化累积奖励的机器学习范式，在动态交易策略优化中展现潜力。"
  },
  {
    "id": "federated_learning",
    "label": "联邦学习",
    "group": "ai",
    "desc": "在保护数据隐私的前提下联合多方数据训练模型的分布式机器学习技术。"
  },
  {
    "id": "transfer_learning",
    "label": "迁移学习",
    "group": "ai",
    "desc": "将源域学到的知识迁移到目标域，解决金融建模中标签数据稀缺的问题。"
  },
  {
    "id": "gnn",
    "label": "图神经网络",
    "group": "ai",
    "desc": "处理图结构数据的深度学习模型，天然适合金融网络分析、反洗钱网络。"
  },
  {
    "id": "llm",
    "label": "大语言模型",
    "group": "ai",
    "desc": "LLM如GPT、GLM、文心一言等，在金融文本生成、报告撰写和合规审查中前景广阔。"
  },
  {
    "id": "sentiment_analysis",
    "label": "情感分析",
    "group": "ai",
    "desc": "从新闻、社交媒体和分析师报告中提取市场情绪的技术，量化交易和风险预警的重要信号。"
  },
  {
    "id": "ner",
    "label": "命名实体识别",
    "group": "ai",
    "desc": "从非结构化文本中抽取实体（公司、人物、事件），金融知识图谱构建和事件驱动分析的基础。"
  },
  {
    "id": "text_classification",
    "label": "文本分类",
    "group": "ai",
    "desc": "将金融文档自动归类，加速监管报告和合规审查流程。"
  },
  {
    "id": "topic_modeling",
    "label": "主题建模",
    "group": "ai",
    "desc": "自动发现大量文档中隐含主题的技术，用于分析央行会议纪要和监管文件趋势。"
  },
  {
    "id": "word_embedding",
    "label": "词嵌入",
    "group": "ai",
    "desc": "将词汇映射为稠密向量表示，捕获语义关系，金融NLP的基础技术。"
  },
  {
    "id": "bert",
    "label": "BERT模型",
    "group": "ai",
    "desc": "基于Transformer的预训练语言模型，通过双向上下文理解文本语义。"
  },
  {
    "id": "fraud_detection",
    "label": "欺诈检测",
    "group": "ai",
    "desc": "利用机器学习识别异常交易模式的AI应用，支付安全和信用申请核心风控技术。"
  },
  {
    "id": "anomaly_detection",
    "label": "异常检测",
    "group": "ai",
    "desc": "识别与正常模式显著偏离的罕见事件，应用于内幕交易识别和系统故障预警。"
  },
  {
    "id": "aml",
    "label": "反洗钱",
    "group": "ai",
    "desc": "AML利用AI识别可疑交易和资金流向，降低误报率并提高合规效率。"
  },
  {
    "id": "kyc",
    "label": "KYC/AML合规",
    "group": "ai",
    "desc": "AI辅助客户身份识别和尽职调查，自动化审查身份证件和制裁名单匹配。"
  },
  {
    "id": "rpa",
    "label": "机器人流程自动化",
    "group": "ai",
    "desc": "RPA自动化执行重复性金融操作任务，降本增效并减少人为操作风险。"
  },
  {
    "id": "idp",
    "label": "智能文档处理",
    "group": "ai",
    "desc": "利用OCR和NLP自动提取、理解和分类金融文档中的结构化信息。"
  },
  {
    "id": "ocr",
    "label": "OCR识别",
    "group": "ai",
    "desc": "光学字符识别技术，将扫描件和图片中的文字转为可处理文本。"
  },
  {
    "id": "chatbot",
    "label": "智能客服",
    "group": "ai",
    "desc": "基于NLP的对话系统，处理客户咨询、投诉和产品推荐。"
  },
  {
    "id": "voice_recognition",
    "label": "语音识别",
    "group": "ai",
    "desc": "将语音转文字并分析情感和意图的AI技术，应用于合规录音分析。"
  },
  {
    "id": "algo_trading",
    "label": "算法交易",
    "group": "ai",
    "desc": "利用计算机程序按预设规则自动执行交易策略，降低执行成本和控制市场冲击。"
  },
  {
    "id": "hft",
    "label": "高频交易",
    "group": "ai",
    "desc": "以微秒级速度捕捉市场微观结构套利机会的交易模式。"
  },
  {
    "id": "smart_order_routing",
    "label": "智能订单路由",
    "group": "ai",
    "desc": "AI根据流动性、价差和延迟动态选择最优交易场所和执行策略。"
  },
  {
    "id": "robo_advisor",
    "label": "智能投顾",
    "group": "ai",
    "desc": "基于算法和AI提供自动化投资建议和资产配置的服务，降低投顾门槛。"
  },
  {
    "id": "portfolio_optimization",
    "label": "组合优化",
    "group": "ai",
    "desc": "利用AI和优化算法在收益-风险-约束之间寻求最优资产配置。"
  },
  {
    "id": "factor_investing",
    "label": "因子投资",
    "group": "ai",
    "desc": "识别和配置驱动资产收益的系统性因子，AI提升因子构建和动态配置效率。"
  },
  {
    "id": "alternative_data",
    "label": "另类数据",
    "group": "ai",
    "desc": "非传统金融数据源（卫星图像、信用卡交易、社交媒体），AI是其挖掘和信号化的核心技术。"
  },
  {
    "id": "satellite_imagery",
    "label": "卫星图像分析",
    "group": "ai",
    "desc": "通过AI分析卫星图像监测工厂开工率、零售流量和农作物产量。"
  },
  {
    "id": "social_media_analytics",
    "label": "社交媒体分析",
    "group": "ai",
    "desc": "从Twitter、微博等平台提取市场情绪和投资者关注度。"
  },
  {
    "id": "news_analytics",
    "label": "新闻分析",
    "group": "ai",
    "desc": "利用NLP实时处理海量财经新闻，抽取事件、情绪和影响。"
  },
  {
    "id": "time_series_forecast",
    "label": "时间序列预测",
    "group": "ai",
    "desc": "利用深度学习预测金融指标，量化交易和风险管理的核心技术。"
  },
  {
    "id": "nowcasting",
    "label": "即时预测",
    "group": "ai",
    "desc": "Nowcasting利用高频实时数据预测当前经济状态，弥补官方统计滞后。"
  },
  {
    "id": "regime_detection",
    "label": "市场状态识别",
    "group": "ai",
    "desc": "AI自动识别市场处于牛市/熊市、高波动/低波动等状态。"
  },
  {
    "id": "xai",
    "label": "可解释AI",
    "group": "ai",
    "desc": "XAI使AI决策过程透明可理解，金融监管合规的刚性需求。"
  },
  {
    "id": "shap",
    "label": "SHAP值",
    "group": "ai",
    "desc": "基于Shapley值的特征重要性解释方法，金融模型可解释性的标准工具。"
  },
  {
    "id": "lime",
    "label": "LIME",
    "group": "ai",
    "desc": "通过局部线性近似解释黑箱模型预测，补充全局可解释性。"
  },
  {
    "id": "model_risk_mgmt",
    "label": "模型风险管理",
    "group": "ai",
    "desc": "MRM对AI/ML模型全生命周期进行验证、监控和治理，美联储SR 11-7是监管标杆。"
  },
  {
    "id": "ai_governance",
    "label": "AI治理",
    "group": "ai",
    "desc": "建立AI应用的伦理、合规和质量控制框架，确保AI系统公平性和透明性。"
  },
  {
    "id": "responsible_ai",
    "label": "负责任AI",
    "group": "ai",
    "desc": "确保AI系统不产生歧视、偏见或有害结果的伦理框架。"
  },
  {
    "id": "fairness_ai",
    "label": "AI公平性",
    "group": "ai",
    "desc": "检测和消除AI模型在信贷审批、保险定价等场景中可能存在的偏见。"
  },
  {
    "id": "bias_detection",
    "label": "偏见检测",
    "group": "ai",
    "desc": "识别数据、算法和部署过程中可能导致不公平结果的偏见来源。"
  },
  {
    "id": "adversarial_robust",
    "label": "对抗鲁棒性",
    "group": "ai",
    "desc": "提高AI模型对恶意输入扰动的抵抗能力，AI安全的前沿课题。"
  },
  {
    "id": "graph_analytics",
    "label": "图谱分析",
    "group": "ai",
    "desc": "利用图算法分析金融网络中的风险传导路径和关键节点。"
  },
  {
    "id": "privacy_computing",
    "label": "隐私计算",
    "group": "ai",
    "desc": "联邦学习、多方安全计算和可信执行环境等保护数据隐私的技术。"
  },
  {
    "id": "automl",
    "label": "自动机器学习",
    "group": "ai",
    "desc": "AutoML自动完成特征工程、模型选择和超参数调优，降低AI应用门槛。"
  },
  {
    "id": "digital_twin",
    "label": "数字孪生",
    "group": "ai",
    "desc": "构建金融系统或业务的虚拟镜像，支持实时仿真、压力测试和决策优化。"
  },
  {
    "id": "knowledge_graph",
    "label": "知识图谱",
    "group": "ai",
    "desc": "用图结构表示实体及其关系的知识库，金融中用于企业关联分析和智能风控。"
  },
  {
    "id": "quantum_ml",
    "label": "量子机器学习",
    "group": "ai",
    "desc": "利用量子计算加速机器学习算法的新兴技术，在组合优化和风险模拟中具有潜在颠覆性应用。"
  },
  {
    "id": "synthetic_data",
    "label": "合成数据生成",
    "group": "ai",
    "desc": "利用GAN、VAE等生成模型创建保留原始数据统计特征的合成数据，解决金融数据隐私和稀缺问题。"
  },
  {
    "id": "contrastive_learning",
    "label": "对比学习",
    "group": "ai",
    "desc": "自监督学习方法，通过拉近相似样本、推远不同样本学习特征表示，在金融异常检测中表现优异。"
  },
  {
    "id": "multimodal_ai",
    "label": "多模态AI",
    "group": "ai",
    "desc": "融合文本、图像、语音、表格等多种数据模态的AI技术，全面捕捉金融风险和机会信号。"
  },
  {
    "id": "causal_inference",
    "label": "因果推断",
    "group": "ai",
    "desc": "区别相关性与因果性的AI方法，在金融风控中用于识别真正的风险驱动因素和制定干预策略。"
  }
],

  edges: [
  {
    "from": "credit_risk",
    "to": "bond",
    "label": "影响"
  },
  {
    "from": "credit_risk",
    "to": "wmp",
    "label": "影响"
  },
  {
    "from": "credit_risk",
    "to": "trust",
    "label": "影响"
  },
  {
    "from": "credit_risk",
    "to": "corporate_bond",
    "label": "核心影响"
  },
  {
    "from": "credit_risk",
    "to": "clo",
    "label": "影响"
  },
  {
    "from": "credit_risk",
    "to": "abs",
    "label": "影响"
  },
  {
    "from": "credit_risk",
    "to": "perpetual_bond",
    "label": "影响"
  },
  {
    "from": "credit_spread_risk",
    "to": "bond",
    "label": "影响"
  },
  {
    "from": "credit_spread_risk",
    "to": "corporate_bond",
    "label": "核心影响"
  },
  {
    "from": "credit_spread_risk",
    "to": "cds",
    "label": "定价"
  },
  {
    "from": "default_risk",
    "to": "bond",
    "label": "核心影响"
  },
  {
    "from": "default_risk",
    "to": "corporate_bond",
    "label": "核心影响"
  },
  {
    "from": "default_risk",
    "to": "cds",
    "label": "触发"
  },
  {
    "from": "default_risk",
    "to": "abs",
    "label": "影响"
  },
  {
    "from": "default_risk",
    "to": "clo",
    "label": "影响"
  },
  {
    "from": "market_risk",
    "to": "stock",
    "label": "影响"
  },
  {
    "from": "market_risk",
    "to": "bond",
    "label": "影响"
  },
  {
    "from": "market_risk",
    "to": "forex",
    "label": "影响"
  },
  {
    "from": "market_risk",
    "to": "fund",
    "label": "影响"
  },
  {
    "from": "market_risk",
    "to": "etf",
    "label": "影响"
  },
  {
    "from": "market_risk",
    "to": "futures",
    "label": "影响"
  },
  {
    "from": "market_risk",
    "to": "reits",
    "label": "影响"
  },
  {
    "from": "market_risk",
    "to": "crypto_asset",
    "label": "高波动"
  },
  {
    "from": "interest_risk",
    "to": "bond",
    "label": "影响"
  },
  {
    "from": "interest_risk",
    "to": "wmp",
    "label": "影响"
  },
  {
    "from": "interest_risk",
    "to": "treasury_bond",
    "label": "核心影响"
  },
  {
    "from": "interest_risk",
    "to": "irs",
    "label": "对冲需求"
  },
  {
    "from": "interest_risk",
    "to": "perpetual_bond",
    "label": "敏感"
  },
  {
    "from": "interest_risk",
    "to": "convertible_bond",
    "label": "影响"
  },
  {
    "from": "yield_curve_risk",
    "to": "treasury_bond",
    "label": "核心影响"
  },
  {
    "from": "yield_curve_risk",
    "to": "irs",
    "label": "影响"
  },
  {
    "from": "yield_curve_risk",
    "to": "bond",
    "label": "影响"
  },
  {
    "from": "fx_risk",
    "to": "forex",
    "label": "影响"
  },
  {
    "from": "fx_risk",
    "to": "fund",
    "label": "影响"
  },
  {
    "from": "fx_risk",
    "to": "ccs",
    "label": "对冲需求"
  },
  {
    "from": "fx_risk",
    "to": "fx_options",
    "label": "对冲需求"
  },
  {
    "from": "fx_risk",
    "to": "adr",
    "label": "影响"
  },
  {
    "from": "liquidity_risk",
    "to": "stock",
    "label": "影响"
  },
  {
    "from": "liquidity_risk",
    "to": "bond",
    "label": "影响"
  },
  {
    "from": "liquidity_risk",
    "to": "fund",
    "label": "影响"
  },
  {
    "from": "liquidity_risk",
    "to": "mmf",
    "label": "核心影响"
  },
  {
    "from": "liquidity_risk",
    "to": "reits",
    "label": "影响"
  },
  {
    "from": "funding_risk",
    "to": "repo",
    "label": "核心影响"
  },
  {
    "from": "funding_risk",
    "to": "mmf",
    "label": "影响"
  },
  {
    "from": "redemption_risk",
    "to": "fund",
    "label": "核心影响"
  },
  {
    "from": "redemption_risk",
    "to": "etf",
    "label": "影响"
  },
  {
    "from": "redemption_risk",
    "to": "hedge_fund",
    "label": "核心影响"
  },
  {
    "from": "operational_risk",
    "to": "fund",
    "label": "影响"
  },
  {
    "from": "operational_risk",
    "to": "wmp",
    "label": "影响"
  },
  {
    "from": "tech_risk",
    "to": "stock",
    "label": "影响"
  },
  {
    "from": "tech_risk",
    "to": "crypto_asset",
    "label": "影响"
  },
  {
    "from": "inflation_risk",
    "to": "deposit",
    "label": "侵蚀"
  },
  {
    "from": "inflation_risk",
    "to": "bond",
    "label": "侵蚀"
  },
  {
    "from": "inflation_risk",
    "to": "commodity_futures",
    "label": "对冲需求"
  },
  {
    "from": "inflation_risk",
    "to": "annuity",
    "label": "侵蚀"
  },
  {
    "from": "deflation_risk",
    "to": "stock",
    "label": "负面影响"
  },
  {
    "from": "deflation_risk",
    "to": "corporate_bond",
    "label": "增加违约"
  },
  {
    "from": "country_risk",
    "to": "bond",
    "label": "影响"
  },
  {
    "from": "country_risk",
    "to": "sovereign_bond",
    "label": "核心影响"
  },
  {
    "from": "sovereign_risk",
    "to": "treasury_bond",
    "label": "核心影响"
  },
  {
    "from": "sovereign_risk",
    "to": "forex",
    "label": "影响"
  },
  {
    "from": "sovereign_debt_risk",
    "to": "sovereign_bond",
    "label": "核心影响"
  },
  {
    "from": "compliance_risk",
    "to": "wmp",
    "label": "约束"
  },
  {
    "from": "compliance_risk",
    "to": "trust",
    "label": "约束"
  },
  {
    "from": "compliance_risk",
    "to": "structured_note",
    "label": "约束"
  },
  {
    "from": "regulatory_risk",
    "to": "crypto_asset",
    "label": "核心影响"
  },
  {
    "from": "regulatory_risk",
    "to": "stablecoin",
    "label": "核心影响"
  },
  {
    "from": "regulatory_risk",
    "to": "otc_derivative",
    "label": "约束"
  },
  {
    "from": "volatility_risk",
    "to": "options",
    "label": "核心影响"
  },
  {
    "from": "volatility_risk",
    "to": "stock_options",
    "label": "影响"
  },
  {
    "from": "volatility_risk",
    "to": "crypto_asset",
    "label": "高波动"
  },
  {
    "from": "basis_risk",
    "to": "futures",
    "label": "核心影响"
  },
  {
    "from": "basis_risk",
    "to": "index_futures",
    "label": "影响"
  },
  {
    "from": "prepayment_risk",
    "to": "mbs",
    "label": "核心影响"
  },
  {
    "from": "prepayment_risk",
    "to": "abs",
    "label": "影响"
  },
  {
    "from": "reinvestment_risk",
    "to": "bond",
    "label": "影响"
  },
  {
    "from": "reinvestment_risk",
    "to": "annuity",
    "label": "影响"
  },
  {
    "from": "concentration_risk",
    "to": "fund",
    "label": "影响"
  },
  {
    "from": "concentration_risk",
    "to": "hedge_fund",
    "label": "影响"
  },
  {
    "from": "model_risk",
    "to": "structured_note",
    "label": "影响"
  },
  {
    "from": "model_risk",
    "to": "options",
    "label": "影响"
  },
  {
    "from": "model_risk",
    "to": "cds",
    "label": "影响"
  },
  {
    "from": "legal_risk",
    "to": "trust",
    "label": "影响"
  },
  {
    "from": "legal_risk",
    "to": "private_equity",
    "label": "影响"
  },
  {
    "from": "underwriting_risk",
    "to": "insurance",
    "label": "核心影响"
  },
  {
    "from": "underwriting_risk",
    "to": "annuity",
    "label": "影响"
  },
  {
    "from": "climate_risk",
    "to": "green_bond",
    "label": "推动"
  },
  {
    "from": "climate_risk",
    "to": "insurance",
    "label": "增加赔付"
  },
  {
    "from": "climate_risk",
    "to": "cat_bond",
    "label": "需求增长"
  },
  {
    "from": "climate_risk",
    "to": "sustainability_bond",
    "label": "推动"
  },
  {
    "from": "cyber_risk",
    "to": "crypto_asset",
    "label": "核心影响"
  },
  {
    "from": "cyber_risk",
    "to": "insurance",
    "label": "增加赔付"
  },
  {
    "from": "geopolitical_risk",
    "to": "commodity_futures",
    "label": "冲击"
  },
  {
    "from": "geopolitical_risk",
    "to": "gold_market",
    "label": "避险需求"
  },
  {
    "from": "sanctions_risk",
    "to": "forex",
    "label": "限制"
  },
  {
    "from": "sanctions_risk",
    "to": "crypto_asset",
    "label": "规避需求"
  },
  {
    "from": "esg_risk",
    "to": "green_bond",
    "label": "推动"
  },
  {
    "from": "esg_risk",
    "to": "sustainability_bond",
    "label": "推动"
  },
  {
    "from": "esg_risk",
    "to": "social_bond",
    "label": "推动"
  },
  {
    "from": "greenwashing_risk",
    "to": "green_bond",
    "label": "损害"
  },
  {
    "from": "real_estate_risk",
    "to": "reits",
    "label": "核心影响"
  },
  {
    "from": "real_estate_risk",
    "to": "mbs",
    "label": "核心影响"
  },
  {
    "from": "capital_flow_risk",
    "to": "forex",
    "label": "冲击"
  },
  {
    "from": "capital_flow_risk",
    "to": "stock",
    "label": "冲击"
  },
  {
    "from": "ai_risk",
    "to": "algo_trading",
    "label": "核心影响"
  },
  {
    "from": "ai_risk",
    "to": "robo_advisor",
    "label": "影响"
  },
  {
    "from": "tail_risk",
    "to": "options",
    "label": "定价"
  },
  {
    "from": "tail_risk",
    "to": "cat_bond",
    "label": "触发"
  },
  {
    "from": "correlation_risk",
    "to": "fund",
    "label": "影响"
  },
  {
    "from": "correlation_risk",
    "to": "hedge_fund",
    "label": "影响"
  },
  {
    "from": "stock",
    "to": "stock_market",
    "label": "交易于"
  },
  {
    "from": "stock",
    "to": "a_share_market",
    "label": "交易于"
  },
  {
    "from": "stock",
    "to": "h_share_market",
    "label": "交易于"
  },
  {
    "from": "stock",
    "to": "nasdaq",
    "label": "交易于"
  },
  {
    "from": "stock",
    "to": "nyse",
    "label": "交易于"
  },
  {
    "from": "etf",
    "to": "stock_market",
    "label": "交易于"
  },
  {
    "from": "etf",
    "to": "etf_market",
    "label": "属于"
  },
  {
    "from": "etp",
    "to": "etf_market",
    "label": "属于"
  },
  {
    "from": "bond",
    "to": "bond_market",
    "label": "交易于"
  },
  {
    "from": "treasury_bond",
    "to": "bond_market",
    "label": "交易于"
  },
  {
    "from": "treasury_bond",
    "to": "sovereign_bond_market",
    "label": "属于"
  },
  {
    "from": "corporate_bond",
    "to": "bond_market",
    "label": "交易于"
  },
  {
    "from": "convertible_bond",
    "to": "bond_market",
    "label": "交易于"
  },
  {
    "from": "green_bond",
    "to": "bond_market",
    "label": "交易于"
  },
  {
    "from": "green_bond",
    "to": "carbon_market",
    "label": "关联"
  },
  {
    "from": "sustainability_bond",
    "to": "bond_market",
    "label": "交易于"
  },
  {
    "from": "social_bond",
    "to": "bond_market",
    "label": "交易于"
  },
  {
    "from": "forex",
    "to": "forex_market",
    "label": "交易于"
  },
  {
    "from": "forex",
    "to": "fx_swap_market",
    "label": "关联"
  },
  {
    "from": "futures",
    "to": "futures_market",
    "label": "交易于"
  },
  {
    "from": "futures",
    "to": "derivatives_market",
    "label": "属于"
  },
  {
    "from": "commodity_futures",
    "to": "futures_market",
    "label": "交易于"
  },
  {
    "from": "commodity_futures",
    "to": "commodity_market",
    "label": "标的"
  },
  {
    "from": "commodity_futures",
    "to": "dalian_commodity_exchange",
    "label": "交易于"
  },
  {
    "from": "index_futures",
    "to": "futures_market",
    "label": "交易于"
  },
  {
    "from": "options",
    "to": "derivatives_market",
    "label": "属于"
  },
  {
    "from": "swap",
    "to": "derivatives_market",
    "label": "属于"
  },
  {
    "from": "irs",
    "to": "derivatives_market",
    "label": "属于"
  },
  {
    "from": "irs",
    "to": "interbank_market",
    "label": "交易于"
  },
  {
    "from": "ccs",
    "to": "derivatives_market",
    "label": "属于"
  },
  {
    "from": "cds",
    "to": "derivatives_market",
    "label": "属于"
  },
  {
    "from": "cds",
    "to": "cds_market",
    "label": "交易于"
  },
  {
    "from": "total_return_swap",
    "to": "derivatives_market",
    "label": "属于"
  },
  {
    "from": "otc_derivative",
    "to": "otc_market",
    "label": "交易于"
  },
  {
    "from": "forwards",
    "to": "otc_market",
    "label": "交易于"
  },
  {
    "from": "repo",
    "to": "money_market",
    "label": "交易于"
  },
  {
    "from": "repo",
    "to": "repo_market",
    "label": "属于"
  },
  {
    "from": "reverse_repo",
    "to": "repo_market",
    "label": "属于"
  },
  {
    "from": "deposit",
    "to": "money_market",
    "label": "关联"
  },
  {
    "from": "mmf",
    "to": "money_market",
    "label": "投资于"
  },
  {
    "from": "crypto_asset",
    "to": "crypto_exchange",
    "label": "交易于"
  },
  {
    "from": "stablecoin",
    "to": "crypto_exchange",
    "label": "交易于"
  },
  {
    "from": "reits",
    "to": "reit_market",
    "label": "属于"
  },
  {
    "from": "insurance",
    "to": "insurance_market",
    "label": "属于"
  },
  {
    "from": "cat_bond",
    "to": "insurance_market",
    "label": "关联"
  },
  {
    "from": "hedge_fund",
    "to": "private_credit_market",
    "label": "参与"
  },
  {
    "from": "private_equity",
    "to": "private_credit_market",
    "label": "关联"
  },
  {
    "from": "structured_note",
    "to": "structured_market",
    "label": "属于"
  },
  {
    "from": "abs",
    "to": "structured_market",
    "label": "属于"
  },
  {
    "from": "mbs",
    "to": "structured_market",
    "label": "属于"
  },
  {
    "from": "clo",
    "to": "structured_market",
    "label": "属于"
  },
  {
    "from": "gold_market",
    "to": "shanghai_gold_exchange",
    "label": "核心"
  },
  {
    "from": "metal_account",
    "to": "shanghai_gold_exchange",
    "label": "交易于"
  },
  {
    "from": "fund",
    "to": "stock",
    "label": "投资"
  },
  {
    "from": "fund",
    "to": "bond",
    "label": "投资"
  },
  {
    "from": "fund",
    "to": "mmf",
    "label": "包含"
  },
  {
    "from": "etf",
    "to": "stock",
    "label": "跟踪"
  },
  {
    "from": "wmp",
    "to": "bond",
    "label": "投资"
  },
  {
    "from": "wmp",
    "to": "repo",
    "label": "配置"
  },
  {
    "from": "insurance",
    "to": "bond",
    "label": "配置"
  },
  {
    "from": "insurance",
    "to": "cat_bond",
    "label": "转移风险"
  },
  {
    "from": "hedge_fund",
    "to": "stock",
    "label": "多空"
  },
  {
    "from": "hedge_fund",
    "to": "futures",
    "label": "交易"
  },
  {
    "from": "hedge_fund",
    "to": "options",
    "label": "交易"
  },
  {
    "from": "hedge_fund",
    "to": "cds",
    "label": "交易"
  },
  {
    "from": "private_equity",
    "to": "stock",
    "label": "退出渠道"
  },
  {
    "from": "cds",
    "to": "bond",
    "label": "保险"
  },
  {
    "from": "cds",
    "to": "corporate_bond",
    "label": "保险"
  },
  {
    "from": "irs",
    "to": "bond",
    "label": "对冲"
  },
  {
    "from": "ccs",
    "to": "forex",
    "label": "对冲"
  },
  {
    "from": "options",
    "to": "stock",
    "label": "标的"
  },
  {
    "from": "stock_options",
    "to": "stock",
    "label": "标的"
  },
  {
    "from": "fx_options",
    "to": "forex",
    "label": "标的"
  },
  {
    "from": "futures",
    "to": "commodity_futures",
    "label": "包含"
  },
  {
    "from": "futures",
    "to": "index_futures",
    "label": "包含"
  },
  {
    "from": "abs",
    "to": "mbs",
    "label": "包含"
  },
  {
    "from": "clo",
    "to": "abs",
    "label": "类似"
  },
  {
    "from": "structured_note",
    "to": "options",
    "label": "嵌入"
  },
  {
    "from": "convertible_bond",
    "to": "bond",
    "label": "包含"
  },
  {
    "from": "convertible_bond",
    "to": "stock",
    "label": "可转换"
  },
  {
    "from": "etp",
    "to": "etf",
    "label": "包含"
  },
  {
    "from": "perpetual_bond",
    "to": "bond",
    "label": "变种"
  },
  {
    "from": "covered_bond",
    "to": "bond",
    "label": "增强"
  },
  {
    "from": "cat_bond",
    "to": "insurance",
    "label": "替代"
  },
  {
    "from": "crypto_asset",
    "to": "stablecoin",
    "label": "互补"
  },
  {
    "from": "green_bond",
    "to": "sustainability_bond",
    "label": "关联"
  },
  {
    "from": "sustainability_bond",
    "to": "social_bond",
    "label": "关联"
  },
  {
    "from": "adr",
    "to": "stock",
    "label": "代表"
  },
  {
    "from": "warrant",
    "to": "stock",
    "label": "标的"
  },
  {
    "from": "reits",
    "to": "stock",
    "label": "类似"
  },
  {
    "from": "annuity",
    "to": "insurance",
    "label": "产品"
  },
  {
    "from": "market_risk",
    "to": "interest_risk",
    "label": "包含"
  },
  {
    "from": "market_risk",
    "to": "fx_risk",
    "label": "包含"
  },
  {
    "from": "market_risk",
    "to": "equity_risk",
    "label": "包含"
  },
  {
    "from": "market_risk",
    "to": "commodity_risk",
    "label": "包含"
  },
  {
    "from": "market_risk",
    "to": "volatility_risk",
    "label": "包含"
  },
  {
    "from": "credit_risk",
    "to": "credit_spread_risk",
    "label": "相关"
  },
  {
    "from": "credit_risk",
    "to": "default_risk",
    "label": "包含"
  },
  {
    "from": "credit_risk",
    "to": "settlement_risk",
    "label": "相关"
  },
  {
    "from": "credit_risk",
    "to": "sovereign_risk",
    "label": "包含"
  },
  {
    "from": "liquidity_risk",
    "to": "systemic_risk",
    "label": "诱发"
  },
  {
    "from": "liquidity_risk",
    "to": "funding_risk",
    "label": "包含"
  },
  {
    "from": "liquidity_risk",
    "to": "redemption_risk",
    "label": "包含"
  },
  {
    "from": "credit_risk",
    "to": "systemic_risk",
    "label": "诱发"
  },
  {
    "from": "contagion_risk",
    "to": "systemic_risk",
    "label": "核心机制"
  },
  {
    "from": "concentration_risk",
    "to": "systemic_risk",
    "label": "放大"
  },
  {
    "from": "tech_risk",
    "to": "operational_risk",
    "label": "属于"
  },
  {
    "from": "tech_risk",
    "to": "cyber_risk",
    "label": "包含"
  },
  {
    "from": "tech_risk",
    "to": "ai_risk",
    "label": "包含"
  },
  {
    "from": "cyber_risk",
    "to": "data_privacy_risk",
    "label": "相关"
  },
  {
    "from": "compliance_risk",
    "to": "legal_risk",
    "label": "相关"
  },
  {
    "from": "compliance_risk",
    "to": "regulatory_risk",
    "label": "相关"
  },
  {
    "from": "compliance_risk",
    "to": "sanctions_risk",
    "label": "包含"
  },
  {
    "from": "legal_risk",
    "to": "regulatory_risk",
    "label": "相关"
  },
  {
    "from": "reputational_risk",
    "to": "compliance_risk",
    "label": "后果"
  },
  {
    "from": "reputational_risk",
    "to": "greenwashing_risk",
    "label": "包含"
  },
  {
    "from": "misconduct_risk",
    "to": "operational_risk",
    "label": "属于"
  },
  {
    "from": "misconduct_risk",
    "to": "reputational_risk",
    "label": "导致"
  },
  {
    "from": "model_risk",
    "to": "operational_risk",
    "label": "属于"
  },
  {
    "from": "model_risk",
    "to": "ai_risk",
    "label": "相关"
  },
  {
    "from": "third_party_risk",
    "to": "operational_risk",
    "label": "属于"
  },
  {
    "from": "third_party_risk",
    "to": "cyber_risk",
    "label": "相关"
  },
  {
    "from": "climate_risk",
    "to": "systemic_risk",
    "label": "诱发"
  },
  {
    "from": "climate_risk",
    "to": "esg_risk",
    "label": "属于"
  },
  {
    "from": "esg_risk",
    "to": "greenwashing_risk",
    "label": "相关"
  },
  {
    "from": "esg_risk",
    "to": "social_risk",
    "label": "包含"
  },
  {
    "from": "esg_risk",
    "to": "governance_risk",
    "label": "包含"
  },
  {
    "from": "geopolitical_risk",
    "to": "country_risk",
    "label": "包含"
  },
  {
    "from": "geopolitical_risk",
    "to": "sanctions_risk",
    "label": "导致"
  },
  {
    "from": "geopolitical_risk",
    "to": "capital_flow_risk",
    "label": "导致"
  },
  {
    "from": "geopolitical_risk",
    "to": "commodity_risk",
    "label": "冲击"
  },
  {
    "from": "sovereign_risk",
    "to": "country_risk",
    "label": "包含"
  },
  {
    "from": "sovereign_debt_risk",
    "to": "sovereign_risk",
    "label": "属于"
  },
  {
    "from": "sovereign_debt_risk",
    "to": "contagion_risk",
    "label": "诱发"
  },
  {
    "from": "real_estate_risk",
    "to": "credit_risk",
    "label": "导致"
  },
  {
    "from": "real_estate_risk",
    "to": "shadow_banking_risk",
    "label": "相关"
  },
  {
    "from": "shadow_banking_risk",
    "to": "systemic_risk",
    "label": "诱发"
  },
  {
    "from": "shadow_banking_risk",
    "to": "regulatory_risk",
    "label": "引发"
  },
  {
    "from": "capital_flow_risk",
    "to": "fx_risk",
    "label": "导致"
  },
  {
    "from": "pandemic_risk",
    "to": "systemic_risk",
    "label": "触发"
  },
  {
    "from": "pandemic_risk",
    "to": "business_risk",
    "label": "导致"
  },
  {
    "from": "pandemic_risk",
    "to": "credit_risk",
    "label": "加剧"
  },
  {
    "from": "tail_risk",
    "to": "systemic_risk",
    "label": "关联"
  },
  {
    "from": "tail_risk",
    "to": "event_risk",
    "label": "包含"
  },
  {
    "from": "correlation_risk",
    "to": "market_risk",
    "label": "放大"
  },
  {
    "from": "gap_risk",
    "to": "liquidity_risk",
    "label": "导致"
  },
  {
    "from": "gap_risk",
    "to": "interest_risk",
    "label": "来源"
  },
  {
    "from": "yield_curve_risk",
    "to": "interest_risk",
    "label": "属于"
  },
  {
    "from": "basis_risk",
    "to": "market_risk",
    "label": "属于"
  },
  {
    "from": "prepayment_risk",
    "to": "interest_risk",
    "label": "相关"
  },
  {
    "from": "settlement_risk",
    "to": "operational_risk",
    "label": "属于"
  },
  {
    "from": "foreign_investment_risk",
    "to": "fx_risk",
    "label": "包含"
  },
  {
    "from": "foreign_investment_risk",
    "to": "country_risk",
    "label": "包含"
  },
  {
    "from": "deflation_risk",
    "to": "business_risk",
    "label": "导致"
  },
  {
    "from": "deflation_risk",
    "to": "credit_risk",
    "label": "加剧"
  },
  {
    "from": "counterparty_risk",
    "to": "credit_risk",
    "label": "属于"
  },
  {
    "from": "counterparty_risk",
    "to": "settlement_risk",
    "label": "重叠"
  },
  {
    "from": "counterparty_risk",
    "to": "cds",
    "label": "对冲"
  },
  {
    "from": "counterparty_risk",
    "to": "ccp",
    "label": "管理"
  },
  {
    "from": "wrong_way_risk",
    "to": "counterparty_risk",
    "label": "子类"
  },
  {
    "from": "wrong_way_risk",
    "to": "cds",
    "label": "加剧"
  },
  {
    "from": "rollover_risk",
    "to": "funding_risk",
    "label": "属于"
  },
  {
    "from": "rollover_risk",
    "to": "liquidity_risk",
    "label": "导致"
  },
  {
    "from": "fire_sale_risk",
    "to": "liquidity_risk",
    "label": "导致"
  },
  {
    "from": "fire_sale_risk",
    "to": "systemic_risk",
    "label": "诱发"
  },
  {
    "from": "moral_hazard",
    "to": "systemic_risk",
    "label": "导致"
  },
  {
    "from": "moral_hazard",
    "to": "misconduct_risk",
    "label": "相关"
  },
  {
    "from": "valuation_risk",
    "to": "model_risk",
    "label": "属于"
  },
  {
    "from": "valuation_risk",
    "to": "market_risk",
    "label": "相关"
  },
  {
    "from": "repricing_risk",
    "to": "interest_risk",
    "label": "属于"
  },
  {
    "from": "repricing_risk",
    "to": "gap_risk",
    "label": "导致"
  },
  {
    "from": "hedging",
    "to": "futures",
    "label": "运用"
  },
  {
    "from": "hedging",
    "to": "options",
    "label": "运用"
  },
  {
    "from": "hedging",
    "to": "swap",
    "label": "运用"
  },
  {
    "from": "hedging",
    "to": "irs",
    "label": "运用"
  },
  {
    "from": "hedging",
    "to": "ccs",
    "label": "运用"
  },
  {
    "from": "hedging",
    "to": "cds",
    "label": "运用"
  },
  {
    "from": "hedging",
    "to": "forwards",
    "label": "运用"
  },
  {
    "from": "hedging",
    "to": "market_risk",
    "label": "管理"
  },
  {
    "from": "hedging",
    "to": "fx_risk",
    "label": "管理"
  },
  {
    "from": "hedging",
    "to": "commodity_risk",
    "label": "管理"
  },
  {
    "from": "hedging",
    "to": "interest_risk",
    "label": "管理"
  },
  {
    "from": "diversification",
    "to": "fund",
    "label": "体现"
  },
  {
    "from": "diversification",
    "to": "etf",
    "label": "体现"
  },
  {
    "from": "diversification",
    "to": "systemic_risk",
    "label": "缓解"
  },
  {
    "from": "diversification",
    "to": "concentration_risk",
    "label": "解决"
  },
  {
    "from": "risk_assessment",
    "to": "credit_risk",
    "label": "评估"
  },
  {
    "from": "risk_assessment",
    "to": "market_risk",
    "label": "评估"
  },
  {
    "from": "risk_assessment",
    "to": "credit_scoring",
    "label": "包含"
  },
  {
    "from": "risk_assessment",
    "to": "credit_rating",
    "label": "包含"
  },
  {
    "from": "stress_test",
    "to": "liquidity_risk",
    "label": "测试"
  },
  {
    "from": "stress_test",
    "to": "systemic_risk",
    "label": "测试"
  },
  {
    "from": "stress_test",
    "to": "tail_risk",
    "label": "评估"
  },
  {
    "from": "stress_test",
    "to": "climate_risk",
    "label": "测试"
  },
  {
    "from": "stop_loss",
    "to": "stock",
    "label": "保护"
  },
  {
    "from": "stop_loss",
    "to": "market_risk",
    "label": "控制"
  },
  {
    "from": "var",
    "to": "market_risk",
    "label": "度量"
  },
  {
    "from": "var",
    "to": "stock",
    "label": "度量"
  },
  {
    "from": "var",
    "to": "bond",
    "label": "度量"
  },
  {
    "from": "cvar",
    "to": "market_risk",
    "label": "度量"
  },
  {
    "from": "cvar",
    "to": "tail_risk",
    "label": "度量"
  },
  {
    "from": "sensitivity_analysis",
    "to": "interest_risk",
    "label": "分析"
  },
  {
    "from": "sensitivity_analysis",
    "to": "fx_risk",
    "label": "分析"
  },
  {
    "from": "sensitivity_analysis",
    "to": "volatility_risk",
    "label": "分析"
  },
  {
    "from": "scenario_analysis",
    "to": "systemic_risk",
    "label": "分析"
  },
  {
    "from": "scenario_analysis",
    "to": "geopolitical_risk",
    "label": "分析"
  },
  {
    "from": "backtesting",
    "to": "var",
    "label": "验证"
  },
  {
    "from": "backtesting",
    "to": "model_risk",
    "label": "控制"
  },
  {
    "from": "monte_carlo",
    "to": "var",
    "label": "计算"
  },
  {
    "from": "monte_carlo",
    "to": "cvar",
    "label": "计算"
  },
  {
    "from": "historical_simulation",
    "to": "var",
    "label": "计算"
  },
  {
    "from": "credit_scoring",
    "to": "credit_risk",
    "label": "量化"
  },
  {
    "from": "credit_scoring",
    "to": "default_risk",
    "label": "预测"
  },
  {
    "from": "credit_rating",
    "to": "credit_risk",
    "label": "评估"
  },
  {
    "from": "credit_rating",
    "to": "sovereign_risk",
    "label": "评估"
  },
  {
    "from": "pd_lgd_ead",
    "to": "credit_risk",
    "label": "量化"
  },
  {
    "from": "pd_lgd_ead",
    "to": "expected_loss",
    "label": "计算"
  },
  {
    "from": "expected_loss",
    "to": "credit_risk",
    "label": "度量"
  },
  {
    "from": "unexpected_loss",
    "to": "credit_risk",
    "label": "度量"
  },
  {
    "from": "economic_capital",
    "to": "unexpected_loss",
    "label": "覆盖"
  },
  {
    "from": "regulatory_capital",
    "to": "basel_iii",
    "label": "规定"
  },
  {
    "from": "basel_iii",
    "to": "systemic_risk",
    "label": "防范"
  },
  {
    "from": "basel_iii",
    "to": "liquidity_risk",
    "label": "监管"
  },
  {
    "from": "risk_appetite",
    "to": "risk_limits",
    "label": "设定"
  },
  {
    "from": "risk_limits",
    "to": "concentration_risk",
    "label": "控制"
  },
  {
    "from": "kri",
    "to": "early_warning",
    "label": "输入"
  },
  {
    "from": "early_warning",
    "to": "systemic_risk",
    "label": "预警"
  },
  {
    "from": "three_lines",
    "to": "operational_risk",
    "label": "管理"
  },
  {
    "from": "rcsa",
    "to": "operational_risk",
    "label": "识别"
  },
  {
    "from": "risk_culture",
    "to": "misconduct_risk",
    "label": "防范"
  },
  {
    "from": "cro",
    "to": "risk_appetite",
    "label": "制定"
  },
  {
    "from": "duration",
    "to": "interest_risk",
    "label": "管理"
  },
  {
    "from": "duration",
    "to": "yield_curve_risk",
    "label": "管理"
  },
  {
    "from": "immunization",
    "to": "gap_risk",
    "label": "解决"
  },
  {
    "from": "immunization",
    "to": "interest_risk",
    "label": "消除"
  },
  {
    "from": "risk_budgeting",
    "to": "diversification",
    "label": "量化"
  },
  {
    "from": "ifrs9",
    "to": "expected_loss",
    "label": "要求"
  },
  {
    "from": "ifrs9",
    "to": "credit_risk",
    "label": "前瞻性管理"
  },
  {
    "from": "solvency_ii",
    "to": "insurance",
    "label": "监管"
  },
  {
    "from": "solvency_ii",
    "to": "underwriting_risk",
    "label": "管理"
  },
  {
    "from": "liquidity_coverage",
    "to": "liquidity_risk",
    "label": "监管"
  },
  {
    "from": "nsfr",
    "to": "funding_risk",
    "label": "监管"
  },
  {
    "from": "collateral_mgmt",
    "to": "settlement_risk",
    "label": "降低"
  },
  {
    "from": "collateral_mgmt",
    "to": "credit_risk",
    "label": "缓释"
  },
  {
    "from": "netting",
    "to": "settlement_risk",
    "label": "降低"
  },
  {
    "from": "netting",
    "to": "credit_risk",
    "label": "降低"
  },
  {
    "from": "ccp",
    "to": "settlement_risk",
    "label": "消除"
  },
  {
    "from": "ccp",
    "to": "contagion_risk",
    "label": "管理"
  },
  {
    "from": "var_backtesting",
    "to": "var",
    "label": "验证"
  },
  {
    "from": "var_backtesting",
    "to": "model_risk",
    "label": "控制"
  },
  {
    "from": "kupiec_test",
    "to": "var_backtesting",
    "label": "方法"
  },
  {
    "from": "black_scholes",
    "to": "options",
    "label": "定价"
  },
  {
    "from": "black_scholes",
    "to": "volatility_risk",
    "label": "参数化"
  },
  {
    "from": "black_scholes",
    "to": "stock_options",
    "label": "定价"
  },
  {
    "from": "binomial_tree",
    "to": "options",
    "label": "定价"
  },
  {
    "from": "binomial_tree",
    "to": "stock_options",
    "label": "定价"
  },
  {
    "from": "heston_model",
    "to": "volatility_risk",
    "label": "建模"
  },
  {
    "from": "heston_model",
    "to": "options",
    "label": "定价"
  },
  {
    "from": "vasicek_model",
    "to": "interest_risk",
    "label": "建模"
  },
  {
    "from": "vasicek_model",
    "to": "yield_curve_risk",
    "label": "建模"
  },
  {
    "from": "cir_model",
    "to": "interest_risk",
    "label": "建模"
  },
  {
    "from": "cir_model",
    "to": "credit_risk",
    "label": "建模"
  },
  {
    "from": "hull_white",
    "to": "interest_risk",
    "label": "建模"
  },
  {
    "from": "hull_white",
    "to": "irs",
    "label": "定价"
  },
  {
    "from": "garch",
    "to": "volatility_risk",
    "label": "建模"
  },
  {
    "from": "garch",
    "to": "var",
    "label": "计算"
  },
  {
    "from": "egarch",
    "to": "volatility_risk",
    "label": "建模"
  },
  {
    "from": "egarch",
    "to": "tail_risk",
    "label": "捕获"
  },
  {
    "from": "dcc_garch",
    "to": "correlation_risk",
    "label": "建模"
  },
  {
    "from": "dcc_garch",
    "to": "contagion_risk",
    "label": "分析"
  },
  {
    "from": "copula",
    "to": "correlation_risk",
    "label": "建模"
  },
  {
    "from": "copula",
    "to": "credit_risk",
    "label": "组合建模"
  },
  {
    "from": "gaussian_copula",
    "to": "cds",
    "label": "定价"
  },
  {
    "from": "gaussian_copula",
    "to": "correlation_risk",
    "label": "建模"
  },
  {
    "from": "t_copula",
    "to": "tail_risk",
    "label": "捕获"
  },
  {
    "from": "t_copula",
    "to": "correlation_risk",
    "label": "建模"
  },
  {
    "from": "merton_model",
    "to": "credit_risk",
    "label": "建模"
  },
  {
    "from": "merton_model",
    "to": "default_risk",
    "label": "量化"
  },
  {
    "from": "merton_model",
    "to": "credit_spread_risk",
    "label": "解释"
  },
  {
    "from": "kmv_model",
    "to": "credit_risk",
    "label": "建模"
  },
  {
    "from": "kmv_model",
    "to": "default_risk",
    "label": "预估"
  },
  {
    "from": "creditmetrics",
    "to": "credit_risk",
    "label": "组合建模"
  },
  {
    "from": "creditmetrics",
    "to": "concentration_risk",
    "label": "评估"
  },
  {
    "from": "credit_risk_plus",
    "to": "credit_risk",
    "label": "建模"
  },
  {
    "from": "reduced_form",
    "to": "credit_risk",
    "label": "建模"
  },
  {
    "from": "reduced_form",
    "to": "cds",
    "label": "定价"
  },
  {
    "from": "cox_model",
    "to": "default_risk",
    "label": "建模"
  },
  {
    "from": "cox_model",
    "to": "credit_scoring",
    "label": "应用"
  },
  {
    "from": "logistic_reg",
    "to": "credit_scoring",
    "label": "基础"
  },
  {
    "from": "logistic_reg",
    "to": "default_risk",
    "label": "预测"
  },
  {
    "from": "random_forest",
    "to": "credit_scoring",
    "label": "应用"
  },
  {
    "from": "random_forest",
    "to": "fraud_detection",
    "label": "应用"
  },
  {
    "from": "xgboost",
    "to": "credit_scoring",
    "label": "应用"
  },
  {
    "from": "xgboost",
    "to": "default_risk",
    "label": "预测"
  },
  {
    "from": "svm",
    "to": "credit_scoring",
    "label": "应用"
  },
  {
    "from": "neural_network",
    "to": "credit_scoring",
    "label": "应用"
  },
  {
    "from": "neural_network",
    "to": "fraud_detection",
    "label": "应用"
  },
  {
    "from": "lstm",
    "to": "volatility_risk",
    "label": "预测"
  },
  {
    "from": "lstm",
    "to": "time_series_forecast",
    "label": "核心"
  },
  {
    "from": "transformer",
    "to": "nlp",
    "label": "基础"
  },
  {
    "from": "transformer",
    "to": "sentiment_analysis",
    "label": "应用"
  },
  {
    "from": "bayesian_network",
    "to": "operational_risk",
    "label": "建模"
  },
  {
    "from": "bayesian_network",
    "to": "scenario_analysis",
    "label": "应用"
  },
  {
    "from": "markov_chain",
    "to": "credit_rating",
    "label": "迁徙"
  },
  {
    "from": "markov_chain",
    "to": "creditmetrics",
    "label": "基础"
  },
  {
    "from": "hmm",
    "to": "regime_detection",
    "label": "应用"
  },
  {
    "from": "hmm",
    "to": "volatility_risk",
    "label": "状态识别"
  },
  {
    "from": "stochastic_vol",
    "to": "volatility_risk",
    "label": "建模"
  },
  {
    "from": "stochastic_vol",
    "to": "options",
    "label": "定价"
  },
  {
    "from": "jump_diffusion",
    "to": "tail_risk",
    "label": "建模"
  },
  {
    "from": "jump_diffusion",
    "to": "event_risk",
    "label": "捕获"
  },
  {
    "from": "ou_process",
    "to": "interest_risk",
    "label": "建模"
  },
  {
    "from": "ou_process",
    "to": "commodity_risk",
    "label": "建模"
  },
  {
    "from": "ito_calculus",
    "to": "black_scholes",
    "label": "基础"
  },
  {
    "from": "ito_calculus",
    "to": "stochastic_vol",
    "label": "基础"
  },
  {
    "from": "feynman_kac",
    "to": "finite_difference",
    "label": "基础"
  },
  {
    "from": "finite_difference",
    "to": "options",
    "label": "定价"
  },
  {
    "from": "genetic_algorithm",
    "to": "portfolio_optimization",
    "label": "应用"
  },
  {
    "from": "particle_filter",
    "to": "stochastic_vol",
    "label": "估计"
  },
  {
    "from": "kalman_filter",
    "to": "hmm",
    "label": "估计"
  },
  {
    "from": "pca",
    "to": "yield_curve_risk",
    "label": "分解"
  },
  {
    "from": "pca",
    "to": "factor_model",
    "label": "基础"
  },
  {
    "from": "factor_model",
    "to": "market_risk",
    "label": "分解"
  },
  {
    "from": "factor_model",
    "to": "factor_investing",
    "label": "基础"
  },
  {
    "from": "eigenvalue",
    "to": "pca",
    "label": "基础"
  },
  {
    "from": "shrinkage",
    "to": "portfolio_optimization",
    "label": "应用"
  },
  {
    "from": "lasso",
    "to": "logistic_reg",
    "label": "增强"
  },
  {
    "from": "lasso",
    "to": "factor_model",
    "label": "选择"
  },
  {
    "from": "gradient_boosting",
    "to": "xgboost",
    "label": "包含"
  },
  {
    "from": "autoencoder",
    "to": "anomaly_detection",
    "label": "应用"
  },
  {
    "from": "autoencoder",
    "to": "fraud_detection",
    "label": "应用"
  },
  {
    "from": "gan",
    "to": "stress_test",
    "label": "情景生成"
  },
  {
    "from": "gan",
    "to": "tail_risk",
    "label": "模拟"
  },
  {
    "from": "evt",
    "to": "tail_risk",
    "label": "建模"
  },
  {
    "from": "evt",
    "to": "cvar",
    "label": "计算"
  },
  {
    "from": "pot",
    "to": "evt",
    "label": "方法"
  },
  {
    "from": "pot",
    "to": "tail_risk",
    "label": "建模"
  },
  {
    "from": "block_maxima",
    "to": "evt",
    "label": "方法"
  },
  {
    "from": "importance_sampling",
    "to": "monte_carlo",
    "label": "增强"
  },
  {
    "from": "importance_sampling",
    "to": "tail_risk",
    "label": "估计"
  },
  {
    "from": "regime_switching",
    "to": "volatility_risk",
    "label": "建模"
  },
  {
    "from": "regime_switching",
    "to": "regime_detection",
    "label": "应用"
  },
  {
    "from": "machine_learning",
    "to": "credit_scoring",
    "label": "增强"
  },
  {
    "from": "machine_learning",
    "to": "fraud_detection",
    "label": "驱动"
  },
  {
    "from": "machine_learning",
    "to": "model_risk",
    "label": "引入"
  },
  {
    "from": "deep_learning",
    "to": "machine_learning",
    "label": "子集"
  },
  {
    "from": "deep_learning",
    "to": "anomaly_detection",
    "label": "驱动"
  },
  {
    "from": "nlp",
    "to": "sentiment_analysis",
    "label": "核心"
  },
  {
    "from": "nlp",
    "to": "ner",
    "label": "包含"
  },
  {
    "from": "nlp",
    "to": "text_classification",
    "label": "包含"
  },
  {
    "from": "nlp",
    "to": "topic_modeling",
    "label": "包含"
  },
  {
    "from": "nlp",
    "to": "news_analytics",
    "label": "驱动"
  },
  {
    "from": "nlp",
    "to": "social_media_analytics",
    "label": "驱动"
  },
  {
    "from": "reinforcement_learning",
    "to": "algo_trading",
    "label": "优化"
  },
  {
    "from": "reinforcement_learning",
    "to": "portfolio_optimization",
    "label": "应用"
  },
  {
    "from": "federated_learning",
    "to": "privacy_computing",
    "label": "核心"
  },
  {
    "from": "federated_learning",
    "to": "credit_scoring",
    "label": "应用"
  },
  {
    "from": "transfer_learning",
    "to": "credit_scoring",
    "label": "应用"
  },
  {
    "from": "transfer_learning",
    "to": "machine_learning",
    "label": "技术"
  },
  {
    "from": "gnn",
    "to": "graph_analytics",
    "label": "核心"
  },
  {
    "from": "gnn",
    "to": "fraud_detection",
    "label": "应用"
  },
  {
    "from": "gnn",
    "to": "aml",
    "label": "应用"
  },
  {
    "from": "llm",
    "to": "nlp",
    "label": "前沿"
  },
  {
    "from": "llm",
    "to": "chatbot",
    "label": "驱动"
  },
  {
    "from": "llm",
    "to": "idp",
    "label": "增强"
  },
  {
    "from": "sentiment_analysis",
    "to": "market_risk",
    "label": "预测"
  },
  {
    "from": "sentiment_analysis",
    "to": "social_media_analytics",
    "label": "核心"
  },
  {
    "from": "ner",
    "to": "knowledge_graph",
    "label": "构建"
  },
  {
    "from": "text_classification",
    "to": "news_analytics",
    "label": "应用"
  },
  {
    "from": "topic_modeling",
    "to": "text_classification",
    "label": "相关"
  },
  {
    "from": "word_embedding",
    "to": "nlp",
    "label": "基础"
  },
  {
    "from": "bert",
    "to": "nlp",
    "label": "核心"
  },
  {
    "from": "bert",
    "to": "sentiment_analysis",
    "label": "应用"
  },
  {
    "from": "fraud_detection",
    "to": "operational_risk",
    "label": "管理"
  },
  {
    "from": "fraud_detection",
    "to": "credit_risk",
    "label": "防范"
  },
  {
    "from": "anomaly_detection",
    "to": "fraud_detection",
    "label": "包含"
  },
  {
    "from": "anomaly_detection",
    "to": "cyber_risk",
    "label": "检测"
  },
  {
    "from": "aml",
    "to": "compliance_risk",
    "label": "管理"
  },
  {
    "from": "aml",
    "to": "sanctions_risk",
    "label": "防范"
  },
  {
    "from": "kyc",
    "to": "aml",
    "label": "基础"
  },
  {
    "from": "kyc",
    "to": "compliance_risk",
    "label": "管理"
  },
  {
    "from": "rpa",
    "to": "operational_risk",
    "label": "降低"
  },
  {
    "from": "idp",
    "to": "ocr",
    "label": "包含"
  },
  {
    "from": "idp",
    "to": "rpa",
    "label": "协同"
  },
  {
    "from": "ocr",
    "to": "idp",
    "label": "基础"
  },
  {
    "from": "chatbot",
    "to": "rpa",
    "label": "协同"
  },
  {
    "from": "voice_recognition",
    "to": "chatbot",
    "label": "输入"
  },
  {
    "from": "algo_trading",
    "to": "market_risk",
    "label": "管理"
  },
  {
    "from": "algo_trading",
    "to": "liquidity_risk",
    "label": "影响"
  },
  {
    "from": "hft",
    "to": "algo_trading",
    "label": "子类"
  },
  {
    "from": "hft",
    "to": "liquidity_risk",
    "label": "影响"
  },
  {
    "from": "smart_order_routing",
    "to": "algo_trading",
    "label": "核心"
  },
  {
    "from": "robo_advisor",
    "to": "portfolio_optimization",
    "label": "核心"
  },
  {
    "from": "robo_advisor",
    "to": "risk_budgeting",
    "label": "应用"
  },
  {
    "from": "portfolio_optimization",
    "to": "diversification",
    "label": "量化"
  },
  {
    "from": "portfolio_optimization",
    "to": "factor_investing",
    "label": "关联"
  },
  {
    "from": "factor_investing",
    "to": "factor_model",
    "label": "基础"
  },
  {
    "from": "alternative_data",
    "to": "satellite_imagery",
    "label": "包含"
  },
  {
    "from": "alternative_data",
    "to": "social_media_analytics",
    "label": "包含"
  },
  {
    "from": "alternative_data",
    "to": "news_analytics",
    "label": "包含"
  },
  {
    "from": "satellite_imagery",
    "to": "alternative_data",
    "label": "属于"
  },
  {
    "from": "social_media_analytics",
    "to": "sentiment_analysis",
    "label": "应用"
  },
  {
    "from": "news_analytics",
    "to": "nlp",
    "label": "应用"
  },
  {
    "from": "time_series_forecast",
    "to": "market_risk",
    "label": "预测"
  },
  {
    "from": "time_series_forecast",
    "to": "volatility_risk",
    "label": "预测"
  },
  {
    "from": "nowcasting",
    "to": "time_series_forecast",
    "label": "应用"
  },
  {
    "from": "nowcasting",
    "to": "business_risk",
    "label": "监测"
  },
  {
    "from": "regime_detection",
    "to": "volatility_risk",
    "label": "识别"
  },
  {
    "from": "regime_detection",
    "to": "market_risk",
    "label": "识别"
  },
  {
    "from": "xai",
    "to": "model_risk",
    "label": "管理"
  },
  {
    "from": "xai",
    "to": "model_risk_mgmt",
    "label": "核心"
  },
  {
    "from": "shap",
    "to": "xai",
    "label": "方法"
  },
  {
    "from": "shap",
    "to": "model_risk_mgmt",
    "label": "工具"
  },
  {
    "from": "lime",
    "to": "xai",
    "label": "方法"
  },
  {
    "from": "lime",
    "to": "shap",
    "label": "补充"
  },
  {
    "from": "model_risk_mgmt",
    "to": "model_risk",
    "label": "管理"
  },
  {
    "from": "model_risk_mgmt",
    "to": "ai_risk",
    "label": "管理"
  },
  {
    "from": "ai_governance",
    "to": "model_risk_mgmt",
    "label": "包含"
  },
  {
    "from": "ai_governance",
    "to": "responsible_ai",
    "label": "实现"
  },
  {
    "from": "responsible_ai",
    "to": "ai_governance",
    "label": "目标"
  },
  {
    "from": "responsible_ai",
    "to": "fairness_ai",
    "label": "包含"
  },
  {
    "from": "fairness_ai",
    "to": "bias_detection",
    "label": "依赖"
  },
  {
    "from": "fairness_ai",
    "to": "credit_scoring",
    "label": "约束"
  },
  {
    "from": "bias_detection",
    "to": "fairness_ai",
    "label": "基础"
  },
  {
    "from": "bias_detection",
    "to": "ai_risk",
    "label": "防范"
  },
  {
    "from": "adversarial_robust",
    "to": "ai_risk",
    "label": "防范"
  },
  {
    "from": "adversarial_robust",
    "to": "cyber_risk",
    "label": "关联"
  },
  {
    "from": "graph_analytics",
    "to": "aml",
    "label": "应用"
  },
  {
    "from": "graph_analytics",
    "to": "contagion_risk",
    "label": "分析"
  },
  {
    "from": "graph_analytics",
    "to": "knowledge_graph",
    "label": "分析"
  },
  {
    "from": "privacy_computing",
    "to": "data_privacy_risk",
    "label": "解决"
  },
  {
    "from": "privacy_computing",
    "to": "federated_learning",
    "label": "包含"
  },
  {
    "from": "automl",
    "to": "machine_learning",
    "label": "自动化"
  },
  {
    "from": "automl",
    "to": "credit_scoring",
    "label": "加速"
  },
  {
    "from": "digital_twin",
    "to": "stress_test",
    "label": "增强"
  },
  {
    "from": "digital_twin",
    "to": "systemic_risk",
    "label": "仿真"
  },
  {
    "from": "knowledge_graph",
    "to": "ner",
    "label": "应用"
  },
  {
    "from": "knowledge_graph",
    "to": "gnn",
    "label": "结合"
  },
  {
    "from": "money_market",
    "to": "bond_market",
    "label": "联动"
  },
  {
    "from": "money_market",
    "to": "repo_market",
    "label": "重叠"
  },
  {
    "from": "stock_market",
    "to": "derivatives_market",
    "label": "联动"
  },
  {
    "from": "commodity_market",
    "to": "futures_market",
    "label": "支撑"
  },
  {
    "from": "bond_market",
    "to": "sovereign_bond_market",
    "label": "包含"
  },
  {
    "from": "bond_market",
    "to": "fx_swap_market",
    "label": "关联"
  },
  {
    "from": "forex_market",
    "to": "fx_swap_market",
    "label": "包含"
  },
  {
    "from": "a_share_market",
    "to": "stock_market",
    "label": "属于"
  },
  {
    "from": "h_share_market",
    "to": "stock_market",
    "label": "属于"
  },
  {
    "from": "nasdaq",
    "to": "stock_market",
    "label": "属于"
  },
  {
    "from": "nyse",
    "to": "stock_market",
    "label": "属于"
  },
  {
    "from": "interbank_market",
    "to": "money_market",
    "label": "核心"
  },
  {
    "from": "interbank_market",
    "to": "bond_market",
    "label": "重叠"
  },
  {
    "from": "otc_market",
    "to": "derivatives_market",
    "label": "重叠"
  },
  {
    "from": "crypto_exchange",
    "to": "forex_market",
    "label": "竞争"
  },
  {
    "from": "carbon_market",
    "to": "commodity_market",
    "label": "新兴"
  },
  {
    "from": "gold_market",
    "to": "commodity_market",
    "label": "属于"
  },
  {
    "from": "bond_connect",
    "to": "bond_market",
    "label": "连接"
  },
  {
    "from": "bond_connect",
    "to": "interbank_market",
    "label": "连接"
  },
  {
    "from": "stock_connect",
    "to": "a_share_market",
    "label": "连接"
  },
  {
    "from": "stock_connect",
    "to": "h_share_market",
    "label": "连接"
  },
  {
    "from": "p2p_lending",
    "to": "private_credit_market",
    "label": "前身"
  },
  {
    "from": "private_credit_market",
    "to": "bond_market",
    "label": "替代"
  },
  {
    "from": "reit_market",
    "to": "stock_market",
    "label": "关联"
  },
  {
    "from": "shanghai_gold_exchange",
    "to": "gold_market",
    "label": "属于"
  },
  {
    "from": "dalian_commodity_exchange",
    "to": "commodity_market",
    "label": "属于"
  },
  {
    "from": "dalian_commodity_exchange",
    "to": "futures_market",
    "label": "属于"
  },
  {
    "from": "cds_market",
    "to": "derivatives_market",
    "label": "属于"
  },
  {
    "from": "insurance_market",
    "to": "cds_market",
    "label": "关联"
  },
  {
    "from": "etf_market",
    "to": "stock_market",
    "label": "关联"
  },
  {
    "from": "structured_market",
    "to": "derivatives_market",
    "label": "关联"
  },
  {
    "from": "leveraged_etf",
    "to": "etf",
    "label": "变种"
  },
  {
    "from": "leveraged_etf",
    "to": "volatility_risk",
    "label": "高敏感"
  },
  {
    "from": "inverse_etf",
    "to": "etf",
    "label": "变种"
  },
  {
    "from": "inverse_etf",
    "to": "market_risk",
    "label": "对冲"
  },
  {
    "from": "crypto_futures",
    "to": "crypto_asset",
    "label": "标的"
  },
  {
    "from": "crypto_futures",
    "to": "futures_market",
    "label": "属于"
  },
  {
    "from": "weather_derivative",
    "to": "climate_risk",
    "label": "对冲"
  },
  {
    "from": "weather_derivative",
    "to": "insurance",
    "label": "替代"
  },
  {
    "from": "vix_futures",
    "to": "volatility_risk",
    "label": "标的"
  },
  {
    "from": "vix_futures",
    "to": "futures_market",
    "label": "属于"
  },
  {
    "from": "zhengzhou_commodity_exchange",
    "to": "commodity_market",
    "label": "属于"
  },
  {
    "from": "zhengzhou_commodity_exchange",
    "to": "futures_market",
    "label": "属于"
  },
  {
    "from": "shfe",
    "to": "commodity_market",
    "label": "属于"
  },
  {
    "from": "shfe",
    "to": "futures_market",
    "label": "属于"
  },
  {
    "from": "cffex",
    "to": "futures_market",
    "label": "属于"
  },
  {
    "from": "cffex",
    "to": "derivatives_market",
    "label": "属于"
  },
  {
    "from": "dark_pool",
    "to": "stock_market",
    "label": "子集"
  },
  {
    "from": "dark_pool",
    "to": "liquidity_risk",
    "label": "影响"
  },
  {
    "from": "eurobond_market",
    "to": "bond_market",
    "label": "属于"
  },
  {
    "from": "eurobond_market",
    "to": "sovereign_bond_market",
    "label": "关联"
  },
  {
    "from": "christoffersen_test",
    "to": "var_backtesting",
    "label": "方法"
  },
  {
    "from": "christoffersen_test",
    "to": "model_risk",
    "label": "控制"
  },
  {
    "from": "loss_distribution",
    "to": "operational_risk",
    "label": "建模"
  },
  {
    "from": "loss_distribution",
    "to": "rcsa",
    "label": "量化"
  },
  {
    "from": "risk_dashboard",
    "to": "kri",
    "label": "展示"
  },
  {
    "from": "risk_dashboard",
    "to": "risk_reporting",
    "label": "联动"
  },
  {
    "from": "risk_reporting",
    "to": "cro",
    "label": "汇报"
  },
  {
    "from": "risk_reporting",
    "to": "risk_appetite",
    "label": "监控"
  },
  {
    "from": "traded_risk_control",
    "to": "market_risk",
    "label": "管理"
  },
  {
    "from": "traded_risk_control",
    "to": "risk_limits",
    "label": "执行"
  },
  {
    "from": "liquidity_adj_var",
    "to": "var",
    "label": "增强"
  },
  {
    "from": "liquidity_adj_var",
    "to": "liquidity_risk",
    "label": "衡量"
  },
  {
    "from": "coherent_risk_measure",
    "to": "cvar",
    "label": "包含"
  },
  {
    "from": "coherent_risk_measure",
    "to": "tail_risk",
    "label": "度量"
  },
  {
    "from": "spectral_risk_measure",
    "to": "coherent_risk_measure",
    "label": "扩展"
  },
  {
    "from": "spectral_risk_measure",
    "to": "tail_risk",
    "label": "度量"
  },
  {
    "from": "expected_shortfall",
    "to": "cvar",
    "label": "等价"
  },
  {
    "from": "expected_shortfall",
    "to": "basel_iii",
    "label": "采纳"
  },
  {
    "from": "deep_hedging",
    "to": "hedging",
    "label": "增强"
  },
  {
    "from": "deep_hedging",
    "to": "neural_network",
    "label": "应用"
  },
  {
    "from": "quantum_ml",
    "to": "portfolio_optimization",
    "label": "未来"
  },
  {
    "from": "quantum_ml",
    "to": "monte_carlo",
    "label": "加速"
  },
  {
    "from": "synthetic_data",
    "to": "gan",
    "label": "应用"
  },
  {
    "from": "synthetic_data",
    "to": "data_privacy_risk",
    "label": "缓解"
  },
  {
    "from": "contrastive_learning",
    "to": "anomaly_detection",
    "label": "应用"
  },
  {
    "from": "contrastive_learning",
    "to": "fraud_detection",
    "label": "应用"
  },
  {
    "from": "multimodal_ai",
    "to": "deep_learning",
    "label": "子集"
  },
  {
    "from": "multimodal_ai",
    "to": "nlp",
    "label": "包含"
  },
  {
    "from": "causal_inference",
    "to": "xai",
    "label": "关联"
  },
  {
    "from": "causal_inference",
    "to": "model_risk",
    "label": "管理"
  }
]
};
