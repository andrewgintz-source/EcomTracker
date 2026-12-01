const assert = require('node:assert/strict');
const {normalize,valid,calculate,priceForMargin,csvCell}=require('./app.js');
const old={name:'Old product',price:30,cost:8,shipping:4,orders:10,ads:50};
assert(valid(normalize(old)));
assert.equal(calculate(old).profit,130);
assert.equal(calculate(old).total,170);
const demo={name:'Harmony diffuser',price:39,cost:10,shipping:4,orders:100,ads:800,feeRate:3,fixedFee:.30,extra:50};
const r=calculate(demo);
assert.equal(r.revenue,3900);assert.equal(r.fees,147);assert.equal(r.total,2397);assert.equal(r.profit,1503);assert.equal(r.beCpa,23.03);assert.equal(r.roas,4.875);
assert.equal(calculate({...demo,ads:0}).roas,null);
assert.equal(calculate({...demo,price:0}).margin,null);
assert.equal(calculate({...demo,price:0}).beRoas,null);
assert.equal(calculate({...normalize(old),price:12,ads:0}).profit,0);
assert.equal(calculate({...normalize(old),price:.30,cost:.10,shipping:.05,ads:0,orders:3}).profit,.45);
assert.equal(priceForMargin({...demo,feeRate:50},50),null);
assert(!valid({...demo,orders:1.1}));assert(!valid({...demo,extra:-1}));assert(!valid({...demo,feeRate:100}));
assert.equal(csvCell('=1+1'),'"\'=1+1"');assert.equal(csvCell('hello,"world"'),'"hello,""world"""');assert.equal(csvCell(-20),'"-20"');
// Target-price checks include difficult rounding cases and near-100% fees.
for (const rate of [0,3,29.9,80,99.99]) for(const target of [0,10,30,70]) for(const orders of [1,3,100]) {
 const d={...demo,feeRate:rate,orders};const price=priceForMargin(d,target);
 if(rate+target>=100){assert.equal(price,null);continue;}
 const result=calculate({...d,price});assert(result.profit+1e-6>=result.revenue*target/100,JSON.stringify({rate,target,orders,price,result}));
}
console.log('Passed: legacy data, fees, profit, zero denominators, cents, validation, CSV safety, and 60 pricing cases.');
