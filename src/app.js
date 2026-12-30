import { CATEGORIES, localDate, daysUntil, statusFor, validateItem, selectItems } from './core.js';

const $ = selector => document.querySelector(selector);
const key = 'freshfirst.inventory.v1';
let items = [];
let previous = null;
let editing = null;
let storageAvailable = true;
try {
  const saved = JSON.parse(localStorage.getItem(key) || '[]');
  if (Array.isArray(saved)) items = saved.filter(item => item && !validateItem(item) && typeof item.id === 'string');
} catch {
  storageAvailable = false;
}

const form = $('#item-form');
const dialog = $('#editor');
for (const category of CATEGORIES) form.elements.category.add(new Option(category, category));

function announce(message) {
  $('#notice').textContent = message + (storageAvailable ? '' : ' Browser storage is unavailable; changes may be lost.');
}

function commit(next, message) {
  previous = items;
  items = next;
  try {
    localStorage.setItem(key, JSON.stringify(items));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  $('#undo').hidden = false;
  announce(message);
  render();
}

function newId() {
  return globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function openEditor(item = null) {
  editing = item?.id ?? null;
  form.reset();
  $('#editor-title').textContent = item ? 'Edit food' : 'Add food';
  $('#form-error').textContent = '';
  if (item) {
    for (const field of ['name', 'category', 'quantity', 'expiry']) form.elements[field].value = item[field];
  } else {
    form.elements.expiry.value = localDate();
  }
  dialog.showModal();
  form.elements.name.focus();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const input = Object.fromEntries(new FormData(form));
  const error = validateItem(input);
  if (error) {
    $('#form-error').textContent = error;
    return;
  }
  const item = { id: editing || newId(), name: input.name.trim(), category: input.category,
    quantity: Number(input.quantity), expiry: input.expiry };
  const next = editing ? items.map(old => old.id === editing ? item : old) : [...items, item];
  commit(next, editing ? 'Item updated.' : 'Item added.');
  dialog.close();
});

function expiryLabel(expiry) {
  const days = daysUntil(expiry);
  if (days === 0) return 'Expires today';
  if (days === 1) return 'Expires tomorrow';
  if (days < 0) return `${-days} day${days === -1 ? '' : 's'} past date`;
  return `Expires in ${days} days`;
}

function button(label, handler) {
  const element = document.createElement('button');
  element.type = 'button';
  element.className = 'secondary';
  element.textContent = label;
  element.addEventListener('click', handler);
  return element;
}

function render() {
  const today = localDate();
  $('#count-all').textContent = items.length;
  $('#count-soon').textContent = items.filter(item => statusFor(item.expiry, today) === 'soon').length;
  $('#count-expired').textContent = items.filter(item => statusFor(item.expiry, today) === 'expired').length;
  const visible = selectItems(items, { query: $('#search').value, filter: $('#filter').value, today });
  const list = $('#items');
  list.replaceChildren();
  for (const item of visible) {
    const row = document.createElement('article');
    row.className = 'item';
    const info = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = item.name;
    const detail = document.createElement('p');
    detail.textContent = `${item.category} · Qty ${item.quantity} · ${item.expiry}`;
    info.append(title, detail);
    const badge = document.createElement('span');
    badge.className = 'badge ' + statusFor(item.expiry, today);
    badge.textContent = expiryLabel(item.expiry);
    const actions = document.createElement('div');
    actions.className = 'actions';
    actions.append(button('Edit', () => openEditor(item)), button('Remove', () => {
      commit(items.filter(old => old.id !== item.id), 'Item removed.');
    }));
    row.append(info, badge, actions);
    list.append(row);
  }
  $('#empty').hidden = visible.length > 0;
  $('#empty').textContent = items.length ? 'No items match your search or filter.' : 'Your inventory is empty. Add food or load sample items to get started.';
  $('#sample').disabled = items.length > 0;
}

function offsetDate(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return localDate(date);
}

$('#sample').addEventListener('click', () => {
  if (items.length) return;
  const examples = [['Spinach', 'Produce', 1, 1], ['Yogurt', 'Dairy', 3, 3], ['Rice', 'Pantry', 1, 45]];
  commit(examples.map(([name, category, quantity, offset]) => ({
    id: newId(), name, category, quantity, expiry: offsetDate(offset)
  })), 'Sample items added.');
});
$('#add').addEventListener('click', () => openEditor());
$('#close').addEventListener('click', () => dialog.close());
$('#search').addEventListener('input', render);
$('#filter').addEventListener('change', render);
$('#undo').addEventListener('click', () => {
  if (previous === null) return;
  const restored = previous;
  commit(restored, 'Last change undone.');
  previous = null;
  $('#undo').hidden = true;
});
if (!storageAvailable) announce('Could not read browser storage.');
render();
