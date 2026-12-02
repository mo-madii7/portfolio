/* Motion pack (preview): section reveal extension + hero chip counters. */
(function () {
  "use strict";
  var reduced = false;
  try { reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  /* ---- 1) Section reveal: extend the site's pf-rv system to more blocks ---- */
  if (!reduced && "IntersectionObserver" in window) {
    var groups = [
      { sel: ".pf-shead, .pf-feat-title, .pf-featured .pf-feat-all, .pf-bookrow, .pf-about > *, .pf-novel, .pf-article, .pf-contact > *", stagger: 0 },
      { sel: ".pf-feat-card", stagger: 90 },
      { sel: ".pf-scard", stagger: 0 } /* already pf-rv in HTML; here only as a safety net */
    ];
    var targets = [];
    groups.forEach(function (g) {
      Array.prototype.forEach.call(document.querySelectorAll(g.sel), function (el, i) {
        if (el.classList.contains("pf-rv")) return;
        el.classList.add("pf-rv");
        if (g.stagger) el.style.transitionDelay = (i * g.stagger) + "ms";
        targets.push(el);
      });
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("pf-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---- 4) Counters: 0 -> the exact printed number, on every homepage stat.
     Re-queries the node at fire time: script.js rewrites [data-en] innerHTML on init,
     which would detach any element cached earlier. ---- */
  if (!reduced && window.requestAnimationFrame) {
    var AR = "٠١٢٣٤٥٦٧٨٩";
    function parseNum(txt) {
      var m = txt.match(/[0-9٠-٩]+/);
      if (!m) return null;
      var v = parseInt(m[0].replace(/[٠-٩]/g, function (d) { return AR.indexOf(d); }), 10);
      return { target: v, arabic: /[٠-٩]/.test(m[0]), pre: txt.slice(0, m.index), suf: txt.slice(m.index + m[0].length) };
    }
    function fmt(n, arabic) {
      var s = String(n);
      return arabic ? s.replace(/[0-9]/g, function (d) { return AR[d]; }) : s;
    }
    function runCount(el) {
      if (!el || el.__pfCounted) return;
      var p = parseNum(el.textContent);
      if (!p || !p.target) return;
      el.__pfCounted = 1;
      var t0 = null, dur = 1500;
      el.textContent = p.pre + fmt(0, p.arabic) + p.suf;
      requestAnimationFrame(function step(ts) {
        if (!t0) t0 = ts;
        var k = Math.min(1, (ts - t0) / dur);
        var e = 1 - Math.pow(1 - k, 3);
        el.textContent = p.pre + fmt(Math.round(p.target * e), p.arabic) + p.suf;
        if (k < 1) requestAnimationFrame(step);
      });
    }
    /* hero stats: fresh query at fire time, staggered after the chip pop */
    var heroSels = [".pf-role-l2 bdi", ".pf-hero .pf-chip-1 b bdi", ".pf-hero .pf-chip-2 b", ".pf-hero .pf-chip-3 b bdi", ".pf-hero .pf-chip-4 b bdi"];
    heroSels.forEach(function (sel, i) {
      setTimeout(function () { runCount(document.querySelector(sel)); }, 750 + i * 160);
    });
    /* stats further down the page: count when they scroll into view */
    if ("IntersectionObserver" in window) {
      var scrollSels = [".pf-feat-all", ".pf-casesub"];
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          io2.unobserve(en.target);
          var el = en.target;
          setTimeout(function () {
            /* re-query in case i18n replaced the node since observe */
            var fresh = null;
            var list = document.querySelectorAll(scrollSels.join(","));
            for (var i = 0; i < list.length; i++) { if (list[i] === el || list[i].textContent === el.textContent) { fresh = list[i]; break; } }
            runCount(fresh || el);
          }, 150);
        });
      }, { threshold: 0.5 });
      document.querySelectorAll(scrollSels.join(",")).forEach(function (el) { io2.observe(el); });
    }
  }
})();

/* Motion pack 2: parallax, tilt, progress bar, back-to-top */
(function () {
  "use strict";
  var reduced = false;
  try { reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  /* reading progress bar (always on, just a width) */
  var bar = document.createElement("div");
  bar.id = "pf-progress"; bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  /* back-to-top */
  var top = document.createElement("button");
  top.id = "pf-top"; top.type = "button"; top.title = "ارجع لفوق"; top.setAttribute("aria-label", "ارجع لأول الصفحة");
  top.textContent = "↑";
  top.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
  document.body.appendChild(top);

  var pic = document.querySelector(".pf-hero-ring picture");
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY || 0;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, y / h) : 0) + ")";
      if (y > 500) top.classList.add("show"); else top.classList.remove("show");
      if (pic && !reduced) pic.style.transform = "translateY(" + Math.min(70, y * 0.07) + "px)";
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* mouse-following tilt on project cards (desktop only) */
  var fine = false;
  try { fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches; } catch (e) {}
  if (fine && !reduced) {
    Array.prototype.forEach.call(document.querySelectorAll(".pf-feat-card"), function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var rx = ((e.clientX - r.left) / r.width - 0.5);
        var ry = ((e.clientY - r.top) / r.height - 0.5);
        card.style.transform = "rotateY(" + (rx * 10).toFixed(2) + "deg) rotateX(" + (-ry * 8).toFixed(2) + "deg)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
  }
})();



/* floating 3D shapes v3: ONE page-wide background layer behind all content.
   Shapes wander freely over the whole page (crossing sections), drifting slowly,
   and cycle appear / disappear / depth-of-field blur. Reduced-motion: none. */
(function () {
  "use strict";
  var reduced = false;
  try { reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  if (reduced) return;
  var mobile = window.innerWidth < 600;

  var box = document.createElement("div");
  box.className = "pf-shapes"; box.setAttribute("aria-hidden", "true");
  function sizeBox() {
    /* measure content WITHOUT the layer: the layer itself extends scrollHeight,
       so measuring with it in place locks in a stale taller value (extra scroll
       space below the footer). Zero it, measure the true content height, restore. */
    box.style.height = "0px";
    var h = Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0);
    box.style.height = h + "px";
  }
  document.body.appendChild(box);
  sizeBox();
  window.addEventListener("load", sizeBox);
  window.addEventListener("resize", sizeBox);
  window.addEventListener("hashchange", function () { sizeBox(); setTimeout(sizeBox, 300); setTimeout(sizeBox, 1200); });
  setInterval(sizeBox, 4000); // SPA view switches and lazy content change page height without a resize

  var H = Math.max(document.documentElement.scrollHeight, 1200);
  var count = mobile
    ? Math.max(10, Math.min(18, Math.round(H / 450)))
    : Math.max(14, Math.min(26, Math.round(H / 350)));

  /* even spread over the whole page: shuffled grid cells, one shape per cell, small jitter */
  var cols = Math.max(3, Math.round(Math.sqrt(count * (window.innerWidth / H) * 2.2)));
  var rows = Math.ceil(count / cols);
  var cells = [];
  for (var cc = 0; cc < cols; cc++) for (var rr = 0; rr < rows; rr++) cells.push([cc, rr]);
  for (var s2 = cells.length - 1; s2 > 0; s2--) { var j2 = Math.floor(Math.random() * (s2 + 1)); var tmp = cells[s2]; cells[s2] = cells[j2]; cells[j2] = tmp; }

  var kinds = ["sphere", "ring", "tri", "cube"];
  var ki = Math.floor(Math.random() * 4);
  for (var k = 0; k < count; k++) {
    var kind = kinds[ki++ % kinds.length];
    var far = Math.random() < 0.5;
    var s = (mobile ? (12 + Math.random() * 16) : (20 + Math.random() * 40)) * (far ? 0.72 : 1);
    var cell = cells[k % cells.length];
    var sh = document.createElement("div");
    sh.className = "pf-sh";
    sh.style.width = s + "px"; sh.style.height = s + "px";
    sh.style.left = Math.max(2, Math.min(93, (cell[0] + 0.5) / cols * 88 + 4 + (Math.random() * 12 - 6))) + "%";
    sh.style.top = Math.max(1, Math.min(96, (cell[1] + 0.5) / rows * 90 + 3 + (Math.random() * 6 - 3))) + "%";
    sh.style.opacity = (far ? (mobile ? 0.22 : 0.3) : (mobile ? 0.38 : 0.5)).toFixed(2);
    /* long slow wander: hundreds of px, crossing section boundaries */
    var sx = Math.random() < 0.5 ? -1 : 1, sy = Math.random() < 0.5 ? -1 : 1;
    sh.style.setProperty("--dx", (sx * (60 + Math.random() * 180)) + "px");
    sh.style.setProperty("--dy", (sy * (120 + Math.random() * 300)) + "px");
    var dur = 26 + Math.random() * 28;
    sh.style.animationDuration = dur.toFixed(1) + "s";
    sh.style.animationDelay = (-Math.random() * dur).toFixed(1) + "s";

    var inner = document.createElement("div");
    var fd = (10 + Math.random() * 9).toFixed(1) + "s";
    var fdel = (-Math.random() * 18).toFixed(1) + "s";
    var bmin = far ? 1 : 0, bmax = far ? 3 : 1.5;
    var bd = (12 + Math.random() * 9).toFixed(1) + "s";
    var bdel = (-Math.random() * 20).toFixed(1) + "s";
    if (kind === "cube") {
      inner.className = "pf-shp pf-cube";
      inner.style.setProperty("--s", s + "px");
      inner.style.setProperty("--cd", (13 + Math.random() * 9).toFixed(1) + "s");
      inner.innerHTML = "<b class='f1'></b><b class='f2'></b><b class='f3'></b>";
    } else {
      inner.className = "pf-shp " + kind;
    }
    inner.style.setProperty("--fd", fd);
    inner.style.setProperty("--fdel", fdel);
    inner.style.setProperty("--bd", bd);
    inner.style.setProperty("--bdel", bdel);
    inner.style.setProperty("--bmin", bmin + "px");
    inner.style.setProperty("--bmax", bmax + "px");
    if (mobile) inner.style.animation = "pfShFade " + fd + " ease-in-out " + fdel + " infinite" + (kind === "tri" ? ", pfSlowSpin 30s linear infinite" : "") + (kind === "cube" ? ", pfCubeSpin var(--cd) linear infinite" : "");
    if (mobile && far) inner.style.filter = "blur(1.5px)"; // static depth blur only, cheaper on mobile
    sh.appendChild(inner);
    box.appendChild(sh);
  }
})();
