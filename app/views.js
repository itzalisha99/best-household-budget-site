// HomeLedger views. Every page is rendered from data.js plus the household's
// own saved changes (localStorage). No network, no placeholders.
import { CATEGORIES, TRANSACTIONS, BILLS, SUBSCRIPTIONS, GOALS, MONTHS, RULES, HOUSEHOLD, MONTHLY_INCOME } from './data.js';

const KEY = 'homeledger-v1';
export function loadState() {
  try { return JSON.parse(localStorage.getItem(KEY)) || { added: [], paid: {}, extra: {}, planned: {} }; }
  catch { return { added: [], paid: {}, extra: {}, planned: {} }; }
}
export function saveState(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }
export const state = loadState();

export const fmt = (n) => (n < 0 ? '−$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const fmt0 = (n) => (n < 0 ? '−$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function allTx() { return [...TRANSACTIONS, ...state.added]; }
export function catById(id) { return CATEGORIES.find((c) => c.id === id) || { name: id, planned: 0, icon: '•', group: 'Other' }; }
export function plannedOf(c) { return state.planned[c.id] ?? c.planned; }
export function spentOf(id) {
  return allTx().filter((t) => t.cat === id).reduce((s, t) => s + Math.abs(Math.min(0, t.amt)), 0);
}
export function totals() {
  const tx = allTx();
  const income = tx.filter((t) => t.amt > 0).reduce((s, t) => s + t.amt, 0);
  const spent = tx.filter((t) => t.amt < 0).reduce((s, t) => s + Math.abs(t.amt), 0);
  const planned = CATEGORIES.reduce((s, c) => s + plannedOf(c), 0);
  return { income, spent, planned, left: income - spent, saved: spentOf('emergency') + spentOf('vacation') + spentOf('retirement') };
}
export function billPaid(b, i) { return state.paid[i] ?? b.paid; }

function bar(pct, color) {
  const p = Math.max(0, Math.min(100, pct));
  return `<div class="bar"><div class="bar-fill" style="width:${p}%;background:${color}"></div></div>`;
}
function pctColor(p) { return p > 100 ? '#c0392b' : p > 85 ? '#d98a00' : '#1e7d4f'; }

// ---------- shared chrome ----------
export function shell(title, inner) {
  return `<section class="page"><h1>${title}</h1>${inner}</section>`;
}

// ---------- DASHBOARD ----------
export function dashboard() {
  const t = totals();
  const daysLeft = 4; // Nov 26 -> 30
  const daily = t.left / daysLeft;
  const saveRate = Math.round((t.saved / t.income) * 100);
  const topCats = [...CATEGORIES].filter((c) => !['emergency', 'vacation', 'retirement'].includes(c.id))
    .map((c) => ({ ...c, spent: spentOf(c.id) })).sort((a, b) => b.spent - a.spent).slice(0, 6);
  const maxTop = Math.max(...topCats.map((c) => c.spent));
  const recent = [...allTx()].slice(-6).reverse();
  const months = MONTHS.map((m) => m.m === 'Nov' ? { ...m, spent: t.spent, saved: t.income - t.spent } : m);
  const maxM = Math.max(...months.map((m) => m.spent));
  const score = Math.min(100, Math.round(62 + saveRate * 1.4 + (t.left > 0 ? 8 : 0) - (topCats.some((c) => c.spent > plannedOf(c)) ? 4 : 0)));

  return shell(`Good evening, Alvarez household <span class="sub">November 2026 · 4 days left in the month</span>`, `
  <div class="hero">
    <div class="hero-card"><span class="k">Money in (Nov)</span><strong>${fmt0(t.income)}</strong><span class="k2">Paydays Nov 1 &amp; 15 + call-outs</span></div>
    <div class="hero-card"><span class="k">Spent so far</span><strong>${fmt0(t.spent)}</strong><span class="k2">of ${fmt0(t.planned)} planned</span></div>
    <div class="hero-card good"><span class="k">Left to spend</span><strong>${fmt0(t.left)}</strong><span class="k2">${fmt0(daily)} a day for the last ${daysLeft} days</span></div>
    <div class="hero-card"><span class="k">Saved this month</span><strong>${fmt0(t.saved)}</strong><span class="k2">${saveRate}% savings rate · health score ${score}/100</span></div>
  </div>

  <div class="grid2">
    <div class="card">
      <h2>Where the money went — top 6 categories</h2>
      ${topCats.map((c) => `<div class="rowline"><span class="rl-name">${c.icon} ${c.name}</span><span class="rl-bar">${bar((c.spent / maxTop) * 100, pctColor((c.spent / plannedOf(c)) * 100))}</span><strong>${fmt0(c.spent)}</strong><span class="muted">of ${fmt0(plannedOf(c))}</span></div>`).join('')}
      <p class="more"><a href="#/budget">See all 25 categories →</a></p>
    </div>
    <div class="card">
      <h2>Spending by month — Jan to Nov 2026</h2>
      <div class="barchart">${months.map((m) => `<div class="bcol"><div class="bval">${fmt0(m.spent)}</div><div class="bbar" style="height:${Math.round((m.spent / maxM) * 110)}px"></div><div class="blab">${m.m}</div></div>`).join('')}</div>
      <p class="note">November is the live month — it updates as you add spending. Best saving month: September, ${fmt0(1190)} saved.</p>
      <p class="more"><a href="#/reports">Full reports &amp; insights →</a></p>
    </div>
  </div>

  <div class="grid3">
    <div class="card">
      <h2>Coming up — December</h2>
      <p class="note">All 12 November bills are paid. December starts here:</p>
      ${[['Rent — Maple Court', 1850, 'Dec 1'], ['City Power & Light', 132.40, 'Dec 1'], ['City Bus pass', 40, 'Dec 4'], ['FitZone Gym', 55, 'Dec 6']].map(([n, a, d]) => `<div class="rowline"><span class="rl-name">📅 ${n}</span><strong>${fmt0(a)}</strong><span class="muted">due ${d}</span></div>`).join('')}
      <p class="note">12 bills this month, ${fmt0(BILLS.reduce((s, b) => s + b.amount, 0))} in total. ${BILLS.filter((b, i) => billPaid(b, i)).length} of 12 already paid.</p>
      <p class="more"><a href="#/bills">Bills &amp; subscriptions →</a></p>
    </div>
    <div class="card">
      <h2>Savings goals</h2>
      ${GOALS.slice(0, 3).map((g) => { const saved = g.saved + (state.extra[g.id] || 0); const p = Math.round((saved / g.target) * 100); return `<div class="goal-mini"><span class="rl-name">${esc(g.name)}</span>${bar(p, '#1e7d4f')}<strong>${p}%</strong><span class="muted">${fmt0(saved)} of ${fmt0(g.target)}</span></div>`; }).join('')}
      <p class="more"><a href="#/goals">All 6 goals →</a></p>
    </div>
    <div class="card">
      <h2>Latest spending</h2>
      ${recent.map((t) => `<div class="rowline"><span class="rl-name">${esc(t.who)}</span><span class="muted">${t.d}</span><strong class="${t.amt < 0 ? 'neg' : 'pos'}">${fmt(t.amt)}</strong></div>`).join('')}
      <p class="more"><a href="#/transactions">All 64 transactions →</a></p>
    </div>
  </div>

  <div class="card rules">
    <h2>The 5 house money rules</h2>
    <ol>${RULES.map((r) => `<li><strong>${esc(r.n)}.</strong> ${esc(r.text)}</li>`).join('')}</ol>
  </div>`);
}

// ---------- BUDGET ----------
export function budget() {
  const t = totals();
  const groups = [...new Set(CATEGORIES.map((c) => c.group))];
  return shell(`November budget <span class="sub">${fmt0(t.planned)} planned across 25 categories · ${fmt0(t.spent)} spent · ${fmt0(t.left)} left</span>`, `
  <p class="intro">Every dollar has a job before the month starts. Tap a planned amount to change it — the totals update at once and your change is saved in this browser.</p>
  ${groups.map((g) => {
    const cats = CATEGORIES.filter((c) => c.group === g);
    const gp = cats.reduce((s, c) => s + plannedOf(c), 0);
    const gs = cats.reduce((s, c) => s + spentOf(c.id), 0);
    return `<div class="card"><h2>${g} — ${fmt0(gs)} of ${fmt0(gp)} <span class="muted">(${Math.round((gs / gp) * 100)}%)</span></h2>
    ${cats.map((c) => { const s = spentOf(c.id); const p = plannedOf(c); const pc = Math.round((s / p) * 100);
      return `<div class="budget-row"><span class="rl-name">${c.icon} ${c.name}</span>
      <span class="rl-bar">${bar(pc, pctColor(pc))}</span>
      <span class="bnums"><strong>${fmt0(s)}</strong> <span class="muted">of</span> <button class="plan-edit" data-cat="${c.id}" title="Tap to change the planned amount">${fmt0(p)}</button></span>
      <span class="pct ${pc > 100 ? 'over' : ''}">${pc}%</span></div>`; }).join('')}
    </div>`;
  }).join('')}
  <div class="card total-card"><h2>Month totals</h2>
  <p>Planned <strong>${fmt0(t.planned)}</strong> · Spent <strong>${fmt0(t.spent)}</strong> · Left <strong>${fmt0(t.left)}</strong> · Income <strong>${fmt0(t.income)}</strong> · Saved <strong>${fmt0(t.saved)}</strong> (${Math.round((t.saved / t.income) * 100)}% of income).</p>
  <p class="note">Over budget so far: ${CATEGORIES.filter((c) => spentOf(c.id) > plannedOf(c)).map((c) => c.name).join(', ') || 'nothing — every category is inside its plan'}.</p></div>`);
}

// ---------- TRANSACTIONS ----------
export function transactions(filterCat = 'all', q = '') {
  const tx = [...allTx()].reverse();
  const shown = tx.filter((t) => (filterCat === 'all' || t.cat === filterCat) && (!q || t.who.toLowerCase().includes(q.toLowerCase())));
  const spent = shown.filter((t) => t.amt < 0).reduce((s, t) => s + Math.abs(t.amt), 0);
  const inn = shown.filter((t) => t.amt > 0).reduce((s, t) => s + t.amt, 0);
  return shell(`Transactions <span class="sub">${allTx().length} in November · ${fmt0(spent)} out · ${fmt0(inn)} in</span>`, `
  <div class="card">
    <form id="add-tx" class="addform">
      <h2>Add spending or income</h2>
      <div class="formrow">
        <label>What <input name="who" required maxlength="60" placeholder="e.g. FreshMart groceries"></label>
        <label>Category <select name="cat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}<option value="income">Income</option></select></label>
        <label>Amount ($) <input name="amt" type="number" step="0.01" min="0.01" required placeholder="42.50"></label>
        <label>Type <select name="dir"><option value="-1">Money out</option><option value="1">Money in</option></select></label>
        <button type="submit">Add it</button>
      </div>
      <p class="note">Added items are saved in this browser and count in the budget, dashboard and reports at once.</p>
    </form>
  </div>
  <div class="card">
    <div class="filters">
      <label>Category <select id="f-cat"><option value="all">All categories</option>${CATEGORIES.map((c) => `<option value="${c.id}" ${filterCat === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}<option value="income" ${filterCat === 'income' ? 'selected' : ''}>Income</option></select></label>
      <label>Search <input id="f-q" type="search" value="${esc(q)}" placeholder="shop, person, bill…"></label>
      <span class="muted">${shown.length} shown</span>
    </div>
    <table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="r">Amount</th></tr></thead><tbody>
    ${shown.map((t) => `<tr><td>${t.d}</td><td>${esc(t.who)}</td><td>${t.cat === 'income' ? '💰 Income' : catById(t.cat).icon + ' ' + catById(t.cat).name}</td><td class="r ${t.amt < 0 ? 'neg' : 'pos'}">${fmt(t.amt)}</td></tr>`).join('') || '<tr><td colspan="4">Nothing matches — try another word or category.</td></tr>'}
    </tbody></table>
  </div>`);
}

// ---------- BILLS ----------
export function bills() {
  const total = BILLS.reduce((s, b) => s + b.amount, 0);
  const paidN = BILLS.filter((b, i) => billPaid(b, i)).length;
  const unpaid = BILLS.map((b, i) => ({ ...b, i })).filter((b) => !billPaid(b, b.i));
  const subTotal = SUBSCRIPTIONS.reduce((s, x) => s + x.amount, 0);
  return shell(`Bills &amp; subscriptions <span class="sub">12 bills · ${fmt0(total)} a month · ${paidN} of 12 paid · 8 subscriptions · ${fmt0(subTotal)}/mo</span>`, `
  <div class="grid2">
    <div class="card">
      <h2>November bills — tap Paid to tick one off</h2>
      ${BILLS.map((b, i) => { const paid = billPaid(b, i); return `<div class="rowline"><span class="rl-name">${paid ? '✅' : '📅'} ${esc(b.name)}</span><span class="muted">due Nov ${b.due}${b.auto ? ' · auto-pay' : ' · pay by hand'}</span><strong>${fmt0(b.amount)}</strong><button class="paid-btn ${paid ? 'is-paid' : ''}" data-bill="${i}">${paid ? 'Paid ✓' : 'Mark paid'}</button></div>`; }).join('')}
      <p class="note">${unpaid.length === 0 ? 'Every November bill is paid. December bills start on the 1st.' : unpaid.map((b) => `${esc(b.name)} (${fmt0(b.amount)})`).join(', ') + ' still to pay.'}</p>
    </div>
    <div class="card">
      <h2>Subscriptions — ${fmt0(subTotal)} a month</h2>
      ${SUBSCRIPTIONS.map((s) => `<div class="rowline"><span class="rl-name">📺 ${esc(s.name)}</span><span class="muted">next ${s.next}</span><strong>${fmt0(s.amount)}<span class="muted">/mo</span></strong></div>`).join('')}
      <p class="note">That is ${fmt0(subTotal * 12)} a year. The household reviews every subscription on the first Sunday of the month — Disney+ and Duolingo are the least used, and cancelling both saves ${fmt0(288)} a year.</p>
      <h2 style="margin-top:22px">Bill calendar — December</h2>
      <p class="note">Dec 1 — Rent ${fmt0(1850)} · Power · Dec 4 — Bus pass · Dec 6 — Gym · Dec 9 — Water · Dec 12 — Health insurance · Dec 13 — Car insurance · Dec 15 — Car + Childcare · Dec 16 — Phones · Dec 17 — Internet · Dec 22 — Gas.</p>
    </div>
  </div>`);
}

// ---------- GOALS ----------
export function goals() {
  const totalSaved = GOALS.reduce((s, g) => s + g.saved + (state.extra[g.id] || 0), 0);
  const totalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  return shell(`Savings goals <span class="sub">${fmt0(totalSaved)} saved toward ${fmt0(totalTarget)} across 6 goals</span>`, `
  <div class="goal-grid">
  ${GOALS.map((g) => { const saved = g.saved + (state.extra[g.id] || 0); const p = Math.min(100, Math.round((saved / g.target) * 100)); const left = g.target - saved;
    return `<div class="card goal-card"><h2>${esc(g.name)}</h2>
    <div class="goal-big"><strong>${fmt0(saved)}</strong><span class="muted"> of ${fmt0(g.target)} · ${p}%</span></div>
    ${bar(p, '#1e7d4f')}
    <p>${esc(g.note)}</p>
    <p class="muted">${left > 0 ? fmt0(left) + ' to go — about ' + Math.max(1, Math.ceil(left / 150)) + ' months at $150/mo' : 'Goal reached — well done!'}</p>
    <div class="goal-btns"><button class="add-goal" data-goal="${g.id}" data-amt="25">+ $25</button><button class="add-goal" data-goal="${g.id}" data-amt="50">+ $50</button><button class="add-goal" data-goal="${g.id}" data-amt="100">+ $100</button></div>
    </div>`; }).join('')}
  </div>
  <div class="card"><h2>How the household saves</h2>
  <p>$750 moves to savings on payday, before any spending: $400 emergency, $150 vacation, $200 retirement. Birthday money and call-out pay go straight to the kids’ college fund. The emergency fund is never touched for wants — only for real emergencies, and it is refilled first afterwards.</p></div>`);
}

// ---------- REPORTS ----------
export function reports() {
  const t = totals();
  const months = MONTHS.map((m) => m.m === 'Nov' ? { ...m, spent: t.spent, saved: t.income - t.spent } : m);
  const maxM = Math.max(...months.map((m) => m.income));
  const avgSpent = Math.round(months.slice(0, 10).reduce((s, m) => s + m.spent, 0) / 10);
  const avgSaved = Math.round(months.slice(0, 10).reduce((s, m) => s + m.saved, 0) / 10);
  const cats = [...CATEGORIES].filter((c) => !['emergency', 'vacation', 'retirement'].includes(c.id))
    .map((c) => ({ ...c, spent: spentOf(c.id) })).sort((a, b) => b.spent - a.spent);
  const top5 = cats.slice(0, 5);
  const topTotal = top5.reduce((s, c) => s + c.spent, 0);
  const colors = ['#1e7d4f', '#2a9d8f', '#d98a00', '#7a5c2e', '#5b7fa6'];
  let acc = 0;
  const donut = top5.map((c, i) => { const frac = c.spent / t.spent; const a0 = acc * 360; acc += frac; const a1 = acc * 360; const large = (a1 - a0) > 180 ? 1 : 0; const r = 70, cx = 90, cy = 90;
    const p0 = [cx + r * Math.cos((a0 - 90) * Math.PI / 180), cy + r * Math.sin((a0 - 90) * Math.PI / 180)];
    const p1 = [cx + r * Math.cos((a1 - 90) * Math.PI / 180), cy + r * Math.sin((a1 - 90) * Math.PI / 180)];
    return `<path d="M ${cx} ${cy} L ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A ${r} ${r} 0 ${large} 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Z" fill="${colors[i]}"/>`; }).join('');
  return shell(`Reports <span class="sub">11 months of history · November live</span>`, `
  <div class="hero">
    <div class="hero-card"><span class="k">Average spent / month (Jan–Oct)</span><strong>${fmt0(avgSpent)}</strong><span class="k2">November so far: ${fmt0(t.spent)}</span></div>
    <div class="hero-card"><span class="k">Average saved / month</span><strong>${fmt0(avgSaved)}</strong><span class="k2">Best month: Sep, ${fmt0(1190)} saved</span></div>
    <div class="hero-card"><span class="k">Biggest month ever</span><strong>${fmt0(6420)}</strong><span class="k2">June — car repair + school trip</span></div>
    <div class="hero-card"><span class="k">Total saved in 2026</span><strong>${fmt0(months.reduce((s, m) => s + m.saved, 0))}</strong><span class="k2">across 11 months</span></div>
  </div>
  <div class="grid2">
    <div class="card"><h2>Income vs spending — every month</h2>
      <div class="barchart tall">${months.map((m) => `<div class="bcol"><div class="bval">${fmt0(m.spent)}</div><div class="bbar" style="height:${Math.round((m.spent / maxM) * 90)}px"></div><div class="bbar2" style="height:${Math.round((m.income / maxM) * 90)}px"></div><div class="blab">${m.m}</div></div>`).join('')}</div>
      <p class="note"><span class="swatch" style="background:#1e7d4f"></span> spent &nbsp; <span class="swatch" style="background:#c9d8cc"></span> income. Income beats spending in all 11 months — the household has never gone over in 2026.</p></div>
    <div class="card"><h2>Where November went — top 5</h2>
      <div class="donut-wrap"><svg viewBox="0 0 180 180" width="180" height="180">${donut}<circle cx="90" cy="90" r="38" fill="#fffdf7"/><text x="90" y="86" text-anchor="middle" font-size="15" font-weight="700" fill="#20301f">${fmt0(t.spent)}</text><text x="90" y="104" text-anchor="middle" font-size="10" fill="#6b7a6b">spent</text></svg>
      <ul class="legend">${top5.map((c, i) => `<li><span class="swatch" style="background:${colors[i]}"></span>${c.name} — <strong>${fmt0(c.spent)}</strong> (${Math.round((c.spent / t.spent) * 100)}%)</li>`).join('')}</ul></div>
      <p class="note">Top 5 categories are ${Math.round((topTotal / t.spent) * 100)}% of all spending. Rent alone is ${Math.round((spentOf('rent') / t.spent) * 100)}%.</p></div>
  </div>
  <div class="card"><h2>What the numbers say</h2><ul class="insights">
    <li><strong>Groceries are the lever.</strong> ${fmt0(spentOf('groceries'))} so far on a ${fmt0(plannedOf(CATEGORIES.find((c) => c.id === 'groceries')))} plan — meal-planning Sundays cut the weekly shop by about $18.</li>
    <li><strong>Fuel is steady.</strong> ${fmt0(spentOf('fuel'))} across 5 fill-ups, $38–$45 each. Daniel’s car-pool Fridays save one tank a month.</li>
    <li><strong>Eating out is inside plan.</strong> ${fmt0(spentOf('dining'))} of ${fmt0(plannedOf(CATEGORIES.find((c) => c.id === 'dining')))} — the Friday pizza night is the only takeaway.</li>
    <li><strong>Savings rate is climbing.</strong> ${Math.round((t.saved / t.income) * 100)}% this month vs 12% in June. At this rate the emergency fund is full in ${Math.max(1, Math.ceil((10000 - 6240) / 400))} months.</li>
    <li><strong>Subscriptions creep.</strong> 8 services cost ${fmt0(SUBSCRIPTIONS.reduce((s, x) => s + x.amount, 0))}/mo. Cancelling the two least-used (Disney+ and Duolingo) saves ${fmt0(288)} a year.</li>
  </ul></div>`);
}

// ---------- CALCULATORS ----------
export function calculators() {
  return shell(`Money calculators <span class="sub">4 tools · answers update as you type</span>`, `
  <div class="grid2">
    <div class="card calc" id="calc-503020">
      <h2>50 / 30 / 20 split</h2>
      <p class="note">The classic split of your take-home pay: 50% needs, 30% wants, 20% savings.</p>
      <label>Monthly take-home pay ($) <input id="c5030-pay" type="number" value="6850" min="0"></label>
      <div class="calc-out" id="c5030-out"></div>
    </div>
    <div class="card calc" id="calc-debt">
      <h2>Debt payoff plan</h2>
      <p class="note">How fast does a card or loan disappear at a fixed monthly payment?</p>
      <label>Balance owed ($) <input id="cdebt-bal" type="number" value="2400" min="0"></label>
      <label>Interest (APR %) <input id="cdebt-apr" type="number" value="19.9" min="0" step="0.1"></label>
      <label>Monthly payment ($) <input id="cdebt-pay" type="number" value="200" min="0"></label>
      <div class="calc-out" id="cdebt-out"></div>
    </div>
    <div class="card calc" id="calc-emerg">
      <h2>Emergency fund target</h2>
      <p class="note">Experts say 3–6 months of must-pay costs. This household aims for 6.</p>
      <label>Must-pay costs per month ($) <input id="cemerg-cost" type="number" value="4100" min="0"></label>
      <label>Months to cover <input id="cemerg-mo" type="number" value="6" min="1" max="12"></label>
      <label>Already saved ($) <input id="cemerg-have" type="number" value="6240" min="0"></label>
      <div class="calc-out" id="cemerg-out"></div>
    </div>
    <div class="card calc" id="calc-grocery">
      <h2>Grocery saver</h2>
      <p class="note">Small weekly cuts add up fast for a family of four.</p>
      <label>Weekly grocery spend ($) <input id="cgroc-week" type="number" value="125" min="0"></label>
      <label>Cut per week ($) <input id="cgroc-cut" type="number" value="18" min="0"></label>
      <div class="calc-out" id="cgroc-out"></div>
    </div>
  </div>
  <div class="card"><h2>Which one first?</h2><p>Pay off any card over 15% APR before extra saving — the card charges more than savings ever earns. Then build 1 month of emergency money, then split extra cash between the emergency fund and the next goal. That order is exactly how the Alvarez household cleared its last card in March 2026.</p></div>`);
}

// ---------- HOUSEHOLD ----------
export function household() {
  return shell(`The household <span class="sub">${HOUSEHOLD.name} · 2 adults, 2 children, 1 dog</span>`, `
  <div class="grid2">
    <div class="card"><h2>Who spends what</h2>
      ${[['Maya Alvarez', 'Teacher · $3,900/mo', 'Runs the grocery shop and the kids’ activities. Her fun envelope is $40.'], ['Daniel Alvarez', 'Electrician · $2,950/mo', 'Fuel, car and call-outs. His fun envelope is $40.'], ['Sofia (9)', 'Year 4 · ballet & art', 'Pocket money $5 a week — half saved, half spent.'], ['Leo (6)', 'Year 1 · football', 'Pocket money $4 a week — saving for a bike.'], ['Biscuit', 'The dog', 'Food and vet visits come from Household supplies — about $38 a month.']].map(([n, r, d]) => `<p><strong>${n}</strong> — <span class="muted">${r}</span><br>${d}</p>`).join('')}
    </div>
    <div class="card"><h2>Cash envelopes — November</h2>
      ${[['Groceries envelope', 640, spentOf('groceries')], ['Fun envelope', 100, spentOf('fun') + spentOf('dining')], ['Coffee envelope', 60, spentOf('coffee')], ['Kids’ pocket money', 40, 36]].map(([n, p, s]) => `<div class="goal-mini"><span class="rl-name">✉️ ${n}</span>${bar((s / p) * 100, pctColor((s / p) * 100))}<strong>${fmt0(p - s)} left</strong><span class="muted">${fmt0(s)} of ${fmt0(p)}</span></div>`).join('')}
      <p class="note">Envelopes are real cash in the kitchen drawer. When an envelope is empty, that spending waits until next month — no card top-ups.</p>
    </div>
  </div>
  <div class="card"><h2>How this site works</h2>
  <p>HomeLedger is a demo of a real household budget, built for one family and their real numbers. Everything runs in your browser: add a transaction, tick a bill paid, top up a goal, change a planned amount — it all saves on this device and updates every page at once. Nothing leaves the browser and no account is needed. <button id="reset-demo">Reset the demo to the original numbers</button></p>
  <p class="note">Income ${fmt0(MONTHLY_INCOME)}/mo · Paydays 1st &amp; 15th · Budget reviewed every Sunday, 15 minutes, Maya &amp; Daniel together.</p></div>`);
}

export function missing() {
  return shell('Page not found', `<div class="card"><p>That page is not part of this budget. Try the dashboard, budget, transactions, bills, goals, reports, calculators or household pages from the menu above.</p><p><a href="#/">← Back to the dashboard</a></p></div>`);
}
