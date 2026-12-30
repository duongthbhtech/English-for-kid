import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import type { Account, Exam } from '../../types';
import { useAuth } from '../useAuth';
import { useContent } from '../useContent';
import { useSync } from '../useSync';

const exam = { id: 'de-1', title: 'Đề của mẹ', sections: [] } as unknown as Exam;
const db = { exams: [] as Exam[], kids: [] as unknown[] };

vi.mock('../../lib/supabase', async (orig) => {
  const session = { user: { id: 'family', email: 'x@example.com' } };
  const table = (name: string) => {
    const data = name === 'kids' ? db.kids : [];
    return {
      select: () => ({
        eq: () => Object.assign(Promise.resolve({ data, error: null }), {
          maybeSingle: async () => ({ data: { custom_topics: [], hidden_ids: [], private_exams: db.exams }, error: null }),
        }),
      }),
      upsert: async () => ({ error: null }),
    };
  };
  const client = {
    auth: {
      getSession: async () => ({ data: { session } }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
    },
    from: table,
  };
  return { ...(await orig<object>()), isSyncConfigured: () => true, getClient: async () => client };
});

beforeEach(() => {
  localStorage.clear();
  db.exams = [];
  db.kids = [];
});

const setup = () => renderHook(() => ({ auth: useAuth(), content: useContent(), sync: useSync() }));

it('mở app ở máy khác: đề và hồ sơ bé hiện ngay, không cần tải lại trang', async () => {
  db.exams = [exam];
  db.kids = [{ id: 'k1', name: 'Bi', role: 'kid', avatar: '🦊', pin_hash: null, created_at: '2026-01-01' }];
  const { result } = setup();
  expect(result.current.content.privateExams).toEqual([]);
  await waitFor(() => expect(result.current.content.privateExams).toEqual([exam]));
  expect(result.current.auth.kids.map((k: Account) => k.name)).toEqual(['Bi']);
  expect(result.current.auth.admins).toHaveLength(1);
});

it('app để mở sẵn, quay lại thì tự kéo đề mới; không có gì mới thì giữ nguyên object', async () => {
  const { result } = setup();
  await waitFor(() => expect(result.current.sync.lastSync).not.toBe(''));
  const before = result.current.content.allTopics;
  db.exams = [exam];
  act(() => void document.dispatchEvent(new Event('visibilitychange')));
  await waitFor(() => expect(result.current.content.privateExams).toEqual([exam]));
  expect(result.current.content.allTopics).toBe(before);
});
