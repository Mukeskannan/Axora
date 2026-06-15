// ═══════════════════════════════════════════════
//  DUMMY PRODUCT DATA
//  Later: replace fetchProducts() with a real API call
//  GET /api/products → returns this same shape
// ═══════════════════════════════════════════════
const PRODUCTS = [
  {
    id: 1,
    name: "Bamboo Cutting Board Set",
    desc: "Three-piece set with juice groove and handles. Naturally antibacterial, gentle on knives.",
    price: 849,
    category: "kitchen",
    emoji: "🪵",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    material: "Moso Bamboo",
    weight: "1.2 kg"
  },
  {
    id: 2,
    name: "Bamboo Spoon & Spatula Set",
    desc: "6-piece cooking utensil set, heat-resistant up to 250°C. Smooth finish, no splinters.",
    price: 499,
    category: "kitchen",
    emoji: "🥄",
    rating: 4.6,
    reviews: 89,
    inStock: true,
    material: "Moso Bamboo",
    weight: "0.4 kg"
  },
  {
    id: 3,
    name: "Bamboo Toothbrush Pack",
    desc: "Pack of 4 charcoal-infused bristle toothbrushes. BPA-free, 100% compostable handle.",
    price: 299,
    category: "personal",
    emoji: "🪥",
    rating: 4.7,
    reviews: 210,
    inStock: true,
    material: "Bamboo + Charcoal",
    weight: "0.1 kg"
  },
  {
    id: 4,
    name: "Bamboo Shelf Rack",
    desc: "Minimalist 3-tier wall shelf. Easy mount, holds up to 8 kg per tier.",
    price: 1299,
    category: "furniture",
    emoji: "🗄️",
    rating: 4.5,
    reviews: 56,
    inStock: true,
    material: "Solid Bamboo",
    weight: "3.1 kg"
  },
  {
    id: 5,
    name: "Bamboo Plant Stand",
    desc: "Tiered display stand for indoor plants. Folds flat for storage. Holds up to 12 pots.",
    price: 1599,
    category: "decor",
    emoji: "🪴",
    rating: 4.9,
    reviews: 77,
    inStock: true,
    material: "Solid Bamboo",
    weight: "2.4 kg"
  },
  {
    id: 6,
    name: "Bamboo Soap Dish",
    desc: "Self-draining slotted soap dish. Keeps bars dry, extends soap life by 2×.",
    price: 199,
    category: "personal",
    emoji: "🛁",
    rating: 4.4,
    reviews: 143,
    inStock: false,
    material: "Bamboo",
    weight: "0.08 kg"
  },
  {
    id: 7,
    name: "Bamboo Desk Organiser",
    desc: "5-compartment desktop caddy for pens, scissors, and stationery. No glue, slot-fit construction.",
    price: 749,
    category: "decor",
    emoji: "✏️",
    rating: 4.3,
    reviews: 98,
    inStock: true,
    material: "Moso Bamboo",
    weight: "0.5 kg"
  },
  {
    id: 8,
    name: "Bamboo Dining Chair",
    desc: "Ergonomic seat with woven bamboo back. Supports up to 120 kg. Indoor / covered outdoor.",
    price: 3499,
    category: "furniture",
    emoji: "🪑",
    rating: 4.6,
    reviews: 34,
    inStock: true,
    material: "Solid Bamboo + Rattan",
    weight: "5.2 kg"
  }
];

// ── Cart state ──
let cart = JSON.parse(localStorage.getItem('axoraCart') || '[]');
let activeCategory = 'all';
let currentProducts = [...PRODUCTS];

// ── On page load ──
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(PRODUCTS);
  updateCartBadge();
  initHeader();
});

// ═══════════════════════════════════════════════
//  RENDER
// ═══════════════════════════════════════════════
function renderProducts(list) {
  const grid = document.getElementById('productGrid');
  const empty = document.getElementById('emptyState');
  const countEl = document.getElementById('resultCount');

  grid.innerHTML = '';

  if (list.length === 0) {
    empty.style.display = 'flex';
    countEl.textContent = 'No products found';
    return;
  }

  empty.style.display = 'none';
  countEl.textContent = `Showing ${list.length} product${list.length !== 1 ? 's' : ''}`;

  list.forEach(p => {
    const inCartQty = getCartQty(p.id);
    const card = document.createElement('div');
    card.className = 'product_card';
    card.setAttribute('data-id', p.id);
    card.innerHTML = `
      <span class="product_badge badge_${p.category}">${p.category}</span>
      <div class="product_img_wrap">
        <div class="product_img_placeholder">${p.emoji}</div>
        ${!p.inStock ? `<div class="out_of_stock_ribbon">Out of Stock</div>` : ''}
      </div>
      <div class="product_info">
        <div class="product_name">${p.name}</div>
        <div class="product_desc">${p.desc}</div>
        <div class="product_rating">
          ${starHTML(p.rating)}
          <span class="rating_count">(${p.reviews})</span>
        </div>
        <div class="product_price_row">
          <div class="product_price">₹${p.price.toLocaleString('en-IN')}<span class="price_unit">/item</span></div>
          <button
            class="add_to_cart_btn ${inCartQty > 0 ? 'added' : ''}"
            onclick="handleAddToCart(event, ${p.id})"
            title="${p.inStock ? 'Add to cart' : 'Out of stock'}"
            ${!p.inStock ? 'disabled style="opacity:0.4;cursor:not-allowed"' : ''}
            aria-label="Add ${p.name} to cart"
          >${inCartQty > 0 ? '✓' : '+'}</button>
        </div>
      </div>
    `;
    // Click card body (not the button) → open quick view
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.add_to_cart_btn')) openModal(p.id);
    });
    grid.appendChild(card);
  });
}

function starHTML(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  let html = '';
  for (let i = 0; i < 5; i++) {
    if (i < full)        html += '★';
    else if (i === full && half) html += '½';
    else                 html += '☆';
  }
  return `<span title="${rating}">${html}</span> <span style="color:#555;font-size:12px">${rating}</span>`;
}

// ═══════════════════════════════════════════════
//  FILTER + SORT
// ═══════════════════════════════════════════════
function setCategory(btn) {
  document.querySelectorAll('.filter_btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeCategory = btn.dataset.cat;
  filterProducts();
}

function filterProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  const sort  = document.getElementById('sortSelect').value;

  let result = PRODUCTS.filter(p => {
    const matchCat   = activeCategory === 'all' || p.category === activeCategory;
    const matchQuery = p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  if (sort === 'price_asc')  result.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
  if (sort === 'name_asc')   result.sort((a, b) => a.name.localeCompare(b.name));

  currentProducts = result;
  renderProducts(result);
}

function resetFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('sortSelect').value = 'default';
  document.querySelectorAll('.filter_btn').forEach(b => b.classList.remove('active'));
  document.querySelector('[data-cat="all"]').classList.add('active');
  activeCategory = 'all';
  renderProducts(PRODUCTS);
}

// ═══════════════════════════════════════════════
//  CART
// ═══════════════════════════════════════════════
function handleAddToCart(event, productId) {
  event.stopPropagation();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product || !product.inStock) return;

  addToCart(productId);

  // Update button look
  const btn = event.currentTarget;
  btn.textContent = '✓';
  btn.classList.add('added');

  showToast(`${product.name} added to cart 🛒`);
}

function addToCart(productId) {
  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  localStorage.setItem('axoraCart', JSON.stringify(cart));
  updateCartBadge();
}

function getCartQty(productId) {
  const item = cart.find(c => c.id === productId);
  return item ? item.qty : 0;
}

function updateCartBadge() {
  const total = cart.reduce((sum, c) => sum + c.qty, 0);
  const badge = document.getElementById('cartCount');
  badge.textContent = total;
  badge.classList.toggle('visible', total > 0);
}

function goToCart() {
  // TODO: link to cart page when built
  showToast('Cart page coming soon!');
}

// ═══════════════════════════════════════════════
//  QUICK-VIEW MODAL
// ═══════════════════════════════════════════════
function openModal(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  const inCart = getCartQty(p.id) > 0;
  document.getElementById('modalBody').innerHTML = `
    <div class="modal_img_wrap">${p.emoji}</div>
    <div class="modal_details">
      <h2>${p.name}</h2>
      <p class="modal_desc">${p.desc}</p>
      <div class="modal_meta">
        <div class="modal_meta_item"><strong>Material</strong>${p.material}</div>
        <div class="modal_meta_item"><strong>Weight</strong>${p.weight}</div>
        <div class="modal_meta_item"><strong>Rating</strong>${p.rating} ★ (${p.reviews} reviews)</div>
        <div class="modal_meta_item"><strong>Category</strong>${p.category}</div>
      </div>
      <div class="modal_price_row">
        <div class="modal_price">₹${p.price.toLocaleString('en-IN')}</div>
        ${p.inStock
          ? `<button class="modal_add_btn" onclick="modalAddToCart(${p.id}, this)">${inCart ? '✓ Added' : 'Add to Cart'}</button>`
          : `<button class="modal_add_btn" disabled style="opacity:0.4;cursor:not-allowed">Out of Stock</button>`
        }
      </div>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function modalAddToCart(productId, btn) {
  addToCart(productId);
  btn.textContent = '✓ Added';
  btn.style.background = 'rgb(45, 160, 100)';
  // Also update the card on the grid
  const card = document.querySelector(`.product_card[data-id="${productId}"] .add_to_cart_btn`);
  if (card) { card.textContent = '✓'; card.classList.add('added'); }
  const p = PRODUCTS.find(x => x.id === productId);
  showToast(`${p.name} added to cart 🛒`);
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ═══════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ═══════════════════════════════════════════════
//  HEADER (same logic as home.js)
// ═══════════════════════════════════════════════
function initHeader() {
  const humburMenu    = document.getElementById('humburMenus');
  const navTabs       = document.querySelector('.navTabs');
  const subslogan2    = document.getElementById('subslogan2');
  const slogan        = document.getElementById('slogan');
  const profile       = document.getElementById('profile');
  const profileDetails = document.querySelector('.profile_details');
  const rightArrow    = document.getElementById('right_arrow');
  let navOpen = false;

  humburMenu.addEventListener('click', () => {
    navOpen = !navOpen;
    navTabs.classList.toggle('navActive', navOpen);
    subslogan2.style.opacity = navOpen ? 1 : 0;
    slogan.classList.toggle('slogan_move', navOpen);
  });

  profile.addEventListener('click', () => profileDetails.classList.add('profile-page'));
  rightArrow.addEventListener('click', () => profileDetails.classList.remove('profile-page'));

  document.addEventListener('click', (e) => {
    if (
      profileDetails.classList.contains('profile-page') &&
      !profileDetails.contains(e.target) &&
      e.target !== profile
    ) {
      profileDetails.classList.remove('profile-page');
    }
  });
}

// ── Auth stub ──
function logout() {
  localStorage.removeItem('axoraCart');
  window.location.href = '../login/login.html';
}