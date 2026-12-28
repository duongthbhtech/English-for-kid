/** Chọn giọng, tính tốc độ và cắt câu cho phần đọc tiếng Anh bằng giọng máy. */

type VoiceInfo = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'localService'>;

/** Giọng "vui nhộn" của máy Apple: có nhãn en-GB nhưng nghe như robot, chỉ dùng khi không còn gì khác. */
const ROBOTIC = /^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
const HIGH_QUALITY = /premium|enhanced|natural|neural|siri/i;
const CLEAR_BRITISH = /google uk english female|kate|serena|martha|stephanie|sonia|libby|maisie|hazel|susan/i;

function score(v: VoiceInfo): number {
  const lang = v.lang.replace('_', '-').toLowerCase();
  if (!lang.startsWith('en')) return -1;
  // Anh – Anh luôn thắng; không có thì lùi về Anh – Mỹ, rồi mới tới các giọng Anh khác.
  let s = lang.startsWith('en-gb') ? 200 : lang.startsWith('en-us') ? 100 : 0;
  if (ROBOTIC.test(v.name)) return s;
  s += 10;
  if (HIGH_QUALITY.test(v.name)) s += 20;
  if (CLEAR_BRITISH.test(v.name)) s += 10;
  if (/samantha|google us/i.test(v.name)) s += 10;
  return s;
}

export function pickEnglishVoice<T extends VoiceInfo>(voices: readonly T[]): T | null {
  let best: T | null = null;
  let bestScore = -1;
  for (const v of voices) {
    const s = score(v);
    if (s > bestScore) {
      best = v;
      bestScore = s;
    }
  }
  return best;
}

/**
 * Tốc độ đọc thật, chậm hơn khoảng 20% so với con số từng màn hình đưa vào.
 *
 * Chỗ nào vốn đã chậm (từ 0,55 trở xuống, như mức "Rất chậm" ở bài nghe) thì giữ
 * nguyên: chậm nữa là tiếng bị kéo méo, bé nghe không ra âm.
 */
export function calmRate(rate = 0.85): number {
  return Math.max(Math.min(rate, 0.55), rate * 0.8);
}

/** Khoảng 12 giây ở tốc độ chậm, dưới mốc 15 giây mà trình duyệt hay tự ngắt giọng. */
const MAX_CHUNK = 110;

/** Cắt bài dài thành từng đoạn ngắn, ưu tiên ngắt ở cuối câu, rồi tới dấu phẩy. */
export function splitForSpeech(text: string, max = MAX_CHUNK): string[] {
  if (text.length <= max) return [text];
  const chunks: string[] = [];
  let words = text.split(/\s+/).filter(Boolean);
  while (words.length) {
    let length = 0;
    let fit = 0;
    let sentenceEnd = 0;
    let commaEnd = 0;
    for (const w of words) {
      if (fit > 0 && length + 1 + w.length > max) break;
      length += (fit > 0 ? 1 : 0) + w.length;
      fit++;
      if (/[.!?]["”’')]*$/.test(w) && !/^(mr|mrs|ms|dr|st)\.$/i.test(w)) sentenceEnd = fit;
      else if (/[,;:]$/.test(w)) commaEnd = fit;
    }
    const take = fit === words.length ? fit : sentenceEnd || commaEnd || fit;
    chunks.push(words.slice(0, take).join(' '));
    words = words.slice(take);
  }
  return chunks;
}
