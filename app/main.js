// Boot and router for Real Deal Radar. Hash routes only, no network:
//   #/                  home, all deals
//   #/category/<name>   home, filtered to one category
//   #/real              home, real deals only
//   #/top               the 10 realest deals
//   #/deal/<id>         one deal, in full
//   #/method            sources & methods
// Filter controls re-render in place; the route never changes under them.

import { CATEGORIES } from './data.js';
import { renderDeal, renderHome, renderMethod, renderTop } from './views.js';

const app = document.getElementById('app');

const state = { q: '', category: 'All', store: 'All', minDisc: 0, verdict: 'All', sort: 'discount' };

function freshState() {
  return { q: '', category: 'All', store: 'All', minDisc: 0, verdict: 'All', sort: 'discount' };
}

// Route navigation sets the filters from the route (a fresh state each
// time, so "All deals" never shows a stale filter). Filter controls call
// draw() directly and keep the state they have.
function go() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/');
  if (parts[0] === 'category' && parts[1]) {
    const name = decodeURIComponent(parts[1]);
    Object.assign(state, freshState(), { category: CATEGORIES.includes(name) ? name : 'All' });
  } else if (parts[0] === 'real') {
    Object.assign(state, freshState(), { verdict: 'REAL DEAL' });
  } else if (parts[0] === 'top' || parts[0] === 'method' || parts[0] === 'deal') {
    // these pages carry no filters; leave the state alone
  } else {
    Object.assign(state, freshState());
  }
  draw();
}

function draw() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/');
  let html;
  if (parts[0] === 'top') {
    html = renderTop();
  } else if (parts[0] === 'method') {
    html = renderMethod();
  } else if (parts[0] === 'deal' && parts[1]) {
    html = renderDeal(decodeURIComponent(parts[1]));
  } else {
    html = renderHome(state);
  }
  app.innerHTML = html;
  wireFilters();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('on', a.getAttribute('href') === hash || (hash === '#/' && a.getAttribute('href') === '#/'));
  });
  window.__shotReady = true;
}

function wireFilters() {
  const q = document.getElementById('q');
  if (q) q.addEventListener('input', () => { state.q = q.value; draw(); const nq = document.getElementById('q'); nq.focus(); nq.setSelectionRange(nq.value.length, nq.value.length); });
  const cats = document.getElementById('cats');
  if (cats) cats.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-cat]');
    if (!b) return;
    state.category = b.dataset.cat;
    draw();
  });
  const bind = (id, key, parse) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', () => { state[key] = parse ? parse(el.value) : el.value; draw(); });
  };
  bind('store', 'store');
  bind('mindisc', 'minDisc', Number);
  bind('verdict', 'verdict');
  bind('sort', 'sort');
}

window.addEventListener('hashchange', go);
go();
