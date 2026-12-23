import type { Account, Topic, UserProgress } from '../types';

export const BUNDLE_KIND = 'kids-english-adventure-backup';

export interface ContentBundle {
  customTopics: Topic[];
  hiddenIds: string[];
}

export interface Bundle {
  kind: typeof BUNDLE_KIND;
  version: 1;
  exportedAt: string;
  content: ContentBundle;
  /** Present only in a full backup — profiles are personal data, so they are opt-in. */
  accounts?: Account[];
  progress?: Record<string, UserProgress>;
}

const KEYS = {
  accounts: 'kea.accounts.v1',
  customTopics: 'kea.customTopics.v1',
  hiddenTopics: 'kea.hiddenTopics.v1',
  progressPrefix: 'kea.progress.v2.',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function buildBundle(includeProfiles: boolean): Bundle {
  const bundle: Bundle = {
    kind: BUNDLE_KIND,
    version: 1,
    exportedAt: new Date().toISOString(),
    content: {
      customTopics: readJson<Topic[]>(KEYS.customTopics, []),
      hiddenIds: readJson<string[]>(KEYS.hiddenTopics, []),
    },
  };

  if (includeProfiles) {
    const accounts = readJson<Account[]>(KEYS.accounts, []);
    bundle.accounts = accounts;
    bundle.progress = Object.fromEntries(
      accounts
        .map((a) => [a.id, readJson<UserProgress | null>(`${KEYS.progressPrefix}${a.id}`, null)] as const)
        .filter(([, p]) => p !== null) as [string, UserProgress][],
    );
  }

  return bundle;
}

export function parseBundle(raw: string): { bundle: Bundle } | { error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { error: 'File không phải JSON hợp lệ.' };
  }
  const b = parsed as Partial<Bundle>;
  if (b?.kind !== BUNDLE_KIND) return { error: 'Đây không phải file sao lưu của Kids English Adventure.' };
  if (!b.content || !Array.isArray(b.content.customTopics)) return { error: 'File sao lưu thiếu phần nội dung.' };
  return {
    bundle: {
      kind: BUNDLE_KIND,
      version: 1,
      exportedAt: typeof b.exportedAt === 'string' ? b.exportedAt : new Date().toISOString(),
      content: {
        customTopics: b.content.customTopics,
        hiddenIds: Array.isArray(b.content.hiddenIds) ? b.content.hiddenIds : [],
      },
      accounts: Array.isArray(b.accounts) ? b.accounts : undefined,
      progress: b.progress && typeof b.progress === 'object' ? b.progress : undefined,
    },
  };
}

/** Writes profiles + progress straight to storage. The caller must reload afterwards. */
export function applyProfiles(bundle: Bundle): number {
  if (!bundle.accounts?.length) return 0;
  localStorage.setItem(KEYS.accounts, JSON.stringify(bundle.accounts));
  for (const [id, progress] of Object.entries(bundle.progress ?? {})) {
    localStorage.setItem(`${KEYS.progressPrefix}${id}`, JSON.stringify(progress));
  }
  return bundle.accounts.length;
}

export function downloadJson(filename: string, text: string) {
  const blob = new Blob([text], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Give the browser a tick to start the download before releasing the blob.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function backupFilename(includeProfiles: boolean): string {
  const date = new Date().toISOString().slice(0, 10);
  return `kea-${includeProfiles ? 'full' : 'noi-dung'}-${date}.json`;
}

export async function fetchBundle(url: string): Promise<{ bundle: Bundle } | { error: string }> {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return { error: `Server trả về ${res.status}.` };
    return parseBundle(await res.text());
  } catch {
    return { error: 'Không tải được URL (kiểm tra mạng hoặc CORS của host).' };
  }
}
