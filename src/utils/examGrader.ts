import { normalize } from './speechMatcher';
import type { ExamQuestion } from '../types';

export type Verdict = 'correct' | 'wrong' | 'ungraded' | 'blank';

/**
 * Gỡ viết tắt về dạng đầy đủ trước khi so khớp.
 *
 * `normalize` biến dấu lược thành dấu cách, nên "shouldn't" ra "shouldn t" và
 * không bao giờ khớp với đáp án mẫu "should not" — bé viết đúng vẫn bị chấm sai.
 * Chỉ gỡ những dạng KHÔNG mơ hồ: đuôi n't và các rút gọn của "am/will/would/have".
 * Cố tình không đụng tới đuôi 's và 'd vì chúng mơ hồ: 's vừa là "is", vừa là
 * "has", vừa là sở hữu ("Edison's patents"); 'd vừa là "had" vừa là "would".
 * Đoán sai ở đó còn tai hại hơn là không đoán.
 */
function expandContractions(text: string): string {
  return text
    .replace(/\u2019/g, "'")
    .replace(/\bcan't\b/gi, 'can not')
    .replace(/\bcannot\b/gi, 'can not')
    .replace(/\bwon't\b/gi, 'will not')
    .replace(/\bshan't\b/gi, 'shall not')
    .replace(/\b([a-z]+)n't\b/gi, '$1 not')
    .replace(/\b(i)'m\b/gi, '$1 am')
    .replace(/\b([a-z]+)'ll\b/gi, '$1 will')
    .replace(/\b([a-z]+)'ve\b/gi, '$1 have')
    .replace(/\b([a-z]+)'re\b/gi, '$1 are');
}

/** Bỏ mạo từ và dấu câu thừa để chấm nới lỏng cho trẻ em. */
function canon(text: string): string {
  return normalize(expandContractions(text)).replace(/\s+/g, ' ').trim();
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function isFreeText(q: ExamQuestion): boolean {
  return (
    q.kind === 'fillBlank' ||
    q.kind === 'rewrite' ||
    q.kind === 'cueWrite' ||
    q.kind === 'paragraph'
  );
}

/**
 * Chấm một câu. Trả 'ungraded' cho dạng viết đoạn — máy không chấm được văn,
 * bé tự so với bài mẫu (hoặc bố mẹ xem giúp).
 */
export function gradeQuestion(q: ExamQuestion, answer: string | undefined): Verdict {
  if (q.kind === 'paragraph') {
    return answer && countWords(answer) > 0 ? 'ungraded' : 'blank';
  }

  if (!answer || !answer.trim()) return 'blank';

  if (isFreeText(q)) {
    const given = canon(answer);
    const accepted = (q.acceptedAnswers ?? []).map(canon);
    if (!accepted.length) return 'ungraded';
    // Khớp tuyệt đối, hoặc đáp án nằm trọn trong câu bé viết (bé hay viết thừa phần đầu đã cho).
    return accepted.some((a) => given === a || given.endsWith(a) || given.includes(a)) ? 'correct' : 'wrong';
  }

  return answer === q.answerId ? 'correct' : 'wrong';
}

export interface ExamScore {
  correct: number;
  /** Tổng số câu máy chấm được (không tính dạng viết đoạn). */
  graded: number;
  /** Số câu viết đoạn đã làm, cần người lớn xem. */
  needsReview: number;
  blank: number;
}

export function scoreExam(
  questions: ExamQuestion[],
  answers: Record<string, string>,
): ExamScore {
  let correct = 0;
  let graded = 0;
  let needsReview = 0;
  let blank = 0;
  for (const q of questions) {
    const v = gradeQuestion(q, answers[q.id]);
    if (v === 'ungraded') needsReview++;
    else if (v === 'blank') {
      blank++;
      if (q.kind !== 'paragraph') graded++;
    } else {
      graded++;
      if (v === 'correct') correct++;
    }
  }
  return { correct, graded, needsReview, blank };
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

/** Đề từ chừng này câu trở lên là đề dài, thưởng gấp đôi. */
const LONG_EXAM = 20;

/**
 * Sao thưởng theo điểm: đề dài cứ 10 điểm được 1 sao (tối đa 10), đề ngắn cứ 20 điểm
 * được 1 sao (tối đa 5). Làm xong thì luôn có ít nhất 1 sao cho công cố gắng.
 */
export function starsForExam(score: number, total: number): number {
  if (total <= 0) return 0;
  return Math.max(1, Math.round((score / total) * (total >= LONG_EXAM ? 10 : 5)));
}
