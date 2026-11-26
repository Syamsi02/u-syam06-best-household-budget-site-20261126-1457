// Hearth & Ledger — one renderer per page. Every page is reached by a link,
// shows real figures for the month on the header, and every control works.
import {
  CATEGORIES, GOALS, HOUSEHOLD, MONTHS, state, currentMonth,
  monthTransactions, monthTotals, spentByCategory, categoryLabel,
  categoryColor, money, money0, fmtDate, saveState, resetState,
} from './data.js';
import { donutChart, monthBars } from './charts.js';

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function statCard(label, value, note, cls = '') {
  return `<div class="card"><div class="stat-label">${label}</div><div class="stat-value ${cls}">${value}</div><div class="stat-note">${note}</div></div>`;
}

function budgetPill(spent, limit) {
  const pct = limit > 0 ? (spent / limit) * 100 : 0;
  if (pct > 100) return `<span class="pill over">Over by ${money(spent - limit)}</span>`;
  if (pct >= 85) return `<span class="pill warn">${Math.round(pct)}% used</span>`;
  return `<span class="pill ok">${Math.round(pct)}% used</span>`;
}

export function renderDashboard() {
  const m = currentMonth();
  const totals = monthTotals(m.key);
  const spent = spentByCategory(m.key);
  const rate = totals.income > 0 ? Math.round(((totals.income - totals.spent) / totals.income) * 100) : 0;
  const over = CATEGORIES.filter(c => (spent[c.id] || 0) > state.limits[c.id]);
  const recent = monthTransactions(m.key)
    .filter(x => x.kind === 'out')
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6);
  const topCats = CATEGORIES.map(c => ({ ...c, v: spent[c.id] || 0 }))
    .sort((a, b) => b.v - a.v)
    .slice(0, 5);

  return `
  <section class="page-head">
    <h1>${m.label} at a glance</h1>
    <p>${esc(HOUSEHOLD.name)} — ${esc(HOUSEHOLD.members)}. Income lands on the 1st and 15th; everything below is this month&rsquo;s real money.</p>
  </section>
  ${over.length ? `<div class="alert warn"><strong>Watch out:</strong> ${over.map(c => esc(c.label)).join(', ')} ${over.length > 1 ? 'are' : 'is'} over budget this month. See <a href="#/budgets">Budgets</a> to adjust the plan.</div>` : `<div class="alert good"><strong>On track:</strong> every category is inside its budget for ${m.label}.</div>`}
  <section class="grid grid-4" aria-label="Month totals">
    ${statCard('Income', money0(totals.income), 'Two paychecks, on schedule')}
    ${statCard('Spent', money0(totals.spent), 'Across ' + monthTransactions(m.key).filter(x => x.kind === 'out').length + ' purchases &amp; bills', totals.spent > totals.income ? 'bad' : '')}
    ${statCard('Left to save', money0(totals.saved), totals.saved >= 0 ? 'Set aside before the month ends' : 'Spent more than came in', totals.saved >= 0 ? 'good' : 'bad')}
    ${statCard('Savings rate', rate + '%', 'Share of income not spent', rate >= 20 ? 'good' : rate >= 10 ? 'warn' : 'bad')}
  </section>
  <section class="grid grid-2 mt">
    <div class="card">
      <h2>Where the money went</h2>
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
        ${donutChart(spent)}
        <ul class="list-plain" style="flex:1;min-width:180px">
          ${topCats.map(c => `<li><span class="legend"><span class="swatch" style="background:${c.color}"></span></span> ${esc(c.label)} — <strong>${money0(c.v)}</strong></li>`).join('')}
        </ul>
      </div>
      <p class="small muted">Housing is the biggest slice, as it should be. Groceries run second — six weekly shops so far.</p>
    </div>
    <div class="card">
      <h2>Latest spending</h2>
      <table>
        <thead><tr><th>Date</th><th>What</th><th class="num">Amount</th></tr></thead>
        <tbody>
          ${recent.map(x => `<tr><td>${fmtDate(x.date)}</td><td>${esc(x.desc)}<br><span class="small muted">${esc(categoryLabel(x.category))}</span></td><td class="num">${money(x.amount)}</td></tr>`).join('')}
        </tbody>
      </table>
      <p class="mt"><a class="btn ghost small" href="#/transactions">See all transactions</a></p>
    </div>
  </section>
  <section class="grid grid-2 mt">
    <div class="card">
      <h2>Budgets to watch</h2>
      ${CATEGORIES.map(c => {
        const s = spent[c.id] || 0, lim = state.limits[c.id];
        const pct = Math.min(100, (s / lim) * 100);
        const cls = s > lim ? 'over' : s / lim >= 0.85 ? 'near' : '';
        return `<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;gap:8px"><strong>${esc(c.label)}</strong><span>${money0(s)} of ${money0(lim)}</span></div><div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct.toFixed(1)}%"></div></div></div>`;
      }).join('')}
      <p class="mt"><a class="btn ghost small" href="#/budgets">Adjust budgets</a></p>
    </div>
    <div class="card">
      <h2>Saving for what matters</h2>
      ${state.goals.map(g => {
        const pct = Math.min(100, (g.saved / g.target) * 100);
        return `<div style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;gap:8px"><strong>${esc(g.name)}</strong><span>${money0(g.saved)} of ${money0(g.target)}</span></div><div class="bar-track"><div class="bar-fill" style="width:${pct.toFixed(1)}%"></div></div><div class="small muted">${esc(g.note)}</div></div>`;
      }).join('')}
      <p class="mt"><a class="btn ghost small" href="#/goals">Open savings goals</a></p>
    </div>
  </section>`;
}

export function renderTransactions(filterCat = 'all') {
  const m = currentMonth();
  const all = monthTransactions(m.key).slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  const shown = filterCat === 'all' ? all : all.filter(x => x.category === filterCat);
  const totals = monthTotals(m.key);
  return `
  <section class="page-head">
    <h1>Transactions — ${m.label}</h1>
    <p>Every dollar in and out, in the order it happened. Add a purchase below and the totals, budgets and reports update at once.</p>
  </section>
  <section class="grid grid-4" aria-label="Month totals">
    ${statCard('Income', money0(totals.income), 'Paychecks this month')}
    ${statCard('Spent', money0(totals.spent), shown.filter(x => x.kind === 'out').length + ' expenses shown')}
    ${statCard('Left to save', money0(totals.saved), totals.saved >= 0 ? 'On track' : 'Over income', totals.saved >= 0 ? 'good' : 'bad')}
    ${statCard('Biggest single spend', money0(Math.max(0, ...all.filter(x => x.kind === 'out').map(x => x.amount))), 'Rent, as always')}
  </section>
  <section class="card mt">
    <h2>Add a transaction</h2>
    <form id="add-form">
      <div class="form-row">
        <div><label for="f-date">Date</label><input id="f-date" type="date" value="${m.key}-26" required></div>
        <div><label for="f-amount">Amount ($)</label><input id="f-amount" type="number" min="0.01" step="0.01" placeholder="24.50" required></div>
      </div>
      <div class="form-row">
        <div><label for="f-desc">Description</label><input id="f-desc" type="text" maxlength="80" placeholder="GreenMart weekly shop" required></div>
        <div><label for="f-cat">Category</label><select id="f-cat">${CATEGORIES.map(c => `<option value="${c.id}"${c.id === 'groceries' ? ' selected' : ''}>${esc(c.label)}</option>`).join('')}</select></div>
      </div>
      <div class="form-row">
        <div><label for="f-kind">Type</label><select id="f-kind"><option value="out">Expense</option><option value="in">Income</option></select></div>
        <div></div>
      </div>
      <div class="form-actions"><button class="btn" type="submit">Add transaction</button><span class="form-note" id="add-note"></span></div>
    </form>
  </section>
  <section class="card mt">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
      <h2 style="margin:0">All ${m.label} transactions</h2>
      <label class="small">Filter by category
        <select id="cat-filter" style="width:auto;margin-left:6px;padding:6px 8px;border:1px solid #cfc6ae;border-radius:9px">
          <option value="all"${filterCat === 'all' ? ' selected' : ''}>All categories</option>
          ${CATEGORIES.map(c => `<option value="${c.id}"${filterCat === c.id ? ' selected' : ''}>${esc(c.label)}</option>`).join('')}
        </select>
      </label>
    </div>
    <div class="chart-wrap">
    <table class="mt">
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>
        ${shown.length ? shown.map((x, i) => {
          const idx = state.transactions.indexOf(x);
          return `<tr><td>${fmtDate(x.date)}</td><td>${esc(x.desc)}</td><td><span class="pill cat" style="background:${categoryColor(x.category)}22;color:${categoryColor(x.category)}">${esc(categoryLabel(x.category))}</span></td><td class="num ${x.kind === 'in' ? 'amount-in' : 'amount-out'}">${x.kind === 'in' ? '+' : '−'}${money(x.amount)}</td><td><button class="btn danger small" type="button" data-del="${idx}">Delete</button></td></tr>`;
        }).join('') : `<tr><td colspan="5" class="muted">Nothing in this category for ${m.label} yet.</td></tr>`}
      </tbody>
    </table>
    </div>
    <p class="small muted mt">Deleting a transaction removes it from the totals everywhere. <button class="btn ghost small" type="button" id="reset-data">Reset to the family&rsquo;s real records</button></p>
  </section>`;
}

export function renderBudgets() {
  const m = currentMonth();
  const spent = spentByCategory(m.key);
  const totalLimit = Object.values(state.limits).reduce((a, b) => a + b, 0);
  const totalSpent = Object.values(spent).reduce((a, b) => a + b, 0);
  return `
  <section class="page-head">
    <h1>Budgets — ${m.label}</h1>
    <p>The plan the family agreed in June, against what has actually been spent. Change a limit and the dashboard, the warnings and the reports follow it.</p>
  </section>
  <section class="grid grid-4" aria-label="Budget totals">
    ${statCard('Planned spending', money0(totalLimit), 'Sum of all category limits')}
    ${statCard('Spent so far', money0(totalSpent), Math.round((totalSpent / totalLimit) * 100) + '% of the plan', totalSpent > totalLimit ? 'bad' : '')}
    ${statCard('Still in the plan', money0(Math.max(0, totalLimit - totalSpent)), totalLimit - totalSpent >= 0 ? 'Room left across categories' : 'Over the plan', totalLimit - totalSpent >= 0 ? 'good' : 'bad')}
    ${statCard('Categories over', CATEGORIES.filter(c => (spent[c.id] || 0) > state.limits[c.id]).length + ' of ' + CATEGORIES.length, 'Limits worth a second look')}
  </section>
  <section class="grid grid-2 mt">
    ${CATEGORIES.map(c => {
      const s = spent[c.id] || 0, lim = state.limits[c.id];
      const pct = lim > 0 ? (s / lim) * 100 : 0;
      const cls = s > lim ? 'over' : pct >= 85 ? 'near' : '';
      return `<div class="card">
        <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start">
          <h2 style="margin:0">${esc(c.label)}</h2>${budgetPill(s, lim)}
        </div>
        <div class="bar-track"><div class="bar-fill ${cls}" style="width:${Math.min(100, pct).toFixed(1)}%"></div></div>
        <div class="bar-meta"><span>${money0(s)} spent</span><span>${money0(lim)} limit &middot; ${money0(Math.max(0, lim - s))} left</span></div>
        <form class="limit-form" data-cat="${c.id}" style="margin-top:10px">
          <label for="lim-${c.id}">Monthly limit ($)</label>
          <div style="display:flex;gap:8px"><input id="lim-${c.id}" type="number" min="0" step="5" value="${lim}" style="flex:1"><button class="btn ghost small" type="submit">Update</button></div>
        </form>
      </div>`;
    }).join('')}
  </section>
  <section class="card mt">
    <h2>How the plan was set</h2>
    <p>Housing takes the rent plus insurance. Groceries assume five weekly shops. Transport covers gas and two bus passes. The family reviews every limit together on the last Sunday of the month — a limit that keeps being missed is a limit that was wrong, not a failure.</p>
  </section>`;
}

export function renderGoals() {
  const totalSaved = state.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = state.goals.reduce((a, g) => a + g.target, 0);
  return `
  <section class="page-head">
    <h1>Savings goals</h1>
    <p>Money with a job to do. Add to a goal and the progress moves right away; the totals on the dashboard follow.</p>
  </section>
  <section class="grid grid-4" aria-label="Goal totals">
    ${statCard('Saved across goals', money0(totalSaved), 'In the savings account')}
    ${statCard('Still to save', money0(totalTarget - totalSaved), 'Across ' + state.goals.length + ' goals')}
    ${statCard('Overall progress', Math.round((totalSaved / totalTarget) * 100) + '%', 'Of all three goals together', 'good')}
    ${statCard('Monthly set-aside', money0(450), 'Moved on payday, before spending')}
  </section>
  <section class="grid grid-3 mt">
    ${state.goals.map(g => {
      const pct = Math.min(100, (g.saved / g.target) * 100);
      const left = g.target - g.saved;
      return `<div class="card">
        <h2 style="margin-bottom:4px">${esc(g.name)}</h2>
        <div class="goal-amount">${money0(g.saved)} <span class="muted small">of ${money0(g.target)}</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct.toFixed(1)}%"></div></div>
        <div class="bar-meta"><span>${Math.round(pct)}% there</span><span>${money0(left)} to go</span></div>
        <p class="small">${esc(g.note)}</p>
        <form class="goal-form" data-goal="${g.id}">
          <label for="add-${g.id}">Add to this goal ($)</label>
          <div style="display:flex;gap:8px"><input id="add-${g.id}" type="number" min="1" step="5" value="50" style="flex:1"><button class="btn small" type="submit">Add funds</button></div>
        </form>
      </div>`;
    }).join('')}
  </section>
  <section class="card mt">
    <h2>The rule that makes it work</h2>
    <p>On every payday, $450 moves to savings before anything is spent — $250 to the emergency fund, $100 to the road trip, $100 to the car. What is left in checking is what the month can spend. The family has kept the rule for five months straight.</p>
  </section>`;
}

export function renderReports() {
  const rows = MONTHS.map(mo => {
    const t = monthTotals(mo.key);
    return { label: mo.label.split(' ')[0].slice(0, 3), income: t.income, spent: t.spent, key: mo.key, full: mo.label };
  });
  const m = currentMonth();
  const totals = monthTotals(m.key);
  const spent = spentByCategory(m.key);
  const top = CATEGORIES.map(c => ({ ...c, v: spent[c.id] || 0 })).sort((a, b) => b.v - a.v).slice(0, 3);
  const avgSpent = Math.round(rows.reduce((a, r) => a + r.spent, 0) / rows.length);
  const best = rows.slice().sort((a, b) => a.spent - b.spent)[0];
  const worst = rows.slice().sort((a, b) => b.spent - a.spent)[0];
  return `
  <section class="page-head">
    <h1>Reports — June to November 2026</h1>
    <p>Six months of the household&rsquo;s money, side by side. Pick a bar&rsquo;s month on the dashboard to see that month in detail.</p>
  </section>
  <section class="card">
    <h2>Income vs spending, by month</h2>
    <div class="chart-wrap">${monthBars(rows)}</div>
    <div class="legend"><span><span class="swatch" style="background:#2e6b34"></span>Income</span><span><span class="swatch" style="background:#c96f3f"></span>Spending</span></div>
    <p class="small muted">Income is steady at ${money0(6850)} a month. Spending moves with the seasons — summer camp in July, school costs in September.</p>
  </section>
  <section class="grid grid-3 mt">
    ${statCard('Average monthly spend', money0(avgSpent), 'Across the six months')}
    ${statCard('Cheapest month', money0(best.spent), best.full)}
    ${statCard('Priciest month', money0(worst.spent), worst.full)}
  </section>
  <section class="grid grid-2 mt">
    <div class="card">
      <h2>What ${m.label} taught us</h2>
      <ul class="list-plain">
        <li><strong>${esc(top[0].label)}</strong> is the biggest spend at ${money0(top[0].v)} — mostly the rent, which never moves.</li>
        <li><strong>${esc(top[1].label)}</strong> came next at ${money0(top[1].v)}. Five weekly shops, no waste thrown out.</li>
        <li><strong>${esc(top[2].label)}</strong> took ${money0(top[2].v)}. The coats were planned; the birthday gift was not, and still fit.</li>
        <li>Savings rate this month: <strong>${totals.income > 0 ? Math.round(((totals.income - totals.spent) / totals.income) * 100) : 0}%</strong> of income kept.</li>
      </ul>
    </div>
    <div class="card">
      <h2>Month by month</h2>
      <table>
        <thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spent</th><th class="num">Saved</th></tr></thead>
        <tbody>
          ${rows.map(r => `<tr><td><a href="#/" data-month="${MONTHS.findIndex(x => x.key === r.key)}">${r.full}</a></td><td class="num">${money0(r.income)}</td><td class="num">${money0(r.spent)}</td><td class="num ${r.income - r.spent >= 0 ? 'amount-in' : ''}">${money0(r.income - r.spent)}</td></tr>`).join('')}
        </tbody>
      </table>
      <p class="small muted mt">Tap a month to open it on the dashboard.</p>
    </div>
  </section>`;
}

export { saveState, resetState };
