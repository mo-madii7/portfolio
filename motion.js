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

  /* ---- 4) Hero chip counters: 0 -> the exact number already printed on the site ---- */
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
    function count(el, delay) {
      var p = parseNum(el.textContent);
      if (!p || !p.target) return;
      setTimeout(function () {
        var t0 = null, dur = 1400;
        el.textContent = p.pre + fmt(0, p.arabic) + p.suf;
        requestAnimationFrame(function step(ts) {
          if (!t0) t0 = ts;
          var k = Math.min(1, (ts - t0) / dur);
          var e = 1 - Math.pow(1 - k, 3);
          el.textContent = p.pre + fmt(Math.round(p.target * e), p.arabic) + p.suf;
          if (k < 1) requestAnimationFrame(step);
        });
      }, delay);
    }
    Array.prototype.forEach.call(document.querySelectorAll(".pf-hero .pf-chip"), function (chip, i) {
      var el = chip.querySelector("b bdi") || chip.querySelector("b");
      if (el) count(el, 1000 + i * 120);
    });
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



/* floating 3D shapes v3: a background layer inside every section, behind the text,
   shapes drift constantly and cycle appear / disappear / blur as you scroll */
(function () {
  "use strict";
  var reduced = false;
  try { reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  if (reduced) return;
  var mobile = window.innerWidth < 600;
  var secs = document.querySelectorAll(".pf-hero,.pf-services,.pf-featured,.pf-testi,.pf-partners,.pf-novels,.pf-articles,.pf-about,.pf-contact,.pf-bookrow");
  var kinds = ["sphere", "ring", "tri", "cube"];
  var ki = Math.floor(Math.random() * 4);
  Array.prototype.forEach.call(secs, function (sec) {
    var h = sec.offsetHeight || 0;
    if (h < 120) return; // hidden view
    var count = Math.max(mobile ? 2 : 3, Math.min(mobile ? 4 : 7, Math.round(h / (mobile ? 450 : 300))));
    var box = document.createElement("div");
    box.className = "pf-shapes"; box.setAttribute("aria-hidden", "true");
    for (var k = 0; k < count; k++) {
      var kind = kinds[ki++ % kinds.length];
      var far = Math.random() < 0.5;
      var s = (mobile ? (12 + Math.random() * 16) : (20 + Math.random() * 40)) * (far ? 0.72 : 1);
      var sh = document.createElement("div");
      sh.className = "pf-sh";
      sh.style.width = s + "px"; sh.style.height = s + "px";
      sh.style.left = (3 + Math.random() * 90) + "%";
      sh.style.top = (6 + Math.random() * 84) + "%";
      sh.style.opacity = (far ? (mobile ? 0.22 : 0.3) : (mobile ? 0.38 : 0.5)).toFixed(2);
      sh.style.setProperty("--dx", ((Math.random() * 70 - 35) | 0) + "px");
      sh.style.setProperty("--dy", ((Math.random() * 80 - 40) | 0) + "px");
      var dur = 8 + Math.random() * 8;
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
    sec.insertBefore(box, sec.firstChild);
  });
})();
