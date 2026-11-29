/* Lumé store: catalogue, bag, shared chrome. Plain script, loaded on every page. */
const PRODUCTS = [
  { id:'rose', name:'Rose Hydrating Serum', cat:'Serums', size:'30 ml', price:34, bg:'#f0d6d5', ink:'#5b2b31', img:'img/bottle-rose.webp',
    short:'Rose water and hyaluronic acid for soft, plumped skin.', skin:'Dry or tight skin',
    ingredients:['Rose water','Hyaluronic acid, two weights','Glycerin','Panthenol (B5)'],
    how:'Press 3–4 drops into damp skin, morning and night, before moisturiser.' },
  { id:'aloe', name:'Aloe Calming Serum', cat:'Serums', size:'30 ml', price:32, bg:'#c8dfcf', ink:'#1f4532', img:'img/bottle-aloe.webp',
    short:'Cold-pressed aloe to soothe redness and settle irritation.', skin:'Sensitive or reactive skin',
    ingredients:['Cold-pressed aloe vera','Centella asiatica','Allantoin','Oat extract'],
    how:'Smooth 3 drops over clean skin. Works well after shaving or sun.' },
  { id:'vitc', name:'Vitamin C Glow Serum', cat:'Serums', size:'30 ml', price:38, bg:'#fed9ac', ink:'#6b3a0e', img:'img/bottle-vitc.webp',
    short:'15% vitamin C to brighten dull tone and fade dark spots.', skin:'Dull or uneven tone',
    ingredients:['15% ascorbyl glucoside','Orange peel extract','Ferulic acid','Vitamin E'],
    how:'Use 3 drops in the morning, then always follow with SPF.' },
  { id:'cucumber', name:'Cucumber Fresh Toner', cat:'Toners', size:'200 ml', price:26, bg:'#c5ceb9', ink:'#2c3a22', img:'img/bottle-cucumber.webp',
    short:'Cucumber extract to cool, refresh and prep skin.', skin:'Every skin type',
    ingredients:['Cucumber extract','Witch hazel, alcohol-free','Green tea','Betaine'],
    how:'Sweep over the face with a cotton pad, or pat in with your hands, after cleansing.' },
  { id:'niacinamide', name:'Niacinamide Clarifying Serum', cat:'Serums', size:'30 ml', price:30, bg:'#e3dcef', ink:'#3f3466', img:'img/p-niacinamide.webp',
    short:'10% niacinamide and zinc to refine pores and balance oil.', skin:'Oily or blemish-prone skin',
    ingredients:['10% niacinamide','1% zinc PCA','Willow bark','Squalane'],
    how:'Apply 2–3 drops morning or night. Pairs well with the Vitamin C serum.' },
  { id:'retinol', name:'Retinol Night Serum', cat:'Serums', size:'30 ml', price:42, bg:'#c9cfdd', ink:'#1f2a44', img:'img/p-retinol.webp',
    short:'Encapsulated 0.3% retinol for smoother texture overnight.', skin:'Texture and fine lines',
    ingredients:['0.3% encapsulated retinol','Bakuchiol','Ceramides','Squalane'],
    how:'Start two nights a week, building up to nightly. Use SPF the next morning.' },
  { id:'hyaluronic', name:'Hyaluronic Water Toner', cat:'Toners', size:'200 ml', price:28, bg:'#cfe7e6', ink:'#1d4644', img:'img/p-hyaluronic.webp',
    short:'A watery toner that floods skin with layered hydration.', skin:'Dehydrated skin',
    ingredients:['Hyaluronic acid, three weights','Beta-glucan','Glacier water','Trehalose'],
    how:'Pat 2–3 layers into skin after cleansing. Skip the cotton pad.' },
  { id:'rose-clay', name:'Rose Clay Mask', cat:'Masks', size:'75 ml', price:36, bg:'#f3d3d6', ink:'#6a2e3a', img:'img/p-rose-clay.webp',
    short:'Pink kaolin draws out oil without stripping.', skin:'Congested skin',
    ingredients:['Pink kaolin clay','Rose hip oil','Rose water','Aloe vera'],
    how:'Apply a thin layer for 10 minutes, once or twice a week. Rinse with warm water.' },
  { id:'overnight', name:'Overnight Recovery Mask', cat:'Masks', size:'75 ml', price:40, bg:'#ddd3ec', ink:'#3b2d5c', img:'img/p-overnight.webp',
    short:'A cushiony sleeping mask that wakes up tired skin.', skin:'Tired or stressed skin',
    ingredients:['Lavender extract','Ceramides','Peptides','Shea butter'],
    how:'Smooth a generous layer on as the last step at night, two or three times a week.' },
  { id:'cleanser', name:'Aloe Gel Cleanser', cat:'Cleansers', size:'150 ml', price:24, bg:'#cfe6d4', ink:'#1f4532', img:'img/p-cleanser.webp',
    short:'A low-foam gel that cleans without the tight feeling.', skin:'Every skin type',
    ingredients:['Aloe vera','Coco glucoside','Cucumber extract','Glycerin'],
    how:'Massage one pump onto damp skin for 30 seconds, then rinse.' },
  { id:'spf', name:'Daily SPF 50 Fluid', cat:'Body & Sun', size:'50 ml', price:32, bg:'#f6ebb9', ink:'#5c4a0c', img:'img/p-spf.webp',
    short:'Weightless broad-spectrum SPF 50 with no white cast.', skin:'Every skin type',
    ingredients:['Broad-spectrum UVA/UVB filters','Niacinamide','Vitamin E','Green tea'],
    how:'Apply two finger-lengths as the last morning step. Reapply every 2 hours in sun.' },
  { id:'shea', name:'Whipped Shea Body Butter', cat:'Body & Sun', size:'200 ml', price:29, bg:'#ead9c2', ink:'#5a4026', img:'img/p-shea.webp',
    short:'Whipped raw shea that melts in and stays soft all day.', skin:'Dry body skin',
    ingredients:['Raw shea butter','Cocoa butter','Jojoba oil','Vanilla'],
    how:'Warm a scoop between your palms and press onto damp skin after showering.' },
  { id:'eye', name:'Brightening Eye Cream', cat:'Eyes & Lips', size:'15 ml', price:38, bg:'#f8dccb', ink:'#6b3a22', img:'img/p-eye.webp',
    short:'Caffeine and peptides for puffiness and dark circles.', skin:'Tired under-eyes',
    ingredients:['5% caffeine','Peptides','Vitamin C','Hyaluronic acid'],
    how:'Tap a rice-grain amount around the orbital bone, morning and night.' },
  { id:'lip-oil', name:'Rose Lip Oil', cat:'Eyes & Lips', size:'6 ml', price:18, bg:'#f6d6dc', ink:'#6b2b3d', img:'img/p-lip-oil.webp',
    short:'A sheer pink oil that glosses and conditions.', skin:'Dry lips',
    ingredients:['Rose hip oil','Jojoba oil','Vitamin E','Rose extract'],
    how:'Swipe on bare lips or over lipstick, as often as you like.' },
];
const CATS = ['Serums','Toners','Cleansers','Masks','Body & Sun','Eyes & Lips'];
const FREE_SHIP = 60, SHIP = 5;
const byId = id => PRODUCTS.find(p => p.id === id);
const money = n => '$' + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0);

/* ---------- bag ---------- */
const Bag = {
  get(){ try { return JSON.parse(localStorage.getItem('lume.bag')) || []; } catch { return []; } },
  set(items){ localStorage.setItem('lume.bag', JSON.stringify(items)); Bag.sync(); },
  add(id, qty = 1){ const b = Bag.get(); const it = b.find(x => x.id === id); it ? it.qty += qty : b.push({ id, qty }); Bag.set(b); },
  qty(id, q){ Bag.set(Bag.get().map(x => x.id === id ? { ...x, qty: q } : x).filter(x => x.qty > 0)); },
  clear(){ Bag.set([]); },
  lines(){ return Bag.get().map(x => ({ ...x, p: byId(x.id) })).filter(x => x.p); },
  count(){ return Bag.lines().reduce((a, x) => a + x.qty, 0); },
  subtotal(){ return Bag.lines().reduce((a, x) => a + x.qty * x.p.price, 0); },
  sync(){ document.querySelectorAll('[data-bag-count]').forEach(el => el.textContent = Bag.count()); renderDrawer(); },
};
addEventListener('storage', e => e.key === 'lume.bag' && Bag.sync());

/* ---------- icons (one hand-drawn set, 1.6 stroke) ---------- */
const I = {
  bag:'<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  menu:'<path d="M4 8h16M4 16h16"/>', close:'<path d="M6 6l12 12M18 6L6 18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
  tt:'<path d="M14 3v11a3 3 0 1 1-3-3"/><path d="M14 3c.5 2.5 2.5 4.5 5 5"/>',
  x:'<path d="M4 4l16 16M20 4L4 20"/>',
  fb:'<path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>',
};
const icon = (k, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;

/* ---------- product card ---------- */
function card(p){
  return `<article class="card" style="--bg:${p.bg}">
    <a class="card-ph" href="product.html?id=${p.id}" aria-label="${p.name}"><img src="${p.img}" alt="" loading="lazy" width="600" height="600" onerror="this.closest('.card-ph').classList.add('noimg')"></a>
    <div class="card-tx">
      <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <p class="card-meta">${p.cat} · ${p.size}</p>
      <div class="card-row"><span class="card-price">${money(p.price)}</span>
      <button class="btn-sm" data-add="${p.id}">Add to bag</button></div>
    </div></article>`;
}

/* ---------- chrome ---------- */
function renderChrome(){
  const here = location.pathname.split('/').pop() || 'index.html';
  const link = (h, t) => `<a href="${h}"${here === h ? ' aria-current="page"' : ''}>${t}</a>`;
  const h = document.getElementById('site-header');
  if (h) h.innerHTML = `<a class="logo" href="index.html">Lumé</a>
    <nav class="main-nav" aria-label="Main">${link('shop.html','Shop')}${link('index.html#ingredients','Ingredients')}${link('faq.html','FAQ')}</nav>
    <div class="h-act">
      <button class="bag-btn" data-open-bag aria-label="Open bag">${icon('bag')}<span data-bag-count>0</span></button>
      <button class="menu-btn" data-open-menu aria-label="Open menu">${icon('menu')}</button>
    </div>`;
  const f = document.getElementById('site-footer');
  if (f) f.innerHTML = `<div class="ft-in">
      <div class="ft-news">
        <p class="ft-big">Skin notes, once a month.</p>
        <p class="ft-sub">Routines, new launches and early access. No spam, unsubscribe any time.</p>
        <form class="news" novalidate><label class="sr" for="news-email">Email address</label>
          <input id="news-email" type="email" name="email" placeholder="you@example.com" autocomplete="email" required>
          <button>Subscribe</button><p class="news-msg" role="status"></p></form>
      </div>
      <nav class="ft-col" aria-label="Shop"><p>Shop</p><a href="shop.html">All products</a>${CATS.slice(0,4).map(c => `<a href="shop.html?cat=${encodeURIComponent(c)}">${c}</a>`).join('')}</nav>
      <nav class="ft-col" aria-label="Help"><p>Help</p><a href="faq.html">FAQ</a><a href="faq.html#shipping">Shipping</a><a href="faq.html#returns">Returns</a><a href="checkout.html">Checkout</a></nav>
    </div>
    <div class="ft-base"><span class="logo">Lumé</span><span>Botanical skincare · © 2026</span>
      <nav class="soc" aria-label="Social">
        <a href="https://instagram.com/" target="_blank" rel="noopener" aria-label="Instagram">${icon('ig')}</a>
        <a href="https://tiktok.com/" target="_blank" rel="noopener" aria-label="TikTok">${icon('tt')}</a>
        <a href="https://x.com/" target="_blank" rel="noopener" aria-label="X">${icon('x')}</a>
        <a href="https://facebook.com/" target="_blank" rel="noopener" aria-label="Facebook">${icon('fb')}</a>
      </nav></div>`;
  document.body.insertAdjacentHTML('beforeend', `
    <dialog class="drawer" id="bag" aria-labelledby="bag-title"><div class="drawer-in">
      <div class="drawer-h"><h2 id="bag-title">Your bag</h2><button class="icon-btn" data-close aria-label="Close bag">${icon('close')}</button></div>
      <div class="drawer-body" id="bag-body"></div></div></dialog>
    <dialog class="drawer menu" id="menu" aria-label="Menu"><div class="drawer-in">
      <div class="drawer-h"><span class="logo">Lumé</span><button class="icon-btn" data-close aria-label="Close menu">${icon('close')}</button></div>
      <nav class="menu-nav"><a href="index.html">Home</a><a href="shop.html">Shop all</a>${CATS.map(c => `<a class="sub" href="shop.html?cat=${encodeURIComponent(c)}">${c}</a>`).join('')}<a href="faq.html">FAQ</a><a href="faq.html#shipping">Shipping &amp; returns</a></nav></div></dialog>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`);
}

function renderDrawer(){
  const body = document.getElementById('bag-body'); if (!body) return;
  const lines = Bag.lines();
  if (!lines.length){
    body.innerHTML = `<div class="empty"><p class="empty-t">Your bag is empty.</p><p>Start with a serum. Most people begin with Vitamin C.</p><a class="btn" href="shop.html">Browse the collection</a></div>`;
    return;
  }
  const sub = Bag.subtotal(), left = FREE_SHIP - sub;
  body.innerHTML = `<p class="ship-note">${left > 0 ? `You're ${money(left)} away from free shipping.` : 'Free shipping unlocked.'}</p>
    <div class="ship-bar"><span style="width:${Math.min(100, sub / FREE_SHIP * 100)}%"></span></div>
    <ul class="lines">${lines.map(({ p, qty }) => `<li class="line">
      <a class="line-ph" href="product.html?id=${p.id}" style="--bg:${p.bg}"><img src="${p.img}" alt="" width="80" height="80"></a>
      <div class="line-tx"><a href="product.html?id=${p.id}">${p.name}</a><span>${p.size}</span>
        <div class="stepper" role="group" aria-label="Quantity for ${p.name}">
          <button data-q="${p.id}" data-d="-1" aria-label="Decrease">${icon('minus',16)}</button><output>${qty}</output><button data-q="${p.id}" data-d="1" aria-label="Increase">${icon('plus',16)}</button></div></div>
      <span class="line-price">${money(p.price * qty)}</span></li>`).join('')}</ul>
    <div class="drawer-foot"><div class="row"><span>Subtotal</span><strong>${money(sub)}</strong></div>
      <p class="fine">Shipping and taxes calculated at checkout.</p>
      <a class="btn btn-full" href="checkout.html">Checkout</a></div>`;
}

let toastT;
function toast(msg){ const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); }
const openDlg = d => { d.showModal(); d.classList.remove('closing'); };
function closeDlg(d){ if (!d.open) return; d.classList.add('closing'); setTimeout(() => { d.close(); d.classList.remove('closing'); }, 260); }

document.addEventListener('click', e => {
  const t = e.target;
  const add = t.closest('[data-add]');
  if (add){ const p = byId(add.dataset.add); const q = +(add.dataset.qty || 1); Bag.add(p.id, q); toast(`${p.name} added to your bag`);
    add.classList.add('added'); setTimeout(() => add.classList.remove('added'), 900); return; }
  if (t.closest('[data-open-bag]')) return openDlg(document.getElementById('bag'));
  if (t.closest('[data-open-menu]')) return openDlg(document.getElementById('menu'));
  if (t.closest('[data-close]')) return closeDlg(t.closest('dialog'));
  const q = t.closest('[data-q]'); if (q){ const it = Bag.get().find(x => x.id === q.dataset.q); Bag.qty(q.dataset.q, it.qty + +q.dataset.d); return; }
  if (t.tagName === 'DIALOG') closeDlg(t); // backdrop click
  if (t.closest('.menu-nav a')) closeDlg(document.getElementById('menu'));
});
document.addEventListener('cancel', e => { if (e.target.classList?.contains('drawer')){ e.preventDefault(); closeDlg(e.target); } }, true);
document.addEventListener('submit', e => {
  if (!e.target.classList.contains('news')) return;
  e.preventDefault(); const f = e.target, m = f.querySelector('.news-msg'), v = f.email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){ m.textContent = 'Enter a valid email, like you@example.com.'; m.dataset.err = ''; f.email.focus(); return; }
  localStorage.setItem('lume.news', v); delete m.dataset.err; m.textContent = 'Subscribed. Your first note lands next month.'; f.reset();
});

renderChrome(); Bag.sync();
