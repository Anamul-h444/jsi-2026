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
