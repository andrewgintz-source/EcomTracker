// A single array holds the saved product calculations.
const storageKey = 'profitcheck-products-v1';
const byId = id => document.getElementById(id);
const money = value => new Intl.NumberFormat('en-US', {style:'currency',currency:'USD'}).format(value);
let products = [];
let current = null;
const fields = ['name','price','cost','shipping','orders','ads'];
function valid(data) {
  return data && typeof data.name === 'string' && data.name.trim().length > 0 && data.name.length <= 70 &&
    ['price','cost','shipping','ads'].every(key => Number.isFinite(data[key]) && data[key] >= 0 && data[key] <= (key === 'ads' ? 1e9 : 1e6)) &&
    Number.isInteger(data.orders) && data.orders >= 1 && data.orders <= 1e6;
}
// Currency calculations use cents to avoid common decimal rounding errors.
function calculate(data) {
  const cents = value => Math.round(value * 100);
  const revenue = cents(data.price) * data.orders;
  const product = cents(data.cost) * data.orders;
  const shipping = cents(data.shipping) * data.orders;
  const ads = cents(data.ads);
  const total = product + shipping + ads;
  const profit = revenue - total;
  return {revenue:revenue/100,product:product/100,shipping:shipping/100,ads:ads/100,total:total/100,profit:profit/100,margin:revenue ? profit/revenue*100 : null,perOrder:profit/100/data.orders};
}
function showResult(data) {
  const result = calculate(data);
  current = {...data};
  byId('profit').textContent = money(result.profit);
  byId('status').textContent = result.profit > 0 ? 'In profit' : result.profit < 0 ? 'At a loss' : 'Break-even';
  byId('result-caption').textContent = data.name + ' · ' + data.orders + (data.orders === 1 ? ' order' : ' orders');
  byId('margin').textContent = result.margin === null ? 'N/A' : result.margin.toFixed(1) + '%';
  byId('per-order').textContent = money(result.perOrder);
  Object.entries({'revenue':'revenue','product-total':'product','shipping-total':'shipping','ad-total':'ads','total-costs':'total'}).forEach(([id,key]) => byId(id).textContent = money(result[key]));
  byId('save').disabled = false;
  byId('save').textContent = 'Save to comparison';
}
byId('calculator').addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(fields.map(key => [key,key === 'name' ? byId(key).value.trim() : Number(byId(key).value)]));
  if (!valid(data)) { byId('message').textContent = 'Enter a product name and valid nonnegative amounts.'; return; }
  showResult(data);
});
byId('calculator').addEventListener('input', () => {
  current = null;
  byId('save').disabled = true;
  byId('status').textContent = 'Calculate to update';
  byId('result-caption').textContent = 'Inputs changed. Calculate again to update these results.';
});
byId('example').addEventListener('click', () => {
  const data = {name:'Pixel desk lamp',price:30,cost:8,shipping:4,orders:10,ads:50};
  fields.forEach(key => byId(key).value = data[key]);
  showResult(data);
});
function persist(next) {
  try { localStorage.setItem(storageKey, JSON.stringify(next)); products = next; renderProducts(); return true; }
  catch { byId('message').textContent = 'Browser storage is unavailable or full. Your change could not be saved.'; return false; }
}
byId('save').addEventListener('click', () => {
  if (!current) return;
  const saved = {...current,id:crypto.randomUUID()};
  if (persist([...products,saved])) {
    byId('message').textContent = 'Saved ' + current.name + ' to this browser.';
    byId('save').disabled = true;
    byId('save').textContent = 'Saved to comparison';
  }
});
function renderProducts() {
  byId('rows').replaceChildren();
  byId('count').textContent = products.length;
  byId('table').hidden = products.length === 0;
  byId('empty').hidden = products.length !== 0;
  [...products].sort((a,b) => calculate(b).profit - calculate(a).profit).forEach(data => {
    const result = calculate(data);
    const row = document.createElement('tr');
    [data.name,data.orders,money(result.revenue),money(result.total),money(result.profit),result.margin === null ? 'N/A' : result.margin.toFixed(1)+'%'].forEach((value,index) => {
      const cell = document.createElement('td');
      cell.textContent = value; // Treat product names as text, never as HTML.
      if (index === 4) cell.className = result.profit < 0 ? 'negative' : 'positive';
      row.append(cell);
    });
    const actions = document.createElement('td');
    const load = document.createElement('button'); load.textContent = 'Load'; load.setAttribute('aria-label','Load '+data.name);
    load.addEventListener('click', () => {fields.forEach(key => byId(key).value = data[key]);showResult(data);byId('name').focus();});
    const remove = document.createElement('button'); remove.textContent = 'Delete'; remove.setAttribute('aria-label','Delete '+data.name);
    remove.addEventListener('click', () => {if (persist(products.filter(item => item.id !== data.id))) byId('message').textContent = 'Deleted '+data.name+'.';});
    actions.append(load,remove);row.append(actions);byId('rows').append(row);
  });
}
try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (!Array.isArray(stored) || !stored.every(item => valid(item) && typeof item.id === 'string')) throw new Error('Invalid saved data');
  products = stored;
} catch {byId('message').textContent = 'Saved products could not be loaded. You can still use the calculator.';}
renderProducts();
