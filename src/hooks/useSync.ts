import { useCallback, useEffect, useRef, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  getClient,
  isSyncConfigured,
  loadConfig,
  normalizeProjectUrl,
  saveConfig,
  validateConfig,
} from '../lib/supabase';
import { mergeProgress } from '../utils/mergeProgress';
import { announceSynced } from '../utils/syncEvent';
import { loadProgressFor } from './useProgress';
import { defaultProgress } from './useProgress';
import type { Account, Exam, Topic, UserProgress } from '../types';

const LOCAL_KEYS = {
  accounts: 'kea.accounts.v1',
  progressPrefix: 'kea.progress.v2.',
  customTopics: 'kea.customTopics.v1',
  hiddenTopics: 'kea.hiddenTopics.v1',
  privateExams: 'kea.privateExams.v1',
  lastSync: 'kea.lastSync.v1',
} as const;

export type SyncState = 'off' | 'signed-out' | 'idle' | 'syncing' | 'error';

export type SignUpResult =
  | { status: 'signed-in' }
  /** Supabase đang bật xác nhận email — phải mở email bấm link, hoặc tắt yêu cầu đó. */
  | { status: 'needs-confirmation' }
  | { status: 'already-exists' }
  | { status: 'error'; message: string };

/** Dịch các lỗi auth hay gặp sang tiếng Việt kèm cách xử lý. */
export function translateAuthError(msg: string): string {
  const m = msg.toLowerCase();
  if (m.includes('email not confirmed'))
    return 'Email chưa xác nhận. Mở hộp thư bấm link xác nhận, hoặc vào Supabase → Authentication → Sign In / Providers → Email và tắt "Confirm email".';
  if (m.includes('invalid login credentials'))
    return 'Sai email hoặc mật khẩu. Nếu chưa từng tạo tài khoản thì bấm "Tạo tài khoản mới".';
  if (m.includes('user already registered') || m.includes('already been registered'))
    return 'Email này đã có tài khoản — hãy bấm "Đã có tài khoản" rồi đăng nhập.';
  if (m.includes('password should be at least'))
    return 'Mật khẩu quá ngắn — cần ít nhất 6 ký tự.';
  if (m.includes('unable to validate email') || m.includes('invalid email'))
    return 'Địa chỉ email không hợp lệ.';
  if (m.includes('signups not allowed') || m.includes('signup is disabled'))
    return 'Dự án đang tắt đăng ký. Vào Supabase → Authentication → Sign In / Providers → bật "Allow new users to sign up".';
  if (m.includes('failed to fetch') || m.includes('networkerror'))
    return 'Không kết nối được tới dự án. Kiểm tra mạng và địa chỉ dự án đã dán.';
  return msg;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Đồng bộ kiểu offline-first: máy vẫn là nguồn chính, app chạy được cả khi mất
 * mạng hay chưa bật đồng bộ. Mỗi lần đồng bộ là KÉO VỀ → GỘP → ĐẨY LÊN, nên
 * chơi ở hai máy khác nhau không bên nào mất dữ liệu (xem mergeProgress).
 */
export function useSync() {
  const [configured, setConfigured] = useState(isSyncConfigured);
  const [session, setSession] = useState<Session | null>(null);
  const [state, setState] = useState<SyncState>(configured ? 'signed-out' : 'off');
  const [error, setError] = useState('');
  const [lastSync, setLastSync] = useState(() => localStorage.getItem(LOCAL_KEYS.lastSync) ?? '');
  const running = useRef(false);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    let cancelled = false;

    void (async () => {
      const sb = await getClient();
      if (cancelled) return;
      if (!sb) {
        setState('off');
        return;
      }
      const { data } = await sb.auth.getSession();
      if (cancelled) return;
      setSession(data.session);
      setState(data.session ? 'idle' : 'signed-out');

      const { data: sub } = sb.auth.onAuthStateChange((_e, s) => {
        setSession(s);
        setState(s ? 'idle' : 'signed-out');
      });
      unsub = () => sub.subscription.unsubscribe();
    })();

    return () => {
      cancelled = true;
      unsub?.();
    };
  }, [configured]);

  const connect = useCallback((url: string, anonKey: string): string | null => {
    const err = validateConfig(url, anonKey);
    if (err) return err;
    saveConfig({ url: normalizeProjectUrl(url)!, anonKey: anonKey.trim() });
    setConfigured(true);
    setError('');
    return null;
  }, []);

  const disconnect = useCallback(async () => {
    const sb = await getClient();
    await sb?.auth.signOut();
    saveConfig(null);
    setConfigured(false);
    setSession(null);
    setState('off');
  }, []);

  /**
   * Kết quả đăng ký. Supabase mặc định BẮT XÁC NHẬN EMAIL: khi đó signUp thành
   * công nhưng KHÔNG tạo phiên, nên nếu chỉ xem `error` thì màn hình sẽ báo
   * "đã tạo tài khoản" rồi đứng im — người dùng không biết phải làm gì tiếp.
   */
  const signUp = useCallback(
    async (email: string, password: string): Promise<SignUpResult> => {
      const sb = await getClient();
      if (!sb) return { status: 'error', message: 'Chưa kết nối Supabase.' };

      const { data, error: e } = await sb.auth.signUp({ email: email.trim(), password });
      if (e) return { status: 'error', message: translateAuthError(e.message) };

      // Supabase cố tình không nói thẳng "email đã tồn tại" (tránh dò tài khoản);
      // dấu hiệu là user trả về với mảng identities rỗng.
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        return { status: 'already-exists' };
      }
      if (!data.session) return { status: 'needs-confirmation' };
      return { status: 'signed-in' };
    },
    [],
  );

  const signIn = useCallback(async (email: string, password: string): Promise<string | null> => {
    const sb = await getClient();
    if (!sb) return 'Chưa kết nối Supabase.';
    const { error: e } = await sb.auth.signInWithPassword({ email: email.trim(), password });
    if (e) return translateAuthError(e.message);
    return null;
  }, []);

  const signOut = useCallback(async () => {
    const sb = await getClient();
    await sb?.auth.signOut();
  }, []);

  /** Một vòng đồng bộ đầy đủ. Trả về chuỗi lỗi, hoặc null nếu xong. */
  const syncNow = useCallback(async (): Promise<string | null> => {
    const sb = await getClient();
    const familyId = session?.user?.id;
    if (!sb || !familyId) return 'Chưa đăng nhập tài khoản gia đình.';
    if (running.current) return null;
    running.current = true;
    setState('syncing');
    setError('');

    try {
      /* ---------- 1. Hồ sơ các bé ---------- */
      const localAccounts = readJson<Account[]>(LOCAL_KEYS.accounts, []);
      const { data: remoteKids, error: kidsErr } = await sb
        .from('kids')
        .select('id,name,role,avatar,pin_hash,created_at')
        .eq('family_id', familyId);
      if (kidsErr) throw kidsErr;

      const byId = new Map<string, Account>();
      for (const r of remoteKids ?? []) {
        byId.set(r.id, {
          id: r.id,
          name: r.name,
          role: r.role as Account['role'],
          avatar: r.avatar,
          pinHash: r.pin_hash ?? undefined,
          createdAt: r.created_at,
        });
      }
      // Hồ sơ ở máy này được ưu tiên (bố mẹ vừa sửa tên/avatar ở đây).
      for (const a of localAccounts) byId.set(a.id, a);
      const mergedAccounts = [...byId.values()];

      const kidRows = mergedAccounts
        .filter((a) => a.role === 'kid')
        .map((a) => ({
          id: a.id,
          family_id: familyId,
          name: a.name,
          role: a.role,
          avatar: a.avatar,
          pin_hash: a.pinHash ?? null,
          created_at: a.createdAt,
        }));
      if (kidRows.length) {
        const { error: e } = await sb.from('kids').upsert(kidRows, { onConflict: 'id' });
        if (e) throw e;
      }
      localStorage.setItem(LOCAL_KEYS.accounts, JSON.stringify(mergedAccounts));

      /* ---------- 2. Tiến độ từng bé ---------- */
      const { data: remoteProgress, error: pErr } = await sb
        .from('progress')
        .select('kid_id,data,updated_at')
        .eq('family_id', familyId);
      if (pErr) throw pErr;
      const remoteById = new Map((remoteProgress ?? []).map((r) => [r.kid_id, r]));

      const progressRows: { kid_id: string; family_id: string; data: UserProgress }[] = [];
      for (const kid of mergedAccounts.filter((a) => a.role === 'kid')) {
        const local = loadProgressFor(kid.id);
        const remote = remoteById.get(kid.id);
        const merged = remote
          ? mergeProgress(local, { ...defaultProgress, ...(remote.data as UserProgress) }, { aNewer: true })
          : local;
        localStorage.setItem(`${LOCAL_KEYS.progressPrefix}${kid.id}`, JSON.stringify(merged));
        progressRows.push({ kid_id: kid.id, family_id: familyId, data: merged });
      }
      if (progressRows.length) {
        const { error: e } = await sb.from('progress').upsert(progressRows, { onConflict: 'kid_id' });
        if (e) throw e;
      }

      /* ---------- 3. Nội dung bố mẹ soạn ---------- */
      const { data: remoteContent, error: cErr } = await sb
        .from('content')
        .select('custom_topics,hidden_ids,private_exams,updated_at')
        .eq('family_id', familyId)
        .maybeSingle();
      if (cErr) throw cErr;

      const localTopics = readJson<Topic[]>(LOCAL_KEYS.customTopics, []);
      const localHidden = readJson<string[]>(LOCAL_KEYS.hiddenTopics, []);
      const localExams = readJson<Exam[]>(LOCAL_KEYS.privateExams, []);

      const mergeById = <T extends { id: string }>(a: T[], b: T[]): T[] => {
        const m = new Map(b.map((x) => [x.id, x]));
        for (const x of a) m.set(x.id, x); // bản ở máy này thắng
        return [...m.values()];
      };

      const topics = mergeById(localTopics, (remoteContent?.custom_topics as Topic[]) ?? []);
      const exams = mergeById(localExams, (remoteContent?.private_exams as Exam[]) ?? []);
      const hidden = [...new Set([...localHidden, ...(((remoteContent?.hidden_ids as string[]) ?? []))])];

      localStorage.setItem(LOCAL_KEYS.customTopics, JSON.stringify(topics));
      localStorage.setItem(LOCAL_KEYS.hiddenTopics, JSON.stringify(hidden));
      localStorage.setItem(LOCAL_KEYS.privateExams, JSON.stringify(exams));

      const { error: upErr } = await sb.from('content').upsert(
        {
          family_id: familyId,
          custom_topics: topics,
          hidden_ids: hidden,
          private_exams: exams,
        },
        { onConflict: 'family_id' },
      );
      if (upErr) throw upErr;

      const stamp = new Date().toISOString();
      localStorage.setItem(LOCAL_KEYS.lastSync, stamp);
      setLastSync(stamp);
      setState('idle');
      return null;
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Lỗi không xác định khi đồng bộ.';
      setError(msg);
      setState('error');
      return msg;
    } finally {
      running.current = false;
      announceSynced();
    }
  }, [session]);

  // Đăng nhập xong là kéo dữ liệu về ngay.
  useEffect(() => {
    if (session) void syncNow();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user?.id]);

  // App trên iPad hay nằm sẵn trong máy nhiều ngày, không tải lại: quay lại app là kéo về.
  useEffect(() => {
    if (!session) return;
    const onVisible = () => {
      if (document.visibilityState === 'visible') void syncNow();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [session, syncNow]);

  return {
    configured,
    config: loadConfig(),
    session,
    email: session?.user?.email ?? '',
    state,
    error,
    lastSync,
    connect,
    disconnect,
    signUp,
    signIn,
    signOut,
    syncNow,
  };
}
