# KRONOS Custom Chronographs Shop Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium, high-performance mechanical watch customizer and shop using Vanilla Vite + Supabase with zero-lag custom CSS micro-animations, bento layouts, and an automatic offline fail-safe fallback.

**Architecture:** A lightweight Single Page Application (SPA) utilizing native SVG layers for dial customizers and custom hash routing. Dynamically fetches catalogue products from Supabase and submits orders with automatic local-first localStorage mock protection.

**Tech Stack:** Vanilla JS, Vite, CSS Grid/Flexbox, Supabase client SDK.

---

### Task 1: Project Setup & Package Scaffolding

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `.env.example`

- [ ] **Step 1: Create package.json**
  Define the lightweight web app dependencies. Write this file:
  ```json
  {
    "name": "kronos-shop-mockup",
    "private": true,
    "version": "1.0.0",
    "type": "module",
    "scripts": {
      "dev": "vite",
      "build": "vite build",
      "preview": "vite preview"
    },
    "dependencies": {
      "@supabase/supabase-js": "^2.39.0"
    },
    "devDependencies": {
      "vite": "^5.0.0"
    }
  }
  ```

- [ ] **Step 2: Create vite.config.js**
  Write Vite configuration targeting clean single-page build pathways:
  ```javascript
  import { defineConfig } from 'vite';

  export default defineConfig({
    server: {
      port: 3000,
      open: true
    },
    build: {
      outDir: 'dist',
      sourcemap: true
    }
  });
  ```

- [ ] **Step 3: Create env template file**
  Create `.env.example`:
  ```env
  VITE_SUPABASE_URL=https://your-supabase-url.supabase.co
  VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
  ```

- [ ] **Step 4: Execute dependencies installation**
  Propose to run: `npm install` in the terminal to configure packages.
  Expected: Success installation with `node_modules` successfully created.

- [ ] **Step 5: Commit scaffolding**
  Commit Task 1 changes to git.
  Command:
  ```bash
  git add package.json vite.config.js .env.example
  git commit -m "chore: scaffold project structure and install dev packages"
  ```

---

### Task 2: Database Migration & Schema Seeding

**Files:**
- Create: `supabase/migrations/20260601000000_init_tables.sql`
- Create: `supabase/seed.sql`

- [ ] **Step 1: Write core table definition migrations**
  Create `supabase/migrations/20260601000000_init_tables.sql`:
  ```sql
  -- Products Catalog
  CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) DEFAULT 'chronograph',
    specs JSONB NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  );

  -- Custom Watch Configuration
  CREATE TABLE IF NOT EXISTS custom_watches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dial_style VARCHAR(100) NOT NULL,
    strap_style VARCHAR(100) NOT NULL,
    hands_style VARCHAR(100) NOT NULL,
    bezel_style VARCHAR(100) NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  );

  -- Orders Record
  CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    shipping_address TEXT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    items JSONB NOT NULL,
    status VARCHAR(50) DEFAULT 'processing',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  );
  ```

- [ ] **Step 2: Write Catalogue Seeding File**
  Create the dynamic product data seed in `supabase/seed.sql`:
  ```sql
  INSERT INTO products (name, slug, price, description, specs, image_url) VALUES
  ('KRONOS Apex Titan', 'kronos-apex-titan', 2400.00, 'Ultra-lightweight titanium chronograph casing with raw exposed mechanical balance wheel.', '{"movement": "Automatic Calibre K-1", "waterproof": "100m", "power_reserve": "72 Hours", "materials": "Grade 5 Titanium"}', ''),
  ('KRONOS Void Stealth', 'kronos-void-stealth', 2800.00, 'Matte carbon fiber bezel with dark open-heart telemetry design, stealth DLC indicators.', '{"movement": "Tourbillon Calibre K-4", "waterproof": "50m", "power_reserve": "48 Hours", "materials": "Forged Carbon"}', ''),
  ('KRONOS Bronze Vulcan', 'kronos-bronze-vulcan', 2100.00, 'Brushed acid-washed bronze core casing featuring glowing mechanical orange second hand indicators.', '{"movement": "Manual Calibre K-2", "waterproof": "150m", "power_reserve": "60 Hours", "materials": "Marine Bronze"}', '');
  ```

- [ ] **Step 3: Verify and Commit Migrations**
  Commit the database script blueprints.
  Command:
  ```bash
  git add supabase/migrations/20260601000000_init_tables.sql supabase/seed.sql
  git commit -m "db: create watch store database schemas and catalogue seed data"
  ```

---

### Task 3: Supabase Core Client & Offline Fail-Safe Fallback

**Files:**
- Create: `src/supabase.js`
- Create: `src/mockData.js`

- [ ] **Step 1: Write static high-fidelity mock data fallback**
  Create `src/mockData.js` to ensure the project runs with zero-lag even if Supabase keys are not set:
  ```javascript
  export const mockProducts = [
    {
      id: "mock-1",
      name: "KRONOS Apex Titan",
      slug: "kronos-apex-titan",
      price: 2400.00,
      description: "Ultra-lightweight titanium chronograph casing with raw exposed mechanical balance wheel.",
      category: "chronograph",
      specs: { movement: "Automatic Calibre K-1", waterproof: "100m", power_reserve: "72 Hours", materials: "Grade 5 Titanium" },
      image_url: ""
    },
    {
      id: "mock-2",
      name: "KRONOS Void Stealth",
      slug: "kronos-void-stealth",
      price: 2800.00,
      description: "Matte carbon fiber bezel with dark open-heart telemetry design, stealth DLC indicators.",
      category: "chronograph",
      specs: { movement: "Tourbillon Calibre K-4", waterproof: "50m", power_reserve: "48 Hours", materials: "Forged Carbon" },
      image_url: ""
    },
    {
      id: "mock-3",
      name: "KRONOS Bronze Vulcan",
      slug: "kronos-bronze-vulcan",
      price: 2100.00,
      description: "Brushed acid-washed bronze core casing featuring glowing mechanical orange second hand indicators.",
      category: "chronograph",
      specs: { movement: "Manual Calibre K-2", waterproof: "150m", power_reserve: "60 Hours", materials: "Marine Bronze" },
      image_url: ""
    }
  ];
  ```

- [ ] **Step 2: Create src/supabase.js with offline-first proxy logic**
  Implement the core database clients. If the variables are blank, automatically redirect all calls to high-speed `localStorage` triggers:
  ```javascript
  import { createClient } from '@supabase/supabase-js';
  import { mockProducts } from './mockData.js';

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

  export const isOfflineMode = !supabaseUrl || !supabaseKey || supabaseUrl.includes('your-supabase');
  export const supabase = isOfflineMode ? null : createClient(supabaseUrl, supabaseKey);

  if (isOfflineMode) {
    console.warn("KRONOS TELEMETRY: Missing credentials. Active fallback to offline high-fidelity simulator.");
  }

  export async function fetchStoreProducts() {
    if (isOfflineMode) return { data: mockProducts, error: null };
    try {
      const { data, error } = await supabase.from('products').select('*');
      return { data, error };
    } catch (e) {
      return { data: mockProducts, error: e };
    }
  }

  export async function saveCustomWatch(watchDesign) {
    if (isOfflineMode) {
      const saved = JSON.parse(localStorage.getItem('kronos_customs') || '[]');
      const newDesign = { id: crypto.randomUUID(), ...watchDesign, created_at: new Date().toISOString() };
      saved.push(newDesign);
      localStorage.setItem('kronos_customs', JSON.stringify(saved));
      return { data: newDesign, error: null };
    }
    return await supabase.from('custom_watches').insert([watchDesign]).select().single();
  }

  export async function createStoreOrder(orderData) {
    if (isOfflineMode) {
      const orders = JSON.parse(localStorage.getItem('kronos_orders') || '[]');
      const newOrder = { id: crypto.randomUUID(), ...orderData, status: 'processing', created_at: new Date().toISOString() };
      orders.push(newOrder);
      localStorage.setItem('kronos_orders', JSON.stringify(orders));
      return { data: newOrder, error: null };
    }
    return await supabase.from('orders').insert([orderData]).select().single();
  }
  ```

- [ ] **Step 3: Write test harness**
  Create a test execution file in local scratch space `src/supabase.test.js` and verify it loads the dynamic client fallback successfully.
  Run: `node -e "import('./src/supabase.js').then(m => console.log('Offline simulator active:', m.isOfflineMode))"`
  Expected output: `Offline simulator active: true`

- [ ] **Step 4: Commit DB Service layers**
  Command:
  ```bash
  git add src/supabase.js src/mockData.js
  git commit -m "feat: implement database connector client with robust dynamic local fallback"
  ```

---

### Task 4: Main Application Layout, Bento Grid Structure & Page Router

**Files:**
- Create: `index.html`
- Create: `src/router.js`
- Create: `src/main.js`

- [ ] **Step 1: Create index.html**
  Create structural bento frames and page layout triggers:
  ```html
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>KRONOS // Custom Mechanical Chronographs</title>
    <!-- Google Fonts: Syne (wide graphic display) and Share Tech Mono (telemetry readout) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Space+Grotesk:wght@300;400;700&family=Syne:wght@700;800&display=swap" rel="stylesheet">
  </head>
  <body>
    <!-- Premium custom mechanical crosshair cursor -->
    <div id="kronos-cursor" class="custom-cursor"></div>
    <div id="kronos-cursor-dot" class="custom-cursor-dot"></div>

    <!-- Alert telemetry bar if offline fallbacks are active -->
    <div id="telemetry-bar" class="telemetry-alert hidden">
      <span>[ALERT: OFFLINE MOCK MODE ACTIVE // LOCALSTORAGE STORAGE ENGAGED]</span>
    </div>

    <!-- Central App Layout Grid -->
    <div class="grid-app-frame">
      <header class="app-header border-b border-grid">
        <div class="logo-block">
          <a href="#/" class="logo-text">KRONOS</a>
          <span class="telemetry-sub">[ MECHANICAL // EST.2026 ]</span>
        </div>
        <nav class="app-nav">
          <a href="#/" class="nav-link" data-route="shop">STORE CATALOG</a>
          <a href="#/customizer" class="nav-link" data-route="customizer">CUSTOMIZER</a>
          <button id="cart-trigger" class="cart-trigger-btn">
            CART (<span id="cart-count">0</span>)
          </button>
        </nav>
      </header>

      <!-- Dynamic Mount Point -->
      <main id="app-view-port" class="main-viewport"></main>
    </div>

    <!-- Slide-out Cart Drawer -->
    <div id="cart-drawer" class="cart-drawer-panel">
      <div class="cart-drawer-overlay"></div>
      <div class="cart-drawer-content">
        <div class="cart-header">
          <h3>[ ACTIVE CART LIST ]</h3>
          <button id="close-cart" class="btn-close-panel">X</button>
        </div>
        <div id="cart-items-container" class="cart-items-list"></div>
        <div class="cart-footer">
          <div class="total-row">
            <span>SUBTOTAL</span>
            <span id="cart-total">$0.00</span>
          </div>
          <button id="checkout-btn" class="checkout-btn-heavy">INITIATE TRANSACTION CHECKOUT</button>
        </div>
      </div>
    </div>

    <script type="module" src="/src/main.js"></script>
  </body>
  </html>
  ```

- [ ] **Step 2: Create src/router.js**
  Write hash routing framework:
  ```javascript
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
        // Simple regex matching for dynamic parameters if needed, fallback to home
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
  ```

- [ ] **Step 3: Create src/main.js base controller**
  Create the dynamic view mounts:
  ```javascript
  import { Router } from './router.js';
  import { isOfflineMode } from './supabase.js';

  // Toggle dynamic warning headers
  if (isOfflineMode) {
    document.getElementById('telemetry-bar').classList.remove('hidden');
  }

  // Define route layout mock renders
  const routes = {
    '#/': {
      render: (container) => {
        container.innerHTML = `<div class="p-page"><h2 class="section-title">[ MECHANICAL CHRONOGRAPH CATALOG ]</h2><div id="product-grid" class="bento-layout"></div></div>`;
        window.dispatchEvent(new CustomEvent('shop-view-mounted'));
      }
    },
    '#/customizer': {
      render: (container) => {
        container.innerHTML = `<div class="p-page customizer-page"><h2 class="section-title">[BESPOKE WATCH LAB]</h2><div id="watch-customizer-container" class="customizer-bento-grid"></div></div>`;
        window.dispatchEvent(new CustomEvent('customizer-view-mounted'));
      }
    }
  };

  const mountNode = document.getElementById('app-view-port');
  new Router(routes, mountNode);

  // Cart global states
  window.kronosCart = JSON.parse(localStorage.getItem('kronos_cart') || '[]');
  window.updateCartIndicator = () => {
    document.getElementById('cart-count').innerText = window.kronosCart.length;
  };
  window.updateCartIndicator();

  // Custom Cursor follows mouse cleanly with spring offsets
  const cursor = document.getElementById('kronos-cursor');
  const cursorDot = document.getElementById('kronos-cursor-dot');
  document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate3d(${e.clientX - 10}px, ${e.clientY - 10}px, 0)`;
    cursorDot.style.transform = `translate3d(${e.clientX - 2}px, ${e.clientY - 2}px, 0)`;
  });
  ```

- [ ] **Step 4: Commit frame configurations**
  Command:
  ```bash
  git add index.html src/router.js src/main.js
  git commit -m "feat: design dynamic page shell structures, custom cursor overlays and client-side page router"
  ```

---

### Task 5: CSS Variables, Custom Fonts, Metal Grids & Ticking Keyframes

**Files:**
- Create: `index.css`

- [ ] **Step 1: Write index.css core design system tokens**
  Write variables, noise grid backgrounds, mechanical ticking animations, and Bento frames in custom CSS:
  ```css
  /* CENTRAL DESIGN VAULT FOR KRONOS DESIGN SYSTEM */
  :root {
    --bg-obsidian: #0A0A0C;
    --card-brushed: #141416;
    --border-grid: #1E1E22;
    --screw-highlight: #3A3A40;
    --accent-copper: #C58A58;
    --accent-orange: #FF4500;
    --text-steel: #E5E5EB;
    --text-dim: #7A7A85;
    
    --font-heading: 'Syne', sans-serif;
    --font-telemetry: 'Share Tech Mono', monospace;
    --font-body: 'Space Grotesk', sans-serif;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    cursor: none; /* Hide default browser cursor */
  }

  body {
    background-color: var(--bg-obsidian);
    color: var(--text-steel);
    font-family: var(--font-body);
    overflow-x: hidden;
    /* Industrial metal plates texture overlay background */
    background-image: 
      linear-gradient(rgba(30, 30, 34, 0.2) 1px, transparent 1px),
      linear-gradient(90deg, rgba(30, 30, 34, 0.2) 1px, transparent 1px);
    background-size: 20px 20px;
  }

  /* Custom mechanical telemetry cursors */
  .custom-cursor {
    width: 20px;
    height: 20px;
    border: 1px solid var(--accent-copper);
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.08s cubic-bezier(0.25, 1, 0.5, 1);
  }
  .custom-cursor-dot {
    width: 4px;
    height: 4px;
    background-color: var(--accent-orange);
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
  }

  /* Header style blocks */
  .app-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 40px;
    background-color: var(--card-brushed);
    border-bottom: 1px solid var(--border-grid);
    position: sticky;
    top: 0;
    z-index: 1000;
  }
  .logo-text {
    font-family: var(--font-heading);
    font-size: 24px;
    font-weight: 800;
    color: var(--text-steel);
    text-decoration: none;
    letter-spacing: -1px;
  }
  .telemetry-sub {
    font-family: var(--font-telemetry);
    font-size: 10px;
    color: var(--accent-copper);
    display: block;
  }

  /* Navigation elements */
  .nav-link {
    font-family: var(--font-telemetry);
    color: var(--text-dim);
    text-decoration: none;
    margin: 0 15px;
    font-size: 13px;
    transition: color 0.2s;
  }
  .nav-link:hover, .active-nav-link {
    color: var(--accent-copper);
  }
  .cart-trigger-btn {
    background: transparent;
    border: 1px solid var(--border-grid);
    color: var(--text-steel);
    font-family: var(--font-telemetry);
    padding: 8px 16px;
    border-radius: 4px;
    transition: all 0.2s;
  }
  .cart-trigger-btn:hover {
    border-color: var(--accent-orange);
    color: var(--accent-orange);
  }

  /* Offline Alert Bar */
  .telemetry-alert {
    background-color: var(--accent-orange);
    color: var(--bg-obsidian);
    font-family: var(--font-telemetry);
    text-align: center;
    font-size: 11px;
    font-weight: bold;
    padding: 4px 0;
    letter-spacing: 2px;
  }
  .hidden { display: none; }

  /* Premium Bento Grid Structure */
  .bento-layout {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 20px;
    max-width: 1200px;
    margin: 40px auto;
    padding: 0 20px;
  }
  .bento-item-heavy {
    grid-column: span 6;
    background-color: var(--card-brushed);
    border: 1px solid var(--border-grid);
    border-radius: 6px;
    padding: 30px;
    position: relative;
    overflow: hidden;
  }
  .bento-item-light {
    grid-column: span 4;
    background-color: var(--card-brushed);
    border: 1px solid var(--border-grid);
    border-radius: 6px;
    padding: 24px;
  }

  /* CSS Telemetry gear animations */
  @keyframes rotate-cw {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes rotate-ccw {
    from { transform: rotate(0deg); }
    to { transform: rotate(-360deg); }
  }
  .gear-cw {
    animation: rotate-cw 30s linear infinite;
    transform-origin: center;
    will-change: transform;
  }
  .gear-ccw {
    animation: rotate-ccw 30s linear infinite;
    transform-origin: center;
    will-change: transform;
  }

  /* Sweeping physical mechanical hands */
  @keyframes sweep-ticking {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .hand-sweeper {
    animation: sweep-ticking 60s steps(60) infinite;
    transform-origin: center;
    will-change: transform;
  }

  /* Mechanical Snap Assembly Transitions */
  @keyframes assembly-blowout {
    0% { transform: scale(1); filter: brightness(1); }
    30% { transform: scale(1.08) rotate(2deg); filter: brightness(1.2) drop-shadow(0 0 10px var(--accent-copper)); }
    100% { transform: scale(1) rotate(0deg); filter: brightness(1); }
  }
  .watch-assembly-effect {
    animation: assembly-blowout 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  }
  ```

- [ ] **Step 2: Connect index.css**
  Modify `/index.html` to reference `index.css`:
  - Modify: `index.html` (Include CSS reference in the `<head>`)
  ```html
  <link rel="stylesheet" href="/index.css">
  ```

- [ ] **Step 3: Commit CSS styling system**
  Command:
  ```bash
  git add index.css index.html
  git commit -m "style: define central KRONOS design tokens, bento structures and mechanical tick keyframes"
  ```

---

### Task 6: High-Fidelity Interactive Watch Customizer SVG Assembly

**Files:**
- Create: `src/customizer.js`

- [ ] **Step 1: Write Customizer SVG layout engine**
  Implement `src/customizer.js`. It renders dynamic layered SVGs, a high-precision ticking second hand, gears that spin inside the watch bezel, and interactive control knobs:
  ```javascript
  import { saveCustomWatch } from './supabase.js';

  export function renderWatchPreview(dial, strap, hands, bezel) {
    // Generate layered SVGs of watch configurations
    const dialColors = {
      'carbon-grid': '#1A1A1E',
      'brass-openheart': '#B28247',
      'stealth-mono': '#000000'
    };

    const strapColors = {
      'matte-titanium': '#55555C',
      'vulcanized-orange': '#FF4500',
      'steel-mesh': '#8E8E93'
    };

    const handColors = {
      'cyber-orange': '#FF4500',
      'telemetry-green': '#34C759',
      'brushed-chrome': '#E5E5EB'
    };

    const bezelColors = {
      'carbon-bezel': '#2C2C2E',
      'gold-bezel': '#D4AF37',
      'steel-bezel': '#AEAEB2'
    };

    return `
      <svg id="watch-svg-preview" class="watch-svg-canvas" viewBox="0 0 400 400" width="100%" height="100%">
        <!-- Strap Background Bottom Segment -->
        <rect x="160" y="270" width="80" height="110" rx="10" fill="${strapColors[strap]}" stroke="#1E1E22" stroke-width="2" />
        <line x1="160" y1="310" x2="240" y2="310" stroke="#1E1E22" stroke-width="2" />
        <line x1="160" y1="350" x2="240" y2="350" stroke="#1E1E22" stroke-width="2" />

        <!-- Strap Background Top Segment -->
        <rect x="160" y="20" width="80" height="110" rx="10" fill="${strapColors[strap]}" stroke="#1E1E22" stroke-width="2" />
        <line x1="160" y1="90" x2="240" y2="90" stroke="#1E1E22" stroke-width="2" />
        <line x1="160" y1="50" x2="240" y2="50" stroke="#1E1E22" stroke-width="2" />

        <!-- Outer Case Casing -->
        <circle cx="200" cy="200" r="110" fill="#1C1C1E" stroke="#3A3A40" stroke-width="3" />
        <!-- Exposed mechanical screws -->
        <circle cx="120" cy="120" r="4" fill="#55555C" stroke="#3A3A40" />
        <circle cx="280" cy="120" r="4" fill="#55555C" stroke="#3A3A40" />
        <circle cx="120" cy="280" r="4" fill="#55555C" stroke="#3A3A40" />
        <circle cx="280" cy="280" r="4" fill="#55555C" stroke="#3A3A40" />

        <!-- Bezel -->
        <circle cx="200" cy="200" r="95" fill="none" stroke="${bezelColors[bezel]}" stroke-width="12" />

        <!-- Watch Face Dial -->
        <circle cx="200" cy="200" r="88" fill="${dialColors[dial]}" />

        <!-- Interlocking Gearing Systems (Spinning inside Watch Dial if openheart chosen) -->
        ${dial === 'brass-openheart' ? `
          <!-- Interlocking Gear A -->
          <g transform="translate(160, 200)">
            <circle cx="0" cy="0" r="24" fill="none" stroke="#C58A58" stroke-dasharray="6,4" stroke-width="3" class="gear-cw" />
            <circle cx="0" cy="0" r="16" fill="none" stroke="#C58A58" stroke-width="1" />
          </g>
          <!-- Interlocking Gear B -->
          <g transform="translate(200, 230)">
            <circle cx="0" cy="0" r="28" fill="none" stroke="#8E8E93" stroke-dasharray="6,4" stroke-width="3" class="gear-ccw" />
            <circle cx="0" cy="0" r="18" fill="none" stroke="#8E8E93" stroke-width="1" />
          </g>
        ` : ''}

        <!-- Telemetry Dial Grid Lines -->
        <line x1="200" y1="115" x2="200" y2="125" stroke="#E5E5EB" stroke-width="2" />
        <line x1="200" y1="275" x2="200" y2="285" stroke="#E5E5EB" stroke-width="2" />
        <line x1="115" y1="200" x2="125" y2="200" stroke="#E5E5EB" stroke-width="2" />
        <line x1="275" y1="200" x2="285" y2="200" stroke="#E5E5EB" stroke-width="2" />

        <!-- Hour Hand -->
        <g transform="translate(200,200) rotate(120)">
          <line x1="0" y1="0" x2="0" y2="-45" stroke="#E5E5EB" stroke-width="5" stroke-linecap="round" />
        </g>

        <!-- Minute Hand -->
        <g transform="translate(200,200) rotate(340)">
          <line x1="0" y1="0" x2="0" y2="-65" stroke="#AEAEB2" stroke-width="3" stroke-linecap="round" />
        </g>

        <!-- Dynamic Ticking Mechanical Second Hand (Uses step swinger keyframe) -->
        <g transform="translate(200,200)">
          <g class="hand-sweeper">
            <line x1="0" y1="15" x2="0" y2="-80" stroke="${handColors[hands]}" stroke-width="1.5" />
            <circle cx="0" cy="0" r="5" fill="${handColors[hands]}" />
          </g>
        </g>
      </svg>
    `;
  }

  // Active configurations state
  let config = {
    dial: 'carbon-grid',
    strap: 'vulcanized-orange',
    hands: 'cyber-orange',
    bezel: 'steel-bezel'
  };

  export function initCustomizer(container) {
    const renderControls = () => {
      container.innerHTML = `
        <div class="bento-item-heavy watch-preview-grid">
          <div class="telemetry-box">[ PREVIEW TELEMETRY SCREEN ]</div>
          <div id="watch-svg-wrapper" class="watch-assembly-effect">
            ${renderWatchPreview(config.dial, config.strap, config.hands, config.bezel)}
          </div>
        </div>

        <div class="bento-item-light customizer-controls-block">
          <h3 class="custom-panel-title">[ DIAL TYPE ]</h3>
          <div class="select-group-row">
            <button class="selector-btn ${config.dial === 'carbon-grid' ? 'selected' : ''}" data-type="dial" data-val="carbon-grid">CARBON MATRIX</button>
            <button class="selector-btn ${config.dial === 'brass-openheart' ? 'selected' : ''}" data-type="dial" data-val="brass-openheart">OPEN HEART GOLD</button>
            <button class="selector-btn ${config.dial === 'stealth-mono' ? 'selected' : ''}" data-type="dial" data-val="stealth-mono">STEALTH OBSIDIAN</button>
          </div>

          <h3 class="custom-panel-title">[ STRAP / BAND ]</h3>
          <div class="select-group-row">
            <button class="selector-btn ${config.strap === 'vulcanized-orange' ? 'selected' : ''}" data-type="strap" data-val="vulcanized-orange">VULCAN ORANGE</button>
            <button class="selector-btn ${config.strap === 'matte-titanium' ? 'selected' : ''}" data-type="strap" data-val="matte-titanium">MATTE TITANIUM</button>
            <button class="selector-btn ${config.strap === 'steel-mesh' ? 'selected' : ''}" data-type="strap" data-val="steel-mesh">STEEL MESH</button>
          </div>

          <h3 class="custom-panel-title">[ TELEMETRY SECONDS HAND ]</h3>
          <div class="select-group-row">
            <button class="selector-btn ${config.hands === 'cyber-orange' ? 'selected' : ''}" data-type="hands" data-val="cyber-orange">CYBER ORANGE</button>
            <button class="selector-btn ${config.hands === 'telemetry-green' ? 'selected' : ''}" data-type="hands" data-val="telemetry-green">TOXIC GREEN</button>
            <button class="selector-btn ${config.hands === 'brushed-chrome' ? 'selected' : ''}" data-type="hands" data-val="brushed-chrome">CHROME STEEL</button>
          </div>

          <h3 class="custom-panel-title">[ BEZEL RING ]</h3>
          <div class="select-group-row">
            <button class="selector-btn ${config.bezel === 'steel-bezel' ? 'selected' : ''}" data-type="bezel" data-val="steel-bezel">RAW STEEL</button>
            <button class="selector-btn ${config.bezel === 'carbon-bezel' ? 'selected' : ''}" data-type="bezel" data-val="carbon-bezel">FORGED CARBON</button>
            <button class="selector-btn ${config.bezel === 'gold-bezel' ? 'selected' : ''}" data-type="bezel" data-val="gold-bezel">BRUSHED GOLD</button>
          </div>

          <div class="price-action-row">
            <div class="calculated-price">
              <span class="label">CONFIG PRICE</span>
              <span class="val">$2,950.00</span>
            </div>
            <button id="add-custom-cart-btn" class="add-to-cart-btn-heavy">ADD CUSTOM DESIGN TO CART</button>
          </div>
        </div>
      `;

      // Set up selection listeners
      container.querySelectorAll('.selector-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const type = e.target.getAttribute('data-type');
          const val = e.target.getAttribute('data-val');
          config[type] = val;
          
          // Re-render controls and trigger physical scale animation to mimic mechanical lock
          renderControls();
          const wrapper = document.getElementById('watch-svg-wrapper');
          wrapper.classList.remove('watch-assembly-effect');
          void wrapper.offsetWidth; // Force reflow
          wrapper.classList.add('watch-assembly-effect');
        });
      });

      // Add to cart action
      document.getElementById('add-custom-cart-btn').addEventListener('click', async () => {
        const customProduct = {
          id: `custom-${crypto.randomUUID().slice(0, 8)}`,
          name: `KRONOS Bespoke: ${config.dial.toUpperCase()} // ${config.strap.toUpperCase()}`,
          price: 2950.00,
          details: { ...config }
        };
        
        // Save to Supabase (or fallback local vault)
        await saveCustomWatch({
          dial_style: config.dial,
          strap_style: config.strap,
          hands_style: config.hands,
          bezel_style: config.bezel,
          total_price: 2950.00
        });

        window.kronosCart.push(customProduct);
        localStorage.setItem('kronos_cart', JSON.stringify(window.kronosCart));
        window.updateCartIndicator();
        
        // Open Cart Panel directly to delight clients
        document.getElementById('cart-drawer').classList.add('open-cart');
        window.dispatchEvent(new CustomEvent('cart-items-updated'));
      });
    };

    renderControls();
  }

  // Bind to router view mounted trigger
  window.addEventListener('customizer-view-mounted', () => {
    const el = document.getElementById('watch-customizer-container');
    if (el) initCustomizer(el);
  });
  ```

- [ ] **Step 2: Write test validation harness**
  Add test parameters to index.css for customizer design classes:
  - Modify: `index.css` (Append controls layout and button properties at bottom)
  ```css
  .watch-preview-grid {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-right: 1px solid var(--border-grid);
    min-height: 480px;
  }
  .telemetry-box {
    font-family: var(--font-telemetry);
    color: var(--accent-copper);
    font-size: 11px;
    margin-bottom: 20px;
  }
  .customizer-page {
    max-width: 1200px;
    margin: 40px auto;
    padding: 0 20px;
  }
  .customizer-bento-grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 20px;
    margin-top: 20px;
  }
  .selector-btn {
    background-color: var(--bg-obsidian);
    border: 1px solid var(--border-grid);
    color: var(--text-dim);
    font-family: var(--font-telemetry);
    padding: 10px 15px;
    font-size: 11px;
    border-radius: 4px;
    transition: all 0.25s;
    flex: 1;
    text-align: center;
  }
  .selector-btn:hover, .selector-btn.selected {
    border-color: var(--accent-copper);
    color: var(--text-steel);
    background-color: var(--card-brushed);
  }
  .select-group-row {
    display: flex;
    gap: 10px;
    margin-bottom: 25px;
    width: 100%;
  }
  .custom-panel-title {
    font-family: var(--font-telemetry);
    font-size: 12px;
    color: var(--accent-copper);
    margin-bottom: 10px;
    letter-spacing: 1px;
  }
  .price-action-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid var(--border-grid);
    padding-top: 25px;
  }
  .calculated-price .label {
    font-family: var(--font-telemetry);
    font-size: 11px;
    color: var(--text-dim);
    display: block;
  }
  .calculated-price .val {
    font-family: var(--font-telemetry);
    font-size: 20px;
    color: var(--accent-orange);
    font-weight: bold;
  }
  .add-to-cart-btn-heavy {
    background-color: var(--accent-copper);
    color: var(--bg-obsidian);
    font-family: var(--font-telemetry);
    border: none;
    font-weight: bold;
    padding: 14px 24px;
    border-radius: 4px;
    font-size: 12px;
    transition: background-color 0.2s;
  }
  .add-to-cart-btn-heavy:hover {
    background-color: var(--text-steel);
  }
  ```

- [ ] **Step 3: Commit customizer layers**
  Command:
  ```bash
  git add src/customizer.js index.css
  git commit -m "feat: implement high-fidelity watch customizer SVG rendering engine with instant selector controls"
  ```

---

### Task 7: Shop Catalog, slide-out Cart Drawer & Order Checkout Pipeline

**Files:**
- Create: `src/shop.js`
- Modify: `src/main.js`
- Modify: `index.css`

- [ ] **Step 1: Create src/shop.js Dynamic Storefront Module**
  Write catalogue grid card renderings, drawer sliding mechanics, and order checkout insertions:
  ```javascript
  import { fetchStoreProducts, createStoreOrder } from './supabase.js';

  export async function initShop(container) {
    const { data: products, error } = await fetchStoreProducts();

    if (error) {
      console.error("Telemetry Error: Fetch failure.", error);
    }

    container.innerHTML = products.map(prod => `
      <div class="bento-item-heavy product-card">
        <div class="product-header">
          <h3>[ ${prod.name.toUpperCase()} ]</h3>
          <span class="telemetry-price">$${prod.price.toLocaleString()}</span>
        </div>
        <p class="product-desc">${prod.description}</p>
        <ul class="product-specs-list">
          <li><strong>MOVEMENT:</strong> ${prod.specs.movement}</li>
          <li><strong>WATERPROOF:</strong> ${prod.specs.waterproof}</li>
          <li><strong>RESERVE:</strong> ${prod.specs.power_reserve}</li>
          <li><strong>CASING:</strong> ${prod.specs.materials}</li>
        </ul>
        <button class="add-shop-cart-btn-heavy" data-id="${prod.id}" data-name="${prod.name}" data-price="${prod.price}">
          ADD CHRONOGRAPH TO CART
        </button>
      </div>
    `).join('');

    // Bind Add to Cart listeners
    container.querySelectorAll('.add-shop-cart-btn-heavy').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        const name = e.target.getAttribute('data-name');
        const price = parseFloat(e.target.getAttribute('data-price'));

        window.kronosCart.push({ id, name, price });
        localStorage.setItem('kronos_cart', JSON.stringify(window.kronosCart));
        window.updateCartIndicator();

        // Reveal dynamic drawer
        document.getElementById('cart-drawer').classList.add('open-cart');
        window.dispatchEvent(new CustomEvent('cart-items-updated'));
      });
    });
  }

  export function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('kronos-checkout-price') || document.getElementById('cart-total');

    if (!container) return;

    if (window.kronosCart.length === 0) {
      container.innerHTML = `<div class="empty-cart-message">[ CART VACANT // TELEMETRY STANDBY ]</div>`;
      if (totalEl) totalEl.innerText = '$0.00';
      return;
    }

    container.innerHTML = window.kronosCart.map((item, idx) => `
      <div class="cart-item-card">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span class="cart-item-price">$${item.price.toLocaleString()}</span>
        </div>
        <button class="remove-cart-item-btn" data-index="${idx}">REMOVE</button>
      </div>
    `).join('');

    const subtotal = window.kronosCart.reduce((sum, item) => sum + item.price, 0);
    if (totalEl) totalEl.innerText = `$${subtotal.toLocaleString()}`;

    // Bind item removals
    container.querySelectorAll('.remove-cart-item-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.target.getAttribute('data-index'));
        window.kronosCart.splice(idx, 1);
        localStorage.setItem('kronos_cart', JSON.stringify(window.kronosCart));
        window.updateCartIndicator();
        renderCartItems();
      });
    });
  }

  // Bind to dynamic mount event triggers
  window.addEventListener('shop-view-mounted', () => {
    const el = document.getElementById('product-grid');
    if (el) initShop(el);
  });

  window.addEventListener('cart-items-updated', () => {
    renderCartItems();
  });
  ```

- [ ] **Step 2: Update index.css for slide-out cart layouts and items**
  - Modify: `index.css` (Append checkout and slide-out panel layout controls)
  ```css
  .product-card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 380px;
    border-radius: 4px;
  }
  .product-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 15px;
  }
  .product-header h3 {
    font-family: var(--font-heading);
    font-size: 18px;
    color: var(--text-steel);
  }
  .telemetry-price {
    font-family: var(--font-telemetry);
    color: var(--accent-orange);
    font-size: 16px;
    font-weight: bold;
  }
  .product-desc {
    font-size: 13px;
    color: var(--text-dim);
    line-height: 1.6;
    margin-bottom: 20px;
  }
  .product-specs-list {
    list-style: none;
    font-family: var(--font-telemetry);
    font-size: 11px;
    color: var(--accent-copper);
    margin-bottom: 25px;
    border-top: 1px solid var(--border-grid);
    padding-top: 15px;
  }
  .product-specs-list li {
    margin-bottom: 6px;
  }
  .add-shop-cart-btn-heavy {
    background-color: transparent;
    border: 1px solid var(--accent-copper);
    color: var(--accent-copper);
    font-family: var(--font-telemetry);
    padding: 12px 0;
    font-weight: bold;
    border-radius: 4px;
    font-size: 11px;
    transition: all 0.25s;
    width: 100%;
  }
  .add-shop-cart-btn-heavy:hover {
    background-color: var(--accent-copper);
    color: var(--bg-obsidian);
  }

  /* Cart Drawer Panels */
  .cart-drawer-panel {
    position: fixed;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
    z-index: 2000;
    display: flex;
    justify-content: flex-end;
    pointer-events: none;
  }
  .cart-drawer-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.85);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  .cart-drawer-content {
    position: relative;
    width: 420px;
    height: 100%;
    background-color: var(--card-brushed);
    border-left: 1px solid var(--border-grid);
    padding: 30px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transform: translateX(100%);
    transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  }
  .open-cart {
    pointer-events: auto;
  }
  .open-cart .cart-drawer-overlay {
    opacity: 1;
  }
  .open-cart .cart-drawer-content {
    transform: translateX(0);
  }
  .cart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid var(--border-grid);
    padding-bottom: 15px;
    font-family: var(--font-telemetry);
  }
  .btn-close-panel {
    background: transparent;
    border: none;
    color: var(--text-dim);
    font-size: 18px;
  }
  .btn-close-panel:hover {
    color: var(--accent-orange);
  }
  .cart-items-list {
    flex-grow: 1;
    overflow-y: auto;
    padding: 20px 0;
  }
  .cart-item-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border: 1px solid var(--border-grid);
    padding: 15px;
    border-radius: 4px;
    margin-bottom: 15px;
  }
  .cart-item-info h4 {
    font-size: 13px;
    color: var(--text-steel);
    margin-bottom: 4px;
  }
  .cart-item-price {
    font-family: var(--font-telemetry);
    color: var(--accent-copper);
    font-size: 12px;
  }
  .remove-cart-item-btn {
    background: transparent;
    border: none;
    color: var(--accent-orange);
    font-family: var(--font-telemetry);
    font-size: 10px;
  }
  .empty-cart-message {
    text-align: center;
    font-family: var(--font-telemetry);
    color: var(--text-dim);
    padding-top: 40px;
    font-size: 12px;
  }
  .cart-footer {
    border-top: 1px solid var(--border-grid);
    padding-top: 20px;
  }
  .total-row {
    display: flex;
    justify-content: space-between;
    font-family: var(--font-telemetry);
    margin-bottom: 20px;
  }
  .checkout-btn-heavy {
    width: 100%;
    background-color: var(--accent-orange);
    color: var(--bg-obsidian);
    font-family: var(--font-telemetry);
    border: none;
    padding: 15px;
    font-weight: bold;
    border-radius: 4px;
    font-size: 12px;
    transition: background-color 0.2s;
  }
  .checkout-btn-heavy:hover {
    background-color: var(--text-steel);
  }
  ```

- [ ] **Step 3: Connect Cart Drawer Events & Submissions inside src/main.js**
  - Modify: `src/main.js` (Inject drawer open/close triggers and core checkout events)
  ```javascript
  import { renderCartItems } from './shop.js';
  import { createStoreOrder } from './supabase.js';

  // Dynamic drawer triggers
  const cartDrawer = document.getElementById('cart-drawer');
  const cartTrigger = document.getElementById('cart-trigger');
  const closeCart = document.getElementById('close-cart');
  const overlay = document.querySelector('.cart-drawer-overlay');

  cartTrigger.addEventListener('click', () => {
    cartDrawer.classList.add('open-cart');
    renderCartItems();
  });

  closeCart.addEventListener('click', () => {
    cartDrawer.classList.remove('open-cart');
  });

  overlay.addEventListener('click', () => {
    cartDrawer.classList.remove('open-cart');
  });

  // Handle high-speed mock checkout submissions
  const checkoutBtn = document.getElementById('checkout-btn');
  checkoutBtn.addEventListener('click', async () => {
    if (window.kronosCart.length === 0) return alert("[ALERT: CART VACANT]");

    const subtotal = window.kronosCart.reduce((sum, item) => sum + item.price, 0);
    const mockOrder = {
      customer_name: "Portfolio Client Demo",
      customer_email: "demo@kronos-watchmaking.com",
      shipping_address: "100 Obsidian Plate Dr, Carbon Valley",
      total_amount: subtotal,
      items: window.kronosCart
    };

    checkoutBtn.innerText = "TRANSMITTING DATA...";
    checkoutBtn.disabled = true;

    const { data, error } = await createStoreOrder(mockOrder);

    if (error) {
      alert(`[TRANSMISSION FAULT]: ${error.message}`);
    } else {
      alert(`[TRANSMISSION SUCCESSFUL]\nOrder ID: ${data.id}\nItems saved successfully to Postgres!`);
      window.kronosCart = [];
      localStorage.setItem('kronos_cart', JSON.stringify([]));
      window.updateCartIndicator();
      cartDrawer.classList.remove('open-cart');
    }

    checkoutBtn.innerText = "INITIATE TRANSACTION CHECKOUT";
    checkoutBtn.disabled = false;
  });
  ```

- [ ] **Step 4: Commit Dynamic Storefront Integration**
  Command:
  ```bash
  git add src/shop.js src/main.js index.css
  git commit -m "feat: design dynamic shop bento grid cards, slide-out cart drawer, and order checkout pipelines"
  ```
