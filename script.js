function addToCart(name,price){let c=JSON.parse(localStorage.getItem('gb_cart')||'[]');c.push({name,price});localStorage.setItem('gb_cart',JSON.stringify(c));alert(name+' কার্টে যোগ হয়েছে');}
function calcDelivery(district,type){if(type==='china')return 200;if(type==='mb'||type==='ticket'||type==='service')return 0;if(district==='ঢাকা'||district==='চট্টগ্রাম')return 80;return 130;}
