(function(root){
'use strict';
const presets={
 home:{label:'Home',price:300000,down:20,fees:3,rate:6.5,years:30,ongoing:500,limit:28,kind:'loan'},
 car:{label:'Car / truck',price:35000,down:20,fees:0,rate:7,years:4,ongoing:250,limit:10,kind:'loan'},
 college:{label:'College',price:60000,down:20,fees:0,rate:6,years:10,ongoing:0,limit:10,kind:'loan'},
 motorcycle:{label:'Motorcycle',price:12000,down:20,fees:0,rate:8,years:4,ongoing:100,limit:10,kind:'loan'},
 rv:{label:'RV / boat',price:45000,down:20,fees:0,rate:8,years:7,ongoing:200,limit:10,kind:'loan'},
 other:{label:'Other major purchase',price:5000,down:20,fees:0,rate:9,years:3,ongoing:0,limit:10,kind:'loan'},
 cash:{label:'Vacation / cash purchase',price:4000,down:100,fees:0,rate:0,years:1,ongoing:0,limit:10,kind:'cash'}
};
function payment(p,r,n){ if(p===0)return 0;const m=r/1200;return m===0?p/n:p*m/(-Math.expm1(-n*Math.log1p(m))); }
function principal(p,r,n){const m=r/1200;return m===0?p*n:p*(-Math.expm1(-n*Math.log1p(m)))/m;}
function estimateNet(income){return Math.round(income*0.75/12*100)/100;}
function calculate(v){
 const gross=v.income/12, net=v.net, free=Math.max(0,net-v.expenses-v.debts-v.reserve);
 const savings=Math.min(v.save,free), college=v.category==='college', cash=v.category==='cash';
 const price=Math.max(0,v.price-(college?v.aid:0));
 const base=college?v.futureIncome/12:gross;
 const postFree=Math.max(0,net-v.expenses+Math.min(v.replaced||0,v.expenses)-v.debts-v.reserve);
 const repaymentFree=college?Math.max(0,v.futureFree):postFree;
 const dtiCap=v.category==='home'?Math.max(0,.36*gross-v.debts):Infinity;
 const totalCap=Math.max(0,Math.min(base*v.limit/100,dtiCap,repaymentFree));
 const loanCap=Math.max(0,totalCap-v.ongoing);
 const down=price*v.down/100, fees=price*v.fees/100, target=down+fees;
 const loan=price-down,n=v.years*12;
 const monthly=cash?0:payment(loan,v.rate,n), allIn=monthly+v.ongoing;
 const maxLoan=cash?0:Math.min(principal(loanCap,v.rate,n),college? v.futureIncome:Infinity);
 const maxPrice=cash||v.down===100?null:(v.ongoing>totalCap?0:maxLoan/(1-v.down/100));
 const neededDown=cash?price:Math.max(down,price-maxLoan,0);
 const neededTarget=neededDown+fees;
 const monthsFor=t=>t<=v.saved?0:savings>0?Math.ceil((t-v.saved)/savings):null;
 const months=monthsFor(target), affordableMonths=monthsFor(neededTarget);
 const fits=cash?target<=v.saved:allIn<=totalCap+0.005&&(!college||loan<=v.futureIncome+0.005);
 return {gross,net,free,postFree,savings,price,down,fees,target,loan,monthly,allIn,totalCap,loanCap,maxLoan,maxPrice,neededDown,neededTarget,months,affordableMonths,fits,interest:Math.max(0,monthly*n-loan),remaining:Math.max(0,target-v.saved),progress:target===0?100:Math.min(100,100*v.saved/target),ongoingTooHigh:!cash&&v.ongoing>totalCap};
}
const api={presets,payment,principal,calculate,estimateNet};if(typeof module!=='undefined')module.exports=api;else root.Afford=api;
})(typeof globalThis!=='undefined'?globalThis:this);
