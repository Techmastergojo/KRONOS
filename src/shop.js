import { fetchStoreProducts, createStoreOrder } from './supabase.js';

/* ══════════════════════════════════════════════
   Cart State
   ══════════════════════════════════════════════ */
export const cart = {
  items: JSON.parse(localStorage.getItem('kronos_cart') || '[]'),

  add(product) {
    this.items.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image_url || ''
    });
    this.persist();
  },

  remove(index) {
    this.items.splice(index, 1);
    this.persist();
  },

  clear() {
    this.items = [];
    this.persist();
  },

  get total() {
    return this.items.reduce((s, i) => s + i.price, 0);
  },

  persist() {
    localStorage.setItem('kronos_cart', JSON.stringify(this.items));
    updateCartUI();
  }
};

/* ══════════════════════════════════════════════
   Cart UI
   ══════════════════════════════════════════════ */
export function updateCartUI() {
  // Badge
  const badge = document.getElementById('cart-count');
  if (badge) badge.textContent = cart.items.length;

  // Drawer items
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  if (!container) return;

  if (cart.items.length === 0) {
    container.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
  } else {
    container.innerHTML = cart.items.map((item, i) => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price.toLocaleString(undefined, {minimumFractionDigits:2})}</div>
          <button class="cart-item-remove" data-idx="${i}">Remove</button>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', e => {
        cart.remove(+e.target.dataset.idx);
      });
    });
  }

  if (totalEl) {
    totalEl.textContent = `$${cart.total.toLocaleString(undefined, {minimumFractionDigits:2})}`;
  }
}

function openDrawer()  { document.getElementById('cart-drawer')?.classList.add('open'); updateCartUI(); }
function closeDrawer() { document.getElementById('cart-drawer')?.classList.remove('open'); }

export function initCartDrawer() {
  document.getElementById('cart-toggle')?.addEventListener('click', openDrawer);
  document.getElementById('cart-close')?.addEventListener('click', closeDrawer);
  document.querySelector('.drawer-overlay')?.addEventListener('click', closeDrawer);
  document.getElementById('checkout-btn')?.addEventListener('click', checkout);
  updateCartUI();
}

async function checkout() {
  if (cart.items.length === 0) return alert('Your cart is empty.');
  const name = prompt('Full name:');
  if (!name) return;
  const email = prompt('Email address:');
  if (!email) return;
  const address = prompt('Shipping address:');
  if (!address) return;

  const { data, error } = await createStoreOrder({
    customer_name: name,
    customer_email: email,
    shipping_address: address,
    total_amount: cart.total,
    items: cart.items
  });

  if (error) return alert('Something went wrong. Please try again.');
  alert(`Order confirmed! Your order ID is ${data.id.slice(0,8).toUpperCase()}`);
  cart.clear();
  closeDrawer();
}

/* ══════════════════════════════════════════════
   Page Renderers
   ══════════════════════════════════════════════ */
let cachedProducts = null;

async function getProducts() {
  if (cachedProducts) return cachedProducts;
  const { data } = await fetchStoreProducts();
  cachedProducts = data;
  return data;
}

/* ── Home Page ─────────────────────────────── */
export async function renderHome(el) {
  const products = await getProducts();
  const featured = products.slice(0, 3);

  el.innerHTML = `
    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg" style="background-image:url('https://images.unsplash.com/photo-1509941943102-10c232535736?w=1400&q=80')"></div>
      <div class="hero-content">
        <p class="hero-label">New Collection 2026</p>
        <h1 class="hero-title">Time, Engineered to Perfection</h1>
        <p class="hero-subtitle">Handcrafted mechanical chronographs forged from the finest materials. Each timepiece tells a story of precision.</p>
        <div class="hero-actions">
          <a href="#/collection" class="btn-primary">Shop Collection</a>
          <a href="#/collection" class="btn-outline">View All Watches</a>
        </div>
      </div>
    </section>

    <!-- Gold Divider -->
    <div class="gold-divider reveal"><span></span></div>

    <!-- Featured -->
    <section class="section reveal">
      <div class="section-header">
        <p class="section-label">Curated Selection</p>
        <h2 class="section-title">Featured Timepieces</h2>
        <p class="section-subtitle">Our most coveted mechanical creations, selected for the discerning collector.</p>
      </div>
      <div class="product-grid stagger" id="featured-grid">
        ${featured.map(p => productCardHTML(p)).join('')}
      </div>
    </section>

    <!-- Story Banner -->
    <section class="story-banner reveal">
      <div class="story-bg" style="background-image:url('https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=1400&q=80')"></div>
      <div class="story-ornament story-ornament--left"></div>
      <div class="story-ornament story-ornament--right"></div>
      <div class="story-inner">
        <p class="section-label">Our Philosophy</p>
        <h2 class="section-title">The Art of Mechanical Time</h2>
        <p>Every KRONOS timepiece is assembled by hand in our atelier, where master watchmakers bring together hundreds of components into a single, beating heart of precision. No batteries. No shortcuts. Just pure mechanical artistry.</p>
        <a href="#/collection" class="btn-outline">Explore the Collection</a>
      </div>
    </section>

    <!-- Gold Divider -->
    <div class="gold-divider reveal"><span></span></div>

    <!-- Features -->
    <section class="section reveal">
      <div class="section-header">
        <p class="section-label">Why KRONOS</p>
        <h2 class="section-title">Built Different</h2>
        <p class="section-subtitle">Every detail, from warranty to movement, is designed around the collector.</p>
      </div>
      <div class="features-row stagger">
        <div class="feature-card reveal">
          <div class="feature-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h3 class="feature-title">5-Year Warranty</h3>
          <p class="feature-desc">Every timepiece is backed by our comprehensive warranty covering movement and materials.</p>
          <div class="feature-shimmer"></div>
        </div>
        <div class="feature-card reveal">
          <div class="feature-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
          </div>
          <h3 class="feature-title">Free Shipping</h3>
          <p class="feature-desc">Complimentary insured shipping worldwide on all orders over $500.</p>
          <div class="feature-shimmer"></div>
        </div>
        <div class="feature-card reveal">
          <div class="feature-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <h3 class="feature-title">Swiss Movement</h3>
          <p class="feature-desc">In-house calibres designed and assembled in our manufacture, tested to chronometer standards.</p>
          <div class="feature-shimmer"></div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="newsletter-wrap reveal">
      <div class="newsletter-glow"></div>
      <div class="newsletter">
        <p class="section-label">Stay Informed</p>
        <h2 class="section-title">Join the Inner Circle</h2>
        <p class="section-subtitle">Be the first to know about new releases and exclusive offers.</p>
        <form class="newsletter-form" onsubmit="event.preventDefault(); this.querySelector('input').value=''; alert('Thank you for subscribing!');">
          <input type="email" class="newsletter-input" placeholder="Your email address" required>
          <button type="submit" class="btn-primary btn-sm">Subscribe</button>
        </form>
      </div>
    </section>
  `;

  bindProductCards(el);
}

/* ── Collection Page ───────────────────────── */
export async function renderCollection(el) {
  const products = await getProducts();

  el.innerHTML = `
    <section class="section">
      <div class="section-header">
        <p class="section-label">The Collection</p>
        <h2 class="section-title">All Timepieces</h2>
        <p class="section-subtitle">Explore our complete range of handcrafted mechanical watches.</p>
      </div>
      <div class="product-grid stagger" id="collection-grid">
        ${products.map(p => productCardHTML(p)).join('')}
      </div>
    </section>
  `;

  bindProductCards(el);
}

/* ── Product Detail Page ───────────────────── */
export async function renderProductDetail(el, params) {
  const products = await getProducts();
  const product = products.find(p => p.slug === params.slug);

  if (!product) {
    el.innerHTML = `<section class="section"><h2 class="section-title">Product not found</h2><p><a href="#/collection" style="color:var(--gold)">Back to collection</a></p></section>`;
    return;
  }

  el.innerHTML = `
    <section class="section">
      <div class="product-detail">
        <img class="product-detail-img" src="${product.image_url}" alt="${product.name}" loading="lazy">
        <div class="product-detail-info">
          <p class="product-detail-category">${product.category}</p>
          <h1 class="product-detail-name">${product.name}</h1>
          <p class="product-detail-price">$${product.price.toLocaleString(undefined, {minimumFractionDigits:2})}</p>
          <p class="product-detail-desc">${product.description}</p>
          <div class="spec-list">
            ${Object.entries(product.specs).map(([k, v]) => `
              <div class="spec-item">
                <div class="spec-item-label">${k.replace(/_/g, ' ')}</div>
                <div class="spec-item-value">${v}</div>
              </div>
            `).join('')}
          </div>
          <button class="btn-primary btn-full add-to-cart-detail" data-slug="${product.slug}">Add to Cart</button>
        </div>
      </div>
    </section>
  `;

  el.querySelector('.add-to-cart-detail')?.addEventListener('click', () => {
    cart.add(product);
    openDrawer();
  });
}

/* ── Product Card HTML ─────────────────────── */
function productCardHTML(p) {
  return `
    <div class="product-card fade-up">
      <a href="#/product/${p.slug}" class="product-card-img-wrap">
        <img class="product-card-img" src="${p.image_url}" alt="${p.name}" loading="lazy">
      </a>
      <div class="product-card-body">
        <p class="product-card-category">${p.category}</p>
        <h3 class="product-card-name">${p.name}</h3>
        <p class="product-card-desc">${p.description}</p>
        <div class="product-card-foot">
          <span class="product-card-price">$${p.price.toLocaleString(undefined, {minimumFractionDigits:2})}</span>
          <button class="btn-outline btn-sm add-to-cart-btn" data-slug="${p.slug}">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
}

function bindProductCards(el) {
  el.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const slug = btn.dataset.slug;
      const products = await getProducts();
      const product = products.find(p => p.slug === slug);
      if (product) {
        cart.add(product);
        openDrawer();
      }
    });
  });
}
