/**
 * Nét bút màu của bé, mỗi tranh một ảnh PNG trong IndexedDB của máy.
 * Không để trong tiến độ (localStorage): ảnh nặng, đầy bộ nhớ là mất luôn cả sao lẫn thú cưng.
 * Vì vậy tranh bút màu nằm lại trên máy đã vẽ, không đồng bộ sang máy khác.
 */

const STORE = 'paintings';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('kea-paintings', 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const req = fn(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

const keyOf = (accountId: string, pictureId: string) => `${accountId}/${pictureId}`;

export async function savePainting(accountId: string, pictureId: string, png: Blob): Promise<void> {
  await run('readwrite', (s) => s.put(png, keyOf(accountId, pictureId)));
}

/** Máy chặn IndexedDB thì coi như chưa vẽ gì, bé vẫn tô được bình thường. */
export async function loadPainting(accountId: string, pictureId: string): Promise<Blob | undefined> {
  try {
    return await run<Blob | undefined>('readonly', (s) => s.get(keyOf(accountId, pictureId)));
  } catch {
    return undefined;
  }
}
