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
