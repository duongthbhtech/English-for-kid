import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const CONFIG_KEY = 'kea.supabase.v1';

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

/**
 * Cấu hình do bố mẹ dán vào trang quản trị, không nhúng cứng trong mã nguồn.
 * Nhờ vậy bật/tắt đồng bộ không cần build lại và không ai phải gửi khoá cho ai.
 *
 * anon key là khoá CÔNG KHAI theo thiết kế của Supabase — an toàn khi nằm ở phía
 * trình duyệt, vì Row Level Security mới là thứ chặn truy cập trái phép.
 * Tuyệt đối không dán service_role key vào đây.
 */
export function loadConfig(): SupabaseConfig | null {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as SupabaseConfig;
    return c.url && c.anonKey ? c : null;
  } catch {
    return null;
  }
}

export function saveConfig(c: SupabaseConfig | null) {
  if (c) localStorage.setItem(CONFIG_KEY, JSON.stringify(c));
  else localStorage.removeItem(CONFIG_KEY);
  client = null;
}

export function validateConfig(url: string, anonKey: string): string | null {
  const u = url.trim();
  const k = anonKey.trim();
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(u))
    return 'Project URL phải có dạng https://xxxx.supabase.co';
  if (k.length < 40) return 'Anon key trông quá ngắn — kiểm tra lại.';
  if (/service_role/i.test(k)) return 'Đây là service_role key — TUYỆT ĐỐI không dùng. Hãy lấy anon/public key.';
  return null;
}

let client: SupabaseClient | null = null;

/** Trả về null nếu gia đình chưa bật đồng bộ — app vẫn chạy offline bình thường. */
export function getClient(): SupabaseClient | null {
  if (client) return client;
  const cfg = loadConfig();
  if (!cfg) return null;
  client = createClient(cfg.url.replace(/\/$/, ''), cfg.anonKey, {
    auth: { persistSession: true, autoRefreshToken: true, storageKey: 'kea.sb-auth' },
  });
  return client;
}

export function isSyncConfigured(): boolean {
  return loadConfig() !== null;
}
