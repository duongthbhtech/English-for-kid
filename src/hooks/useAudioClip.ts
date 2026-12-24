import { useEffect, useState } from 'react';
import { getAudioUrl } from '../utils/audioStore';

/**
 * Tìm file mp3 đã nạp cho khoá này.
 * `null` nghĩa là chưa có file — màn hình gọi phải tự lùi về giọng máy.
 */
export function useAudioClip(key?: string): { url: string | null; checking: boolean } {
  const [url, setUrl] = useState<string | null>(null);
  const [checking, setChecking] = useState(Boolean(key));

  useEffect(() => {
    let alive = true;
    if (!key) {
      setUrl(null);
      setChecking(false);
      return;
    }
    setChecking(true);
    getAudioUrl(key).then(
      (u) => {
        if (alive) {
          setUrl(u);
          setChecking(false);
        }
      },
      () => {
        if (alive) {
          setUrl(null);
          setChecking(false);
        }
      },
    );
    return () => {
      alive = false;
    };
  }, [key]);

  return { url, checking };
}
