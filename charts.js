// ==========================================================================
// 八大山人艺术全览图志 — 十大交互式图形图表与博物馆鉴赏引擎
// ==========================================================================

(function () {
  "use strict";

  const { works, timeline, monikers, whiteEyeArchetypes, compositions, handscroll, radar, inkTones, lineage, fourMonks, genreDistribution, museumCollections } = BADA_DATA;

  const workById = Object.fromEntries(works.map(w => [w.id, w]));
  const SVG_NS = "http://www.w3.org/2000/svg";
  const isMobile = () => window.innerWidth <= 720;

  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, v);
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function smoothPath(pts) {
    if (pts.length < 2) return "";
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
      const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
      const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
      const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d;
  }

  // ========================================================================
  // 0. 顶部滚动进度条 & 导航高亮
  // ========================================================================
  const scrollBar = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const h = document.documentElement;
    const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
    scrollBar.style.width = `${pct.toFixed(2)}%`;

    let currentId = "";
    const offset = window.scrollY + 140;
    for (const sec of sections) {
      if (sec.offsetTop <= offset) currentId = sec.id;
    }
    navLinks.forEach(a => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ========================================================================
  // 0.5 开卷三联主展台
  // ========================================================================
  const heroIds = ["solitary_bird", "two_chicks", "lotus_ducks"];
  const heroThumbPos = {
    solitary_bird: "center 22%",
    two_chicks: "center 84%",
    lotus_ducks: "center 42%"
  };
  let activeHeroId = heroIds[0];

  function renderHeroStage() {
    const stack = document.getElementById("heroThumbStack");
    stack.innerHTML = "";
    heroIds.forEach(id => {
      const w = workById[id];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hero-thumb-btn" + (id === activeHeroId ? " active" : "");
      btn.innerHTML = `
        <div class="hero-thumb-img"><img src="${w.file}" alt="《${w.title}》" style="object-position:${heroThumbPos[id] || 'center'};" /></div>
        <div class="hero-thumb-caption">
          <strong>《${w.title}》</strong>
          <span class="void-pill">留白 ${w.voidPct}%</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        activeHeroId = id;
        updateHeroMain();
        renderHeroStage();
      });
      stack.appendChild(btn);
    });
  }

  function updateHeroMain() {
    const w = workById[activeHeroId];
    document.getElementById("heroMainImg").src = w.file;
    document.getElementById("heroMainImg").alt = `八大山人《${w.title}》原作`;
    document.getElementById("heroMainTitle").textContent = `《${w.title}》`;
    document.getElementById("heroMainMeta").textContent = `${w.year} · ${w.format} · ${w.museum}`;
    document.getElementById("heroMainVoid").textContent = `留白 ${w.voidPct}%`;
  }

  document.getElementById("heroMainFrame").addEventListener("click", () => openLightbox(activeHeroId));
  renderHeroStage();
  updateHeroMain();

  // ========================================================================
  // 1. 八十年浮沉与艺境迁变双轨年表 (Interactive Multi-Curve SVG)
  // ========================================================================
  let activePhaseId = "peak";

  function renderTimelineChart() {
    const wrap = document.getElementById("timelineChartWrap");
    const tooltip = document.getElementById("timelineTooltip");
    const W = 1120, H = 362;
    const pad = { top: 34, right: 32, bottom: 72, left: 48 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const minY = 1626, maxY = 1705;
    const xOf = yr => pad.left + ((yr - minY) / (maxY - minY)) * cw;
    const yOf = val => pad.top + ch - (val / 100) * ch;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "八大山人八十年浮沉与艺境曲线图" });

    // 分期底色带
    timeline.phases.forEach((ph, idx) => {
      const x1 = xOf(ph.start);
      const x2 = xOf(ph.end);
      const rect = el("rect", {
        x: x1, y: pad.top, width: Math.max(4, x2 - x1), height: ch,
        fill: ph.id === activePhaseId ? "rgba(158, 42, 34, 0.085)" : (idx % 2 === 0 ? "rgba(24,23,21,0.025)" : "transparent"),
        style: "cursor:pointer; transition: fill 200ms ease;"
      }, svg);
      rect.addEventListener("click", () => selectEraPhase(ph.id));

      const lbl = el("text", {
        x: (x1 + x2) / 2, y: pad.top - 11, "text-anchor": "middle",
        fill: ph.id === activePhaseId ? "#9E2A22" : "#6A6257",
        "font-size": "12", "font-weight": ph.id === activePhaseId ? "700" : "400"
      }, svg);
      lbl.textContent = ph.name;
    });

    // 横向网格线
    [0, 25, 50, 75, 100].forEach(v => {
      const y = yOf(v);
      el("line", { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: "rgba(24,23,21,0.1)", "stroke-dasharray": v === 0 ? "none" : "3 4" }, svg);
      const t = el("text", { x: pad.left - 10, y: y + 4, "text-anchor": "end", fill: "#726A5F", "font-size": "11", class: "num" }, svg);
      t.textContent = v;
    });

    // 存世创作密度面积图
    const outPts = timeline.points.map(p => [xOf(p.year), yOf(p.output)]);
    const outLine = smoothPath(outPts);
    const areaD = `${outLine} L ${outPts[outPts.length - 1][0].toFixed(1)} ${yOf(0).toFixed(1)} L ${outPts[0][0].toFixed(1)} ${yOf(0).toFixed(1)} Z`;
    el("path", { d: areaD, fill: "rgba(46, 76, 89, 0.11)" }, svg);
    el("path", { d: outLine, fill: "none", stroke: "#2E4C59", "stroke-width": "2", "stroke-dasharray": "5 4" }, svg);

    // 孤愤张力曲线
    const tenPts = timeline.points.map(p => [xOf(p.year), yOf(p.tension)]);
    el("path", { d: smoothPath(tenPts), fill: "none", stroke: "#9E2A22", "stroke-width": "2.4" }, svg);

    // 笔墨简括度曲线
    const simPts = timeline.points.map(p => [xOf(p.year), yOf(p.simplicity)]);
    el("path", { d: smoothPath(simPts), fill: "none", stroke: "#181715", "stroke-width": "2.8" }, svg);

    // 垂直悬停指示线
    const hoverLine = el("line", {
      x1: 0, y1: pad.top, x2: 0, y2: pad.top + ch,
      stroke: "#9E2A22", "stroke-width": "1", "stroke-dasharray": "2 2", opacity: "0"
    }, svg);

    // 关键里程碑节点与年份刻度（交替错落排布避免拥挤）
    const shortLabels = {
      1644: "甲申国变",
      1648: "剃度传綮",
      1659: "传綮写生",
      1679: "临川佯狂",
      1684: "始署八大",
      1689: "鱼鸭图卷",
      1694: "安晚双雏",
      1699: "秋林亭子",
      1705: "卒于南昌"
    };
    let keyIdx = 0;
    timeline.points.forEach(p => {
      const cx = xOf(p.year);
      if (p.key) {
        const stagger = (keyIdx % 2 === 1) ? 18 : 0;
        keyIdx++;
        el("line", { x1: cx, y1: pad.top + ch, x2: cx, y2: pad.top + ch + 7 + stagger * 0.45, stroke: "#181715", "stroke-width": "1", opacity: "0.65" }, svg);
        const yt = el("text", { x: cx, y: pad.top + ch + 20 + stagger, "text-anchor": "middle", fill: "#181715", "font-size": "11", "font-weight": "600", class: "num" }, svg);
        yt.textContent = p.year;
        const st = el("text", { x: cx, y: pad.top + ch + 35 + stagger, "text-anchor": "middle", fill: "#6A6257", "font-size": "10.5" }, svg);
        st.textContent = shortLabels[p.year] || "";
      }

      // 三个曲线点
      el("circle", { cx, cy: yOf(p.simplicity), r: p.key ? 4.2 : 2.8, fill: "#FAF7F1", stroke: "#181715", "stroke-width": "2" }, svg);
      el("circle", { cx, cy: yOf(p.tension), r: p.key ? 3.8 : 2.4, fill: "#FAF7F1", stroke: "#9E2A22", "stroke-width": "2" }, svg);

      // 透明宽热区用于流畅悬停
      const hit = el("rect", {
        x: cx - 18, y: pad.top, width: 36, height: ch,
        fill: "transparent", style: "cursor: crosshair;"
      }, svg);

      hit.addEventListener("mouseenter", () => {
        hoverLine.setAttribute("x1", cx);
        hoverLine.setAttribute("x2", cx);
        hoverLine.setAttribute("opacity", "0.8");
        tooltip.innerHTML = `
          <div style="font-weight:700; margin-bottom:4px; color:#FAF7F1;">${p.year} 年（${p.age}岁）</div>
          ${p.label ? `<div style="color:#E7B8A8; margin-bottom:6px;">${p.label.replace(/^\d{4}\s*/, "")}</div>` : ""}
          <div class="num" style="font-size:11.5px;">笔墨简括：${p.simplicity}　孤愤张力：${p.tension}</div>
          <div class="num" style="font-size:11.5px;">存世密度：${p.output}</div>
        `;
        const box = wrap.getBoundingClientRect();
        const pxX = (cx / W) * box.width;
        const left = Math.min(Math.max(12, pxX - 100), box.width - 235);
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `14px`;
        tooltip.classList.add("visible");
      });
      hit.addEventListener("mouseleave", () => {
        hoverLine.setAttribute("opacity", "0");
        tooltip.classList.remove("visible");
      });
      hit.addEventListener("click", () => {
        const ph = timeline.phases.find(item => p.year >= item.start && p.year <= item.end);
        if (ph) selectEraPhase(ph.id);
      });
    });

    const oldSvg = wrap.querySelector("svg");
    if (oldSvg) oldSvg.remove();
    wrap.insertBefore(svg, tooltip);
  }

  function renderEraTabs() {
    const box = document.getElementById("eraTabs");
    box.innerHTML = "";
    timeline.phases.forEach(ph => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "era-tab" + (ph.id === activePhaseId ? " active" : "");
      btn.innerHTML = `<span class="era-tab-year">${ph.years}</span><span class="era-tab-name">${ph.name}</span>`;
      btn.addEventListener("click", () => selectEraPhase(ph.id));
      box.appendChild(btn);
    });
  }

  function selectEraPhase(id) {
    activePhaseId = id;
    const ph = timeline.phases.find(p => p.id === id);
    const w = workById[ph.workId];
    document.getElementById("eraYears").textContent = ph.years;
    document.getElementById("eraAge").textContent = ph.ageRange;
    document.getElementById("eraName").textContent = ph.name;
    document.getElementById("eraSummary").textContent = ph.summary;
    document.getElementById("eraStyle").textContent = ph.styleNote;

    document.getElementById("eraPlateImg").src = w.file;
    document.getElementById("eraPlateImg").alt = `《${w.title}》`;
    document.getElementById("eraPlateTitle").textContent = `代表真迹：《${w.title}》`;
    document.getElementById("eraPlateSub").textContent = `${w.year} · ${w.museum}`;
    document.getElementById("eraPlateTrigger").onclick = () => openLightbox(w.id);
    document.getElementById("eraInspectBtn").onclick = () => openLightbox(w.id);

    renderEraTabs();
    renderTimelineChart();
  }

  selectEraPhase("peak");

  // ========================================================================
  // 2. 名号迁变桑基流向图 & 「哭之/笑之」签押交互解构
  // ========================================================================
  let activeMonikerIdx = 3;

  function renderMonikerFlow() {
    const wrap = document.getElementById("monikerFlowWrap");
    const mobile = isMobile();
    const colors = ["#967346", "#2E4C59", "#6A6257", "#9E2A22"];
    let svg;

    if (mobile) {
      const W = 340, cardH = 92, gap = 24;
      const H = monikers.length * cardH + (monikers.length - 1) * gap + 12;
      svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "八大山人名号迁变流向图" });

      monikers.forEach((m, i) => {
        const y = 6 + i * (cardH + gap);
        const isAct = i === activeMonikerIdx;
        if (i < monikers.length - 1) {
          const y1 = y + cardH;
          const y2 = y1 + gap;
          el("line", {
            x1: W / 2, y1, x2: W / 2, y2: y2 - 6,
            stroke: i === 2 ? "rgba(158,42,34,0.45)" : "rgba(24,23,21,0.22)",
            "stroke-width": i === 2 ? "8" : "5"
          }, svg);
          el("polygon", {
            points: `${W / 2},${y2} ${W / 2 - 7},${y2 - 8} ${W / 2 + 7},${y2 - 8}`,
            fill: i === 2 ? "#9E2A22" : "#6A6257"
          }, svg);
        }

        const g = el("g", { style: "cursor:pointer;" }, svg);
        el("rect", {
          x: 6, y, width: W - 12, height: cardH, rx: 4,
          fill: isAct ? colors[i] : "#FAF7F1",
          stroke: colors[i], "stroke-width": isAct ? "2" : "1.3"
        }, g);

        const st = el("text", { x: 20, y: y + 28, fill: isAct ? "#FAF7F1" : colors[i], "font-size": "15", "font-weight": "700" }, g);
        st.textContent = m.stage;

        const pt = el("text", { x: W - 20, y: y + 27, "text-anchor": "end", fill: isAct ? "rgba(250,247,241,0.82)" : "#726A5F", "font-size": "12", class: "num" }, g);
        pt.textContent = m.period;

        el("line", { x1: 20, y1: y + 39, x2: W - 20, y2: y + 39, stroke: isAct ? "rgba(250,247,241,0.28)" : "rgba(24,23,21,0.12)" }, g);

        const namesTxt = el("text", { x: 20, y: y + 68, fill: isAct ? "#FAF7F1" : "#181715", "font-size": "15.5", "font-weight": "700" }, g);
        namesTxt.textContent = m.names.join(" · ");

        g.addEventListener("click", () => {
          activeMonikerIdx = i;
          renderMonikerFlow();
        });
      });
    } else {
      const W = 680, H = 260;
      svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "八大山人名号迁变流向图" });
      const cols = [72, 245, 425, 600];

      for (let i = 0; i < cols.length - 1; i++) {
        const x1 = cols[i] + 54;
        const x2 = cols[i + 1] - 54;
        const mid = (x1 + x2) / 2;
        el("path", {
          d: `M ${x1} 126 C ${mid} 126, ${mid} 126, ${x2} 126`,
          fill: "none",
          stroke: i === 2 ? "rgba(158,42,34,0.34)" : "rgba(24,23,21,0.18)",
          "stroke-width": i === 2 ? "18" : "12"
        }, svg);
        el("polygon", {
          points: `${x2},126 ${x2 - 8},119 ${x2 - 8},133`,
          fill: i === 2 ? "#9E2A22" : "#6A6257"
        }, svg);
      }

      monikers.forEach((m, i) => {
        const x = cols[i];
        const isAct = i === activeMonikerIdx;
        const g = el("g", { style: "cursor:pointer;" }, svg);

        const pTxt = el("text", { x, y: 30, "text-anchor": "middle", fill: "#726A5F", "font-size": "11", class: "num" }, g);
        pTxt.textContent = m.period;

        el("rect", {
          x: x - 54, y: 46, width: 108, height: 162, rx: 3,
          fill: isAct ? colors[i] : "#FAF7F1",
          stroke: colors[i],
          "stroke-width": isAct ? "2" : "1.2"
        }, g);

        const st = el("text", {
          x, y: 74, "text-anchor": "middle",
          fill: isAct ? "#FAF7F1" : colors[i],
          "font-size": "13.5", "font-weight": "700"
        }, g);
        st.textContent = m.stage;

        el("line", {
          x1: x - 34, y1: 86, x2: x + 34, y2: 86,
          stroke: isAct ? "rgba(250,247,241,0.35)" : "rgba(24,23,21,0.14)"
        }, g);

        m.names.forEach((nm, ni) => {
          const nt = el("text", {
            x, y: 112 + ni * 24, "text-anchor": "middle",
            fill: isAct ? "#FAF7F1" : "#181715",
            "font-size": ni === 0 ? "15" : "13",
            "font-weight": ni === 0 ? "700" : "400"
          }, g);
          nt.textContent = nm;
        });

        g.addEventListener("click", () => {
          activeMonikerIdx = i;
          renderMonikerFlow();
        });
      });
    }

    wrap.innerHTML = "";
    wrap.appendChild(svg);
    const cur = monikers[activeMonikerIdx];
    document.getElementById("monikerNote").innerHTML = `<strong style="color:var(--cinnabar);">${cur.stage}（${cur.period}）：</strong>${cur.meaning}`;
  }
  renderMonikerFlow();

  // 签押交互拆解仪
  const sigModes = {
    bada: {
      upperColor: "#181715",
      lowerColor: "#181715",
      badge: "草押原貌 · 八大山人",
      leftTag: "「八大」紧聚于上",
      rightTag: "「山人」连笔贯下",
      explain: "1684年（59岁）后，朱耷将「八大山人」四字上下叠压连写：上部「八」「大」并拢，下部「山」「人」一气呵成，如孤鹤独立，成为中国书画史上最具辨识度的个人徽记。"
    },
    cry: {
      upperColor: "#9E2A22",
      lowerColor: "#2E4C59",
      badge: "视觉双关 · 哭之",
      leftTag: "「八」似双口、「大」如犬 → 哭",
      rightTag: "「山人」连转成波磔 → 之",
      explain: "将上部「八」看作双口、与「大」合体宛如草书「哭」字；下部「山」「人」顿挫横曳宛若「之」字。合读即「哭之」——哀哭故国沦丧、家破人亡的彻骨悲痛。"
    },
    laugh: {
      upperColor: "#2E4C59",
      lowerColor: "#9E2A22",
      badge: "视觉双关 · 笑之",
      leftTag: "「八」似竹头、「大」如夭 → 笑",
      rightTag: "「山人」一笔带出捺脚 → 之",
      explain: "若将上部「八」视作竹字头、与下部「大」连读，又宛若「笑」字，合读即为「笑之」——冷笑新朝权贵与世态炎凉。哭笑一体，正是八大山人最深沉的悲喜剧灵魂。"
    }
  };

  function renderSignatureVector(mode) {
    const cfg = sigModes[mode];
    const box = document.getElementById("sigVectorBox");
    box.innerHTML = `
      <svg viewBox="0 0 220 230" width="210" height="220" role="img" aria-label="${cfg.badge}">
        <!-- 辅助淡格 -->
        <rect x="44" y="18" width="132" height="186" fill="none" stroke="rgba(24,23,21,0.12)" stroke-dasharray="3 3" />
        <line x1="110" y1="18" x2="110" y2="204" stroke="rgba(24,23,21,0.08)" />
        <line x1="44" y1="108" x2="176" y2="108" stroke="rgba(158,42,34,0.22)" stroke-dasharray="4 3" />

        <!-- 上部：八 + 大 （亦似 哭 / 笑）-->
        <g stroke="${cfg.upperColor}" fill="none" stroke-linecap="round" stroke-linejoin="round" style="transition: stroke 260ms ease;">
          <!-- 八（左右两点 / 双口 / 竹头）-->
          <path d="M 86 40 C 81 51, 74 58, 69 62" stroke-width="6.5" />
          <path d="M 122 38 C 129 48, 136 55, 143 61" stroke-width="6.5" />
          <!-- 大（横与人撇捺）-->
          <path d="M 74 75 C 94 71, 122 70, 142 73" stroke-width="6" />
          <path d="M 108 56 C 107 76, 94 94, 72 103" stroke-width="6" />
          <path d="M 109 78 C 122 89, 134 97, 148 101" stroke-width="5.5" />
        </g>

        <!-- 下部：山 + 人 （亦似 之）-->
        <g stroke="${cfg.lowerColor}" fill="none" stroke-linecap="round" stroke-linejoin="round" style="transition: stroke 260ms ease;">
          <!-- 山（三竖连转）-->
          <path d="M 109 112 C 108 124, 108 134, 108 142" stroke-width="6" />
          <path d="M 83 125 C 82 138, 84 146, 98 145 C 114 144, 128 141, 134 132" stroke-width="5.8" />
          <!-- 人（连笔长捺化作「之」底）-->
          <path d="M 110 148 C 103 164, 92 178, 76 187" stroke-width="6" />
          <path d="M 96 168 C 118 176, 136 185, 162 192" stroke-width="6.5" />
        </g>

        <!-- 标注 -->
        <text x="110" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="${mode === 'bada' ? '#181715' : '#9E2A22'}">${cfg.badge}</text>
      </svg>
      <div style="display:flex; flex-direction:column; gap:4px; font-size:12px; text-align:center; margin-top:4px;">
        <span style="color:${cfg.upperColor}; font-weight:600;">${cfg.leftTag}</span>
        <span style="color:${cfg.lowerColor}; font-weight:600;">${cfg.rightTag}</span>
      </div>
    `;
    document.getElementById("sigExplanation").textContent = cfg.explain;
  }

  document.getElementById("sigModeGroup").addEventListener("click", e => {
    const btn = e.target.closest("button[data-mode]");
    if (!btn) return;
    document.querySelectorAll("#sigModeGroup button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderSignatureVector(btn.dataset.mode);
  });
  document.getElementById("sigPhotoTrigger").addEventListener("click", () => openLightbox("bird_rock"));
  renderSignatureVector("bada");

  // ========================================================================
  // 3. 「白眼向天」眼神力学与物象变形图解
  // ========================================================================
  let activeAnatomyView = "bada";
  function renderEyeAnatomySVG(view) {
    activeAnatomyView = view;
    const wrap = document.getElementById("eyeAnatomySvgWrap");
    const showTrad = view === "trad" || view === "both";
    const showBada = view === "bada" || view === "both";
    const tradOp = view === "both" ? "0.32" : "1";

    const panel1 = `
      <rect x="0" y="0" width="260" height="284" fill="#F4EFE6" stroke="rgba(24,23,21,0.14)" />
      <text x="16" y="28" font-size="13.5" font-weight="700" fill="#181715">一 · 眼眶与瞳仁几何</text>
      ${showTrad ? `
        <g opacity="${tradOp}">
          <circle cx="128" cy="134" r="44" fill="#FAF7F1" stroke="#2E4C59" stroke-width="2.4" />
          <circle cx="128" cy="134" r="18" fill="#2E4C59" />
          <circle cx="134" cy="128" r="5" fill="#FAF7F1" />
          <line x1="128" y1="134" x2="236" y2="134" stroke="#2E4C59" stroke-width="1.6" stroke-dasharray="4 3" />
          <polygon points="240,134 231,129 231,139" fill="#2E4C59" />
          <text x="130" y="212" text-anchor="middle" font-size="12.5" fill="#2E4C59">传统院体：圆眶居中 · 0° 平视</text>
        </g>
      ` : ""}
      ${showBada ? `
        <g>
          <path d="M 68 108 Q 128 94, 188 108 L 180 162 Q 128 174, 76 162 Z" fill="#FAF7F1" stroke="#181715" stroke-width="3.2" />
          <circle cx="140" cy="115" r="14" fill="#181715" />
          <path d="M 86 138 Q 128 152, 170 138" fill="none" stroke="#9E2A22" stroke-width="1.5" stroke-dasharray="3 3" />
          <text x="128" y="154" text-anchor="middle" font-size="10.5" fill="#9E2A22" font-weight="600">大面积留白</text>
          <line x1="140" y1="115" x2="226" y2="60" stroke="#9E2A22" stroke-width="2.2" />
          <polygon points="230,57 219,59 225,67" fill="#9E2A22" />
          <text x="182" y="54" font-size="11.5" fill="#9E2A22" class="num" font-weight="700">+34° 睥睨</text>
          <text x="130" y="236" text-anchor="middle" font-size="12.5" fill="#181715" font-weight="700">八大变形：方眶顶瞳 · 翻白向天</text>
          <text x="130" y="258" text-anchor="middle" font-size="11.5" fill="#6A6257">源自阮籍「青白眼」：白眼冷视俗流</text>
        </g>
      ` : ""}
    `;

    const panel2 = `
      <rect x="0" y="0" width="260" height="284" fill="#F4EFE6" stroke="rgba(24,23,21,0.14)" />
      <text x="16" y="28" font-size="13.5" font-weight="700" fill="#181715">二 · 躯干缩颈与单足险衡</text>
      <path d="M 18 242 Q 118 188, 240 250" fill="rgba(24,23,21,0.08)" stroke="#46413B" stroke-width="2" />
      ${showTrad ? `
        <g opacity="${tradOp}">
          <ellipse cx="132" cy="134" rx="54" ry="26" transform="rotate(-14 132 134)" fill="rgba(46,76,89,0.22)" stroke="#2E4C59" stroke-width="2" />
          <circle cx="180" cy="104" r="14" fill="rgba(46,76,89,0.28)" stroke="#2E4C59" stroke-width="2" />
          <line x1="120" y1="158" x2="114" y2="218" stroke="#2E4C59" stroke-width="2.2" />
          <line x1="142" y1="154" x2="142" y2="216" stroke="#2E4C59" stroke-width="2.2" />
          <text x="130" y="268" text-anchor="middle" font-size="12" fill="#2E4C59">双足宽距 · 伸颈展尾 · 重心居中</text>
        </g>
      ` : ""}
      ${showBada ? `
        <g>
          <path d="M 86 122 C 78 78, 124 64, 152 92 C 174 114, 184 156, 162 168 C 130 182, 94 162, 86 122 Z" fill="rgba(24,23,21,0.78)" />
          <polygon points="86,106 60,104 83,115" fill="#181715" />
          <rect x="92" y="94" width="14" height="10" rx="2" fill="#FAF7F1" />
          <circle cx="98" cy="97" r="3" fill="#181715" />
          <line x1="124" y1="172" x2="106" y2="220" stroke="#181715" stroke-width="2.8" />
          <line x1="106" y1="220" x2="93" y2="223" stroke="#181715" stroke-width="2" />
          <line x1="106" y1="220" x2="119" y2="222" stroke="#181715" stroke-width="2" />
          <circle cx="132" cy="124" r="5" fill="#9E2A22" />
          <line x1="132" y1="124" x2="132" y2="222" stroke="#9E2A22" stroke-width="1.6" stroke-dasharray="3 3" />
          <line x1="106" y1="220" x2="132" y2="220" stroke="#9E2A22" stroke-width="2" />
          <text x="178" y="128" font-size="12" fill="#9E2A22" font-weight="700" style="paint-order:stroke; stroke:#F4EFE6; stroke-width:4px;">重心悬偏</text>
          <text x="130" y="268" text-anchor="middle" font-size="12.5" fill="#181715" font-weight="700">缩颈耸肩 · 单足斜撑 · 危中求静</text>
        </g>
      ` : ""}
    `;

    if (isMobile()) {
      wrap.innerHTML = `
        <svg viewBox="0 0 272 588" role="img" aria-label="传统院体花鸟与八大山人白眼变形力学对比">
          <g transform="translate(6, 4)">${panel1}</g>
          <g transform="translate(6, 298)">${panel2}</g>
        </svg>
      `;
    } else {
      wrap.innerHTML = `
        <svg viewBox="0 0 544 300" role="img" aria-label="传统院体花鸟与八大山人白眼变形力学对比">
          <g transform="translate(6, 8)">${panel1}</g>
          <g transform="translate(278, 8)">${panel2}</g>
        </svg>
      `;
    }

    const captions = {
      bada: "八大式变形以几何化的方眶、顶于上缘的焦墨瞳仁与斜撑单足打破自然生态比例——鸟躯越饱满沉重，单足越细如铁线，愈发凸显在倾覆时代中孤高不屈的精神重量。",
      trad: "宋元明传统花鸟讲究物理写实与温润平衡：瞳孔居中平视、双爪稳立枝头、羽毛匀称舒展，旨在传达祥和与生机。",
      both: "叠影对比清晰揭示八大山人的现代性：他将院体花鸟拉长的身体压缩为一团厚重墨块，并把重心刻意推离支撑点，以视觉上的「失衡」唤起心理上的震颤。"
    };
    document.getElementById("eyeAnatomyCaption").textContent = captions[view];
  }

  document.getElementById("anatomyToggle").addEventListener("click", e => {
    const btn = e.target.closest("button[data-view]");
    if (!btn) return;
    document.querySelectorAll("#anatomyToggle button").forEach(b => b.classList.remove("active", "cinnabar"));
    btn.classList.add("active", "cinnabar");
    renderEyeAnatomySVG(btn.dataset.view);
  });
  renderEyeAnatomySVG("bada");

  // 四大白眼原型真迹切换
  let activeEyeArch = whiteEyeArchetypes[0].id;

  function renderEyeArchetype(id) {
    activeEyeArch = id;
    const arch = whiteEyeArchetypes.find(a => a.id === id);
    const w = workById[arch.workId];

    const tabs = document.getElementById("eyeArchTabs");
    tabs.innerHTML = "";
    whiteEyeArchetypes.forEach(a => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "eye-arch-btn" + (a.id === activeEyeArch ? " active" : "");
      btn.textContent = a.name;
      btn.addEventListener("click", () => renderEyeArchetype(a.id));
      tabs.appendChild(btn);
    });

    document.getElementById("eyeFullImg").src = w.file;
    document.getElementById("eyeFullImg").alt = `《${w.title}》`;
    document.getElementById("eyeFullTrigger").onclick = () => openLightbox(w.id);

    const mag = document.getElementById("eyeMagImg");
    mag.src = w.file;
    mag.style.objectPosition = `${arch.detailCrop.x}% ${arch.detailCrop.y}%`;
    mag.style.transformOrigin = `${arch.detailCrop.x}% ${arch.detailCrop.y}%`;
    mag.style.transform = `scale(${arch.detailCrop.scale})`;

    document.getElementById("eyeWorkTitle").textContent = `《${w.title}》（${w.year}）`;
    document.getElementById("eyeAngleVal").textContent = `${arch.eyeAngle} · ${arch.geometry}`;
    document.getElementById("eyePostureVal").textContent = arch.posture;
    document.getElementById("eyeMetaphorVal").textContent = arch.metaphor;
  }
  renderEyeArchetype(activeEyeArch);

  // ========================================================================
  // 4. 留白率实测柱状图 + 视觉重心散点图 + 实时构图透视叠加仪
  // ========================================================================
  const measuredWorks = works.filter(w => w.category !== "calligraphy").sort((a, b) => b.voidPct - a.voidPct);
  let activeInspectId = "two_chicks";
  const overlayLayers = { center: true, tension: true, seal: true, thirds: false };

  function renderVoidBarChart() {
    const wrap = document.getElementById("voidBarWrap");
    const mobile = isMobile();
    const W = mobile ? 344 : 640;
    const rowH = mobile ? 34 : 27;
    const pad = mobile
      ? { top: 12, right: 50, bottom: 28, left: 106 }
      : { top: 14, right: 56, bottom: 26, left: 118 };
    const H = pad.top + measuredWorks.length * rowH + pad.bottom;
    const cw = W - pad.left - pad.right;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "15幅馆藏原作留白率排行柱状图" });

    const meanX = pad.left + (80.5 / 100) * cw;
    el("line", { x1: meanX, y1: pad.top - 6, x2: meanX, y2: H - pad.bottom + 4, stroke: "#9E2A22", "stroke-width": "1.3", "stroke-dasharray": "4 3" }, svg);
    const mt = el("text", { x: meanX, y: H - 6, "text-anchor": "middle", fill: "#9E2A22", "font-size": mobile ? "11.5" : "11", class: "num" }, svg);
    mt.textContent = "平均 80.5%";

    measuredWorks.forEach((w, i) => {
      const y = pad.top + i * rowH;
      const isAct = w.id === activeInspectId;
      const g = el("g", { style: "cursor:pointer;" }, svg);

      el("rect", {
        x: 0, y: y - 2, width: W, height: rowH - 2,
        fill: isAct ? "rgba(158, 42, 34, 0.08)" : "transparent"
      }, g);

      const lbl = el("text", {
        x: pad.left - 8, y: y + (mobile ? 19 : 15), "text-anchor": "end",
        fill: isAct ? "#9E2A22" : "#181715",
        "font-size": "12.5", "font-weight": isAct ? "700" : "400"
      }, g);
      lbl.textContent = mobile ? w.title.replace(" · ", "·") : `《${w.title}》`;

      const barH = mobile ? 16 : 14;
      const barY = y + (mobile ? 6 : 4);
      el("rect", { x: pad.left, y: barY, width: cw, height: barH, fill: "#EAE2D3", rx: 1.5 }, g);
      const bw = (w.voidPct / 100) * cw;
      el("rect", {
        x: pad.left, y: barY, width: bw, height: barH, rx: 1.5,
        fill: isAct ? "#9E2A22" : (w.voidPct >= 90 ? "#2E4C59" : "#46413B")
      }, g);

      const val = el("text", {
        x: pad.left + bw + 6, y: y + (mobile ? 19 : 15),
        fill: isAct ? "#9E2A22" : "#46413B",
        "font-size": mobile ? "12" : "11.5", "font-weight": "600", class: "num"
      }, g);
      val.textContent = `${w.voidPct.toFixed(1)}%`;

      g.addEventListener("click", () => selectInspectWork(w.id));
    });

    wrap.innerHTML = "";
    wrap.appendChild(svg);
  }

  function renderCenterScatter() {
    const wrap = document.getElementById("centerScatterWrap");
    const tooltip = document.getElementById("scatterTooltip");
    const mobile = isMobile();
    const W = mobile ? 340 : 400, H = mobile ? 340 : 400, pad = mobile ? 34 : 42;
    const cw = W - pad * 2, ch = H - pad * 2;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "八大山人原作视觉重心二维散点图" });

    el("rect", { x: pad, y: pad, width: cw, height: ch, fill: "#F4EFE6", stroke: "rgba(24,23,21,0.24)" }, svg);
    [1 / 3, 2 / 3].forEach(f => {
      el("line", { x1: pad + cw * f, y1: pad, x2: pad + cw * f, y2: pad + ch, stroke: "rgba(24,23,21,0.1)", "stroke-dasharray": "3 3" }, svg);
      el("line", { x1: pad, y1: pad + ch * f, x2: pad + cw, y2: pad + ch * f, stroke: "rgba(24,23,21,0.1)", "stroke-dasharray": "3 3" }, svg);
    });
    el("circle", { cx: pad + cw * 0.5, cy: pad + ch * 0.5, r: mobile ? 30 : 34, fill: "rgba(24,23,21,0.05)", stroke: "rgba(24,23,21,0.22)", "stroke-dasharray": "3 3" }, svg);
    const midTxt = el("text", { x: pad + cw * 0.5, y: pad + ch * 0.5 + 4, "text-anchor": "middle", fill: "#726A5F", "font-size": mobile ? "11.5" : "10.5" }, svg);
    midTxt.textContent = "几何中心";

    const dirs = [
      [W / 2, pad - 10, "上重高悬（倒悬石 / 泼墨荷）"],
      [W / 2, H - 10, "下沉压底（孤禽 / 坡石）"],
    ];
    dirs.forEach(([x, y, txt]) => {
      const t = el("text", { x, y, "text-anchor": "middle", fill: "#6A6257", "font-size": mobile ? "12" : "11" }, svg);
      t.textContent = txt;
    });

    measuredWorks.forEach(w => {
      const x = pad + (w.cx / 100) * cw;
      const y = pad + (w.cy / 100) * ch;
      const isAct = w.id === activeInspectId;
      const r = isAct ? (mobile ? 9.5 : 8.5) : (mobile ? 6.5 : 5.5);

      if (isAct) {
        el("line", { x1: pad + cw * 0.5, y1: pad + ch * 0.5, x2: x, y2: y, stroke: "#9E2A22", "stroke-width": "1.6", "stroke-dasharray": "3 2" }, svg);
      }

      const dot = el("circle", {
        cx: x, cy: y, r,
        fill: isAct ? "#9E2A22" : "#181715",
        "fill-opacity": isAct ? "1" : "0.72",
        stroke: "#FAF7F1", "stroke-width": "1.8",
        style: "cursor:pointer;"
      }, svg);

      if (isAct || w.id === "fish_rock" || w.id === "solitary_bird" || w.id === "ink_lotus") {
        const lbl = el("text", {
          x: x + (w.cx > 62 ? -10 : 10), y: y + 4,
          "text-anchor": w.cx > 62 ? "end" : "start",
          fill: isAct ? "#9E2A22" : "#46413B",
          "font-size": isAct ? (mobile ? "12.5" : "11.5") : (mobile ? "11.5" : "10"),
          "font-weight": isAct ? "700" : "400"
        }, svg);
        lbl.textContent = w.title;
      }

      dot.addEventListener("mouseenter", () => {
        tooltip.innerHTML = `<strong>《${w.title}》</strong><div class="num" style="margin-top:3px;">重心 (${w.cx}%, ${w.cy}%) · 留白 ${w.voidPct}%</div>`;
        const box = wrap.getBoundingClientRect();
        tooltip.style.left = `${Math.min(Math.max(10, (x / W) * box.width - 70), box.width - 190)}px`;
        tooltip.style.top = `${Math.max(8, (y / H) * box.height - 56)}px`;
        tooltip.classList.add("visible");
      });
      dot.addEventListener("mouseleave", () => tooltip.classList.remove("visible"));
      dot.addEventListener("click", () => selectInspectWork(w.id));
    });

    const oldSvg = wrap.querySelector("svg");
    if (oldSvg) oldSvg.remove();
    wrap.insertBefore(svg, tooltip);
  }

  function renderCompositionOverlay(w) {
    const svg = document.getElementById("inspectorOverlay");
    svg.innerHTML = "";
    const ov = w.overlay;

    if (overlayLayers.thirds) {
      [33.3, 66.6].forEach(p => {
        el("line", { x1: p, y1: 0, x2: p, y2: 100, stroke: "rgba(250,247,241,0.75)", "stroke-width": "0.5", "stroke-dasharray": "1.6 1.6" }, svg);
        el("line", { x1: 0, y1: p, x2: 100, y2: p, stroke: "rgba(250,247,241,0.75)", "stroke-width": "0.5", "stroke-dasharray": "1.6 1.6" }, svg);
      });
    }

    if (overlayLayers.seal && ov.sealBox) {
      const [sx, sy, sw, sh] = ov.sealBox;
      el("rect", {
        x: sx, y: sy, width: sw, height: sh,
        fill: "rgba(158, 42, 34, 0.16)", stroke: "#9E2A22", "stroke-width": "0.7", "stroke-dasharray": "1.8 1.2"
      }, svg);
    }

    if (overlayLayers.tension && ov.tension) {
      ov.tension.forEach(([x1, y1, x2, y2]) => {
        el("line", { x1, y1, x2, y2, stroke: "#9E2A22", "stroke-width": "0.9", "stroke-dasharray": "2 1.2" }, svg);
        el("circle", { cx: x1, cy: y1, r: "1.4", fill: "#9E2A22" }, svg);
        el("circle", { cx: x2, cy: y2, r: "1.4", fill: "#9E2A22" }, svg);
      });
    }

    if (overlayLayers.center) {
      el("circle", { cx: w.cx, cy: w.cy, r: "4.2", fill: "none", stroke: "#2E4C59", "stroke-width": "0.8" }, svg);
      el("circle", { cx: w.cx, cy: w.cy, r: "1.8", fill: "#9E2A22", stroke: "#FAF7F1", "stroke-width": "0.6" }, svg);
      el("line", { x1: w.cx - 6, y1: w.cy, x2: w.cx + 6, y2: w.cy, stroke: "#2E4C59", "stroke-width": "0.5" }, svg);
      el("line", { x1: w.cx, y1: w.cy - 6, x2: w.cx, y2: w.cy + 6, stroke: "#2E4C59", "stroke-width": "0.5" }, svg);
    }
  }

  function selectInspectWork(id) {
    activeInspectId = id;
    const w = workById[id];
    document.getElementById("inspectorImg").src = w.file;
    document.getElementById("inspectorImg").alt = `《${w.title}》构图透视`;
    document.getElementById("inspectorImg").onclick = () => openLightbox(w.id);
    document.getElementById("inspectorZoomBtn").onclick = () => openLightbox(w.id);
    document.getElementById("inspectorTitle").textContent = `《${w.title}》`;
    document.getElementById("inspectorMeta").textContent = `${w.year} · ${w.format} · ${w.museum} · 构图法：${w.compositionType}`;
    document.getElementById("insVoidPct").textContent = `${w.voidPct.toFixed(1)}%`;
    document.getElementById("insInkPct").textContent = `${w.inkPct.toFixed(1)}%`;
    document.getElementById("insCenter").textContent = `(${w.cx}, ${w.cy})`;
    document.getElementById("inspectorNote").innerHTML = `<strong>构图解读：</strong>${w.overlay.note}。${w.analysis}`;

    renderCompositionOverlay(w);
    renderVoidBarChart();
    renderCenterScatter();
  }

  document.getElementById("overlayToggleList").addEventListener("click", e => {
    const btn = e.target.closest("button[data-layer]");
    if (!btn) return;
    const layer = btn.dataset.layer;
    overlayLayers[layer] = !overlayLayers[layer];
    btn.classList.toggle("on", overlayLayers[layer]);
    renderCompositionOverlay(workById[activeInspectId]);
  });

  selectInspectWork("two_chicks");

  // ========================================================================
  // 5. 五大奇险构图法几何蓝图 + 《鱼鸭图卷》互动手卷展柜
  // ========================================================================
  const blueprintSVGs = {
    overhang: `<svg viewBox="0 0 120 120" width="110" height="110">
      <path d="M 18 18 L 62 24 C 58 58, 42 74, 24 98 L 18 98 Z" fill="#181715" opacity="0.82"/>
      <ellipse cx="64" cy="96" rx="22" ry="12" fill="#46413B" opacity="0.7"/>
      <line x1="88" y1="12" x2="84" y2="108" stroke="#9E2A22" stroke-width="2" />
      <line x1="98" y1="22" x2="94" y2="108" stroke="#9E2A22" stroke-width="1.4" />
      <circle cx="46" cy="22" r="4" fill="#9E2A22"/>
    </svg>`,
    diagonal: `<svg viewBox="0 0 120 120" width="110" height="110">
      <path d="M 28 38 C 46 22, 78 24, 92 44 C 76 54, 48 52, 28 38 Z" fill="#181715" opacity="0.85"/>
      <line x1="72" y1="42" x2="54" y2="112" stroke="#181715" stroke-width="3" />
      <line x1="50" y1="54" x2="68" y2="112" stroke="#6A6257" stroke-width="1.8" />
      <line x1="20" y1="36" x2="102" y2="42" stroke="#9E2A22" stroke-width="1.2" stroke-dasharray="3 2"/>
    </svg>`,
    corner: `<svg viewBox="0 0 120 120" width="110" height="110">
      <rect x="14" y="12" width="92" height="96" fill="none" stroke="rgba(24,23,21,0.16)"/>
      <circle cx="66" cy="84" r="9" fill="#181715"/>
      <circle cx="48" cy="95" r="8" fill="#46413B"/>
      <rect x="78" y="18" width="18" height="22" fill="rgba(158,42,34,0.22)" stroke="#9E2A22" stroke-width="1"/>
      <line x1="56" y1="88" x2="84" y2="28" stroke="#9E2A22" stroke-width="1.2" stroke-dasharray="3 2"/>
    </svg>`,
    empty_pavilion: `<svg viewBox="0 0 120 120" width="110" height="110">
      <path d="M 62 16 L 106 16 L 106 96 L 68 96 C 66 64, 58 40, 62 16 Z" fill="rgba(24,23,21,0.22)" stroke="#181715" stroke-width="1.5"/>
      <polygon points="44,72 62,72 53,62" fill="none" stroke="#9E2A22" stroke-width="2"/>
      <line x1="47" y1="72" x2="47" y2="82" stroke="#9E2A22" stroke-width="1.6"/>
      <line x1="59" y1="72" x2="59" y2="82" stroke="#9E2A22" stroke-width="1.6"/>
      <line x1="16" y1="54" x2="56" y2="54" stroke="#2E4C59" stroke-width="1.2" stroke-dasharray="4 3"/>
    </svg>`,
    suspension: `<svg viewBox="0 0 120 120" width="110" height="110">
      <path d="M 74 28 C 94 58, 76 90, 44 88 C 34 86, 34 74, 46 66" fill="none" stroke="#181715" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="42" cy="80" r="2.2" fill="#9E2A22"/>
      <circle cx="52" cy="82" r="2.2" fill="#9E2A22"/>
      <path d="M 22 24 C 30 34, 24 44, 22 50" fill="none" stroke="#9E2A22" stroke-width="1.6"/>
    </svg>`
  };

  function renderCompositionBlueprints() {
    const row = document.getElementById("compBlueprintRow");
    row.innerHTML = "";
    compositions.forEach(c => {
      const w = workById[c.workId];
      const item = document.createElement("article");
      item.className = "comp-item";
      item.title = `点击在上方透视或鉴赏《${w.title}》`;
      item.innerHTML = `
        <div class="comp-item-head">
          <h3>${c.name}</h3>
        </div>
        <div style="font-size:11.5px; color:var(--cinnabar); margin-top:-6px;">${c.tag}</div>
        <div class="comp-svg-box">${blueprintSVGs[c.id]}</div>
        <p>${c.desc}</p>
        <div class="comp-thumb-pair">
          <img src="${w.file}" alt="《${w.title}》" />
          <div>
            <div style="font-size:12.5px; font-weight:700; color:var(--ink);">《${w.title}》</div>
            <div style="font-size:11px; color:var(--ink-muted); margin-top:2px;">${c.formula}</div>
          </div>
        </div>
      `;
      item.addEventListener("click", () => openLightbox(w.id));
      row.appendChild(item);
    });
  }
  renderCompositionBlueprints();

  // 《鱼鸭图卷》互动手卷展柜 + 90点实测墨韵波形同步
  function initHandscrollTheatre() {
    const viewport = document.getElementById("scrollViewport");
    const waveWrap = document.getElementById("scrollWaveSvgWrap");
    const stopsBox = document.getElementById("scrollStops");
    const descEl = document.getElementById("scrollStopDesc");
    const readout = document.getElementById("scrollPosReadout");

    const W = 1120, H = 96;
    const BASE_Y = H - 10;
    const TOP_Y = 26;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, style: "cursor:pointer; touch-action:none;", role: "img", "aria-label": "《鱼鸭图卷》实测墨韵疏密波形" });
    const pts = handscroll.waveLtoR.map((v, i) => [
      ((i + 0.5) / handscroll.waveLtoR.length) * W,
      BASE_Y - (v / 100) * (BASE_Y - TOP_Y - 4)
    ]);
    const lineD = smoothPath(pts);
    const areaD = `${lineD} L ${W} ${BASE_Y} L 0 ${BASE_Y} Z`;
    el("path", { d: areaD, fill: "rgba(239, 233, 221, 0.16)" }, svg);
    el("path", { d: lineD, fill: "none", stroke: "#EFE9DD", "stroke-width": "1.6" }, svg);

    // 当前视窗滑块框（置于节点标签下方，避免遮挡文字点击）
    const viewBracket = el("rect", {
      x: W - 160, y: 20, width: 160, height: BASE_Y - 18,
      fill: "rgba(184, 58, 46, 0.22)", stroke: "#D95B4E", "stroke-width": "1.6", rx: 2
    }, svg);

    // 标出 5 个观画节点（与长卷实际位置 1:1 严格对齐）
    const stopMarkers = new Map();
    handscroll.stops.forEach(s => {
      const x = (s.pos / 100) * W;
      const g = el("g", { class: "wave-stop", "data-stop": s.id, style: "cursor:pointer;" }, svg);
      const line = el("line", { x1: x, y1: 20, x2: x, y2: BASE_Y, stroke: "rgba(217, 91, 78, 0.55)", "stroke-dasharray": "2 2" }, g);
      const dot = el("circle", { cx: x, cy: 20, r: 3.5, fill: "#C94A3E" }, g);
      let anchor = "middle";
      let tx = x;
      if (s.pos <= 10) { anchor = "start"; tx = Math.max(4, x - 6); }
      else if (s.pos >= 88) { anchor = "end"; tx = Math.min(W - 4, x + 6); }
      const label = el("text", {
        x: tx, y: 12,
        "text-anchor": anchor,
        fill: "#CFC7BA",
        "font-size": "11.5",
        "font-family": "var(--font-serif)"
      }, g);
      label.textContent = s.short || s.label;
      g.addEventListener("click", e => {
        e.stopPropagation();
        scrollToPercent(s.pos);
      });
      stopMarkers.set(s.id, { g, line, dot, label });
    });

    waveWrap.innerHTML = "";
    waveWrap.appendChild(svg);

    function syncBracket() {
      const scrollW = Math.max(1, viewport.scrollWidth);
      const clientW = viewport.clientWidth;
      const maxScroll = Math.max(1, scrollW - clientW);
      const ratio = Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll));

      const rawBw = (clientW / scrollW) * W;
      const bw = Math.min(W, Math.max(46, rawBw));
      const bx = rawBw >= 46
        ? (viewport.scrollLeft / scrollW) * W
        : ratio * (W - bw);
      viewBracket.setAttribute("width", bw.toFixed(1));
      viewBracket.setAttribute("x", Math.min(W - bw, Math.max(0, bx)).toFixed(1));

      // 视窗中心在全卷自左起的精确百分比，首尾两端优先锁死对应端点
      const pctFromLeft = ((viewport.scrollLeft + clientW * 0.5) / scrollW) * 100;
      let nearest = handscroll.stops[handscroll.stops.length - 1];
      if (ratio >= 0.985) {
        nearest = handscroll.stops[handscroll.stops.length - 1];
      } else if (ratio <= 0.015) {
        nearest = handscroll.stops[0];
      } else {
        let minDist = 999;
        handscroll.stops.forEach(s => {
          const d = Math.abs(s.pos - pctFromLeft);
          if (d < minDist) { minDist = d; nearest = s; }
        });
      }

      const unrollPct = Math.round((1 - ratio) * 100);
      readout.textContent = `当前展卷：${nearest.label}（自右展卷 ${unrollPct}%）`;
      descEl.textContent = nearest.desc;
      Array.from(stopsBox.children).forEach(b => b.classList.toggle("active", b.dataset.stop === nearest.id));
      stopMarkers.forEach((m, id) => {
        const active = id === nearest.id;
        m.dot.setAttribute("r", active ? "4.8" : "3.5");
        m.dot.setAttribute("fill", active ? "#F26B5E" : "#B8473D");
        m.line.setAttribute("stroke", active ? "rgba(242, 107, 94, 0.95)" : "rgba(217, 91, 78, 0.45)");
        m.label.setAttribute("fill", active ? "#FAF7F1" : "#B8B0A3");
        m.label.setAttribute("font-weight", active ? "700" : "400");
      });
    }

    function scrollToPercent(posPct, instant = false) {
      const scrollW = viewport.scrollWidth;
      const clientW = viewport.clientWidth;
      const maxScroll = Math.max(0, scrollW - clientW);
      let target;
      if (posPct <= 5) target = 0;
      else if (posPct >= 92) target = maxScroll;
      else target = (posPct / 100) * scrollW - clientW * 0.5;
      const clamped = Math.min(maxScroll, Math.max(0, target));
      if (instant) {
        viewport.scrollLeft = clamped;
      } else {
        viewport.scrollTo({ left: clamped, behavior: "smooth" });
      }
    }

    // 渲染 5 个快速跳卷按钮（自左至右与上方画卷、波形节点空间顺序严格一致）
    stopsBox.innerHTML = "";
    handscroll.stops.forEach(s => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "scroll-stop-btn";
      btn.dataset.stop = s.id;
      btn.textContent = s.label;
      btn.addEventListener("click", () => scrollToPercent(s.pos));
      stopsBox.appendChild(btn);
    });

    // 点击或拖动波形瞬移 / 连续展卷
    let waveDragging = false;
    function scrubWave(clientX, instant) {
      const r = svg.getBoundingClientRect();
      const pct = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
      scrollToPercent(pct, instant);
    }
    svg.addEventListener("pointerdown", e => {
      if (e.target.closest && e.target.closest(".wave-stop")) return;
      waveDragging = true;
      svg.setPointerCapture(e.pointerId);
      scrubWave(e.clientX, true);
    });
    svg.addEventListener("pointermove", e => {
      if (!waveDragging) return;
      scrubWave(e.clientX, true);
    });
    svg.addEventListener("pointerup", () => { waveDragging = false; });
    svg.addEventListener("pointercancel", () => { waveDragging = false; });

    // 鼠标拖拽展卷
    let isDown = false, startX = 0, startLeft = 0;
    viewport.addEventListener("mousedown", e => {
      isDown = true;
      startX = e.pageX;
      startLeft = viewport.scrollLeft;
    });
    window.addEventListener("mouseup", () => { isDown = false; });
    viewport.addEventListener("mousemove", e => {
      if (!isDown) return;
      e.preventDefault();
      viewport.scrollLeft = startLeft - (e.pageX - startX) * 1.35;
    });

    viewport.addEventListener("scroll", syncBracket, { passive: true });

    // 等长卷图片加载后默认滚到最右侧（传统卷首启卷！）
    const scrollImg = document.getElementById("scrollImg");
    const initRight = () => {
      viewport.scrollLeft = viewport.scrollWidth;
      syncBracket();
    };
    if (scrollImg.complete && scrollImg.naturalWidth > 0) {
      setTimeout(initRight, 60);
    } else {
      scrollImg.addEventListener("load", initRight);
    }
    window.addEventListener("resize", syncBracket);
  }
  initHandscrollTheatre();

  // ========================================================================
  // 6. 多维艺术风格六轴雷达图 + 中锋笔法图解 + 墨分五色
  // ========================================================================
  const activeRadarKeys = new Set(["bada_peak", "bada_late", "shitao"]);

  function renderRadarControls() {
    const box = document.getElementById("radarToggleList");
    box.innerHTML = "";
    Object.entries(radar.profiles).forEach(([k, p]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const on = activeRadarKeys.has(k);
      btn.className = "toggle-chip" + (on ? " on" : "");
      if (on) {
        btn.style.backgroundColor = p.color;
        btn.style.borderColor = p.color;
      }
      btn.innerHTML = `<span style="width:8px;height:8px;border-radius:50%;background:${on ? '#FAF7F1' : p.color};display:inline-block;"></span>${p.name}`;
      btn.addEventListener("click", () => {
        if (activeRadarKeys.has(k)) {
          if (activeRadarKeys.size > 1) activeRadarKeys.delete(k);
        } else {
          if (activeRadarKeys.size >= 3) {
            const first = activeRadarKeys.values().next().value;
            activeRadarKeys.delete(first);
          }
          activeRadarKeys.add(k);
        }
        renderRadarControls();
        renderRadarChart();
      });
      box.appendChild(btn);
    });
  }

  function renderRadarChart() {
    const wrap = document.getElementById("radarSvgWrap");
    const mobile = isMobile();
    const W = mobile ? 360 : 500, H = mobile ? 326 : 410;
    const cx = W / 2, cy = H / 2, R = mobile ? 106 : 148;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "八大山人多维风格雷达图" });
    const n = radar.axes.length;

    [0.2, 0.4, 0.6, 0.8, 1.0].forEach(lvl => {
      const pts = [];
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
        pts.push(`${(cx + Math.cos(ang) * R * lvl).toFixed(1)},${(cy + Math.sin(ang) * R * lvl).toFixed(1)}`);
      }
      el("polygon", {
        points: pts.join(" "),
        fill: lvl === 1 ? "rgba(24,23,21,0.025)" : "none",
        stroke: "rgba(24,23,21,0.14)",
        "stroke-dasharray": lvl === 1 ? "none" : "3 3"
      }, svg);
    });

    radar.axes.forEach((ax, i) => {
      const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
      const x2 = cx + Math.cos(ang) * R;
      const y2 = cy + Math.sin(ang) * R;
      el("line", { x1: cx, y1: cy, x2, y2, stroke: "rgba(24,23,21,0.14)" }, svg);
      const lx = cx + Math.cos(ang) * (R + (mobile ? 32 : 26));
      const ly = cy + Math.sin(ang) * (R + (mobile ? 22 : 20));
      const t = el("text", {
        x: lx, y: ly + 4, "text-anchor": "middle",
        fill: "#181715", "font-size": mobile ? "13.5" : "13", "font-weight": "700"
      }, svg);
      t.textContent = ax;
    });

    Array.from(activeRadarKeys).forEach(k => {
      const p = radar.profiles[k];
      const pts = p.values.map((v, i) => {
        const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
        const r = (v / 100) * R;
        return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r];
      });
      el("polygon", {
        points: pts.map(pt => `${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(" "),
        fill: p.color, "fill-opacity": "0.14",
        stroke: p.color, "stroke-width": "2.4"
      }, svg);
      pts.forEach(([x, y]) => {
        el("circle", { cx: x, cy: y, r: 3.6, fill: "#FAF7F1", stroke: p.color, "stroke-width": "2" }, svg);
      });
    });

    wrap.innerHTML = "";
    wrap.appendChild(svg);
  }
  renderRadarControls();
  renderRadarChart();

  function renderBrushPhysicsSVG() {
    const leftBox = `
      <rect x="0" y="0" width="274" height="126" fill="#F4EFE6" stroke="rgba(24,23,21,0.12)" />
      <text x="16" y="26" font-size="13" font-weight="700" fill="#6A6257">一般侧锋行笔 · 露圭浮华</text>
      <path d="M 28 70 L 126 50 L 242 76" fill="none" stroke="#8A8276" stroke-width="11" stroke-linejoin="miter" />
      <path d="M 28 70 L 126 50 L 242 76" fill="none" stroke="#FAF7F1" stroke-width="1.2" stroke-dasharray="3 3" />
      <text x="16" y="110" font-size="11.5" fill="#6A6257">笔锋偏于一侧，转折棱角外露，线条单薄</text>
    `;
    const rightBox = `
      <rect x="0" y="0" width="274" height="126" fill="#F4EFE6" stroke="rgba(158,42,34,0.34)" />
      <text x="16" y="26" font-size="13" font-weight="700" fill="#9E2A22">八大秃笔中锋 · 篆籀圆浑</text>
      <path d="M 28 74 C 80 48, 152 50, 244 72" fill="none" stroke="#181715" stroke-width="12" stroke-linecap="round" />
      <path d="M 28 74 C 80 48, 152 50, 244 72" fill="none" stroke="#9E2A22" stroke-width="1.8" stroke-dasharray="4 3" />
      <circle cx="28" cy="74" r="3.5" fill="#9E2A22" />
      <circle cx="244" cy="72" r="3.5" fill="#9E2A22" />
      <text x="16" y="110" font-size="11.5" fill="#181715">逆入藏锋、锋居画中、去尽圭角，如折钗股</text>
    `;
    if (isMobile()) {
      document.getElementById("brushPhysicsWrap").innerHTML = `
        <svg viewBox="0 0 286 270" role="img" aria-label="侧锋露圭与八大中锋篆籀笔法对比">
          <g transform="translate(6, 4)">${leftBox}</g>
          <g transform="translate(6, 140)">${rightBox}</g>
        </svg>
      `;
    } else {
      document.getElementById("brushPhysicsWrap").innerHTML = `
        <svg viewBox="0 0 568 142" role="img" aria-label="侧锋露圭与八大中锋篆籀笔法对比">
          <g transform="translate(4, 8)">${leftBox}</g>
          <g transform="translate(290, 8)">${rightBox}</g>
        </svg>
      `;
    }
  }
  renderBrushPhysicsSVG();

  // 墨分五色交互色板
  let activeInkIdx = 0;
  function renderInkSpectrum() {
    const box = document.getElementById("inkSpectrum");
    box.innerHTML = "";
    inkTones.forEach((t, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ink-swatch" + (i === activeInkIdx ? " active" : "");
      btn.innerHTML = `
        <span class="ink-blob" style="background:${t.hex}; display:block;"></span>
        <span class="ink-swatch-name">${t.name}</span>
        <span class="ink-swatch-ratio">${t.ratio}</span>
      `;
      btn.addEventListener("click", () => {
        activeInkIdx = i;
        renderInkSpectrum();
      });
      box.appendChild(btn);
    });
    const cur = inkTones[activeInkIdx];
    document.getElementById("inkDetailCaption").innerHTML = `<strong style="color:var(--ink);">${cur.name}（${cur.ratio}）：</strong>${cur.usage}`;
  }
  renderInkSpectrum();

  // 书法真迹点击打开鉴赏室
  document.querySelectorAll(".calli-plate").forEach(fig => {
    fig.addEventListener("click", () => openLightbox(fig.dataset.work));
  });

  // ========================================================================
  // 7. 画史承传星图 + 清初四僧矩阵 + 题材环形图 + 全球馆藏柱状图
  // ========================================================================
  let activeLineageId = "bada";
  const nodeById = Object.fromEntries(lineage.nodes.map(n => [n.id, n]));

  function renderLineageGraph() {
    const wrap = document.getElementById("lineageSvgWrap");
    const W = 760, H = 400;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "八大山人画史承传星图" });

    // 三层水平隐形标尺带
    const bands = [
      { y: 12, h: 98, label: "上承 · 宋元明宗师" },
      { y: 146, h: 108, label: "并峙 · 清初四僧" },
      { y: 290, h: 98, label: "下启 · 三百年写意余韵" }
    ];
    bands.forEach(b => {
      el("rect", { x: 8, y: b.y, width: W - 16, height: b.h, rx: 3, fill: "rgba(24,23,21,0.025)", stroke: "rgba(24,23,21,0.07)" }, svg);
      const t = el("text", { x: 18, y: b.y + 18, fill: "#726A5F", "font-size": "11" }, svg);
      t.textContent = b.label;
    });

    const connectedSet = new Set([activeLineageId]);
    lineage.edges.forEach(([a, b]) => {
      if (a === activeLineageId) connectedSet.add(b);
      if (b === activeLineageId) connectedSet.add(a);
    });

    // 连线
    lineage.edges.forEach(([a, b]) => {
      const na = nodeById[a], nb = nodeById[b];
      const x1 = (na.x / 100) * W, y1 = (na.y / 100) * H;
      const x2 = (nb.x / 100) * W, y2 = (nb.y / 100) * H;
      const isHot = a === activeLineageId || b === activeLineageId;
      const cyMid = (y1 + y2) / 2;
      el("path", {
        d: `M ${x1} ${y1} C ${x1} ${cyMid}, ${x2} ${cyMid}, ${x2} ${y2}`,
        fill: "none",
        stroke: isHot ? "#9E2A22" : "rgba(24,23,21,0.16)",
        "stroke-width": isHot ? "2.2" : "1.1",
        opacity: isHot ? "0.9" : "0.55"
      }, svg);
    });

    // 节点
    lineage.nodes.forEach(n => {
      const x = (n.x / 100) * W;
      const y = (n.y / 100) * H;
      const isAct = n.id === activeLineageId;
      const isConn = connectedSet.has(n.id);
      const fill = n.main ? "#9E2A22" : (n.tier === 0 ? "#2E4C59" : "#967346");

      const g = el("g", { style: "cursor:pointer;", opacity: isConn ? "1" : "0.42" }, svg);
      if (isAct || n.main) {
        el("circle", { cx: x, cy: y, r: n.main ? 24 : 18, fill, "fill-opacity": "0.14" }, g);
      }
      el("circle", {
        cx: x, cy: y, r: n.main ? 14 : (isAct ? 11 : 8.5),
        fill: isAct ? "#9E2A22" : fill,
        stroke: "#FAF7F1", "stroke-width": "2.2"
      }, g);

      const lbl = el("text", {
        x: n.main ? x + 22 : x,
        y: n.main ? y + 5 : y + 25,
        "text-anchor": n.main ? "start" : "middle",
        fill: isAct ? "#9E2A22" : "#181715",
        "font-size": n.main ? "14.5" : "12",
        "font-weight": (n.main || isAct) ? "700" : "600",
        style: "paint-order: stroke; stroke: #FAF7F1; stroke-width: 5px; stroke-linejoin: round;"
      }, g);
      lbl.textContent = n.name;

      g.addEventListener("click", () => {
        activeLineageId = n.id;
        renderLineageGraph();
      });
    });

    wrap.innerHTML = "";
    wrap.appendChild(svg);

    // 更新侧栏解读
    const cur = nodeById[activeLineageId];
    document.getElementById("linName").textContent = cur.name;
    document.getElementById("linEra").textContent = `${cur.era} · ${cur.role}`;
    document.getElementById("linDesc").textContent = cur.desc;
    const links = Array.from(connectedSet).filter(id => id !== activeLineageId).map(id => nodeById[id].name);
    document.getElementById("linConnections").textContent = links.join("  /  ");
  }
  renderLineageGraph();

  // 清初四僧对比表（含移动端 data-label 卡片字段名）
  document.getElementById("fourMonksBody").innerHTML = fourMonks.map(m => `
    <tr class="${m.highlight ? 'is-bada' : ''}">
      <td data-label="清初四僧">${m.name}</td>
      <td data-label="身世背景">${m.identity}</td>
      <td data-label="核心气象">${m.keyword}</td>
      <td data-label="笔墨标志">${m.brush}</td>
      <td data-label="空间策略">${m.space}</td>
      <td data-label="代表巨制">${m.masterwork}</td>
    </tr>
  `).join("");

  // 题材分布环形图（移动端竖排：上环下图例，字号清晰）
  function renderGenreDonut() {
    const wrap = document.getElementById("genreDonutWrap");
    const mobile = isMobile();
    const W = mobile ? 340 : 460;
    const H = mobile ? 436 : 260;
    const cx = mobile ? 170 : 120;
    const cy = mobile ? 106 : 130;
    const R = 90, rIn = 52;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "八大山人传世题材分布环形图" });

    let startAng = -Math.PI / 2;
    genreDistribution.forEach((g, idx) => {
      const slice = (g.pct / 100) * Math.PI * 2;
      const endAng = startAng + slice;
      const x1 = cx + Math.cos(startAng) * R, y1 = cy + Math.sin(startAng) * R;
      const x2 = cx + Math.cos(endAng) * R, y2 = cy + Math.sin(endAng) * R;
      const ix1 = cx + Math.cos(endAng) * rIn, iy1 = cy + Math.sin(endAng) * rIn;
      const ix2 = cx + Math.cos(startAng) * rIn, iy2 = cy + Math.sin(startAng) * rIn;
      const large = slice > Math.PI ? 1 : 0;

      const d = `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} L ${ix1} ${iy1} A ${rIn} ${rIn} 0 ${large} 0 ${ix2} ${iy2} Z`;
      el("path", { d, fill: g.color, stroke: "#FAF7F1", "stroke-width": "2" }, svg);
      startAng = endAng;

      if (mobile) {
        const ly = 228 + idx * 42;
        el("rect", { x: 8, y: ly - 11, width: 13, height: 13, rx: 2, fill: g.color }, svg);
        const t1 = el("text", { x: 28, y: ly, fill: "#181715", "font-size": "13.5", "font-weight": "600" }, svg);
        t1.textContent = g.name.split("（")[0];
        const t2 = el("text", { x: W - 8, y: ly, "text-anchor": "end", fill: "#9E2A22", "font-size": "14", "font-weight": "700", class: "num" }, svg);
        t2.textContent = `${g.pct}%`;
        if (g.name.includes("（")) {
          const sub = el("text", { x: 28, y: ly + 17, fill: "#726A5F", "font-size": "11.5" }, svg);
          sub.textContent = g.name.split("（")[1].replace("）", "");
        }
      } else {
        const ly = 44 + idx * 42;
        el("rect", { x: 242, y: ly - 10, width: 12, height: 12, rx: 1.5, fill: g.color }, svg);
        const t1 = el("text", { x: 262, y: ly, fill: "#181715", "font-size": "12.5", "font-weight": "600" }, svg);
        t1.textContent = g.name.split("（")[0];
        const t2 = el("text", { x: 452, y: ly, "text-anchor": "end", fill: "#9E2A22", "font-size": "13", "font-weight": "700", class: "num" }, svg);
        t2.textContent = `${g.pct}%`;
        if (g.name.includes("（")) {
          const sub = el("text", { x: 262, y: ly + 15, fill: "#726A5F", "font-size": "10.5" }, svg);
          sub.textContent = g.name.split("（")[1].replace("）", "");
        }
      }
    });

    const c1 = el("text", { x: cx, y: cy - 2, "text-anchor": "middle", fill: "#181715", "font-size": "19", "font-weight": "700", class: "num" }, svg);
    c1.textContent = "58%";
    const c2 = el("text", { x: cx, y: cy + 16, "text-anchor": "middle", fill: "#6A6257", "font-size": "11.5" }, svg);
    c2.textContent = "花鸟鱼鸭荷石";

    wrap.innerHTML = "";
    wrap.appendChild(svg);
  }
  renderGenreDonut();

  // 全球博物馆藏品横条图（移动端双行完整展示馆名，不再截断或缩小）
  function renderMuseumBars() {
    const wrap = document.getElementById("museumBarWrap");
    const mobile = isMobile();
    const maxVal = 100;
    let svg;

    if (mobile) {
      const W = 340, rowH = 54, padX = 6;
      const H = museumCollections.length * rowH + 8;
      const cw = W - padX * 2;
      svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "八大山人全球核心博物馆藏品分布" });

      museumCollections.forEach((m, i) => {
        const y = 6 + i * rowH;
        const fill = m.region === "中国" ? "#9E2A22" : (m.region === "美国" ? "#2E4C59" : "#967346");
        const t = el("text", { x: padX, y: y + 14, fill: "#181715", "font-size": "13", "font-weight": "600" }, svg);
        t.textContent = m.name;

        const v = el("text", { x: W - padX, y: y + 14, "text-anchor": "end", fill, "font-size": "13", "font-weight": "700", class: "num" }, svg);
        v.textContent = `~${m.count} 件`;

        el("rect", { x: padX, y: y + 23, width: cw, height: 15, fill: "#EAE2D3", rx: 2 }, svg);
        el("rect", { x: padX, y: y + 23, width: (m.count / maxVal) * cw, height: 15, fill, rx: 2 }, svg);
      });
    } else {
      const W = 540, rowH = 38, pad = { top: 8, right: 54, bottom: 10, left: 178 };
      const H = pad.top + museumCollections.length * rowH + pad.bottom;
      const cw = W - pad.left - pad.right;
      svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "八大山人全球核心博物馆藏品分布" });

      museumCollections.forEach((m, i) => {
        const y = pad.top + i * rowH;
        const t = el("text", { x: pad.left - 10, y: y + 14, "text-anchor": "end", fill: "#181715", "font-size": "12", "font-weight": "600" }, svg);
        t.textContent = m.name.length > 13 ? m.name.slice(0, 13) + "…" : m.name;

        const sub = el("text", { x: pad.left - 10, y: y + 28, "text-anchor": "end", fill: "#726A5F", "font-size": "10.5" }, svg);
        sub.textContent = m.region;

        el("rect", { x: pad.left, y: y + 6, width: cw, height: 15, fill: "#EAE2D3", rx: 1.5 }, svg);
        const bw = (m.count / maxVal) * cw;
        el("rect", {
          x: pad.left, y: y + 6, width: bw, height: 15, rx: 1.5,
          fill: m.region === "中国" ? "#9E2A22" : (m.region === "美国" ? "#2E4C59" : "#967346")
        }, svg);

        const v = el("text", { x: pad.left + bw + 8, y: y + 18, fill: "#181715", "font-size": "12", "font-weight": "700", class: "num" }, svg);
        v.textContent = `~${m.count}`;
      });
    }

    wrap.innerHTML = "";
    wrap.appendChild(svg);
  }
  renderMuseumBars();

  // 响应屏幕尺寸变化（横竖屏或窗口缩放越过 720px 断点时重绘移动端原生图表）
  let lastMobileState = isMobile();
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const nowMobile = isMobile();
      if (nowMobile !== lastMobileState) {
        lastMobileState = nowMobile;
        renderMonikerFlow();
        renderEyeAnatomySVG(activeAnatomyView);
        renderVoidBarChart();
        renderCenterScatter();
        renderRadarChart();
        renderBrushPhysicsSVG();
        renderGenreDonut();
        renderMuseumBars();
      }
    }, 150);
  });

  // ========================================================================
  // 8. 真迹全卷画廊（保留原比例）与高清博物馆鉴赏室 Lightbox
  // ========================================================================
  let activeGalleryCat = "all";

  function renderGallery() {
    const box = document.getElementById("galleryMasonry");
    const list = activeGalleryCat === "all" ? works : works.filter(w => w.category === activeGalleryCat);
    box.innerHTML = "";
    list.forEach(w => {
      const fig = document.createElement("figure");
      fig.className = "gallery-plate";
      fig.innerHTML = `
        <div class="gallery-plate-img">
          <img src="${w.file}" alt="八大山人《${w.title}》" loading="lazy" />
        </div>
        <figcaption class="gallery-plate-foot">
          <div class="gallery-plate-title">
            <strong>《${w.title}》</strong>
            <span>留白 ${w.voidPct}%</span>
          </div>
          <div class="gallery-plate-meta">${w.year} · ${w.museum}</div>
        </figcaption>
      `;
      fig.addEventListener("click", () => openLightbox(w.id));
      box.appendChild(fig);
    });
  }

  document.getElementById("galleryFilters").addEventListener("click", e => {
    const btn = e.target.closest("button[data-cat]");
    if (!btn) return;
    activeGalleryCat = btn.dataset.cat;
    document.querySelectorAll("#galleryFilters button").forEach(b => b.classList.remove("active", "cinnabar"));
    btn.classList.add("active", "cinnabar");
    renderGallery();
  });
  renderGallery();

  // Lightbox 控制
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  let lbIndex = 0;

  function openLightbox(workId) {
    lbIndex = Math.max(0, works.findIndex(w => w.id === workId));
    populateLightbox();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lb.classList.remove("open");
    lbImg.classList.remove("zoomed");
    document.body.style.overflow = "";
  }

  function populateLightbox() {
    const w = works[lbIndex];
    lbImg.classList.remove("zoomed");
    lbImg.src = w.file;
    lbImg.alt = `八大山人《${w.title}》高清真迹`;
    document.getElementById("lbTitle").textContent = `《${w.title}》`;
    document.getElementById("lbEnTitle").textContent = w.enTitle;
    document.getElementById("lbYear").textContent = `${w.year}（${w.age}）`;
    document.getElementById("lbFormat").textContent = w.format;
    document.getElementById("lbMuseum").textContent = w.museum;
    document.getElementById("lbVoid").textContent = `留白 ${w.voidPct}% · 着墨 ${w.inkPct}% · 重心 (${w.cx}%, ${w.cy}%)`;
    document.getElementById("lbSig").textContent = w.signature;
    document.getElementById("lbInscription").textContent = w.inscription;
    document.getElementById("lbAnalysis").textContent = w.analysis;
    document.getElementById("lbZoomToggle").textContent = "放大细察";
  }

  function toggleLbZoom() {
    const zoomed = lbImg.classList.toggle("zoomed");
    document.getElementById("lbZoomToggle").textContent = zoomed ? "还原全幅" : "放大细察";
  }

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
  lbImg.addEventListener("click", toggleLbZoom);
  document.getElementById("lbZoomToggle").addEventListener("click", toggleLbZoom);
  document.getElementById("lbPrev").addEventListener("click", () => {
    lbIndex = (lbIndex - 1 + works.length) % works.length;
    populateLightbox();
  });
  document.getElementById("lbNext").addEventListener("click", () => {
    lbIndex = (lbIndex + 1) % works.length;
    populateLightbox();
  });

  window.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") { lbIndex = (lbIndex - 1 + works.length) % works.length; populateLightbox(); }
    if (e.key === "ArrowRight") { lbIndex = (lbIndex + 1) % works.length; populateLightbox(); }
  });
})();
