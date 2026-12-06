/* MO apps — in-app update notice.
   Loaded by the site admin panel page (which the MO Admin app opens).
   The Mo-Client app carries its own copy of this logic inside the APK. */
(function () {
  var s = document.currentScript;
  var q = new URLSearchParams(location.search);
  var appId = (s && s.getAttribute('data-app')) || 'admin';
  var appName = (s && s.getAttribute('data-name')) || (appId === 'admin' ? 'MO Admin' : 'Mo-Client');
  var code = parseInt((s && s.getAttribute('data-version')) || q.get('v') || '', 10);
  if (!code) return; // opened in a normal browser: there is no installed build to compare
  var url = (s && s.getAttribute('data-manifest')) || '/portfolio/app/version.json';
  var seenKey = 'updseen_' + appId;

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function bar(info) {
    var el = document.getElementById('mo-upd');
    if (!el) {
      el = document.createElement('div');
      el.id = 'mo-upd';
      el.setAttribute('dir', 'rtl');
      el.style.cssText = 'position:sticky;top:0;z-index:9999;display:flex;align-items:center;gap:10px;flex-wrap:wrap;' +
        'margin:0 0 14px;padding:11px 14px;border-radius:16px;border:1px solid rgba(255,210,94,.55);' +
        'background:linear-gradient(135deg,rgba(255,210,94,.20),rgba(255,122,24,.16)),#16130c;' +
        'color:#f2ede4;font-family:inherit;font-size:13px;line-height:1.5;' +
        'box-shadow:0 10px 26px -14px rgba(0,0,0,.8)';
      document.body.insertBefore(el, document.body.firstChild);
    }
    el.innerHTML =
      '<div style="flex:1;min-width:180px">' +
        '<b style="color:#ffd25e">فيه نسخة أحدث من ' + esc(appName) + ' (' + esc(info.name || info.code) + ')</b>' +
        '<div style="color:#d8d1c4;font-size:12px;margin-top:2px">' +
          esc(info.notes || 'حدّث التطبيق عشان تاخد آخر التحسينات.') +
        '</div>' +
      '</div>' +
      '<a href="' + esc(info.url) + '" style="background:linear-gradient(135deg,#fedb0c,#ff7a18);color:#14110f;' +
        'text-decoration:none;font-weight:700;border-radius:999px;padding:9px 18px;font-size:13px;white-space:nowrap">' +
        'حدّث دلوقتي</a>' +
      '<button type="button" aria-label="إغلاق" style="background:transparent;border:0;color:#8f8778;' +
        'font-size:20px;line-height:1;cursor:pointer">×</button>';
    el.querySelector('button').onclick = function () {
      el.remove();
      try { sessionStorage.setItem(seenKey, String(info.code)); } catch (e) {}
    };
  }

  function run() {
    fetch(url + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j) return;
        var info = (j.apps && j.apps[appId]) || j[appId];
        if (!info || !info.code || Number(info.code) <= code) return;
        var seen = null;
        try { seen = sessionStorage.getItem(seenKey); } catch (e) {}
        if (seen === String(info.code)) return;
        bar(info);
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
