/* =====================================================
   MarsCoffee — Café Online Store  |  script.js
   ===================================================== */

// =====================================================
// 1. PRODUCT DATA  (with real Unsplash photo URLs)
// =====================================================
const products = [

  /* -------- COFFEE -------- */
  {
    id: 1, category: 'coffee', catLabel: 'Coffee',
    name: 'Espresso Classico',
    photo: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80&fit=crop',
    badge: 'popular', badgeLabel: '🔥 Populer',
    price: 28000, oldPrice: null, rating: 4.9, reviews: 1240,
    desc: 'Espresso murni dengan crema tebal dan aroma kopi Arabika pilihan dari Aceh Gayo. Diseduh fresh setiap saat untuk pengalaman kopi terbaik Anda.'
  },
  {
    id: 2, category: 'coffee', catLabel: 'Coffee',
    name: 'Caramel Latte',
    photo: 'https://images.unsplash.com/photo-1485808191679-5f86510bd9d4?w=600&q=80&fit=crop',
    badge: 'new', badgeLabel: '✨ Baru',
    price: 42000, oldPrice: null, rating: 4.8, reviews: 875,
    desc: 'Paduan sempurna espresso double shot dengan susu oat creamy dan saus karamel homemade. Manis, lembut, dan memanjakan.'
  },
  {
    id: 3, category: 'coffee', catLabel: 'Coffee',
    name: 'Matcha Latte',
    photo: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&q=80&fit=crop',
    badge: null, badgeLabel: '',
    price: 38000, oldPrice: 45000, rating: 4.7, reviews: 920,
    desc: 'Matcha ceremonial grade premium dari Uji, Jepang, dikombinasikan dengan susu almond segar. Earthy, creamy, dan menyegarkan.'
  },
  {
    id: 4, category: 'coffee', catLabel: 'Coffee',
    name: 'Cold Brew Midnight',
    photo: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80&fit=crop',
    badge: 'sale', badgeLabel: '💰 Promo',
    price: 35000, oldPrice: 48000, rating: 4.9, reviews: 2100,
    desc: 'Cold brew 20 jam dengan biji kopi Toraja dark roast. Kuat, pekat, dan menyegarkan dengan note coklat dan kayu manis.'
  },

  /* -------- MAKANAN RINGAN -------- */
  {
    id: 5, category: 'snack', catLabel: 'Makanan Ringan',
    name: 'Croissant Au Beurre',
    photo: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80&fit=crop',
    badge: 'new', badgeLabel: '✨ Baru',
    price: 32000, oldPrice: null, rating: 4.8, reviews: 540,
    desc: 'Croissant klasik Prancis dengan 27 lapisan mentega Lurpak premium. Renyah di luar, lembut di dalam. Dipanggang fresh setiap pagi.'
  },
  {
    id: 6, category: 'snack', catLabel: 'Makanan Ringan',
    name: 'Cheese Toast',
    photo: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80&fit=crop',
    badge: null, badgeLabel: '',
    price: 25000, oldPrice: null, rating: 4.6, reviews: 380,
    desc: 'Roti sourdough premium dipanggang dengan perpaduan mozzarella, cheddar, dan parmesan. Lumer sempurna dengan taburan herb segar.'
  },
  {
    id: 7, category: 'snack', catLabel: 'Makanan Ringan',
    name: 'Mixed Nuts Bowl',
    photo: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&q=80&fit=crop',
    badge: 'popular', badgeLabel: '🔥 Populer',
    price: 29000, oldPrice: null, rating: 4.5, reviews: 290,
    desc: 'Campuran kacang premium panggang — almond, cashew, walnut, dan pistachio dengan bumbu rosemary dan garam Himalaya.'
  },
  {
    id: 8, category: 'snack', catLabel: 'Makanan Ringan',
    name: 'Banana Bread Slice',
    photo: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&q=80&fit=crop',
    badge: 'sale', badgeLabel: '💰 Promo',
    price: 22000, oldPrice: 30000, rating: 4.7, reviews: 610,
    desc: 'Banana bread homemade dengan pisang Raja yang matang sempurna, walnut, dan cikal coklat. Lembut, moist, dan aromanya menggoda.'
  },

  /* -------- MAKANAN BERAT -------- */
  {
    id: 9, category: 'main', catLabel: 'Makanan Berat',
    name: 'Eggs Benedict',
    photo: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600&q=80&fit=crop',
    badge: 'popular', badgeLabel: '🔥 Populer',
    price: 75000, oldPrice: null, rating: 4.9, reviews: 1890,
    desc: 'Telur poached di atas English muffin panggang dengan smoked beef dan saus hollandaise klasik. Sarapan mewah di café kesayangan Anda.'
  },
  {
    id: 10, category: 'main', catLabel: 'Makanan Berat',
    name: 'Nasi Goreng Café',
    photo: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80&fit=crop',
    badge: 'new', badgeLabel: '✨ Baru',
    price: 62000, oldPrice: null, rating: 4.8, reviews: 750,
    desc: 'Nasi goreng khas café dengan beras premium, ayam panggang, telur mata sapi, acar segar, dan kerupuk renyah. Cita rasa autentik Nusantara.'
  },
  {
    id: 11, category: 'main', catLabel: 'Makanan Berat',
    name: 'Pasta Carbonara',
    photo: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80&fit=crop',
    badge: null, badgeLabel: '',
    price: 85000, oldPrice: 100000, rating: 4.7, reviews: 430,
    desc: 'Fettuccine al dente dengan saus carbonara creamy autentik — telur, parmesan, guanciale, dan lada hitam kasar. Rezeki Italia di meja Anda.'
  },
  {
    id: 12, category: 'main', catLabel: 'Makanan Berat',
    name: 'Grilled Chicken Bowl',
    photo: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80&fit=crop',
    badge: 'sale', badgeLabel: '💰 Promo',
    price: 68000, oldPrice: 85000, rating: 4.6, reviews: 560,
    desc: 'Dada ayam free-range dipanggang dengan rempah Mediterranean, disajikan di atas nasi merah dengan hummus, salad segar, dan tahini dressing.'
  },

  /* -------- DESSERT -------- */
  {
    id: 13, category: 'dessert', catLabel: 'Dessert',
    name: 'Tiramisu Classic',
    photo: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80&fit=crop',
    badge: 'popular', badgeLabel: '🔥 Populer',
    price: 48000, oldPrice: null, rating: 4.9, reviews: 2340,
    desc: 'Tiramisu otentik dengan ladyfinger yang direndam espresso kuat, lapisan mascarpone lembut, dan taburan kokoa premium Valrhona.'
  },
  {
    id: 14, category: 'dessert', catLabel: 'Dessert',
    name: 'Crème Brûlée',
    photo: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=600&q=80&fit=crop',
    badge: 'new', badgeLabel: '✨ Baru',
    price: 52000, oldPrice: null, rating: 4.8, reviews: 380,
    desc: 'Custard vanilla Madagascar yang creamy dengan kulit karamel tipis yang di-brulee sempurna. Dessert klasik Prancis yang tak lekang waktu.'
  },
  {
    id: 15, category: 'dessert', catLabel: 'Dessert',
    name: 'Lava Cake Coklat',
    photo: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&q=80&fit=crop',
    badge: 'sale', badgeLabel: '💰 Promo',
    price: 42000, oldPrice: 55000, rating: 4.9, reviews: 1650,
    desc: 'Molten lava cake dark chocolate dengan pusat coklat cair yang mengalir saat dipotong. Disajikan hangat dengan es krim vanila artisan.'
  },
  {
    id: 16, category: 'dessert', catLabel: 'Dessert',
    name: 'Mango Panna Cotta',
    photo: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80&fit=crop',
    badge: null, badgeLabel: '',
    price: 38000, oldPrice: null, rating: 4.7, reviews: 490,
    desc: 'Panna cotta susu dan cream yang lembut dengan coulis mangga Harum Manis segar dan remahan shortbread butter. Segar dan elegan.'
  },
];

// =====================================================
// 2. STATE
// =====================================================
let currentCategory = 'all';
let searchQuery     = '';
let cart            = [];
let currentProduct  = null;
let currentQty      = 1;
let currentSlide    = 0;
let sliderInterval  = null;

// =====================================================
// 3. HELPERS
// =====================================================
function renderStars(r) {
  const f = Math.floor(r), h = r % 1 >= .5 ? 1 : 0, e = 5 - f - h;
  return '★'.repeat(f) + (h ? '½' : '') + '☆'.repeat(e);
}
function formatPrice(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

// =====================================================
// 4. RENDER PRODUCTS
// =====================================================
function renderProducts() {
  const grid     = document.getElementById('productGrid');
  const empty    = document.getElementById('emptyState');
  const countEl  = document.getElementById('productCount');
  const titleEl  = document.getElementById('sectionTitle');

  const filtered = products.filter(p => {
    const matchCat    = currentCategory === 'all' || p.category === currentCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.catLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const titles = { all:'Semua Produk', coffee:'Coffee', snack:'Makanan Ringan', main:'Makanan Berat', dessert:'Dessert' };
  titleEl.textContent = searchQuery ? `Hasil: "${searchQuery}"` : titles[currentCategory];
  countEl.textContent = `${filtered.length} produk`;

  if (!filtered.length) { grid.innerHTML = ''; empty.style.display = 'block'; return; }
  empty.style.display = 'none';

  grid.innerHTML = filtered.map((p, i) => `
    <div class="product-card" onclick="openModal(${p.id})" style="animation-delay:${i * .06}s">
      <div class="card-img-wrap">
        <img class="card-photo"
             src="${p.photo}"
             alt="${p.name}"
             loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=60&fit=crop'" />
        ${p.badge ? `<span class="card-badge badge-${p.badge}">${p.badgeLabel}</span>` : ''}
      </div>
      <div class="card-body">
        <p class="card-cat">${p.catLabel}</p>
        <h3 class="card-name">${p.name}</h3>
        <div class="card-rating">
          <span class="stars">${renderStars(p.rating)}</span>
          <span class="rating-num">${p.rating} (${p.reviews.toLocaleString('id-ID')})</span>
        </div>
        <div class="card-footer">
          <div>
            <span class="card-price">${formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="card-price-old">${formatPrice(p.oldPrice)}</span>` : ''}
          </div>
          <button class="card-detail-btn" onclick="event.stopPropagation();openModal(${p.id})">Detail</button>
        </div>
      </div>
    </div>
  `).join('');
}

// =====================================================
// 5. CATEGORY FILTER
// =====================================================
function filterCategory(cat, btn) {
  currentCategory = cat;
  searchQuery = '';
  document.getElementById('searchInput').value = '';
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderProducts();
  document.querySelector('.products-section').scrollIntoView({ behavior:'smooth', block:'start' });
}

// =====================================================
// 6. SEARCH
// =====================================================
function handleSearch() {
  searchQuery = document.getElementById('searchInput').value.trim();
  currentCategory = 'all';
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.cat-btn').classList.add('active');
  renderProducts();
  document.querySelector('.products-section').scrollIntoView({ behavior:'smooth' });
}
document.getElementById('searchInput').addEventListener('input', function () {
  searchQuery = this.value.trim(); renderProducts();
});
document.getElementById('searchInput').addEventListener('keypress', e => { if (e.key === 'Enter') handleSearch(); });

// =====================================================
// 7. MODAL
// =====================================================
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  currentProduct = p; currentQty = 1;

  /* Populate photo */
  const photoEl = document.getElementById('modalPhoto');
  photoEl.src = p.photo;
  photoEl.alt = p.name;
  photoEl.onerror = () => { photoEl.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=70&fit=crop'; };

  document.getElementById('modalCat').textContent   = p.catLabel;
  document.getElementById('modalTitle').textContent  = p.name;
  document.getElementById('modalRating').innerHTML   =
    `<span class="stars">${renderStars(p.rating)}</span><span>${p.rating} · ${p.reviews.toLocaleString('id-ID')} ulasan</span>`;
  document.getElementById('modalPrice').innerHTML    =
    p.oldPrice
      ? `${formatPrice(p.price)} <span style="font-size:.9rem;color:var(--text-light);text-decoration:line-through;font-weight:400">${formatPrice(p.oldPrice)}</span>`
      : formatPrice(p.price);
  document.getElementById('modalDesc').textContent   = p.desc;
  document.getElementById('qtyDisplay').textContent  = 1;

  const badgeEl = document.getElementById('modalBadge');
  if (p.badge) { badgeEl.textContent = p.badgeLabel; badgeEl.className = `modal-badge badge-${p.badge}`; badgeEl.style.display = 'block'; }
  else { badgeEl.style.display = 'none'; }

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(event, force = false) {
  if (force || (event && event.target === document.getElementById('modalOverlay'))) {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
    currentProduct = null;
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal(null, true);
    if (document.getElementById('cartDrawer').classList.contains('open')) toggleCart();
  }
});

function changeQty(d) {
  currentQty = Math.max(1, currentQty + d);
  document.getElementById('qtyDisplay').textContent = currentQty;
}

// =====================================================
// 8. CART
// =====================================================
function addToCartFromModal() {
  if (!currentProduct) return;
  addToCart(currentProduct, currentQty);
  closeModal(null, true);
}

function addToCart(product, qty = 1) {
  const ex = cart.find(i => i.id === product.id);
  if (ex) ex.qty += qty;
  else cart.push({ ...product, qty });
  updateCartUI();
  showToast(`✅ ${product.name} ditambahkan ke keranjang`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
  showToast('🗑️ Produk dihapus dari keranjang');
}

function updateCartUI() {
  const itemsEl  = document.getElementById('cartItems');
  const footer   = document.getElementById('cartFooter');
  const countEl  = document.getElementById('cartCount');

  const total = cart.reduce((s, i) => s + i.qty, 0);
  countEl.textContent = total;

  if (!cart.length) {
    itemsEl.innerHTML = `<div class="cart-empty"><span>🛒</span><p>Keranjang masih kosong</p></div>`;
    footer.style.display = 'none';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        <img src="${item.photo}" alt="${item.name}"
             onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&q=60&fit=crop'" />
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <div class="cart-item-qty">× ${item.qty}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');

  const priceTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = formatPrice(priceTotal);
  footer.style.display = 'flex';
}

function toggleCart() {
  const d = document.getElementById('cartDrawer');
  const o = document.getElementById('cartOverlay');
  const open = d.classList.contains('open');
  if (open) { d.classList.remove('open'); o.classList.remove('open'); document.body.style.overflow = ''; }
  else       { d.classList.add('open');    o.classList.add('open');    document.body.style.overflow = 'hidden'; }
}

function buyNow() {
  if (!currentProduct) return;
  addToCart(currentProduct, currentQty);
  closeModal(null, true);
  setTimeout(toggleCart, 400);
}

function checkout() {
  if (!cart.length) return;
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  showToast(`🎉 Pesanan ${formatPrice(total)} sedang diproses!`);
  cart = []; updateCartUI(); toggleCart();
}

// =====================================================
// 9. TOAST
// =====================================================
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

// =====================================================
// 10. SLIDER
// =====================================================
const SLIDE_COUNT = 3;

function buildDots() {
  const c = document.getElementById('sliderDots');
  c.innerHTML = '';
  for (let i = 0; i < SLIDE_COUNT; i++) {
    const d = document.createElement('button');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', `Slide ${i + 1}`);
    d.onclick = () => { goToSlide(i); resetAutoSlide(); };
    c.appendChild(d);
  }
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (index + SLIDE_COUNT) % SLIDE_COUNT;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function nextSlide()  { goToSlide(currentSlide + 1); resetAutoSlide(); }
function prevSlide()  { goToSlide(currentSlide - 1); resetAutoSlide(); }
function startAuto()  { sliderInterval = setInterval(() => goToSlide(currentSlide + 1), 5000); }
function resetAutoSlide() { clearInterval(sliderInterval); startAuto(); }

// =====================================================
// 11. NAVBAR SCROLL
// =====================================================
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.boxShadow =
    window.scrollY > 20 ? '0 4px 24px rgba(30,15,8,.15)' : '0 2px 12px rgba(30,15,8,.08)';
});

// =====================================================
// 12. MOBILE MENU
// =====================================================
function toggleMobileMenu() {
  const c = document.getElementById('navCategories');
  c.style.display = c.style.display === 'none' ? 'flex' : 'none';
}

// =====================================================
// 13. INIT
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  buildDots();
  startAuto();
  renderProducts();
  // tag cat buttons with data-cat
  const map = ['all','coffee','snack','main','dessert'];
  document.querySelectorAll('.cat-btn').forEach((b, i) => b.setAttribute('data-cat', map[i] || 'all'));
});
