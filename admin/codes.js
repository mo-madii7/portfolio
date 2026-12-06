/* MO Admin — قسم أكواد تفعيل البلاجن.
   بيتكلم مع Worker اسمه mo-codes، والمفتاح هو نفس مفتاح اللوحة (X-Site-Key). */
(function () {
  'use strict';
  var API = window.MO_CODES_API || 'https://mo-codes.mohamad-madih-20.workers.dev';
  var PLAN = { 30: 'شهري — ٢٠٠ جنيه', 180: '٦ شهور — ٦٠٠ جنيه', 365: 'سنوي — ١٠٠٠ جنيه' };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function key() { try { return sessionStorage.getItem('hub_site_key') || window.MO_PREVIEW_KEY || ''; } catch (e) { return window.MO_PREVIEW_KEY || ''; } }
  function hdrs() { return { 'X-Site-Key': key(), 'Content-Type': 'application/json' }; }

  async function api(path, opts) {
    var r = await fetch(API + path, opts || { headers: hdrs() });
    var d = null; try { d = await r.json(); } catch (e) {}
    if (!r.ok) throw new Error((d && d.error) || ('http_' + r.status));
    return d;
  }

  function planLabel(days) { return PLAN[days] || (days + ' يوم'); }
  function statusPill(c) {
    if (c.status === 'revoked') return '<span class="mo-cs-pill off">ملغي</span>';
    return '<span class="mo-cs-pill on">متاح</span>';
  }

  function render(codes) {
    var box = $('mo-codes-list');
    if (!box) return;
    if (!codes || !codes.length) {
      box.innerHTML = '<div class="hub-card hub-muted">مفيش أكواد لسه — أول كود هيتعمل من الفورم فوق.</div>';
      return;
    }
    box.innerHTML = codes.map(function (c) {
      var d = new Date(c.created_at);
      var date = d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
      return '<div class="hub-card mo-cs-row">' +
        '<div class="mo-cs-main">' +
        '<div class="mo-cs-code">' + esc(c.code) + '</div>' +
        '<div class="hub-muted">' + esc(c.email) + ' · ' + esc(planLabel(c.days)) + ' · ' + esc(date) + '</div>' +
        '</div>' +
        '<div class="mo-cs-side">' + statusPill(c) +
        '<button class="dv-btn dv-btn-line dv-btn-sm" data-copy="' + esc(c.code) + '" type="button">نسخ</button>' +
        (c.status === 'revoked'
          ? '<button class="dv-btn dv-btn-line dv-btn-sm" data-on="' + esc(c.id) + '" type="button">رجّع</button>'
          : '<button class="dv-btn dv-btn-line dv-btn-sm" data-off="' + esc(c.id) + '" type="button">إلغاء</button>') +
        '</div></div>';
    }).join('');
    box.querySelectorAll('[data-copy]').forEach(function (b) {
      b.onclick = function () {
        var code = b.getAttribute('data-copy');
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code);
          else { var t = document.createElement('textarea'); t.value = code; document.body.appendChild(t); t.select(); document.execCommand('copy'); document.body.removeChild(t); }
          b.textContent = 'اتنسخ ✓';
        } catch (e) { b.textContent = code; }
      };
    });
    box.querySelectorAll('[data-off]').forEach(function (b) { b.onclick = function () { setStatus(b.getAttribute('data-off'), 'revoked'); }; });
    box.querySelectorAll('[data-on]').forEach(function (b) { b.onclick = function () { setStatus(b.getAttribute('data-on'), 'new'); }; });
  }

  function msg(t, bad) {
    var el = $('mo-codes-msg');
    if (!el) return;
    el.textContent = t;
    el.className = 'mo-cs-msg' + (bad ? ' bad' : '');
    clearTimeout(msg._t);
    msg._t = setTimeout(function () { el.textContent = ''; }, 8000);
  }

  async function load() {
    try { var d = await api('/api/codes'); render(d.codes); }
    catch (e) { msg(e.message === 'unauthorized' ? 'مفتاح اللوحة مش مقبول — افتح اللوحة من جديد.' : 'مش عارف أجيب الأكواد دلوقتي.', true); }
  }

  async function setStatus(id, status) {
    try {
      var d = await api('/api/codes/revoke', { method: 'POST', headers: hdrs(), body: JSON.stringify({ id: id, status: status }) });
      render(d.codes);
      msg(status === 'revoked' ? 'الكود اتلغى.' : 'الكود رجع شغال.');
    } catch (e) { msg('التغيير ما تمّش، جرّب تاني.', true); }
  }

  function init() {
    var make = $('mo-codes-make');
    if (!make) return;
    make.onclick = async function () {
      var email = ($('mo-codes-email').value || '').trim();
      var days = parseInt($('mo-codes-plan').value, 10);
      var count = parseInt($('mo-codes-count').value, 10) || 1;
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { msg('اكتب إيميل صحيح.', true); return; }
      make.disabled = true;
      try {
        var d = await api('/api/codes/generate', { method: 'POST', headers: hdrs(), body: JSON.stringify({ email: email, days: days, count: count }) });
        render(d.codes);
        var made = (d.created || []).map(function (c) { return c.code; });
        msg(made.length === 1 ? ('الكود: ' + made[0]) : (made.length + ' أكواد اتولّدوا'));
      } catch (e) { msg(e.message === 'unauthorized' ? 'مفتاح اللوحة مش مقبول.' : 'التوليد ما تمّش، جرّب تاني.', true); }
      make.disabled = false;
    };
    load();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
