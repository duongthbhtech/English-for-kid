import { describe, expect, it } from 'vitest';
import { topics } from '../topics';
import { examBank } from '../examBank';
import { entranceExams } from '../entranceExams';
import { toeflExams } from '../toeflExams';
import { lqdExams } from '../lqdExams';
import { listeningTracks } from '../listening';
import { grade5Tracks } from '../listeningGrade5';

/**
 * Soát lỗi chính tả máy bắt được trên TOÀN BỘ tiếng Anh của app.
 *
 * Đây là app dạy tiếng Anh: một câu sai chính tả không làm hỏng build, không làm
 * hỏng test nào khác, nhưng bé sẽ học thuộc đúng cái sai đó. Lần quét đầu tiên
 * bắt được "at six o clock" trong đề thi thử và "at seven o clock" trong bài
 * nghe — máy đọc to thành "ô-clo-ck", nghe rất lạ tai.
 *
 * Chỉ đặt những luật mà máy chắc chắn đúng. Ngữ pháp và độ tự nhiên vẫn phải
 * nhờ người thật đọc.
 */

/** Câu đảo trật tự cố tình viết lộn xộn — mọi luật về dấu câu/viết hoa đều không áp dụng. */
const SCRAMBLED = /\s\/\s/;

/** Chỗ sai được cài CỐ TÌNH để bé tìm ra. */
const DELIBERATE_ERRORS = new Set(['ws4-e2']);

function collect(): Array<{ label: string; text: string; skipArticles?: boolean }> {
  const out: Array<{ label: string; text: string; skipArticles?: boolean }> = [];
  for (const t of topics) {
    for (const w of t.vocab) {
      out.push({ label: `${t.id}/${w.id}/từ`, text: w.word });
      out.push({ label: `${t.id}/${w.id}/câu`, text: w.sentence });
    }
    for (const lv of ['level1', 'level2', 'level3'] as const) {
      (t.roleplay[lv] ?? []).forEach((s, i) => {
        out.push({ label: `${t.id}/${lv}/hội thoại ${i}`, text: s.npcText });
        s.options.forEach((o) => {
          out.push({ label: `${t.id}/${lv}/hội thoại ${i}/lựa chọn`, text: o.label });
          out.push({ label: `${t.id}/${lv}/hội thoại ${i}/đáp lại`, text: o.npcReply });
        });
      });
    }
  }
  for (const e of [...examBank, ...entranceExams, ...toeflExams, ...lqdExams]) {
    for (const s of e.sections) {
      if (s.passage) out.push({ label: `${e.id}/${s.id}/bài đọc`, text: s.passage });
      for (const q of s.questions) {
        const skipArticles = DELIBERATE_ERRORS.has(q.id);
        if (q.speak) out.push({ label: `${q.id}/lời đọc`, text: q.speak });
        if (q.stem) out.push({ label: `${q.id}/đề`, text: q.stem, skipArticles });
        for (const c of q.choices) out.push({ label: `${q.id}/${c.id}`, text: c.label, skipArticles });
        for (const a of q.acceptedAnswers ?? []) out.push({ label: `${q.id}/đáp án`, text: a });
        if (q.modelAnswer) out.push({ label: `${q.id}/bài mẫu`, text: q.modelAnswer });
      }
    }
  }
  for (const t of [...listeningTracks, ...grade5Tracks]) {
    t.lines.forEach((l, i) => out.push({ label: `${t.id}/lời ${i}`, text: l.text }));
    for (const q of t.questions) {
      for (const c of q.choices) out.push({ label: `${t.id}/${q.id}/${c.id}`, text: c.label });
    }
  }
  return out;
}

const ALL = collect();

/** Viết "u" nhưng đọc là phụ âm /j/ → dùng "a". */
const SOUNDS_LIKE_CONSONANT = /^(uni|eu|use|usu|one|once)/i;
/** Viết phụ âm nhưng đọc là nguyên âm → dùng "an". */
const SOUNDS_LIKE_VOWEL = /^(hour|honest|hono)/i;

describe('chính tả tiếng Anh trong toàn bộ nội dung', () => {
  it('có đủ nội dung để việc quét này còn ý nghĩa', () => {
    expect(ALL.length).toBeGreaterThan(2000);
  });

  it('không thiếu dấu lược trong "o’clock"', () => {
    const bad = ALL.filter((e) => /\bo clock\b/i.test(e.text));
    expect(bad.map((e) => `${e.label}: ${e.text}`)).toEqual([]);
  });

  it('không có viết tắt thiếu dấu lược', () => {
    const bad = ALL.filter((e) =>
      /\b(dont|cant|isnt|didnt|wasnt|werent|arent|wont|havent|hasnt|hadnt|couldnt|shouldnt|wouldnt|theyre|youre)\b/i.test(
        e.text,
      ),
    );
    expect(bad.map((e) => `${e.label}: ${e.text}`)).toEqual([]);
  });

  it('không có hai dấu cách liền nhau hay dấu cách thừa trước dấu câu', () => {
    const bad = ALL.filter(
      (e) => !SCRAMBLED.test(e.text) && (/ {2,}/.test(e.text) || /\s[.,!?;:]/.test(e.text)),
    );
    expect(bad.map((e) => `${e.label}: ${JSON.stringify(e.text)}`)).toEqual([]);
  });

  it('dùng đúng "a" hay "an" theo âm đầu', () => {
    const bad: string[] = [];
    for (const e of ALL) {
      if (e.skipArticles) continue;
      for (const m of e.text.matchAll(/\b(an?)\s+([A-Za-z]+)/gi)) {
        const article = m[1].toLowerCase();
        const word = m[2];
        let wantAn = /^[aeiou]/i.test(word);
        if (SOUNDS_LIKE_CONSONANT.test(word)) wantAn = false;
        if (SOUNDS_LIKE_VOWEL.test(word)) wantAn = true;
        const want = wantAn ? 'an' : 'a';
        if (article !== want) bad.push(`${e.label}: “${article} ${word}” nên là “${want} ${word}” — ${e.text}`);
      }
    }
    expect(bad).toEqual([]);
  });
});
