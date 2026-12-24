import type { SupabaseClient } from '@supabase/supabase-js';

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
 * Suy ra Project URL từ bất cứ thứ gì người dùng dán vào.
 *
 * Vị trí "Project URL" trong dashboard Supabase bị đổi liên tục, nên thay vì bắt
 * bố mẹ đi tìm, ta chấp nhận cả 4 kiểu dán:
 *   - https://abcdxyz.supabase.co              (Project URL đầy đủ)
 *   - abcdxyz.supabase.co                      (thiếu https)
 *   - abcdxyz                                  (chỉ project ref)
 *   - https://supabase.com/dashboard/project/abcdxyz/settings/api-keys
 *                                              (dán nguyên link trên thanh địa chỉ)
 * Trả về null nếu không nhận ra.
 */
export function normalizeProjectUrl(input: string): string | null {
  const raw = input.trim().replace(/\s+/g, '');
  if (!raw) return null;

  // Dán nguyên link dashboard -> lấy project ref trong đường dẫn
  const dash = raw.match(/supabase\.(?:com|green)\/dashboard\/project\/([a-z0-9]{8,})/i);
  if (dash) return `https://${dash[1].toLowerCase()}.supabase.co`;

  // URL của chính dự án (có hoặc không có https, có thể kèm đường dẫn thừa)
  const host = raw.match(/^(?:https?:\/\/)?([a-z0-9-]{8,})\.supabase\.(co|in)\b/i);
  if (host) return `https://${host[1].toLowerCase()}.supabase.${host[2].toLowerCase()}`;

  // Chỉ project ref
  if (/^[a-z0-9]{15,}$/i.test(raw)) return `https://${raw.toLowerCase()}.supabase.co`;

  // Tên miền riêng / self-host: giữ nguyên nhưng bắt buộc https
  if (/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(raw)) {
    try {
      return new URL(raw).origin;
    } catch {
      return null;
    }
  }
  return null;
}

/**
 * Supabase có HAI thế hệ khoá:
 *   - mới:  sb_publishable_…  (công khai, dùng được)  /  sb_secret_…  (BÍ MẬT, cấm)
 *   - cũ:   anon JWT eyJ…     (công khai, dùng được)  /  service_role (BÍ MẬT, cấm)
 * Hàm này chấp nhận cả hai loại công khai và chặn cả hai loại bí mật.
 */
export function validateConfig(url: string, anonKey: string): string | null {
  const k = anonKey.trim();
  if (!normalizeProjectUrl(url))
    return 'Không nhận ra dự án. Dán Project URL (https://xxxx.supabase.co), hoặc chỉ project ref, hoặc nguyên link dashboard trên thanh địa chỉ.';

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

/**
 * Trả về null nếu gia đình chưa bật đồng bộ — app vẫn chạy offline bình thường.
 *
 * SDK Supabase được NẠP ĐỘNG: trước đây nó bị import tĩnh nên nằm trong gói
 * chính, tức mọi người đều tải ~230 KB cho một tính năng tuỳ chọn mà phần lớn
 * không bật. Nay chỉ tải khi gia đình thật sự kết nối dự án.
 */
export async function getClient(): Promise<SupabaseClient | null> {
  if (client) return client;
  const cfg = loadConfig();
  if (!cfg) return null;
  const { createClient } = await import('@supabase/supabase-js');
  if (client) return client; // tránh tạo hai lần khi gọi song song
  client = createClient(normalizeProjectUrl(cfg.url) ?? cfg.url, cfg.anonKey, {
    auth: { persistSession: true, autoRefreshToken: true, storageKey: 'kea.sb-auth' },
  });
  return client;
}

export function isSyncConfigured(): boolean {
  return loadConfig() !== null;
}
