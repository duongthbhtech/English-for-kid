import { describe, expect, it } from 'vitest';
import { normalizeProjectUrl, validateConfig } from '../supabase';
import { translateAuthError } from '../../hooks/useSync';

const URL_OK = 'https://abcdefghijkl.supabase.co';
const PUBLISHABLE = 'sb_publishable_' + 'A1b2C3d4E5f6G7h8I9j0K1l2M3';
const LEGACY_ANON =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlhdCI6MTcwMDAwMDAwMH0.' +
  'abcdefghijklmnopqrstuvwxyz1234567890ABCD';

describe('kiểm tra cấu hình Supabase', () => {
  it('nhận khoá publishable của dự án mới', () => {
    expect(validateConfig(URL_OK, PUBLISHABLE)).toBeNull();
  });

  it('nhận khoá anon JWT của dự án cũ', () => {
    expect(validateConfig(URL_OK, LEGACY_ANON)).toBeNull();
  });

  it('bỏ qua dấu / thừa ở cuối URL', () => {
    expect(validateConfig(URL_OK + '/', PUBLISHABLE)).toBeNull();
  });

  it('CHẶN secret key kiểu mới', () => {
    expect(validateConfig(URL_OK, 'sb_secret_' + 'X'.repeat(40))).toMatch(/SECRET/i);
  });

  it('CHẶN service_role key kiểu cũ', () => {
    const k = 'eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoic2VydmljZV9yb2xlIn0.sig_service_role_x';
    expect(validateConfig(URL_OK, k)).toMatch(/service_role/i);
  });

  it('từ chối URL không phải https', () => {
    expect(validateConfig('http://abc.supabase.co', PUBLISHABLE)).toMatch(/https/);
  });

  it('chấp nhận cả khi dán kèm đường dẫn API thừa (tự cắt bỏ)', () => {
    expect(validateConfig(URL_OK + '/rest/v1/', PUBLISHABLE)).toBeNull();
  });

  it('chấp nhận khi dán nguyên link dashboard thay vì Project URL', () => {
    const dash = 'https://supabase.com/dashboard/project/abcdefghijklmnop/settings/api-keys';
    expect(validateConfig(dash, PUBLISHABLE)).toBeNull();
  });

  it('từ chối khoá sai định dạng', () => {
    expect(validateConfig(URL_OK, 'khoa-bia-dat-khong-dung-dinh-dang-nhung-dai')).toMatch(/định dạng/);
  });

  it('từ chối khoá bị cắt ngắn', () => {
    expect(validateConfig(URL_OK, 'sb_publishable_abc')).toMatch(/ngắn|định dạng/);
  });
});

describe('suy ra Project URL', () => {
  const REF = 'abcdefghijklmnop';
  const EXPECTED = `https://${REF}.supabase.co`;

  it('nhận Project URL đầy đủ', () => {
    expect(normalizeProjectUrl(EXPECTED)).toBe(EXPECTED);
    expect(normalizeProjectUrl(EXPECTED + '/')).toBe(EXPECTED);
  });

  it('tự thêm https khi thiếu', () => {
    expect(normalizeProjectUrl(`${REF}.supabase.co`)).toBe(EXPECTED);
  });

  // Đây là trường hợp hay gặp nhất: trang API Keys chỉ hiện khoá, người dùng
  // không tìm thấy Project URL nên dán nguyên link trên thanh địa chỉ.
  it('lấy được ref từ link dashboard', () => {
    expect(normalizeProjectUrl(`https://supabase.com/dashboard/project/${REF}/settings/api-keys`)).toBe(EXPECTED);
    expect(normalizeProjectUrl(`https://supabase.com/dashboard/project/${REF}`)).toBe(EXPECTED);
  });

  it('nhận riêng project ref', () => {
    expect(normalizeProjectUrl(REF)).toBe(EXPECTED);
  });

  it('bỏ đường dẫn API thừa', () => {
    expect(normalizeProjectUrl(`${EXPECTED}/rest/v1/`)).toBe(EXPECTED);
  });

  it('bỏ khoảng trắng do sao chép', () => {
    expect(normalizeProjectUrl(`  ${EXPECTED}  `)).toBe(EXPECTED);
  });

  it('trả null khi không nhận ra', () => {
    expect(normalizeProjectUrl('')).toBeNull();
    expect(normalizeProjectUrl('abc')).toBeNull();
    expect(normalizeProjectUrl('http://khong-phai-supabase')).toBeNull();
  });
});

describe('dịch lỗi đăng nhập', () => {
  it('giải thích rõ khi email chưa xác nhận — kèm cách tắt yêu cầu đó', () => {
    const m = translateAuthError('Email not confirmed');
    expect(m).toMatch(/chưa xác nhận/i);
    expect(m).toMatch(/Confirm email/);
  });

  it('gợi ý tạo tài khoản khi sai thông tin đăng nhập', () => {
    expect(translateAuthError('Invalid login credentials')).toMatch(/Tạo tài khoản mới/);
  });

  it('gợi ý đăng nhập khi email đã tồn tại', () => {
    expect(translateAuthError('User already registered')).toMatch(/đã có tài khoản/i);
  });

  it('chỉ chỗ bật đăng ký khi dự án tắt signup', () => {
    expect(translateAuthError('Signups not allowed for this instance')).toMatch(/Allow new users to sign up/);
  });

  it('nói rõ khi không kết nối được', () => {
    expect(translateAuthError('Failed to fetch')).toMatch(/Kiểm tra mạng/);
  });

  it('giữ nguyên lỗi lạ thay vì nuốt mất', () => {
    expect(translateAuthError('Some brand new error')).toBe('Some brand new error');
  });
});
