import { Picture } from '../components/ui/Picture';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Clock, RotateCcw, Shuffle, XCircle } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { BigButton } from '../components/ui/BigButton';
import { ClipBlock, QuestionAudio } from '../components/ui/AudioPlayer';
import { SpeakerButton } from '../components/ui/SpeakerButton';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ExamHistory } from '../components/ui/ExamHistory';
import { LEVEL_META } from '../data/levels';
import { buildExam, countQuestions } from '../utils/examBuilder';
import { examBank } from '../data/examBank';
import { entranceExams } from '../data/entranceExams';
import { toeflExams } from '../data/toeflExams';
import { lqdExams } from '../data/lqdExams';
import { countWords, formatClock, gradeQuestion, isFreeText, scoreExam, starsForExam } from '../utils/examGrader';
import { bigCelebration } from '../utils/celebrate';
import type { SpeechApi } from '../components/games/types';
import type { SfxName } from '../hooks/useSoundFx';
import type { Exam, ExamKind, ExamQuestion, ExamResult, SkillLevel, Topic } from '../types';

/** Khoá lưu mốc bắt đầu làm bài, để tải lại trang vẫn đúng giờ. */
const EXAM_CLOCK_KEY = 'kea.examStartedAt.';

interface Props {
  topics: Topic[];
  /** Đề bố mẹ tự nhập, chỉ có trên máy này. */
  privateExams: Exam[];
  history: ExamResult[];
  level: SkillLevel;
  speech: SpeechApi;
  sfx: (n: SfxName) => void;
  onBack: () => void;
  onFinish: (entry: { examId: string; title: string; kind: ExamKind; score: number; total: number }) => void;
}

export function ExamScreen({ topics, privateExams, history, level, speech, sfx, onBack, onFinish }: Props) {
  const { speak } = speech;
  const [scope, setScope] = useState<string | 'all' | null>(null);
  const [bankId, setBankId] = useState<string | null>(null);
  const [exam, setExam] = useState<Exam | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const total = exam ? countQuestions(exam) : 0;
  const answeredCount = Object.keys(answers).length;

  const allQuestions = useMemo(
    () => (exam ? exam.sections.flatMap((s) => s.questions) : []),
    [exam],
  );
  const result = useMemo(() => scoreExam(allQuestions, answers), [allQuestions, answers]);
  const score = result.correct;

  /* ---------- đồng hồ ---------- */
  /**
   * Đếm theo GIỜ THẬT chứ không đếm nhịp.
   *
   * Bản cũ trừ dần một biến mỗi giây bằng setInterval. Hai vấn đề: trình duyệt
   * bóp setInterval khi tab chạy nền (trên di động có khi còn 1 lần/phút) nên bé
   * chuyển sang app khác là đồng hồ chạy chậm lại, được làm bài lâu hơn thật; và
   * tải lại trang thì đồng hồ về đủ giờ.
   *
   * Nay lưu MỐC BẮT ĐẦU rồi lấy hiệu với thời điểm hiện tại, và ghi mốc đó vào
   * localStorage nên tải lại trang vẫn tiếp tục đúng chỗ.
   */
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const secondsLeft =
    exam?.durationMinutes && startedAt !== null
      ? Math.max(0, exam.durationMinutes * 60 - Math.floor((now - startedAt) / 1000))
      : null;

  // Bắt đầu (hoặc khôi phục) mốc giờ khi mở một đề có giới hạn thời gian.
  useEffect(() => {
    if (!exam?.durationMinutes || submitted) return;
    const key = `${EXAM_CLOCK_KEY}${exam.id}`;
    const saved = Number(localStorage.getItem(key));
    // Khôi phục nếu vẫn còn trong giờ làm bài. Bỏ dở quá hạn rồi mới quay lại
    // thì coi như lượt đó bỏ, cho bắt đầu lại từ đầu thay vì hiện 00:00.
    const stillValid =
      Number.isFinite(saved) && saved > 0 && Date.now() - saved < exam.durationMinutes * 60_000;
    const begin = stillValid ? saved : Date.now();
    localStorage.setItem(key, String(begin));
    setStartedAt(begin);
    setNow(Date.now());
  }, [exam, submitted]);

  // Nhịp này chỉ để vẽ lại; con số luôn tính từ giờ thật nên nhịp trễ cũng không sai.
  useEffect(() => {
    if (!exam?.durationMinutes || submitted || startedAt === null) return;
    const tick = () => setNow(Date.now());
    const id = window.setInterval(tick, 1000);
    // Quay lại tab thì cập nhật ngay, không chờ hết một giây.
    const onVisible = () => {
      if (document.visibilityState === 'visible') tick();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [exam, submitted, startedAt]);

  const start = useCallback(
    (topicId: string | 'all') => {
      sfx('click');
      setBankId(null);
      setScope(topicId);
      setExam(buildExam(topics, level, topicId === 'all' ? undefined : topicId));
      setAnswers({});
      setSubmitted(false);
    },
    [sfx, topics, level],
  );

  /** Đề nâng cao soạn sẵn — cố định, không sinh lại mỗi lần. */
  const startBank = useCallback(
    (id: string) => {
      const found = [...examBank, ...entranceExams, ...toeflExams, ...lqdExams, ...privateExams].find((e) => e.id === id);
      if (!found) return;
      sfx('click');
      setBankId(id);
      setScope(id);
      setExam(found);
      setAnswers({});
      setSubmitted(false);
      // KHÔNG xoá mốc giờ ở đây: mở lại một đề đang làm dở phải tiếp tục đúng
      // chỗ. Chỉ "Làm lại" và "nộp bài" mới xoá.
      setStartedAt(null);
    },
    [sfx, privateExams],
  );

  /** Làm lại ĐÚNG đề vừa nộp: giữ nguyên câu hỏi, chỉ xoá đáp án đã chọn. */
  const retrySame = useCallback(() => {
    sfx('click');
    setAnswers({});
    setSubmitted(false);
    if (exam) localStorage.removeItem(`${EXAM_CLOCK_KEY}${exam.id}`);
    setStartedAt(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [sfx, exam]);

  const submit = useCallback(() => {
    if (!exam) return;
    speech.stopSpeaking();
    setSubmitted(true);
    // Nộp xong thì dừng tính giờ cho lần làm này.
    localStorage.removeItem(`${EXAM_CLOCK_KEY}${exam.id}`);
    const { correct, graded } = scoreExam(allQuestions, answers);
    if (correct / Math.max(1, graded || total) >= 0.8) {
      sfx('win');
      bigCelebration();
    } else {
      sfx('correct');
    }

    const kind: ExamKind = entranceExams.some((e) => e.id === exam.id)
      ? 'entrance'
      : toeflExams.some((e) => e.id === exam.id)
        ? 'toefl'
        : lqdExams.some((e) => e.id === exam.id)
          ? 'lqd'
          : examBank.some((e) => e.id === exam.id)
            ? 'bank'
            : privateExams.some((e) => e.id === exam.id)
              ? 'private'
              : 'practice';
    onFinish({ examId: exam.id, title: exam.title, kind, score: correct, total: graded || total });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [exam, speech, answers, total, sfx, onFinish, allQuestions, privateExams]);

  /* ---------- chọn phạm vi đề ---------- */
  if (!exam || !scope) {
    return (
      <div className="mx-auto max-w-2xl px-3 py-5">
        <Head onBack={onBack} title="Làm đề 📝" subtitle={`Cấp ${LEVEL_META[level].label}`} />
        <p className="mb-4 text-base font-bold text-slate-500">
          Bé làm bài rồi bấm <b>Nộp bài</b> — máy chấm điểm và giải thích từng câu bằng tiếng Việt.
          Không có đồng hồ đếm ngược, cứ từ từ nhé!
        </p>
        <p className="mb-4 rounded-2xl border-2 border-amber-200 bg-amber-50 px-3 py-2 text-sm font-extrabold text-amber-800">
          ⭐ Điểm càng cao càng nhiều sao: đề từ 20 câu được tới 10 sao, đề ngắn được tới 5 sao.
        </p>
        <div className="grid gap-2.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => start('all')}
            className="flex items-center gap-4 rounded-3xl bg-gradient-to-br from-violet-300 to-purple-500 border-b-[6px] border-black/20 p-4 text-left active:border-b-0 active:translate-y-1.5"
          >
            <span className="text-5xl">🎯</span>
            <span>
              <span className="block text-xl font-extrabold text-white">Đề tổng hợp</span>
              <span className="block text-sm font-bold text-white/90">Trộn tất cả chủ đề</span>
            </span>
          </motion.button>

          {topics.map((t) => (
            <motion.button
              key={t.id}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => start(t.id)}
              className="flex items-center gap-4 rounded-3xl bg-white border-b-4 border-slate-300 p-4 text-left active:border-b-0 active:translate-y-1"
            >
              <span className="text-4xl">{t.emoji}</span>
              <span className="flex-1">
                <span className="block text-lg font-extrabold text-slate-800">{t.titleVi}</span>
                <span className="block text-sm font-bold text-slate-500">
                  {t.vocab.filter((v) => v.levels.includes(level)).length} từ ở cấp này
                </span>
              </span>
              <span className="text-xl">▶️</span>
            </motion.button>
          ))}
        </div>

        <section className="mt-7 rounded-3xl bg-white/80 border-2 border-white p-4">
          <h2 className="text-lg font-extrabold text-slate-700 mb-2">Điểm các lần đã làm 📊</h2>
          <ExamHistory history={history} />
        </section>

        {privateExams.length > 0 && (
          <>
            <div className="mt-7 mb-2 px-1">
              <h2 className="text-lg font-extrabold text-slate-700">Đề của bố mẹ 📂</h2>
              <p className="text-xs font-bold text-slate-400">Đề riêng của gia đình mình.</p>
            </div>
            <div className="grid gap-2.5">
              {privateExams.map((e) => (
                <motion.button
                  key={e.id}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => startBank(e.id)}
                  className="flex items-center gap-3 rounded-3xl bg-white border-b-4 border-emerald-300 p-4 text-left active:border-b-0 active:translate-y-1"
                >
                  <span className="text-3xl shrink-0">📂</span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-base font-extrabold text-slate-800 leading-tight">{e.title}</span>
                    <span className="block text-sm font-bold text-slate-500">
                      {e.blurb ?? `${countQuestions(e)} câu`}
                    </span>
                  </span>
                  <span className="text-xl shrink-0">▶️</span>
                </motion.button>
              ))}
            </div>
          </>
        )}

        <div className="mt-7 mb-2 px-1">
          <h2 className="text-lg font-extrabold text-slate-700">Thi thử vào lớp 6 🏫</h2>
          <p className="text-xs font-bold text-slate-400">
            Mô phỏng cấu trúc đề tuyển sinh vào 6 — có đồng hồ, có phần tự viết.
          </p>
        </div>
        <div className="grid gap-2.5">
          {entranceExams.map((e) => (
            <motion.button
              key={e.id}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => startBank(e.id)}
              className="flex items-center gap-3 rounded-3xl bg-gradient-to-br from-slate-700 to-slate-900 border-b-[6px] border-black/30 p-4 text-left active:border-b-0 active:translate-y-1.5"
            >
              <span className="text-3xl shrink-0">🏫</span>
              <span className="flex-1 min-w-0">
                <span className="block text-base font-extrabold text-white leading-tight">{e.title}</span>
                <span className="block text-sm font-bold text-white/80">{e.blurb}</span>
              </span>
              <span className="text-xl shrink-0">▶️</span>
            </motion.button>
          ))}
        </div>

        <div className="mt-7 mb-2 px-1">
          <h2 className="text-lg font-extrabold text-slate-700">Ôn thi lớp E Lê Quý Đôn ✏️</h2>
          <p className="text-xs font-bold text-slate-400">
            5 đề trắc nghiệm, mỗi đề 40 câu. Không có đồng hồ, làm xong có giải thích từng câu.
          </p>
        </div>
        <div className="grid gap-2.5">
          {lqdExams.map((e) => (
            <motion.button
              key={e.id}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => startBank(e.id)}
              className="flex items-center gap-3 rounded-3xl bg-gradient-to-br from-rose-400 to-pink-600 border-b-[6px] border-black/20 p-4 text-left active:border-b-0 active:translate-y-1.5"
            >
              <span className="text-3xl shrink-0">✏️</span>
              <span className="flex-1 min-w-0">
                <span className="block text-base font-extrabold text-white leading-tight">{e.title}</span>
                <span className="block text-sm font-bold text-white/85">{e.blurb}</span>
              </span>
              <span className="text-xl shrink-0">▶️</span>
            </motion.button>
          ))}
        </div>

        <div className="mt-7 mb-2 px-1">
          <h2 className="text-lg font-extrabold text-slate-700">Luyện TOEFL Primary 🌍</h2>
          <p className="text-xs font-bold text-slate-400">
            Đúng định dạng kỳ thi TOEFL Primary của ETS (dành cho 8–11 tuổi): nửa Đọc, nửa Nghe,
            mỗi câu 3 lựa chọn. Phần Nghe không hiện chữ — bé phải nghe thật.
          </p>
        </div>
        <div className="grid gap-2.5">
          {toeflExams.map((e) => (
            <motion.button
              key={e.id}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => startBank(e.id)}
              className="flex items-center gap-3 rounded-3xl bg-gradient-to-br from-teal-400 to-cyan-600 border-b-[6px] border-black/20 p-4 text-left active:border-b-0 active:translate-y-1.5"
            >
              <span className="text-3xl shrink-0">🌍</span>
              <span className="flex-1 min-w-0">
                <span className="block text-base font-extrabold text-white leading-tight">{e.title}</span>
                <span className="block text-sm font-bold text-white/85">{e.blurb}</span>
              </span>
              <span className="text-xl shrink-0">▶️</span>
            </motion.button>
          ))}
        </div>

        <div className="mt-7 mb-2 px-1">
          <h2 className="text-lg font-extrabold text-slate-700">Đề nâng cao 🎓</h2>
          <p className="text-xs font-bold text-slate-400">
            Bám theo phiếu ôn tập tiếng Anh lớp 5 (LOOK 5) — ngữ pháp và bài đọc dài hơn hẳn.
            Câu hỏi do dự án tự soạn theo cùng dàn bài.
          </p>
        </div>
        <div className="grid gap-2.5">
          {examBank.map((e) => (
            <motion.button
              key={e.id}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => startBank(e.id)}
              className="flex items-center gap-3 rounded-3xl bg-white border-b-4 border-amber-300 p-4 text-left active:border-b-0 active:translate-y-1"
            >
              <span className="text-3xl shrink-0">🎓</span>
              <span className="flex-1 min-w-0">
                <span className="block text-base font-extrabold text-slate-800 leading-tight">{e.title}</span>
                <span className="block text-sm font-bold text-slate-500">{e.blurb}</span>
                <span className="mt-0.5 inline-block text-xs font-extrabold text-amber-700 bg-amber-100 rounded-full px-2 py-0.5">
                  {countQuestions(e)} câu · Lớp 5
                </span>
              </span>
              <span className="text-xl shrink-0">▶️</span>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  /* ---------- làm bài ---------- */
  const pct = result.graded ? Math.round((score / result.graded) * 100) : 0;
  let qNo = 0;

  return (
    <div className="mx-auto max-w-2xl px-3 py-5 pb-28">
      <Head
        onBack={() => {
          if (!submitted && answeredCount > 0 && !window.confirm('Thoát bây giờ sẽ mất bài đang làm. Thoát chứ?')) return;
          setExam(null);
          setScope(null);
          setBankId(null);
        }}
        title={exam.title}
        subtitle={bankId ? `${total} câu · ${exam.source ?? 'Đề nâng cao'}` : `${total} câu · Cấp ${LEVEL_META[level].label}`}
      />

      {exam.note && !submitted && (
        <p className="mb-3 rounded-2xl bg-sky-50 border-2 border-sky-200 px-3 py-2 text-sm font-bold text-sky-800">
          ℹ️ {exam.note}
        </p>
      )}

      {secondsLeft !== null && !submitted && (
        <div
          className={`mb-3 flex items-center justify-center gap-2 rounded-2xl border-2 px-3 py-2 font-extrabold ${
            secondsLeft <= 60
              ? 'bg-rose-100 border-rose-300 text-rose-700'
              : 'bg-slate-100 border-slate-300 text-slate-700'
          }`}
        >
          <Clock size={20} />
          <span className="tabular-nums text-xl">{formatClock(secondsLeft)}</span>
          {secondsLeft === 0 && <span className="text-sm">— hết giờ, nhưng vẫn nộp được nhé!</span>}
        </div>
      )}

      {submitted ? (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`rounded-3xl border-b-8 p-5 text-center mb-5 ${
            pct >= 80 ? 'bg-lime-100 border-lime-400' : pct >= 50 ? 'bg-amber-100 border-amber-400' : 'bg-sky-100 border-sky-400'
          }`}
        >
          <div className="text-6xl">{pct >= 80 ? '🏆' : pct >= 50 ? '💪' : '🌱'}</div>
          <p className="mt-1 text-4xl font-extrabold text-slate-800">
            {score}/{result.graded}
          </p>
          <p className="text-lg font-extrabold text-slate-600">{pct} điểm</p>
          <p className="mx-auto mt-2 w-fit rounded-full border-2 border-amber-300 bg-white px-4 py-1.5 text-lg font-extrabold text-amber-700">
            Bé được thưởng {starsForExam(score, result.graded || total)} ⭐
          </p>
          {result.needsReview > 0 && (
            <p className="mt-1 text-sm font-extrabold text-violet-700">
              ✍️ {result.needsReview} câu viết đoạn — máy không chấm, bé so với bài mẫu bên dưới nhé
            </p>
          )}
          <p className="mt-1 text-sm font-bold text-slate-500">
            {pct >= 80 ? 'Xuất sắc! Bé nắm rất chắc.' : pct >= 50 ? 'Khá tốt! Xem lại vài câu bên dưới nhé.' : 'Không sao cả — đọc giải thích rồi làm lại nhé!'}
          </p>
        </motion.div>
      ) : (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-extrabold text-slate-500">
              Đã làm {answeredCount}/{total} câu
            </span>
          </div>
          <ProgressBar value={answeredCount} total={total} />
        </div>
      )}

      <div className="flex flex-col gap-6">
        {exam.sections.map((section) => (
          <section key={section.id}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{section.emoji}</span>
              <div>
                <h2 className="text-lg font-extrabold text-slate-700">{section.title}</h2>
                <p className="text-xs font-bold text-slate-400">{section.instruction}</p>
              </div>
            </div>

            <ClipBlock audioKey={section.audioKey ?? section.id} title="Bản thu thật của phần này" />

            {section.wordBank && (
              <div className="mb-2.5 rounded-3xl border-4 border-dashed border-sky-300 bg-sky-50 p-3">
                <p className="text-xs font-extrabold uppercase tracking-wide text-sky-600 mb-1.5">Khung từ</p>
                <div className="flex flex-wrap gap-2">
                  {section.wordBank.map((w) => (
                    <span
                      key={w}
                      className="px-3 py-1.5 rounded-2xl bg-white border-2 border-sky-200 text-base font-extrabold text-sky-900"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {section.passage && (
              <div className="mb-2.5 rounded-3xl bg-amber-50 border-4 border-amber-200 p-4">
                <div className="flex items-start gap-2 mb-1.5">
                  <p className="flex-1 text-base font-extrabold text-amber-900">
                    📄 {section.passageTitle ?? 'Bài đọc'}
                  </p>
                  <SpeakerButton size="sm" onClick={() => speak(section.passage!, { rate: 0.8 })} label="Nghe bài đọc" />
                </div>
                <p className="text-base leading-relaxed font-semibold text-slate-700 whitespace-pre-line">
                  {section.passage}
                </p>
              </div>
            )}

            <div className="flex flex-col gap-3">
              {section.questions.map((q) => {
                qNo += 1;
                const picked = answers[q.id];
                const verdict = gradeQuestion(q, picked);
                const isRight = verdict === 'correct';
                return (
                  <div
                    key={q.id}
                    className={`rounded-3xl border-2 p-3.5 ${
                      !submitted
                        ? 'border-slate-200 bg-white'
                        : isRight
                          ? 'border-lime-400 bg-lime-50'
                          : verdict === 'ungraded'
                            ? 'border-violet-300 bg-violet-50'
                            : 'border-rose-300 bg-rose-50'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="shrink-0 h-7 min-w-7 px-1.5 grid place-items-center rounded-full bg-slate-200 text-xs font-extrabold text-slate-600">
                        {qNo}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-extrabold text-slate-800">{q.prompt}</p>
                        {q.emoji && <p className="text-6xl text-center my-2"><Picture emoji={q.emoji} /></p>}
                        {q.stem && (
                          <p className="mt-1 text-lg font-extrabold text-slate-700 leading-snug">{q.stem}</p>
                        )}
                      </div>
                      {(q.speak || q.audioKey) && (
                        <QuestionAudio
                          audioKey={q.audioKey ?? q.id}
                          fallback={
                            q.speak ? (
                              <SpeakerButton
                                size="sm"
                                onClick={() => speak(q.speak!, { rate: 0.75 })}
                                label="Nghe câu hỏi"
                              />
                            ) : null
                          }
                        />
                      )}
                    </div>

                    {isFreeText(q) ? (
                      <FreeTextAnswer
                        q={q}
                        value={answers[q.id] ?? ''}
                        submitted={submitted}
                        onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
                      />
                    ) : (
                    <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                      {q.choices.map((c) => {
                        const chosen = picked === c.id;
                        const isAnswer = c.id === q.answerId;
                        const tone = submitted
                          ? isAnswer
                            ? 'bg-lime-200 border-lime-500 text-lime-900'
                            : chosen
                              ? 'bg-rose-200 border-rose-400 text-rose-900'
                              : 'bg-white border-slate-200 text-slate-500'
                          : chosen
                            ? 'bg-sky-200 border-sky-400 text-sky-950'
                            : 'bg-white border-slate-200 text-slate-700';
                        return (
                          <button
                            key={c.id}
                            type="button"
                            disabled={submitted}
                            onClick={() => {
                              sfx('click');
                              setAnswers((a) => ({ ...a, [q.id]: c.id }));
                            }}
                            className={`min-h-[52px] flex items-center gap-2 text-left px-3 py-2.5 rounded-2xl border-2 font-extrabold ${tone}`}
                          >
                            {c.emoji && <span className="text-2xl shrink-0"><Picture emoji={c.emoji} /></span>}
                            <span className="flex-1 leading-snug">{c.label}</span>
                            {submitted && isAnswer && <CheckCircle2 size={20} className="shrink-0 text-lime-700" />}
                            {submitted && chosen && !isAnswer && <XCircle size={20} className="shrink-0 text-rose-600" />}
                          </button>
                        );
                      })}
                    </div>
                    )}

                    {submitted && (
                      <p className="mt-2.5 rounded-2xl bg-white/80 border-2 border-slate-200 px-3 py-2 text-sm font-bold text-slate-600">
                        💡 {q.explanation}
                      </p>
                    )}
                    {submitted && q.modelAnswer && (
                      <div className="mt-2 rounded-2xl bg-violet-50 border-2 border-violet-200 px-3 py-2">
                        <p className="text-xs font-extrabold uppercase tracking-wide text-violet-600 mb-1">
                          Bài mẫu
                        </p>
                        <p className="text-sm font-semibold text-slate-700 leading-relaxed">{q.modelAnswer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/90 backdrop-blur border-t-2 border-white px-3 py-3">
        <div className="mx-auto max-w-2xl flex flex-wrap gap-2 justify-center">
          {submitted ? (
            <>
              <BigButton
                variant="ghost"
                className="text-base px-4"
                onClick={() => { setExam(null); setScope(null); setBankId(null); }}
              >
                Đề khác
              </BigButton>
              <BigButton variant="secondary" className="text-base px-4" onClick={retrySame}>
                <span className="flex items-center gap-1.5">
                  <RotateCcw size={18} /> Làm lại
                </span>
              </BigButton>
              {!bankId && (
                <BigButton variant="primary" className="text-base px-4" onClick={() => start(scope)}>
                  <span className="flex items-center gap-1.5">
                    <Shuffle size={18} /> Đề mới
                  </span>
                </BigButton>
              )}
            </>
          ) : (
            <BigButton
              variant="primary"
              disabled={answeredCount === 0}
              className="w-full max-w-sm"
              onClick={() => {
                if (answeredCount < total && !window.confirm(`Còn ${total - answeredCount} câu chưa làm. Nộp bài luôn chứ?`)) return;
                submit();
              }}
            >
              NỘP BÀI VÀ XEM KẾT QUẢ
            </BigButton>
          )}
        </div>
      </div>
    </div>
  );
}

/** Ô nhập cho các dạng tự gõ: điền từ, viết lại câu, viết đoạn. */
function FreeTextAnswer({
  q,
  value,
  submitted,
  onChange,
}: {
  q: ExamQuestion;
  value: string;
  submitted: boolean;
  onChange: (v: string) => void;
}) {
  const words = countWords(value);
  const [min, max] = q.wordRange ?? [0, 0];
  const inRange = !q.wordRange || (words >= min && words <= max);

  if (q.kind === 'paragraph') {
    return (
      <div className="mt-2.5">
        <textarea
          aria-label={q.prompt}
          disabled={submitted}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={6}
          placeholder="Viết câu trả lời của bé ở đây…"
          className="w-full rounded-2xl border-2 border-slate-300 p-3 text-base font-semibold leading-relaxed disabled:bg-slate-50"
        />
        {q.wordRange && (
          <p className={`mt-1 text-xs font-extrabold ${inRange ? 'text-emerald-600' : 'text-amber-600'}`}>
            {words} từ {inRange ? '✓ đúng khoảng yêu cầu' : `· cần ${min}–${max} từ`}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="mt-2.5">
      {q.prefix && <p className="mb-1 text-base font-extrabold text-slate-700">{q.prefix}</p>}
      <input
        aria-label={q.prompt}
        disabled={submitted}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={
          q.kind === 'fillBlank'
            ? 'Gõ một từ…'
            : q.kind === 'cueWrite'
              ? 'Viết cả câu hoàn chỉnh…'
              : 'Viết tiếp phần còn lại…'
        }
        className="w-full min-h-[52px] rounded-2xl border-2 border-slate-300 px-3 py-2.5 text-lg font-bold disabled:bg-slate-50"
      />
      {submitted && q.acceptedAnswers?.length ? (
        <p className="mt-1 text-xs font-bold text-slate-500">
          Đáp án chấp nhận: {q.acceptedAnswers.map((a) => `“${a}”`).join(' / ')}
        </p>
      ) : null}
    </div>
  );
}

function Head({ onBack, title, subtitle }: { onBack: () => void; title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <button
        type="button"
        aria-label="Quay lại"
        onClick={onBack}
        className="h-12 w-12 shrink-0 grid place-items-center rounded-2xl bg-white border-b-4 border-slate-300 text-slate-600 active:border-b-0 active:translate-y-1"
      >
        <ArrowLeft size={26} strokeWidth={2.8} />
      </button>
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold text-slate-800 truncate">{title}</h1>
        <p className="text-sm font-bold text-slate-500">{subtitle}</p>
      </div>
    </div>
  );
}
