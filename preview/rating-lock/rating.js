/* client rating — 5 stars + feedback, sent to Mohamad by email. Never published automatically.
   A client's rating is saved per delivery code: when they come back to the page they see their own
   rating again and can edit it. */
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
  var savedBox = document.getElementById("dv-rate-saved");
  var savedStars = document.getElementById("dv-rate-saved-stars");
  var savedBody = document.getElementById("dv-rate-saved-body");
  var savedName = document.getElementById("dv-rate-saved-name");
  var savedNote = document.getElementById("dv-rate-saved-note");
  var editBtn = document.getElementById("dv-rate-edit");
  var value = 0, code = sec.getAttribute("data-code") || "", sent = 0;
  var saved = null, editing = false, loaded = false;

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
    if (sendBtn) sendBtn.textContent = editing ? T("حفظ التعديل", "Save changes") : T("إرسال التقييم", "Send rating");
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
    if (saved && savedNote) savedNote.textContent = saved.locked
      ? T("التسليمة خلصت، والتقييم اتقفل زي ما بعته.", "This delivery has ended, so the rating stays as you sent it.")
      : T("تقييمك محفوظ عند محمد، وتقدر تعدله في أي وقت خلال وقت التسليمة.", "Your rating is saved with Mohamad, and you can change it any time while the delivery is open.");
    paint();
  }

  /* read-only view of the rating this client already sent */
  function renderSaved() {
    if (!savedBox) return;
    savedBox.hidden = !saved;
    if (!saved) return;
    if (savedStars) {
      savedStars.innerHTML = "";
      for (var i = 1; i <= 5; i++) {
        var sp = document.createElement("span");
        sp.className = "dv-rate-saved-star" + (i <= saved.stars ? " on" : "");
        sp.textContent = "★";
        savedStars.appendChild(sp);
      }
      savedStars.setAttribute("aria-label", starsWord(saved.stars));
    }
    if (savedBody) { savedBody.hidden = !saved.body; savedBody.textContent = saved.body || ""; }
    if (savedName) { savedName.hidden = !saved.name; savedName.textContent = saved.name || ""; }
    if (editBtn) editBtn.hidden = !!saved.locked;
  }

  function showSaved(r) {
    saved = r;
    editing = false;
    sent = r && r.stars ? r.stars : 0;
    if (doneBox) doneBox.hidden = true;
    if (more) more.hidden = true;
    if (picked) picked.hidden = true;
    if (starsBox) starsBox.hidden = true;
    renderSaved();
    relang();
  }

  function startEdit() {
    if (!saved || saved.locked) return;
    editing = true;
    if (savedBox) savedBox.hidden = true;
    if (starsBox) starsBox.hidden = false;
    value = saved.stars || 0;
    if (nameIn) nameIn.value = saved.name || "";
    if (bodyIn) bodyIn.value = saved.body || "";
    if (msgEl) msgEl.hidden = true;
    paint();
    if (starsBox && starsBox.scrollIntoView) starsBox.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function showForm() {
    saved = null;
    editing = false;
    sent = 0;
    if (savedBox) savedBox.hidden = true;
    if (doneBox) doneBox.hidden = true;
    if (starsBox) starsBox.hidden = false;
    value = 0;
    if (nameIn) nameIn.value = "";
    if (bodyIn) bodyIn.value = "";
    paint();
  }

  function setCode(c) {
    code = c || "";
    sec.setAttribute("data-code", code);
    sent = 0;
    loaded = false;
    showForm();
    relang();
    if (sec.getAttribute("data-demo") === "1") {
      var demoSaved = sec.getAttribute("data-demo-saved");
      if (demoSaved) { try { showSaved(JSON.parse(demoSaved)); } catch (x) {} }
      loaded = true;
      return;
    }
    if (!code) return;
    try {
      var raw = localStorage.getItem("pf-rated-" + code);
      if (raw) { var o = JSON.parse(raw); if (o && o.stars) showSaved({ stars: Number(o.stars) || 0, name: o.name || "", body: o.body || "" }); }
    } catch (x) {}
    fetch(API + "/api/rating?code=" + encodeURIComponent(code))
      .then(function (r) { if (!r.ok) return null; return r.json(); })
      .then(function (res) {
        if (!res || !res.found) return;
        showSaved({ stars: Number(res.stars) || 0, name: res.name || "", body: res.body || "", locked: !!res.locked });
        try { localStorage.setItem("pf-rated-" + code, JSON.stringify({ stars: res.stars, name: res.name || "", body: res.body || "" })); } catch (x) {}
      })
      .catch(function () {})
      .finally(function () { loaded = true; });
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

  if (editBtn) editBtn.addEventListener("click", startEdit);
  if (againBtn) againBtn.addEventListener("click", startEdit);

  if (sendBtn) sendBtn.addEventListener("click", function () {
    if (!value) { rateMsg("اختار النجوم الأول.", "Pick the stars first.", true); return; }
    if (sec.getAttribute("data-demo") === "1") {
      showSaved({ stars: value, name: (nameIn && nameIn.value.trim()) || "", body: (bodyIn && bodyIn.value.trim()) || "" });
      return;
    }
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
      var rec = { stars: value, name: res.name || "", body: res.body || "" };
      try { localStorage.setItem("pf-rated-" + code, JSON.stringify(rec)); } catch (x) {}
      showSaved(rec);
    }).catch(function () {
      rateMsg("حصلت مشكلة في الإرسال. جرب تاني.", "Could not send. Try again.", true);
    }).finally(function () { sendBtn.disabled = false; });
  });

  window.dvRating = { setCode: setCode, relang: relang, paint: paint, startEdit: startEdit };
  setCode(code);
})();
