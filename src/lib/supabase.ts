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

/**
 * Supabase có HAI thế hệ khoá:
 *   - mới:  sb_publishable_…  (công khai, dùng được)  /  sb_secret_…  (BÍ MẬT, cấm)
 *   - cũ:   anon JWT eyJ…     (công khai, dùng được)  /  service_role (BÍ MẬT, cấm)
 * Hàm này chấp nhận cả hai loại công khai và chặn cả hai loại bí mật.
 */
export function validateConfig(url: string, anonKey: string): string | null {
  const u = url.trim().replace(/\/$/, '');
  const k = anonKey.trim();

  if (!/^https:\/\//i.test(u)) return 'Project URL phải bắt đầu bằng https://';
  if (/\/(rest|auth|storage)\//.test(u) || /\/v1/.test(u))
    return 'Dán Project URL thôi (https://xxxx.supabase.co), không kèm đường dẫn phía sau.';

  // Chặn khoá bí mật — quan trọng hơn mọi kiểm tra khác.
  if (/^sb_secret_/i.test(k))
    return 'Đây là SECRET key (sb_secret_…) — tuyệt đối không dán vào đây. Hãy lấy khoá Publishable.';
  if (/service_role/i.test(k))
    return 'Đây là service_role key — tuyệt đối không dán vào đây. Hãy lấy khoá anon public.';

  const isNew = /^sb_publishable_/.test(k);
  const isLegacyJwt = /^eyJ[\w-]+\.[\w-]+\.[\w-]+$/.test(k);
  if (!isNew && !isLegacyJwt)
    return 'Khoá không đúng định dạng. Phải bắt đầu bằng "sb_publishable_" (dự án mới) hoặc "eyJ" (dự án cũ).';
  if (k.length < 30) return 'Khoá trông quá ngắn — có thể bị thiếu khi sao chép.';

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
