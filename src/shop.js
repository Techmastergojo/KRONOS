import { fetchStoreProducts, createStoreOrder } from './supabase.js';
import { renderWatchPreview } from './customizer.js';

export async function initShop(container) {
  const { data: products, error } = await fetchStoreProducts();

  if (error || !products) {
    container.innerHTML = `<div class="empty-message">[ ERROR: FAILED TO DOWNLOAD TELEMETRY CATALOG ]</div>`;
    return;
  }

  container.innerHTML = products.map(prod => {
    // Determine preview settings based on watch slug
    let dial = 'stealth-mono', strap = 'matte-titanium', hands = 'brushed-chrome', bezel = 'steel-bezel';
    if (prod.slug === 'kronos-apex-titan') {
      dial = 'carbon-grid';
      strap = 'steel-mesh';
      hands = 'cyber-orange';
      bezel = 'steel-bezel';
    } else if (prod.slug === 'kronos-void-stealth') {
      dial = 'brass-openheart';
      strap = 'matte-titanium';
      hands = 'brushed-chrome';
      bezel = 'carbon-bezel';
    } else if (prod.slug === 'kronos-bronze-vulcan') {
      dial = 'brass-openheart';
      strap = 'vulcanized-orange';
      hands = 'cyber-orange';
      bezel = 'gold-bezel';
    }

    return `
      <div class="bento-item-product product-card">
        <div class="product-svg-frame">
          ${renderWatchPreview(dial, strap, hands, bezel)}
        </div>
        <div class="product-info-block">
          <div class="meta-row">
            <span class="category">${prod.category.toUpperCase()}</span>
            <span class="specs-pill">${prod.specs.materials.toUpperCase()}</span>
          </div>
          <h3 class="product-title">${prod.name}</h3>
          <p class="product-desc">${prod.description}</p>
          <div class="buy-action-row">
            <span class="price">$${prod.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            <button class="buy-btn-heavy" data-id="${prod.id}" data-name="${prod.name}" data-price="${prod.price}">
              INITIATE PURCHASE
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Bind catalog purchase listeners
  container.querySelectorAll('.buy-btn-heavy').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      const name = e.target.getAttribute('data-name');
      const price = parseFloat(e.target.getAttribute('data-price'));

      window.kronosCart.push({ id, name, price });
      localStorage.setItem('kronos_cart', JSON.stringify(window.kronosCart));
      window.updateCartIndicator();

      // Open Cart Drawer
      const cartDrawer = document.getElementById('cart-drawer');
      if (cartDrawer) {
        cartDrawer.classList.add('open-cart');
      }
      window.dispatchEvent(new CustomEvent('cart-items-updated'));
    });
  });
}

// Render dynamic cart drawer listing
export function renderCartItems() {
  const container = document.getElementById('cart-items-container');
  const totalVal = document.getElementById('cart-total');
  if (!container || !totalVal) return;

  if (window.kronosCart.length === 0) {
    container.innerHTML = `<div class="empty-cart-message">[ CART VACANT // TELEMETRY STANDBY ]</div>`;
    totalVal.innerText = '$0.00';
    return;
  }

  let total = 0;
  container.innerHTML = window.kronosCart.map((item, idx) => {
    total += item.price;
    return `
      <div class="cart-item-row">
        <div class="item-details">
          <h4>${item.name}</h4>
          <span class="price">$${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        </div>
        <button class="remove-cart-item" data-idx="${idx}">REMOVE</button>
      </div>
    `;
  }).join('');

  totalVal.innerText = `$${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}`;

  // Bind remove items listeners
  container.querySelectorAll('.remove-cart-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.target.getAttribute('data-idx'));
      window.kronosCart.splice(idx, 1);
      localStorage.setItem('kronos_cart', JSON.stringify(window.kronosCart));
      window.updateCartIndicator();
      renderCartItems();
    });
  });
}

// Checkout integration
async function executeOrderCheckout() {
  if (window.kronosCart.length === 0) {
    alert("CART VACANT. CANNOT INITIATE TRANSACTION.");
    return;
  }

  const name = prompt("ENTER FULL NAME FOR SHIPPING TELEMETRY:");
  if (!name) return;
  const email = prompt("ENTER REGISTERED EMAIL ADDRESS:");
  if (!email) return;
  const address = prompt("ENTER SHIPPING ADDRESS DESTINATION:");
  if (!address) return;

  const totalAmount = window.kronosCart.reduce((sum, item) => sum + item.price, 0);

  const orderData = {
    customer_name: name,
    customer_email: email,
    shipping_address: address,
    total_amount: totalAmount,
    items: window.kronosCart
  };

  const { data, error } = await createStoreOrder(orderData);

  if (error) {
    alert("TRANSACTION TERMINATED. DATABASE COMMS FAILED.");
    return;
  }

  alert(`TRANSACTION APPROVED // KRONOS CORE SYSTEM GRANTED // ORDER ID: ${data.id.slice(0, 8).toUpperCase()}`);
  
  // Clear cart
  window.kronosCart = [];
  localStorage.setItem('kronos_cart', JSON.stringify([]));
  window.updateCartIndicator();
  renderCartItems();

  // Close drawer
  const cartDrawer = document.getElementById('cart-drawer');
  if (cartDrawer) {
    cartDrawer.classList.remove('open-cart');
  }
}

// Bind mount and global drawers listeners
window.addEventListener('shop-view-mounted', () => {
  const el = document.getElementById('product-grid');
  if (el) initShop(el);
});

window.addEventListener('cart-items-updated', () => {
  renderCartItems();
});

// Setup cart trigger click events
document.addEventListener('DOMContentLoaded', () => {
  const trigger = document.getElementById('cart-trigger');
  const close = document.getElementById('close-cart');
  const cartDrawer = document.getElementById('cart-drawer');
  const overlay = document.querySelector('.cart-drawer-overlay');
  const checkoutBtn = document.getElementById('checkout-btn');

  if (trigger && cartDrawer) {
    trigger.addEventListener('click', () => {
      cartDrawer.classList.add('open-cart');
      renderCartItems();
    });
  }

  if (close && cartDrawer) {
    close.addEventListener('click', () => {
      cartDrawer.classList.remove('open-cart');
    });
  }

  if (overlay && cartDrawer) {
    overlay.addEventListener('click', () => {
      cartDrawer.classList.remove('open-cart');
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      executeOrderCheckout();
    });
  }

  renderCartItems();
});
