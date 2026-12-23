import { describe, expect, it } from 'vitest';
import { validateConfig } from '../supabase';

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

  it('nhắc khi dán nhầm cả đường dẫn API', () => {
    expect(validateConfig(URL_OK + '/rest/v1/', PUBLISHABLE)).toMatch(/Project URL thôi/);
  });

  it('từ chối khoá sai định dạng', () => {
    expect(validateConfig(URL_OK, 'khoa-bia-dat-khong-dung-dinh-dang-nhung-dai')).toMatch(/định dạng/);
  });

  it('từ chối khoá bị cắt ngắn', () => {
    expect(validateConfig(URL_OK, 'sb_publishable_abc')).toMatch(/ngắn|định dạng/);
  });
});
