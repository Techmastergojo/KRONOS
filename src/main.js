import { Router } from './router.js';
import { isOfflineMode } from './supabase.js';
import './customizer.js';
import './shop.js';

// Toggle dynamic warning headers
if (isOfflineMode) {
  const telemetryBar = document.getElementById('telemetry-bar');
  if (telemetryBar) {
    telemetryBar.classList.remove('hidden');
  }
}

// Define route layout mock renders
const routes = {
  '#/': {
    render: (container) => {
      container.innerHTML = `
        <div class="p-page">
          <h2 class="section-title">[ MECHANICAL CHRONOGRAPH CATALOG ]</h2>
          <div id="product-grid" class="bento-layout">
            <div class="empty-message">[ TELEMETRY STANDBY // DOWNLOADING DATABASE CATALOG ]</div>
          </div>
        </div>
      `;
      // Dispatch custom event to notify shop system that mount occurred
      window.dispatchEvent(new CustomEvent('shop-view-mounted'));
    }
  },
  '#/customizer': {
    render: (container) => {
      container.innerHTML = `
        <div class="p-page customizer-page">
          <h2 class="section-title">[ BESPOKE WATCH LAB ]</h2>
          <div id="watch-customizer-container" class="customizer-bento-grid">
            <div class="empty-message">[ TELEMETRY STANDBY // LOADING DESIGN MODULES ]</div>
          </div>
        </div>
      `;
      // Dispatch custom event to notify customizer system that mount occurred
      window.dispatchEvent(new CustomEvent('customizer-view-mounted'));
    }
  }
};

const mountNode = document.getElementById('app-view-port');
if (mountNode) {
  new Router(routes, mountNode);
}

// Cart global states
window.kronosCart = JSON.parse(localStorage.getItem('kronos_cart') || '[]');
window.updateCartIndicator = () => {
  const cartCount = document.getElementById('kronos-cursor-dot') || document.getElementById('cart-count');
  if (cartCount) {
    document.getElementById('cart-count').innerText = window.kronosCart.length;
  }
};
window.updateCartIndicator();

// Custom Cursor follows mouse cleanly with high performance transforms
const cursor = document.getElementById('kronos-cursor');
const cursorDot = document.getElementById('kronos-cursor-dot');

if (cursor && cursorDot) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate3d(${e.clientX - 10}px, ${e.clientY - 10}px, 0)`;
    cursorDot.style.transform = `translate3d(${e.clientX - 2}px, ${e.clientY - 2}px, 0)`;
  });
}
