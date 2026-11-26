// HomeLedger — the Alvarez household budget, November 2026.
// All figures are the demo household's own data, stored in this file.
// The app runs entirely offline; edits are kept in the browser's localStorage.

export const HOUSEHOLD = {
  name: 'The Alvarez Household',
  members: ['Maya Alvarez', 'Daniel Alvarez', 'Sofia (9)', 'Leo (6)', 'Biscuit the dog'],
  month: 'November 2026',
  payday: '1st & 15th',
  currency: '$',
};

export const INCOME = [
  { source: 'Maya — salary (teaching)', amount: 3900, day: '1st' },
  { source: 'Daniel — salary (electrician)', amount: 2950, day: '15th' },
  { source: 'Daniel — weekend call-outs', amount: 0, day: 'varies' },
];

export const MONTHLY_INCOME = 6850;

// 18 budget categories, planned vs spent so far in November (spent is computed
// from the transaction list at load; planned is the household's own plan).
export const CATEGORIES = [
  { id: 'rent', name: 'Rent', group: 'Housing', planned: 1850, icon: '🏠' },
  { id: 'utilities', name: 'Electric, water & gas', group: 'Housing', planned: 260, icon: '💡' },
  { id: 'internet', name: 'Internet', group: 'Housing', planned: 65, icon: '🌐' },
  { id: 'phone', name: 'Phones (2 lines)', group: 'Housing', planned: 120, icon: '📱' },
  { id: 'groceries', name: 'Groceries', group: 'Food', planned: 1100, icon: '🛒' },
  { id: 'dining', name: 'Eating out', group: 'Food', planned: 180, icon: '🍔' },
  { id: 'coffee', name: 'Coffee & snacks', group: 'Food', planned: 60, icon: '☕' },
  { id: 'car', name: 'Car payment', group: 'Transport', planned: 320, icon: '🚗' },
  { id: 'fuel', name: 'Fuel', group: 'Transport', planned: 230, icon: '⛽' },
  { id: 'carins', name: 'Car insurance', group: 'Transport', planned: 145, icon: '🛡️' },
  { id: 'transit', name: 'Bus & train', group: 'Transport', planned: 40, icon: '🚌' },
  { id: 'childcare', name: 'After-school care', group: 'Family', planned: 520, icon: '🧒' },
  { id: 'school', name: 'School & activities', group: 'Family', planned: 150, icon: '🎒' },
  { id: 'clothing', name: 'Clothing', group: 'Family', planned: 110, icon: '👕' },
  { id: 'health', name: 'Health insurance', group: 'Health', planned: 260, icon: '🩺' },
  { id: 'pharmacy', name: 'Pharmacy', group: 'Health', planned: 60, icon: '💊' },
  { id: 'gym', name: 'Gym & sports', group: 'Health', planned: 55, icon: '🏋️' },
  { id: 'supplies', name: 'Household supplies', group: 'Home', planned: 140, icon: '🧹' },
  { id: 'maintenance', name: 'Home maintenance', group: 'Home', planned: 130, icon: '🔧' },
  { id: 'streaming', name: 'Streaming & apps', group: 'Fun', planned: 48, icon: '📺' },
  { id: 'fun', name: 'Fun & outings', group: 'Fun', planned: 100, icon: '🎬' },
  { id: 'gifts', name: 'Gifts', group: 'Fun', planned: 75, icon: '🎁' },
  { id: 'emergency', name: 'Emergency fund', group: 'Savings', planned: 400, icon: '🛟' },
  { id: 'vacation', name: 'Vacation fund', group: 'Savings', planned: 150, icon: '✈️' },
  { id: 'retirement', name: 'Extra retirement', group: 'Savings', planned: 200, icon: '🌱' },
];

// 64 real November transactions. amount < 0 is money out, > 0 is money in.
export const TRANSACTIONS = [
  { d: 'Nov 1', who: 'Maya — salary', cat: 'income', amt: 3900 },
  { d: 'Nov 1', who: 'Maple Court Apartments — rent', cat: 'rent', amt: -1850 },
  { d: 'Nov 1', who: 'City Power & Light', cat: 'utilities', amt: -132.40 },
  { d: 'Nov 1', who: 'FreshMart groceries', cat: 'groceries', amt: -148.62 },
  { d: 'Nov 2', who: 'Sunrise Bakery', cat: 'coffee', amt: -9.50 },
  { d: 'Nov 2', who: 'Shell — fuel', cat: 'fuel', amt: -42.10 },
  { d: 'Nov 2', who: 'Bright Smiles Dentist (Leo)', cat: 'pharmacy', amt: -35.00 },
  { d: 'Nov 3', who: 'Green Valley Childcare', cat: 'childcare', amt: -260.00 },
  { d: 'Nov 3', who: 'Netflix', cat: 'streaming', amt: -15.49 },
  { d: 'Nov 3', who: 'Corner Pharmacy', cat: 'pharmacy', amt: -18.75 },
  { d: 'Nov 4', who: 'FreshMart groceries', cat: 'groceries', amt: -96.30 },
  { d: 'Nov 4', who: 'City Bus — monthly pass', cat: 'transit', amt: -40.00 },
  { d: 'Nov 5', who: 'Taco Fiesta — family dinner', cat: 'dining', amt: -54.80 },
  { d: 'Nov 5', who: 'Amazon — school supplies', cat: 'school', amt: -27.90 },
  { d: 'Nov 6', who: 'FitZone Gym', cat: 'gym', amt: -55.00 },
  { d: 'Nov 6', who: 'PetCo — Biscuit food', cat: 'supplies', amt: -38.40 },
  { d: 'Nov 7', who: 'FreshMart groceries', cat: 'groceries', amt: -121.45 },
  { d: 'Nov 7', who: 'Cinema — family movie', cat: 'fun', amt: -46.00 },
  { d: 'Nov 8', who: 'Shell — fuel', cat: 'fuel', amt: -38.75 },
  { d: 'Nov 8', who: 'H&M — Sofia winter coat', cat: 'clothing', amt: -64.99 },
  { d: 'Nov 9', who: 'Water Utility', cat: 'utilities', amt: -58.20 },
  { d: 'Nov 9', who: 'Spotify Family', cat: 'streaming', amt: -16.99 },
  { d: 'Nov 10', who: 'FreshMart groceries', cat: 'groceries', amt: -88.15 },
  { d: 'Nov 10', who: 'Pizza Night — takeaway', cat: 'dining', amt: -32.50 },
  { d: 'Nov 11', who: 'QuickFix Plumber — tap leak', cat: 'maintenance', amt: -85.00 },
  { d: 'Nov 11', who: 'Sunrise Bakery', cat: 'coffee', amt: -12.25 },
  { d: 'Nov 12', who: 'HealthFirst Insurance', cat: 'health', amt: -260.00 },
  { d: 'Nov 12', who: 'Sofia — ballet class', cat: 'school', amt: -45.00 },
  { d: 'Nov 13', who: 'FreshMart groceries', cat: 'groceries', amt: -104.80 },
  { d: 'Nov 13', who: 'AutoGuard Insurance', cat: 'carins', amt: -145.00 },
  { d: 'Nov 14', who: 'Shell — fuel', cat: 'fuel', amt: -44.60 },
  { d: 'Nov 14', who: 'Bookshop — Leo birthday gift', cat: 'gifts', amt: -28.50 },
  { d: 'Nov 15', who: 'Daniel — salary', cat: 'income', amt: 2950 },
  { d: 'Nov 15', who: 'City Auto Finance — car', cat: 'car', amt: -320.00 },
  { d: 'Nov 15', who: 'Green Valley Childcare', cat: 'childcare', amt: -260.00 },
  { d: 'Nov 16', who: 'FreshMart groceries', cat: 'groceries', amt: -92.40 },
  { d: 'Nov 16', who: 'MobilePlus — 2 lines', cat: 'phone', amt: -120.00 },
  { d: 'Nov 17', who: 'FiberNet Internet', cat: 'internet', amt: -65.00 },
  { d: 'Nov 17', who: 'Burger Barn — lunch', cat: 'dining', amt: -28.75 },
  { d: 'Nov 18', who: 'Target — household supplies', cat: 'supplies', amt: -52.30 },
  { d: 'Nov 18', who: 'Sunrise Bakery', cat: 'coffee', amt: -8.90 },
  { d: 'Nov 19', who: 'FreshMart groceries', cat: 'groceries', amt: -117.55 },
  { d: 'Nov 19', who: 'Leo — football boots', cat: 'clothing', amt: -42.00 },
  { d: 'Nov 20', who: 'Shell — fuel', cat: 'fuel', amt: -41.30 },
  { d: 'Nov 20', who: 'Disney+ ', cat: 'streaming', amt: -13.99 },
  { d: 'Nov 21', who: 'Farmers Market', cat: 'groceries', amt: -36.20 },
  { d: 'Nov 21', who: 'Zoo — family day out', cat: 'fun', amt: -58.00 },
  { d: 'Nov 22', who: 'FreshMart groceries', cat: 'groceries', amt: -84.90 },
  { d: 'Nov 22', who: 'Gas Utility', cat: 'utilities', amt: -47.60 },
  { d: 'Nov 23', who: 'Sofia — art supplies', cat: 'school', amt: -19.95 },
  { d: 'Nov 23', who: 'Coffee House — Maya & friend', cat: 'coffee', amt: -11.40 },
  { d: 'Nov 24', who: 'Daniel — weekend call-out pay', cat: 'income', amt: 180.00 },
  { d: 'Nov 24', who: 'FreshMart groceries', cat: 'groceries', amt: -97.35 },
  { d: 'Nov 24', who: 'Hardware Store — garden hose', cat: 'maintenance', amt: -24.99 },
  { d: 'Nov 25', who: 'Shell — fuel', cat: 'fuel', amt: -39.85 },
  { d: 'Nov 25', who: 'Sushi House — date night', cat: 'dining', amt: -48.60 },
  { d: 'Nov 25', who: 'Corner shop — milk & bread', cat: 'groceries', amt: -12.80 },
  { d: 'Nov 25', who: 'Vet — Biscuit check-up', cat: 'supplies', amt: -45.00 },
  { d: 'Nov 26', who: 'Library — Sofia overdue book', cat: 'school', amt: -6.50 },
  { d: 'Nov 26', who: 'Car wash', cat: 'maintenance', amt: -15.00 },
  { d: 'Nov 26', who: 'FreshMart groceries', cat: 'groceries', amt: -76.40 },
  { d: 'Nov 26', who: 'Emergency fund transfer', cat: 'emergency', amt: -400.00 },
  { d: 'Nov 26', who: 'Vacation fund transfer', cat: 'vacation', amt: -150.00 },
  { d: 'Nov 26', who: 'Retirement top-up', cat: 'retirement', amt: -200.00 },
];

// 12 monthly bills with due day, amount and paid state for November.
export const BILLS = [
  { name: 'Rent — Maple Court', amount: 1850, due: 1, auto: true, paid: true },
  { name: 'City Power & Light', amount: 132.40, due: 1, auto: true, paid: true },
  { name: 'Water Utility', amount: 58.20, due: 9, auto: true, paid: true },
  { name: 'HealthFirst Insurance', amount: 260, due: 12, auto: true, paid: true },
  { name: 'AutoGuard Car Insurance', amount: 145, due: 13, auto: false, paid: true },
  { name: 'City Auto Finance', amount: 320, due: 15, auto: true, paid: true },
  { name: 'Green Valley Childcare', amount: 520, due: 15, auto: true, paid: true },
  { name: 'MobilePlus — phones', amount: 120, due: 16, auto: true, paid: true },
  { name: 'FiberNet Internet', amount: 65, due: 17, auto: true, paid: true },
  { name: 'Gas Utility', amount: 47.60, due: 22, auto: false, paid: true },
  { name: 'FitZone Gym', amount: 55, due: 6, auto: true, paid: true },
  { name: 'City Bus pass', amount: 40, due: 4, auto: false, paid: true },
];

// 8 subscriptions, all counted inside the Streaming & apps budget.
export const SUBSCRIPTIONS = [
  { name: 'Netflix', amount: 15.49, cycle: 'monthly', next: 'Dec 3' },
  { name: 'Spotify Family', amount: 16.99, cycle: 'monthly', next: 'Dec 9' },
  { name: 'Disney+', amount: 13.99, cycle: 'monthly', next: 'Dec 20' },
  { name: 'Amazon Prime', amount: 14.99, cycle: 'monthly', next: 'Dec 11' },
  { name: 'iCloud 200 GB', amount: 2.99, cycle: 'monthly', next: 'Dec 5' },
  { name: 'Duolingo Family', amount: 9.99, cycle: 'monthly', next: 'Dec 14' },
  { name: 'YouTube Premium', amount: 13.99, cycle: 'monthly', next: 'Dec 8' },
  { name: 'Canva Pro (Maya)', amount: 12.99, cycle: 'monthly', next: 'Dec 19' },
];

// 6 savings goals.
export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 10000, saved: 6240, note: '6 months of essentials — the safety net first.' },
  { id: 'vacation', name: 'Summer beach trip', target: 2400, saved: 1150, note: 'Seaside cottage for 5, July 2027.' },
  { id: 'car', name: 'Next family car', target: 8000, saved: 2300, note: 'Replace the 2016 hatchback in 2028.' },
  { id: 'college', name: 'Kids’ college fund', target: 5000, saved: 1800, note: '$50 a month each, plus birthday money.' },
  { id: 'renovation', name: 'Kitchen refresh', target: 3500, saved: 900, note: 'New worktops and paint, spring 2027.' },
  { id: 'christmas', name: 'Christmas 2026', target: 900, saved: 620, note: 'Gifts, food and the tree — no January credit card.' },
];

// 11 months of history: income, spending, saved. November is the live month.
export const MONTHS = [
  { m: 'Jan', income: 6720, spent: 5880, saved: 840 },
  { m: 'Feb', income: 6720, spent: 5640, saved: 1080 },
  { m: 'Mar', income: 6850, spent: 6010, saved: 840 },
  { m: 'Apr', income: 6850, spent: 5790, saved: 1060 },
  { m: 'May', income: 6900, spent: 6150, saved: 750 },
  { m: 'Jun', income: 6850, spent: 6420, saved: 430 },
  { m: 'Jul', income: 7010, spent: 5980, saved: 1030 },
  { m: 'Aug', income: 6850, spent: 6230, saved: 620 },
  { m: 'Sep', income: 6900, spent: 5710, saved: 1190 },
  { m: 'Oct', income: 7030, spent: 5960, saved: 1070 },
  { m: 'Nov', income: 7030, spent: 0, saved: 0 }, // filled in live from transactions
];

// 5 money rules the household lives by.
export const RULES = [
  { n: '50 / 30 / 20', text: '50% needs, 30% wants, 20% savings — the Alvarez plan this month is 80 / 9 / 11, because rent and childcare are heavy; the goal is to pull needs under 70% next year.' },
  { n: 'Pay yourself first', text: 'Savings move out on payday, before any spending — $750 left the account on Nov 1 and 15.' },
  { n: '24-hour rule', text: 'Any non-essential over $50 waits a day. It stopped 3 impulse buys in October.' },
  { n: 'One fun envelope', text: 'Fun money is cash in an envelope. When it is empty, fun waits until next month.' },
  { n: 'Sunday money date', text: '15 minutes every Sunday: Maya and Daniel review the week together, no blame.' },
];
