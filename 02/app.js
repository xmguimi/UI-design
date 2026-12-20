/* 02 画廊的交互层。
   区块本体在 blocks.js 里（window.__BENCHO），这里只管页面：
   网格、缩略图挂载、详情浮层、源码面板、复制、明暗、音效。 */
(function () {
  "use strict";

  var META = window.__BENCHO_META || [];
  var APP = window.__BENCHO || {};
  var ORDER = ["Hover", "Press", "Drag", "Swipe", "Select", "Type", "Slide", "Other"];

  var $ = function (id) { return document.getElementById(id); };
  var grid = $("grid"), groups = $("groups"), count = $("count"), empty = $("empty");
  var sheet = $("sheet"), panel = $("panel"), stage = $("stage"), veil = $("veil");
  var codeBody = $("codeBody"), tabs = $("tabs"), qInput = $("q");
  var state = {
    query: "",
    active: null,
    tab: "tsx",
    srcReady: false,
    roots: {},          // slug -> { root, el, t }
    filtered: META.slice(),
  };

  /* ── 小工具 ─────────────────────────────────────────── */

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  var KEY = /^(import|from|export|default|const|let|var|function|return|if|else|for|while|of|in|new|class|extends|type|interface|as|await|async|try|catch|throw|typeof|instanceof|null|undefined|true|false|void|switch|case|break|continue|this|super)$/;

  function highlight(src) {
    var out = "", i = 0, n = src.length, c, j, end;
    while (i < n) {
      c = src[i];
      if (c === "/" && src[i + 1] === "/") {
        j = src.indexOf("\n", i); end = j < 0 ? n : j;
        out += '<span class="t-com">' + esc(src.slice(i, end)) + "</span>"; i = end; continue;
      }
      if (c === "/" && src[i + 1] === "*") {
        j = src.indexOf("*/", i + 2); end = j < 0 ? n : j + 2;
        out += '<span class="t-com">' + esc(src.slice(i, end)) + "</span>"; i = end; continue;
      }
      if (c === '"' || c === "'" || c === "`") {
        j = i + 1;
        while (j < n) {
          if (src[j] === "\\") { j += 2; continue; }
          if (src[j] === c) { j++; break; }
          if (c !== "`" && src[j] === "\n") break;
          j++;
        }
        out += '<span class="t-str">' + esc(src.slice(i, j)) + "</span>"; i = j; continue;
      }
      if (c >= "0" && c <= "9") {
        j = i; while (j < n && /[0-9a-fx._]/i.test(src[j])) j++;
        out += '<span class="t-num">' + esc(src.slice(i, j)) + "</span>"; i = j; continue;
      }
      if (/[A-Za-z_$]/.test(c)) {
        j = i; while (j < n && /[A-Za-z0-9_$]/.test(src[j])) j++;
        var w = src.slice(i, j);
        out += KEY.test(w) ? '<span class="t-key">' + w + "</span>" : w;
        i = j; continue;
      }
      out += esc(c); i++;
    }
    return out;
  }

  var toastEl = $("toast"), toastT = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    requestAnimationFrame(function () { toastEl.classList.add("show"); });
    clearTimeout(toastT);
    toastT = setTimeout(function () {
      toastEl.classList.remove("show");
      toastT = setTimeout(function () { toastEl.hidden = true; }, 260);
    }, 1500);
  }

  function copy(text, btn) {
    var done = function () {
      toast("已复制");
      if (btn) { btn.classList.add("done"); setTimeout(function () { btn.classList.remove("done"); }, 900); }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("复制失败，请手动选中"); }
      ta.remove();
    }
  }

  function findMeta(slug) {
    for (var i = 0; i < META.length; i++) if (META[i].slug === slug) return META[i];
    return null;
  }

  /* ── 侧栏 + 网格 ─────────────────────────────────────── */

  function renderGroups() {
    var html = "";
    ORDER.forEach(function (cat) {
      var items = state.filtered.filter(function (b) { return b.category === cat; });
      if (!items.length) return;
      html += '<div class="g-ghead"><span>' + cat + "</span><span>" + items.length + "</span></div>";
      items.forEach(function (b) {
        html += '<button class="g-gitem" data-slug="' + b.slug + '">' +
          "<span>" + esc(b.titleZh) + "</span><span>" + esc(b.slug) + "</span></button>";
      });
    });
    groups.innerHTML = html;
  }

  function cardHtml(b, i) {
    return '<article class="g-card" data-slug="' + b.slug + '" tabindex="0" role="button" ' +
      'aria-label="' + esc(b.titleZh) + '" style="--d:' + Math.min(i * 18, 360) + 'ms">' +
      '<div class="g-thumb"><div class="g-thumb-scale"><div class="g-thumb-stage"></div></div></div>' +
      '<div class="g-meta"><div class="g-meta-l"><b>' + esc(b.titleZh) + "</b><span>" + esc(b.title) + "</span></div>" +
      '<span class="g-tag">' + b.category + "</span></div></article>";
  }

  function renderGrid() {
    grid.innerHTML = state.filtered.map(cardHtml).join("");
    empty.hidden = state.filtered.length > 0;
    count.textContent = state.filtered.length + " / " + META.length + " 个区块";
    observe();
  }

  /* 缩略图只在进视口时挂载，滚远了就卸掉，43 张同时跑会太费 */
  var io = null;
  function observe() {
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var card = en.target.closest(".g-card");
        var slug = card && card.getAttribute("data-slug");
        if (!slug) return;
        if (en.isIntersecting) mountThumb(slug);
        else unmountThumb(slug, true);
      });
    }, { rootMargin: "320px 0px", threshold: 0.01 });
    Array.prototype.forEach.call(grid.querySelectorAll(".g-thumb"), function (el) { io.observe(el); });
  }

  function mountThumb(slug) {
    var rec = state.roots[slug];
    if (rec) { clearTimeout(rec.t); return; }
    var card = grid.querySelector('.g-card[data-slug="' + slug + '"]');
    if (!card) return;
    var host = card.querySelector(".g-thumb-stage");
    var root = APP.mount(host, slug);
    state.roots[slug] = { root: root, el: host, t: 0 };
  }

  function unmountThumb(slug, delay) {
    var rec = state.roots[slug];
    if (!rec) return;
    clearTimeout(rec.t);
    var go = function () {
      try { rec.root.unmount(); } catch (e) {}
      rec.el.innerHTML = "";
      delete state.roots[slug];
    };
    if (delay) rec.t = setTimeout(go, 600); else go();
  }

  /* 卡片按列宽换缩放比，保证整块 900×600 能放进缩略图 */
  function fitThumbs() {
    var cards = grid.querySelectorAll(".g-card");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var thumb = card.querySelector(".g-thumb");
      /* 900×600 的舞台缩进缩略图，再放大一点，别让组件缩成一颗芝麻 */
      var scale = Math.min(thumb.clientWidth / 900, thumb.clientHeight / 600) * 1.22;
      card.querySelector(".g-thumb-scale").style.setProperty("--s", scale.toFixed(4));
    }
  }

  /* ── 筛选 ───────────────────────────────────────────── */

  function applyFilter() {
    var q = state.query.trim().toLowerCase();
    state.filtered = !q ? META.slice() : META.filter(function (b) {
      return (b.slug + " " + b.title + " " + b.titleZh + " " + b.desc + " " + b.descZh + " " + b.category)
        .toLowerCase().indexOf(q) >= 0;
    });
    renderGroups();
    renderGrid();
    fitThumbs();
  }

  /* ── 详情 ───────────────────────────────────────────── */

  function loadSources(done) {
    if (state.srcReady) return done();
    var s = document.createElement("script");
    s.src = "sources.js";
    s.onload = function () { state.srcReady = true; done(); };
    s.onerror = function () { toast("源码文件没加载上"); done(); };
    document.body.appendChild(s);
  }

  function importSnippet(b) {
    var name = b.file.split("/").pop().replace(/\.tsx$/, "");
    var dir = "./" + b.slug;
    return 'import "./tokens.css"; // 全项目加一次\n' +
      'import { ' + name + ' } from "' + dir + "/" + name + '";\n' +
      'import "' + dir + "/" + name + '.css";\n\n<' + name + " />";
  }

  function renderInfo(b) {
    var pills = '<span class="g-pill">' + b.category + "</span>" +
      b.deps.map(function (d) { return '<span class="g-pill plain">' + esc(d) + "</span>"; }).join("");
    $("pills").innerHTML = pills;
    $("dTitle").textContent = b.titleZh;
    $("dEn").textContent = b.title;
    $("dDesc").textContent = b.descZh;
    $("stageSlug").textContent = b.file;
    var chips = '<span class="g-chip file">' + esc(b.file) + "</span>";
    if (b.css) chips += '<span class="g-chip file">' + esc(b.css) + "</span>";
    chips += '<span class="g-chip">' + esc(b.slug) + "</span>";
    $("dChips").innerHTML = chips;
  }

  function renderCode() {
    var b = state.active ? findMeta(state.active) : null;
    if (!b) return;
    var src = (window.__BENCHO_SRC || {})[b.slug];
    if (!src) { codeBody.innerHTML = ""; tabs.innerHTML = ""; return; }

    var files = [src.tsx];
    if (src.css) files.push(src.css);
    tabs.innerHTML = files.map(function (f, i) {
      var key = i === 0 ? "tsx" : "css";
      return '<button class="g-tab' + (state.tab === key ? " on" : "") + '" data-tab="' + key + '">' +
        esc(f.name) + "</button>";
    }).join("");

    var cur = state.tab === "css" && src.css ? src.css : src.tsx;
    codeBody.innerHTML = highlight(cur.text);
    $("code").scrollTop = 0;
  }

  function open(slug) {
    var b = findMeta(slug);
    if (!b) return;

    // 先把旧实例卸掉，避免状态残留
    if (state.active && state.active !== slug) {
      var old = stage.firstElementChild;
      if (old && old.__root) { try { old.__root.unmount(); } catch (e) {} }
    }

    state.active = slug;
    state.tab = "tsx";

    var host = document.createElement("div");
    if (stage.firstElementChild) stage.innerHTML = "";
    stage.appendChild(host);
    host.__root = APP.mount(host, slug);

    renderInfo(b);
    renderCode();
    loadSources(renderCode);

    // 从卡片位置长出来
    var card = grid.querySelector('.g-card[data-slug="' + slug + '"]');
    sheet.hidden = false;
    panel.style.transition = "none";
    if (card) {
      var r = card.getBoundingClientRect(), p = panel.getBoundingClientRect();
      var dx = (r.left + r.width / 2) - (p.left + p.width / 2);
      var dy = (r.top + r.height / 2) - (p.top + p.height / 2);
      var sx = Math.max(0.12, r.width / p.width), sy = Math.max(0.12, r.height / p.height);
      panel.style.transform = "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ")";
      panel.style.opacity = "0";
    }
    requestAnimationFrame(function () {
      sheet.classList.add("open");
      setTimeout(function () {
        panel.style.transition = "";
        panel.style.transform = "";
        panel.style.opacity = "";
      }, 24);
    });

    Array.prototype.forEach.call(groups.querySelectorAll(".g-gitem"), function (el) {
      el.classList.toggle("on", el.getAttribute("data-slug") === slug);
    });
  }

  function close() {
    if (!state.active) return;
    var old = stage.firstElementChild;
    if (old && old.__root) { try { old.__root.unmount(); } catch (e) {} }
    stage.innerHTML = "";
    sheet.classList.remove("open");
    state.active = null;
    Array.prototype.forEach.call(groups.querySelectorAll(".g-gitem"), function (el) { el.classList.remove("on"); });
    setTimeout(function () { if (!state.active) sheet.hidden = true; }, 320);
  }

  function step(dir) {
    if (!state.filtered.length) return;
    var i = -1;
    for (var k = 0; k < state.filtered.length; k++) if (state.filtered[k].slug === state.active) i = k;
    var next = state.filtered[(i + dir + state.filtered.length) % state.filtered.length];
    if (next) open(next.slug);
  }

  /* ── 事件 ───────────────────────────────────────────── */

  qInput.addEventListener("input", function () { state.query = qInput.value; applyFilter(); });

  grid.addEventListener("click", function (e) {
    var card = e.target.closest(".g-card");
    if (card) open(card.getAttribute("data-slug"));
  });

  grid.addEventListener("keydown", function (e) {
    var card = e.target.closest(".g-card");
    if (!card) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open(card.getAttribute("data-slug"));
    }
  });

  groups.addEventListener("click", function (e) {
    var item = e.target.closest(".g-gitem");
    if (item) open(item.getAttribute("data-slug"));
  });

  veil.addEventListener("click", close);
  $("closeBtn").addEventListener("click", close);
  Array.prototype.forEach.call(document.querySelectorAll("[data-step]"), function (btn) {
    btn.addEventListener("click", function () { step(Number(btn.getAttribute("data-step"))); });
  });

  tabs.addEventListener("click", function (e) {
    var t = e.target.closest(".g-tab");
    if (!t) return;
    state.tab = t.getAttribute("data-tab");
    renderCode();
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (btn) {
    btn.addEventListener("click", function () {
      var b = state.active ? findMeta(state.active) : null;
      if (!b) return;
      var kind = btn.getAttribute("data-copy");
      var src = (window.__BENCHO_SRC || {})[b.slug];
      if (kind === "import") copy(importSnippet(b), btn);
      else if (kind === "shadcn") copy("npx shadcn@latest add https://bencho.dev/r/" + b.slug + ".json", btn);
      else if (kind === "tab") {
        var f = state.tab === "css" && src && src.css ? src.css : (src && src.tsx);
        if (f) copy(f.text, btn);
      }
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== qInput) {
      e.preventDefault();
      qInput.focus();
      return;
    }
    if (e.key === "Escape") {
      if (!$("drawer").hidden) return closeDrawer();
      if (state.active) return close();
    }
    if (state.active) {
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    }
  });

  /* 明暗 */
  var themeBtn = $("themeBtn");
  themeBtn.addEventListener("click", function () {
    var dark = document.documentElement.dataset.theme === "dark";
    var next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("bencho-theme", next); } catch (e) {}
    themeBtn.classList.toggle("is-dark", next === "dark");
  });
  themeBtn.classList.toggle("is-dark", document.documentElement.dataset.theme === "dark");

  /* 音效抽屉 */
  var drawer = $("drawer"), soundsBox = $("sounds");
  function openDrawer() {
    if (!soundsBox.childElementCount) {
      var names = (APP.sounds && APP.sounds.names) || [];
      soundsBox.innerHTML = names.map(function (n) {
        return '<button data-sound="' + esc(n) + '">' + esc(n) + "</button>";
      }).join("");
    }
    drawer.hidden = false;
  }
  function closeDrawer() {
    drawer.hidden = true;
  }
  $("soundsBtn").addEventListener("click", openDrawer);
  $("closeDrawer").addEventListener("click", closeDrawer);
  $("drawerVeil").addEventListener("click", closeDrawer);
  soundsBox.addEventListener("click", function (e) {
    var b = e.target.closest("[data-sound]");
    if (!b) return;
    var name = b.getAttribute("data-sound");
    try { APP.sounds.play(name); } catch (err) { toast("这个音效没能播出来"); }
    b.classList.add("hit");
    setTimeout(function () { b.classList.remove("hit"); }, 420);
  });

  window.addEventListener("resize", fitThumbs);

  /* ── 起 ─────────────────────────────────────────────── */
  renderGroups();
  renderGrid();
  fitThumbs();
  // 尺寸稳定后再算一次（字体、滚动条落位）
  setTimeout(fitThumbs, 60);
  setTimeout(fitThumbs, 400);
})();
