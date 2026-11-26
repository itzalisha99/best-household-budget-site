// HomeLedger router + interactivity. Hash routes, every control works.
import { dashboard, budget, transactions, bills, goals, reports, calculators, household, missing, state, saveState, fmt0, allTx } from './views.js';
import { CATEGORIES } from './data.js';

const app = document.getElementById('app');
const NAV = [
  ['#/', 'Dashboard'], ['#/budget', 'Budget'], ['#/transactions', 'Transactions'],
  ['#/bills', 'Bills'], ['#/goals', 'Goals'], ['#/reports', 'Reports'],
  ['#/calculators', 'Calculators'], ['#/household', 'Household'],
];

function nav() {
  return `<header><a class="brand" href="#/">💰 HomeLedger</a><span class="tagline">The Alvarez household budget</span>
  <nav>${NAV.map(([h, l]) => `<a href="${h}" class="${location.hash === h || (h === '#/' && (location.hash === '' || location.hash === '#/')) ? 'active' : ''}">${l}</a>`).join('')}</nav></header>`;
}
document.querySelector('header').outerHTML = nav();

function render() {
  window.__shotReady = false;
  const h = location.hash || '#/';
  let html;
  if (h === '#/' || h === '') { document.title = 'HomeLedger — Household Budget'; html = dashboard(); }
  else if (h === '#/budget') { document.title = 'Budget | HomeLedger'; html = budget(); }
  else if (h.startsWith('#/transactions')) { document.title = 'Transactions | HomeLedger'; html = transactions(); }
  else if (h === '#/bills') { document.title = 'Bills | HomeLedger'; html = bills(); }
  else if (h === '#/goals') { document.title = 'Goals | HomeLedger'; html = goals(); }
  else if (h === '#/reports') { document.title = 'Reports | HomeLedger'; html = reports(); }
  else if (h === '#/calculators') { document.title = 'Calculators | HomeLedger'; html = calculators(); }
  else if (h === '#/household') { document.title = 'Household | HomeLedger'; html = household(); }
  else { document.title = 'Not found | HomeLedger'; html = missing(); }
  app.innerHTML = html;
  document.querySelectorAll('header nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === h || (a.getAttribute('href') === '#/' && (h === '#/' || h === ''))));
  wire();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wire() {
  // Add a transaction
  const form = document.getElementById('add-tx');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const amt = Math.abs(parseFloat(fd.get('amt'))) * (fd.get('dir') === '1' ? 1 : -1);
    if (!amt || !fd.get('who').trim()) return;
    state.added.push({ d: 'Nov 26', who: fd.get('who').trim(), cat: fd.get('cat'), amt: Math.round(amt * 100) / 100 });
    saveState(state);
    render();
    const note = document.querySelector('#add-tx .note');
    if (note) note.textContent = 'Added — it now counts everywhere. (' + allTx().length + ' transactions in November.)';
  });
  // Filters
  const fc = document.getElementById('f-cat');
  if (fc) fc.addEventListener('change', () => { app.innerHTML = transactions(fc.value, document.getElementById('f-q').value); wire(); });
  const fq = document.getElementById('f-q');
  if (fq) fq.addEventListener('input', () => { const v = fq.value; app.innerHTML = transactions(document.getElementById('f-cat').value, v); wire(); const nq = document.getElementById('f-q'); nq.focus(); nq.setSelectionRange(nq.value.length, nq.value.length); });
  // Mark bill paid
  document.querySelectorAll('.paid-btn').forEach((b) => b.addEventListener('click', () => {
    const i = b.dataset.bill; state.paid[i] = !(state.paid[i] ?? true);
    // bills default paid=true in data; toggling flips the stored value
    saveState(state); render();
  }));
  // Goal top-ups
  document.querySelectorAll('.add-goal').forEach((b) => b.addEventListener('click', () => {
    const g = b.dataset.goal; state.extra[g] = (state.extra[g] || 0) + parseFloat(b.dataset.amt);
    saveState(state); render();
  }));
  // Edit a planned amount
  document.querySelectorAll('.plan-edit').forEach((b) => b.addEventListener('click', () => {
    const c = CATEGORIES.find((x) => x.id === b.dataset.cat);
    const cur = state.planned[c.id] ?? c.planned;
    const next = prompt(`Planned amount for ${c.name} in November ($)`, String(cur));
    if (next === null) return;
    const v = Math.max(0, Math.round(parseFloat(next) || 0));
    state.planned[c.id] = v; saveState(state); render();
  }));
  // Reset demo
  const reset = document.getElementById('reset-demo');
  if (reset) reset.addEventListener('click', () => { localStorage.removeItem('homeledger-v1'); location.reload(); });
  // Calculators
  wireCalc();
}

function num(id, def) { const el = document.getElementById(id); const v = el ? parseFloat(el.value) : NaN; return Number.isFinite(v) ? v : def; }
function wireCalc() {
  const out5030 = document.getElementById('c5030-out');
  if (out5030) {
    const run = () => {
      const pay = num('c5030-pay', 6850);
      out5030.innerHTML = `<p><strong>Needs (50%): ${fmt0(pay * 0.5)}</strong> — rent, bills, groceries, transport.<br><strong>Wants (30%): ${fmt0(pay * 0.3)}</strong> — eating out, fun, streaming.<br><strong>Savings (20%): ${fmt0(pay * 0.2)}</strong> — emergency fund, goals, retirement.</p>
      <p class="note">The Alvarez household actually plans ${fmt0(6768)} as 80% needs / 9% wants / 11% savings — rent and childcare are the heavy part. If your needs are over 50%, cut wants first, never savings.</p>`;
    };
    document.getElementById('c5030-pay').addEventListener('input', run); run();
  }
  const outDebt = document.getElementById('cdebt-out');
  if (outDebt) {
    const run = () => {
      const bal = num('cdebt-bal', 2400), apr = num('cdebt-apr', 19.9), pay = num('cdebt-pay', 200);
      const r = apr / 100 / 12;
      if (pay <= bal * r) { outDebt.innerHTML = `<p><strong>That payment never clears the debt</strong> — it does not even cover the monthly interest (${fmt0(bal * r)}). Raise the payment above ${fmt0(Math.ceil(bal * r) + 1)}.</p>`; return; }
      let b = bal, months = 0, interest = 0;
      while (b > 0 && months < 600) { const i = b * r; interest += i; b = b + i - pay; months++; }
      outDebt.innerHTML = `<p><strong>Debt-free in ${months} months</strong> (${(months / 12).toFixed(1)} years).<br>Total interest paid: <strong>${fmt0(interest)}</strong> — the debt really costs ${fmt0(bal + interest)}.<br>Paying ${fmt0(pay + 50)} a month instead clears it about ${Math.max(1, Math.round(months * 0.2))} months sooner.</p>`;
    };
    ['cdebt-bal', 'cdebt-apr', 'cdebt-pay'].forEach((id) => document.getElementById(id).addEventListener('input', run)); run();
  }
  const outEmerg = document.getElementById('cemerg-out');
  if (outEmerg) {
    const run = () => {
      const cost = num('cemerg-cost', 4100), mo = num('cemerg-mo', 6), have = num('cemerg-have', 6240);
      const target = cost * mo, left = Math.max(0, target - have);
      outEmerg.innerHTML = `<p><strong>Target: ${fmt0(target)}</strong> (${mo} months × ${fmt0(cost)}).<br>Already saved: ${fmt0(have)} (${Math.round((have / target) * 100)}%).<br>${left > 0 ? `Still to save: <strong>${fmt0(left)}</strong> — ${fmt0(left / 12)} a month finishes it in a year.` : 'Target reached — the safety net is full.'}</p>`;
    };
    ['cemerg-cost', 'cemerg-mo', 'cemerg-have'].forEach((id) => document.getElementById(id).addEventListener('input', run)); run();
  }
  const outGroc = document.getElementById('cgroc-out');
  if (outGroc) {
    const run = () => {
      const week = num('cgroc-week', 125), cut = num('cgroc-cut', 18);
      outGroc.innerHTML = `<p>Cutting ${fmt0(cut)} a week saves <strong>${fmt0(cut * 52)} a year</strong> — enough for the Christmas goal twice over.<br>New weekly shop: ${fmt0(Math.max(0, week - cut))} (from ${fmt0(week)}).<br>Over 5 years that is <strong>${fmt0(cut * 52 * 5)}</strong>.</p>`;
    };
    ['cgroc-week', 'cgroc-cut'].forEach((id) => document.getElementById(id).addEventListener('input', run)); run();
  }
}

window.addEventListener('hashchange', render);
render();
