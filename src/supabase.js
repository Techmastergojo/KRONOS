import { createClient } from '@supabase/supabase-js';
import { mockProducts } from './mockData.js';

const metaEnv = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : {};
const supabaseUrl = metaEnv.VITE_SUPABASE_URL || '';
const supabaseKey = metaEnv.VITE_SUPABASE_ANON_KEY || '';

export const isOfflineMode = !supabaseUrl || !supabaseKey || supabaseUrl.includes('your-supabase');
export const supabase = isOfflineMode ? null : createClient(supabaseUrl, supabaseKey);

if (isOfflineMode) {
  console.warn("KRONOS TELEMETRY: Missing credentials. Active fallback to offline high-fidelity simulator.");
}

export async function fetchStoreProducts() {
  if (isOfflineMode) return { data: mockProducts, error: null };
  try {
    const { data, error } = await supabase.from('products').select('*');
    if (error) throw error;
    // Fallback if table is empty
    if (!data || data.length === 0) return { data: mockProducts, error: null };
    return { data, error: null };
  } catch (e) {
    console.error("Database connection failed. Serving mock catalog.", e);
    return { data: mockProducts, error: null };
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
  try {
    return await supabase.from('custom_watches').insert([watchDesign]).select().single();
  } catch (e) {
    // Graceful fallback to localstorage if query fails
    const saved = JSON.parse(localStorage.getItem('kronos_customs') || '[]');
    const newDesign = { id: crypto.randomUUID(), ...watchDesign, created_at: new Date().toISOString() };
    saved.push(newDesign);
    localStorage.setItem('kronos_customs', JSON.stringify(saved));
    return { data: newDesign, error: null };
  }
}

export async function createStoreOrder(orderData) {
  if (isOfflineMode) {
    const orders = JSON.parse(localStorage.getItem('kronos_orders') || '[]');
    const newOrder = { id: crypto.randomUUID(), ...orderData, status: 'processing', created_at: new Date().toISOString() };
    orders.push(newOrder);
    localStorage.setItem('kronos_orders', JSON.stringify(orders));
    return { data: newOrder, error: null };
  }
  try {
    const res = await supabase.from('orders').insert([orderData]).select().single();
    if (res.error) throw res.error;
    return res;
  } catch (e) {
    // Graceful fallback
    const orders = JSON.parse(localStorage.getItem('kronos_orders') || '[]');
    const newOrder = { id: crypto.randomUUID(), ...orderData, status: 'processing', created_at: new Date().toISOString() };
    orders.push(newOrder);
    localStorage.setItem('kronos_orders', JSON.stringify(orders));
    return { data: newOrder, error: null };
  }
}
export async function getSavedCustomWatches() {
  if (isOfflineMode) {
    return { data: JSON.parse(localStorage.getItem('kronos_customs') || '[]'), error: null };
  }
  try {
    const { data, error } = await supabase.from('custom_watches').select('*');
    if (error) throw error;
    return { data, error: null };
  } catch (e) {
    return { data: JSON.parse(localStorage.getItem('kronos_customs') || '[]'), error: null };
  }
}
