/* ভার্টিক্যাল কপি: হিসাব দেখার আগে জিমেইল দিয়ে সাবস্ক্রাইব।
   জিমেইল Supabase-এর jsi_subscribers টেবিলে যায় (শুধু jsi_subscribe ফাংশন দিয়ে যোগ করা যায়, পড়া যায় না)।
   এখানে শুধু পাবলিশেবল কী — এটি ব্রাউজারে রাখার জন্যই তৈরি। */
(function () {
  const SB_URL = 'https://zjfvaujtbpxamdfbemoq.supabase.co';
  const SB_KEY = 'sb_publishable_vnddcR16EA1oXIhizrE_DA_szNeMdjF';
  const KEY = 'jsi2026_vsub';
  let after = null;

  window.vIsSub = function () { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } };

  window.vLockedCard = function () {
    return `<div class="card empty vsub-lock"><div class="em">🔒</div><b>আপনার হিসাব প্রস্তুত</b>
      <p>হিসাবটি দেখতে অনুগ্রহ করে আগে আপনার জিমেইল দিয়ে সাবস্ক্রাইব করুন।</p>
      <button class="btn btn-primary" type="button" onclick="vOpenSub()">সাবস্ক্রাইব করুন</button></div>`;
  };

  window.vOpenSub = function (cb) {
    after = typeof cb === 'function' ? cb : after;
    const w = document.getElementById('subPop');
    document.getElementById('subErr').textContent = '';
    w.hidden = false; requestAnimationFrame(() => w.classList.add('show'));
    setTimeout(() => document.getElementById('subEmail').focus(), 250);
  };
  function close() {
    const w = document.getElementById('subPop');
    w.classList.remove('show'); setTimeout(() => { w.hidden = true; }, 250);
  }

  async function submit(e) {
    e.preventDefault();
    const inp = document.getElementById('subEmail'), err = document.getElementById('subErr'), btn = document.getElementById('subBtn');
    const email = inp.value.trim().toLowerCase();
    if (!/^[a-z0-9._%+-]+@gmail\.com$/.test(email)) { err.textContent = 'অনুগ্রহ করে একটি সঠিক জিমেইল ঠিকানা দিন (যেমন: name@gmail.com)।'; inp.focus(); return; }
    btn.disabled = true; btn.textContent = 'সাবস্ক্রাইব হচ্ছে…'; err.textContent = '';
    try {
      const r = await fetch(SB_URL + '/rest/v1/rpc/jsi_subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SB_KEY },
        body: JSON.stringify({ p_email: email, p_source: 'vertical' }),
      });
      if (!r.ok) throw new Error(r.status);
      try { localStorage.setItem(KEY, JSON.stringify({ email, at: Date.now() })); } catch (x) {}
      close();
      const cb = after; after = null;
      if (cb) setTimeout(cb, 260);
    } catch (x) {
      err.textContent = 'সাবস্ক্রাইব সম্পন্ন হয়নি। ইন্টারনেট সংযোগ যাচাই করে আবার চেষ্টা করুন।';
    } finally { btn.disabled = false; btn.textContent = 'সাবস্ক্রাইব করে হিসাব দেখুন'; }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('subForm').addEventListener('submit', submit);
    document.getElementById('subX').onclick = close;
    document.getElementById('subEmail').addEventListener('input', () => { document.getElementById('subErr').textContent = ''; });
    document.getElementById('subPop').addEventListener('click', e => { if (e.target.id === 'subPop') close(); });
  });
})();
