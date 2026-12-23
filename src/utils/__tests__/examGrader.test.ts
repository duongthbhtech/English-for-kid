import { describe, expect, it } from 'vitest';
import { countWords, gradeQuestion, scoreExam } from '../examGrader';
import { entranceExams } from '../../data/entranceExams';
import type { ExamQuestion } from '../../types';

const fill = (accepted: string[]): ExamQuestion => ({
  id: 'q', kind: 'fillBlank', prompt: '', choices: [], answerId: '',
  acceptedAnswers: accepted, explanation: '',
});

describe('chấm câu tự gõ', () => {
  it('bỏ qua hoa/thường và dấu câu', () => {
    const q = fill(['is']);
    expect(gradeQuestion(q, 'is')).toBe('correct');
    expect(gradeQuestion(q, 'Is')).toBe('correct');
    expect(gradeQuestion(q, ' IS. ')).toBe('correct');
    expect(gradeQuestion(q, 'are')).toBe('wrong');
  });

  it('chấp nhận nhiều đáp án đúng', () => {
    const q = fill(['went', 'drove', 'travelled']);
    expect(gradeQuestion(q, 'drove')).toBe('correct');
    expect(gradeQuestion(q, 'travelled')).toBe('correct');
    expect(gradeQuestion(q, 'go')).toBe('wrong');
  });

  it('bé viết thừa phần đầu câu đã cho vẫn tính đúng', () => {
    const q: ExamQuestion = {
      id: 'r', kind: 'rewrite', prompt: '', choices: [], answerId: '',
      prefix: 'Minh is ______',
      acceptedAnswers: ['the tallest student in my class'],
      explanation: '',
    };
    expect(gradeQuestion(q, 'the tallest student in my class')).toBe('correct');
    expect(gradeQuestion(q, 'Minh is the tallest student in my class.')).toBe('correct');
    expect(gradeQuestion(q, 'the shortest student in my class')).toBe('wrong');
  });

  it('bỏ trống thì là blank, không phải sai', () => {
    expect(gradeQuestion(fill(['is']), '')).toBe('blank');
    expect(gradeQuestion(fill(['is']), undefined)).toBe('blank');
  });

  it('viết đoạn không bị máy chấm', () => {
    const q: ExamQuestion = {
      id: 'p', kind: 'paragraph', prompt: '', choices: [], answerId: '',
      wordRange: [50, 70], explanation: '',
    };
    expect(gradeQuestion(q, 'My favourite subject is science.')).toBe('ungraded');
    expect(gradeQuestion(q, '')).toBe('blank');
  });

  it('đếm từ đúng', () => {
    expect(countWords('  một   hai ba  ')).toBe(3);
    expect(countWords('')).toBe(0);
  });
});

describe('tổng điểm', () => {
  it('câu viết đoạn không tính vào mẫu số', () => {
    const qs: ExamQuestion[] = [
      { id: 'a', kind: 'grammarPick', prompt: '', choices: [{ id: 'x', label: 'x' }], answerId: 'x', explanation: '' },
      fill(['is']),
      { id: 'p', kind: 'paragraph', prompt: '', choices: [], answerId: '', explanation: '' },
    ];
    const r = scoreExam(qs, { a: 'x', q: 'is', p: 'some words here' });
    expect(r.correct).toBe(2);
    expect(r.graded).toBe(2);
    expect(r.needsReview).toBe(1);
  });
});

describe('đề thi thử vào lớp 6', () => {
  it('đúng 8 phần, có đồng hồ, có đủ các dạng tự gõ', () => {
    const e = entranceExams[0];
    expect(e.sections).toHaveLength(8);
    expect(e.durationMinutes).toBe(30);
    expect(e.format).toBe('entrance');
    const kinds = new Set(e.sections.flatMap((s) => s.questions.map((q) => q.kind)));
    expect(kinds.has('fillBlank')).toBe(true);
    expect(kinds.has('rewrite')).toBe(true);
    expect(kinds.has('paragraph')).toBe(true);
  });

  it('mọi câu đều chấm được hoặc có bài mẫu', () => {
    for (const e of entranceExams) {
      for (const sec of e.sections) {
        for (const q of sec.questions) {
          expect(q.explanation.length, `${q.id} thiếu giải thích`).toBeGreaterThan(10);
          if (q.kind === 'paragraph') {
            expect(q.modelAnswer, `${q.id} thiếu bài mẫu`).toBeTruthy();
            expect(q.wordRange, `${q.id} thiếu khoảng số từ`).toBeTruthy();
          } else if (q.kind === 'fillBlank' || q.kind === 'rewrite') {
            expect(q.acceptedAnswers?.length, `${q.id} thiếu đáp án`).toBeGreaterThan(0);
            expect(gradeQuestion(q, q.acceptedAnswers![0])).toBe('correct');
          } else {
            expect(q.choices.some((c) => c.id === q.answerId), `${q.id} answerId sai`).toBe(true);
            expect(new Set(q.choices.map((c) => c.label)).size).toBe(q.choices.length);
          }
        }
      }
    }
  });
});
