import { describe, expect, it } from 'vitest';
import { countWords, gradeQuestion, scoreExam, starsForExam } from '../examGrader';
import { entranceExams } from '../../data/entranceExams';
import { toeflExams } from '../../data/toeflExams';
import { lqdExams } from '../../data/lqdExams';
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

  /**
   * Bé viết tắt là chuyện bình thường, và bài mẫu thì viết đầy đủ. Trước đây
   * `normalize` đổi dấu lược thành dấu cách nên "shouldn't" thành "shouldn t",
   * không đời nào khớp "should not" — bé viết đúng y hệt nghĩa vẫn bị chấm sai.
   */
  it('coi viết tắt và viết đầy đủ là một', () => {
    const q = fill(['Children should not stay up late before a test']);
    expect(gradeQuestion(q, "Children shouldn't stay up late before a test")).toBe('correct');
    expect(gradeQuestion(q, 'Children shouldn’t stay up late before a test')).toBe('correct');

    const neg = fill(['He did not go to school for long']);
    expect(gradeQuestion(neg, "He didn't go to school for long")).toBe('correct');

    const cannot = fill(['that I cannot eat it']);
    expect(gradeQuestion(cannot, "that I can't eat it")).toBe('correct');
    expect(gradeQuestion(cannot, 'that I can not eat it')).toBe('correct');

    // Chiều ngược lại: bài mẫu viết tắt, bé viết đầy đủ.
    const short = fill(["I won't be late"]);
    expect(gradeQuestion(short, 'I will not be late')).toBe('correct');

    // Vẫn phải bắt được câu sai thật, đừng nới tay quá.
    expect(gradeQuestion(neg, 'He goes to school for long')).toBe('wrong');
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

const countQ = (e: (typeof entranceExams)[number]) =>
  e.sections.reduce((n, s) => n + s.questions.length, 0);

describe('bộ đề thi thử vào lớp 6', () => {
  it('có đủ ba trường, mỗi đề đúng số câu theo cấu trúc công khai', () => {
    const byId = Object.fromEntries(entranceExams.map((e) => [e.id, e]));
    expect(Object.keys(byId).sort()).toEqual(['cg-mock-1', 'ltv-mock-1', 'ntt-mock-1']);
    // Nguyễn Tất Thành: bảng cấu trúc nguồn cộng ra 25 câu, 8 phần, 30 phút.
    expect(countQ(byId['ntt-mock-1'])).toBe(25);
    expect(byId['ntt-mock-1'].sections).toHaveLength(8);
    expect(byId['ntt-mock-1'].durationMinutes).toBe(30);
    // Cầu Giấy: 40 câu, 45 phút.
    expect(countQ(byId['cg-mock-1'])).toBe(40);
    expect(byId['cg-mock-1'].durationMinutes).toBe(45);
    // Lương Thế Vinh: 40 câu. Nguồn KHÔNG ghi thời gian nên đề này không bật đồng hồ.
    expect(countQ(byId['ltv-mock-1'])).toBe(40);
    expect(byId['ltv-mock-1'].durationMinutes).toBeUndefined();
  });

  it('mọi đề đều ghi rõ nguồn tham chiếu và là định dạng thi', () => {
    for (const e of entranceExams) {
      expect(e.format).toBe('entrance');
      expect(e.source?.length, e.id).toBeGreaterThan(20);
      expect(e.note?.length, e.id).toBeGreaterThan(10);
    }
  });

  it('phủ đủ các dạng câu mà ba trường dùng', () => {
    const kinds = new Set(entranceExams.flatMap((e) => e.sections.flatMap((s) => s.questions.map((q) => q.kind))));
    for (const k of ['fillBlank', 'rewrite', 'paragraph', 'phonetics', 'stress', 'synonym', 'antonym', 'cueWrite'] as const) {
      expect(kinds.has(k), `thiếu dạng ${k}`).toBe(true);
    }
  });

  it('câu ngữ âm và trọng âm phải có đúng 4 phương án', () => {
    for (const e of entranceExams) {
      for (const sec of e.sections) {
        for (const q of sec.questions) {
          if (q.kind === 'phonetics' || q.kind === 'stress') {
            expect(q.choices, `${q.id}`).toHaveLength(4);
          }
        }
      }
    }
  });

  it('mọi câu đều chấm được hoặc có bài mẫu', () => {
    for (const e of entranceExams) {
      for (const sec of e.sections) {
        for (const q of sec.questions) {
          expect(q.explanation.length, `${q.id} thiếu giải thích`).toBeGreaterThan(10);
          if (q.kind === 'paragraph') {
            expect(q.modelAnswer, `${q.id} thiếu bài mẫu`).toBeTruthy();
            expect(q.wordRange, `${q.id} thiếu khoảng số từ`).toBeTruthy();
          } else if (q.kind === 'fillBlank' || q.kind === 'rewrite' || q.kind === 'cueWrite') {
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

describe('đề luyện TOEFL Primary', () => {
  const allQuestions = toeflExams.flatMap((e) => e.sections.flatMap((s) => s.questions));

  it('đúng độ dài đề thật: 36 câu, nửa Đọc nửa Nghe', () => {
    expect(allQuestions).toHaveLength(36);
    const reading = toeflExams[0].sections.filter((s) => s.id.startsWith('tp1-r'));
    const listening = toeflExams[0].sections.filter((s) => s.id.startsWith('tp1-l'));
    expect(reading.flatMap((s) => s.questions)).toHaveLength(18);
    expect(listening.flatMap((s) => s.questions)).toHaveLength(18);
  });

  it('mỗi câu đúng 3 lựa chọn A/B/C như đề thật', () => {
    for (const q of allQuestions) {
      expect(q.choices, `${q.id}`).toHaveLength(3);
      expect(q.choices.map((c) => c.id)).toEqual(['a', 'b', 'c']);
      expect(q.choices.some((c) => c.id === q.answerId), `${q.id} answerId sai`).toBe(true);
      expect(new Set(q.choices.map((c) => c.label)).size, `${q.id} trùng lựa chọn`).toBe(3);
      expect(q.explanation.length, `${q.id} thiếu giải thích`).toBeGreaterThan(10);
    }
  });

  /**
   * Bất biến quan trọng nhất của phần Nghe: lời thoại CHỈ nằm ở `speak`.
   * Nếu lỡ đặt vào `stem` thì màn hình hiện nguyên văn ra, bé đọc là xong, phần
   * nghe thành phần đọc — mà không test nào khác phát hiện được.
   */
  it('phần Nghe có tiếng nhưng không hiện chữ', () => {
    const listening = toeflExams[0].sections
      .filter((s) => s.id.startsWith('tp1-l'))
      .flatMap((s) => s.questions);
    for (const q of listening) {
      expect(q.speak, `${q.id} thiếu lời đọc`).toBeTruthy();
      expect(q.stem, `${q.id} để lộ lời thoại ra màn hình`).toBeUndefined();
    }
    // Và ngược lại: phần Đọc không được đọc hộ đáp án.
    const reading = toeflExams[0].sections
      .filter((s) => s.id.startsWith('tp1-r'))
      .flatMap((s) => s.questions);
    for (const q of reading) expect(q.speak, `${q.id} không nên có lời đọc`).toBeUndefined();
  });

  /** Đáp án rải đều, đừng để bé đoán được bằng cách bấm hết một cột. */
  it('đáp án không dồn vào một vị trí', () => {
    const count = { a: 0, b: 0, c: 0 } as Record<string, number>;
    for (const q of allQuestions) count[q.answerId]++;
    for (const id of ['a', 'b', 'c']) {
      expect(count[id], `đáp án ${id} chỉ xuất hiện ${count[id]} lần`).toBeGreaterThanOrEqual(8);
    }
  });
});

describe('đề ôn lớp E Lê Quý Đôn', () => {
  it('có 5 đề, mỗi đề 40 câu, câu nào cũng 4 phương án khác id và có giải thích', () => {
    expect(lqdExams).toHaveLength(5);
    const ids = new Set<string>();
    for (const e of lqdExams) {
      const questions = e.sections.flatMap((s) => s.questions);
      expect(questions, e.id).toHaveLength(40);
      for (const q of questions) {
        expect(ids.has(q.id), `${q.id} trùng id`).toBe(false);
        ids.add(q.id);
        expect(new Set(q.choices.map((c) => c.id)).size, q.id).toBe(4);
        expect(gradeQuestion(q, q.answerId), q.id).toBe('correct');
        expect(q.explanation.length, q.id).toBeGreaterThan(10);
      }
    }
  });
});

describe('sao thưởng khi làm đề', () => {
  it('đề dài tối đa 10 sao, đề ngắn tối đa 5, đều theo điểm', () => {
    expect(starsForExam(40, 40)).toBe(10);
    expect(starsForExam(28, 40)).toBe(7);
    expect(starsForExam(10, 10)).toBe(5);
    expect(starsForExam(6, 10)).toBe(3);
  });
  it('làm sai hết vẫn được 1 sao, không có câu nào chấm được thì không có sao', () => {
    expect(starsForExam(0, 40)).toBe(1);
    expect(starsForExam(0, 0)).toBe(0);
  });
});
