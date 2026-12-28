/* ভার্টিক্যাল কপি: পুরোনো স্কেলের ধাপ যা-ই হোক, ৩০ জুন ২০২৬ পর্যন্ত চাকরির পূর্ণ বছর যত,
   নতুন স্কেলের তত নং ধাপে নির্ধারণ (কমপক্ষে ১ নং, সর্বোচ্চ স্কেলের শেষ ধাপ)।
   এটি সরকারি নিয়ম নয় — "এভাবে নির্ধারণ হলে কত হতো" তার হিসাব। বাকি হিসাব calc.js-এর মতোই। */
var __vJoin = null;
const V_ON = new Date(2026, 5, 30);
const _origTimeline = computeTimeline;
computeTimeline = function (inp) { __vJoin = inp.joinDate; return _origTimeline(inp); };

function fixPay(rankKey, oldBasic, oldStart) {
  const { newScale } = RANKS[rankKey];
  const years = __vJoin ? Math.max(0, diffYM(__vJoin, V_ON).y) : 0;
  const step = Math.min(Math.max(years, 1), newScale.length);
  const idx = step - 1;
  return { diff: oldBasic - oldStart, target: newScale[idx], idx, fixed: newScale[idx], personal: 0,
           exact: true, atStart: false, step, years, capped: years > newScale.length };
}

/* ভার্টিক্যাল কপির বিজ্ঞাপন: নির্বাচনী অ্যাপ (মূল অ্যাপের বিজ্ঞাপন তালিকা বদলায় না) */
if (typeof SITE_CONFIG !== 'undefined') {
  SITE_CONFIG.ads = [{
    id: 'election',
    image: 'assets/img/ad-election.jpg',
    alt: 'চেয়ারম্যান ও মেম্বার প্রার্থীদের জন্য ডিজিটাল নির্বাচনী অ্যাপ — হোয়াটসঅ্যাপ ০১৬১০-০৬৫০৫৭',
    whatsapp: '8801610065057',
    message: 'আসসালামু আলাইকুম, নির্বাচনী অ্যাপ সম্পর্কে বিস্তারিত জানতে চাই।',
    cta: 'হোয়াটসঅ্যাপে বিস্তারিত জানুন',
    hooks: [
      { t: 'ইউপি নির্বাচনে প্রার্থী হচ্ছেন?', s: 'ভোটার তালিকা, স্লিপ, কর্মী ও এসএমএস — সব এক অ্যাপে' },
      { t: 'ভোটার স্লিপ প্রিন্ট এখন মিনিটেই', s: 'ওয়ার্ড ও মহল্লাভিত্তিক স্লিপ, মোবাইল থেকেই' },
      { t: 'কর্মীদের কাজ এক জায়গা থেকে দেখুন', s: 'কে কোন মহল্লায় কতজন ভোটার যোগ করল — সব হিসাব' },
      { t: 'প্রার্থীর নিজস্ব ওয়েবসাইট', s: 'ইশতেহার ও প্রচারণা ভোটারদের হাতে পৌঁছে দিন' },
    ],
  }].concat(SITE_CONFIG.ads || []);
}
