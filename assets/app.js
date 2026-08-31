/* ============================================================
   App logic for the "AI 问数" demo. Pure front-end, no backend.
   ============================================================ */
(function () {
  "use strict";

  const LANG = window.LANG || "zh";
  const T = DEMO.I18N[LANG];
  const $ = (s, r) => (r || document).querySelector(s);

  const state = {
    period: "month",
    convs: [],
    activeId: null
  };
  let uid = 0;
  const newId = () => "c" + (++uid);
  const chartSpecs = {};   // idx -> spec
  const chartInst = {};    // containerId -> echarts instance

  // ---------- chart option builder ----------
  function optionFor(spec) {
    const base = {
      grid: { left: 48, right: 20, top: 30, bottom: 36 },
      tooltip: { trigger: spec.kind === "donut" ? "item" : "axis", confine: true },
      textStyle: { fontFamily: "inherit", color: "#5b6678" }
    };
    const palette = ["#3b6ef6", "#7c5cff", "#15b67a", "#f5a623", "#ef4d61", "#33c2d6"];
    if (spec.kind === "line") {
      return Object.assign(base, {
        xAxis: { type: "category", data: spec.labels, boundaryGap: false, axisLine: { lineStyle: { color: "#e6e9f0" } }, axisLabel: { color: "#97a0b3" } },
        yAxis: { type: "value", splitLine: { lineStyle: { color: "#eef1f8" } }, axisLabel: { color: "#97a0b3", formatter: "{value}" } },
        series: [{
          name: spec.series[0].name, type: "line", smooth: true, data: spec.series[0].data,
          symbol: "circle", symbolSize: 7, lineStyle: { width: 3, color: palette[0] },
          itemStyle: { color: palette[0] },
          areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: "rgba(59,110,246,.28)" }, { offset: 1, color: "rgba(59,110,246,.02)" }]) }
        }]
      });
    }
    if (spec.kind === "bar") {
      return Object.assign(base, {
        xAxis: { type: "category", data: spec.labels, axisLine: { lineStyle: { color: "#e6e9f0" } }, axisLabel: { color: "#97a0b3", interval: 0, rotate: spec.labels.length > 5 ? 18 : 0 } },
        yAxis: { type: "value", splitLine: { lineStyle: { color: "#eef1f8" } }, axisLabel: { color: "#97a0b3" } },
        series: [{
          name: spec.series[0].name, type: "bar", data: spec.series[0].data, barWidth: "46%",
          itemStyle: { borderRadius: [6, 6, 0, 0], color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: palette[1] }, { offset: 1, color: palette[0] }]) },
          label: { show: true, position: "top", color: "#5b6678", formatter: "{c}" + (spec.suffix || "") }
        }]
      });
    }
    if (spec.kind === "hbar") {
      return Object.assign(base, {
        grid: { left: 70, right: 30, top: 20, bottom: 24 },
        xAxis: { type: "value", splitLine: { lineStyle: { color: "#eef1f8" } }, axisLabel: { color: "#97a0b3" } },
        yAxis: { type: "category", data: spec.labels.slice().reverse(), axisLine: { lineStyle: { color: "#e6e9f0" } }, axisLabel: { color: "#5b6678" } },
        series: [{
          name: spec.series[0].name, type: "bar", data: spec.series[0].data.slice().reverse(), barWidth: "52%",
          itemStyle: { borderRadius: [0, 6, 6, 0], color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: palette[0] }, { offset: 1, color: palette[1] }]) },
          label: { show: true, position: "right", color: "#5b6678", formatter: "{c}" + (spec.suffix || "") }
        }]
      });
    }
    if (spec.kind === "donut") {
      return {
        tooltip: base.tooltip,
        legend: { bottom: 0, textStyle: { color: "#5b6678" } },
        color: palette,
        series: [{
          name: spec.series[0].name, type: "pie", radius: ["46%", "70%"], center: ["50%", "44%"],
          avoidLabelOverlap: true, itemStyle: { borderColor: "#fff", borderWidth: 2 },
          label: { formatter: "{b}\n{c}" + (spec.suffix || "") },
          data: spec.labels.map((l, i) => ({ name: l, value: spec.series[0].data[i] }))
        }]
      };
    }
    return base;
  }

  function mountCharts(scope) {
    scope.querySelectorAll("[data-chart]").forEach((el) => {
      const idx = el.getAttribute("data-chart");
      const spec = chartSpecs[idx];
      if (!spec) return;
      if (chartInst[el.id]) chartInst[el.id].dispose();
      const inst = echarts.init(el);
      inst.setOption(optionFor(spec));
      chartInst[el.id] = inst;
    });
  }
  window.addEventListener("resize", () => Object.values(chartInst).forEach((c) => c.resize()));

  // ---------- message rendering ----------
  let chartSeq = 0;
  function aiBlocksHtml(payload) {
    let h = "";
    if (payload.kpis && payload.kpis.length) {
      h += '<div class="kpis">' + payload.kpis.map((k) => `
        <div class="kpi"><div class="k-label">${k.label}</div>
        <div class="k-val">${k.value}</div>
        <div class="k-sub"><span class="${k.dir}">${k.dir === "up" ? "▲" : "▼"} ${k.sub}</span></div></div>`).join("") + "</div>";
    }
    if (payload.chart) {
      const idx = "ch" + (++chartSeq);
      chartSpecs[idx] = payload.chart;
      const cid = "el-" + idx;
      h += `<div class="card"><div class="card-head"><div class="card-title">${payload.chart.title}</div></div>
            <div class="chart" id="${cid}" data-chart="${idx}"></div></div>`;
    }
    if (payload.table) {
      h += `<div class="card"><div class="card-head"><div class="card-title">${T.titlePill}</div></div>
        <table class="tbl"><thead><tr>${payload.table.head.map((x) => `<th>${x}</th>`).join("")}</tr></thead>
        <tbody>${payload.table.rows.map((r) => `<tr>${r.map((c, i) => `<td class="${i === 0 ? "" : "num"}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    }
    if (payload.insights && payload.insights.length) {
      const ic = { opp: "↑", risk: "!", warn: "⚠" };
      h += `<div class="card"><div class="card-head"><div class="card-title">${LANG === "zh" ? "业务洞察" : "Insights"}</div></div>
        <ul class="insights">${payload.insights.map((x) => `<li><span class="ic ${x.type}">${ic[x.type] || "•"}</span><span>${x.text}</span></li>`).join("")}</ul></div>`;
    }
    if (payload.logic) {
      h += `<details class="logic"><summary>${T.logicTitle}</summary><pre>${payload.logic}</pre></details>`;
    }
    return h;
  }

  function renderThread() {
    const conv = state.convs.find((c) => c.id === state.activeId);
    const box = $("#messages");
    if (!conv || conv.msgs.length === 0) {
      box.innerHTML = welcomeHtml();
      return;
    }
    let h = "";
    conv.msgs.forEach((m) => {
      if (m.role === "user") {
        h += `<div class="msg user"><div class="ava">${LANG === "zh" ? "我" : "Me"}</div><div class="bubble"><div class="text">${escapeHtml(m.text)}</div></div></div>`;
      } else {
        h += `<div class="msg ai"><div class="ava">AI</div><div class="bubble"><div class="text">${m.text}</div>${m.blocks || ""}</div></div>`;
      }
    });
    box.innerHTML = h;
    mountCharts(box);
    box.scrollTop = box.scrollHeight;
  }

  function escapeHtml(s) { return String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c])); }

  // ---------- actions ----------
  function send(question) {
    question = (question || "").trim();
    if (!question) return;
    const conv = state.convs.find((c) => c.id === state.activeId);
    if (!conv) return;
    if (!conv.title) conv.title = question.slice(0, 18);
    conv.msgs.push({ role: "user", text: question });
    renderThread();
    renderHistory();

    const box = $("#messages");
    const typing = document.createElement("div");
    typing.className = "msg ai";
    typing.innerHTML = `<div class="ava">AI</div><div class="bubble"><div class="text"><span class="typing"><span></span><span></span><span></span></span> ${T.thinking}</div></div>`;
    box.appendChild(typing);
    box.scrollTop = box.scrollHeight;

    setTimeout(() => {
      const rule = DEMO.findRule(question, LANG);
      const payload = DEMO.buildAnswer(rule ? rule.id : "__none", state.period, LANG);
      conv.msgs.push({ role: "ai", text: payload.text, blocks: aiBlocksHtml(payload) });
      typing.remove();
      renderThread();
    }, 720);
  }

  function newChat() {
    const c = { id: newId(), title: "", msgs: [] };
    state.convs.unshift(c);
    state.activeId = c.id;
    renderThread();
    renderHistory();
  }

  function renderHistory() {
    const el = $("#history");
    if (!state.convs.length || state.convs.every((c) => !c.msgs.length && !c.title)) {
      el.innerHTML = `<div class="h-label">${T.history}</div><div class="h-item" style="opacity:.6;cursor:default">${T.none}</div>`;
      return;
    }
    el.innerHTML = `<div class="h-label">${T.history}</div>` + state.convs
      .filter((c) => c.title || c.msgs.length)
      .map((c) => `<div class="h-item ${c.id === state.activeId ? "active" : ""}" data-id="${c.id}"><span class="dot"></span>${escapeHtml(c.title || T.newChat)}</div>`)
      .join("");
    el.querySelectorAll(".h-item[data-id]").forEach((n) => n.addEventListener("click", () => {
      state.activeId = n.getAttribute("data-id");
      renderThread(); renderHistory();
    }));
  }

  function setPeriod(p) {
    state.period = p;
    document.querySelectorAll(".seg button").forEach((b) => b.classList.toggle("active", b.dataset.p === p));
  }

  // ---------- report ----------
  function openReport() {
    const r = DEMO.buildReport(state.period, LANG);
    let chartsHtml = "";
    r.charts.forEach((spec) => {
      const idx = "rp" + (++chartSeq);
      chartSpecs[idx] = spec;
      chartsHtml += `<div class="card"><div class="card-head"><div class="card-title">${spec.title}</div></div><div class="chart" id="el-${idx}" data-chart="${idx}"></div></div>`;
    });
    const ic = { opp: "↑", risk: "!", warn: "⚠" };
    const insightsHtml = `<ul class="insights">${r.insights.map((x) => `<li><span class="ic ${x.type}">${ic[x.type] || "•"}</span><span>${x.text}</span></li>`).join("")}</ul>`;
    const actionsHtml = `<div class="r-actions">${r.actions.map((a) => `
      <div class="r-action"><div class="pri">${a.pri}</div><div class="a-body">
        <div class="a-title">${a.title}</div><div class="a-desc">${a.desc}</div>
        <div class="a-meta"><span class="mini imp">${T.impact}: ${a.impact}</span><span class="mini eff">${T.effort}: ${a.effort}</span></div>
      </div></div>`).join("")}</div>`;

    $("#report-content").innerHTML = `
      <div class="r-cover">
        <div class="r-eyebrow">${r.eyebrow} · Mock data-Demo</div>
        <h2>${r.title}</h2>
        <div class="r-summary">${r.summary}</div>
      </div>
      <div class="r-sec-title">${T.secKpi}</div>
      <div class="kpis">${r.kpis.map((k) => `<div class="kpi"><div class="k-label">${k.label}</div>
        <div class="k-val">${k.value}</div><div class="k-sub"><span class="${k.dir}">${k.dir === "up" ? "▲" : "▼"} ${k.sub}</span></div></div>`).join("")}</div>
      <div class="r-sec-title">${T.secTrend} / ${T.secCat}</div>
      <div class="r-grid2">${chartsHtml}</div>
      <div class="r-sec-title">${T.secInsight}</div>
      ${insightsHtml}
      <div class="r-sec-title">${T.secAction}</div>
      ${actionsHtml}`;
    $("#report-period").textContent = r.period;
    $("#report-gen").textContent = T.generated + ": " + r.generated;
    $("#report-mask").classList.add("open");
    setTimeout(() => mountCharts($("#report-content")), 30);
  }
  function closeReport() { $("#report-mask").classList.remove("open"); }

  // ---------- shell ----------
  function welcomeHtml() {
    const chips = DEMO.PRESETS.map((p) => `<button class="chip" data-q="${escapeHtml(p.q[LANG])}">${escapeHtml(p.q[LANG])}</button>`).join("");
    return `<div class="welcome">
        <div class="spark">✦</div>
        <h1>${T.welcomeH}</h1>
        <p>${T.welcomeP}</p>
        <div class="suggest">${chips}</div>
      </div>`;
  }

  function buildShell() {
    const seg = ["month", "quarter", "year"].map((p) =>
      `<button data-p="${p}" class="${p === state.period ? "active" : ""}">${T.ctx[p]}</button>`).join("");
    const root = $("#app");
    root.innerHTML = `
      <div class="app">
        <aside class="sidebar">
          <div class="brand"><div class="logo">✦</div><div><div class="name">${T.appName}</div><div class="sub">${T.appSub}</div></div></div>
          <button class="btn-new" id="btn-new">＋ ${T.newChat}</button>
          <div class="ctx"><div class="ctx-label">${T.ctxLabel}</div><div class="seg" id="seg">${seg}</div></div>
          <div class="history" id="history"></div>
          <div class="side-foot">${LANG === "zh" ? "演示数据 · 不含任何真实企业信息 · Mock data-Demo" : "Demo data · no real company info · Mock data-Demo"}</div>
        </aside>
        <main class="main">
          <header class="topbar">
            <div class="title">${T.title} <span class="pill">${T.titlePill}</span> <span class="pill" style="margin-left:6px;background:#fff3cd;color:#856404;border:1px solid #ffe69c">Mock data-Demo</span></div>
            <div class="actions"><button class="btn-ghost" id="btn-back">${T.back}</button><button class="btn-primary" id="btn-report">📊 ${T.genReport}</button></div>
          </header>
          <div class="chat"><div class="chat-inner" id="messages"></div></div>
          <div class="composer"><div class="composer-inner">
            <div class="hint">${T.inputHint}</div>
            <textarea id="input" rows="1" placeholder="${T.placeholder}"></textarea>
            <button class="send" id="send">${LANG === "zh" ? "发送" : "Send"}</button>
          </div></div>
        </main>
      </div>
      <div class="report-mask" id="report-mask">
        <div class="report">
          <div class="r-head">
            <div><div class="r-title">${T.coverTitle}</div><div class="r-meta"><span id="report-period"></span> · <span id="report-gen"></span></div></div>
            <div style="display:flex;gap:10px"><button class="r-close" id="btn-print">${T.exportPdf}</button><button class="r-close" id="btn-close">✕</button></div>
          </div>
          <div class="r-body" id="report-content"></div>
        </div>
      </div>`;

    $("#btn-new").addEventListener("click", newChat);
    $("#btn-report").addEventListener("click", openReport);
    $("#btn-close").addEventListener("click", closeReport);
    $("#btn-back").addEventListener("click", () => { closeReport(); });
    $("#btn-print").addEventListener("click", () => window.print());
    $("#report-mask").addEventListener("click", (e) => { if (e.target.id === "report-mask") closeReport(); });
    $("#seg").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => setPeriod(b.dataset.p)));
    const ta = $("#input");
    ta.addEventListener("input", () => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 140) + "px"; });
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); const v = ta.value; ta.value = ""; ta.style.height = "auto"; send(v); }
    });
    $("#send").addEventListener("click", () => { const v = ta.value; ta.value = ""; ta.style.height = "auto"; send(v); });
    $("#messages").addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (chip) send(chip.getAttribute("data-q"));
    });
  }

  // ---------- init ----------
  function init() {
    buildShell();
    newChat();          // start with one empty conversation
    renderHistory();
  }
  document.addEventListener("DOMContentLoaded", init);
})();
