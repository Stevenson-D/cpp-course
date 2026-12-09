
/* ==========================================================
   C++ 通关计划 · 应用逻辑（无依赖、可直接 file:// 打开）
   ========================================================== */
(function () {
  "use strict";

  const COURSE = window.COURSE;
  const EXTRA = window.EXTRA;
  const view = document.getElementById("view");
  const sidebar = document.getElementById("sidebar");
  const crumb = document.getElementById("crumb");
  const scrim = document.getElementById("scrim");

  const STORE_KEY = "cpp-course-v1";
  let store = { done: [], theme: "light", quizBest: 0, wrong: {}, history: [] };
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) store = Object.assign(store, JSON.parse(raw));
  } catch (e) { /* 忽略存储异常 */ }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {}
  }
  const isDone = (id) => store.done.includes(id);
  const wrongKey = (kind, idx) => kind + ":" + idx;
  function markWrong(kind, idx) { store.wrong[wrongKey(kind, idx)] = Date.now(); save(); }
  function clearWrong(kind, idx) { delete store.wrong[wrongKey(kind, idx)]; save(); }
  const totalLessons = COURSE.lessons.length;
  const doneCount = () => COURSE.lessons.filter((l) => isDone(l.id)).length;

  /* ---------------- 工具函数 ---------------- */
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  /* 用于 HTML 属性值：额外转义双引号，否则 JSON 里的引号会截断属性 */
  const attr = (s) => esc(s).replace(/"/g, "&quot;");

  /* 轻量行内格式：**粗体** 与 `代码` */
  const fmt = (s) =>
    String(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");

  const KW = new Set("return if else for while do switch case default break continue class struct public private protected virtual override new delete nullptr true false const static friend using namespace template typename this operator explicit inline sizeof try catch throw typedef enum goto extern volatile unsigned signed short long float register auto constexpr decltype".split(" "));
  const TYPES = new Set("int double char void bool string vector map set size_t ostream istream".split(" "));
  const STD = new Set("std cout cin cerr endl ifstream ofstream fstream getline sort reverse greater push_back size length substr find stoi to_string setw setprecision setfill fixed ios npos begin end iterator first second insert count clear front back c_str data int64_t".split(" "));

  const TOKEN_RE = /#\s*include\s*[<"][^>"\n]*[>"]|\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|[A-Za-z_]\w*/g;

  function highlight(src) {
    let out = "";
    let last = 0;
    let m;
    TOKEN_RE.lastIndex = 0;
    while ((m = TOKEN_RE.exec(src)) !== null) {
      if (m.index > last) out += esc(src.slice(last, m.index));
      const t = m[0];
      let cls = "";
      if (t.startsWith("#")) cls = "tok-pre";
      else if (t.startsWith("//") || t.startsWith("/*")) cls = "tok-com";
      else if (t.startsWith('"') || t.startsWith("'")) cls = "tok-str";
      else if (/^\d/.test(t)) cls = "tok-num";
      else {
        if (KW.has(t)) cls = "tok-kw";
        else if (TYPES.has(t)) cls = "tok-type";
        else if (STD.has(t)) cls = "tok-std";
        else {
          const rest = src.slice(TOKEN_RE.lastIndex);
          if (/^\s*\(/.test(rest)) cls = "tok-fn";
        }
      }
      out += cls ? `<span class="${cls}">${esc(t)}</span>` : esc(t);
      last = TOKEN_RE.lastIndex;
    }
    out += esc(src.slice(last));
    return out;
  }

  function codeBlock(name, code) {
    return `<div class="code">
      <div class="code-bar">
        <span class="dots"><i></i><i></i><i></i></span>
        <span class="fname">${esc(name || "main.cpp")}</span>
        <button class="copy" type="button">复制</button>
      </div>
      <pre><code>${highlight(code || "")}</code></pre>
    </div>`;
  }

  const callout = (type, icon, html) => `<div class="callout ${type}"><span class="ico">${icon}</span><div>${html}</div></div>`;

  const badge = (t, cls) => `<span class="badge ${cls || ""}">${t}</span>`;

  /* ---------------- 侧边栏 ---------------- */
  function stageOf(lesson) { return COURSE.stages.find((s) => s.id === lesson.stage); }

  function renderSidebar() {
    const pct = Math.round((doneCount() / totalLessons) * 100);
    let html = `
      <div class="brand">
        <div class="brand-mark">C++</div>
        <div>
          <div class="brand-name">通关计划</div>
          <div class="brand-sub">从 Hello World 到期末</div>
        </div>
      </div>
      <div class="side-progress">
        <div class="row"><span>学习进度</span><span>${pct}%</span></div>
        <div class="progress-track"><i style="width:${pct}%"></i></div>
      </div>`;

    COURSE.stages.forEach((st) => {
      html += `<div class="nav-group">
        <div class="nav-label"><span class="swatch" style="background:${st.color}"></span>${esc(st.name)}</div>`;
      st.lessons.forEach((n) => {
        const L = COURSE.lessons.find((x) => x.id === n);
        if (!L) return;
        const done = isDone(L.id);
        html += `<a class="nav-item ${done ? "done" : ""}" data-nav="#/lesson/${L.id}" href="#/lesson/${L.id}">
            <span class="num">${L.id}</span><span>${esc(L.title)}</span>${done ? '<span class="tick">✓</span>' : ""}
          </a>`;
      });
      html += `</div>`;
    });

    html += `<div class="nav-group">
        <div class="nav-label"><span class="swatch" style="background:#f59e0b"></span>练习与检测</div>
        <a class="nav-item" data-nav="#/quiz" href="#/quiz"><span class="num">?</span><span>阶段自测</span><span class="nav-badge">${EXTRA.quiz.length}</span></a>
        <a class="nav-item" data-nav="#/exam" href="#/exam"><span class="num">★</span><span>期末模拟卷</span><span class="nav-badge">${EXTRA.exam.reduce((n, p) => n + p.items.length, 0)}</span></a>
        <a class="nav-item" data-nav="#/cheatsheet" href="#/cheatsheet"><span class="num">≡</span><span>考点速查表</span></a>
        <a class="nav-item" data-nav="#/errors" href="#/errors"><span class="num">!</span><span>报错对照表</span><span class="nav-badge">${EXTRA.errors.compile.length + EXTRA.errors.runtime.length}</span></a>
      </div>
      <div class="nav-group">
        <div class="nav-label"><span class="swatch" style="background:#14b8a6"></span>学习辅助</div>
        <a class="nav-item" data-nav="#/run" href="#/run"><span class="num">▶</span><span>怎么运行代码</span></a>
        <a class="nav-item" data-nav="#/search" href="#/search"><span class="num">⌕</span><span>全局搜索</span></a>
        <a class="nav-item" data-nav="#/ask" href="#/ask"><span class="num">AI</span><span>AI 问答</span></a>
        <a class="nav-item" data-nav="#/records" href="#/records"><span class="num">✓</span><span>学习记录</span></a>
      </div>
      <div class="nav-group nav-group-meta">
        <div class="nav-label">站点</div>
        <a class="nav-item" data-nav="#/refs" href="#/refs"><span>参考文献</span></a>
        <a class="nav-item" data-nav="#/changelog" href="#/changelog"><span class="nav-log-label">更新日志</span></a>
        <a class="nav-item" data-nav="#/about" href="#/about"><span>关于本站</span></a>
      </div>
      <div class="side-copy">© 2026 StevensonD<br><span>All rights reserved.</span></div>`;
    sidebar.innerHTML = html;
  }

  function paintProgress() {
    const pct = Math.round((doneCount() / totalLessons) * 100);
    const bar = document.querySelector(".progress-track i");
    if (bar) bar.style.width = pct + "%";
    const row = document.querySelector(".side-progress .row span:last-child");
    if (row) row.textContent = pct + "%";
    document.getElementById("miniText").textContent = `${doneCount()} / ${totalLessons}`;
    document.getElementById("miniBar").style.width = pct + "%";
    document.querySelectorAll(".nav-item[data-nav^='#/lesson/']").forEach((a) => {
      const id = Number(a.getAttribute("data-nav").split("/").pop());
      a.classList.toggle("done", isDone(id));
      const tick = a.querySelector(".tick");
      if (isDone(id) && !tick) a.insertAdjacentHTML("beforeend", '<span class="tick">✓</span>');
      if (!isDone(id) && tick) tick.remove();
    });
  }

  /* ---------------- 首页 ---------------- */
  function renderHome() {
    const pct = Math.round((doneCount() / totalLessons) * 100);
    const nextLesson = COURSE.lessons.find((l) => !isDone(l.id)) || COURSE.lessons[0];
    const codeCount = COURSE.lessons.reduce((n, l) => n + (l.sections || []).filter((s) => s.code).length, 0);
    const examN = COURSE.meta.examLessons;

    let html = `
      <section class="hero">
        <span class="kicker">● 依据课程 PPT 第 1~6 章 · ${totalLessons} 课</span>
        <h1>从 <span class="grad">Hello World</span><br>到期末不慌</h1>
        <p class="lead">每一课都是「讲清一个知识点 → 给可直接运行的代码 → 留三道练习」。
        前 ${examN} 课覆盖本课考试大纲（第 1~6 章），最后 3 课是拓展内容，学有余力再看。</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/lesson/${nextLesson.id}">${isDone(nextLesson.id) ? "开始复习" : "继续学习"} · 第 ${nextLesson.id} 课
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
          <a class="btn btn-ghost" href="#/run">先看怎么运行</a>
        </div>
        <div class="stats">
          <div class="stat"><b>${examN}</b><span>节考试范围课</span></div>
          <div class="stat"><b>6</b><span>章 · 对应教材</span></div>
          <div class="stat"><b>${codeCount}</b><span>段可运行代码</span></div>
          <div class="stat"><b>${pct}%</b><span>你的完成度</span></div>
        </div>
      </section>

      <div class="section-title"><h2>学习地图</h2><span>点击任意一课开始 · 按课程章节排列</span></div>
      <div class="stages">`;

    COURSE.stages.forEach((st) => {
      const doneN = st.lessons.filter((n) => isDone(n)).length;
      const stPct = Math.round((doneN / st.lessons.length) * 100);
      html += `<div class="stage-card">
        <div class="stage-head">
          <span class="stage-dot" style="background:${st.color}"></span>
          <h3>${esc(st.name)}</h3>
          <span class="range">第 ${st.lessons[0]}–${st.lessons[st.lessons.length - 1]} 课</span>
          <span class="stage-pct">${doneN}/${st.lessons.length} · ${stPct}%</span>
        </div>
        <div class="chips">`;
      st.lessons.forEach((n) => {
        const L = COURSE.lessons.find((x) => x.id === n);
        if (!L) return;
        html += `<a class="chip ${isDone(n) ? "done" : ""}" href="#/lesson/${n}" title="${esc(L.title)}">
            <span class="n">${String(n).padStart(2, "0")}</span>${esc(L.title)}${isDone(n) ? " ✓" : ""}
          </a>`;
      });
      html += `</div></div>`;
    });

    html += `</div>
      <div class="section-title"><h2>学习工具</h2><span>卡住的时候用</span></div>
      <div class="stages">
        <div class="stage-card"><div class="stage-head"><span class="stage-dot" style="background:#0ea5e9"></span><h3>怎么运行代码</h3><span class="stage-pct">必看</span></div>
          <p style="margin:0;color:var(--muted);font-size:14px">拖一次 run.cmd，从此不用碰命令行。</p>
          <div class="chips" style="margin-top:10px"><a class="chip" href="#/run">打开指南 →</a></div></div>
        <div class="stage-card"><div class="stage-head"><span class="stage-dot" style="background:#ef4444"></span><h3>报错对照表</h3><span class="stage-pct">${EXTRA.errors.compile.length}+${EXTRA.errors.runtime.length} 条</span></div>
          <p style="margin:0;color:var(--muted);font-size:14px">按实际编译器报错原文整理，查第一行就能定位。</p>
          <div class="chips" style="margin-top:10px"><a class="chip" href="#/errors">查报错 →</a></div></div>
        <div class="stage-card"><div class="stage-head"><span class="stage-dot" style="background:#22c55e"></span><h3>阶段自测 ${EXTRA.quiz.length} 题</h3><span class="stage-pct">自动判分</span></div>
          <p style="margin:0;color:var(--muted);font-size:14px">覆盖第 1~3 课，考完立刻知道错在哪。</p>
          <div class="chips" style="margin-top:10px"><a class="chip" href="#/quiz">开始自测 →</a></div></div>
        <div class="stage-card"><div class="stage-head"><span class="stage-dot" style="background:#f59e0b"></span><h3>期末模拟卷</h3><span class="stage-pct">${EXTRA.exam.reduce((n, p) => n + p.items.length, 0)} 题</span></div>
          <p style="margin:0;color:var(--muted);font-size:14px">选择、读程序、改错、编程，答案带解析。</p>
          <div class="chips" style="margin-top:10px"><a class="chip" href="#/exam">开始模拟 →</a></div></div>
      </div>`;

    view.innerHTML = html;
    setCrumb("首页");
  }

  /* ---------------- 课程页 ---------------- */
  function renderLesson(id) {
    const L = COURSE.lessons.find((x) => x.id === id);
    if (!L) { location.hash = "#/"; return; }
    const st = stageOf(L);
    const prev = COURSE.lessons.find((x) => x.id === id - 1);
    const next = COURSE.lessons.find((x) => x.id === id + 1);
    const done = isDone(L.id);

    let html = `<article class="lesson">
      <div class="lesson-head">
        <span class="kicker" style="color:${st.color};border-color:${st.color}33;background:${st.color}12">第 ${L.id} 课 · ${esc(st.name)}</span>
        <h1>${esc(L.title)}</h1>
        <p class="lead">${fmt(L.lead)}</p>
        <div class="meta-row">
          ${badge("⏱ " + L.minutes + " 分钟")}
          ${badge(L.level)}
          ${done ? badge("✓ 已完成", "green") : ""}
        </div>
      </div>`;

    if (L.goals && L.goals.length) {
      html += `<div class="callout tip"><span class="ico">🎯</span><div><b>学完这一课，你应该能：</b><ul style="margin:6px 0 0">${L.goals.map((g) => `<li>${fmt(g)}</li>`).join("")}</ul></div></div>`;
    }

    if (L.outline && L.outline.map) {
      html += `<section class="sec"><h2><span class="idx">🗺</span>本课知识地图</h2>
        <p class="hw-note">先看这张图建立框架，再往下读细节；复习时也可以只看它。</p>
        <ol class="map-list">${L.outline.map.map((t) => `<li>${fmt(t)}</li>`).join("")}</ol>
        ${L.outline.terms && L.outline.terms.length ? `<div class="terms">${L.outline.terms.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
      </section>`;
    }
    L.sections.forEach((s, i) => {
      html += `<section class="sec" id="s${i}"><h2><span class="idx">${L.id}.${i + 1}</span>${s.h}</h2>`;
      (s.p || []).forEach((p) => { html += `<p>${fmt(p)}</p>`; });
      if (s.code) html += codeBlock(s.codeName || "demo.cpp", s.code);
      if (s.ul) html += `<ul>${s.ul.map((li) => `<li>${fmt(li)}</li>`).join("")}</ul>`;
      if (s.ol) html += `<ol>${s.ol.map((li) => `<li>${fmt(li)}</li>`).join("")}</ol>`;
      if (s.note) html += callout(s.noteType || "tip", s.noteIcon || "💡", fmt(s.note));
      if (s.extra) html += s.extra;
      html += `</section>`;
    });

    if (L.mistakes && L.mistakes.length) {
      html += `<section class="sec"><h2><span class="idx">✗</span>这一课最容易错的</h2><div class="mistakes">`;
      L.mistakes.forEach((m) => { html += `<div class="mistake"><span class="x">✕</span><div>${fmt(m)}</div></div>`; });
      html += `</div></section>`;
    }

    if (L.deep && L.deep.length) {
      html += `<section class="sec"><h2><span class="idx">+</span>再深入一点（为什么这样设计 / 考试怎么考）</h2>`;
      L.deep.forEach((d) => {
        html += `<div class="deep-block">${d.title ? `<h3>${fmt(d.title)}</h3>` : ""}${(d.p || []).map((x) => `<p>${fmt(x)}</p>`).join("")}</div>`;
      });
      html += `</section>`;
    }

    if (L.demo && L.demo.length) {
      html += `<section class="sec"><h2><span class="idx">例</span>例题精讲（每题都实际运行过）</h2>`;
      L.demo.forEach((d) => {
        html += `<div class="demo">
          <h3>${fmt(d.title)}</h3>
          <p class="demo-problem">${fmt(d.problem)}</p>`;
        if (d.steps && d.steps.length) html += `<ol>${d.steps.map((s) => `<li>${fmt(s)}</li>`).join("")}</ol>`;
        html += codeBlock("example.cpp", d.code);
        html += `<div class="demo-out"><b>运行结果：</b><code>${esc(d.out)}</code></div>`;
        if (d.tip) html += `<div class="callout tip"><span class="ico">🎯</span><div>${fmt(d.tip)}</div></div>`;
        html += `</div>`;
      });
      html += `</section>`;
    }

    if (L.fill && L.fill.length) {
      html += `<section class="sec"><h2><span class="idx">□</span>课堂小测（填空题）</h2>
        <div class="fill-guide"><span>① 点题目里的横线</span><span>② 直接打字</span><span>③ 回车或点「检查」</span></div>
        <p class="hw-note">空格、大小写、全半角都不影响判断；一空有多种写法的会全部接受。答错会给出解析，也可以点「显示答案」。</p>
        <div class="fill-list">`;
      L.fill.forEach((f, i) => {
        const answers = attr(JSON.stringify(f.a || []));
        const segs = String(f.q).split("______");
        let stem = fmt(segs[0] || "");
        for (let k = 1; k < segs.length; k++) {
          stem += `<input class="fill-in" type="text" aria-label="第 ${i + 1} 题答案" placeholder="点横线输入" autocomplete="off" spellcheck="false"
                   data-answers="${answers}" data-explain="${attr(f.explain || "")}">${fmt(segs[k])}`;
        }
        html += `<div class="fill">
          <div class="fill-q"><span class="fill-no">${i + 1}</span><span class="fill-text">${stem}</span></div>
          <div class="fill-row">
            <button class="btn btn-primary btn-sm fill-check" type="button">检查</button>
            <button class="btn btn-ghost btn-sm fill-show" type="button">显示答案</button>
          </div>
          <div class="fill-fb"></div>
        </div>`;
      });
      html += `</div>
        <div class="callout tip"><span class="ico">💡</span><div>这些空都是考试原题级别的小点，能一次全对，说明这一课真的过关了。</div></div>
      </section>`;
    }

    if (L.exercises && L.exercises.length) {
      const saved = loadAnswers();
      html += `<section class="sec"><h2><span class="idx">✎</span>练习（写在下面，点「批改」）</h2>
        <p class="hw-note">每题下面有个输入框，写完自动保存，下次打开还在。写好后点最后的「批改我的答案」：填了 API Key 就直接批改；没填会给结构自检，并一键复制成批改请求。</p><div class="ex-list">`;
      L.exercises.forEach((ex, i) => {
        const key = `${L.id}-${i}`;
        const val = saved[key] || "";
        html += `<div class="ex">
          <div class="ex-head"><span class="ex-no">${i + 1}</span><h4>${esc(ex.title)}</h4><span class="ex-path">${esc(ex.path || "")}</span></div>
          <p>${fmt(ex.task)}</p>
          ${ex.hint ? `<button class="btn btn-ghost btn-sm hint-btn" type="button">看提示</button><div class="hint">${fmt(ex.hint)}</div>` : ""}
          <textarea class="ex-ans" data-ex="${key}" rows="5" spellcheck="false" placeholder="在这里写代码或答案（Ctrl+Enter 直接批改）">${esc(val)}</textarea>
          <div class="ex-tools"><button class="btn btn-ghost btn-sm ex-clear" type="button" data-ex="${key}">清空本题</button><span class="ex-saved">已保存</span></div>
        </div>`;
      });
      html += `</div>
        <div class="grade-bar">
          <button class="btn btn-primary" id="gradeBtn" type="button">批改我的答案</button>
          <button class="btn btn-ghost" id="gradeCopy" type="button">复制成批改请求</button>
          <span class="grade-hint" id="gradeHint">批改只针对本课练习；答案保存在你自己的浏览器里。</span>
        </div>
        <div id="gradeOut" class="grade-out"></div>
      </section>`;
    }

    if (L.homework && L.homework.items && L.homework.items.length) {
      html += `<section class="sec"><h2><span class="idx">📚</span>课后习题清单</h2>
        <p class="hw-note">对应配套习题集 <b>${esc(L.homework.chapter)}</b>，题号与书中一致。难度 ★ 越多越难，建议先做 ★，再做 ★★，最后挑战 ★★★。</p>
        <div class="table-wrap"><table class="hw-table"><thead><tr><th>题号</th><th>题型</th><th>内容</th><th>难度</th></tr></thead><tbody>`;
      L.homework.items.forEach((h) => {
        const stars = "★".repeat(h.lv || 1) + (h.lv >= 3 ? "" : "");
        html += `<tr><td>${esc(h.no)}</td><td>${esc(h.type)}</td><td title="${esc(h.hint || "")}">${fmt(h.title)}${h.hint ? `<div style="font-size:12px;color:var(--muted);margin-top:3px">提示：${fmt(h.hint)}</div>` : ""}</td><td class="lv">${stars}</td></tr>`;
      });
      html += `</tbody></table></div>
        <div class="callout tip"><span class="ico">💡</span><div>习题集按章编排，\`第 X 章\` 对应本课。做完可直接在下方输入框作答并批改；做错的题会归入错题本，便于集中复习。</div></div>
      </section>`;
    }

    html += `<div class="lesson-foot">
        <button class="btn ${done ? "btn-ghost" : "btn-primary"}" id="doneBtn" type="button" data-id="${L.id}">
          ${done ? "取消完成标记" : "标记本课已完成"}
        </button>
      </div>`;

    html += `<div class="lesson-foot">
        ${prev ? `<a class="nav-card" href="#/lesson/${prev.id}"><span>← 上一课</span><b>第 ${prev.id} 课 · ${esc(prev.title)}</b></a>` : `<a class="nav-card" href="#/"><span>← 返回</span><b>学习地图</b></a>`}
        ${next ? `<a class="nav-card next" href="#/lesson/${next.id}"><span>下一课 →</span><b>第 ${next.id} 课 · ${esc(next.title)}</b></a>` : `<a class="nav-card next" href="#/exam"><span>下一站 →</span><b>期末模拟卷</b></a>`}
      </div>
    </article>`;

    view.innerHTML = html;
    setCrumb(`第 ${L.id} 课`, L.title);
    bindExercises(L);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  /* ---------------- 练习：写答案 + 批改 ---------------- */
  const ANS_KEY = "cpp-answers-v1";
  function loadAnswers() {
    try { return JSON.parse(localStorage.getItem(ANS_KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function storeAnswer(key, val) {
    const all = loadAnswers();
    if (val && val.trim()) all[key] = val; else delete all[key];
    try { localStorage.setItem(ANS_KEY, JSON.stringify(all)); } catch (e) {}
  }

  function bindExercises(L) {
    view.querySelectorAll(".ex-ans").forEach((ta) => {
      let timer = null;
      ta.addEventListener("input", () => {
        const tip = ta.parentElement.querySelector(".ex-saved");
        tip.classList.remove("on");
        clearTimeout(timer);
        timer = setTimeout(() => {
          storeAnswer(ta.getAttribute("data-ex"), ta.value);
          tip.classList.add("on");
          setTimeout(() => tip.classList.remove("on"), 1300);
        }, 450);
      });
      ta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runGrade(L); }
      });
    });
    view.querySelectorAll(".ex-clear").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-ex");
        const ta = view.querySelector(`.ex-ans[data-ex="${key}"]`);
        if (ta) ta.value = "";
        storeAnswer(key, "");
      });
    });
    const gb = document.getElementById("gradeBtn");
    if (gb) gb.addEventListener("click", () => runGrade(L));
    const gc = document.getElementById("gradeCopy");
    if (gc) gc.addEventListener("click", () => copyGradePrompt(L));
  }

  function collectAnswers(L) {
    return (L.exercises || []).map((ex, i) => {
      const ta = view.querySelector(`.ex-ans[data-ex="${L.id}-${i}"]`);
      return { no: i + 1, ex, ans: ta ? ta.value.trim() : "" };
    });
  }

  function plain(html) {
    const d = document.createElement("div");
    d.innerHTML = String(html || "");
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  }

  function runGrade(L) {
    const out = document.getElementById("gradeOut");
    if (!out) return;
    const rows = collectAnswers(L);
    if (!rows.some((r) => r.ans)) {
      out.innerHTML = `<div class="callout warn"><span class="ico">✎</span><div>还没写答案。先在题目下面的输入框里写，再点「批改我的答案」。</div></div>`;
      out.scrollIntoView({ block: "nearest", behavior: "smooth" });
      return;
    }
    const cfg = getAiCfg();
    if (!(cfg.key && cfg.base)) {
      out.innerHTML = renderSelfCheck(rows);
      out.scrollIntoView({ block: "nearest", behavior: "smooth" });
      return;
    }
    out.innerHTML = `<div class="ask-empty">正在批改，一般 5–20 秒…</div>`;
    askAiSimple(buildPrompt(L, rows)).then((txt) => {
      out.innerHTML = `<div class="grade-card"><div class="grade-title">批改结果（DeepSeek）</div><div class="grade-body">${mdLite(txt)}</div></div>`;
    }).catch((err) => {
      out.innerHTML = `<div class="callout warn"><span class="ico">⚠</span><div>在线批改没成功：${esc(err.message)}<br>可以点「复制成批改请求」，把题目和答案贴给任意 AI 批改。</div></div>`;
    });
    out.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function selfCheck(code) {
    const s = String(code);
    const out = [];
    const strip = s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
    [["{", "}", "花括号"], ["(", ")", "圆括号"], ["[", "]", "方括号"]].forEach(([a, b, name]) => {
      const na = strip.split(a).length - 1, nb = strip.split(b).length - 1;
      if (na !== nb) out.push(`${name}不配对：${a} ${na} 个，${b} ${nb} 个`);
    });
    if (/[；，（）：“”【】]/.test(strip)) out.push("出现了中文标点（；，（）：“”），编译器会报错，要换成英文半角");
    if (!/#include\s*</.test(strip) && /\b(cout|cin|endl)\b/.test(strip)) out.push("用了 cout/cin/endl，但没找到 #include <iostream>");
    if (/\bcout\b/.test(strip) && !/using\s+namespace\s+std\s*;/.test(strip) && !/std::/.test(strip)) out.push("用了 cout，但没有 using namespace std; 也没有 std:: 前缀");
    if (/\bmain\s*\(/.test(strip) && !/\breturn\b/.test(strip)) out.push("main 结尾没有 return 语句（应为 return 0;）");
    if (/if\s*\(\s*[A-Za-z_][\w.\[\]]*\s*=[^=]/.test(strip)) out.push("if 条件里可能是把 == 写成了 =（赋值），检查一下");
    if (/#include/.test(strip) && !/;/.test(strip)) out.push("整段代码里一个英文分号都没有，检查每句是否漏了 ;（中文分号不算）");
    if (!out.length) out.push("结构上没发现问题：括号配对、标点、头文件都正常。");
    return out;
  }

  function renderSelfCheck(rows) {
    const items = rows.filter((r) => r.ans).map((r) => {
      const issues = selfCheck(r.ans);
      return `<div class="grade-item"><b>第 ${r.no} 题 · ${esc(r.ex.title)}</b>
        <ul>${issues.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>`;
    }).join("");
    return `<div class="grade-card">
      <div class="grade-title">结构自检（本机完成，不联网）</div>
      ${items}
      <div class="grade-foot">这一步只能查出「编译都过不了」的硬伤（括号、标点、头文件、分号），判不了逻辑对错。<br>
        <b>要真正的批改：</b>① 点「复制成批改请求」，把题目和答案贴给任意 AI 工具；② 或在「AI 问答 → DeepSeek 在线」里填一次 API Key，以后点「批改我的答案」就直接出结果。</div>
    </div>`;
  }

  function buildPrompt(L, rows) {
    const body = rows.map((r) => {
      const task = plain(r.ex.task);
      return `第 ${r.no} 题（${r.ex.title}）\n题目：${task}\n学生答案：\n${r.ans || "（空）"}`;
    }).join("\n\n");
    return `请按考试标准批改下面这份 C++ 课程练习。\n\n课程：第 ${L.id} 课《${L.title}》\n\n${body}\n\n批改要求：\n1. 逐题判断：正确 / 部分正确 / 错误，并指出错在哪一行、为什么错；\n2. 给出修改后的完整代码或答案（写完整，不要只给片段）；\n3. 每题最后列 1 条对应的考试易错点；\n4. 每题用「得分 x/10」结尾；\n5. 全部用简体中文，总长度控制在 700 字以内。`;
  }

  function copyText(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(txt).catch(() => fallbackCopy(txt));
    }
    return Promise.resolve(fallbackCopy(txt));
  }
  function fallbackCopy(txt) {
    const ta = document.createElement("textarea");
    ta.value = txt;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    ta.remove();
  }

  function copyGradePrompt(L) {
    const out = document.getElementById("gradeOut");
    const rows = collectAnswers(L);
    if (!rows.some((r) => r.ans)) {
      out.innerHTML = `<div class="callout warn"><span class="ico">✎</span><div>还没写答案，没有可复制的内容。</div></div>`;
      return;
    }
    copyText(buildPrompt(L, rows)).then(() => {
      out.innerHTML = `<div class="callout good"><span class="ico">✓</span><div>批改请求已复制（包含题目和你的答案）。到任意 AI 对话框粘贴发送即可。<br>如果用的是本站「AI 问答」，先切到「DeepSeek 在线」并把内容粘到输入框。</div></div>`;
    });
  }

  function mdLite(t) {
    return String(t).split(/```/).map((p, i) => {
      if (i % 2) {
        const body = p.replace(/^[a-zA-Z0-9+#]*[ \t]*\n/, "");
        return `<pre class="grade-code">${esc(body)}</pre>`;
      }
      return esc(p).replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
    }).join("");
  }

  async function askAiSimple(prompt) {
    const cfg = getAiCfg();
    if (!cfg.key || !cfg.base) throw new Error("还没有配置接口地址或 API Key。");
    const base = cfg.base.replace(/\/+$/, "");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 60000);
    try {
      const res = await fetch(base + "/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + cfg.key },
        body: JSON.stringify({
          model: cfg.model || "deepseek-chat",
          temperature: 0.2,
          messages: [
            { role: "system", content: "你是《计算机高级语言程序设计（C/C++）》课程的批改老师。按考试标准严格批改，指出具体错误行，给出可直接运行的修改版本，用简体中文。" },
            { role: "user", content: prompt },
          ],
        }),
        signal: ctrl.signal,
      });
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error("HTTP " + res.status + " " + txt.slice(0, 100));
      }
      const data = await res.json();
      const ans = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (!ans) throw new Error("接口没有返回内容。");
      return ans.trim();
    } catch (e) {
      if (e.name === "AbortError") throw new Error("请求超时（60 秒）。");
      throw e;
    } finally {
      clearTimeout(timer);
    }
  }

  /* ---------------- 运行指南 ---------------- */
  function renderRun() {
    const R = EXTRA.run;
    let html = `<div class="tool-hero">
      <span class="kicker">● 新手第一关</span>
      <h1>怎么运行你的代码</h1>
      <p>环境已经装好了：本机已安装 C++ 编译器。你只需要一个动作 —— 拖。</p>
    </div>
    <div class="callout good"><span class="ico">✓</span><div><b>已实测通过：</b>编译、运行、中文输出、报错提示，全部正常。</div></div>
    <div class="flow">
      <div class="flow-box">hello.cpp<br><span style="color:var(--muted);font-size:11px">源代码</span></div>
      <span class="flow-arrow">→</span>
      <div class="flow-box hl">cl 编译器</div>
      <span class="flow-arrow">→</span>
      <div class="flow-box">hello.obj</div>
      <span class="flow-arrow">→</span>
      <div class="flow-box">hello.exe<br><span style="color:var(--muted);font-size:11px">可执行</span></div>
      <span class="flow-arrow">→</span>
      <div class="flow-box">屏幕输出</div>
    </div>
    <div class="steps">`;
    R.steps.forEach((s) => { html += `<div class="step"><div><b>${s.t}</b><p>${s.d}</p></div></div>`; });
    html += `</div>`;
    html += `<div class="section-title"><h2>两种运行方式</h2></div>
      <div class="callout tip"><span class="ico">①</span><div><b>最简单（推荐）：</b>把 <code>hello.cpp</code> 用鼠标拖到 <code>run.cmd</code> 图标上，松手。</div></div>
      <div class="callout tip"><span class="ico">②</span><div><b>终端：</b>在 cpp-learn 文件夹打开终端，输入下面这条。</div></div>`;
    html += codeBlock("终端", "run.cmd lesson01\\hello.cpp");
    html += `<div class="section-title"><h2>报错怎么读</h2></div>
      <p>看到一屏红字别慌，按这个格式读：<code>文件名(行号): error 代码: 说明</code></p>`;
    html += codeBlock("报错示例", "hello.cpp(4): error C2143: 语法错误: 缺少“;”(在“return”的前面)");
    html += `<div class="callout warn"><span class="ico">⚠</span><div><b>只看第一条 error。</b>后面的错误 90% 是它引起的连锁反应，改完第一条重新编译，再决定下一步。</div></div>`;
    html += `<div class="section-title"><h2>三个常见现象</h2></div>
      <div class="table-wrap"><table><thead><tr><th>现象</th><th>原因</th><th>怎么办</th></tr></thead><tbody>
      <tr><td>窗口一闪就没了</td><td>双击 .exe 运行，程序结束窗口就关</td><td>用 run.cmd 运行，它会停在结果页</td></tr>
      <tr><td>中文变成乱码</td><td>控制台编码和文件编码不一致</td><td>run.cmd 已处理，别自己改 chcp</td></tr>
      <tr><td>提示"不是内部或外部命令"</td><td>run.cmd 路径带空格或没在当前目录</td><td>把文件拖到 run.cmd 上最稳</td></tr>
      </tbody></table></div>`;
    view.innerHTML = html;
    setCrumb("怎么运行代码");
  }

  /* ---------------- 报错对照表 ---------------- */
  function renderErrors() {
    let html = `<div class="tool-hero">
      <span class="kicker">● 卡住时先查这里</span>
      <h1>常见报错对照表</h1>
      <p>下面每一条，都是在你的电脑上用真实编译器复现出来的原文。搜索报错代码也能查。</p>
    </div>
    <input class="search" id="errSearch" placeholder="输入报错里的关键字，例如 C2143、缺少、未声明…">`;

    html += `<div class="section-title"><h2>一、编译错误</h2><span>代码根本没编译成 exe</span></div><div id="errList">`;
    EXTRA.errors.compile.forEach((e) => {
      html += `<div class="err-item" data-text="${esc((e.msg + e.cause + e.fix).toLowerCase())}">
        <div class="msg">${esc(e.msg)}</div>
        <div class="cause"><b>原因：</b>${fmt(e.cause)}</div>
        <div class="fix"><b>怎么改：</b>${fmt(e.fix)}</div>
      </div>`;
    });
    html += `</div>`;

    html += `<div class="section-title"><h2>二、编译过了但结果不对</h2><span>这类最坑</span></div><div id="rtList">`;
    EXTRA.errors.runtime.forEach((e) => {
      html += `<div class="err-item" data-text="${esc((e.sym + e.cause + e.fix).toLowerCase())}">
        <div class="cause"><b>${e.sym}</b></div>
        <div class="fix"><b>原因：</b>${fmt(e.cause)}<br><b>怎么办：</b>${fmt(e.fix)}</div>
      </div>`;
    });
    html += `</div>`;

    html += `<div class="callout good"><span class="ico">💡</span><div><b>自查三步：</b>① 看行号，再往上看一行；② 只看第一个 error；③ 还找不到就把报错行注释掉，看错误是否消失。</div></div>`;
    view.innerHTML = html;
    setCrumb("报错对照表");

    const input = document.getElementById("errSearch");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      document.querySelectorAll(".err-item").forEach((el) => {
        const hit = !q || el.getAttribute("data-text").includes(q);
        el.style.display = hit ? "" : "none";
      });
    });
  }

  /* ---------------- 自测 ---------------- */
  let quizState = { answered: {}, score: 0 };

  let quizMode = "all";

  function quizSet(mode) {
    if (mode && mode.indexOf("ch") === 0) {
      const ch = Number(mode.slice(2));
      return ((window.CHAPTERS && window.CHAPTERS[ch]) || []).map((q, idx) => ({ q, idx, key: mode }));
    }
    if (mode === "wrong") {
      const idxs = Object.keys(store.wrong)
        .filter((k) => k.indexOf("quiz:") === 0)
        .map((k) => Number(k.split(":")[1]))
        .filter((i) => EXTRA.quiz[i]);
      return idxs.map((i) => ({ q: EXTRA.quiz[i], idx: i, key: "quiz" }));
    }
    return EXTRA.quiz.map((q, idx) => ({ q, idx, key: "quiz" }));
  }

  function renderQuiz(mode) {
    if (mode) quizMode = mode;
    quizState = { answered: {}, score: 0 };
    const items = quizSet(quizMode);
    const qmap = {};
    items.forEach((it) => { qmap[it.idx] = it.q; });
    const isChapter = quizMode.indexOf("ch") === 0;
    const chTitle = isChapter ? "第 " + quizMode.slice(2) + " 章小测" : (quizMode === "wrong" ? "只练错题" : "综合自测");
    const wrongCount = Object.keys(store.wrong).filter((k) => k.indexOf("quiz:") === 0).length;

    let tabs = `<div class="ask-tabs" style="margin-bottom:10px">
      <button class="ask-tab ${quizMode === "all" ? "active" : ""}" data-m="all" type="button">全部 ${EXTRA.quiz.length} 题</button>
      ${[1, 2, 3, 4, 5, 6].map((c) => `<button class="ask-tab ${quizMode === "ch" + c ? "active" : ""}" data-m="ch${c}" type="button">第 ${c} 章</button>`).join("")}
      <button class="ask-tab ${quizMode === "wrong" ? "active" : ""}" data-m="wrong" type="button">错题（${wrongCount}）</button>
    </div>`;

    let html = `<div class="tool-hero">
      <span class="kicker">● 分章 / 综合自测</span>
      <h1>${chTitle} · ${items.length} 题</h1>
      <p>学完一章立刻测这一章；综合自测覆盖全部知识点。选完立刻判对错。</p>
    </div>
    ${tabs}
    <div class="quiz-head">
      <div class="score-pill" id="scorePill">得分 0 / ${items.length}</div>
      <button class="btn btn-ghost btn-sm" id="retryBtn" type="button">重做</button>
      <a class="btn btn-ghost btn-sm" href="#/records">学习记录</a>
    </div>`;

    if (!items.length) {
      html += `<div class="ask-empty">这一组还没有题目（错题本为空时也会这样）。</div>`;
      view.innerHTML = html;
      setCrumb("阶段自测");
      bindQuizTabs();
      document.getElementById("retryBtn").addEventListener("click", () => renderQuiz(quizMode));
      return;
    }

    items.forEach(({ q, idx }) => {
      html += `<div class="q" data-q="${idx}">
        <div class="q-title"><span class="qno">Q${idx + 1}</span>${fmt(q.q)}</div>`;
      if (q.code) html += codeBlock("question.cpp", q.code);
      html += `<div class="opts">`;
      q.options.forEach((o, oi) => {
        html += `<div class="opt" role="button" tabindex="0" aria-pressed="false" data-q="${idx}" data-o="${oi}"><span class="k">${"ABCD"[oi]}</span><span>${fmt(o)}</span></div>`;
      });
      html += `</div><div class="why" id="why-${idx}" aria-live="polite"><b>解析：</b>${fmt(q.why)}</div></div>`;
    });

    view.innerHTML = html;
    setCrumb("阶段自测");
    bindQuizTabs();

    const finishIfDone = () => {
      if (Object.keys(quizState.answered).length < items.length) return;
      const wrongIdx = items.filter(({ idx }) => quizState.answered[idx] !== qmap[idx].answer).map(({ idx }) => idx);
      store.history.push({ type: isChapter ? "chapter" : "quiz", score: quizState.score, total: items.length, date: Date.now(), wrong: wrongIdx });
      store.quizBest = Math.max(store.quizBest || 0, quizState.score);
      save();
    };

    view.querySelectorAll(".opt").forEach((el) => {
      el.addEventListener("click", () => {
        const qi = Number(el.getAttribute("data-q"));
        const oi = Number(el.getAttribute("data-o"));
        if (quizState.answered[qi] !== undefined) return;
        const q = qmap[qi];
        quizState.answered[qi] = oi;
        const box = view.querySelector(`.q[data-q="${qi}"]`);
        box.querySelectorAll(".opt").forEach((o) => {
          o.classList.add("locked");
          const i = Number(o.getAttribute("data-o"));
          if (i === q.answer) o.classList.add("correct");
        });
        if (oi === q.answer) {
          el.setAttribute("aria-pressed", "true");
          quizState.score++;
          if (!isChapter) clearWrong("quiz", qi);
        } else {
          el.classList.add("wrong");
          if (!isChapter) markWrong("quiz", qi);
        }
        box.querySelector(".why").classList.add("open");
        document.getElementById("scorePill").textContent = `得分 ${quizState.score} / ${items.length}`;
        finishIfDone();
      });
    });

    document.getElementById("retryBtn").addEventListener("click", () => renderQuiz(quizMode));
  }

  function bindQuizTabs() {
    view.querySelectorAll(".ask-tab[data-m]").forEach((b) => {
      b.addEventListener("click", () => renderQuiz(b.getAttribute("data-m")));
    });
  }

  /* ---------------- 期末模拟卷 ---------------- */
  let examState = { answers: {}, submitted: false, left: 90 * 60, timer: null, started: false };

  function examItemsFlat() {
    const out = [];
    EXTRA.exam.forEach((part) => part.items.forEach((it) => out.push(it)));
    return out;
  }

  function stopExamTimer() {
    if (examState.timer) { clearInterval(examState.timer); examState.timer = null; }
  }

  function fmtTime(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function renderExam() {
    stopExamTimer();
    examState = { answers: examState.answers || {}, submitted: false, left: 90 * 60, timer: null, started: false };
    const flat = examItemsFlat();

    let html = `<div class="tool-hero">
      <span class="kicker">● 闭卷 90 分钟</span>
      <button class="btn btn-ghost btn-sm" style="float:right" onclick="window.print()" type="button">打印 / 导出 PDF</button>
      <h1>期末模拟卷</h1>
      <p>满分 100：选择 30 + 读程序 30 + 改错 20 + 编程 20。选择题可自动判分，其余对照答案自评。</p>
    </div>
    <div class="quiz-head">
      <button class="btn btn-primary btn-sm" id="startExam" type="button">开始计时</button>
      <span class="score-pill" id="examClock">90:00</span>
      <button class="btn btn-ghost btn-sm" id="submitExam" type="button">交卷</button>
      <span class="score-pill" id="examScore">选择题 0 / 30</span>
    </div>`;

    let qn = 0;
    EXTRA.exam.forEach((part, pi) => {
      html += `<div class="section-title"><h2>${part.title}</h2><span>${part.desc || ""}</span></div>`;
      part.items.forEach((it, ii) => {
        qn++;
        const n = qn;
        html += `<div class="q" data-item="${n - 1}">
          <div class="q-title"><span class="qno">${n}</span>${fmt(it.q)}</div>`;
        if (it.code) html += codeBlock("question.cpp", it.code);
        if (it.options) {
          html += `<div class="opts">`;
          it.options.forEach((o, oi) => {
            html += `<div class="opt" role="button" tabindex="0" aria-pressed="false" data-item="${n - 1}" data-oi="${oi}"><span class="k">${"ABCD"[oi]}</span><span>${fmt(o)}</span></div>`;
          });
          html += `</div>`;
        }
        html += `<button class="btn btn-ghost btn-sm answer-btn" type="button">显示答案</button>
          <div class="why" id="ans-${pi}-${ii}"><b>答案：</b>${fmt(it.ans)}${it.why ? `<br><br><b>解析：</b>${fmt(it.why)}` : ""}</div>`;
        if (it.ansCode) html += `<div style="display:none" class="ans-code-holder" data-for="${pi}-${ii}">${codeBlock("answer.cpp", it.ansCode)}</div>`;
        html += `</div>`;
      });
    });

    view.innerHTML = html;
    setCrumb("期末模拟卷");

    view.querySelectorAll(".answer-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = btn.closest(".q");
        const why = q.querySelector(".why");
        why.classList.toggle("open");
        const holder = q.querySelector(".ans-code-holder");
        if (holder) holder.style.display = why.classList.contains("open") ? "block" : "none";
        btn.textContent = why.classList.contains("open") ? "收起答案" : "显示答案";
      });
    });

    const clock = document.getElementById("examClock");
    const startBtn = document.getElementById("startExam");
    const submitBtn = document.getElementById("submitExam");

    startBtn.addEventListener("click", () => {
      if (examState.started) return;
      examState.started = true;
      startBtn.textContent = "计时中…";
      startBtn.disabled = true;
      examState.timer = setInterval(() => {
        examState.left--;
        clock.textContent = fmtTime(examState.left);
        if (examState.left <= 0) { stopExamTimer(); submitExam(); }
      }, 1000);
    });

    view.querySelectorAll(".opt").forEach((el) => {
      el.addEventListener("click", () => {
        if (examState.submitted) return;
        const item = Number(el.getAttribute("data-item"));
        const oi = Number(el.getAttribute("data-oi"));
        examState.answers[item] = oi;
        const box = el.closest(".q");
        box.querySelectorAll(".opt").forEach((o) => o.setAttribute("aria-pressed", "false"));
        el.setAttribute("aria-pressed", "true");
      });
    });

    function submitExam() {
      if (examState.submitted) return;
      examState.submitted = true;
      stopExamTimer();
      let score = 0, wrong = [];
      flat.forEach((it, i) => {
        if (!it.options) return;
        const chosen = examState.answers[i];
        const correctLetter = String(it.ans || "").trim().charAt(0).toUpperCase();
        const correctIdx = "ABCD".indexOf(correctLetter);
        if (chosen !== undefined && chosen === correctIdx) score += 3;
        else {
          if (chosen !== undefined) markWrong("exam", i);
          wrong.push(i);
        }
      });
      store.history.push({ type: "exam", score: score, total: 30, date: Date.now(), wrong: wrong });
      save();
      document.getElementById("examScore").textContent = `选择题 ${score} / 30`;
      submitBtn.disabled = true;
      view.querySelectorAll(".opt").forEach((o) => o.classList.add("locked"));
    }

    submitBtn.addEventListener("click", submitExam);
  }

  /* ---------------- 速查表 ---------------- */
  function renderCheatsheet() {
    let html = `<div class="tool-hero">
      <span class="kicker">● 考前 30 分钟</span>
      <button class="btn btn-ghost btn-sm" style="float:right" onclick="window.print()" type="button">打印 / 导出 PDF</button>
      <h1>考点速查表</h1>
      <p>八个板块，一页纸。考前扫一遍，比翻书快。</p>
    </div>`;
    EXTRA.cheatsheet.forEach((sec) => {
      html += `<div class="section-title"><h2>${sec.title}</h2></div>
        <div class="table-wrap"><table><thead><tr><th style="width:26%">考点</th><th>记这一句</th></tr></thead><tbody>`;
      sec.rows.forEach((r) => { html += `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`; });
      html += `</tbody></table></div>`;
    });
    html += `<div class="callout good"><span class="ico">📌</span><div><b>考前最后三句：</b>编译错误只看第一条；读程序题用纸一行行推；编程题先能跑再优化，框架摆好就有步骤分。</div></div>`;
    view.innerHTML = html;
    setCrumb("考点速查表");
  }

  /* ---------------- 学习记录 ---------------- */
  function renderRecords() {
    const flat = examItemsFlat();
    const wrongRows = Object.keys(store.wrong || {}).map((k) => {
      const [kind, idxStr] = k.split(":");
      const idx = Number(idxStr);
      let text = "", link = "#/quiz";
      if (kind === "quiz" && EXTRA.quiz[idx]) { text = EXTRA.quiz[idx].q; link = "#/quiz"; }
      else if (kind === "exam" && flat[idx]) { text = flat[idx].q; link = "#/exam"; }
      return { kind, idx, text: String(text).replace(/<[^>]+>/g, ""), link, date: store.wrong[k] };
    }).sort((a, b) => b.date - a.date);

    const history = (store.history || []).slice().reverse();
    const lastQuiz = history.find((h) => h.type === "quiz");
    const lastExam = history.find((h) => h.type === "exam");

    view.innerHTML = `<div class="tool-hero">
      <span class="kicker">● 学习记录</span>
      <h1>错题本与进度</h1>
      <p>数据保存在当前浏览器。换电脑或清缓存前，先导出备份。</p>
    </div>

    <div class="quiz-head">
      <span class="score-pill">课程完成 ${doneCount()} / ${totalLessons}</span>
      <span class="score-pill">自测最高 ${store.quizBest || 0}</span>
      <span class="score-pill">上次自测 ${lastQuiz ? lastQuiz.score + "/" + lastQuiz.total : "—"}</span>
      <span class="score-pill">上次模考 ${lastExam ? lastExam.score + "/30" : "—"}</span>
    </div>

    <div class="section-title"><h2>错题本</h2><span>${wrongRows.length} 题</span></div>
    ${wrongRows.length ? wrongRows.map((r) => `<div class="err-item">
      <div class="msg">${r.kind === "quiz" ? "自测" : "模拟卷"} · 第 ${r.idx + 1} 题</div>
      <div class="cause">${fmt(r.text)}</div>
      <div class="fix"><a href="${r.link}">回去重做 →</a></div>
    </div>`).join("") : `<div class="ask-empty">还没有错题。做一遍自测或模拟卷，答错的会自动收进来。</div>`}

    <div class="section-title"><h2>考试记录</h2><span>最近 20 次</span></div>
    ${history.length ? `<div class="table-wrap"><table><thead><tr><th>时间</th><th>类型</th><th>得分</th></tr></thead><tbody>
      ${history.slice(0, 20).map((h) => `<tr><td>${new Date(h.date).toLocaleString()}</td><td>${h.type === "quiz" ? "阶段自测" : h.type === "chapter" ? "分章小测" : "期末模拟卷"}</td><td>${h.score} / ${h.total}</td></tr>`).join("")}
    </tbody></table></div>` : `<div class="ask-empty">还没有记录。</div>`}

    <div class="section-title"><h2>数据管理</h2></div>
    <div class="ask-box">
      <button class="btn btn-primary" id="exportBtn" type="button">导出学习记录</button>
      <button class="btn btn-ghost" id="importBtn" type="button">导入记录</button>
      <input type="file" id="importFile" accept=".json" style="display:none">
      <button class="btn btn-ghost" id="resetBtn" type="button" style="color:var(--danger)">重置全部进度</button>
    </div>
    <div class="callout tip"><span class="ico">💡</span><div>导出的 JSON 含完成标记、错题和成绩，换浏览器后导入即可接着学。</div></div>
    <div class="about-card" style="margin-top:18px">
      <h3>🔒 关于匿名统计</h3>
      <p>本站只统计「打开次数、各课阅读量」这类汇总数字，不记录 IP、不记录设备型号、不记录你看了哪一行。</p>
      <p>不想参与：<button class="link-btn" id="statToggle" type="button">${STAT.on() ? "关闭本站统计" : "重新开启统计"}</button></p>
    </div>`;

    setCrumb("学习记录");

    document.getElementById("exportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "cpp-progress-" + new Date().toISOString().slice(0, 10) + ".json";
      a.click();
      URL.revokeObjectURL(a.href);
    });

    document.getElementById("importBtn").addEventListener("click", () => document.getElementById("importFile").click());
    document.getElementById("importFile").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          store.done = Array.isArray(data.done) ? data.done : [];
          store.wrong = data.wrong || {};
          store.history = data.history || [];
          store.quizBest = data.quizBest || 0;
          save();
          renderSidebar();
          paintProgress();
          renderRecords();
        } catch (err) {
          alert("导入失败：文件不是有效的学习记录 JSON。");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetBtn").addEventListener("click", () => {
      if (!confirm("确定要重置全部进度、错题和成绩吗？此操作不可恢复。")) return;
      store.done = []; store.wrong = {}; store.history = []; store.quizBest = 0;
      save(); renderSidebar(); paintProgress(); renderRecords();
    });
  }

  /* ---------------- 全局搜索 ---------------- */
  function renderSearch() {
    view.innerHTML = `<div class="tool-hero">
      <span class="kicker">● 全站搜索</span>
      <h1>搜课、搜代码、搜题</h1>
      <p>输入关键词，从 18 课正文、代码、例题、习题、自测和模拟卷里找。</p>
    </div>
    <div class="ask-box">
      <input class="ask-input" id="searchQ" placeholder="例如：指针、构造函数、整数除法、switch">
      <button class="btn btn-primary" id="searchBtn" type="button">搜索</button>
    </div>
    <div class="ask-sugg">
      ${["指针", "构造函数", "整数除法", "数组越界", "重载", "文件"].map((s) => `<button type="button" data-s="${s}">${s}</button>`).join("")}
    </div>
    <div id="searchOut"><div class="ask-empty">输入关键词开始搜索。</div></div>`;
    setCrumb("全局搜索");

    const doSearch = (q) => {
      const out = document.getElementById("searchOut");
      if (!q.trim()) { out.innerHTML = `<div class="ask-empty">先输入关键词。</div>`; return; }
      const { terms, hits } = askOffline(q);
      if (!hits.length) { out.innerHTML = `<div class="ask-empty">没有找到相关内容，换个关键词试试。</div>`; return; }
      out.innerHTML = `<div style="font-size:13px;color:var(--muted);margin:6px 0">共 ${hits.length} 条：</div>` +
        hits.map((h) => {
          const link = h.type === "自测" ? "#/quiz" : h.type === "模拟卷" ? "#/exam" : h.type === "速查" ? "#/cheatsheet" : "#/lesson/" + h.lid;
          return `<div class="ask-result">
            <span class="type">${esc(h.type)}</span><span class="rtitle">${esc(h.title)}</span>
            <div class="rbody">${snip(h.text, terms)}</div>
            <a class="btn btn-ghost btn-sm" href="${link}">打开 →</a>
          </div>`;
        }).join("");
    };

    document.getElementById("searchBtn").addEventListener("click", () => doSearch(document.getElementById("searchQ").value));
    document.getElementById("searchQ").addEventListener("keydown", (e) => { if (e.key === "Enter") doSearch(e.target.value); });
    view.querySelectorAll(".ask-sugg button").forEach((b) => b.addEventListener("click", () => {
      document.getElementById("searchQ").value = b.getAttribute("data-s");
      doSearch(b.getAttribute("data-s"));
    }));
  }

  /* ---------------- 关于本站 ---------------- */
  function renderAbout() {
    const codeCount = COURSE.lessons.reduce((n, l) => n + (l.sections || []).filter((s) => s.code).length, 0);
    const hwCount = COURSE.lessons.reduce((n, l) => n + ((l.homework && l.homework.items) ? l.homework.items.length : 0), 0);
    const fillCount = COURSE.lessons.reduce((n, l) => n + ((l.fill && l.fill.length) ? l.fill.length : 0), 0);
    const deepCount = COURSE.lessons.reduce((n, l) => n + ((l.deep && l.deep.length) ? l.deep.length : 0), 0);
    view.innerHTML = `<div class="tool-hero">
      <span class="kicker">● 关于本站</span>
      <h1>C++ 通关计划</h1>
      <p>一个为「计算机高级语言程序设计（C/C++）」课程准备的离线学习站。当前版本 <b>v${APP_VERSION}</b>（2026-12-09）。</p>
    </div>

    <div class="about-card">
      <h3>📦 本站包含</h3>
      <p>${COURSE.meta.examLessons} 节考试范围课程 + 3 节拓展、${codeCount} 段可运行代码、15 道例题精讲（逐题运行过）、${deepCount} 个「再深入一点」讲解板块、${fillCount} 道可交互填空题、58 道练习、${hwCount} 道课后习题清单、12 题阶段自测、19 道期末模拟题、16 条报错对照、8 个板块考点速查。</p>
      <p>默认离线使用，不需要网络；「AI 问答 → 在线」为可选功能，使用时才会联网。学习进度保存在你自己的浏览器里。</p>
    </div>

    <div class="about-card">
      <h3>🧭 内容依据</h3>
      <p>章节结构依据课程大纲（第 1~6 章）整理；练习题参考配套习题集。完整的出处、文档与第三方服务清单见 <a class="board-link" href="#/refs">参考文献与应用网址</a>。</p>
      <p>示例代码与题目答案均经过实际运行核对。</p>
    </div>

    <div class="about-card">
      <h3>© 版权与所有权</h3>
      <p><b>本站（页面设计、站点结构、整理内容与原创代码示例）归 StevensonD 所有，© 2026 StevensonD. All rights reserved.</b></p>
      <p>课程课件、教材与配套习题的版权归原作者及出版社所有；本站为个人学习整理，非官方发布，仅用于学习交流，请勿用于商业用途。</p>
      <p>如需转载或引用本站内容，请注明来源「C++ 通关计划 · StevensonD」。</p>
      <div class="about-sign">
        <div class="logo">SD</div>
        <div><b>StevensonD</b><span>设计与维护 · 2026</span></div>
      </div>
    </div>

    <div class="about-card">
      <h3>🤖 关于 AI 问答</h3>
      <p>离线模式直接检索本站内容，不需要联网与密钥。</p>
      <p>在线模式接入 <b>DeepSeek</b>：接口与模型已预填默认值，回答由 DeepSeek 生成并标注来源，仅供学习参考；API Key 只保存在你的浏览器本地。</p>
    </div>`;
    setCrumb("关于本站");
  }

  /* ---------------- 填空判分 ---------------- */
  function normalizeAnswer(s) {
    return String(s)
      .replace(/[\uFF01-\uFF5E]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0))
      .replace(/[。，；：、“”‘’（）【】]/g, "")
      .replace(/\s+/g, "")
      .toLowerCase();
  }

  function checkFill(box, input) {
    let answers = [];
    try { answers = JSON.parse(input.getAttribute("data-answers") || "[]"); } catch (e) { answers = []; }
    const explain = input.getAttribute("data-explain") || "";
    const fb = box.querySelector(".fill-fb");
    const user = normalizeAnswer(input.value);
    if (!user) {
      fb.className = "fill-fb show warn";
      fb.innerHTML = "先输入答案，再点检查。";
      return;
    }
    const ok = answers.some((a) => normalizeAnswer(a) === user);
    fb.className = "fill-fb show " + (ok ? "ok" : "bad");
    fb.innerHTML = (ok ? "✓ 正确" : "✗ 再想想") + (explain ? `<div class="fb-explain">${fmt(explain)}</div>` : "");
    box.classList.toggle("right", ok);
    box.classList.toggle("wrong", !ok);
  }

  /* ---------------- 更新日志 ---------------- */
  function renderRefs() {
    const groups = window.REFS || [];
    view.innerHTML = `<div class="tool-hero">
      <span class="kicker">● 出处与链接</span>
      <h1>参考文献与应用网址</h1>
      <p>这里写的每个结论都能追到出处：课程与教材是内容依据，官方文档是语法查证来源，第三方服务是站点真正调用的接口。以后新增任何外部资料或服务，都会登记到这一页。</p>
    </div>
    ${groups.map((g) => `<div class="about-card">
      <h3>${esc(g.title)}</h3>
      ${g.note ? `<p class="ref-note">${fmt(g.note)}</p>` : ""}
      <ul class="ref-list">${(g.items || []).map((it) => `<li>
        <div class="ref-name">${esc(it.name)}</div>
        <div class="ref-meta">${esc(it.meta)}</div>
        <div class="ref-use"><b>用在哪：</b>${esc(it.use)}</div>
        ${it.url
          ? `<a class="ref-url" href="${attr(it.url)}" target="_blank" rel="noopener">${esc(it.url)}</a>`
          : `<span class="ref-url is-none">课程内部资料，无公开链接</span>`}
      </li>`).join("")}</ul>
    </div>`).join("")}
    <div class="about-card">
      <h3>📌 登记规则</h3>
      <p>本站每引入一份新的外部资料、教程、图片，或者任何一个第三方接口、统计、表单服务，都会在上面的表格里补一条：写清名称、出处或版本、用在哪、链接。</p>
      <p>如果发现某条链接失效、或某处引用没有标注来源，请告诉作者，会尽快补正。</p>
    </div>`;
    setCrumb("参考文献");
  }

  function renderChangelog() {
    const list = (EXTRA.changelog || []).slice();
    let html = `<div class="tool-hero">
      <span class="kicker">● 改了什么，都记在这</span>
      <h1>更新日志</h1>
      <p>只记影响使用的改动：内容勘误、功能新增、体验修补。你现在看的这一版是 v${esc(APP_VERSION)}。</p>
    </div>`;
    list.forEach((v) => {
      const cur = v.ver === APP_VERSION;
      html += `<div class="about-card log${cur ? " cur" : ""}">
        <div class="log-head">
          <h3>v${esc(v.ver)}${cur ? `<span class="log-badge">当前版本</span>` : ""}</h3>
          <span class="log-date">${esc(v.date)}${v.tag ? " · " + esc(v.tag) : ""}</span>
        </div>
        <ul class="log-list">${(v.items || []).map((t) => `<li>${fmt(t)}</li>`).join("")}</ul>
      </div>`;
    });
    html += `<div class="callout tip"><span class="ico">💡</span><div>发现内容有误或答案不对，把课号与题号写清楚告诉作者，确认后会反映在更新记录中。</div></div>`;
    view.innerHTML = html;
    setCrumb("更新日志");
  }

  /* ---------------- 使用统计（匿名计数，不含任何个人信息） ---------------- */
  const STAT = {
    ns: "stevensond-cpp",
    api: "https://abacus.jasoncameron.dev",
    offKey: "cpp-stats-off",
    on() { try { return localStorage.getItem(this.offKey) !== "1"; } catch (e) { return true; } },
    set(on) { try { localStorage.setItem(this.offKey, on ? "0" : "1"); } catch (e) {} }
  };
  const statCache = {};

  async function statHit(key) {
    if (!STAT.on() || navigator.onLine === false) return null;
    try {
      const r = await fetch(`${STAT.api}/hit/${STAT.ns}/${encodeURIComponent(key)}`, { cache: "no-store" });
      if (!r.ok) return null;
      const d = await r.json();
      if (d && typeof d.value === "number") { statCache[key] = d.value; return d.value; }
    } catch (e) { /* 离线或服务不可用，静默忽略 */ }
    return null;
  }

  async function statGet(key) {
    if (key in statCache) return statCache[key];
    try {
      const r = await fetch(`${STAT.api}/get/${STAT.ns}/${encodeURIComponent(key)}`, { cache: "no-store" });
      if (!r.ok) return null;
      const d = await r.json();
      if (d && typeof d.value === "number") { statCache[key] = d.value; return d.value; }
    } catch (e) { /* 静默 */ }
    return null;
  }

  const PAGE_STAT = {
    "#/": "p-home", "#/run": "p-run", "#/errors": "p-errors", "#/quiz": "p-quiz",
    "#/exam": "p-exam", "#/cheatsheet": "p-cheatsheet", "#/about": "p-about",
    "#/changelog": "p-changelog", "#/ask": "p-ask", "#/records": "p-records",
    "#/search": "p-search"
  };

  function trackPage(h) {
    let key = PAGE_STAT[h];
    const m = h.match(/^#\/lesson\/(\d+)/);
    if (m) key = "p-lesson" + String(m[1]).padStart(2, "0");
    if (!key) return;
    try {
      if (sessionStorage.getItem("cpp-seen-" + key)) return;
      sessionStorage.setItem("cpp-seen-" + key, "1");
    } catch (e) {}
    statHit(key);
  }

  function trackVisit() {
    if (!STAT.on()) return;
    let today = "";
    const now = new Date();
    today = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    let last = "";
    try { last = localStorage.getItem("cpp-last-visit") || ""; } catch (e) {}
    if (last !== today) {
      try { localStorage.setItem("cpp-last-visit", today); } catch (e) {}
      statHit("visits");
    }
    let dev = "";
    try { dev = localStorage.getItem("cpp-device") || ""; } catch (e) {}
    if (dev !== "1") {
      try { localStorage.setItem("cpp-device", "1"); } catch (e) {}
      statHit("devices");
    }
  }

  function statBar(label, value, max, extra) {
    const pct = max > 0 ? Math.max(2, Math.round((value / max) * 100)) : 0;
    return `<div class="bar-row">
      <span class="bar-label">${label}</span>
      <span class="bar-track"><i style="width:${pct}%"></i></span>
      <span class="bar-num">${value === null ? "—" : value}${extra || ""}</span>
    </div>`;
  }

  async function loadStats() {
    const grid = document.getElementById("statGrid");
    const barsBox = document.getElementById("statBars");
    const toolBox = document.getElementById("toolBars");
    if (!grid) return;
    grid.innerHTML = `<div class="stat-loading">正在读取汇总数据…</div>`;
    const ids = COURSE.lessons.map((l) => l.id);
    const [visits, devices, tools, ...lessonVals] = await Promise.all([
      statGet("visits"),
      statGet("devices"),
      Promise.all(["p-quiz", "p-exam", "p-ask", "p-board", "p-search"].map((k) => statGet(k))),
      ...ids.map((id) => statGet("p-lesson" + String(id).padStart(2, "0")))
    ]);
    const known = lessonVals.filter((v) => typeof v === "number");
    const totalRead = known.reduce((a, b) => a + b, 0);
    const covered = known.filter((v) => v > 0).length;
    if (!grid) return;
    grid.innerHTML = `
      <div class="stat-card"><b>${visits === null ? "—" : visits}</b><span>打开次数（每台设备每天记 1 次）</span></div>
      <div class="stat-card"><b>${devices === null ? "—" : devices}</b><span>独立设备</span></div>
      <div class="stat-card"><b>${totalRead}</b><span>课程阅读总量</span></div>
      <div class="stat-card"><b>${covered} / ${ids.length}</b><span>有阅读的课次</span></div>`;
    if (!barsBox) return;
    const max = Math.max(1, ...known);
    const rows = ids.map((id, i) => {
      const L = COURSE.lessons.find((x) => x.id === id) || { title: "" };
      const v = typeof lessonVals[i] === "number" ? lessonVals[i] : null;
      return { label: `第 ${id} 课 · ${L.title}`, v: v === null ? 0 : v };
    });
    const maxAll = Math.max(1, ...rows.map((r) => r.v));
    barsBox.innerHTML = rows.map((r) => statBar(esc(r.label), r.v, maxAll)).join("");
    if (toolBox) {
      const names = ["阶段自测", "期末模拟卷", "AI 问答", "留言板", "全局搜索"];
      const maxTool = Math.max(1, ...tools.filter((x) => typeof x === "number"));
      toolBox.innerHTML = names.map((n, i) => statBar(n, typeof tools[i] === "number" ? tools[i] : 0, maxTool)).join("");
    }
    const stamp = document.getElementById("statStamp");
    if (stamp) stamp.textContent = "更新于 " + new Date().toLocaleTimeString("zh-CN", { hour12: false });
  }

  function renderStats() {
    view.innerHTML = `<div class="tool-hero">
      <span class="kicker">● 匿名汇总</span>
      <h1>使用统计</h1>
      <p>这里只有「打开次数」这类数字：不记录 IP、不记录设备型号、不记录你看了哪一行。关掉统计后本站不再产生新的统计请求。</p>
    </div>
    <div class="stat-grid" id="statGrid"><div class="stat-loading">正在读取汇总数据…</div></div>
    <div class="stat-panel">
      <h3>各课阅读量</h3>
      <div class="stat-bars" id="statBars"><div class="stat-loading">正在读取…</div></div>
    </div>
    <div class="stat-panel">
      <h3>功能使用</h3>
      <div class="stat-bars" id="toolBars"></div>
    </div>
    <div class="stat-actions">
      <button class="btn btn-primary btn-sm" id="statRefresh" type="button">刷新数据</button>
      <button class="btn btn-ghost btn-sm" id="statToggle" type="button">${STAT.on() ? "关闭本站统计" : "重新开启统计"}</button>
      <span class="stat-stamp" id="statStamp"></span>
    </div>
    <div class="callout tip"><span class="ico">💡</span><div>数字偏小是正常的：站点刚上线，且只有每天第一次打开才计数。想看得更细的图表，可以把它接到自己的统计后台，替换 <code>STAT.api</code> 即可。</div></div>`;
    setCrumb("使用统计");
    loadStats();
  }

  /* ---------------- 留言板（公开留言，作者可查看与回复） ---------------- */
  const BOARD = {
    repo: "Stevenson-D/cpp-course",
    mark: "[留言]",
    cacheKey: "cpp-board-cache",
    ttl: 60 * 1000
  };

  function boardIssueUrl(name, lesson, text) {
    const title = BOARD.mark + " " + (name || "匿名同学") + (lesson ? " · 第 " + lesson + " 课" : "");
    const body = [
      "**昵称**：" + (name || "匿名同学"),
      "**相关课次**：" + (lesson ? "第 " + lesson + " 课" : "无"),
      "**时间**：" + new Date().toLocaleString("zh-CN", { hour12: false }),
      "",
      "---",
      "",
      text
    ].join("\n");
    return `https://github.com/${BOARD.repo}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }

  async function sendAnon(name, lesson, text, btn, tip) {
    const key = CFG.boardAccessKey;
    if (!key) return;
    const cool = Number(localStorage.getItem("cpp-board-cool") || 0);
    if (cool && Date.now() - cool < 60000) {
      if (tip) tip.textContent = "刚发过一条，等一分钟再发。";
      return;
    }
    const old = btn.textContent;
    btn.disabled = true;
    btn.textContent = "正在发送…";
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: "[C++ 通关计划] " + (name || "匿名同学") + (lesson ? " · 第 " + lesson + " 课" : ""),
          from_name: "C++ 通关计划留言板",
          "昵称": name || "匿名同学",
          "相关课次": lesson ? "第 " + lesson + " 课" : "无",
          "留言": text,
          botcheck: ""
        })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && String(data.success) === "true") {
        localStorage.setItem("cpp-board-cool", String(Date.now()));
        if (tip) tip.textContent = "已发送，作者会在上线后看到。谢谢！";
        const t = document.getElementById("boardText");
        if (t) t.value = "";
      } else {
        throw new Error(data.message || "服务暂不可用");
      }
    } catch (err) {
      if (tip) tip.textContent = "发送失败（" + err.message + "），可以改用「复制留言」。";
    } finally {
      btn.disabled = false;
      btn.textContent = old;
    }
  }

  function boardPlain(name, lesson, text) {
    return ["【留言】" + (name || "匿名同学"), lesson ? "相关课次：第 " + lesson + " 课" : "相关课次：无", "", text].join("\n");
  }

  function readBoardCache() {
    try {
      const raw = localStorage.getItem(BOARD.cacheKey);
      if (!raw) return null;
      const o = JSON.parse(raw);
      if (!o || !o.at || Date.now() - o.at > BOARD.ttl) return null;
      return o.items;
    } catch (e) { return null; }
  }

  function writeBoardCache(items) {
    try { localStorage.setItem(BOARD.cacheKey, JSON.stringify({ at: Date.now(), items })); } catch (e) {}
  }

  function parseBoardIssue(it) {
    const body = String(it.body || "");
    const nameM = body.match(/\*\*昵称\*\*[：:]\s*(.+)/);
    const lesM = body.match(/\*\*相关课次\*\*[：:]\s*(.+)/);
    let text = body;
    const cut = body.lastIndexOf("---");
    if (cut >= 0) text = body.slice(cut + 3);
    const reply = it.comments > 0 ? `<span class="board-reply">作者已回复 ${it.comments} 条</span>` : "";
    return {
      name: (nameM ? nameM[1] : "匿名同学").trim().slice(0, 24),
      lesson: lesM ? lesM[1].trim() : "",
      text: text.trim(),
      date: (it.created_at || "").slice(0, 10),
      url: it.html_url || "",
      reply
    };
  }

  function paintBoardList(items, note) {
    const box = document.getElementById("boardList");
    if (!box) return;
    if (note) { box.innerHTML = `<div class="board-empty">${note}</div>`; return; }
    if (!items.length) {
      box.innerHTML = `<div class="board-empty">还没有留言。第一条可以是你。</div>`;
      return;
    }
    box.innerHTML = items.map((m) => `<div class="board-item">
        <div class="board-head"><b>${esc(m.name)}</b>${m.lesson ? `<span class="board-tag">${esc(m.lesson)}</span>` : ""}<span class="board-date">${esc(m.date)}</span></div>
        <div class="board-text">${fmt(m.text)}</div>
        <div class="board-foot">${m.reply}<a class="board-link" href="${attr(m.url)}" target="_blank" rel="noopener">在原帖查看</a></div>
      </div>`).join("");
  }

  async function loadBoard(force) {
    const cached = force ? null : readBoardCache();
    if (cached) { paintBoardList(cached); return; }
    paintBoardList([], "正在读取留言…");
    try {
      const res = await fetch(`https://api.github.com/repos/${BOARD.repo}/issues?state=all&per_page=60&sort=created&direction=desc`, { cache: "no-store" });
      if (res.status === 403 || res.status === 429) {
        paintBoardList([], "读取太频繁了，被 GitHub 暂时限流，过几分钟再刷新。");
        return;
      }
      if (!res.ok) {
        paintBoardList([], "暂时读不到留言（可能没联网）。可以先点下面的按钮去发一条。");
        return;
      }
      const arr = await res.json();
      const items = (Array.isArray(arr) ? arr : [])
        .filter((it) => !it.pull_request && String(it.title || "").startsWith(BOARD.mark))
        .map(parseBoardIssue);
      writeBoardCache(items);
      paintBoardList(items);
    } catch (e) {
      paintBoardList([], "暂时读不到留言（可能没联网）。可以先点下面的按钮去发一条。");
    }
  }

  function renderBoard() {
    const opts = COURSE.lessons.map((l) => `<option value="${l.id}">第 ${l.id} 课 · ${esc(l.title)}</option>`).join("");
    view.innerHTML = `<div class="tool-hero">
      <span class="kicker">● 留言板</span>
      <h1>留言板</h1>
      <p>有讲错的地方、想加的内容、或者只是想打个招呼，都可以留在这里。留言公开可见，作者会逐条查看。</p>
    </div>
    <div class="board-form">
      <div class="board-row">
        <label>昵称<input id="boardName" type="text" maxlength="20" placeholder="匿名同学"></label>
        <label>相关课次<select id="boardLesson"><option value="">不指定</option>${opts}</select></label>
      </div>
      <label class="board-text-label">想说的话<textarea id="boardText" maxlength="600" rows="5" placeholder="例如：第 8 课指针和数组那段，能不能再补一个例子？"></textarea></label>
      <div class="board-actions">
        ${CFG.boardAccessKey
          ? '<button class="btn btn-primary" id="boardAnon" type="button">匿名发送</button>'
          : '<button class="btn btn-primary" id="boardCopy" type="button">复制留言</button>'}
        ${CFG.boardAccessKey ? '<button class="btn btn-ghost" id="boardCopy" type="button">复制留言</button>' : ""}
        <span class="board-hint">${CFG.boardAccessKey
          ? "匿名发送不用注册、不用登录，只有作者能看到；想公开讨论可以走下面的 GitHub 入口。"
          : "复制这段文字发给作者即可。"}</span>
      </div>
      <div class="board-alt">想在公开列表里留一条（所有人可见）？<button class="link-btn" id="boardGo" type="button">用 GitHub 账号发布</button></div>
    </div>
    <div class="board-list" id="boardList"><div class="board-empty">正在读取留言…</div></div>
    <div class="stat-actions">
      <button class="btn btn-ghost btn-sm" id="boardRefresh" type="button">刷新留言</button>
    </div>`;
    setCrumb("留言板");
    loadBoard(false);
  }

  view.addEventListener("click", (e) => {
    if (e.target.closest("#statRefresh")) { loadStats(); return; }
    if (e.target.closest("#statToggle")) {
      const next = !STAT.on();
      STAT.set(next);
      e.target.textContent = next ? "关闭本站统计" : "重新开启统计";
      if (next) { trackVisit(); loadStats(); }
      return;
    }
    if (e.target.closest("#boardRefresh")) { loadBoard(true); return; }
    if (e.target.closest("#boardAnon")) {
      const nameEl = document.getElementById("boardName");
      const lesEl = document.getElementById("boardLesson");
      const txtEl = document.getElementById("boardText");
      const txt = txtEl ? txtEl.value.trim() : "";
      const tip = document.querySelector(".board-hint");
      if (!txt) { if (tip) tip.textContent = "先写点内容再发。"; return; }
      sendAnon(nameEl ? nameEl.value : "", lesEl ? lesEl.value : "", txt, e.target.closest("#boardAnon"), tip);
      return;
    }
    if (e.target.closest("#boardGo") || e.target.closest("#boardCopy")) {
      const nameEl = document.getElementById("boardName");
      const lesEl = document.getElementById("boardLesson");
      const txtEl = document.getElementById("boardText");
      const name = nameEl ? nameEl.value : "";
      const les = lesEl ? lesEl.value : "";
      const txt = txtEl ? txtEl.value.trim() : "";
      const tip = document.querySelector(".board-hint");
      if (!txt) { if (tip) tip.textContent = "先写点内容再发。"; return; }
      if (e.target.closest("#boardGo")) {
        window.open(boardIssueUrl(name, les, txt), "_blank", "noopener");
        if (tip) tip.textContent = "已在新标签页打开 GitHub，登录后点提交即可。";
      } else {
        copyText(boardPlain(name, les, txt));
        if (tip) tip.textContent = "已复制，粘贴到班级群或发给作者都行。";
      }
      return;
    }
  });

  /* ---------------- AI 问答 ---------------- */
  let askIndex = null;
  let askMode = "offline";
  let chatLog = [];

  function buildAskIndex() {
    if (askIndex) return askIndex;
    const docs = [];
    const push = (lid, type, title, text) => {
      const t = String(text || "").trim();
      if (t) docs.push({ lid, type, title, text: t });
    };
    COURSE.lessons.forEach((l) => {
      push(l.id, "课程", l.title, [l.lead, (l.goals || []).join(" ")].join(" "));
      (l.sections || []).forEach((s) => {
        push(l.id, "知识点", l.title + " · " + s.h, [s.h, (s.p || []).join(" "), (s.ul || []).join(" "), (s.ol || []).join(" "), s.note || ""].join(" "));
        if (s.code) push(l.id, "代码", l.title + " · " + s.h, s.code);
      });
      (l.deep || []).forEach((d) => push(l.id, "深入", l.title + " · " + d.title, (d.p || []).join(" ")));
      (l.fill || []).forEach((f) => push(l.id, "小测", l.title, f.q.replace(/______/g, "（答案）") + " " + (f.explain || "")));
      ((l.homework && l.homework.items) || []).forEach((h) => push(l.id, "习题", l.title, h.title + " " + (h.hint || "")));
    });
    (EXTRA.cheatsheet || []).forEach((c) => c.rows.forEach((r) => push(0, "速查", c.title, r[0] + "：" + r[1])));
    (EXTRA.quiz || []).forEach((q, i) => push(0, "自测", "自测 第 " + (i + 1) + " 题", q.q + " " + q.options.join(" ") + " " + q.why));
    (EXTRA.exam || []).forEach((part) => part.items.forEach((it, i) => push(0, "模拟卷", "模拟卷 · " + part.title, it.q + " " + (it.options || []).join(" ") + " " + it.ans + " " + (it.why || ""))));
    askIndex = docs;
    return docs;
  }

  function askTerms(q) {
    const raw = String(q).toLowerCase().replace(/[^\w\u4e00-\u9fa5]+/g, " ").split(" ").filter(Boolean);
    const set = new Set(raw);
    raw.forEach((w) => {
      if (/[\u4e00-\u9fa5]/.test(w)) {
        for (let i = 0; i + 1 < w.length; i++) set.add(w.slice(i, i + 2));
      }
    });
    return Array.from(set).filter((t) => t.length >= 2 || /[a-z0-9]/i.test(t));
  }

  function askOffline(q) {
    const docs = buildAskIndex();
    const terms = askTerms(q);
    if (!terms.length) return { terms, hits: [] };
    const hits = [];
    docs.forEach((d) => {
      const title = d.title.toLowerCase();
      const text = d.text.toLowerCase();
      let score = 0;
      terms.forEach((t) => {
        if (title.includes(t)) score += 6;
        let idx = text.indexOf(t);
        let c = 0;
        while (idx >= 0 && c < 6) { c++; idx = text.indexOf(t, idx + t.length); }
        score += c;
      });
      if (score > 0) hits.push(Object.assign({}, d, { score }));
    });
    hits.sort((a, b) => b.score - a.score);
    return { terms, hits: hits.slice(0, 6) };
  }

  function snip(text, terms) {
    const lower = text.toLowerCase();
    let pos = -1;
    for (const t of terms) { const i = lower.indexOf(t); if (i >= 0 && (pos < 0 || i < pos)) pos = i; }
    if (pos < 0) pos = 0;
    const start = Math.max(0, pos - 50);
    let s = text.slice(start, start + 180).replace(/\s+/g, " ");
    if (start > 0) s = "…" + s;
    if (start + 180 < text.length) s += "…";
    let out = esc(s);
    terms.forEach((t) => {
      const re = new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
      out = out.replace(re, (m) => `<mark>${m}</mark>`);
    });
    return out;
  }

  function renderAsk() {
    const cfg = getAiCfg();
    view.innerHTML = `<div class="tool-hero">
      <span class="kicker">● 学习中遇到问题，先问这里</span>
      <h1>AI 问答</h1>
      <p>默认使用「离线知识库」：不需要联网、不需要密钥，直接从 18 课里找答案。也可以接入在线大模型。</p>
    </div>

    <div class="ask-tabs">
      <button class="ask-tab ${askMode === "offline" ? "active" : ""}" data-mode="offline" type="button">离线知识库（推荐）</button>
      <button class="ask-tab ${askMode === "online" ? "active" : ""}" data-mode="online" type="button">DeepSeek 在线问答</button>
    </div>

    <div class="ask-panel ${askMode === "offline" ? "active" : ""}" data-panel="offline">
      <div class="ask-sugg">
        ${["指针和引用有什么区别", "整数除法为什么会丢小数", "构造函数和析构函数的顺序", "switch 漏 break 会怎样", "数组名 a 和 &a[0] 的区别", "静态成员为什么要在类外定义"]
          .map((s) => `<button type="button" data-q="${esc(s)}">${esc(s)}</button>`).join("")}
      </div>
      <div class="ask-box">
        <input class="ask-input" id="offlineQ" placeholder="输入你的问题，例如：为什么 7/2 等于 3 而不是 3.5？">
        <button class="btn btn-primary" id="offlineBtn" type="button">提问</button>
      </div>
      <div id="offlineOut"></div>
      <div class="callout tip"><span class="ico">💡</span><div>离线问答是「检索式」的：它会找到课程里最相关的段落、代码和习题，并给出原文与跳转链接。想让它像老师一样组织语言，用右边的在线模式。</div></div>
    </div>

    <div class="ask-panel ${askMode === "online" ? "active" : ""}" data-panel="online">
      <div class="callout good"><span class="ico">🤖</span><div><b>在线回答由 DeepSeek 提供</b>。接口与模型已预填默认值，填入你的 API Key 即可；回答为模型生成，仅供学习参考，请自行核对。<br>⚠ 不要在公用电脑保存 Key；建议使用可随时撤销的低额度 Key。公开分享时请改为服务端代理，不要让访客直接填写。</div></div>
      <div class="ai-cfg">
        <div class="row"><span>接口地址</span><input id="aiBase" placeholder="https://api.deepseek.com/v1" value="${esc(cfg.base || "https://api.deepseek.com/v1")}"></div>
        <div class="row"><span>模型</span><input id="aiModel" placeholder="deepseek-chat" value="${esc(cfg.model || "deepseek-chat")}"></div>
        <div class="row"><span>API Key</span><input id="aiKey" type="password" placeholder="sk-..." value="${esc(cfg.key || "")}"></div>
        <div class="row" style="display:flex;gap:10px;align-items:center;grid-column:1 / -1"><span></span><button class="btn btn-ghost btn-sm" id="aiSave" type="button">保存配置</button>
          <span style="font-size:12px;color:var(--muted)">配置只保存在你的浏览器里，不会上传到别处</span></div>
      </div>
      <div class="chat" id="chatLog"></div>
      <div class="ask-box">
        <input class="ask-input" id="onlineQ" placeholder="问一个 C++ 问题，例如：为什么拷贝构造的参数必须是引用？">
        <button class="btn btn-primary" id="onlineBtn" type="button">发送</button>
      </div>
      <div class="callout warn"><span class="ico">⚠</span><div>浏览器直连大模型接口可能被 CORS 拦截，若报网络错误，请改用支持浏览器调用的服务或本地代理。没有密钥时请用离线模式。</div></div>
    </div>`;

    setCrumb("AI 问答");

    view.querySelectorAll(".ask-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        askMode = btn.getAttribute("data-mode");
        view.querySelectorAll(".ask-tab").forEach((b) => b.classList.toggle("active", b === btn));
        view.querySelectorAll(".ask-panel").forEach((p) => p.classList.toggle("active", p.getAttribute("data-panel") === askMode));
      });
    });

    const doOffline = (q) => {
      const out = document.getElementById("offlineOut");
      if (!q.trim()) { out.innerHTML = `<div class="ask-empty">先输入问题再提问。</div>`; return; }
      const { terms, hits } = askOffline(q);
      if (!hits.length) {
        out.innerHTML = `<div class="ask-empty">课程内容里没有直接匹配的段落。换个关键词试试（例如只输入「指针」「构造函数」「switch」）。</div>`;
        return;
      }
      out.innerHTML = `<div style="font-size:13px;color:var(--muted);margin:6px 0">找到 ${hits.length} 条相关内容：</div>` +
        hits.map((h) => `<div class="ask-result">
          <span class="type">${esc(h.type)}</span><span class="rtitle">${esc(h.title)}</span>
          <div class="rbody">${snip(h.text, terms)}</div>
          ${h.lid ? `<a class="btn btn-ghost btn-sm" href="#/lesson/${h.lid}">去第 ${h.lid} 课看全文 →</a>` : `<a class="btn btn-ghost btn-sm" href="#/cheatsheet">打开考点速查表 →</a>`}
        </div>`).join("");
    };

    document.getElementById("offlineBtn").addEventListener("click", () => doOffline(document.getElementById("offlineQ").value));
    document.getElementById("offlineQ").addEventListener("keydown", (e) => { if (e.key === "Enter") doOffline(e.target.value); });
    view.querySelectorAll(".ask-sugg button").forEach((b) => {
      b.addEventListener("click", () => {
        document.getElementById("offlineQ").value = b.getAttribute("data-q");
        doOffline(b.getAttribute("data-q"));
      });
    });

    document.getElementById("aiSave").addEventListener("click", () => {
      saveAiCfg({
        base: document.getElementById("aiBase").value.trim(),
        model: document.getElementById("aiModel").value.trim(),
        key: document.getElementById("aiKey").value.trim(),
      });
      const btn = document.getElementById("aiSave");
      btn.textContent = "已保存 ✓";
      setTimeout(() => { btn.textContent = "保存配置"; }, 1500);
    });

    const sendOnline = () => {
      const q = document.getElementById("onlineQ").value.trim();
      if (!q) return;
      document.getElementById("onlineQ").value = "";
      chatLog.push({ role: "user", content: q });
      paintChat();
      askOnline(q).then((ans) => {
        chatLog.push({ role: "bot", content: ans });
        paintChat();
      }).catch((err) => {
        chatLog.push({ role: "err", content: "请求失败：" + err.message });
        paintChat();
      });
    };
    document.getElementById("onlineBtn").addEventListener("click", sendOnline);
    document.getElementById("onlineQ").addEventListener("keydown", (e) => { if (e.key === "Enter") sendOnline(); });
    paintChat();
  }

  function paintChat() {
    const box = document.getElementById("chatLog");
    if (!box) return;
    box.innerHTML = chatLog.map((m) => {
      const who = m.role === "user" ? "你" : m.role === "err" ? "错误" : "DeepSeek";
      return `<div class="msg ${m.role}"><span class="who">${who}</span>${esc(m.content)}</div>`;
    }).join("") || `<div class="ask-empty">还没有对话。先在下面输入一个问题。</div>`;
    box.scrollTop = box.scrollHeight;
  }

  function getAiCfg() {
    try { return JSON.parse(localStorage.getItem("cpp-ai-cfg") || "{}"); } catch (e) { return {}; }
  }
  function saveAiCfg(cfg) {
    try { localStorage.setItem("cpp-ai-cfg", JSON.stringify(cfg)); } catch (e) {}
  }

  async function askOnline(q) {
    const cfg = getAiCfg();
    if (!cfg.key || !cfg.base) throw new Error("还没有配置接口地址或 API Key，请先在上方填写并保存。");
    const base = cfg.base.replace(/\/+$/, "");
    const system = "你是《计算机高级语言程序设计（C/C++）》课程的助教，面向正在学习本课程的学生。"
      + "课程覆盖：第1章初识C++、第2章数据类型与表达式、第3章语句控制结构、第4章复合类型（引用/数组/指针/枚举/结构体/string/vector）、第5章函数、第6章类。"
      + "回答要求：先给结论，再给最小可运行示例代码，最后指出考试易错点；控制在 400 字以内；使用简体中文。";
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 45000);
    try {
      const res = await fetch(base + "/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + cfg.key },
        body: JSON.stringify({
          model: cfg.model || "deepseek-chat",
          temperature: 0.3,
          messages: [{ role: "system", content: system }]
            .concat(chatLog.filter((m) => m.role === "user" || m.role === "bot").slice(-6).map((m) => ({ role: m.role === "bot" ? "assistant" : "user", content: m.content })))
            .concat([{ role: "user", content: q }]),
        }),
        signal: ctrl.signal,
      });
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error("HTTP " + res.status + " " + txt.slice(0, 120));
      }
      const data = await res.json();
      const ans = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (!ans) throw new Error("接口没有返回内容，检查模型名是否正确。");
      return ans.trim();
    } finally {
      clearTimeout(timer);
    }
  }

  /* ---------------- 路由 ---------------- */
  function setCrumb(...parts) {
    crumb.innerHTML = parts.map((p, i) => (i === 0 ? `<b>${p}</b>` : `<span>›</span><span>${p}</span>`)).join("");
  }

  function route() {
    stopExamTimer();
    const h = location.hash || "#/";
    trackPage(h);
    const m = h.match(/^#\/lesson\/(\d+)/);
    if (m) renderLesson(Number(m[1]));
    else if (h === "#/run") renderRun();
    else if (h === "#/errors") renderErrors();
    else if (h === "#/quiz") renderQuiz();
    else if (h === "#/exam") renderExam();
    else if (h === "#/cheatsheet") renderCheatsheet();
    else if (h === "#/about") renderAbout();
    else if (h === "#/refs") renderRefs();
    else if (h === "#/changelog") renderChangelog();
    else if (h.indexOf("#/stats") === 0) {
      const km = h.match(/[?&]k=([^&]+)/);
      const k = km ? decodeURIComponent(km[1]) : "";
      if (k && k === STAT_KEY) renderStats();
      else { history.replaceState(null, "", "#/"); renderHome(); }
    }
    else if (h === "#/ask") renderAsk();
    else if (h === "#/records") renderRecords();
    else if (h === "#/search") renderSearch();
    else renderHome();

    highlightActive(h);
    paintProgress();
    closeDrawer();
  }

  function highlightActive(h) {
    document.querySelectorAll(".nav-item").forEach((a) => {
      a.classList.toggle("active", a.getAttribute("data-nav") === h);
    });
    const m = h.match(/^#\/lesson\/(\d+)/);
    if (m) {
      const a = document.querySelector(`.nav-item[data-nav="#/lesson/${m[1]}"]`);
      if (a) a.classList.add("active");
    }
  }

  /* ---------------- 事件 ---------------- */
  view.addEventListener("click", (e) => {
    const copy = e.target.closest(".copy");
    if (copy) {
      const pre = copy.closest(".code").querySelector("pre");
      const text = pre.textContent;
      navigator.clipboard.writeText(text).then(() => {
        const old = copy.textContent;
        copy.textContent = "已复制 ✓";
        setTimeout(() => { copy.textContent = old; }, 1400);
      }).catch(() => {
        const ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        document.execCommand("copy"); ta.remove();
        copy.textContent = "已复制 ✓";
        setTimeout(() => { copy.textContent = "复制"; }, 1400);
      });
      return;
    }

    const hintBtn = e.target.closest(".hint-btn");
    if (hintBtn) {
      const hint = hintBtn.nextElementSibling;
      const open = hint.classList.toggle("open");
      hintBtn.textContent = open ? "收起提示" : "看提示";
      return;
    }

    const fillCheck = e.target.closest(".fill-check");
    if (fillCheck) {
      const box = fillCheck.closest(".fill");
      checkFill(box, box.querySelector(".fill-in"));
      return;
    }

    const fillShow = e.target.closest(".fill-show");
    if (fillShow) {
      const box = fillShow.closest(".fill");
      const input = box.querySelector(".fill-in");
      let answers = [];
      try { answers = JSON.parse(input.getAttribute("data-answers") || "[]"); } catch (err) {}
      input.value = answers[0] || "";
      const explain = input.getAttribute("data-explain") || "";
      const fb = box.querySelector(".fill-fb");
      fb.className = "fill-fb show";
      fb.innerHTML = "参考答案已填入。" + (explain ? `<div class="fb-explain">${fmt(explain)}</div>` : "");
      box.classList.remove("right", "wrong");
      return;
    }

    const doneBtn = e.target.closest("#doneBtn");
    if (doneBtn) {
      const id = Number(doneBtn.getAttribute("data-id"));
      if (isDone(id)) store.done = store.done.filter((x) => x !== id);
      else store.done.push(id);
      save();
      renderSidebar();
      renderLesson(id);
      paintProgress();
    }
  });

  document.getElementById("themeBtn").addEventListener("click", () => {
    store.theme = store.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", store.theme);
    save();
  });

  const openDrawer = () => { sidebar.classList.add("open"); sidebar.inert = false; scrim.classList.add("show"); document.getElementById("menuBtn").setAttribute("aria-expanded", "true"); };
  const closeDrawer = () => { sidebar.classList.remove("open"); scrim.classList.remove("show"); document.getElementById("menuBtn").setAttribute("aria-expanded", "false"); if (window.matchMedia("(max-width: 1024px)").matches) sidebar.inert = true; };
  document.getElementById("menuBtn").addEventListener("click", openDrawer);
  scrim.addEventListener("click", closeDrawer);

  sidebar.addEventListener("click", (e) => {
    if (e.target.closest(".nav-item")) closeDrawer();
  });

  view.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("opt")) { e.preventDefault(); e.target.click(); return; }
    if (e.key === "Escape") { closeDrawer(); return; }
    if (e.key === "Enter" && e.target.classList.contains("fill-in")) {
      const box = e.target.closest(".fill");
      checkFill(box, e.target);
    }
  });

  window.addEventListener("hashchange", route);

  /* ---------------- 版本检查 ---------------- */
  const APP_VERSION = "1.8.1";
  const CFG = window.SITE_CONFIG || {};
  const STAT_KEY = String(CFG.statsKey || "sd-stats-2026");

  function showUpdateBar(info) {
    if (document.getElementById("updateBar")) return;
    const bar = document.createElement("div");
    bar.id = "updateBar";
    bar.className = "update-bar";
    bar.innerHTML = `<span>发现新版本 ${esc(info.version)}${info.date ? "（" + esc(info.date) + "）" : ""}，完成后刷新即可。</span>
      <button type="button" class="btn btn-primary btn-sm" id="updateReload">立即刷新</button>
      <button type="button" class="btn btn-ghost btn-sm" id="updateLater">稍后</button>`;
    document.body.appendChild(bar);
    document.getElementById("updateReload").addEventListener("click", () => {
      const u = new URL(location.href);
      u.searchParams.set("t", Date.now());
      location.replace(u.toString());
    });
    document.getElementById("updateLater").addEventListener("click", () => bar.remove());
  }

  async function checkUpdate() {
    if (!/^https?:/i.test(location.protocol)) return;
    try {
      const res = await fetch("version.json?t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) return;
      const info = await res.json();
      if (info && info.version && info.version !== APP_VERSION) showUpdateBar(info);
    } catch (e) { /* 离线时忽略 */ }
  }
  /* ---------------- 启动 ---------------- */
  if (location.search) { try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {} }
  document.documentElement.setAttribute("data-theme", store.theme || "light");
  renderSidebar();
  paintProgress();
  const logLabel = document.querySelector(".nav-log-label");
  if (logLabel) logLabel.textContent = "更新日志 v" + APP_VERSION;
  route();
  trackVisit();
  checkUpdate();
})();

