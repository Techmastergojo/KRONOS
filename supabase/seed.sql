INSERT INTO products (name, slug, price, description, specs, image_url) VALUES
('KRONOS Apex Titan', 'kronos-apex-titan', 2400.00, 'Ultra-lightweight titanium chronograph casing with raw exposed mechanical balance wheel.', '{"movement": "Automatic Calibre K-1", "waterproof": "100m", "power_reserve": "72 Hours", "materials": "Grade 5 Titanium"}', ''),
('KRONOS Void Stealth', 'kronos-void-stealth', 2800.00, 'Matte carbon fiber bezel with dark open-heart telemetry design, stealth DLC indicators.', '{"movement": "Tourbillon Calibre K-4", "waterproof": "50m", "power_reserve": "48 Hours", "materials": "Forged Carbon"}', ''),
('KRONOS Bronze Vulcan', 'kronos-bronze-vulcan', 2100.00, 'Brushed acid-washed bronze core casing featuring glowing mechanical orange second hand indicators.', '{"movement": "Manual Calibre K-2", "waterproof": "150m", "power_reserve": "60 Hours", "materials": "Marine Bronze"}', '')
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  price = EXCLUDED.price,
  description = EXCLUDED.description,
  specs = EXCLUDED.specs,
  image_url = EXCLUDED.image_url;
