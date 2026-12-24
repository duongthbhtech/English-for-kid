import { normalize } from './speechMatcher';
import type { ExamQuestion } from '../types';

export type Verdict = 'correct' | 'wrong' | 'ungraded' | 'blank';

/** Bỏ mạo từ và dấu câu thừa để chấm nới lỏng cho trẻ em. */
function canon(text: string): string {
  return normalize(text).replace(/\s+/g, ' ').trim();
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
