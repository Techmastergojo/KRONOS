import { Router } from './router.js';
import { renderHome, renderCollection, renderProductDetail, initCartDrawer } from './shop.js';
import { renderCustomizer } from './customizer.js';

/* ── Routes ────────────────────────────────── */
const routes = {
  '#/': {
    render: (el) => renderHome(el)
  },
  '#/collection': {
    render: (el) => renderCollection(el)
  },
  '#/product/:slug': {
    render: (el, params) => renderProductDetail(el, params)
  },
  '#/customizer': {
    render: (el) => {
      el.innerHTML = `
        <section class="section">
          <div class="section-header">
            <p class="section-label">Bespoke</p>
            <h2 class="section-title">Build Your Watch</h2>
            <p class="section-subtitle">Configure every detail — from dial to bezel — and make it yours.</p>
          </div>
          <div id="customizer-mount"></div>
        </section>
      `;
      renderCustomizer(document.getElementById('customizer-mount'));
    }
  }
};

/* ── Init ──────────────────────────────────── */
const app = document.getElementById('app');
if (app) new Router(routes, app);
initCartDrawer();
