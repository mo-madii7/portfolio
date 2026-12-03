/* client ratings: average + star breakdown, fed by the delivery-page ratings */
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
  function starsRow(avg, cls) {
    var out = "";
    for (var i = 1; i <= 5; i++) {
      var state = avg >= i ? " on" : (avg >= i - 0.5 ? " half" : "");
      out += '<span class="pf-rate-star' + state + (cls ? " " + cls : "") + '">\u2605</span>';
    }
    return out;
  }
  function render(d) {
    var count = Number(d.count) || 0;
    if (!count) { box.hidden = true; return; }
    var avg = Number(d.avg) || 0;
    var dist = d.dist || {};
    var max = 1;
    for (var k = 1; k <= 5; k++) { var v = Number(dist[k]) || 0; if (v > max) max = v; }
    var rows = "";
    for (var s = 5; s >= 1; s--) {
      var c = Number(dist[s]) || 0;
      var pct = count ? Math.round(c / count * 100) : 0;
      rows += '<div class="pf-rate-brow"><span class="pf-rate-bn">' + ar(s) + '</span>' +
        '<span class="pf-rate-star sm on">\u2605</span>' +
        '<span class="pf-rate-bar"><i style="width:' + pct + '%"></i></span>' +
        '<span class="pf-rate-bc">' + ar(c) + '</span></div>';
    }
    box.innerHTML = '<div class="pf-rate-head">' +
        '<div class="pf-rate-big">' + ar(avg.toFixed(1)) + '</div>' +
        '<div class="pf-rate-headmeta"><div class="pf-rate-stars">' + starsRow(avg) + '</div>' +
        '<div class="pf-rate-count">' + ar(count) + (isEn() ? " client ratings" : " تقييم من العملاء") + '</div></div>' +
      '</div><div class="pf-rate-bars">' + rows + '</div>' +
      '<p class="pf-rate-note">' + (isEn()
        ? "Ratings come from clients on the delivery page. Written reviews are published after Mohamad reviews them."
        : "التقييمات دي من العملاء على صفحة التسليم. الآراء المكتوبة بتنزل بعد مراجعة محمد.") + '</p>';
    box.hidden = false;
  }
  function load() {
    fetch(API + "/api/ratings-summary").then(function (r) { return r.json(); })
      .then(render).catch(function () { box.hidden = true; });
  }
  load();
  var t = document.getElementById("pf-lang-toggle");
  if (t) t.addEventListener("click", function () { setTimeout(load, 80); });
})();
