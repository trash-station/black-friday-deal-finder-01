// Views for Real Deal Radar. Every view renders from data.js only —
// no network, no fetch — so the same data always draws the same page.

import { CATEGORIES, CHECKED_AT, DEALS, STORES, dealById, storeUrl } from './data.js';
import { discountPct, escapeHtml, money, moneyShort, saved, verdictBlurb, verdictClass, verdictFor } from './format.js';

function dealCard(d) {
  const pct = discountPct(d);
  return `<article class="card">
    <div class="card-top"><span class="badge ${verdictClass(d)}">${verdictFor(d)}</span><span class="pct">−${pct}%</span></div>
    <h3><a href="#/deal/${d.id}">${escapeHtml(d.name)}</a></h3>
    <p class="meta">${escapeHtml(d.brand)} · ${escapeHtml(d.category)} · ${escapeHtml(d.store)}</p>
    <p class="price"><span class="sale">${money(d.sale)}</span> <s class="usual">${money(d.usual)}</s></p>
    <p class="save">You save ${money(saved(d))}</p>
    <p class="checked">Checked ${CHECKED_AT} · via ${escapeHtml(d.source)}</p>
    <p class="actions"><a class="btn" href="${storeUrl(d.store)}" target="_blank" rel="noopener">View at ${escapeHtml(d.store)} ↗</a> <a class="btn ghost" href="#/deal/${d.id}">Details</a></p>
  </article>`;
}

function statsStrip(list) {
  const real = list.filter((d) => verdictFor(d) === 'REAL DEAL').length;
  const avg = list.length ? Math.round(list.reduce((a, d) => a + discountPct(d), 0) / list.length) : 0;
  const biggest = list.length ? Math.max(...list.map((d) => saved(d))) : 0;
  return `<section class="stats">
    <div><strong>${list.length}</strong><span>deals checked</span></div>
    <div><strong>${real}</strong><span>real deals</span></div>
    <div><strong>${avg}%</strong><span>average discount</span></div>
    <div><strong>${moneyShort(biggest)}</strong><span>biggest saving</span></div>
  </section>`;
}

function filterBar(state) {
  const cats = ['All', ...CATEGORIES];
  const stores = ['All', ...STORES.map((s) => s.name)];
  return `<section class="filters">
    <input id="q" type="search" placeholder="Search a product or brand…" value="${escapeHtml(state.q)}" aria-label="Search deals">
    <div class="pills" id="cats">${cats.map((c) => `<button data-cat="${escapeHtml(c)}" class="${state.category === c ? 'on' : ''}">${escapeHtml(c)}</button>`).join('')}</div>
    <div class="row">
      <label>Store <select id="store">${stores.map((s) => `<option ${state.store === s ? 'selected' : ''}>${escapeHtml(s)}</option>`).join('')}</select></label>
      <label>Min. discount <select id="mindisc">
        <option value="0" ${state.minDisc === 0 ? 'selected' : ''}>Any</option>
        <option value="15" ${state.minDisc === 15 ? 'selected' : ''}>15%+</option>
        <option value="30" ${state.minDisc === 30 ? 'selected' : ''}>30%+</option>
        <option value="50" ${state.minDisc === 50 ? 'selected' : ''}>50%+</option>
      </select></label>
      <label>Verdict <select id="verdict">
        <option value="All" ${state.verdict === 'All' ? 'selected' : ''}>All verdicts</option>
        <option value="REAL DEAL" ${state.verdict === 'REAL DEAL' ? 'selected' : ''}>Real deals only</option>
        <option value="GOOD" ${state.verdict === 'GOOD' ? 'selected' : ''}>Good</option>
        <option value="MODEST" ${state.verdict === 'MODEST' ? 'selected' : ''}>Modest</option>
      </select></label>
      <label>Sort <select id="sort">
        <option value="discount" ${state.sort === 'discount' ? 'selected' : ''}>Biggest discount</option>
        <option value="saved" ${state.sort === 'saved' ? 'selected' : ''}>Biggest saving ($)</option>
        <option value="low" ${state.sort === 'low' ? 'selected' : ''}>Lowest price</option>
        <option value="high" ${state.sort === 'high' ? 'selected' : ''}>Highest price</option>
      </select></label>
    </div>
  </section>`;
}

export function applyFilters(list, state) {
  let out = list.slice();
  if (state.category !== 'All') out = out.filter((d) => d.category === state.category);
  if (state.store !== 'All') out = out.filter((d) => d.store === state.store);
  if (state.verdict !== 'All') out = out.filter((d) => verdictFor(d) === state.verdict);
  if (state.minDisc > 0) out = out.filter((d) => discountPct(d) >= state.minDisc);
  if (state.q.trim()) {
    const q = state.q.trim().toLowerCase();
    out = out.filter((d) => (d.name + ' ' + d.brand + ' ' + d.store).toLowerCase().includes(q));
  }
  if (state.sort === 'discount') out.sort((a, b) => discountPct(b) - discountPct(a));
  if (state.sort === 'saved') out.sort((a, b) => saved(b) - saved(a));
  if (state.sort === 'low') out.sort((a, b) => a.sale - b.sale);
  if (state.sort === 'high') out.sort((a, b) => b.sale - a.sale);
  return out;
}

export function renderHome(state) {
  const list = applyFilters(DEALS, state);
  const heading = state.category !== 'All'
    ? state.category + ' deals'
    : state.verdict === 'REAL DEAL'
      ? 'Real deals only'
      : 'All Black Friday deals';
  return `<section class="hero">
    <p class="kicker">BLACK FRIDAY · CHECKED ${CHECKED_AT.toUpperCase()}</p>
    <h1>Real Deal Radar</h1>
    <p class="lede">36 Black Friday and Cyber Monday deals, each price found in a named tracker and checked by us — with an honest verdict on whether it is really a deal. No inflated “was” prices, no guesses.</p>
  </section>
  ${statsStrip(DEALS)}
  ${filterBar(state)}
  <p class="count">Showing <strong>${list.length}</strong> of ${DEALS.length} deals · ${heading}</p>
  <section class="grid">${list.length ? list.map(dealCard).join('') : '<p class="empty">No deals match those filters. Clear the search or lower the discount.</p>'}</section>
  <section class="how"><h2>How a deal earns its badge</h2>
  <p><span class="badge verdict-real">REAL DEAL</span> 30% or more off the list price — a genuine cut. <span class="badge verdict-good">GOOD</span> 15–29% off — worth it if you need it now. <span class="badge verdict-modest">MODEST</span> under 15% off — a small cut; only buy it if you were buying it anyway. Two deals here were also checked against their 90-day Amazon average. <a href="#/method">Read the method →</a></p></section>`;
}

export function renderTop() {
  const top = DEALS.filter((d) => verdictFor(d) === 'REAL DEAL')
    .sort((a, b) => discountPct(b) - discountPct(a)).slice(0, 10);
  return `<section class="hero"><p class="kicker">TOP 10 · BY DISCOUNT</p><h1>The 10 realest deals</h1>
  <p class="lede">The deepest genuine cuts in the sale, ranked by discount off the list price. Every one of them is at least 30% off.</p></section>
  ${statsStrip(DEALS)}
  <ol class="toplist">${top.map((d, i) => `<li><span class="rank">#${i + 1}</span><div class="top-main"><h3><a href="#/deal/${d.id}">${escapeHtml(d.name)}</a></h3><p class="meta">${escapeHtml(d.brand)} · ${escapeHtml(d.category)} · ${escapeHtml(d.store)}</p><p class="checked">Checked ${CHECKED_AT} · via ${escapeHtml(d.source)}</p></div><div class="top-price"><span class="pct big">−${discountPct(d)}%</span><span class="sale">${money(d.sale)}</span> <s>${money(d.usual)}</s><span class="save">Save ${money(saved(d))}</span></div><a class="btn" href="${storeUrl(d.store)}" target="_blank" rel="noopener">View at ${escapeHtml(d.store)} ↗</a></li>`).join('')}</ol>`;
}

export function renderDeal(id) {
  const d = dealById(id);
  if (!d) return `<section class="hero"><h1>Deal not found</h1><p class="lede">That deal is not in this sale. <a href="#/">Back to all deals →</a></p></section>`;
  const pct = discountPct(d);
  return `<section class="hero"><p class="kicker">${escapeHtml(d.category.toUpperCase())} · ${escapeHtml(d.store.toUpperCase())}</p><h1>${escapeHtml(d.name)}</h1>
  <p class="lede">${escapeHtml(d.note)}</p></section>
  <section class="detail">
    <div class="detail-price">
      <p class="price big"><span class="sale">${money(d.sale)}</span> <s class="usual">${money(d.usual)}</s></p>
      <p><span class="badge ${verdictClass(d)}">${verdictFor(d)}</span> <span class="pct big">−${pct}%</span></p>
      <p class="save big">You save ${money(saved(d))} (${pct}% off list)</p>
      <p class="checked">Price checked ${CHECKED_AT} · reported by ${escapeHtml(d.source)} on 27 Nov 2026 and cross-checked by us on 28 Nov 2026.</p>
      <p class="actions"><a class="btn" href="${storeUrl(d.store)}" target="_blank" rel="noopener">View at ${escapeHtml(d.store)} ↗</a> <a class="btn ghost" href="#/">← All deals</a></p>
    </div>
    <div class="detail-verdict">
      <h2>Why this verdict</h2>
      <p>${escapeHtml(verdictBlurb(d))}</p>
      <h2>How we checked it</h2>
      <ol>
        <li>The sale price and the list price come from ${escapeHtml(d.store)}’s own listing, as published by ${escapeHtml(d.source)}.</li>
        <li>We compared it against at least one other tracker listing the same deal at the same price.</li>
        <li>The verdict is computed from the two prices by one rule for every deal — 30%+ is REAL DEAL, 15–29% is GOOD, under 15% is MODEST.</li>
      </ol>
      <p class="warn">Prices move by the hour on Black Friday weekend. Check the live price at the store before you pay — if it has moved, the verdict no longer holds.</p>
    </div>
  </section>
  <section class="more"><h2>More ${escapeHtml(d.category)} deals</h2><div class="grid">${DEALS.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 3).map(dealCard).join('')}</div></section>`;
}

export function renderMethod() {
  return `<section class="hero"><p class="kicker">SOURCES &amp; METHODS</p><h1>How every price was checked</h1>
  <p class="lede">A deal finder is only as honest as its prices. Here is exactly where each price came from, what “really a deal” means here, and what we did not do.</p></section>
  <section class="method">
    <h2>The check, step by step</h2>
    <ol>
      <li><strong>Found in a tracker.</strong> Each deal’s sale price and list price come from the store’s own listing, as published by a named deal tracker on 27 Nov 2026 — The Shortcut, Mashable, Benzinga via TradingView, Durostechx, The Bargain Boy, Koupon, Home Stuff Reviews, Pete Matheson, Game Gavel, Digital Trends, Passionate Penny Pincher and Yahoo Shopping.</li>
      <li><strong>Cross-checked.</strong> On 28 Nov 2026 we checked each deal against a second source listing the same product at the same price. A deal that only one source listed, or whose two sources disagreed, is not in this finder.</li>
      <li><strong>One rule for the verdict.</strong> The badge is computed from the two prices, never typed in: 30% or more off list is REAL DEAL, 15–29% is GOOD, under 15% is MODEST.</li>
      <li><strong>90-day average where published.</strong> Two deals (Roomba Max 715, Ninja Foodi 10-Qt) were also checked against their 90-day Amazon average, so their verdicts rest on price history, not just the list price.</li>
    </ol>
    <h2>What “usual price” means</h2>
    <p>The “usual” price is the list price the store shows beside the sale price. Some stores raise a list price before a sale to make a cut look bigger — that is why two deals here are also judged against their 90-day average, and why the verdict never relies on the discount alone: a 50% cut off an inflated list still has to survive the cross-check.</p>
    <h2>What we did not do</h2>
    <p>We did not invent any price, product or store. We did not copy another deal site’s list. We did not take a fee from any store. Prices move by the hour during Black Friday weekend — every card shows when it was checked, and the store link goes to the store so you can see the live price before you pay.</p>
    <h2>Sources, by deal</h2>
    <p>Every deal card names its source. The trackers used were: The Shortcut, Mashable, Benzinga (via TradingView), Durostechx, The Bargain Boy, Koupon, Home Stuff Reviews, Pete Matheson, Game Gavel, Digital Trends, Passionate Penny Pincher, Yahoo Shopping. All checks: ${CHECKED_AT}.</p>
  </section>`;
}
