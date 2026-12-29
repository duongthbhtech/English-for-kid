/**
 * Nét bút màu của bé, mỗi tranh một ảnh PNG trong IndexedDB của máy.
 * Không để trong tiến độ (localStorage): ảnh nặng, đầy bộ nhớ là mất luôn cả sao lẫn thú cưng.
 * Vì vậy tranh bút màu nằm lại trên máy đã vẽ, không đồng bộ sang máy khác.
 */

/** `paintings`: nét bút màu. `pictures`: tranh nét do bố mẹ nạp ảnh vào. */
type Store = 'paintings' | 'pictures';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('kea-paintings', 2);
    req.onupgradeneeded = () => {
      for (const s of ['paintings', 'pictures'] satisfies Store[]) {
        if (!req.result.objectStoreNames.contains(s)) req.result.createObjectStore(s);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run<T>(name: Store, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(name, mode);
      const req = fn(tx.objectStore(name));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

const keyOf = (accountId: string, pictureId: string) => `${accountId}/${pictureId}`;

export async function savePainting(accountId: string, pictureId: string, png: Blob): Promise<void> {
  await run('paintings', 'readwrite', (s) => s.put(png, keyOf(accountId, pictureId)));
}

/** Máy chặn IndexedDB thì coi như chưa vẽ gì, bé vẫn tô được bình thường. */
export async function loadPainting(accountId: string, pictureId: string): Promise<Blob | undefined> {
  try {
    return await run<Blob | undefined>('paintings', 'readonly', (s) => s.get(keyOf(accountId, pictureId)));
  } catch {
    return undefined;
  }
}

export interface OwnPicture {
  id: string;
  /** Tranh nét, PNG vuông. */
  lines: Blob;
}

const ownRange = (accountId: string) => IDBKeyRange.bound(`${accountId}/`, `${accountId}/\uffff`);

export async function addOwnPicture(accountId: string, lines: Blob): Promise<OwnPicture> {
  const pic: OwnPicture = { id: `own-${Date.now()}`, lines };
  await run('pictures', 'readwrite', (s) => s.put(pic, keyOf(accountId, pic.id)));
  return pic;
}

/** Mới nạp nằm trước. */
export async function listOwnPictures(accountId: string): Promise<OwnPicture[]> {
  try {
    return (await run<OwnPicture[]>('pictures', 'readonly', (s) => s.getAll(ownRange(accountId)))).reverse();
  } catch {
    return [];
  }
}

export async function deleteOwnPicture(accountId: string, id: string): Promise<void> {
  await run('pictures', 'readwrite', (s) => s.delete(keyOf(accountId, id)));
  await run('paintings', 'readwrite', (s) => s.delete(keyOf(accountId, id)));
}
