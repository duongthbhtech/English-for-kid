const SYNCED = 'kea:synced';

/**
 * Đồng bộ ghi thẳng vào localStorage, còn màn hình đang giữ bản trong state. Không báo thì
 * dữ liệu đã về máy mà phải tải lại trang mới thấy (từng xảy ra với đề của bố mẹ).
 */
export const announceSynced = () => window.dispatchEvent(new Event(SYNCED));

export function onSynced(fn: () => void): () => void {
  window.addEventListener(SYNCED, fn);
  return () => window.removeEventListener(SYNCED, fn);
}

/** Không đổi gì thì trả lại đúng object cũ, để ván đang chơi không bị xáo bài lại. */
export function keepIfSame<T>(prev: T, next: T): T {
  return JSON.stringify(prev) === JSON.stringify(next) ? prev : next;
}
