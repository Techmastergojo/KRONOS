import { saveCustomWatch } from './supabase.js';

export function renderWatchPreview(dial, strap, hands, bezel) {
  const dialColors = {
    'carbon-grid': '#151518',
    'brass-openheart': '#1F1E19',
    'stealth-mono': '#09090B'
  };

  const strapColors = {
    'matte-titanium': '#4E4E54',
    'vulcanized-orange': '#FF4500',
    'steel-mesh': '#7A7A82'
  };

  const handColors = {
    'cyber-orange': '#FF4500',
    'telemetry-green': '#34C759',
    'brushed-chrome': '#E5E5EB'
  };

  const bezelColors = {
    'carbon-bezel': '#2A2A2E',
    'gold-bezel': '#C58A58',
    'steel-bezel': '#AEAEB2'
  };

  return `
    <svg id="watch-svg-preview" class="watch-svg-canvas" viewBox="0 0 400 400" width="100%" height="100%">
      <!-- Strap Background Bottom Segment -->
      <rect x="160" y="270" width="80" height="110" rx="8" fill="${strapColors[strap]}" stroke="#1E1E22" stroke-width="2" />
      <line x1="160" y1="300" x2="240" y2="300" stroke="#1D1D21" stroke-width="2" />
      <line x1="160" y1="330" x2="240" y2="330" stroke="#1D1D21" stroke-width="2" />
      <line x1="160" y1="360" x2="240" y2="360" stroke="#1D1D21" stroke-width="2" />

      <!-- Strap Background Top Segment -->
      <rect x="160" y="20" width="80" height="110" rx="8" fill="${strapColors[strap]}" stroke="#1E1E22" stroke-width="2" />
      <line x1="160" y1="90" x2="240" y2="90" stroke="#1D1D21" stroke-width="2" />
      <line x1="160" y1="60" x2="240" y2="60" stroke="#1D1D21" stroke-width="2" />
      <line x1="160" y1="30" x2="240" y2="30" stroke="#1D1D21" stroke-width="2" />

      <!-- Outer Case Casing -->
      <circle cx="200" cy="200" r="112" fill="#141416" stroke="#3A3A40" stroke-width="3" />
      
      <!-- Exposed mechanical hex screws on watch case -->
      <circle cx="120" cy="120" r="4" fill="#3A3A40" stroke="#1D1D21" stroke-width="1" />
      <line x1="118" y1="120" x2="122" y2="120" stroke="#1D1D21" />
      
      <circle cx="280" cy="120" r="4" fill="#3A3A40" stroke="#1D1D21" stroke-width="1" />
      <line x1="278" y1="120" x2="282" y2="120" stroke="#1D1D21" />
      
      <circle cx="120" cy="280" r="4" fill="#3A3A40" stroke="#1D1D21" stroke-width="1" />
      <line x1="118" y1="280" x2="122" y2="280" stroke="#1D1D21" />
      
      <circle cx="280" cy="280" r="4" fill="#3A3A40" stroke="#1D1D21" stroke-width="1" />
      <line x1="278" y1="280" x2="282" y2="280" stroke="#1D1D21" />

      <!-- Bezel -->
      <circle cx="200" cy="200" r="96" fill="none" stroke="${bezelColors[bezel]}" stroke-width="10" />

      <!-- Watch Face Dial background -->
      <circle cx="200" cy="200" r="91" fill="${dialColors[dial]}" />

      <!-- Dial Texture Overlays -->
      ${dial === 'carbon-grid' ? `
        <!-- Carbon fiber dial line grid mock -->
        <circle cx="200" cy="200" r="91" fill="none" stroke="#222" stroke-dasharray="2,2" stroke-width="90" />
      ` : ''}

      <!-- Interlocking Gearing Systems (Spinning inside Watch Dial if openheart chosen) -->
      ${dial === 'brass-openheart' ? `
        <!-- Outer cut-out background ring -->
        <circle cx="170" cy="210" r="30" fill="#0A0A0C" stroke="#2A2A2E" stroke-width="1" />
        <circle cx="210" cy="225" r="28" fill="#0A0A0C" stroke="#2A2A2E" stroke-width="1" />
        
        <!-- Interlocking Gear A (Bronze Gear) -->
        <g transform="translate(170, 210)">
          <circle cx="0" cy="0" r="24" fill="none" stroke="#C58A58" stroke-dasharray="8,4" stroke-width="4" class="gear-cw" />
          <circle cx="0" cy="0" r="16" fill="none" stroke="#C58A58" stroke-width="1.5" />
          <line x1="-16" y1="0" x2="16" y2="0" stroke="#C58A58" stroke-width="1" />
          <line x1="0" y1="-16" x2="0" y2="16" stroke="#C58A58" stroke-width="1" />
        </g>
        
        <!-- Interlocking Gear B (Steel Gear) -->
        <g transform="translate(210, 225)">
          <circle cx="0" cy="0" r="22" fill="none" stroke="#AEAEB2" stroke-dasharray="6,3" stroke-width="3" class="gear-ccw" />
          <circle cx="0" cy="0" r="14" fill="none" stroke="#AEAEB2" stroke-width="1" />
          <line x1="-14" y1="0" x2="14" y2="0" stroke="#AEAEB2" stroke-width="0.75" />
          <line x1="0" y1="-14" x2="0" y2="14" stroke="#AEAEB2" stroke-width="0.75" />
        </g>
      ` : ''}

      <!-- Telemetry Dial Indicators -->
      <line x1="200" y1="112" x2="200" y2="120" stroke="#E5E5EB" stroke-width="2" />
      <line x1="200" y1="280" x2="200" y2="288" stroke="#E5E5EB" stroke-width="2" />
      <line x1="112" y1="200" x2="120" y2="200" stroke="#E5E5EB" stroke-width="2" />
      <line x1="280" y1="200" x2="288" y2="200" stroke="#E5E5EB" stroke-width="2" />
      
      <!-- Micro telemetry ticks around face -->
      <circle cx="200" cy="200" r="82" fill="none" stroke="#2C2C2E" stroke-dasharray="2,8" stroke-width="2" />

      <!-- Hour Hand -->
      <g transform="translate(200,200) rotate(140)">
        <line x1="0" y1="0" x2="0" y2="-46" stroke="#E5E5EB" stroke-width="4" stroke-linecap="round" />
        <line x1="0" y1="0" x2="0" y2="-46" stroke="#AEAEB2" stroke-width="1.5" stroke-linecap="round" />
      </g>

      <!-- Minute Hand -->
      <g transform="translate(200,200) rotate(315)">
        <line x1="0" y1="0" x2="0" y2="-68" stroke="#E5E5EB" stroke-width="3" stroke-linecap="round" />
        <line x1="0" y1="0" x2="0" y2="-68" stroke="#C58A58" stroke-width="1" stroke-linecap="round" />
      </g>

      <!-- Dynamic Ticking Mechanical Second Hand (Step ticks animation) -->
      <g transform="translate(200,200)">
        <g class="hand-sweeper">
          <line x1="0" y1="18" x2="0" y2="-82" stroke="${handColors[hands]}" stroke-width="1.5" />
          <circle cx="0" cy="0" r="5.5" fill="#141416" stroke="${handColors[hands]}" stroke-width="2" />
        </g>
      </g>
    </svg>
  `;
}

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
        <div class="telemetry-box">[ KRONOS TELEMETRY PREVIEW SCREEN ]</div>
        <div id="watch-svg-wrapper" class="watch-assembly-effect">
          ${renderWatchPreview(config.dial, config.strap, config.hands, config.bezel)}
        </div>
      </div>

      <div class="bento-item-heavy customizer-controls-block">
        <div class="controls-section">
          <h3 class="custom-panel-title">[ DIAL CORE MATRIX ]</h3>
          <div class="select-group-row">
            <button class="selector-btn ${config.dial === 'carbon-grid' ? 'selected' : ''}" data-type="dial" data-val="carbon-grid">CARBON MATRIX</button>
            <button class="selector-btn ${config.dial === 'brass-openheart' ? 'selected' : ''}" data-type="dial" data-val="brass-openheart">OPEN HEART GOLD</button>
            <button class="selector-btn ${config.dial === 'stealth-mono' ? 'selected' : ''}" data-type="dial" data-val="stealth-mono">STEALTH OBSIDIAN</button>
          </div>
        </div>

        <div class="controls-section">
          <h3 class="custom-panel-title">[ MATERIEL STRAP / BAND ]</h3>
          <div class="select-group-row">
            <button class="selector-btn ${config.strap === 'vulcanized-orange' ? 'selected' : ''}" data-type="strap" data-val="vulcanized-orange">VULCAN ORANGE</button>
            <button class="selector-btn ${config.strap === 'matte-titanium' ? 'selected' : ''}" data-type="strap" data-val="matte-titanium">MATTE TITANIUM</button>
            <button class="selector-btn ${config.strap === 'steel-mesh' ? 'selected' : ''}" data-type="strap" data-val="steel-mesh">STEEL MESH</button>
          </div>
        </div>

        <div class="controls-section">
          <h3 class="custom-panel-title">[ CHRONO SECONDS HAND ]</h3>
          <div class="select-group-row">
            <button class="selector-btn ${config.hands === 'cyber-orange' ? 'selected' : ''}" data-type="hands" data-val="cyber-orange">CYBER ORANGE</button>
            <button class="selector-btn ${config.hands === 'telemetry-green' ? 'selected' : ''}" data-type="hands" data-val="telemetry-green">TOXIC GREEN</button>
            <button class="selector-btn ${config.hands === 'brushed-chrome' ? 'selected' : ''}" data-type="hands" data-val="brushed-chrome">CHROME STEEL</button>
          </div>
        </div>

        <div class="controls-section">
          <h3 class="custom-panel-title">[ BEZEL FINISH RING ]</h3>
          <div class="select-group-row">
            <button class="selector-btn ${config.bezel === 'steel-bezel' ? 'selected' : ''}" data-type="bezel" data-val="steel-bezel">RAW STEEL</button>
            <button class="selector-btn ${config.bezel === 'carbon-bezel' ? 'selected' : ''}" data-type="bezel" data-val="carbon-bezel">FORGED CARBON</button>
            <button class="selector-btn ${config.bezel === 'gold-bezel' ? 'selected' : ''}" data-type="bezel" data-val="gold-bezel">BRUSHED GOLD</button>
          </div>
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
        if (wrapper) {
          wrapper.classList.remove('watch-assembly-effect');
          void wrapper.offsetWidth; // Force reflow
          wrapper.classList.add('watch-assembly-effect');
        }
      });
    });

    // Add to cart action
    const cartBtn = document.getElementById('add-custom-cart-btn');
    if (cartBtn) {
      cartBtn.addEventListener('click', async () => {
        const customProduct = {
          id: `custom-${crypto.randomUUID().slice(0, 8)}`,
          name: `KRONOS Bespoke: ${config.dial.toUpperCase()} // ${config.strap.toUpperCase()}`,
          price: 2950.00,
          details: { ...config }
        };
        
        // Save to Supabase (or fallback local storage)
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
        const cartDrawer = document.getElementById('cart-drawer');
        if (cartDrawer) {
          cartDrawer.classList.add('open-cart');
        }
        window.dispatchEvent(new CustomEvent('cart-items-updated'));
      });
    }
  };

  renderControls();
}

// Bind to router view mounted trigger
window.addEventListener('customizer-view-mounted', () => {
  const el = document.getElementById('watch-customizer-container');
  if (el) initCustomizer(el);
});
