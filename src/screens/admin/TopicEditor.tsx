import { Plus, Save, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { BigButton } from '../../components/ui/BigButton';
import { TOPIC_COLORS, emptyVocab } from '../../hooks/useContent';
import type { SkillLevel, Topic, VocabItem } from '../../types';

const LEVELS: SkillLevel[] = ['level1', 'level2', 'level3'];
const LEVEL_SHORT: Record<SkillLevel, string> = { level1: '5-6', level2: '7-8', level3: '8-9' };

interface Props {
  topic: Topic;
  onSave: (topic: Topic) => void;
  onClose: () => void;
}

export function TopicEditor({ topic, onSave, onClose }: Props) {
  const [draft, setDraft] = useState<Topic>(() => structuredClone(topic));
  const [error, setError] = useState('');

  const patch = (p: Partial<Topic>) => setDraft((d) => ({ ...d, ...p }));

  const patchVocab = (id: string, p: Partial<VocabItem>) =>
    setDraft((d) => ({ ...d, vocab: d.vocab.map((v) => (v.id === id ? { ...v, ...p } : v)) }));

  const toggleLevel = (id: string, level: SkillLevel) =>
    setDraft((d) => ({
      ...d,
      vocab: d.vocab.map((v) =>
        v.id === id
          ? { ...v, levels: v.levels.includes(level) ? v.levels.filter((l) => l !== level) : [...v.levels, level] }
          : v,
      ),
    }));

  const addVocab = () => setDraft((d) => ({ ...d, vocab: [...d.vocab, emptyVocab()] }));
  const removeVocab = (id: string) => setDraft((d) => ({ ...d, vocab: d.vocab.filter((v) => v.id !== id) }));

  const save = () => {
    if (!draft.title.trim() || !draft.titleVi.trim()) {
      setError('Cần có tên tiếng Anh và tiếng Việt cho chủ đề.');
      return;
    }
    if (draft.vocab.some((v) => !v.word.trim() || !v.meaningVi.trim())) {
      setError('Mỗi từ vựng cần đủ "word" và nghĩa tiếng Việt.');
      return;
    }
    if (draft.vocab.length < 4) {
      setError(`Cần ít nhất 4 từ thì các trò chơi mới chạy được (hiện có ${draft.vocab.length}).`);
      return;
    }
    const thin = LEVELS.filter((l) => {
      const n = draft.vocab.filter((v) => v.levels.includes(l)).length;
      return n > 0 && n < 4;
    });
    if (thin.length) {
      setError(
        `Cấp độ ${thin.map((l) => LEVEL_SHORT[l]).join(', ')} có dưới 4 từ — thêm từ hoặc bỏ tick cấp độ đó.`,
      );
      return;
    }
    onSave({
      ...draft,
      vocab: draft.vocab.map((v) => ({
        ...v,
        word: v.word.trim(),
        meaningVi: v.meaningVi.trim(),
        sentence: v.sentence.trim() || `This is a ${v.word.trim()}.`,
        levels: v.levels.length ? v.levels : [...LEVELS],
      })),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-40 bg-slate-900/60 overflow-y-auto p-3">
      <div className="mx-auto max-w-3xl my-4 rounded-3xl bg-white p-5">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="flex-1 text-2xl font-extrabold text-slate-800">Sửa chủ đề</h2>
          <button
            type="button"
            aria-label="Đóng"
            onClick={onClose}
            className="h-11 w-11 grid place-items-center rounded-2xl bg-slate-100 text-slate-600"
          >
            <X size={24} />
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-extrabold text-slate-600">
            Tên tiếng Anh
            <input
              value={draft.title}
              onChange={(e) => patch({ title: e.target.value })}
              className="mt-1 w-full rounded-2xl border-2 border-slate-200 px-3 py-2 text-base font-bold"
            />
          </label>
          <label className="text-sm font-extrabold text-slate-600">
            Tên tiếng Việt
            <input
              value={draft.titleVi}
              onChange={(e) => patch({ titleVi: e.target.value })}
              className="mt-1 w-full rounded-2xl border-2 border-slate-200 px-3 py-2 text-base font-bold"
            />
          </label>
          <label className="text-sm font-extrabold text-slate-600">
            Biểu tượng (emoji)
            <input
              value={draft.emoji}
              onChange={(e) => patch({ emoji: e.target.value.slice(0, 4) })}
              className="mt-1 w-full rounded-2xl border-2 border-slate-200 px-3 py-2 text-2xl text-center"
            />
          </label>
          <label className="text-sm font-extrabold text-slate-600">
            Màu thẻ
            <select
              value={draft.color}
              onChange={(e) => patch({ color: e.target.value })}
              className="mt-1 w-full rounded-2xl border-2 border-slate-200 px-3 py-2 text-base font-bold"
            >
              {TOPIC_COLORS.map((c, i) => (
                <option key={c} value={c}>
                  Màu {i + 1}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div
          className={`mt-3 h-12 rounded-2xl bg-gradient-to-br ${draft.color} grid place-items-center text-white font-extrabold`}
        >
          {draft.emoji} {draft.title}
        </div>

        <div className="flex items-center gap-2 mt-5 mb-2">
          <h3 className="flex-1 text-xl font-extrabold text-slate-700">Từ vựng ({draft.vocab.length})</h3>
          <button
            type="button"
            onClick={addVocab}
            className="flex items-center gap-1.5 rounded-2xl bg-emerald-100 border-b-4 border-emerald-400 px-3 py-2 text-sm font-extrabold text-emerald-800 active:border-b-0 active:translate-y-1"
          >
            <Plus size={18} /> Thêm từ
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          {draft.vocab.map((v) => (
            <div key={v.id} className="rounded-2xl border-2 border-slate-200 p-3">
              <div className="grid gap-2 sm:grid-cols-[64px_1fr_1fr_44px] items-start">
                <input
                  aria-label="Emoji"
                  value={v.emoji}
                  onChange={(e) => patchVocab(v.id, { emoji: e.target.value.slice(0, 4) })}
                  className="w-full rounded-xl border-2 border-slate-200 px-2 py-2 text-2xl text-center"
                />
                <input
                  aria-label="Từ tiếng Anh"
                  placeholder="word"
                  value={v.word}
                  onChange={(e) => patchVocab(v.id, { word: e.target.value })}
                  className="w-full rounded-xl border-2 border-slate-200 px-3 py-2 font-bold"
                />
                <input
                  aria-label="Nghĩa tiếng Việt"
                  placeholder="nghĩa tiếng Việt"
                  value={v.meaningVi}
                  onChange={(e) => patchVocab(v.id, { meaningVi: e.target.value })}
                  className="w-full rounded-xl border-2 border-slate-200 px-3 py-2 font-bold"
                />
                <button
                  type="button"
                  aria-label="Xoá từ"
                  onClick={() => removeVocab(v.id)}
                  className="h-11 w-11 grid place-items-center rounded-xl bg-rose-100 text-rose-600"
                >
                  <Trash2 size={20} />
                </button>
              </div>
              <input
                aria-label="Câu ví dụ"
                placeholder="Câu ví dụ tiếng Anh (vd: The cat is cute.)"
                value={v.sentence}
                onChange={(e) => patchVocab(v.id, { sentence: e.target.value })}
                className="mt-2 w-full rounded-xl border-2 border-slate-200 px-3 py-2 font-bold"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="text-xs font-extrabold text-slate-400 self-center mr-1">Cấp độ:</span>
                {LEVELS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => toggleLevel(v.id, l)}
                    className={`px-3 py-1 rounded-full text-xs font-extrabold border-2 ${
                      v.levels.includes(l)
                        ? 'bg-sky-200 border-sky-400 text-sky-900'
                        : 'bg-white border-slate-200 text-slate-400'
                    }`}
                  >
                    {LEVEL_SHORT[l]} tuổi
                  </button>
                ))}
              </div>
            </div>
          ))}
          {draft.vocab.length === 0 && (
            <p className="text-center font-bold text-slate-400 py-4">Chưa có từ nào — bấm “Thêm từ”.</p>
          )}
        </div>

        <p className="mt-4 text-xs font-bold text-slate-400">
          Lưu ý: hội thoại (roleplay) của chủ đề tự tạo cần nhập qua JSON ở tab Cài đặt, hoặc sửa trong
          <code className="mx-1 bg-slate-100 px-1 rounded">src/data/topics.ts</code>. Chủ đề chưa có hội thoại vẫn
          chơi được 9 game còn lại.
        </p>

        {error && (
          <p className="mt-3 text-sm font-extrabold text-rose-600 bg-rose-100 rounded-2xl px-4 py-2.5">{error}</p>
        )}

        <div className="mt-4 flex gap-3 justify-end">
          <BigButton variant="ghost" onClick={onClose}>
            Huỷ
          </BigButton>
          <BigButton variant="primary" onClick={save}>
            <span className="flex items-center gap-2">
              <Save size={20} /> Lưu chủ đề
            </span>
          </BigButton>
        </div>
      </div>
    </div>
  );
}
