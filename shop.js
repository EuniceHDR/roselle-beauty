const products = [
  ['Dusty Rose',699,'6-28-876c0.webp'],['Blushing Petal',699,'6-96-6fd86.webp'],
  ['Royal Crimson',699,'6-164-f4d42.webp'],['Peach Nude',699,'6-232-6a8f5.webp'],
  ['Berry Velvet',699,'6-300-f65e0.webp'],['Fuchsia Bloom',699,'6-368-1067d.webp'],
  ['Rose Gold Beauty Set',2499,'8-2-ed7ae.webp'],['Rose Gold Eyeshadow Palette',899,'13-2-3f659.webp']
];
const view = document.querySelector('#view'), status = document.querySelector('#status');
const money = n => '₱' + n.toLocaleString('en-PH');
const bag = new Map(), choices = [];
const quiz = [['Skin tone','Fair','Light','Medium','Deep'],['Undertone','Cool','Neutral','Warm'],['Your look','Everyday nude','Bold color']];
let filter = 'lip', lastOrder = false;
const go = (page, label, primary = false) => `<button data-go="${page}"${primary?' class="primary"':''}>${label}</button>`;
const photo = i => `<img src="assets/${products[i][2]}" alt="${products[i][0]}">`;
const cards = ids => `<div class="grid">${ids.map(i=>`<article class="product">${photo(i)}<strong>${products[i][0]}</strong>${go('product-'+i,'Shop · '+money(products[i][1]))}</article>`).join('')}</div>`;
const total = () => [...bag].reduce((sum,[i,q])=>sum+products[i][1]*q,0);
const route = () => location.hash.slice(1) || 'home';
function render() {
 const page = route(), i = Number(page.split('-')[1]);
 const subtitle = text => `<p class="eyebrow">${text}</p>`;
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.go===page?'page':'false'));
 if(page==='home') view.innerHTML=`<section class="hero">${subtitle('THE BEAUTY EDIT')}<h1>Glow like<br>never before.</h1><p>Velvet Luxe</p>${go('shop','Explore six shades',true)}<img src="assets/2-2-1067d.webp" alt=""></section><h2>Discover your glow</h2><p>Makeup for every mood and every shade.</p><div class="choices">${go('shop','Lipsticks')}${go('shop-face','Face makeup')}${go('beauty','Find your shade')}</div><section class="panel">${subtitle('NEW · GIFT SET')}<h2>Rose Gold Beauty Set</h2>${go('product-6','Shop gift set · ₱2,499')}</section>`;
 else if(page==='shop'||page==='shop-face') {
   const f=page==='shop-face'?'face':filter;
   view.innerHTML=`<h1>Velvet Luxe</h1><div class="choices">${[['lip','Lipsticks'],['face','Eyeshadow palettes'],['gift','Gift sets']].map(([key,label])=>`<button data-filter="${key}" aria-pressed="${key===f}">${label}</button>`).join('')}</div>${cards(f==='lip'?[0,1,2,3,4,5]:f==='face'?[7]:[6])}`;
 } else if(page.startsWith('product-')&&products[i]) {
   const [name,price]=products[i];
   view.innerHTML=`${go('shop','← Back to collection')}<div class="stage">${photo(i)}</div>${subtitle(i<6?'VELVET LUXE LIPSTICK':'ROSELLE BEAUTY')}<h1>${name}</h1>${i<6?`<p>Choose your shade</p><div class="choices">${products.slice(0,6).map(([n],j)=>`<button data-go="product-${j}" aria-label="${n}" aria-pressed="${j===i}">0${j+1}</button>`).join('')}</div>`:''}<button class="primary" data-add="${i}">Add to bag · ${money(price)}</button>`;
 } else if(page==='bag') {
   view.innerHTML=`<h1>Your beauty bag</h1>${bag.size?`<section class="panel">${[...bag].map(([j,q])=>`<div class="line"><span>${products[j][0]} · ${q}</span><strong>${money(products[j][1]*q)}</strong></div><button data-remove="${j}" aria-label="Remove one ${products[j][0]}">Remove one</button>`).join('')}<hr><div class="line">Subtotal <strong>${money(total())}</strong></div><div class="line">Delivery <strong>₱80</strong></div><div class="line">Total <strong>${money(total()+80)}</strong></div></section>${go('checkout','Checkout',true)}`:'<p>Your bag is empty.</p>'} ${go('shop','Continue shopping')}`;
 } else if(page==='checkout') {
   view.innerHTML=`<h1>Checkout</h1>${bag.size?`<section class="panel"><h2>Delivery details</h2><p>Sample Customer<br>Demo delivery address</p><h2>Payment method</h2><p>Cash on delivery</p><p><strong>Total: ${money(total()+80)}</strong></p></section><p>Demo order · No payment collected.</p><button data-order class="primary">Place demo order</button>`:`<p>Add an item to continue.</p>${go('shop','Browse products')}`}`;
 } else if(page==='confirmation') {
   view.innerHTML=lastOrder?`${subtitle('THANK YOU')}<h1>Your beauty order is confirmed.</h1><p>Order #RB-1001 · Demo</p>${go('home','Back to home',true)}`:`<h1>No demo order yet</h1>${go('shop','Go to shop')}`;
 } else if(page==='beauty') {
   view.innerHTML=`<h1>Find your shade</h1><p>A little quiz to find your match.</p>${subtitle('YOUR BEAUTY PROFILE')}<p>${choices.filter(x=>x!==undefined).length} of 3 completed</p>${quiz.map(([label,...opts],j)=>`<section><h2>${label}</h2><div class="choices">${opts.map((opt,k)=>`<button data-choice="${j}:${k}" aria-pressed="${choices[j]===k}">${opt}</button>`).join('')}</div></section>`).join('')}${go('match','See recommended shades',true)} <button data-reset>Reset quiz</button>`;
 } else if(page==='match') {
   const completed=choices.filter(x=>x!==undefined).length===3;
   const rec=choices[2]===1?(choices[1]===0?[4,5]:[2,4]):(choices[1]===2?[3,0]:[0,1]);
   view.innerHTML=`<h1>Your shade match</h1>${completed?cards(rec):'<p>Please answer all three questions to see your shades.</p>'}<p>${go('beauty','Back to quiz')}</p>`;
 } else {location.hash='home'}
}
document.addEventListener('click', e=>{
 const button=e.target.closest('button'); if(!button) return;
 const d=button.dataset; status.textContent='';
 if(d.go){if(d.go==='shop') filter='lip'; if(route()===d.go)render();else location.hash=d.go;}
 if(d.filter){filter=d.filter;if(route()==='shop')render();else location.hash='shop';}
 if(d.add!==undefined){const i=+d.add;bag.set(i,(bag.get(i)||0)+1);location.hash='bag';}
 if(d.remove!==undefined){const i=+d.remove,q=bag.get(i);if(q>1)bag.set(i,q-1);else bag.delete(i);render();status.textContent='Bag updated.';}
 if(d.choice){const [j,k]=d.choice.split(':').map(Number);choices[j]=k;render();view.querySelector(`[data-choice="${d.choice}"]`)?.focus();}
 if('reset' in d){choices.length=0;render();view.querySelector('[data-reset]')?.focus();status.textContent='Quiz reset.';}
 if('order' in d&&bag.size){bag.clear();lastOrder=true;location.hash='confirmation';}
});
addEventListener('hashchange',()=>{render();window.scrollTo(0,0);view.focus({preventScroll:true});});
render();
