/* client rating — 5 stars + feedback, sent to Mohamad by email. Never published automatically. */
(function () {
  "use strict";
  var API = "https://portfolio-deliver.mohamad-madih-20.workers.dev";
  var sec = document.getElementById("dv-rate");
  if (!sec) return;
  var starsBox = document.getElementById("dv-stars");
  var starBtns = [].slice.call(starsBox.querySelectorAll(".dv-star"));
  var nameIn = document.getElementById("dv-rate-name");
  var bodyIn = document.getElementById("dv-rate-body");
  var sendBtn = document.getElementById("dv-rate-send");
  var msgEl = document.getElementById("dv-rate-msg");
  var more = document.getElementById("dv-rate-more");
  var doneBox = document.getElementById("dv-rate-done");
  var doneSub = document.getElementById("dv-rate-done-sub");
  var againBtn = document.getElementById("dv-rate-again");
  var picked = document.getElementById("dv-rate-picked");
  var value = 0, code = sec.getAttribute("data-code") || "", sent = 0;

  function isEn() { return document.documentElement.lang === "en"; }
  function T(a, e) { return isEn() ? e : a; }
  function arNum(n) {
    if (isEn()) return String(n);
    return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".charAt(Number(d)); });
  }
  function starsWord(n) { return isEn() ? n + " of 5 stars" : arNum(n) + " من ٥ نجوم"; }

  function paint() {
    if (value) starsBox.setAttribute("data-value", String(value)); else starsBox.removeAttribute("data-value");
    starBtns.forEach(function (b, i) {
      var on = !!value && i < value;
      b.classList.toggle("on", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
    });
    if (picked) {
      picked.hidden = !value;
      if (value) picked.textContent = T("اخترت " + starsWord(value), "You picked " + starsWord(value));
    }
    if (more) more.hidden = !value;
    if (doneBox && !sent) doneBox.hidden = true;
  }

  function relang() {
    if (bodyIn) bodyIn.placeholder = isEn()
      ? "What did you like, and what could be better?"
      : "إيه اللي عجبك، وإيه اللي ممكن يكون أحسن؟";
    if (msgEl && !msgEl.hidden) {
      var ar = msgEl.getAttribute("data-ar"), en = msgEl.getAttribute("data-en-t");
      if (ar) msgEl.textContent = isEn() ? en : ar;
    }
    if (sent && doneSub) doneSub.textContent = T("قيّمت الشغل بـ " + starsWord(sent), "You rated the work " + starsWord(sent));
    paint();
  }

  function setCode(c) {
    code = c || "";
    sec.setAttribute("data-code", code);
    sent = 0;
    try {
      var saved = code ? localStorage.getItem("pf-rated-" + code) : null;
      if (saved) showDone(Number(saved) || 0);
    } catch (x) {}
    paint();
    relang();
  }

  function showDone(n) {
    sent = n;
    if (more) more.hidden = true;
    if (picked) picked.hidden = true;
    if (doneBox) doneBox.hidden = false;
    if (doneSub) doneSub.textContent = T("قيّمت الشغل بـ " + starsWord(n), "You rated the work " + starsWord(n));
  }

  starBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      value = Number(b.getAttribute("data-v")) || 0;
      paint();
    });
    b.addEventListener("mouseenter", function () {
      starsBox.setAttribute("data-hover", b.getAttribute("data-v"));
    });
    b.addEventListener("focus", function () {
      starsBox.setAttribute("data-hover", b.getAttribute("data-v"));
    });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
      if (!d) return;
      e.preventDefault();
      var next = Math.min(5, Math.max(1, (value || 1) + (document.documentElement.dir === "rtl" ? -d : d)));
      value = next; paint();
      starBtns[next - 1].focus();
    });
  });
  starsBox.addEventListener("mouseleave", function () { starsBox.removeAttribute("data-hover"); });

  function rateMsg(ar, en, bad) {
    if (!msgEl) return;
    msgEl.hidden = false;
    msgEl.style.color = bad ? "#ffb1a3" : "#7fe0a0";
    msgEl.setAttribute("data-ar", ar); msgEl.setAttribute("data-en-t", en);
    msgEl.textContent = T(ar, en);
  }

  if (sendBtn) sendBtn.addEventListener("click", function () {
    if (!value) { rateMsg("اختار النجوم الأول.", "Pick the stars first.", true); return; }
    if (sec.getAttribute("data-demo") === "1") { showDone(value); return; }
    if (!code) { rateMsg("الكود لسه ما اتفتحش. افتح التسليمة الأول.", "Open the delivery first.", true); return; }
    sendBtn.disabled = true;
    fetch(API + "/api/rating", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: code,
        stars: value,
        name: (nameIn && nameIn.value.trim()) || "",
        body: (bodyIn && bodyIn.value.trim()) || ""
      })
    }).then(function (r) {
      if (r.status === 429) { rateMsg("بعتها كتير. جرب بعد شوية.", "Too many tries. Try again later.", true); return null; }
      if (!r.ok) throw new Error("bad");
      return r.json();
    }).then(function (res) {
      if (!res) return;
      try { localStorage.setItem("pf-rated-" + code, String(value)); } catch (x) {}
      if (bodyIn) bodyIn.value = "";
      showDone(value);
    }).catch(function () {
      rateMsg("حصلت مشكلة في الإرسال. جرب تاني.", "Could not send. Try again.", true);
    }).finally(function () { sendBtn.disabled = false; });
  });

  if (againBtn) againBtn.addEventListener("click", function () {
    sent = 0;
    if (doneBox) doneBox.hidden = true;
    paint();
  });

  window.dvRating = { setCode: setCode, relang: relang, paint: paint };
  setCode(code);
})();
