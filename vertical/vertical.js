/* ভার্টিক্যাল কপি: পুরোনো স্কেলের যে ধাপ, নতুন স্কেলেও সেই ধাপ।
   এটি সরকারি নিয়ম নয় — "এভাবে নির্ধারণ হলে কত হতো" তার হিসাব। calc.js-এর fixPay এখানে বদলানো হয়; বাকি হিসাব একই। */
function fixPay(rankKey, oldBasic, oldStart) {
  const { oldScale, newScale } = RANKS[rankKey];
  let idx = oldScale.findIndex(s => s >= oldBasic);
  if (idx === -1) idx = oldScale.length - 1;
  idx = Math.min(idx, newScale.length - 1);
  return { diff: oldBasic - oldStart, target: newScale[idx], idx, fixed: newScale[idx], personal: 0, exact: true, atStart: false, step: idx + 1 };
}
