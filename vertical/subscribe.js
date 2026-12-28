/* ভার্টিক্যাল কপি: হিসাব দেখার আগে গুগল অ্যাকাউন্ট দিয়ে সাবস্ক্রাইব।
   বাটনে চাপলে গুগলের অ্যাকাউন্ট বাছার জানালা আসে; সার্ভার টোকেন যাচাই করে জিমেইল সেভ করে
   এবং আগে সাবস্ক্রাইব করা থাকলে চিনে নেয়। এখানের কী ও Client ID দুটোই পাবলিক। */
(function () {
  const SB_URL = 'https://zjfvaujtbpxamdfbemoq.supabase.co';
  const SB_KEY = 'sb_publishable_vnddcR16EA1oXIhizrE_DA_szNeMdjF';
  const CLIENT_ID = '793423015276-j6dqnur0m1eq1qt89o86j98fd9k9usvo.apps.googleusercontent.com';
  const KEY = 'jsi2026_vsub';
  const LABEL = 'সাবস্ক্রাইব করুন';
  let after = null, client = null;

  const $id = id => document.getElementById(id);
  // ব্রাউজার ফ্রেমের ভেতরে স্টোরেজ আটকালেও যেন দ্বিতীয়বার না চায়: মেমরি + ই-শপের স্টোরেজেও রাখা হয়
  const SHOP = ['https://anameshop.com', 'https://www.anameshop.com'];
  const framed = window.parent !== window;
  let done = false;
  window.vIsSub = function () { if (done) return true; try { return !!localStorage.getItem(KEY); } catch (e) { return false; } };
  const tellShop = t => { if (framed) window.parent.postMessage({ t }, '*'); }; // কোনো ব্যক্তিগত তথ্য পাঠানো হয় না
  function remember(email) {
    done = true;
    try { if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, JSON.stringify({ email, at: Date.now() })); } catch (e) {}
  }
  window.addEventListener('message', e => {
    if (e.source !== window.parent || !SHOP.includes(e.origin) || !e.data || e.data.t !== 'vsub:has') return;
    remember('');
    const w = $id('subPop');
    if (w && !w.hidden) { close(); const cb = after; after = null; if (cb) setTimeout(cb, 260); }
  });
  tellShop(window.vIsSub() ? 'vsub:set' : 'vsub:get');

  window.vLockedCard = function () {
    return `<div class="card empty vsub-lock"><div class="em">🔒</div><b>আপনার হিসাব প্রস্তুত</b>
      <p>হিসাবটি দেখতে অনুগ্রহ করে আগে সাবস্ক্রাইব করুন।</p>
      <button class="btn btn-primary" type="button" onclick="vOpenSub()">সাবস্ক্রাইব করুন</button></div>`;
  };

  function busy(on) {
    const b = $id('subBtn');
    b.disabled = on; b.classList.toggle('busy', on);
    $id('subBtnTxt').textContent = on ? 'অপেক্ষা করুন…' : LABEL;
  }
  const fail = msg => { busy(false); $id('subErr').textContent = msg; };

  window.vOpenSub = function (cb) {
    after = typeof cb === 'function' ? cb : after;
    const w = $id('subPop');
    busy(false); $id('subErr').textContent = '';
    w.hidden = false; requestAnimationFrame(() => w.classList.add('show'));
    loadGoogle();
    tellShop('vsub:get');
  };
  function close() {
    const w = $id('subPop');
    w.classList.remove('show'); setTimeout(() => { w.hidden = true; }, 250);
  }

  async function onToken(res) {
    if (!res || !res.access_token) return fail('সাবস্ক্রাইব সম্পন্ন হয়নি। আবার চেষ্টা করুন।');
    try {
      const r = await fetch(SB_URL + '/functions/v1/google-subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SB_KEY },
        body: JSON.stringify({ access_token: res.access_token }),
      });
      if (!r.ok) throw new Error(r.status);
      const d = await r.json();
      remember(d.email);
      tellShop('vsub:set');
      close(); busy(false);
      const t = $id('toast');
      if (t) { t.textContent = d.already ? 'আপনি আগেই সাবস্ক্রাইব করেছেন' : 'সাবস্ক্রাইব সম্পন্ন হয়েছে'; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2600); }
      const cb = after; after = null;
      if (cb) setTimeout(cb, 260);
    } catch (x) {
      fail('সাবস্ক্রাইব সম্পন্ন হয়নি। ইন্টারনেট সংযোগ যাচাই করে আবার চেষ্টা করুন।');
    }
  }

  function setup() {
    if (client || !window.google || !google.accounts || !google.accounts.oauth2) return;
    client = google.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID,
      scope: 'email',
      callback: onToken,
      error_callback: e => fail(e && e.type === 'popup_closed' ? '' : 'গুগলের জানালা খোলেনি। অনুগ্রহ করে Chrome ব্রাউজারে খুলে আবার চেষ্টা করুন।'),
    });
  }

  function loadGoogle() {
    if (window.google && google.accounts) return setup();
    if ($id('gsiScript')) return;
    const sc = document.createElement('script');
    sc.id = 'gsiScript'; sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true;
    sc.onload = setup;
    sc.onerror = () => sc.remove();
    document.head.appendChild(sc);
  }

  function subscribe() {
    $id('subErr').textContent = '';
    setup();
    if (!client) { loadGoogle(); $id('subErr').textContent = 'গুগল লোড হচ্ছে, একটু পর আবার চাপুন।'; return; }
    busy(true);
    client.requestAccessToken({ prompt: 'select_account' });
  }

  document.addEventListener('DOMContentLoaded', () => {
    $id('subBtn').onclick = subscribe;
    $id('subX').onclick = close;
    $id('subPop').addEventListener('click', e => { if (e.target.id === 'subPop') close(); });
  });
})();
