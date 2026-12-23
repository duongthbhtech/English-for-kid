import { DIFFICULTY } from '../data/levels';
import type {
  Exam,
  ExamChoice,
  ExamQuestion,
  ExamSection,
  SkillLevel,
  Topic,
  VocabItem,
} from '../types';

/** Số câu mỗi đề, theo cấp. */
export const EXAM_SIZE: Record<SkillLevel, number> = {
  level1: 10,
  level2: 20,
  level3: 30,
};

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function take<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}

function vocabAt(topics: Topic[], level: SkillLevel): { item: VocabItem; topic: Topic }[] {
  return topics.flatMap((topic) =>
    topic.vocab.filter((v) => v.levels.includes(level)).map((item) => ({ item, topic })),
  );
}

function distractors(pool: VocabItem[], answer: VocabItem, n: number): VocabItem[] {
  return take(
    pool.filter((v) => v.id !== answer.id),
    n,
  );
}

function toChoices(items: VocabItem[], field: 'word' | 'meaningVi', withEmoji: boolean): ExamChoice[] {
  return shuffle(items).map((v) => ({
    id: v.id,
    label: v[field],
    emoji: withEmoji ? v.emoji : undefined,
  }));
}

/* ------------------------------------------------------------------ */
/* Từng dạng câu hỏi                                                   */
/* ------------------------------------------------------------------ */

function qPictureToWord(answer: VocabItem, pool: VocabItem[], n: number, i: number): ExamQuestion {
  const opts = [answer, ...distractors(pool, answer, n - 1)];
  return {
    id: `pw-${i}-${answer.id}`,
    kind: 'pictureToWord',
    prompt: 'Hình này là từ nào?',
    emoji: answer.emoji,
    choices: toChoices(opts, 'word', false),
    answerId: answer.id,
    explanation: `${answer.emoji} là “${answer.word}” — nghĩa là ${answer.meaningVi}.`,
  };
}

function qWordToMeaning(answer: VocabItem, pool: VocabItem[], n: number, i: number): ExamQuestion {
  const opts = [answer, ...distractors(pool, answer, n - 1)];
  return {
    id: `wm-${i}-${answer.id}`,
    kind: 'wordToMeaning',
    prompt: `“${answer.word}” nghĩa là gì?`,
    stem: answer.word,
    speak: answer.word,
    choices: toChoices(opts, 'meaningVi', false),
    answerId: answer.id,
    explanation: `“${answer.word}” nghĩa là ${answer.meaningVi}. Ví dụ: ${answer.sentence}`,
  };
}

function qMeaningToWord(answer: VocabItem, pool: VocabItem[], n: number, i: number): ExamQuestion {
  const opts = [answer, ...distractors(pool, answer, n - 1)];
  return {
    id: `mw-${i}-${answer.id}`,
    kind: 'meaningToWord',
    prompt: `“${answer.meaningVi}” trong tiếng Anh là gì?`,
    choices: toChoices(opts, 'word', false),
    answerId: answer.id,
    explanation: `${answer.meaningVi} = “${answer.word}” ${answer.emoji}`,
  };
}

function qListenPick(answer: VocabItem, pool: VocabItem[], n: number, i: number, showWord: boolean): ExamQuestion {
  const opts = [answer, ...distractors(pool, answer, n - 1)];
  return {
    id: `lp-${i}-${answer.id}`,
    kind: 'listenPick',
    prompt: 'Bấm 🔊 nghe rồi chọn đáp án đúng',
    speak: answer.word,
    choices: shuffle(opts).map((v) => ({
      id: v.id,
      label: showWord ? v.word : v.meaningVi,
      emoji: v.emoji,
    })),
    answerId: answer.id,
    explanation: `Băng đọc “${answer.word}” ${answer.emoji} — ${answer.meaningVi}.`,
  };
}

function qOddOneOut(
  group: { item: VocabItem; topic: Topic }[],
  intruder: { item: VocabItem; topic: Topic },
  i: number,
): ExamQuestion {
  const opts = shuffle([...group, intruder]);
  return {
    id: `oo-${i}-${intruder.item.id}`,
    kind: 'oddOneOut',
    prompt: `Từ nào KHÔNG thuộc nhóm “${group[0].topic.titleVi}”?`,
    choices: opts.map(({ item }) => ({ id: item.id, label: item.word, emoji: item.emoji })),
    answerId: intruder.item.id,
    explanation:
      `“${intruder.item.word}” (${intruder.item.meaningVi}) thuộc chủ đề ${intruder.topic.titleVi}, ` +
      `còn lại đều thuộc ${group[0].topic.titleVi}.`,
  };
}

function qCloze(answer: VocabItem, pool: VocabItem[], n: number, i: number): ExamQuestion | null {
  const sentence = answer.sentence;
  const re = new RegExp(`\\b${answer.word}\\b`, 'i');
  if (!re.test(sentence)) return null;
  const opts = [answer, ...distractors(pool, answer, n - 1)];
  return {
    id: `cz-${i}-${answer.id}`,
    kind: 'cloze',
    prompt: 'Điền từ còn thiếu vào chỗ trống',
    stem: sentence.replace(re, '______'),
    speak: sentence,
    choices: toChoices(opts, 'word', false),
    answerId: answer.id,
    explanation: `Câu đúng: “${sentence}” (${answer.meaningVi}).`,
  };
}

function qReply(topic: Topic, level: SkillLevel, i: number, opts: number, otherLabels: string[]): ExamQuestion | null {
  const steps = topic.roleplay[level] ?? [];
  const usable = steps.filter((s) => s.options.length >= 2);
  if (!usable.length) return null;
  const step = usable[i % usable.length];
  // Ưu tiên lựa chọn được đánh dấu đúng; nếu nhánh mở thì lấy lựa chọn đầu.
  const correct = step.options.find((o) => o.isCorrect) ?? step.options[0];
  const wrong = step.options.filter((o) => o !== correct).map((o) => ({ label: o.label, emoji: o.emoji }));

  // Hội thoại thường chỉ có 2 lựa chọn — bù thêm bằng câu trả lời của các lượt khác
  // để đề không bị dễ hơn các phần còn lại.
  const taken = new Set([correct.label, ...wrong.map((w) => w.label)]);
  for (const label of shuffle(otherLabels)) {
    if (wrong.length >= opts - 1) break;
    if (taken.has(label)) continue;
    taken.add(label);
    wrong.push({ label, emoji: '💬' });
  }
  if (!wrong.length) return null;

  const all = shuffle([{ label: correct.label, emoji: correct.emoji }, ...wrong]);
  return {
    id: `rp-${i}-${step.id}`,
    kind: 'reply',
    prompt: `${step.npcName} nói vậy, bé trả lời thế nào?`,
    stem: `${step.npcEmoji} “${step.npcText}”`,
    speak: step.npcText,
    choices: all.map((o, k) => ({ id: `${step.id}-${k}-${o.label}`, label: o.label, emoji: o.emoji })),
    answerId: `${step.id}-${all.findIndex((o) => o.label === correct.label)}-${correct.label}`,
    explanation: `Trả lời phù hợp nhất là “${correct.label}”. ${step.npcName} sẽ đáp: “${correct.npcReply}”`,
  };
}

function qReorder(answer: VocabItem, i: number, maxWords: number): ExamQuestion | null {
  const words = answer.sentence.replace(/[.!?]$/, '').split(' ');
  if (words.length < 3 || words.length > maxWords) return null;
  const correct = words.join(' ');
  const variants = new Set<string>([correct]);
  // Tạo 2-3 phương án sai bằng cách hoán vị nhẹ, đủ để bé phải đọc kỹ.
  for (let k = 0; k < 12 && variants.size < 4; k++) {
    const copy = [...words];
    const a = 1 + Math.floor(Math.random() * (copy.length - 1));
    const b = 1 + Math.floor(Math.random() * (copy.length - 1));
    if (a === b) continue;
    [copy[a], copy[b]] = [copy[b], copy[a]];
    variants.add(copy.join(' '));
  }
  if (variants.size < 3) return null;
  const list = shuffle([...variants]);
  return {
    id: `ro-${i}-${answer.id}`,
    kind: 'reorder',
    prompt: 'Câu nào đúng thứ tự?',
    emoji: answer.emoji,
    choices: list.map((t, k) => ({ id: `${answer.id}-v${k}-${t}`, label: `${t}.` })),
    answerId: `${answer.id}-v${list.indexOf(correct)}-${correct}`,
    explanation: `Câu đúng: “${answer.sentence}” — ${answer.meaningVi}.`,
  };
}

/* ------------------------------------------------------------------ */
/* Ráp đề                                                              */
/* ------------------------------------------------------------------ */

/**
 * Đề được sinh từ chính dữ liệu từ vựng + hội thoại, nên thêm từ trong trang
 * quản trị là tự động có thêm đề mới — không cần soạn tay câu hỏi nào.
 */
export function buildExam(topics: Topic[], level: SkillLevel, seedTopicId?: string): Exam {
  const scope = seedTopicId ? topics.filter((t) => t.id === seedTopicId) : topics;
  const usable = scope.length ? scope : topics;
  const all = vocabAt(usable, level);
  const pool = all.map((x) => x.item);
  const opts = DIFFICULTY[level].options >= 5 ? 4 : 3; // đề thi giữ 3–4 lựa chọn cho dễ đọc
  const size = EXAM_SIZE[level];
  const showWord = DIFFICULTY[level].showWordLabels;

  if (pool.length < opts) {
    return { id: `exam-empty-${level}`, title: 'Chưa đủ dữ liệu', level, topicIds: [], sections: [] };
  }

  let n = 0;
  const sections: ExamSection[] = [];
  const push = (section: ExamSection) => {
    if (section.questions.length) sections.push(section);
  };

  // 1. Từ vựng qua hình
  const vocabCount = Math.max(3, Math.round(size * 0.3));
  push({
    id: 'vocab',
    title: 'Từ vựng',
    instruction: 'Chọn đáp án đúng cho mỗi hình.',
    emoji: '🔤',
    questions: take(pool, vocabCount).map((v) => qPictureToWord(v, pool, opts, n++)),
  });

  // 2. Nghĩa hai chiều
  const meaningCount = Math.max(2, Math.round(size * 0.2));
  push({
    id: 'meaning',
    title: 'Anh – Việt',
    instruction: 'Chọn nghĩa hoặc từ tương ứng.',
    emoji: '🔁',
    questions: take(pool, meaningCount).map((v, k) =>
      k % 2 === 0 ? qWordToMeaning(v, pool, opts, n++) : qMeaningToWord(v, pool, opts, n++),
    ),
  });

  // 3. Nghe
  const listenCount = Math.max(2, Math.round(size * 0.15));
  push({
    id: 'listen',
    title: 'Nghe hiểu',
    instruction: 'Bấm nút loa để nghe, có thể nghe lại nhiều lần.',
    emoji: '🎧',
    questions: take(pool, listenCount).map((v) => qListenPick(v, pool, opts, n++, showWord)),
  });

  // 4. Từ lạc — chỉ khi có từ 2 chủ đề trở lên
  if (usable.length >= 2 || topics.length >= 2) {
    const source = usable.length >= 2 ? usable : topics;
    const oddCount = Math.max(1, Math.round(size * 0.1));
    const questions: ExamQuestion[] = [];
    for (let k = 0; k < oddCount; k++) {
      const [home, away] = take(source, 2);
      const homeWords = home.vocab.filter((v) => v.levels.includes(level));
      const awayWords = away.vocab.filter((v) => v.levels.includes(level));
      if (homeWords.length < opts - 1 || !awayWords.length) continue;
      questions.push(
        qOddOneOut(
          take(homeWords, opts - 1).map((item) => ({ item, topic: home })),
          { item: take(awayWords, 1)[0], topic: away },
          n++,
        ),
      );
    }
    push({ id: 'odd', title: 'Từ lạc', instruction: 'Tìm từ không cùng nhóm với các từ còn lại.', emoji: '🔍', questions });
  }

  // 5. Đọc & điền
  const clozeCount = Math.max(2, Math.round(size * 0.15));
  push({
    id: 'cloze',
    title: 'Đọc & điền',
    instruction: 'Chọn từ phù hợp để hoàn thành câu.',
    emoji: '📖',
    questions: take(pool, clozeCount * 2)
      .map((v) => qCloze(v, pool, opts, n++))
      .filter((q): q is ExamQuestion => q !== null)
      .slice(0, clozeCount),
  });

  // 6. Giao tiếp
  // Gom sẵn mọi câu trả lời trong game để làm phương án nhiễu cho phần Giao tiếp.
  const allReplyLabels = topics.flatMap((t) =>
    (t.roleplay[level] ?? []).flatMap((st) => st.options.map((o) => o.label)),
  );
  const replyQuestions = usable
    .map((t, k) => qReply(t, level, k, opts, allReplyLabels))
    .filter((q): q is ExamQuestion => q !== null)
    .slice(0, Math.max(1, Math.round(size * 0.1)));
  push({
    id: 'reply',
    title: 'Giao tiếp',
    instruction: 'Chọn câu trả lời phù hợp nhất.',
    emoji: '💬',
    questions: replyQuestions,
  });

  // 7. Sắp xếp câu — chỉ từ cấp 2 trở lên
  if (level !== 'level1') {
    const reorderCount = Math.max(1, Math.round(size * 0.1));
    push({
      id: 'reorder',
      title: 'Trật tự câu',
      instruction: 'Chọn câu viết đúng thứ tự từ.',
      emoji: '🚂',
      questions: take(pool, reorderCount * 4)
        .map((v) => qReorder(v, n++, DIFFICULTY[level].sentenceMaxWords + 2))
        .filter((q): q is ExamQuestion => q !== null)
        .slice(0, reorderCount),
    });
  }

  const titleScope = seedTopicId ? (usable[0]?.titleVi ?? 'Tổng hợp') : 'Tổng hợp';
  return {
    id: `exam-${level}-${seedTopicId ?? 'all'}-${Date.now().toString(36)}`,
    title: `Đề luyện tập – ${titleScope}`,
    level,
    topicIds: usable.map((t) => t.id),
    sections,
  };
}

export function countQuestions(exam: Exam): number {
  return exam.sections.reduce((sum, s) => sum + s.questions.length, 0);
}
