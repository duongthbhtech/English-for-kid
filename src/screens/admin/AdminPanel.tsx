import {
  Cloud,
  Download,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { BigButton } from '../../components/ui/BigButton';
import { TopicEditor } from './TopicEditor';
import { ExamHistory } from '../../components/ui/ExamHistory';
import { LessonProgressReport } from '../../components/ui/LessonProgressReport';
import { AudioSection } from './AudioSection';
import { SyncSection } from './SyncSection';
import { GAME_META, LEVELS, LEVEL_META, gamesForLevel, levelRank } from '../../data/levels';
import { emptyTopic, type useContent } from '../../hooks/useContent';
import {
  gamesDoneAt,
  loadProgressFor,
  saveProgressFor,
  resetProgressFor,
  setUnlockedFor,
  topicsClearedAt,
} from '../../hooks/useProgress';
import { applyProfiles, backupFilename, downloadJson, parseBundle } from '../../utils/backup';
import { DEMO_NAME, demoProgress } from '../../utils/demoProfile';
import type { useAuth } from '../../hooks/useAuth';
import type { useSync } from '../../hooks/useSync';
import type { Topic } from '../../types';

type Tab = 'kids' | 'content' | 'audio' | 'sync' | 'settings';

interface Props {
  auth: ReturnType<typeof useAuth>;
  content: ReturnType<typeof useContent>;
  sync: ReturnType<typeof useSync>;
}

export function AdminPanel({ auth, content, sync }: Props) {
  const [tab, setTab] = useState<Tab>('kids');
  const [editing, setEditing] = useState<Topic | null>(null);
  const [toast, setToast] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  const say = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  return (
    <div className="min-h-dvh bg-slate-100">
      <header className="sticky top-0 z-20 bg-white border-b-2 border-slate-200">
        <div className="mx-auto max-w-5xl px-3 py-2.5 flex items-center gap-2">
          <span className="text-3xl">{auth.currentUser?.avatar ?? '👨‍🏫'}</span>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-extrabold text-slate-800 truncate">Trang quản trị</h1>
            <p className="text-xs font-bold text-slate-500 truncate">{auth.currentUser?.name}</p>
          </div>
          <button
            type="button"
            onClick={auth.logout}
            className="flex items-center gap-1.5 rounded-2xl bg-slate-100 border-b-4 border-slate-300 px-3 py-2 text-sm font-extrabold text-slate-700 active:border-b-0 active:translate-y-1"
          >
            <LogOut size={18} /> Thoát
          </button>
        </div>
        <nav className="mx-auto max-w-5xl px-3 pb-2 flex gap-2">
          {([
            ['kids', 'Học viên', '🧒'],
            ['content', 'Nội dung', '📚'],
            ['audio', 'Âm thanh', '🔊'],
            ['sync', 'Đồng bộ', sync.session ? '☁️' : '⚪'],
            ['settings', 'Cài đặt', '⚙️'],
          ] as const).map(([key, label, emoji]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`flex-1 rounded-2xl px-3 py-2.5 text-sm font-extrabold transition-colors ${
                tab === key ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {emoji} {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-3 py-5">
        {tab === 'kids' && <KidsTab key={refreshKey} auth={auth} content={content} onToast={say} onRefresh={() => setRefreshKey((k) => k + 1)} />}
        {tab === 'content' && (
          <ContentTab content={content} onEdit={setEditing} onToast={say} />
        )}
        {tab === 'audio' && <AudioSection privateExams={content.privateExams} onToast={say} />}
        {tab === 'sync' && <SyncSection sync={sync} onToast={say} />}
        {tab === 'settings' && <SettingsTab auth={auth} content={content} onToast={say} />}
      </main>

      {editing && (
        <TopicEditor
          topic={editing}
          onClose={() => setEditing(null)}
          onSave={(t) => {
            content.saveTopic(t);
            say(`Đã lưu chủ đề “${t.titleVi}”.`);
          }}
        />
      )}

      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 rounded-2xl bg-slate-800 text-white px-5 py-3 font-extrabold shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}

function KidsTab({
  auth,
  content,
  onToast,
  onRefresh,
}: {
  auth: ReturnType<typeof useAuth>;
  content: ReturnType<typeof useContent>;
  onToast: (m: string) => void;
  onRefresh: () => void;
}) {
  const [newName, setNewName] = useState('');
  const [newPin, setNewPin] = useState('');
  const [pinFor, setPinFor] = useState<string | null>(null);
  const [pinValue, setPinValue] = useState('');

  const rows = useMemo(
    () =>
      auth.kids.map((kid) => {
        const p = loadProgressFor(kid.id);
        const totalGames = gamesForLevel(p.level).length;
        const doneCount = content.visibleTopics.reduce(
          (sum, t) => sum + gamesDoneAt(p, p.level, t.id).length,
          0,
        );
        return { kid, progress: p, totalGames, doneCount };
      }),
    [auth.kids, content.visibleTopics],
  );

  const maxGames = content.visibleTopics.length;

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-3xl bg-white p-4">
        <h2 className="text-lg font-extrabold text-slate-800 mb-3 flex items-center gap-2">
          <Plus size={20} /> Thêm hồ sơ bé
        </h2>
        <div className="flex flex-wrap gap-2">
          <input
            placeholder="Tên của bé"
            value={newName}
            onChange={(e) => setNewName(e.target.value.slice(0, 16))}
            className="flex-1 min-w-[160px] rounded-2xl border-2 border-slate-200 px-3 py-2.5 font-bold"
          />
          <input
            placeholder="PIN (không bắt buộc)"
            inputMode="numeric"
            value={newPin}
            onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
            className="w-44 rounded-2xl border-2 border-slate-200 px-3 py-2.5 font-bold tracking-widest"
          />
          <BigButton
            variant="primary"
            disabled={!newName.trim()}
            onClick={() => {
              auth.createKid(newName, '🦊', newPin);
              onToast(`Đã tạo hồ sơ cho ${newName.trim()}.`);
              setNewName('');
              setNewPin('');
            }}
          >
            Tạo
          </BigButton>
        </div>
      </section>

      <section className="rounded-3xl bg-white p-4">
        <h2 className="text-lg font-extrabold text-slate-800 mb-3 flex items-center gap-2">
          <Users size={20} /> Danh sách bé ({rows.length})
        </h2>
        {rows.length === 0 ? (
          <p className="font-bold text-slate-400 py-3">Chưa có bé nào.</p>
        ) : (
          <div className="flex flex-col gap-2.5">
            {rows.map(({ kid, progress, doneCount }) => (
              <div key={kid.id} className="rounded-2xl border-2 border-slate-200 p-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-4xl">{kid.avatar}</span>
                  <div className="flex-1 min-w-[140px]">
                    <p className="text-lg font-extrabold text-slate-800">{kid.name}</p>
                    <p className="text-xs font-bold text-slate-500">
                      {LEVEL_META[progress.level].emoji} Cấp {LEVEL_META[progress.level].label} · mở tới{' '}
                      {LEVEL_META[progress.highestUnlocked].label} · ⭐ {progress.stars} sao · 🔥{' '}
                      {progress.streakDays} ngày
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      aria-label="Đặt PIN"
                      onClick={() => {
                        setPinFor(pinFor === kid.id ? null : kid.id);
                        setPinValue('');
                      }}
                      className="h-10 w-10 grid place-items-center rounded-xl bg-sky-100 text-sky-700"
                    >
                      <KeyRound size={18} />
                    </button>
                    <button
                      type="button"
                      aria-label="Xoá tiến độ"
                      onClick={() => {
                        resetProgressFor(kid.id);
                        onToast(`Đã xoá tiến độ của ${kid.name}.`);
                        onRefresh();
                      }}
                      className="h-10 w-10 grid place-items-center rounded-xl bg-amber-100 text-amber-700"
                    >
                      <RotateCcw size={18} />
                    </button>
                    <button
                      type="button"
                      aria-label="Xoá hồ sơ"
                      onClick={() => {
                        auth.deleteAccount(kid.id);
                        onToast(`Đã xoá hồ sơ ${kid.name}.`);
                        onRefresh();
                      }}
                      className="h-10 w-10 grid place-items-center rounded-xl bg-rose-100 text-rose-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {pinFor === kid.id && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <input
                      inputMode="numeric"
                      placeholder="PIN mới (bỏ trống = bỏ PIN)"
                      value={pinValue}
                      onChange={(e) => setPinValue(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="flex-1 rounded-xl border-2 border-slate-200 px-3 py-2 font-bold tracking-widest"
                    />
                    <BigButton
                      variant="secondary"
                      onClick={() => {
                        auth.setKidPin(kid.id, pinValue);
                        onToast(pinValue ? 'Đã đặt PIN mới.' : 'Đã bỏ PIN.');
                        setPinFor(null);
                      }}
                    >
                      Lưu
                    </BigButton>
                  </div>
                )}

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {content.visibleTopics.map((t) => {
                    const done = gamesDoneAt(progress, progress.level, t.id);
                    const target = gamesForLevel(progress.level);
                    const n = target.filter((g) => done.includes(g)).length;
                    return (
                      <span
                        key={t.id}
                        className={`px-2.5 py-1 rounded-full text-xs font-extrabold border-2 ${
                          n === 0
                            ? 'bg-slate-50 border-slate-200 text-slate-400'
                            : n >= target.length
                              ? 'bg-lime-100 border-lime-400 text-lime-800'
                              : 'bg-amber-100 border-amber-300 text-amber-800'
                        }`}
                      >
                        {t.emoji} {n}/{target.length}
                      </span>
                    );
                  })}
                </div>
                <p className="mt-1.5 text-xs font-bold text-slate-400">
                  Tổng {doneCount} lượt hoàn thành trên {maxGames} chủ đề · đã phá đảo{' '}
                  {topicsClearedAt(progress, progress.level)} chủ đề ở cấp này.
                </p>

                <details className="mt-2">
                  <summary className="cursor-pointer text-xs font-extrabold text-emerald-700">
                    📘 Tiến độ bài học
                  </summary>
                  <div className="mt-2">
                    <LessonProgressReport progress={progress} topics={content.visibleTopics} />
                  </div>
                </details>

                {(progress.examHistory?.length ?? 0) > 0 && (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-xs font-extrabold text-sky-700">
                      📊 Điểm làm đề ({progress.examHistory!.length} lần)
                    </summary>
                    <div className="mt-2">
                      <ExamHistory history={progress.examHistory!} limit={10} />
                    </div>
                  </details>
                )}

                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-extrabold text-slate-400">Mở khoá tới:</span>
                  {LEVELS.map((lv) => {
                    const open = levelRank(lv) <= levelRank(progress.highestUnlocked);
                    return (
                      <button
                        key={lv}
                        type="button"
                        onClick={() => {
                          setUnlockedFor(kid.id, lv);
                          onToast(`${kid.name} giờ mở tới cấp ${LEVEL_META[lv].label}.`);
                          onRefresh();
                        }}
                        className={`px-2.5 py-1 rounded-full text-xs font-extrabold border-2 ${
                          open
                            ? 'bg-sky-200 border-sky-400 text-sky-900'
                            : 'bg-white border-slate-200 text-slate-400'
                        }`}
                      >
                        {LEVEL_META[lv].emoji} {LEVEL_META[lv].label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function ContentTab({
  content,
  onEdit,
  onToast,
}: {
  content: ReturnType<typeof useContent>;
  onEdit: (t: Topic) => void;
  onToast: (m: string) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-3xl bg-white p-4">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <h2 className="flex-1 text-lg font-extrabold text-slate-800">
            Chủ đề ({content.allTopics.length}) · đang hiện {content.visibleTopics.length}
          </h2>
          <BigButton variant="primary" onClick={() => onEdit(emptyTopic(content.allTopics.length))}>
            <span className="flex items-center gap-2 text-base">
              <Plus size={20} /> Chủ đề mới
            </span>
          </BigButton>
        </div>

        <div className="flex flex-col gap-2.5">
          {content.allTopics.map((t) => {
            const counts = content.vocabCountByLevel(t);
            const hidden = content.hiddenIds.includes(t.id);
            const tooThin = t.vocab.length < 4;
            return (
              <div
                key={t.id}
                className={`rounded-2xl border-2 p-3 flex items-center gap-3 flex-wrap ${
                  hidden ? 'border-slate-200 bg-slate-50 opacity-70' : 'border-slate-200'
                }`}
              >
                <span className="text-4xl">{t.emoji}</span>
                <div className="flex-1 min-w-[160px]">
                  <p className="text-lg font-extrabold text-slate-800">
                    {t.title}
                    {content.isBuiltIn(t.id) && (
                      <span className="ml-2 text-xs font-extrabold text-sky-600 bg-sky-100 rounded-full px-2 py-0.5">
                        có sẵn
                      </span>
                    )}
                  </p>
                  <p className="text-xs font-bold text-slate-500">
                    {t.titleVi} · {t.vocab.length} từ ({LEVELS.map((l) => `${LEVEL_META[l].emoji}${counts[l]}`).join(' ')})
                    {' · '}
                    hội thoại {LEVELS.map((l) => t.roleplay[l]?.length ?? 0).join('/')}
                  </p>
                  {tooThin && (
                    <p className="text-xs font-extrabold text-rose-600 mt-0.5">
                      ⚠️ Dưới 4 từ nên chưa hiện cho bé.
                    </p>
                  )}
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    aria-label="Sửa"
                    onClick={() => onEdit(t)}
                    className="h-10 w-10 grid place-items-center rounded-xl bg-sky-100 text-sky-700"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    type="button"
                    aria-label={hidden ? 'Hiện lại' : 'Ẩn đi'}
                    onClick={() => {
                      content.toggleHidden(t.id);
                      onToast(hidden ? `Đã hiện lại “${t.titleVi}”.` : `Đã ẩn “${t.titleVi}”.`);
                    }}
                    className="h-10 w-10 grid place-items-center rounded-xl bg-amber-100 text-amber-700"
                  >
                    {hidden ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                  {!content.isBuiltIn(t.id) && (
                    <button
                      type="button"
                      aria-label="Xoá chủ đề"
                      onClick={() => {
                        content.deleteTopic(t.id);
                        onToast(`Đã xoá “${t.titleVi}”.`);
                      }}
                      className="h-10 w-10 grid place-items-center rounded-xl bg-rose-100 text-rose-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ExamImportSection content={content} onToast={onToast} />

      <section className="rounded-3xl bg-white p-4">
        <h2 className="text-lg font-extrabold text-slate-800 mb-2">Các trò chơi đang có</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {Object.entries(GAME_META).map(([id, meta]) => (
            <div key={id} className="rounded-2xl border-2 border-slate-200 p-3 flex items-center gap-3">
              <span className="text-3xl">{meta.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="font-extrabold text-slate-800">{meta.title}</p>
                <p className="text-xs font-bold text-slate-500">{meta.subtitle}</p>
              </div>
              <span className="text-sm font-extrabold text-amber-700">⭐{meta.stars}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs font-bold text-slate-400">
          Mỗi chủ đề tự động dùng được cả {Object.keys(GAME_META).length} trò chơi — thêm từ vựng là có thêm bài tập.
        </p>
      </section>
    </div>
  );
}

const EXAM_TEMPLATE = `[
  {
    "id": "de-cua-toi-1",
    "title": "Đề luyện số 1",
    "blurb": "20 câu · 30 phút",
    "level": "level3",
    "topicIds": [],
    "durationMinutes": 30,
    "note": "Đề không có phần nghe.",
    "sections": [
      {
        "id": "p1",
        "title": "Phần 1. Chọn đáp án đúng",
        "instruction": "Chọn đáp án đúng nhất.",
        "emoji": "✏️",
        "questions": [
          {
            "id": "q1",
            "kind": "grammarPick",
            "prompt": "Câu 1",
            "stem": "She ______ to school every day.",
            "choices": [
              { "id": "a", "label": "go" },
              { "id": "b", "label": "goes" },
              { "id": "c", "label": "going" }
            ],
            "answerId": "b",
            "explanation": "Chủ ngữ số ít ở hiện tại đơn dùng \\"goes\\"."
          },
          {
            "id": "q2",
            "kind": "fillBlank",
            "prompt": "Câu 2 — điền một từ",
            "stem": "There ______ a book on the desk.",
            "choices": [],
            "answerId": "",
            "acceptedAnswers": ["is"],
            "explanation": "Danh từ số ít nên dùng \\"is\\"."
          }
        ]
      }
    ]
  }
]`;

function ExamImportSection({
  content,
  onToast,
}: {
  content: ReturnType<typeof useContent>;
  onToast: (m: string) => void;
}) {
  const [raw, setRaw] = useState('');
  const [error, setError] = useState('');
  const [showTemplate, setShowTemplate] = useState(false);

  return (
    <section className="rounded-3xl bg-white p-4">
      <h2 className="text-lg font-extrabold text-slate-800 mb-1 flex items-center gap-2">
        <FileText size={20} /> Nhập đề riêng ({content.privateExams.length})
      </h2>
      <p className="text-sm font-bold text-slate-500 mb-3">
        Dán đề dạng JSON vào đây. Đề nhập vào <b>chỉ nằm trong trình duyệt của máy này</b> — không
        nằm trong mã nguồn và không bao giờ bị đẩy lên GitHub. Dùng cách này cho đề thi thật mà gia
        đình đã mua hoặc được nhà trường phát.
      </p>

      {content.privateExams.length > 0 && (
        <div className="mb-3 flex flex-col gap-2">
          {content.privateExams.map((e) => (
            <div key={e.id} className="flex items-center gap-2 rounded-2xl border-2 border-slate-200 p-2.5">
              <span className="text-2xl">📂</span>
              <span className="flex-1 min-w-0">
                <span className="block font-extrabold text-slate-800 truncate">{e.title}</span>
                <span className="block text-xs font-bold text-slate-500">
                  {e.sections.reduce((n, sec) => n + sec.questions.length, 0)} câu · {e.sections.length} phần
                </span>
              </span>
              <button
                type="button"
                aria-label={`Xoá đề ${e.title}`}
                onClick={() => {
                  content.deleteExam(e.id);
                  onToast(`Đã xoá đề "${e.title}".`);
                }}
                className="h-10 w-10 grid place-items-center rounded-xl bg-rose-100 text-rose-600"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}

      <textarea
        placeholder="Dán JSON của đề vào đây…"
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        className="w-full h-32 rounded-2xl border-2 border-slate-200 p-3 font-mono text-xs"
      />
      {error && <p className="mt-2 text-sm font-extrabold text-rose-600">{error}</p>}

      <div className="mt-3 flex flex-wrap gap-2">
        <BigButton
          variant="primary"
          disabled={!raw.trim()}
          onClick={() => {
            const err = content.importExam(raw);
            if (err) {
              setError(err);
            } else {
              setError('');
              setRaw('');
              onToast('Đã nhập đề. Bé vào mục Làm đề là thấy ngay.');
            }
          }}
        >
          Nhập đề
        </BigButton>
        <BigButton variant="ghost" onClick={() => setShowTemplate((v) => !v)}>
          {showTemplate ? 'Ẩn mẫu' : 'Xem mẫu JSON'}
        </BigButton>
      </div>

      {showTemplate && (
        <>
          <p className="mt-3 text-xs font-bold text-slate-500">
            Các <code className="bg-slate-100 px-1 rounded">kind</code> dùng được:
            <code className="mx-1 bg-slate-100 px-1 rounded">grammarPick</code>
            <code className="mx-1 bg-slate-100 px-1 rounded">oddOneOut</code>
            <code className="mx-1 bg-slate-100 px-1 rounded">errorFix</code>
            <code className="mx-1 bg-slate-100 px-1 rounded">sameMeaning</code>
            <code className="mx-1 bg-slate-100 px-1 rounded">trueFalse</code>
            <code className="mx-1 bg-slate-100 px-1 rounded">fillBlank</code>
            <code className="mx-1 bg-slate-100 px-1 rounded">rewrite</code>
            <code className="mx-1 bg-slate-100 px-1 rounded">paragraph</code>.
            Thêm <code className="bg-slate-100 px-1 rounded">passage</code> vào phần nếu có bài đọc.
          </p>
          <textarea
            readOnly
            value={EXAM_TEMPLATE}
            onFocus={(e) => e.currentTarget.select()}
            className="mt-2 w-full h-56 rounded-2xl border-2 border-slate-200 p-3 font-mono text-xs"
          />
        </>
      )}
    </section>
  );
}

function SettingsTab({
  auth,
  content,
  onToast,
}: {
  auth: ReturnType<typeof useAuth>;
  content: ReturnType<typeof useContent>;
  onToast: (m: string) => void;
}) {
  const [pw1, setPw1] = useState('');
  const [pw2, setPw2] = useState('');
  const [urlDraft, setUrlDraft] = useState(content.contentUrl);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const changePassword = () => {
    if (pw1.length < 6) {
      setError('Mật khẩu cần ít nhất 6 ký tự.');
      return;
    }
    if (pw1 !== pw2) {
      setError('Hai ô mật khẩu chưa khớp.');
      return;
    }
    if (auth.currentUser) auth.changeAdminPassword(auth.currentUser.id, pw1);
    setPw1('');
    setPw2('');
    setError('');
    onToast('Đã đổi mật khẩu quản trị.');
  };

  const download = (includeProfiles: boolean) => {
    downloadJson(backupFilename(includeProfiles), content.exportBundleJson(includeProfiles));
    onToast(includeProfiles ? 'Đã tải file sao lưu đầy đủ.' : 'Đã tải file nội dung.');
  };

  const openFile = async (file: File) => {
    const res = parseBundle(await file.text());
    if ('error' in res) {
      setError(res.error);
      return;
    }
    const { bundle } = res;
    content.applyContent(bundle.content, bundle.exportedAt);

    if (bundle.accounts?.length) {
      const ok = window.confirm(
        `File này chứa ${bundle.accounts.length} hồ sơ bé kèm tiến độ.\n\n` +
          'Nhập vào sẽ GHI ĐÈ toàn bộ hồ sơ và tiến độ đang có trên máy này. Tiếp tục?',
      );
      if (ok) {
        applyProfiles(bundle);
        window.location.reload();
        return;
      }
    }
    setError('');
    onToast('Đã nhập nội dung từ file.');
  };

  /**
   * Tạo (hoặc làm mới) một hồ sơ riêng đã mở sẵn mọi thứ, để người lớn xem trước
   * nội dung mà KHÔNG đụng vào tiến độ thật của bé.
   */
  const makeDemoProfile = () => {
    const existing = auth.kids.find((k) => k.name === DEMO_NAME);
    const acc = existing ?? auth.createKid(DEMO_NAME, '🧪');
    saveProgressFor(acc.id, demoProgress());
    onToast(
      existing
        ? `Đã làm mới hồ sơ “${DEMO_NAME}”.`
        : `Đã tạo hồ sơ “${DEMO_NAME}”. Thoát ra rồi chọn hồ sơ đó để xem thử.`,
    );
  };

  const syncNow = async () => {
    content.setContentUrl(urlDraft);
    const err = await content.syncFromUrl(urlDraft);
    if (err) setError(err);
    else {
      setError('');
      onToast('Đã tải nội dung mới nhất.');
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {auth.isDefaultAdminPassword && (
        <p className="rounded-2xl bg-amber-100 border-2 border-amber-300 px-4 py-3 text-sm font-extrabold text-amber-800">
          ⚠️ Tài khoản quản trị vẫn đang dùng mật khẩu mặc định <b>admin123</b>. Hãy đổi ngay bên dưới.
        </p>
      )}

      <section className="rounded-3xl bg-white p-4">
        <h2 className="text-lg font-extrabold text-slate-800 mb-3">Đổi mật khẩu quản trị</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          <input
            type="password"
            placeholder="Mật khẩu mới"
            value={pw1}
            onChange={(e) => setPw1(e.target.value)}
            className="rounded-2xl border-2 border-slate-200 px-3 py-2.5 font-bold"
          />
          <input
            type="password"
            placeholder="Nhập lại mật khẩu"
            value={pw2}
            onChange={(e) => setPw2(e.target.value)}
            className="rounded-2xl border-2 border-slate-200 px-3 py-2.5 font-bold"
          />
        </div>
        <div className="mt-3">
          <BigButton variant="secondary" onClick={changePassword}>
            Đổi mật khẩu
          </BigButton>
        </div>
      </section>

      <section className="rounded-3xl bg-white p-4">
        <h2 className="text-lg font-extrabold text-slate-800 mb-1 flex items-center gap-2">
          🧪 Hồ sơ thử nghiệm
        </h2>
        <p className="text-sm font-bold text-slate-500 mb-3">
          Tạo một hồ sơ riêng tên <b>{DEMO_NAME}</b> đã có 999 sao, mở hết cấp, học xong mọi bài và
          nuôi sẵn vài con thú ở các giai đoạn khác nhau — để xem trước nội dung mà không phải chơi
          lại từ đầu. Tiến độ thật của bé nằm ở hồ sơ khác nên không bị ảnh hưởng.
        </p>
        <BigButton variant="secondary" onClick={makeDemoProfile}>
          <span className="text-base">Tạo / làm mới hồ sơ thử nghiệm</span>
        </BigButton>
      </section>

      <section className="rounded-3xl bg-white p-4">
        <h2 className="text-lg font-extrabold text-slate-800 mb-1 flex items-center gap-2">
          <Download size={20} /> Sao lưu &amp; chuyển sang máy khác
        </h2>
        <p className="text-sm font-bold text-slate-500 mb-3">
          Tải file về rồi mở file đó trên máy thứ hai (qua AirDrop, USB, Drive…).
        </p>
        <div className="flex flex-wrap gap-2">
          <BigButton variant="secondary" onClick={() => download(false)}>
            <span className="flex items-center gap-2 text-base">
              <Download size={18} /> Tải nội dung
            </span>
          </BigButton>
          <BigButton variant="secondary" onClick={() => download(true)}>
            <span className="flex items-center gap-2 text-base">
              <Download size={18} /> Tải toàn bộ (kèm hồ sơ &amp; tiến độ)
            </span>
          </BigButton>
          <BigButton variant="primary" onClick={() => fileRef.current?.click()}>
            <span className="flex items-center gap-2 text-base">
              <Upload size={18} /> Mở file sao lưu
            </span>
          </BigButton>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void openFile(f);
            e.target.value = '';
          }}
        />
      </section>

      <section className="rounded-3xl bg-white p-4">
        <h2 className="text-lg font-extrabold text-slate-800 mb-1 flex items-center gap-2">
          <Cloud size={20} /> Đồng bộ nội dung từ URL
        </h2>
        <p className="text-sm font-bold text-slate-500 mb-3">
          Tải file nội dung lên một nơi công khai (GitHub Gist dạng <b>raw</b>, GitHub Pages, hosting tĩnh…) rồi dán
          link vào đây. Máy nào mở app cũng tự nhận nội dung mới nhất — không cần dựng server.
        </p>
        <input
          placeholder="https://gist.githubusercontent.com/.../kea-noi-dung.json"
          value={urlDraft}
          onChange={(e) => setUrlDraft(e.target.value)}
          className="w-full rounded-2xl border-2 border-slate-200 px-3 py-2.5 font-mono text-sm"
        />
        <label className="mt-3 flex items-center gap-2 text-sm font-extrabold text-slate-600">
          <input
            type="checkbox"
            checked={content.autoSync}
            onChange={(e) => content.setAutoSync(e.target.checked)}
            className="h-5 w-5"
          />
          Tự động tải mỗi lần mở app
        </label>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <BigButton variant="secondary" disabled={!urlDraft.trim() || content.syncState === 'syncing'} onClick={syncNow}>
            <span className="flex items-center gap-2 text-base">
              <RefreshCw size={18} className={content.syncState === 'syncing' ? 'animate-spin' : ''} />
              {content.syncState === 'syncing' ? 'Đang tải…' : 'Tải ngay'}
            </span>
          </BigButton>
          {content.syncedAt && (
            <span className="text-xs font-bold text-slate-500">
              Nội dung gói: {new Date(content.syncedAt).toLocaleString('vi-VN')}
            </span>
          )}
        </div>
        {content.syncError && (
          <p className="mt-2 text-sm font-extrabold text-rose-600">{content.syncError}</p>
        )}
      </section>

      <section className="rounded-3xl bg-white p-4">
        <h2 className="text-lg font-extrabold text-slate-800 mb-2">Khôi phục</h2>
        <BigButton
          variant="danger"
          onClick={() => {
            if (!window.confirm('Xoá mọi chủ đề tự tạo và bỏ ẩn, quay về 6 chủ đề gốc?')) return;
            content.resetToBuiltIn();
            onToast('Đã khôi phục về nội dung gốc.');
          }}
        >
          Khôi phục nội dung gốc
        </BigButton>
      </section>

      {error && (
        <p className="rounded-2xl bg-rose-100 border-2 border-rose-300 px-4 py-3 text-sm font-extrabold text-rose-700">
          {error}
        </p>
      )}

      <section className="rounded-3xl bg-white p-4">
        <h2 className="text-lg font-extrabold text-slate-800 mb-1">Lưu ý về bảo mật</h2>
        <p className="text-sm font-bold text-slate-500">
          Bản này chạy hoàn toàn trong trình duyệt: tài khoản, mật khẩu và tiến độ đều nằm trong
          <code className="mx-1 bg-slate-100 px-1 rounded">localStorage</code> của máy này. Người dùng máy tính này
          vẫn có thể xem/xoá dữ liệu bằng DevTools. File “toàn bộ” có chứa tên bé và mã PIN đã băm — đừng để công
          khai; URL đồng bộ chỉ nên dùng cho file <b>nội dung</b>.
        </p>
      </section>
    </div>
  );
}
