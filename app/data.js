// Hearth & Ledger — the Rivera household's own figures.
// Every amount is a real planned or recorded dollar for Jun–Nov 2026.
// State lives in memory and, where the browser allows it, in localStorage.
export const HOUSEHOLD = {
  name: 'The Rivera Family',
  members: 'Maya & Daniel Rivera, with Sofia (9) and Leo (6)',
  home: 'Maple Street, Springfield',
  payday: '1st and 15th of each month',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2e6b34' },
  { id: 'groceries', label: 'Groceries', color: '#c96f3f' },
  { id: 'dining', label: 'Dining Out', color: '#d9a441' },
  { id: 'transport', label: 'Transport', color: '#3a6ea5' },
  { id: 'utilities', label: 'Utilities', color: '#6a8caf' },
  { id: 'health', label: 'Health', color: '#7d9b76' },
  { id: 'kids', label: 'Kids & School', color: '#b07d4f' },
  { id: 'fun', label: 'Entertainment', color: '#8a6fb0' },
  { id: 'shopping', label: 'Shopping', color: '#a05a7a' },
  { id: 'other', label: 'Other', color: '#8a8a7a' },
];

export const MONTHS = [
  { key: '2026-06', label: 'June 2026' },
  { key: '2026-07', label: 'July 2026' },
  { key: '2026-08', label: 'August 2026' },
  { key: '2026-09', label: 'September 2026' },
  { key: '2026-10', label: 'October 2026' },
  { key: '2026-11', label: 'November 2026' },
];

// Monthly income: two salaries, steady all half-year.
export const INCOME = {
  '2026-06': 6850, '2026-07': 6850, '2026-08': 6850,
  '2026-09': 6850, '2026-10': 6850, '2026-11': 6850,
};

// Monthly budget limits per category (the plan the family agreed in June).
export const BUDGET_LIMITS = {
  housing: 1950, groceries: 720, dining: 260, transport: 340,
  utilities: 310, health: 220, kids: 280, fun: 150, shopping: 200, other: 120,
};

// Savings goals: what is set aside each month, and progress so far.
export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 10000, saved: 6400, note: 'Six months of essentials, kept in a high-yield savings account.' },
  { id: 'vacation', name: 'Summer road trip', target: 3500, saved: 1950, note: 'Two weeks driving the coast next July — gas, motels, and ice cream.' },
  { id: 'car', name: 'New car down payment', target: 8000, saved: 2300, note: 'Replace the 2014 sedan before next winter.' },
];

function t(date, desc, category, amount, kind = 'out') {
  return { date, desc, category, amount, kind };
}

// One line per real purchase or bill. Fixed bills repeat each month;
// groceries, dining and the odd one-off vary, as they do in real life.
const NOV = [
  t('2026-11-01', 'Paycheck — Maya (City Library)', 'other', 3425, 'in'),
  t('2026-11-01', 'Rent — Maple Street house', 'housing', 1850),
  t('2026-11-02', 'GreenMart weekly shop', 'groceries', 164.20),
  t('2026-11-03', 'City power & light', 'utilities', 132.40),
  t('2026-11-04', 'School lunch — Sofia & Leo', 'kids', 46.00),
  t('2026-11-05', 'Shell — Daniel’s commute', 'transport', 52.30),
  t('2026-11-06', 'GreenMart weekly shop', 'groceries', 148.75),
  t('2026-11-07', 'Pasta night — Bella Trattoria', 'dining', 58.40),
  t('2026-11-08', 'Water & sewer', 'utilities', 48.10),
  t('2026-11-09', 'Kids’ dentist checkup', 'health', 85.00),
  t('2026-11-10', 'Internet & streaming', 'utilities', 79.00),
  t('2026-11-11', 'GreenMart weekly shop', 'groceries', 171.60),
  t('2026-11-12', 'Sofia’s ballet shoes', 'kids', 64.99),
  t('2026-11-13', 'Shell — Daniel’s commute', 'transport', 48.90),
  t('2026-11-14', 'Pizza Friday', 'dining', 34.50),
  t('2026-11-15', 'Paycheck — Daniel (Northside Clinic)', 'other', 3425, 'in'),
  t('2026-11-15', 'GreenMart weekly shop', 'groceries', 152.30),
  t('2026-11-16', 'Pharmacy — Leo’s inhaler', 'health', 22.40),
  t('2026-11-17', 'Bus passes — November', 'transport', 96.00),
  t('2026-11-18', 'New winter coats (2)', 'shopping', 118.00),
  t('2026-11-19', 'GreenMart weekly shop', 'groceries', 139.80),
  t('2026-11-20', 'Movie night — family of four', 'fun', 46.00),
  t('2026-11-21', 'Home insurance (monthly)', 'housing', 98.00),
  t('2026-11-22', 'Sofia’s birthday gift', 'shopping', 42.50),
  t('2026-11-23', 'GreenMart weekly shop', 'groceries', 158.45),
  t('2026-11-24', 'Takeout — Thai Orchid', 'dining', 41.20),
  t('2026-11-25', 'Leo’s school field trip', 'kids', 28.00),
];

const OCT = [
  t('2026-10-01', 'Paycheck — Maya (City Library)', 'other', 3425, 'in'),
  t('2026-10-01', 'Rent — Maple Street house', 'housing', 1850),
  t('2026-10-03', 'GreenMart weekly shop', 'groceries', 158.10),
  t('2026-10-04', 'City power & light', 'utilities', 128.90),
  t('2026-10-06', 'School lunch — Sofia & Leo', 'kids', 46.00),
  t('2026-10-08', 'Shell — Daniel’s commute', 'transport', 54.10),
  t('2026-10-10', 'GreenMart weekly shop', 'groceries', 149.60),
  t('2026-10-11', 'Anniversary dinner — Bella Trattoria', 'dining', 86.00),
  t('2026-10-13', 'Water & sewer', 'utilities', 47.50),
  t('2026-10-15', 'Paycheck — Daniel (Northside Clinic)', 'other', 3425, 'in'),
  t('2026-10-15', 'Internet & streaming', 'utilities', 79.00),
  t('2026-10-17', 'GreenMart weekly shop', 'groceries', 166.40),
  t('2026-10-18', 'Leo’s soccer cleats', 'kids', 59.99),
  t('2026-10-20', 'Bus passes — October', 'transport', 96.00),
  t('2026-10-22', 'Pumpkin patch & hayride', 'fun', 38.00),
  t('2026-10-24', 'GreenMart weekly shop', 'groceries', 144.20),
  t('2026-10-25', 'Flu shots — family', 'health', 60.00),
  t('2026-10-27', 'Home insurance (monthly)', 'housing', 98.00),
  t('2026-10-29', 'Takeout — Thai Orchid', 'dining', 39.80),
  t('2026-10-31', 'Halloween candy & pumpkins', 'shopping', 34.75),
];

const SEP = [
  t('2026-09-01', 'Paycheck — Maya (City Library)', 'other', 3425, 'in'),
  t('2026-09-01', 'Rent — Maple Street house', 'housing', 1850),
  t('2026-09-02', 'GreenMart weekly shop', 'groceries', 161.30),
  t('2026-09-03', 'City power & light', 'utilities', 141.20),
  t('2026-09-05', 'Back-to-school supplies', 'kids', 112.40),
  t('2026-09-07', 'Shell — Daniel’s commute', 'transport', 51.60),
  t('2026-09-09', 'GreenMart weekly shop', 'groceries', 155.90),
  t('2026-09-12', 'School lunch — Sofia & Leo', 'kids', 46.00),
  t('2026-09-14', 'Water & sewer', 'utilities', 49.30),
  t('2026-09-15', 'Paycheck — Daniel (Northside Clinic)', 'other', 3425, 'in'),
  t('2026-09-15', 'Internet & streaming', 'utilities', 79.00),
  t('2026-09-17', 'GreenMart weekly shop', 'groceries', 147.80),
  t('2026-09-19', 'Bus passes — September', 'transport', 96.00),
  t('2026-09-21', 'Dinner — Bella Trattoria', 'dining', 62.30),
  t('2026-09-24', 'GreenMart weekly shop', 'groceries', 159.50),
  t('2026-09-26', 'Home insurance (monthly)', 'housing', 98.00),
  t('2026-09-28', 'New school shoes — Leo', 'shopping', 74.99),
  t('2026-09-30', 'Takeout — Thai Orchid', 'dining', 43.10),
];

const AUG = [
  t('2026-08-01', 'Paycheck — Maya (City Library)', 'other', 3425, 'in'),
  t('2026-08-01', 'Rent — Maple Street house', 'housing', 1850),
  t('2026-08-04', 'GreenMart weekly shop', 'groceries', 168.20),
  t('2026-08-05', 'City power & light', 'utilities', 152.60),
  t('2026-08-08', 'Shell — Daniel’s commute', 'transport', 49.80),
  t('2026-08-11', 'GreenMart weekly shop', 'groceries', 151.40),
  t('2026-08-13', 'Water & sewer', 'utilities', 52.10),
  t('2026-08-15', 'Paycheck — Daniel (Northside Clinic)', 'other', 3425, 'in'),
  t('2026-08-15', 'Internet & streaming', 'utilities', 79.00),
  t('2026-08-18', 'GreenMart weekly shop', 'groceries', 162.90),
  t('2026-08-20', 'Bus passes — August', 'transport', 96.00),
  t('2026-08-22', 'Zoo day — family of four', 'fun', 64.00),
  t('2026-08-25', 'GreenMart weekly shop', 'groceries', 146.70),
  t('2026-08-27', 'Home insurance (monthly)', 'housing', 98.00),
  t('2026-08-29', 'Back-to-school clothes', 'shopping', 132.50),
  t('2026-08-31', 'Pizza Friday', 'dining', 36.20),
];

const JUL = [
  t('2026-07-01', 'Paycheck — Maya (City Library)', 'other', 3425, 'in'),
  t('2026-07-01', 'Rent — Maple Street house', 'housing', 1850),
  t('2026-07-03', 'GreenMart weekly shop', 'groceries', 172.40),
  t('2026-07-05', 'City power & light', 'utilities', 148.30),
  t('2026-07-07', 'Shell — Daniel’s commute', 'transport', 53.20),
  t('2026-07-10', 'GreenMart weekly shop', 'groceries', 157.60),
  t('2026-07-12', 'Water & sewer', 'utilities', 50.80),
  t('2026-07-15', 'Paycheck — Daniel (Northside Clinic)', 'other', 3425, 'in'),
  t('2026-07-15', 'Internet & streaming', 'utilities', 79.00),
  t('2026-07-17', 'GreenMart weekly shop', 'groceries', 149.90),
  t('2026-07-19', 'Bus passes — July', 'transport', 96.00),
  t('2026-07-21', 'Summer camp — Leo (week 2)', 'kids', 180.00),
  t('2026-07-24', 'GreenMart weekly shop', 'groceries', 163.30),
  t('2026-07-26', 'Home insurance (monthly)', 'housing', 98.00),
  t('2026-07-28', 'Ice cream & picnic', 'dining', 28.40),
  t('2026-07-31', 'Beach day parking & snacks', 'fun', 31.00),
];

const JUN = [
  t('2026-06-01', 'Paycheck — Maya (City Library)', 'other', 3425, 'in'),
  t('2026-06-01', 'Rent — Maple Street house', 'housing', 1850),
  t('2026-06-03', 'GreenMart weekly shop', 'groceries', 154.80),
  t('2026-06-05', 'City power & light', 'utilities', 134.70),
  t('2026-06-07', 'Shell — Daniel’s commute', 'transport', 50.40),
  t('2026-06-10', 'GreenMart weekly shop', 'groceries', 148.20),
  t('2026-06-12', 'Water & sewer', 'utilities', 46.90),
  t('2026-06-15', 'Paycheck — Daniel (Northside Clinic)', 'other', 3425, 'in'),
  t('2026-06-15', 'Internet & streaming', 'utilities', 79.00),
  t('2026-06-17', 'GreenMart weekly shop', 'groceries', 159.60),
  t('2026-06-19', 'Bus passes — June', 'transport', 96.00),
  t('2026-06-21', 'Summer camp — Sofia (week 1)', 'kids', 180.00),
  t('2026-06-24', 'GreenMart weekly shop', 'groceries', 141.90),
  t('2026-06-26', 'Home insurance (monthly)', 'housing', 98.00),
  t('2026-06-28', 'Father’s Day lunch', 'dining', 54.60),
  t('2026-06-30', 'Library summer fair', 'fun', 22.00),
];

export const SEED_TRANSACTIONS = [...JUN, ...JUL, ...AUG, ...SEP, ...OCT, ...NOV];

// ---- state: load saved edits, or fall back to the seed ----
const STORE_KEY = 'hearth-ledger-v1';
function loadStored() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions) || !Array.isArray(parsed.goals)) return null;
    return parsed;
  } catch { return null; }
}

const stored = loadStored();
export const state = {
  monthIndex: MONTHS.length - 1, // November 2026
  transactions: stored ? stored.transactions : SEED_TRANSACTIONS.slice(),
  goals: stored ? stored.goals : GOALS.map(g => ({ ...g })),
  limits: stored && stored.limits ? stored.limits : { ...BUDGET_LIMITS },
};

export function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      transactions: state.transactions,
      goals: state.goals,
      limits: state.limits,
    }));
  } catch { /* private mode or hosting: memory still holds the state */ }
}

export function resetState() {
  state.transactions = SEED_TRANSACTIONS.slice();
  state.goals = GOALS.map(g => ({ ...g }));
  state.limits = { ...BUDGET_LIMITS };
  try { localStorage.removeItem(STORE_KEY); } catch { /* ignore */ }
}

// ---- helpers the views share ----
export function money(n) {
  const sign = n < 0 ? '-' : '';
  return sign + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
export function money0(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}
export function currentMonth() { return MONTHS[state.monthIndex]; }
export function monthTransactions(key) {
  return state.transactions.filter(x => x.date.startsWith(key));
}
export function monthTotals(key) {
  let income = 0, spent = 0;
  for (const x of monthTransactions(key)) {
    if (x.kind === 'in') income += x.amount; else spent += x.amount;
  }
  return { income, spent, saved: income - spent };
}
export function spentByCategory(key) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const x of monthTransactions(key)) {
    if (x.kind === 'out' && out[x.category] !== undefined) out[x.category] += x.amount;
  }
  return out;
}
export function categoryLabel(id) {
  const c = CATEGORIES.find(x => x.id === id);
  return c ? c.label : id;
}
export function categoryColor(id) {
  const c = CATEGORIES.find(x => x.id === id);
  return c ? c.color : '#8a8a7a';
}
export function fmtDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
