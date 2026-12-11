// ProfitCheck keeps inputs; all results are calculated from those inputs.
const storageKey = 'profitcheck-products-v1';
const fields = ['name','price','cost','shipping','orders','ads','feeRate','fixedFee','extra'];
const moneyFields = ['price','cost','shipping','ads','fixedFee','extra'];
const cents = value => Math.round(value * 100);
const normalize = data => ({feeRate:0, fixedFee:0, extra:0, ...data});
function valid(data) {
  return data && typeof data.name === 'string' && data.name.trim().length > 0 && data.name.length <= 70 &&
    moneyFields.every(key => Number.isFinite(data[key]) && data[key] >= 0 && data[key] <= (['ads','extra'].includes(key) ? 1e9 : 1e6)) &&
    Number.isFinite(data.feeRate) && data.feeRate >= 0 && data.feeRate <= 99.99 &&
    Number.isInteger(data.orders) && data.orders >= 1 && data.orders <= 1e6;
}
// Dollar inputs become cents. Percentage fees are rounded on the total revenue.
function calculate(data) {
  const d = normalize(data);
  const revenue = cents(d.price) * d.orders;
  const product = cents(d.cost) * d.orders;
  const shipping = cents(d.shipping) * d.orders;
  const ads = cents(d.ads), extra = cents(d.extra);
  const fees = Math.round(revenue * d.feeRate / 100) + cents(d.fixedFee) * d.orders;
  const total = product + shipping + ads + fees + extra;
  const profit = revenue - total;
  const adBudget = revenue - product - shipping - fees - extra;
  return {revenue:revenue/100,product:product/100,shipping:shipping/100,ads:ads/100,
    fees:fees/100,extra:extra/100,total:total/100,profit:profit/100,
    margin:revenue ? profit/revenue*100 : null,perOrder:profit/100/d.orders,
    roas:ads ? revenue/ads : null,cpa:ads/100/d.orders,
    beCpa:adBudget/100/d.orders,beRoas:adBudget > 0 ? revenue/adBudget : null};
}
// Price = costs per order / share of revenue left after fees and desired profit.
function priceForMargin(data, margin) {
  const d = normalize(data);
  const remaining = 1 - d.feeRate/100 - margin/100;
  if (!Number.isFinite(margin) || margin < 0 || margin >= 100 || remaining <= 0) return null;
  const perOrder = (cents(d.cost)+cents(d.shipping)+cents(d.fixedFee))/100 + (cents(d.ads)+cents(d.extra))/100/d.orders;
  let price = Math.ceil((perOrder / remaining) * 100 - 1e-7) / 100;
  // Zero revenue has no defined margin. One cent allows a positive margin target.
  if (price === 0 && margin > 0) price = 0.01;
  // Check rounded percentage fees too: never suggest a price below the target.
  for (let i=0; i<3; i++) {
    const r = calculate({...d,price});
    if (r.profit + 1e-8 >= r.revenue * margin / 100) return price;
    const deficit = r.revenue * margin / 100 - r.profit;
    price = Math.ceil((price + (deficit + 0.005) / d.orders / remaining) * 100) / 100;
  }
  return price;
}
function csvCell(value) {
  let text = String(value ?? '');
  // Spreadsheet formula injection only applies to user-controlled text, not numbers.
  if (typeof value === 'string' && /^[\s]*[=+\-@\t\r]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"','""') + '"';
}
if (typeof module !== 'undefined') module.exports = {normalize,valid,calculate,priceForMargin,csvCell};

if (typeof document !== 'undefined') {
  const byId = id => document.getElementById(id);
  const money = value => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(value);
  const percent = value => value === null ? 'N/A' : value.toFixed(1)+'%';
  const ratio = value => value === null ? 'N/A' : value.toFixed(2)+'×';
  const say = text => {byId('message').textContent = text;};
  let products = [], current = null, editingId = null, deleted = null, storageReady = true;
  const set = (id,text) => {byId(id).textContent = text;};
  function fill(data) {fields.forEach(key => {byId(key).value = data[key];});}
  function editLabel() {
    byId('edit-status').hidden = !editingId;
    set('edit-status',editingId ? 'Editing a saved scenario. Saving will update it.' : '');
    set('save',editingId ? 'Update saved scenario' : 'Save scenario');
    byId('save-copy').hidden = !editingId;
  }
  function clearResult() {
    current = null;
    ['profit','margin','per-order','revenue','product-total','shipping-total','ad-total','fees-total','extra-total','total-costs','roas','cpa','be-cpa','be-roas','be-price','target-price','test-price','test-profit'].forEach(id=>set(id,'—'));
    ['save','save-copy','apply-price','price-change'].forEach(id=>{byId(id).disabled = true;});
    set('status','Calculate to update');set('result-caption','Calculate your current inputs to see results.');
    set('ad-insight','Calculate a product to see how much room you have for advertising.');
    set('target-note','Calculate a product first.');set('test-difference','Calculate a product first.');
  }
  function showResult(data) {
    current = {...data};
    const r = calculate(data);
    set('profit',money(r.profit));set('margin',percent(r.margin));set('per-order',money(r.perOrder));
    set('status',r.profit>0 ? 'In profit' : r.profit<0 ? 'At a loss' : 'Break-even');
    set('result-caption',data.name+' · '+data.orders.toLocaleString()+(data.orders===1 ? ' order' : ' orders'));
    Object.entries({'revenue':'revenue','product-total':'product','shipping-total':'shipping','ad-total':'ads','fees-total':'fees','extra-total':'extra','total-costs':'total'}).forEach(([id,key])=>set(id,money(r[key])));
    set('roas',ratio(r.roas));set('cpa',money(r.cpa));set('be-cpa',money(Math.max(0,r.beCpa)));set('be-roas',ratio(r.beRoas));
    set('ad-insight',r.beCpa<=0 ? 'No room for ad spend at this price. Review your price or costs before adding advertising.' : r.profit<0 ? 'Ad cost is '+money(r.cpa-r.beCpa)+' per order above break-even at this volume.' : 'You have '+money(r.beCpa-r.cpa)+' per order left after your entered advertising costs.');
    byId('save').disabled = !storageReady;byId('save-copy').disabled = !storageReady;editLabel();
    byId('price-change').disabled = false;
    updateTarget();updateWhatIf();
  }
  function updateTarget() {
    if (!current) return;
    set('be-price',money(priceForMargin(current,0)));
    const input = byId('target-margin');
    if (!input.value.trim() || !input.checkValidity()) {set('target-price','—');set('target-note','Enter a whole-number margin from 0 to 99%.');return;}
    const margin = Number(input.value), target = priceForMargin(current,margin);
    set('target-price',target===null ? 'Not possible' : money(target));
    set('target-note',target===null ? 'The target margin plus your percentage fee must be below 100%.' : 'At '+current.orders.toLocaleString()+' orders and '+money(current.ads)+' in total ads. Price rounded up to the next cent.');
  }
  function testPrice() {return Math.round(current.price*(1+Number(byId('price-change').value)/100)*100)/100;}
  function updateWhatIf() {
    const delta = Number(byId('price-change').value);set('change-label',(delta>0 ? '+' : '')+delta+'%');
    if (!current) return;
    const price=testPrice(), r=calculate({...current,price}), difference=r.profit-calculate(current).profit;
    set('test-price',money(price));set('test-profit',money(r.profit));
    set('test-difference',(difference>=0 ? '+' : '−')+money(Math.abs(difference))+' compared with your current calculation. Sales volume stays fixed.');
    byId('apply-price').disabled = price>1e6;
    if (price>1e6) set('test-difference','This test exceeds the calculator’s $1,000,000 price limit.');
  }
  byId('calculator').addEventListener('submit',event=>{
    event.preventDefault();
    if (!byId('calculator').reportValidity()) return;
    const data=Object.fromEntries(fields.map(key=>[key,key==='name' ? byId(key).value.trim() : Number(byId(key).value)]));
    if (!valid(data)) {say('Enter a product name and valid nonnegative amounts. Orders must be a whole number.');return;}
    showResult(data);say('Calculation updated.');
  });
  byId('calculator').addEventListener('input',clearResult);
  byId('target-margin').addEventListener('input',updateTarget);
  byId('price-change').addEventListener('input',updateWhatIf);
  byId('apply-price').addEventListener('click',()=>{
    if (!current) return;
    const next={...current,price:testPrice()};if (!valid(next)) return;
    fill(next);byId('price-change').value=0;showResult(next);say('Test price applied. Save to keep this scenario.');
  });
  byId('example').addEventListener('click',()=>{
    editingId=null;byId('price-change').value=0;
    const data={name:'Harmony diffuser',price:39,cost:10,shipping:4,orders:100,ads:800,feeRate:3,fixedFee:0.30,extra:50};
    fill(data);showResult(data);say('Example loaded. These are sample costs, not actual supplier or platform rates.');
  });
  byId('reset').addEventListener('click',()=>{
    byId('calculator').reset();editingId=null;editLabel();clearResult();byId('price-change').value=0;updateWhatIf();
    byId('name').focus();say('New scenario ready. Saved products are unchanged.');
  });
  function persist(next) {
    if (!storageReady) {say('Existing storage could not be read. Saving is paused to protect it.');return false;}
    try {localStorage.setItem(storageKey,JSON.stringify(next));products=next;renderProducts();return true;}
    catch {say('Browser storage is unavailable or full. Your change was not saved.');return false;}
  }
  function save(copy=false) {
    if (!current) return;
    const id=!copy && editingId ? editingId : crypto.randomUUID();
    const saved={...current,id};
    const exists=products.some(p=>p.id===id);
    const next=exists ? products.map(p=>p.id===id ? saved : p) : [...products,saved];
    if (persist(next)) {editingId=id;editLabel();byId('save').disabled=true;set('save','Saved');say((exists?'Updated ':'Saved ')+saved.name+'.');}
  }
  byId('save').addEventListener('click',()=>save());byId('save-copy').addEventListener('click',()=>save(true));
  // The chart uses the same calculated results as the table; nothing extra is stored.
  function renderProfitChart(scored) {
    const list=byId('profit-bars');
    list.replaceChildren();
    byId('chart-empty').hidden=scored.length>0;
    byId('chart-content').hidden=scored.length===0;
    const maximum=Math.max(1,...scored.map(item=>Math.abs(item.r.profit)));
    [...scored].sort((a,b)=>b.r.profit-a.r.profit).forEach(({data,r})=>{
      const row=document.createElement('li');
      const heading=document.createElement('div');heading.className='chart-label';
      const name=document.createElement('span');name.textContent=data.name;
      const amount=document.createElement('strong');
      amount.textContent=money(r.profit)+(r.profit<0?' loss':r.profit>0?' profit':' break-even');
      amount.className=r.profit<0?'negative':r.profit>0?'positive':'';
      heading.append(name,amount);
      const track=document.createElement('div');track.className='chart-track';track.setAttribute('aria-hidden','true');
      const bar=document.createElement('span');bar.className='chart-bar '+(r.profit<0?'chart-loss':'chart-profit');
      const width=Math.abs(r.profit)/maximum*50;
      bar.style.width=width+'%';bar.style.left=(r.profit<0?50-width:50)+'%';
      track.append(bar);row.append(heading,track);list.append(row);
    });
  }
  function renderProducts() {
    const scored=products.map(data=>({data,r:calculate(data)}));
    renderProfitChart(scored);
    set('summary-count',products.length);set('summary-positive',scored.filter(x=>x.r.profit>0).length);
    set('summary-profit',scored.length ? money(Math.max(...scored.map(x=>x.r.perOrder))) : '—');
    const margins=scored.map(x=>x.r.margin).filter(m=>m!==null);
    set('summary-margin',margins.length ? percent(Math.max(...margins)) : '—');
    set('count',products.length);byId('export').disabled=products.length===0;
    const query=byId('search').value.trim().toLowerCase(),filter=byId('filter').value,sort=byId('sort').value;
    const visible=scored.filter(({data,r})=>data.name.toLowerCase().includes(query) && (filter==='all' || filter==='profit' && r.profit>0 || filter==='loss' && r.profit<0 || filter==='even' && r.profit===0));
    visible.sort((a,b)=>sort==='name' ? a.data.name.localeCompare(b.data.name) : (b.r[sort] ?? -Infinity)-(a.r[sort] ?? -Infinity));
    byId('rows').replaceChildren();byId('table').hidden=visible.length===0;byId('empty').hidden=visible.length!==0;
    set('empty',products.length ? 'No scenarios match these filters.' : 'Calculate a product, then save your first scenario.');
    visible.forEach(({data,r})=>{
      const row=document.createElement('tr');
      [data.name,money(data.price),data.orders.toLocaleString(),money(r.revenue),money(r.profit),money(r.perOrder),percent(r.margin),ratio(r.roas)].forEach((value,index)=>{
        const cell=document.createElement('td');cell.textContent=value;
        if (index===4 || index===5) cell.className=r.profit<0 ? 'negative' : 'positive';row.append(cell);
      });
      const actions=document.createElement('td');
      const load=document.createElement('button');load.textContent='Edit';load.setAttribute('aria-label','Edit '+data.name);
      load.addEventListener('click',()=>{editingId=data.id;fill(data);byId('price-change').value=0;showResult(data);byId('name').focus();say('Loaded '+data.name+' for editing.');});
      const remove=document.createElement('button');remove.textContent='Delete';remove.setAttribute('aria-label','Delete '+data.name);
      remove.addEventListener('click',()=>{
        if (persist(products.filter(item=>item.id!==data.id))) {
          deleted=data;byId('undo').hidden=false;
          if (editingId===data.id) {editingId=null;editLabel();if(current) byId('save').disabled=false;}
          say('Deleted '+data.name+'. You can undo the last deletion below.');
        }
      });
      actions.append(load,remove);row.append(actions);byId('rows').append(row);
    });
  }
  byId('undo').addEventListener('click',()=>{
    if (deleted && persist([...products,deleted])) {say('Restored '+deleted.name+'.');deleted=null;byId('undo').hidden=true;}
  });
  byId('search').addEventListener('input',renderProducts);
  byId('sort').addEventListener('change',renderProducts);byId('filter').addEventListener('change',renderProducts);
  byId('export').addEventListener('click',()=>{
    const headers=['Product','Price USD','Cost per unit USD','Shipping per order USD','Orders','Ads USD','Fee percent','Fixed fee USD','Other expenses USD','Revenue USD','Total costs USD','Profit USD','Margin percent','Profit per order USD','ROAS'];
    const rows=products.map(d=>{const r=calculate(d);return [d.name,d.price,d.cost,d.shipping,d.orders,d.ads,d.feeRate,d.fixedFee,d.extra,r.revenue,r.total,r.profit,r.margin,r.perOrder,r.roas];});
    const csv=[headers,...rows].map(row=>row.map(csvCell).join(',')).join('\r\n');
    const url=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8;'}));
    const link=document.createElement('a');link.href=url;link.download='profitcheck-scenarios.csv';document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);say('Exported all '+products.length+' saved scenarios.');
  });
  try {
    const stored=JSON.parse(localStorage.getItem(storageKey)||'[]');
    if (!Array.isArray(stored)) throw new Error('Invalid storage');
    const normalized=stored.map(normalize);
    if (!normalized.every(item=>valid(item)&&typeof item.id==='string'&&item.id.length>0) || new Set(normalized.map(item=>item.id)).size!==normalized.length) throw new Error('Invalid records');
    products=normalized;
  } catch {storageReady=false;say('Saved products could not be read. Saving is paused to protect existing data; calculations still work.');}
  renderProducts();
}
