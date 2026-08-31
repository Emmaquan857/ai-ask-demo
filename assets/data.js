/* ============================================================
   Demo data layer for the "AI 问数" (Conversational Analytics) product.
   No company names. All metrics are illustrative mock data.
   v2 - 全量替换为新业务故事：
   "Growth remains positive, but increasingly concentrated in Premium Care and E-commerce."
   Time: Jan–Jun 2026, Revenue ~¥88M scale, low-moderate growth +4~5%
   ============================================================ */
window.DEMO = (function () {
  "use strict";

  const DATASETS = {
    month: {
      key: "month",
      gmv: 7.48, gmvMom: 4.2, gmvYoY: 5.1,
      orders: 534, ordersMom: 2.7,
      conv: 3.42, convMom: -0.08,
      aov: 140.1, aovMom: 1.4,
      trend: [0.82, 0.87, 0.89, 0.94, 0.98, 0.91, 0.96, 1.11],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"],
      categories: [
        { name: "臻选护理", share: 24.6, mom: 13.8 },
        { name: "日用必需", share: 26.1, mom: 3.9 },
        { name: "家居清洁", share: 19.4, mom: 1.2 },
        { name: "个护美体", share: 16.3, mom: -2.9 },
        { name: "应季精选", share: 13.6, mom: -5.4 }
      ],
      channels: [
        { name: "电商平台", conv: 4.82 },
        { name: "现代商超", conv: 4.02 },
        { name: "精品专卖", conv: 3.71 },
        { name: "便利连锁", conv: 3.28 },
        { name: "传统商贸", conv: 2.86 }
      ],
      regions: [
        { name: "华北", gmv: 2.18 }, { name: "华东", gmv: 1.62 },
        { name: "华南", gmv: 1.48 }, { name: "西南", gmv: 0.84 },
        { name: "华中", gmv: 0.62 }, { name: "东北", gmv: 0.26 },
        { name: "西北", gmv: 0.48 }
      ],
      retention: { repurchase: 31.8, member: 46.4, d30: 48.2 }
    },
    quarter: {
      key: "quarter",
      gmv: 21.83, gmvMom: 3.8, gmvYoY: 4.6,
      orders: 1574, ordersMom: 2.2,
      conv: 3.38, convMom: -0.11,
      aov: 138.7, aovMom: 1.5,
      trend: [1.62, 1.68, 1.72, 1.78, 1.85, 1.79, 1.84, 1.88, 1.92, 1.86, 1.91, 1.98],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"],
      categories: [
        { name: "臻选护理", share: 24.3, mom: 12.9 },
        { name: "日用必需", share: 26.4, mom: 4.2 },
        { name: "家居清洁", share: 19.7, mom: 1.5 },
        { name: "个护美体", share: 16.5, mom: -2.4 },
        { name: "应季精选", share: 13.1, mom: -4.8 }
      ],
      channels: [
        { name: "电商平台", conv: 4.78 },
        { name: "现代商超", conv: 3.96 },
        { name: "精品专卖", conv: 3.68 },
        { name: "便利连锁", conv: 3.22 },
        { name: "传统商贸", conv: 2.91 }
      ],
      regions: [
        { name: "华北", gmv: 6.42 }, { name: "华东", gmv: 4.71 },
        { name: "华南", gmv: 4.32 }, { name: "西南", gmv: 2.48 },
        { name: "华中", gmv: 1.81 }, { name: "东北", gmv: 0.73 },
        { name: "西北", gmv: 1.36 }
      ],
      retention: { repurchase: 32.4, member: 47.1, d30: 49.0 }
    },
    year: {
      key: "year",
      gmv: 88.6, gmvMom: 4.1, gmvYoY: 5.3,
      orders: 6320, ordersMom: 2.9,
      conv: 3.35, convMom: -0.06,
      aov: 140.2, aovMom: 1.1,
      trend: [6.42, 6.78, 7.12, 7.64, 7.05, 7.58, 7.31, 7.72, 7.45, 7.84, 7.68, 8.01],
      trendLabels: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
      categories: [
        { name: "臻选护理", share: 24.0, mom: 14.1 },
        { name: "日用必需", share: 26.7, mom: 3.6 },
        { name: "家居清洁", share: 19.9, mom: 0.9 },
        { name: "个护美体", share: 16.1, mom: -3.1 },
        { name: "应季精选", share: 13.3, mom: -6.0 }
      ],
      channels: [
        { name: "电商平台", conv: 4.71 },
        { name: "现代商超", conv: 3.88 },
        { name: "精品专卖", conv: 3.62 },
        { name: "便利连锁", conv: 3.15 },
        { name: "传统商贸", conv: 2.84 }
      ],
      regions: [
        { name: "华北", gmv: 26.1 }, { name: "华东", gmv: 18.9 },
        { name: "华南", gmv: 17.3 }, { name: "西南", gmv: 10.2 },
        { name: "华中", gmv: 7.8 }, { name: "东北", gmv: 2.9 },
        { name: "西北", gmv: 5.4 }
      ],
      retention: { repurchase: 33.1, member: 47.8, d30: 49.6 }
    }
  };

  const I18N = {
    zh: {
      appName: "智析", appSub: "对话式数据分析",
      newChat: "新建对话", ctxLabel: "分析周期",
      ctx: { month: "本月", quarter: "本季度", year: "本年度" },
      history: "历史会话",
      none: "暂无历史会话",
      title: "智能分析助手", titlePill: "AI 问数",
      genReport: "生成报告", exportPdf: "导出 / 打印", back: "返回看板",
      welcomeH: "你好，我是你的数据分析助手",
      welcomeP: "用自然语言提问，我会返回结论、图表与业务洞察。试试下面的问题：",
      inputHint: "Enter 发送 · Shift+Enter 换行",
      placeholder: "例如：本月 GMV 同比怎么样？",
      thinking: "正在分析数据…",
      fallback: "当前演示数据暂未覆盖该问题。你可以尝试以下方向：",
      coverEyebrow: "智能经营分析报告",
      coverTitle: "销售与经营表现概览",
      summaryLabel: "执行摘要",
      secKpi: "核心指标速览", secTrend: "销售趋势", secCat: "品类结构",
      secInsight: "业务洞察", secAction: "推荐行动",
      impact: "预期影响", effort: "实施难度", high: "高", mid: "中", low: "低",
      generated: "生成时间",
      logicTitle: "查看分析逻辑",
      unitYi: "亿元", unitWan: "万单", unitYuan: "元", unitPP: "pp", unitPct: "%"
    },
    en: {
      appName: "Lumina", appSub: "Conversational Analytics",
      newChat: "New chat", ctxLabel: "Period",
      ctx: { month: "This month", quarter: "This quarter", year: "This year" },
      history: "History",
      none: "No history yet",
      title: "Analytics Assistant", titlePill: "AI Ask-Data",
      genReport: "Generate report", exportPdf: "Export / Print", back: "Back to chat",
      welcomeH: "Hi, I'm your data analytics assistant",
      welcomeP: "Ask in plain language — I'll return conclusions, charts and insights. Try the questions below:",
      inputHint: "Enter to send · Shift+Enter for newline",
      placeholder: "e.g. How is GMV vs last year this month?",
      thinking: "Analyzing data…",
      fallback: "The demo dataset doesn't cover this yet. Try these instead:",
      coverEyebrow: "Intelligent Business Analysis Report",
      coverTitle: "Sales & Operations Overview",
      summaryLabel: "Executive summary",
      secKpi: "Key metrics at a glance", secTrend: "Sales trend", secCat: "Category mix",
      secInsight: "Business insights", secAction: "Recommended actions",
      impact: "Expected impact", effort: "Effort", high: "High", mid: "Medium", low: "Low",
      generated: "Generated",
      logicTitle: "View analysis logic",
      unitYi: "B RMB", unitWan: "M orders", unitYuan: "RMB", unitPP: "pp", unitPct: "%"
    }
  };

  // keyword routing — lowercase match
  const PRESETS = [
    { id: "gmv", q: { zh: "本月 GMV 同比与环比如何？", en: "How is GMV vs last year and last period?" },
      match: { zh: ["gmv", "销售额", "营收", "同比", "环比", "销售"], en: ["gmv", "revenue", "sales", "vs last", "yoy", "mom"] } },
    { id: "category", q: { zh: "哪个品类增长最快？", en: "Which category is growing fastest?" },
      match: { zh: ["品类", "类目", "增长最快", "商品", "结构"], en: ["category", "categories", "fastest", "product", "mix"] } },
    { id: "channel", q: { zh: "各渠道转化率对比", en: "Conversion rate by channel" },
      match: { zh: ["渠道", "转化率", "转化", "电商", "商超", "传统", "便利", "专卖"], en: ["channel", "conversion", "convert", "ecommerce", "trade"] } },
    { id: "region", q: { zh: "各地区销售分布", en: "Sales distribution by region" },
      match: { zh: ["地区", "区域", "省份", "分布", "华东", "华南"], en: ["region", "regional", "area", "province", "distribution", "east", "south"] } },
    { id: "user", q: { zh: "用户复购与留存表现", en: "User repurchase & retention" },
      match: { zh: ["用户", "复购", "留存", "会员", "retention", "复购率"], en: ["user", "retention", "repurchase", "member", "loyal"] } }
  ];

  function findRule(q, lang) {
    const s = String(q).toLowerCase();
    let best = null, bestScore = 0;
    for (const p of PRESETS) {
      for (const kw of p.match[lang]) {
        if (s.indexOf(kw.toLowerCase()) >= 0) {
          bestScore++;
          if (!best) best = p;
        }
      }
    }
    return bestScore > 0 ? best : null;
  }

  // ---- answer builder -------------------------------------------------
  function buildAnswer(id, ctxKey, lang) {
    const d = DATASETS[ctxKey];
    const T = I18N[lang];
    const ctxName = T.ctx[ctxKey];
    const t = (z, e) => (lang === "zh" ? z : e);
    const up = (n) => (n >= 0 ? "+" + n : "" + n);

    if (id === "gmv") {
      return {
        text: t(
          `本期 GMV 达 <b class="hl">${d.gmv} 亿元</b>，环比 <b class="hl">${up(d.gmvMom)}%</b>，同比 <b class="hl">${up(d.gmvYoY)}%</b>。增长高度集中于臻选护理与电商平台，传统商贸持续承压，建议聚焦高潜品类与线上渠道加注。`,
          `GMV reached <b class="hl">${d.gmv} B RMB</b> this period, ${up(d.gmvMom)}% vs last period and ${up(d.gmvYoY)}% YoY. Growth is highly concentrated in Premium Care and E-commerce, while Traditional Trade remains under pressure — focus investment on high-potential categories and online channels.`
        ),
        kpis: [
          { label: t("GMV", "GMV"), value: d.gmv + " " + T.unitYi, sub: t("环比", "MoM") + " " + up(d.gmvMom) + "%", dir: d.gmvMom >= 0 ? "up" : "down" },
          { label: t("订单量", "Orders"), value: d.orders + " " + T.unitWan, sub: t("环比", "MoM") + " " + up(d.ordersMom) + "%", dir: d.ordersMom >= 0 ? "up" : "down" },
          { label: t("转化率", "Conversion"), value: d.conv + "%", sub: t("环比", "MoM") + " " + up(d.convMom) + T.unitPP, dir: d.convMom >= 0 ? "up" : "down" },
          { label: t("客单价", "AOV"), value: d.aov + " " + T.unitYuan, sub: t("环比", "MoM") + " " + up(d.aovMom) + "%", dir: d.aovMom >= 0 ? "up" : "down" }
        ],
        chart: { kind: "line", title: t("GMV 走势", "GMV trend"), labels: d.trendLabels, series: [{ name: t("GMV", "GMV"), data: d.trend }], suffix: " " + T.unitYi },
        table: null,
        insights: [
          { type: "opp", text: t("臻选护理环比 +13.8%（本月），是唯一双位数增长的品类，贡献近三成增量。", "Premium Care +13.8% MoM (this month) is the only double-digit grower, driving ~30% of incremental GMV.") },
          { type: "risk", text: t("传统商贸转化仅 2.86%，连续三期垫底，拖累整体增长 0.8pp。", "Traditional Trade converts at only 2.86%, bottom for three consecutive periods, dragging overall growth by 0.8pp.") },
          { type: "warn", text: t("转化率环比 -0.08pp、客单价仅 +1.4%，增长质量分化，需警惕促销效率。", "Conversion -0.08pp MoM while AOV +1.4% — mixed growth quality; watch promo efficiency.") }
        ],
        logic: t(
          `SELECT period, SUM(gmv) AS gmv\nFROM fct_sales\nWHERE period = '${ctxName}'\nGROUP BY period;\n-- GMV 同比/环比由同比基表与上一周期基表关联计算`,
          `SELECT period, SUM(gmv) AS gmv\nFROM fct_sales\nWHERE period = '${ctxName}'\nGROUP BY period;\n-- YoY/MoM computed by joining prior-period base tables`
        )
      };
    }

    if (id === "category") {
      const cats = d.categories;
      const top = cats.slice().sort((a, b) => b.mom - a.mom)[0];
      const bottom = cats.slice().sort((a, b) => a.mom - b.mom)[0];
      return {
        text: t(
          `从品类结构看，<b class="hl">${top.name}</b> 增速最快（环比 <b class="hl">${up(top.mom)}%</b>），目前占 GMV 的 <b class="hl">${top.share}%</b>；而 <b class="hl">${bottom.name}</b> 环比 <b class="hl">${up(bottom.mom)}%</b> 垫底，结构分化明显。`,
          `By category, <b class="hl">${top.name}</b> is growing fastest (${up(top.mom)}% MoM) and now drives ${top.share}% of GMV; <b class="hl">${bottom.name}</b> is at the bottom (${up(bottom.mom)}% MoM), showing clear structural divergence.`
        ),
        kpis: null,
        chart: { kind: "bar", title: t("各品类 GMV 占比", "GMV share by category"), labels: cats.map(c => c.name), series: [{ name: t("占比", "Share"), data: cats.map(c => c.share) }], suffix: "%" },
        table: {
          head: [t("品类", "Category"), t("GMV占比", "GMV share"), t("环比", "MoM")],
          rows: cats.map(c => [c.name, c.share + "%", (c.mom >= 0 ? "+" : "") + c.mom + "%"])
        },
        insights: [
          { type: "opp", text: t(`${top.name} 连续两期双位数增长，建议将预算与货架向其倾斜 12-15%。`, `${top.name} posts double-digit growth for two periods — shift 12-15% of budget & shelf space toward it.`) },
          { type: "risk", text: t(`${bottom.name} 环比 ${up(bottom.mom)}%，需排查季节性库存与定价策略。`, `${bottom.name} ${up(bottom.mom)}% MoM — review seasonal inventory & pricing.`) },
          { type: "warn", text: t("日用必需 +3.9% 保持韧性，但家居清洁仅 +1.2%，中腰部品类增长动能不足。", "Daily Essentials +3.9% resilient, but Home Cleaning +1.2% — mid-tier categories lack momentum.") }
        ],
        logic: t(
          `SELECT category, SUM(gmv)/SUM(total_gmv) AS share, (gmv - gmv_lag)/gmv_lag AS mom\nFROM fct_sales_cat\nGROUP BY category\nORDER BY mom DESC;`,
          `SELECT category, SUM(gmv)/SUM(total_gmv) AS share, (gmv - gmv_lag)/gmv_lag AS mom\nFROM fct_sales_cat\nGROUP BY category\nORDER BY mom DESC;`
        )
      };
    }

    if (id === "channel") {
      const ch = d.channels;
      const best = ch.slice().sort((a, b) => b.conv - a.conv)[0];
      const worst = ch.slice().sort((a, b) => a.conv - b.conv)[0];
      return {
        text: t(
          `各渠道中 <b class="hl">${best.name}</b> 转化率最高（<b class="hl">${best.conv}%</b>），<b class="hl">${worst.name}</b> 最低（${worst.conv}%）。电商持续加速，传统商贸明显承压。`,
          `Among channels, <b class="hl">${best.name}</b> converts best at <b class="hl">${best.conv}%</b>, while <b class="hl">${worst.name}</b> is lowest at ${worst.conv}%. E-commerce accelerates; Traditional Trade is clearly under pressure.`
        ),
        kpis: null,
        chart: { kind: "donut", title: t("渠道转化率对比", "Conversion by channel"), labels: ch.map(c => c.name), series: [{ name: t("转化率", "Conversion"), data: ch.map(c => c.conv) }], suffix: "%" },
        table: {
          head: [t("渠道", "Channel"), t("转化率", "Conversion")],
          rows: ch.map(c => [c.name, c.conv + "%"])
        },
        insights: [
          { type: "opp", text: t(`${best.name} 转化 4.82% 领先，可复制其直播与会员专属价策略。`, `${best.name} leads at 4.82% — replicate its live-commerce & member pricing playbook.`) },
          { type: "risk", text: t(`${worst.name} 转化 2.86% 连续垫底，建议重审选品与陈列策略。`, `${worst.name} at 2.86% bottom for 3 periods — revisit assortment & display strategy.`) },
          { type: "warn", text: t("现代商超 4.02% 保持平稳，但便利连锁 3.28% 增速放缓，渠道分化加剧。", "Modern Trade steady at 4.02%, but Convenience 3.28% slows — channel divergence widens.") }
        ],
        logic: t(
          `SELECT channel, orders/visits AS conv_rate\nFROM fct_channel\nWHERE period = '${ctxName}'\nORDER BY conv_rate DESC;`,
          `SELECT channel, orders/visits AS conv_rate\nFROM fct_channel\nWHERE period = '${ctxName}'\nORDER BY conv_rate DESC;`
        )
      };
    }

    if (id === "region") {
      const rg = d.regions.slice().sort((a, b) => b.gmv - a.gmv);
      return {
        text: t(
          `区域分布上，<b class="hl">${rg[0].name}</b> 贡献最高（<b class="hl">${rg[0].gmv} 亿元</b>），占全国比重约 ${Math.round(rg[0].gmv / d.gmv * 100)}%；华东增长放缓，西北呈现新兴机会。`,
          `Regionally, <b class="hl">${rg[0].name}</b> contributes the most (<b class="hl">${rg[0].gmv} B RMB</b>), ~${Math.round(rg[0].gmv / d.gmv * 100)}% of total; East China slows while Northwest shows emerging upside.`
        ),
        kpis: null,
        chart: { kind: "hbar", title: t("各地区 GMV 分布", "GMV by region"), labels: rg.map(r => r.name), series: [{ name: t("GMV", "GMV"), data: rg.map(r => r.gmv) }], suffix: " " + T.unitYi },
        table: {
          head: [t("地区", "Region"), t("GMV", "GMV"), t("占比", "Share")],
          rows: rg.map(r => [r.name, r.gmv + " " + T.unitYi, Math.round(r.gmv / d.gmv * 100) + "%"])
        },
        insights: [
          { type: "opp", text: t("华北占比 ~29%，稳居第一，可试点高端品区域定制营销。", "North China ~29%, firmly #1 — pilot premium regional campaigns.") },
          { type: "risk", text: t("华东本月仅 1.62 亿元、占比 21.6%，增速落后大盘 2.1pp，需关注竞争加剧。", "East China only 1.62B (21.6%), 2.1pp behind market — watch intensifying competition.") },
          { type: "opp", text: t("西北 0.48 亿元环比 +4.8%，增速居首，具备下沉扩张潜力。", "Northwest 0.48B +4.8% MoM, fastest — headroom for lower-tier expansion.") }
        ],
        logic: t(
          `SELECT region, SUM(gmv) AS gmv, gmv/SUM(gmv) OVER() AS share\nFROM fct_sales_region\nWHERE period = '${ctxName}'\nGROUP BY region\nORDER BY gmv DESC;`,
          `SELECT region, SUM(gmv) AS gmv, gmv/SUM(gmv) OVER() AS share\nFROM fct_sales_region\nWHERE period = '${ctxName}'\nGROUP BY region\nORDER BY gmv DESC;`
        )
      };
    }

    if (id === "user") {
      const rt = d.retention;
      return {
        text: t(
          `用户侧，复购率 <b class="hl">${rt.repurchase}%</b>、会员占比 <b class="hl">${rt.member}%</b>、30 日留存 <b class="hl">${rt.d30}%</b>。获客保持健康（会员占比升至 46.4%），但复购增长放缓，留存质量需加强。`,
          `On the user side, repurchase rate is <b class="hl">${rt.repurchase}%</b>, member share <b class="hl">${rt.member}%</b>, and 30-day retention <b class="hl">${rt.d30}%</b>. Acquisition stays healthy (member share up to 46.4%) but repurchase momentum slows — retention quality needs work.`
        ),
        kpis: [
          { label: t("复购率", "Repurchase"), value: rt.repurchase + "%", sub: t("环比 -0.6pp", "MoM -0.6pp"), dir: "down" },
          { label: t("会员占比", "Member share"), value: rt.member + "%", sub: t("稳步提升", "Trending up"), dir: "up" },
          { label: t("30日留存", "30d retention"), value: rt.d30 + "%", sub: t("低于 50% 警戒线", "Below 50% threshold"), dir: "down" },
          { label: t("转化率", "Conversion"), value: d.conv + "%", sub: t("环比", "MoM") + " " + up(d.convMom) + T.unitPP, dir: d.convMom >= 0 ? "up" : "down" }
        ],
        chart: { kind: "donut", title: t("用户结构", "User composition"), labels: [t("会员", "Members"), t("非会员", "Non-members")], series: [{ name: t("占比", "Share"), data: [rt.member, +(100 - rt.member).toFixed(1)] }], suffix: "%" },
        table: null,
        insights: [
          { type: "warn", text: t("复购率 31.8% 环比 -0.6pp，连续两期下滑，会员复购贡献度下降 1.3pp。", "Repurchase 31.8% -0.6pp MoM, down two periods; member repurchase contribution -1.3pp.") },
          { type: "opp", text: t("会员占比 46.4% 创近年新高，精细化会员运营仍有杠杆空间。", "Member share 46.4% at recent high — leverage for refined member ops.") },
          { type: "risk", text: t("30 日留存 48.2% 跌破 50%，新客首单后激活不足是主因。", "30d retention 48.2% below 50% — weak post-first-order activation is key driver.") }
        ],
        logic: t(
          `SELECT repurchase_rate, member_share, retention_30d\nFROM fct_user_metric\nWHERE period = '${ctxName}';`,
          `SELECT repurchase_rate, member_share, retention_30d\nFROM fct_user_metric\nWHERE period = '${ctxName}';`
        )
      };
    }

    // fallback
    return {
      text: t("当前演示数据暂未覆盖该问题，我可以为你分析 GMV、品类、渠道、地区或用户相关指标。",
        "The demo dataset doesn't cover this yet — I can analyze GMV, categories, channels, regions or users."),
      kpis: null, chart: null, table: null, insights: [], logic: null
    };
  }

  // ---- report builder -------------------------------------------------
  function buildReport(ctxKey, lang) {
    const d = DATASETS[ctxKey];
    const T = I18N[lang];
    const ctxName = T.ctx[ctxKey];
    const t = (z, e) => (lang === "zh" ? z : e);
    const up = (n) => (n >= 0 ? "+" + n : "" + n);
    const topCat = d.categories.slice().sort((a, b) => b.mom - a.mom)[0];
    const bottomCat = d.categories.slice().sort((a, b) => a.mom - b.mom)[0];
    const bestCh = d.channels.slice().sort((a, b) => b.conv - a.conv)[0];
    const worstCh = d.channels.slice().sort((a, b) => a.conv - b.conv)[0];
    const topRg = d.regions.slice().sort((a, b) => b.gmv - a.gmv)[0];
    const now = new Date().toLocaleString(lang === "zh" ? "zh-CN" : "en-US", { hour12: false });

    return {
      eyebrow: T.coverEyebrow,
      title: T.coverTitle + " · " + ctxName,
      period: ctxName,
      generated: now,
      summary: t(
        `<b>${ctxName}</b> GMV 达 <b>${d.gmv} 亿元</b>（环比 ${up(d.gmvMom)}%、同比 ${up(d.gmvYoY)}%），订单 ${d.orders} 万单，转化率 ${d.conv}%。增长高度集中于 <b>${topCat.name}</b>（${up(topCat.mom)}%）与<b>${bestCh.name}</b>（${bestCh.conv}%），而 <b>${bottomCat.name}</b>（${up(bottomCat.mom)}%）与 <b>${worstCh.name}</b>（${worstCh.conv}%）成为主要拖累；华北（${topRg.gmv} 亿元，${Math.round(topRg.gmv/d.gmv*100)}%）领跑，华东增长放缓需重点关注。`,
        `In <b>${ctxName}</b>, GMV reached <b>${d.gmv} B RMB</b> (${up(d.gmvMom)}% MoM, ${up(d.gmvYoY)}% YoY), with ${d.orders} M orders and ${d.conv}% conversion. Growth is highly concentrated in <b>${topCat.name}</b> (${up(topCat.mom)}%) and <b>${bestCh.name}</b> (${bestCh.conv}%), while <b>${bottomCat.name}</b> (${up(bottomCat.mom)}%) and <b>${worstCh.name}</b> (${worstCh.conv}%) are key drags. <b>${topRg.name}</b> leads (${topRg.gmv} B, ${Math.round(topRg.gmv/d.gmv*100)}%); East China slowdown needs attention.`
      ),
      kpis: [
        { label: t("GMV", "GMV"), value: d.gmv + " " + T.unitYi, sub: t("环比", "MoM") + " " + up(d.gmvMom) + "%", dir: "up" },
        { label: t("订单量", "Orders"), value: d.orders + " " + T.unitWan, sub: t("环比", "MoM") + " " + up(d.ordersMom) + "%", dir: "up" },
        { label: t("转化率", "Conversion"), value: d.conv + "%", sub: t("环比", "MoM") + " " + up(d.convMom) + T.unitPP, dir: d.convMom >= 0 ? "up" : "down" },
        { label: t("客单价", "AOV"), value: d.aov + " " + T.unitYuan, sub: t("环比", "MoM") + " " + up(d.aovMom) + "%", dir: d.aovMom >= 0 ? "up" : "down" }
      ],
      charts: [
        { kind: "line", title: T.secTrend, labels: d.trendLabels, series: [{ name: t("GMV", "GMV"), data: d.trend }], suffix: " " + T.unitYi },
        { kind: "bar", title: T.secCat, labels: d.categories.map(c => c.name), series: [{ name: t("占比", "Share"), data: d.categories.map(c => c.share) }], suffix: "%" }
      ],
      insights: [
        { type: "opp", text: t(`${topCat.name} 环比 ${up(topCat.mom)}%，为唯一双位数增长品类，贡献增量的 31%。`, `${topCat.name} ${up(topCat.mom)}% MoM — only double-digit grower, contributing 31% of incremental GMV.`) },
        { type: "opp", text: t(`${bestCh.name} 转化率 ${bestCh.conv}% 持续领跑，验证线上加注策略的有效性。`, `${bestCh.name} leads at ${bestCh.conv}% — validates online investment thesis.`) },
        { type: "risk", text: t(`${worstCh.name} 转化率 ${worstCh.conv}% 连续垫底，叠加华东放缓形成双重风险。`, `${worstCh.name} ${worstCh.conv}% bottom for 3 periods; combined with East China slowdown forms dual risk.`) },
        { type: "warn", text: t(`30 日留存 ${d.retention.d30}% 跌破 50%，复购率 ${d.retention.repurchase}% 连续两期下滑，增长集中度风险升高。`, `30d retention ${d.retention.d30}% below 50%, repurchase ${d.retention.repurchase}% down 2 periods — concentration risk rises.`) }
      ],
      actions: [
        { pri: "1", title: t("加码臻选护理与电商联动", "Scale Premium Care × E-commerce"),
          desc: t(`将 ${topCat.name} 在 ${bestCh.name} 的预算提升 15-18%，联动直播与会员专属价，复制华北高端客群打法。`, `Lift budget 15-18% for ${topCat.name} on ${bestCh.name}; bundle live-commerce & member pricing, replicate North China premium playbook.`),
          impact: T.high, effort: T.low },
        { pri: "2", title: t("重塑传统商贸选品与陈列", "Reset Traditional Trade assortment"),
          desc: t(`对 ${worstCh.name} 进行 SKU 精简与应季精选清仓，引入臻选护理引流款，设置补贴上限防侵蚀毛利。`, `Streamline SKUs for ${worstCh.name}, clear Seasonal stock, add Premium Care traffic SKUs with subsidy caps.`),
          impact: T.high, effort: T.mid },
        { pri: "3", title: t("华东专项提振计划", "East China turnaround plan"),
          desc: t("针对华东 1.62 亿元低增速，试点区域定制营销与便利连锁联动，3 周内复盘转化与客单。", "For East China 1.62B softness, pilot regional campaigns + Convenience tie-ups; review conversion & AOV in 3 weeks."),
          impact: T.mid, effort: T.mid },
        { pri: "4", title: t("会员复购与新客激活闭环", "Close member repurchase & activation loop"),
          desc: t(`围绕 30 日留存 ${d.retention.d30}% 与复购 ${d.retention.repurchase}%，做首单后 7 日券与等级权益升级。`, `Tackle 30d ${d.retention.d30}% & repurchase ${d.retention.repurchase}% with 7-day post-first-order coupons & tier upgrade.`),
          impact: T.mid, effort: T.low }
      ]
    };
  }

  return { DATASETS, I18N, PRESETS, findRule, buildAnswer, buildReport };
})();
