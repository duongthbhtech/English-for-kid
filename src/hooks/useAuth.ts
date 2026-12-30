import { useCallback, useEffect, useMemo, useState } from 'react';
import { hashSecret, verifySecret } from '../utils/hash';
import { keepIfSame, onSynced } from '../utils/syncEvent';
import type { Account, AuthSession, Role } from '../types';

const ACCOUNTS_KEY = 'kea.accounts.v1';
const SESSION_KEY = 'kea.session.v1';

export const DEFAULT_ADMIN = { name: 'admin', password: 'admin123' };

function seedAccounts(): Account[] {
  return [
    {
      id: 'admin',
      name: DEFAULT_ADMIN.name,
      role: 'admin',
      avatar: '👨‍🏫',
      passwordHash: hashSecret(DEFAULT_ADMIN.password),
      createdAt: new Date().toISOString(),
    },
  ];
}

function loadAccounts(): Account[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return seedAccounts();
    const parsed = JSON.parse(raw) as Account[];
    if (!Array.isArray(parsed) || parsed.length === 0) return seedAccounts();
    // Always keep at least one admin so the family can never lock itself out.
    return parsed.some((a) => a.role === 'admin') ? parsed : [...seedAccounts(), ...parsed];
  } catch {
    return seedAccounts();
  }
}

function loadSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch {
    return null;
  }
}

export type LoginError = 'not-found' | 'wrong-password' | 'wrong-pin';

export function useAuth() {
  const [accounts, setAccounts] = useState<Account[]>(loadAccounts);
  const [session, setSession] = useState<AuthSession | null>(loadSession);

  useEffect(() => {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch {
      /* private mode: accounts stay in memory for this tab only */
    }
  }, [accounts]);

  useEffect(() => onSynced(() => setAccounts((prev) => keepIfSame(prev, loadAccounts()))), []);

  useEffect(() => {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  }, [session]);

  const currentUser = useMemo(
    () => (session ? (accounts.find((a) => a.id === session.accountId) ?? null) : null),
    [session, accounts],
  );

  const kids = useMemo(() => accounts.filter((a) => a.role === 'kid'), [accounts]);
  const admins = useMemo(() => accounts.filter((a) => a.role === 'admin'), [accounts]);

  const loginAdmin = useCallback(
    (name: string, password: string): LoginError | null => {
      const acc = accounts.find((a) => a.role === 'admin' && a.name.toLowerCase() === name.trim().toLowerCase());
      if (!acc) return 'not-found';
      if (!verifySecret(password, acc.passwordHash)) return 'wrong-password';
      setSession({ accountId: acc.id, role: 'admin' });
      return null;
    },
    [accounts],
  );

  const loginKid = useCallback(
    (accountId: string, pin?: string): LoginError | null => {
      const acc = accounts.find((a) => a.id === accountId);
      if (!acc) return 'not-found';
      if (acc.pinHash && !verifySecret(pin ?? '', acc.pinHash)) return 'wrong-pin';
      setSession({ accountId: acc.id, role: acc.role });
      return null;
    },
    [accounts],
  );

  const logout = useCallback(() => setSession(null), []);

  /**
   * `signIn` phải có khi tạo hồ sơ từ màn đăng nhập: `setAccounts` là bất đồng bộ nên
   * gọi `loginKid` ngay sau đó sẽ đọc mảng accounts cũ và báo 'not-found'. Ở đây ta mở
   * phiên thẳng bằng chính object vừa tạo. Trang quản trị KHÔNG truyền signIn để người
   * lớn không bị đăng xuất sang hồ sơ của bé.
   */
  const createKid = useCallback(
    (name: string, avatar: string, pin?: string, signIn = false): Account => {
      const acc: Account = {
        id: `kid-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
        name: name.trim() || 'Bé yêu',
        role: 'kid',
        avatar,
        pinHash: pin && pin.length >= 4 ? hashSecret(pin) : undefined,
        createdAt: new Date().toISOString(),
      };
      setAccounts((prev) => [...prev, acc]);
      if (signIn) setSession({ accountId: acc.id, role: 'kid' });
      return acc;
    },
    [],
  );

  const updateAccount = useCallback((id: string, patch: Partial<Pick<Account, 'name' | 'avatar'>>) => {
    setAccounts((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  }, []);

  const setKidPin = useCallback((id: string, pin: string) => {
    setAccounts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, pinHash: pin.length >= 4 ? hashSecret(pin) : undefined } : a)),
    );
  }, []);

  const changeAdminPassword = useCallback((id: string, newPassword: string) => {
    setAccounts((prev) => prev.map((a) => (a.id === id ? { ...a, passwordHash: hashSecret(newPassword) } : a)));
  }, []);

  const deleteAccount = useCallback(
    (id: string): boolean => {
      const target = accounts.find((a) => a.id === id);
      if (!target) return false;
      if (target.role === 'admin' && admins.length <= 1) return false;
      setAccounts((prev) => prev.filter((a) => a.id !== id));
      localStorage.removeItem(`kea.progress.v2.${id}`);
      setSession((s) => (s?.accountId === id ? null : s));
      return true;
    },
    [accounts, admins.length],
  );

  const isDefaultAdminPassword = useMemo(
    () => admins.some((a) => verifySecret(DEFAULT_ADMIN.password, a.passwordHash)),
    [admins],
  );

  const role: Role | null = currentUser?.role ?? null;

  return {
    accounts,
    kids,
    admins,
    currentUser,
    role,
    loginAdmin,
    loginKid,
    logout,
    createKid,
    updateAccount,
    setKidPin,
    changeAdminPassword,
    deleteAccount,
    isDefaultAdminPassword,
  };
}
