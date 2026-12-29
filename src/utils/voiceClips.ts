/**
 * Giọng thu sẵn: mỗi câu app hay đọc là một file mp3 trong public/voice/.
 *
 * Tên file tính ra từ chính nội dung câu và giọng, nên không cần bảng tra nội dung;
 * index.json chỉ liệt kê những file đang có. Câu nào không có (chủ đề bố mẹ tự soạn,
 * tên thú cưng bé đặt) thì useSpeech tự lùi về giọng máy.
 *
 * Thu lại hoặc thu thêm: xem scripts/voice/README.md.
 */

export type VoiceName = 'narrator' | 'woman' | 'man' | 'girl' | 'boy';

const ABBREVIATION = /^(mr|mrs|ms|dr|st|a\.m|p\.m)\.$/i;

/** Chỗ trống in trên đề, ví dụ "(26) ______", đọc thành "blank". */
const speakable = (text: string) =>
  text
    .replace(/(\(\d+\)\s*)?_{2,}/g, 'blank')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'");

/** Cắt thành từng câu, đúng bằng đơn vị đã thu. */
export function splitSentences(text: string): string[] {
  const out: string[] = [];
  for (const line of speakable(text).split(/\n+/)) {
    let current: string[] = [];
    for (const word of line.split(/\s+/).filter(Boolean)) {
      current.push(word);
      if (/[.!?…]["')]*$/.test(word) && !ABBREVIATION.test(word)) {
        out.push(current.join(' '));
        current = [];
      }
    }
    if (current.length) out.push(current.join(' '));
  }
  return out.filter((s) => /[a-z0-9]/i.test(s));
}

/** Hai câu chỉ khác hoa thường hay dấu chấm cuối thì dùng chung một bản thu. */
const normalize = (sentence: string) => sentence.toLowerCase().replace(/[.!,;:]+$/, '');

/** cyrb53: băm 53 bit, đủ để vài nghìn câu không trùng tên file. */
function hash(s: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

export const clipId = (sentence: string, voice: VoiceName) => hash(`${voice}:${normalize(sentence)}`);

const BASE = `${import.meta.env.BASE_URL}voice/`;
export const clipUrl = (id: string) => `${BASE}${id}.mp3`;

let available: ReadonlySet<string> = new Set();

export async function loadVoiceIndex(): Promise<boolean> {
  if (available.size) return true;
  try {
    const res = await fetch(`${BASE}index.json`);
    if (!res.ok) return false;
    available = new Set((await res.json()) as string[]);
  } catch {
    // Mất mạng hoặc chưa có bản thu: cứ dùng giọng máy.
  }
  return available.size > 0;
}

/** Các bản thu để đọc trọn `text`; thiếu dù chỉ một câu thì trả null, để không trộn hai giọng. */
export function clipsFor(text: string, voice: VoiceName): string[] | null {
  if (!available.size) return null;
  const ids = splitSentences(text).map((s) => clipId(s, voice));
  return ids.length && ids.every((id) => available.has(id)) ? ids : null;
}

const GIRLS = new Set(['Mi', 'Mai', 'Hà', 'Chi', 'Trang', 'Lan', 'Linh', 'Hoa']);
const WOMEN = new Set(['Mum', 'Mom', 'Grandma', 'Doctor', 'Teacher', 'Shopkeeper']);

/** Giọng cho từng vai trong bài nghe. */
export function voiceForSpeaker(speaker: string | undefined, role: 'adult' | 'child' | 'host'): VoiceName {
  if (role === 'host' || !speaker) return 'narrator';
  if (role === 'child') return GIRLS.has(speaker) ? 'girl' : 'boy';
  return WOMEN.has(speaker) ? 'woman' : 'man';
}
