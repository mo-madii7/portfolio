/* Works page: the case-study covers.
   Gives every card the face of its own first photo, then piles the cards up:
   the card you are on stays under the nav and the ones you already read settle
   behind it, darker and unreadable. Opening a case releases the pile so the
   case reads exactly as before; closing it puts the card back in the pile. */
(function () {
  "use strict";
  var page = document.querySelector(".pf-page");
  if (!page) return;
  /* the card look is applied before anything else can throw, so a phone that
     chokes on a later step still gets the page the visitor came for */
  page.classList.add("pf-cases-stack");
  try {
  var cards = [].slice.call(document.querySelectorAll(".pf-page > .pf-case"));
  if (!cards.length) return;
  var reduced = false;
  try { reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  /* ---- the cover: the first photo the case already has ---- */
  function coverFor(card) {
    var pic = card.querySelector(".file-photos picture");
    if (pic) {
      var src = pic.querySelector("source");
      var set = src ? src.getAttribute("srcset") || "" : "";
      /* the widest file the photo offers, so a big cover stays sharp */
      var best = "", bestW = -1;
      set.split(",").forEach(function (part) {
        var bits = part.trim().split(/\s+/);
        if (!bits[0]) return;
        var w = parseInt(bits[1], 10);
        if (isNaN(w)) w = 0;
        if (w > bestW) { bestW = w; best = bits[0]; }
      });
      if (best) return best;
    }
    var img = card.querySelector(".file-photos img[data-full]");
    return img ? img.getAttribute("data-full") : "";
  }
  function setCover(card) {
    if (card.getAttribute("data-pf-cover")) return;
    var url = coverFor(card);
    card.setAttribute("data-pf-cover", "1");
    if (!url) return;
    card.style.setProperty("--pf-cover", 'url("' + url + '")');
    /* a copy of the cover that can breathe on its own, without moving the type */
    var face = null;
    for (var fi = 0; fi < card.children.length; fi++) {
      if (card.children[fi].className && String(card.children[fi].className).indexOf("pf-rv") !== -1) { face = card.children[fi]; break; }
    }
    if (face && !face.querySelector(".pf-cover-zoom")) {
      var zoom = document.createElement("span");
      zoom.className = "pf-cover-zoom";
      zoom.setAttribute("aria-hidden", "true");
      face.insertBefore(zoom, face.firstChild);
    }
  }

  var io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { setCover(en.target); io.unobserve(en.target); }
      });
    }, { rootMargin: "1400px 0px" });
    cards.forEach(function (c) { io.observe(c); });
  } else {
    cards.forEach(setCover);
  }

  if (reduced) return;

  /* every cover pins at the same line: the card behind is set back by its own
     transform, so a thin strip of it shows under the card in front */
  var BASE_D = 58, BASE_M = 56, STEP_D = 0, STEP_M = 0;
  function baseTop() { return window.innerWidth < 760 ? BASE_M : BASE_D; }
  function stepPx() { return window.innerWidth < 760 ? STEP_M : STEP_D; }

  function applyMetrics() {
    page.style.setProperty("--pf-stack-base", baseTop() + "px");
    page.style.setProperty("--pf-stack-step", stepPx() + "px");
  }

  function visibleCards() {
    return cards.filter(function (c) {
      return !c.classList.contains("pf-filtered-out") && c.offsetParent !== null;
    });
  }

  function numberCards(vis) {
    cards.forEach(function (c) { c.style.removeProperty("--pf-stack-i"); });
    vis.forEach(function (c, i) { c.style.setProperty("--pf-stack-i", i); });
  }

  function anyOpen() {
    for (var i = 0; i < cards.length; i++) if (cards[i].classList.contains("open")) return true;
    return false;
  }

  var vis = [];

  /* a cover is "read" once the next cover has climbed over it: it settles back,
     smaller and very dark, still a card rather than a black bar */
  /* a pinned card reports the place it is pinned at, not the place it holds in
     the page, so the cards are measured for a moment with the pile switched off */
  function measure() {
    page.classList.add("pf-measuring");
    var y = window.scrollY;
    for (var k = 0; k < vis.length; k++) {
      vis[k].__pfTop = vis[k].getBoundingClientRect().top + y;
    }
    page.classList.remove("pf-measuring");
  }

  /* the last card cannot reach the pin line on its own, so the card under it is
     left showing a band of itself above it. Give the page exactly the extra space
     that closes the gap: adding it raises the scroll height by the same amount,
     which is why one pass is enough. */
  function padEnd() {
    page.style.removeProperty("--pf-pad-end");
    if (page.classList.contains("pf-cases-open") || !vis.length) return;
    var last = vis[vis.length - 1];
    if (typeof last.__pfTop !== "number") return;
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var need = Math.ceil(last.__pfTop - maxScroll - baseTop());
    if (need > 0) page.style.setProperty("--pf-pad-end", need + "px");
  }

  function paint() {
    if (page.classList.contains("pf-cases-open")) return;
    var y = window.scrollY, base = baseTop();
    for (var j = 0; j < vis.length; j++) {
      var c = vis[j], next = vis[j + 1], p = 0;
      if (next) {
        var h = c.offsetHeight || 1;
        var nextTop = Math.max(base, next.__pfTop - y);
        p = (base + h - nextTop) / h;
        p = p < 0 ? 0 : p > 1 ? 1 : p;
      }
      var shift = p * 18;
      var dim = Math.min(1, Math.pow(p, 0.35) * 1.08);
      /* a hand-held deck: each card settles with a small tilt, the way cards
         lean once they are laid over each other */
      var rot = (j % 2 ? 1 : -1) * p * 0.9;
      /* the cover breathes while the card is the one in front */
      var zoom = 1 + 0.06 * (1 - p);
      /* the number leads: it steps back before the rest of the card does */
      var num = 1 - Math.min(1, p * 1.6);
      /* at the very end of the page the last card cannot reach the pin line, so
         the card under it shows a band of itself above it: that band is made a
         clean dark strip, with nothing of the card left readable */
      if (next === vis[vis.length - 1] && c.__pfTop - y <= base) dim = 1;
      var key = p.toFixed(3) + "|" + shift.toFixed(0) + "|" + dim.toFixed(2);
      if (c.__pfP === key) continue;
      c.__pfP = key;
      c.style.setProperty("--pf-dim", dim.toFixed(2));
      c.style.setProperty("--pf-shift", shift.toFixed(1) + "px");
      c.style.setProperty("--pf-scale", (1 - p * 0.05).toFixed(3));
      c.style.setProperty("--pf-rot", rot.toFixed(2) + "deg");
      c.style.setProperty("--pf-zoom", zoom.toFixed(3));
      c.style.setProperty("--pf-num", num.toFixed(3));
    }
    /* only the card in front and the one right behind it keep the expensive
       parts (the blurred glow, the breathing cover, their own compositor
       layer, the glass that needs a live snapshot of the poster). Thirteen
       cards holding all of that at once is what turned a phone's posters
       black; two of them is what the eye actually sees. */
    var cur = -1, pinned = -1;
    for (var q = 0; q < vis.length; q++) {
      if (vis[q].__pfTop - y <= base + 40) cur = q;
      if (vis[q].__pfTop - y <= base + 2) pinned = q;
    }
    if (cur < 0) cur = 0;
    markFocus(cur, null, pinned);
  }

  function markFocus(front, openCard, pinned) {
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var near, glass, gone = false;
      if (openCard) { near = c === openCard; glass = near; }
      else {
        var gi = vis.indexOf(c);
        /* a card the card in front has completely covered is out of the render */
        gone = gi >= 0 && typeof pinned === "number" && pinned >= 0 && gi < pinned;
        var idx = vis.indexOf(c);
        /* the card in front, plus the two below it that the window can already
           show: everything further away is either covered by the card in front
           or still below the window */
        near = idx >= front && idx <= front + 2;
        /* the card below the front one is on screen too, so it keeps its glass;
           only the cards already covered by the front card lose it */
        glass = near;
      }
      if (c.__pfNear !== near) { c.__pfNear = near; c.classList.toggle("pf-near", near); }
      if (c.__pfGlass !== glass) { c.__pfGlass = glass; c.classList.toggle("pf-glass", glass); }
      if (c.__pfGone !== gone) { c.__pfGone = gone; c.classList.toggle("pf-gone", gone); }
    }
  }

  /* ---- the rail: one thin bar per case, beside the page ---- */
  var rail = null, bars = [], railFor = null;

  function buildRail() {
    if (!rail) {
      rail = document.createElement("div");
      rail.className = "pf-rail";
      rail.setAttribute("aria-hidden", "true");
      document.body.appendChild(rail);
    }
    if (railFor === vis.length && bars.length === vis.length) return;
    railFor = vis.length;
    rail.innerHTML = "";
    bars = [];
    for (var i = 0; i < vis.length; i++) {
      var b = document.createElement("span");
      rail.appendChild(b);
      bars.push(b);
    }
  }

  function paintRail() {
    if (!rail) return;
    rail.style.display = page.classList.contains("pf-cases-open") ? "none" : "";
    var cur = -1, base = baseTop();
    for (var i = 0; i < vis.length; i++) {
      if (vis[i].getBoundingClientRect().top <= base + 40) cur = i;
    }
    for (var k = 0; k < bars.length; k++) {
      var on = k === cur;
      if (bars[k].__on === on) continue;
      bars[k].__on = on;
      bars[k].className = on ? "on" : "";
    }
  }

  var anchor = null;

  function reconcile() {
    applyMetrics();
    vis = visibleCards();
    numberCards(vis);
    measure();
    padEnd();
    buildRail();
    var open = anyOpen();
    var wasOpen = page.classList.contains("pf-cases-open");
    if (open !== wasOpen) {
      var card = anchor;
      var html = document.documentElement;
      var prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      if (card && !open) {
        /* still released here: read where the card really sits in the page,
           then put the pile back and land the card at its own spot at the top of it */
        var naturalTop = card.getBoundingClientRect().top + window.scrollY;
        page.classList.remove("pf-cases-open");
        window.scrollTo(0, Math.max(0, naturalTop - baseTop()));
      } else if (card) {
        /* keep the card the visitor just opened exactly where it was on screen */
        var before = card.getBoundingClientRect().top;
        page.classList.add("pf-cases-open");
        var dy = card.getBoundingClientRect().top - before;
        if (Math.abs(dy) > 0.5) window.scrollBy(0, dy);
      } else {
        page.classList.toggle("pf-cases-open", open);
      }
      html.style.scrollBehavior = prevBehavior;
    }
    paintRail();
    if (open) {
      markFocus(-1, document.querySelector(".pf-case.open") || null, -1);
      cards.forEach(function (c) {
        c.__pfP = null;
        c.style.removeProperty("--pf-dim");
        c.style.removeProperty("--pf-shift");
        c.style.removeProperty("--pf-scale");
      });
    } else {
      paint();
    }
  }

  /* which card was clicked, captured before the toggle handler flips its class */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var btn = t && t.closest ? t.closest(".pf-casetoggle") : null;
    if (!btn) return;
    anchor = btn.closest(".pf-case");
  }, true);

  /* any class change on a card (open/close, filter, search) re-syncs the pile */
  var busy = false;
  var mo = new MutationObserver(function (muts) {
    if (busy) return;
    var relevant = false;
    for (var i = 0; i < muts.length; i++) if (muts[i].attributeName === "class") relevant = true;
    if (!relevant) return;
    busy = true;
    reconcile();
    busy = false;
  });
  cards.forEach(function (c) { mo.observe(c, { attributes: true, attributeFilter: ["class"] }); });

  var raf = 0;
  window.addEventListener("scroll", function () {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; paint(); paintRail(); });
  }, { passive: true });

  var rt = 0;
  window.addEventListener("resize", function () {
    if (rt) clearTimeout(rt);
    rt = setTimeout(function () { reconcile(); }, 120);
  });

  reconcile();
  } catch (e) { if (window.console && console.warn) console.warn("pf-stack:", e); }
})();
