/* Glass layer behaviour: pointer light on glass panels + nav settle on scroll.
   No layout changes, no content changes. */
(function () {
  "use strict";
  var reduced = false, fine = false;
  try {
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  } catch (e) {}

  /* 1) pointer light: a soft specular highlight follows the cursor inside each panel */
  if (fine && !reduced) {
    var SEL = ".pf-scard,.pf-testi-card,.pf-feat-card,.pf-case,.pf-brief,.pf-contact,.pf-vid-card";
    var raf = 0, last = null;
    document.addEventListener("pointermove", function (e) {
      var t = e.target && e.target.closest ? e.target.closest(SEL) : null;
      if (!t) return;
      last = { el: t, x: e.clientX, y: e.clientY };
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var r = last.el.getBoundingClientRect();
        last.el.style.setProperty("--gx", ((last.x - r.left) / r.width * 100).toFixed(1) + "%");
        last.el.style.setProperty("--gy", ((last.y - r.top) / r.height * 100).toFixed(1) + "%");
      });
    }, { passive: true });
  }

  /* 2) nav: gains depth once the page moves */
  var nav = document.querySelector(".pf-nav");
  if (nav) {
    var onScroll = function () {
      if (window.scrollY > 24) nav.classList.add("pf-nav-sunk");
      else nav.classList.remove("pf-nav-sunk");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
