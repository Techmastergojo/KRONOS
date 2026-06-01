import { saveCustomWatch } from './supabase.js';
import { cart, updateCartUI } from './shop.js';

function openDrawer() {
  document.getElementById('cart-drawer')?.classList.add('open');
  updateCartUI();
}

/* ── SVG Watch Preview ─────────────────────── */
function watchSVG(dial, strap, hands, bezel) {
  const dials   = { 'carbon':  '#151518', 'openheart': '#1F1E19', 'obsidian': '#09090B' };
  const straps  = { 'titanium':'#4E4E54', 'orange':    '#c9a96e', 'steel':    '#7A7A82' };
  const handC   = { 'gold':    '#c9a96e', 'green':     '#34C759', 'chrome':   '#E5E5EB' };
  const bezels  = { 'carbon':  '#2A2A2E', 'gold':      '#c9a96e', 'steel':    '#AEAEB2' };

  const gears = dial === 'openheart' ? `
    <circle cx="170" cy="210" r="30" fill="#0A0A0C" stroke="#2A2A2E" stroke-width="1"/>
    <circle cx="210" cy="225" r="28" fill="#0A0A0C" stroke="#2A2A2E" stroke-width="1"/>
    <g transform="translate(170,210)">
      <circle r="24" fill="none" stroke="#c9a96e" stroke-dasharray="8,4" stroke-width="4" class="gear-cw"/>
      <circle r="16" fill="none" stroke="#c9a96e" stroke-width="1.5"/>
      <line x1="-16" y1="0" x2="16" y2="0" stroke="#c9a96e"/>
      <line x1="0" y1="-16" x2="0" y2="16" stroke="#c9a96e"/>
    </g>
    <g transform="translate(210,225)">
      <circle r="22" fill="none" stroke="#AEAEB2" stroke-dasharray="6,3" stroke-width="3" class="gear-ccw"/>
      <circle r="14" fill="none" stroke="#AEAEB2" stroke-width="1"/>
      <line x1="-14" y1="0" x2="14" y2="0" stroke="#AEAEB2" stroke-width=".75"/>
      <line x1="0" y1="-14" x2="0" y2="16" stroke="#AEAEB2" stroke-width=".75"/>
    </g>` : '';

  return `
  <svg viewBox="0 0 400 400" width="100%" style="max-width:360px;filter:drop-shadow(0 12px 32px rgba(0,0,0,.6))">
    <rect x="160" y="270" width="80" height="110" rx="8" fill="${straps[strap]}" stroke="#1E1E22" stroke-width="2"/>
    <rect x="160" y="20" width="80" height="110" rx="8" fill="${straps[strap]}" stroke="#1E1E22" stroke-width="2"/>
    <circle cx="200" cy="200" r="112" fill="#141416" stroke="#3A3A40" stroke-width="3"/>
    <circle cx="200" cy="200" r="96" fill="none" stroke="${bezels[bezel]}" stroke-width="10"/>
    <circle cx="200" cy="200" r="91" fill="${dials[dial]}"/>
    ${gears}
    <line x1="200" y1="112" x2="200" y2="120" stroke="#E5E5EB" stroke-width="2"/>
    <line x1="200" y1="280" x2="200" y2="288" stroke="#E5E5EB" stroke-width="2"/>
    <line x1="112" y1="200" x2="120" y2="200" stroke="#E5E5EB" stroke-width="2"/>
    <line x1="280" y1="200" x2="288" y2="200" stroke="#E5E5EB" stroke-width="2"/>
    <circle cx="200" cy="200" r="82" fill="none" stroke="#2C2C2E" stroke-dasharray="2,8" stroke-width="2"/>
    <g transform="translate(200,200) rotate(140)">
      <line x1="0" y1="0" x2="0" y2="-46" stroke="#E5E5EB" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g transform="translate(200,200) rotate(315)">
      <line x1="0" y1="0" x2="0" y2="-68" stroke="#E5E5EB" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g transform="translate(200,200)">
      <g class="hand-sweeper">
        <line x1="0" y1="18" x2="0" y2="-82" stroke="${handC[hands]}" stroke-width="1.5"/>
        <circle r="5.5" fill="#141416" stroke="${handC[hands]}" stroke-width="2"/>
      </g>
    </g>
  </svg>`;
}

/* ── State ─────────────────────────────────── */
let config = { dial:'carbon', strap:'orange', hands:'gold', bezel:'steel' };

const labels = {
  dial:  { carbon:'Carbon', openheart:'Open Heart', obsidian:'Obsidian' },
  strap: { titanium:'Titanium', orange:'Leather Gold', steel:'Steel Mesh' },
  hands: { gold:'Gold', green:'Green', chrome:'Chrome' },
  bezel: { carbon:'Forged Carbon', gold:'Brushed Gold', steel:'Polished Steel' }
};

/* ── Render ────────────────────────────────── */
export function renderCustomizer(el) {
  function draw() {
    el.innerHTML = `
      <div class="customizer-grid">
        <div class="customizer-preview">
          ${watchSVG(config.dial, config.strap, config.hands, config.bezel)}
        </div>

        <div class="customizer-controls">
          ${controlGroup('Dial', 'dial')}
          ${controlGroup('Strap', 'strap')}
          ${controlGroup('Second Hand', 'hands')}
          ${controlGroup('Bezel', 'bezel')}
          <div class="customizer-price-row">
            <span class="customizer-price">$2,950.00</span>
            <button class="btn-primary" id="custom-add-cart">Add to Cart</button>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('.opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        config[btn.dataset.type] = btn.dataset.val;
        draw();
      });
    });

    el.querySelector('#custom-add-cart')?.addEventListener('click', async () => {
      await saveCustomWatch({
        dial_style: config.dial,
        strap_style: config.strap,
        hands_style: config.hands,
        bezel_style: config.bezel,
        total_price: 2950.00
      });

      cart.add({
        id: `custom-${Date.now()}`,
        name: `Custom Build — ${labels.dial[config.dial]} / ${labels.strap[config.strap]}`,
        price: 2950.00,
        image_url: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=200&q=60'
      });
      openDrawer();
    });
  }

  function controlGroup(title, type) {
    return `
      <div class="control-group">
        <p class="control-label">${title}</p>
        <div class="control-options">
          ${Object.entries(labels[type]).map(([val, label]) =>
            `<button class="opt-btn ${config[type] === val ? 'selected' : ''}" data-type="${type}" data-val="${val}">${label}</button>`
          ).join('')}
        </div>
      </div>
    `;
  }

  draw();
}
