/* ভার্টিক্যাল অ্যাপের আলাদা ভিজিটর গণনা (মূল অ্যাপের সংখ্যা থেকে পৃথক)। একই ব্রাউজার একবারই গোনা হয়। */
(function () {
  'use strict';
  var BN = '০১২৩৪৫৬৭৮৯';
  var toBn = function (s) { return String(s).replace(/\d/g, function (d) { return BN[d]; }); };
  var fmt = function (n) { return typeof bn === 'function' ? bn(n) : toBn(n.toLocaleString('en-IN')); };

  /* ---------- মোট ভিজিটর ---------- */
  var NS = 'anamul-h444-jsi-2026', KEY = 'vertical', SEEN = 'jsi2026_vertical_seen_v1';
  var numEl = document.getElementById('visitNum');
  if (!numEl) return;

  function badgeFallback() {
    // ছবি-কাউন্টার: কোনো স্ক্রিপ্ট/CORS লাগে না
    var img = new Image();
    img.alt = 'ভিজিটর সংখ্যা';
    img.className = 'visit-badge';
    img.src = 'https://hits.sh/anamul-h444.github.io/jsi-2026-vertical.svg?view=total&style=flat-square&label=%20&color=1c2a25&labelColor=1c2a25';
    img.onload = function () { numEl.textContent = ''; numEl.appendChild(img); };
    img.onerror = function () { numEl.textContent = '—'; };
  }

  var seen = false;
  try { seen = localStorage.getItem(SEEN) === '1'; } catch (e) {}
  var base = 'https://api.counterapi.dev/v1/' + NS + '/' + KEY;
  var ctrl = 'AbortController' in window ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 6000);

  fetch(seen ? base + '/' : base + '/up', { signal: ctrl ? ctrl.signal : undefined, cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) {
      clearTimeout(timer);
      var n = Number(d && d.count);
      if (!isFinite(n) || n <= 0) throw new Error('bad');
      if (!seen) { try { localStorage.setItem(SEEN, '1'); } catch (e) {} }
      numEl.textContent = fmt(n);
    })
    .catch(function () { clearTimeout(timer); badgeFallback(); });
})();
