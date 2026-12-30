export const CATEGORIES = ['Produce', 'Dairy', 'Protein', 'Pantry', 'Frozen', 'Other'];
const DAY = 86400000;

export function localDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dateNumber(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const parsed = Date.parse(value + 'T00:00:00Z');
  return Number.isFinite(parsed) && new Date(parsed).toISOString().slice(0, 10) === value ? parsed : NaN;
}

export function daysUntil(expiry, today = localDate()) {
  return Math.round((dateNumber(expiry) - dateNumber(today)) / DAY);
}

export function statusFor(expiry, today = localDate()) {
  const days = daysUntil(expiry, today);
  if (!Number.isFinite(days)) return 'invalid';
  if (days < 0) return 'expired';
  if (days <= 3) return 'soon';
  return 'fresh';
}

export function validateItem(input) {
  const name = String(input.name ?? '').trim();
  const quantity = Number(input.quantity);
  if (!name || name.length > 80) return 'Enter a name of 1–80 characters.';
  if (!CATEGORIES.includes(input.category)) return 'Choose a category.';
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) return 'Quantity must be between 1 and 999.';
  if (!Number.isFinite(dateNumber(input.expiry))) return 'Enter a valid expiry date.';
  return '';
}

export function selectItems(items, { query = '', filter = 'all', today = localDate() } = {}) {
  const term = query.trim().toLowerCase();
  return items.filter(item => {
    const matchesText = `${item.name} ${item.category}`.toLowerCase().includes(term);
    return matchesText && (filter === 'all' || statusFor(item.expiry, today) === filter);
  }).sort((a, b) => a.expiry.localeCompare(b.expiry) || a.name.localeCompare(b.name));
}
