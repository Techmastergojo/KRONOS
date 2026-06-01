export class Router {
  constructor(routes, mountPoint) {
    this.routes = routes;
    this.mountPoint = mountPoint;
    window.addEventListener('hashchange', () => this.handleRouting());
    window.addEventListener('load', () => this.handleRouting());
  }

  handleRouting() {
    const hash = window.location.hash || '#/';
    let route = this.routes[hash];

    if (!route) {
      // Fallback to home page if invalid path
      route = this.routes['#/'];
    }

    this.mountPoint.innerHTML = '';
    route.render(this.mountPoint);
    this.updateActiveNav(hash);
  }

  updateActiveNav(hash) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const linkHash = link.getAttribute('href');
      if (linkHash === hash) {
        link.classList.add('active-nav-link');
      } else {
        link.classList.remove('active-nav-link');
      }
    });
  }
}
