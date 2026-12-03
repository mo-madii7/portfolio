/* average client rating, fed by the delivery-page ratings */
(function () {
  "use strict";
  var API = "https://portfolio-deliver.mohamad-madih-20.workers.dev";
  var box = document.getElementById("pf-rate-sum");
  if (!box) return;
  function isEn() { return document.documentElement.lang === "en"; }
  function ar(n) {
    if (isEn()) return String(n);
    return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".charAt(Number(d)); });
  }
  function render(count, avg) {
    if (!count) { box.hidden = true; return; }
    var stars = document.getElementById("pf-rate-sum-stars");
    stars.innerHTML = "";
    for (var i = 1; i <= 5; i++) {
      var sp = document.createElement("span");
      sp.className = "pf-rate-sum-star" + (avg >= i ? " on" : (avg >= i - 0.5 ? " half" : ""));
      sp.textContent = "★";
      stars.appendChild(sp);
    }
    document.getElementById("pf-rate-sum-avg").textContent = ar(avg.toFixed(1));
    document.getElementById("pf-rate-sum-count").textContent = ar(count);
    box.hidden = false;
  }
  function load() {
    fetch(API + "/api/ratings-summary").then(function (r) { return r.json(); }).then(function (d) {
      render(Number(d.count) || 0, Number(d.avg) || 0);
    }).catch(function () { box.hidden = true; });
  }
  load();
  var t = document.getElementById("pf-lang-toggle");
  if (t) t.addEventListener("click", function () { setTimeout(load, 80); });
})();
