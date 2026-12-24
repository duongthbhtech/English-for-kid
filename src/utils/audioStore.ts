/**
 * Kho mp3 của bé, nằm trong IndexedDB của chính trình duyệt.
 *
 * Vì sao không để mp3 trong repo: đây là bản thu có bản quyền của nhà xuất bản,
 * còn repo này công khai trên GitHub Pages. Bố mẹ tự nạp file từ máy mình vào kho,
 * file nằm lại trên thiết bị, không đi đâu cả. Mất kho thì app tự đọc lại bằng
 * SpeechSynthesis như trước, không màn hình nào vỡ.
 */

const DB_NAME = 'kea-audio';
const DB_VERSION = 1;
const STORE = 'clips';

export interface AudioClipInfo {
  key: string;
  bytes: number;
  type: string;
  addedAt: string;
}

interface StoredClip extends AudioClipInfo {
  blob: Blob;
}

/** jsdom và mọi trình duyệt chặn IndexedDB đều rơi vào đây — app vẫn chạy, chỉ là không có mp3. */
export function audioSupported(): boolean {
  return typeof indexedDB !== 'undefined';
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE)) {
          req.result.createObjectStore(STORE, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    // Lần mở hỏng thì đừng giữ lời hứa hỏng lại mãi mãi.
    dbPromise.catch(() => {
      dbPromise = null;
    });
  }
  return dbPromise;
}

function run<T>(mode: IDBTransactionMode, fn: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(STORE, mode);
        const req = fn(tx.objectStore(STORE));
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      }),
  );
}

/** Tên file → khoá: bỏ đường dẫn, bỏ đuôi, hạ chữ thường, để trùng khớp dễ dãi. */
export function audioKeyFromFileName(name: string): string {
  return name.split('/').pop()!.replace(/\.[a-z0-9]+$/i, '').trim().toLowerCase();
}

export async function putAudio(key: string, blob: Blob): Promise<void> {
  if (!audioSupported()) throw new Error('Trình duyệt này không cho lưu âm thanh.');
  const clip: StoredClip = {
    key,
    blob,
    bytes: blob.size,
    type: blob.type || 'audio/mpeg',
    addedAt: new Date().toISOString(),
  };
  await run('readwrite', (s) => s.put(clip));
  revoke(key);
}

export async function listAudio(): Promise<AudioClipInfo[]> {
  if (!audioSupported()) return [];
  try {
    const all = await run<StoredClip[]>('readonly', (s) => s.getAll() as IDBRequest<StoredClip[]>);
    return all
      .map(({ key, bytes, type, addedAt }) => ({ key, bytes, type, addedAt }))
      .sort((a, b) => a.key.localeCompare(b.key));
  } catch {
    return [];
  }
}

export async function deleteAudio(key: string): Promise<void> {
  if (!audioSupported()) return;
  await run('readwrite', (s) => s.delete(key));
  revoke(key);
}

export async function clearAudio(): Promise<void> {
  if (!audioSupported()) return;
  await run('readwrite', (s) => s.clear());
  for (const key of [...urls.keys()]) revoke(key);
}

/** URL đã tạo được giữ lại để bấm nghe lại không phải đọc đĩa lần nữa. */
const urls = new Map<string, string>();

function revoke(key: string) {
  const url = urls.get(key);
  if (url) {
    URL.revokeObjectURL(url);
    urls.delete(key);
  }
}

/** null = chưa nạp file này, màn hình gọi phải tự lùi về giọng máy. */
export async function getAudioUrl(key: string): Promise<string | null> {
  if (!audioSupported()) return null;
  const cached = urls.get(key);
  if (cached) return cached;
  try {
    const clip = await run<StoredClip | undefined>(
      'readonly',
      (s) => s.get(key) as IDBRequest<StoredClip | undefined>,
    );
    if (!clip) return null;
    const url = URL.createObjectURL(clip.blob);
    urls.set(key, url);
    return url;
  } catch {
    return null;
  }
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
