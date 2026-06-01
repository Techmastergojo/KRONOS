import { Router } from './router.js';
import { renderHome, renderCollection, renderProductDetail, initCartDrawer } from './shop.js';

const routes = {
  '#/': {
    render: (el) => renderHome(el)
  },
  '#/collection': {
    render: (el) => renderCollection(el)
  },
  '#/product/:slug': {
    render: (el, params) => renderProductDetail(el, params)
  }
};

const app = document.getElementById('app');
if (app) new Router(routes, app);
initCartDrawer();
initScrollReveal();

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Optional: unobserve if you only want it to reveal once
        // observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  // Wait a tick for dynamic content to render, or observe immediately for static
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }, 100);

  // We should also observe whenever the router changes
  window.addEventListener('hashchange', () => {
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }, 100);
  });
}
