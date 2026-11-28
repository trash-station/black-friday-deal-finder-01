// Formatting and verdict rules for Real Deal Radar. The verdict is always
// computed from the two prices, never typed in: the same rule runs for
// every deal, so a "REAL DEAL" badge always means the same thing.

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saved(deal) {
  return deal.usual - deal.sale;
}

// REAL: 30% or more off the list price. GOOD: 15-29%. MODEST: under 15%.
export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct >= 30) return 'REAL DEAL';
  if (pct >= 15) return 'GOOD';
  return 'MODEST';
}

export function verdictClass(deal) {
  const v = verdictFor(deal);
  if (v === 'REAL DEAL') return 'verdict-real';
  if (v === 'GOOD') return 'verdict-good';
  return 'verdict-modest';
}

export function verdictBlurb(deal) {
  const pct = discountPct(deal);
  const v = verdictFor(deal);
  if (v === 'REAL DEAL') return pct + '% off list — a genuine Black Friday cut.';
  if (v === 'GOOD') return pct + '% off list — worth it if you need it now.';
  return 'Only ' + pct + '% off list — a small cut; fine if you were buying it anyway.';
}

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
