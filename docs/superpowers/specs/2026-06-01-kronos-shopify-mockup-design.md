# DESIGN SPEC: KRONOS — Custom Mechanical Chronographs Store Mockup

## 1. Overview & Vision
KRONOS is a premium, high-performance portfolio showcase designed to demonstrate freelance mastery in Shopify store setups, bespoke UI/UX designs, and advanced serverless backend engineering. The mockup is a dedicated custom watch customizer and dynamic e-commerce catalog featuring zero-lag hardware-accelerated animations, a bold cyber-industrial luxury theme, and a fully functional Supabase (Postgres) database integration.

---

## 2. Aesthetic & Visual Design Tokens

### Color Palette (Mechanical Telemetry)
*   **Background (Matte Obsidian/Steel)**: `#0A0A0C`
*   **Brushed Titanium (Base Card Panels)**: `#141416`
*   **Telemetry Border (Industrial Division)**: `#1E1E22`
*   **Screw / Rivet Highlights**: `#3A3A40`
*   **Accent A (Heat Plating/Copper)**: `#C58A58` (Copper-gold representing heavy bronze gearing)
*   **Accent B (Chronograph Seconds/Active States)**: `#FF4500` (High-contrast warning orange-red)
*   **High-contrast Telemetry text**: `#E5E5EB`
*   **Subtle Specs text**: `#7A7A85`

### Typography
*   **Editorial Headers**: `Syne` (Google Fonts, Bold, Wide Geometric Sans-Serif)
*   **Technical / Numeric readout**: `Share Tech Mono` (Google Fonts, Technical monospace dial font)
*   **Body & Descriptions**: `Space Grotesk` (Google Fonts, High-readability neo-grotesque)

### Graphic Styles
*   **No flat black**: Base background utilizes a dynamic micro-grid pattern overlaid with an SVG noise texture to mimic brushed metallic plates.
*   **Industrial Borders**: Thin, solid, structured borders (`1px solid #1E1E22`) with exposed metallic corner highlights and hex-screw icon layouts.
*   **Ticking Sweep**: Custom mechanical second-hand ticking sweep built on CSS transforms.

---

## 3. Database Schema (Supabase)

```sql
-- Dynamic Shop Catalog Table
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

-- Custom Watch Configurations Table
CREATE TABLE IF NOT EXISTS custom_watches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  dial_style VARCHAR(100) NOT NULL,
  strap_style VARCHAR(100) NOT NULL,
  hands_style VARCHAR(100) NOT NULL,
  bezel_style VARCHAR(100) NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Mock Purchases Order Table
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

---

## 4. Web Application Architecture

### Technical Stack
*   **Core**: Vanilla HTML5, CSS3, ES6 Javascript
*   **Bundler/Dev Server**: Vite (ultra-lightweight compilation)
*   **Database Client**: Supabase JS SDK

### Key File Mapping
1.  `/index.html` - Semantic structure containing dedicated grid layout shells for pages.
2.  `/index.css` - Declares central CSS design tokens, custom cursors, animations, and specific Bento layout grids.
3.  `/src/main.js` - Single-source core controller. Runs route initialization and event listeners.
4.  `/src/router.js` - Dynamic hash-based routing engine to swap pages with hardware-accelerated fades.
5.  `/src/supabase.js` - Supabase connectivity client with automated local database fallback logic.
6.  `/src/customizer.js` - Interactive customizer manager. Aligns high-precision SVG watch component vectors, swapping dials, hands, cases, and bands cleanly with physical spring offsets.

---

## 5. Micro-Animations & Hardware Acceleration
*   **Spring Assembly Transition**: Triggered during customizer updates:
    ```css
    @keyframes assembly-blowout {
      0% { transform: scale(1) translateZ(0); opacity: 1; }
      30% { transform: scale(1.15) translateZ(0); opacity: 0.85; filter: brightness(1.2); }
      100% { transform: scale(1) translateZ(0); opacity: 1; filter: brightness(1); }
    }
    ```
*   **Slow-rotating Machinery**: Interlocking grid of background gears:
    ```css
    .gear-spin-cw {
      animation: rotate-cw 30s linear infinite;
      will-change: transform;
    }
    .gear-spin-ccw {
      animation: rotate-ccw 35s linear infinite;
      will-change: transform;
    }
    ```
*   **Sweeping mechanical seconds**:
    ```css
    .watch-second-hand {
      animation: sweep-second 60s steps(60) infinite;
      will-change: transform;
    }
    ```

---

## 6. Offline Mock Mode (Zero-Lag Failure Protection)
If the project runs locally without loaded Supabase Environment variables, the site will alert the user via an engineered red warning telemetry panel and immediately activate **local-first mock storage**:
*   Stores custom watch configurations to `localStorage`.
*   Stores purchase orders in memory to demonstrate checkout successes without API lag.
