export class Router {
  constructor(routes, mountEl) {
    this.routes = routes;
    this.mount = mountEl;
    window.addEventListener('hashchange', () => this.resolve());
    this.resolve();
  }

  resolve() {
    const hash = location.hash || '#/';
    // Match parameterized routes like #/product/:slug
    let handler = this.routes[hash];
    let params = {};

    if (!handler) {
      for (const pattern of Object.keys(this.routes)) {
        const regex = new RegExp('^' + pattern.replace(/:[^/]+/g, '([^/]+)') + '$');
        const match = hash.match(regex);
        if (match) {
          handler = this.routes[pattern];
          // Extract param names
          const paramNames = (pattern.match(/:([^/]+)/g) || []).map(p => p.slice(1));
          paramNames.forEach((name, i) => params[name] = match[i + 1]);
          break;
        }
      }
    }

    if (!handler) handler = this.routes['#/'];

    this.mount.innerHTML = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
    handler.render(this.mount, params);
    this.setActiveNav(hash);
  }

  setActiveNav(hash) {
    document.querySelectorAll('.site-nav .nav-link').forEach(link => {
      const href = link.getAttribute('href');
      const isActive = hash === href || (href !== '#/' && hash.startsWith(href));
      link.classList.toggle('active', isActive);
    });
  }
}
