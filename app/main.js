// Hearth & Ledger — hash router and the wiring that makes every control work.
// Pages: #/ (dashboard), #/transactions, #/budgets, #/goals, #/reports.
// The month switcher in the header changes the month every page shows.
import {
  MONTHS, state, currentMonth, saveState, resetState,
  monthTransactions,
} from './data.js';
import {
  renderDashboard, renderTransactions, renderBudgets, renderGoals, renderReports,
} from './views.js';

const view = document.getElementById('view');
const monthLabel = document.getElementById('month-label');
const prevBtn = document.getElementById('month-prev');
const nextBtn = document.getElementById('month-next');

let txFilter = 'all';

function syncMonthUI() {
  monthLabel.textContent = currentMonth().label;
  prevBtn.disabled = state.monthIndex <= 0;
  nextBtn.disabled = state.monthIndex >= MONTHS.length - 1;
}

function setActiveNav(route) {
  document.querySelectorAll('[data-nav]').forEach(a => {
    a.classList.toggle('active', a.dataset.nav === route);
  });
}

function render() {
  syncMonthUI();
  const hash = location.hash || '#/';
  const route = hash.replace(/^#\/?/, '').split('/')[0] || 'dashboard';
  setActiveNav(route === '' ? 'dashboard' : route);
  if (route === 'transactions') view.innerHTML = renderTransactions(txFilter);
  else if (route === 'budgets') view.innerHTML = renderBudgets();
  else if (route === 'goals') view.innerHTML = renderGoals();
  else if (route === 'reports') view.innerHTML = renderReports();
  else view.innerHTML = renderDashboard();
  wirePage(route);
  window.scrollTo(0, 0);
}

function wirePage(route) {
  if (route === 'transactions') {
    const form = document.getElementById('add-form');
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      const date = document.getElementById('f-date').value;
      const amount = Number(document.getElementById('f-amount').value);
      const desc = document.getElementById('f-desc').value.trim();
      const category = document.getElementById('f-cat').value;
      const kind = document.getElementById('f-kind').value;
      const note = document.getElementById('add-note');
      if (!date || !amount || amount <= 0 || !desc) {
        note.textContent = 'Fill in a date, a description and an amount over $0.';
        return;
      }
      state.transactions.push({ date, desc, category, amount, kind });
      saveState();
      note.textContent = `Added ${desc} — $${amount.toFixed(2)}. Totals updated everywhere.`;
      form.reset();
      document.getElementById('f-date').value = currentMonth().key + '-26';
      render();
    });
    document.getElementById('cat-filter').addEventListener('change', ev => {
      txFilter = ev.target.value;
      render();
    });
    view.querySelectorAll('[data-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.del);
        state.transactions.splice(idx, 1);
        saveState();
        render();
      });
    });
    const resetBtn = document.getElementById('reset-data');
    if (resetBtn) resetBtn.addEventListener('click', () => { resetState(); render(); });
  }
  if (route === 'budgets') {
    view.querySelectorAll('.limit-form').forEach(form => {
      form.addEventListener('submit', ev => {
        ev.preventDefault();
        const cat = form.dataset.cat;
        const val = Number(form.querySelector('input').value);
        if (Number.isFinite(val) && val >= 0) {
          state.limits[cat] = Math.round(val);
          saveState();
          render();
        }
      });
    });
  }
  if (route === 'goals') {
    view.querySelectorAll('.goal-form').forEach(form => {
      form.addEventListener('submit', ev => {
        ev.preventDefault();
        const goal = state.goals.find(g => g.id === form.dataset.goal);
        const val = Number(form.querySelector('input').value);
        if (goal && Number.isFinite(val) && val > 0) {
          goal.saved = Math.min(goal.target, goal.saved + Math.round(val));
          saveState();
          render();
        }
      });
    });
  }
  if (route === 'reports') {
    view.querySelectorAll('[data-month]').forEach(a => {
      a.addEventListener('click', () => {
        state.monthIndex = Number(a.dataset.month);
        syncMonthUI();
      });
    });
  }
}

prevBtn.addEventListener('click', () => {
  if (state.monthIndex > 0) { state.monthIndex -= 1; render(); }
});
nextBtn.addEventListener('click', () => {
  if (state.monthIndex < MONTHS.length - 1) { state.monthIndex += 1; render(); }
});

window.addEventListener('hashchange', render);
render();
