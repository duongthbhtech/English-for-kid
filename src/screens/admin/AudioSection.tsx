import { FolderOpen, Music, Trash2, Upload } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BigButton } from '../../components/ui/BigButton';
import { examBank } from '../../data/examBank';
import { entranceExams } from '../../data/entranceExams';
import { toeflExams } from '../../data/toeflExams';
import { lqdExams } from '../../data/lqdExams';
import { listeningTracks } from '../../data/listening';
import { grade5Tracks } from '../../data/listeningGrade5';
import {
  audioKeyFromFileName,
  audioSupported,
  clearAudio,
  deleteAudio,
  formatBytes,
  listAudio,
  putAudio,
  type AudioClipInfo,
} from '../../utils/audioStore';
import type { Exam } from '../../types';

/** Mọi khoá mp3 mà nội dung đang khai báo, kèm chỗ nó được dùng. */
function declaredKeys(privateExams: Exam[]): Array<{ key: string; where: string }> {
  const out: Array<{ key: string; where: string }> = [];
  for (const t of [...listeningTracks, ...grade5Tracks]) {
    if (t.audioKey) out.push({ key: t.audioKey, where: `Nghe & Hiểu · ${t.titleVi}` });
  }
  for (const e of [...examBank, ...entranceExams, ...toeflExams, ...lqdExams, ...privateExams]) {
    for (const s of e.sections) {
      if (s.audioKey) out.push({ key: s.audioKey, where: `${e.title} · ${s.title}` });
      for (const q of s.questions) {
        if (q.audioKey) out.push({ key: q.audioKey, where: `${e.title} · câu ${q.id}` });
      }
    }
  }
  return out;
}

/**
 * Tab nạp bản thu thật của sách.
 *
 * File mp3 nằm lại trong IndexedDB của máy này, không lên GitHub, không lên Supabase:
 * đó là bản thu có bản quyền của nhà xuất bản, còn repo thì công khai. Sao lưu/đồng bộ
 * cố ý không đụng tới kho này.
 */
export function AudioSection({
  privateExams,
  onToast,
}: {
  privateExams: Exam[];
  onToast: (m: string) => void;
}) {
  const [clips, setClips] = useState<AudioClipInfo[]>([]);
  const [busy, setBusy] = useState('');
  const [filter, setFilter] = useState('');
  const fileRef = useRef<HTMLInputElement | null>(null);
  const folderRef = useRef<HTMLInputElement | null>(null);

  const reload = useCallback(() => {
    listAudio().then(setClips);
  }, []);

  useEffect(reload, [reload]);

  const have = useMemo(() => new Set(clips.map((c) => c.key)), [clips]);
  const declared = useMemo(() => declaredKeys(privateExams), [privateExams]);
  const missing = useMemo(() => declared.filter((d) => !have.has(d.key)), [declared, have]);
  const totalBytes = clips.reduce((s, c) => s + c.bytes, 0);

  const shown = useMemo(() => {
    const f = filter.trim().toLowerCase();
    return f ? clips.filter((c) => c.key.includes(f)) : clips;
  }, [clips, filter]);

  const takeFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;
      const audio = [...files].filter((f) => /\.(mp3|m4a|aac|wav|ogg)$/i.test(f.name));
      if (audio.length === 0) {
        onToast('Không thấy file âm thanh nào trong chỗ đã chọn.');
        return;
      }
      let done = 0;
      for (const f of audio) {
        setBusy(`Đang nạp ${done + 1}/${audio.length}: ${f.name}`);
        try {
          await putAudio(audioKeyFromFileName(f.name), f);
          done += 1;
        } catch {
          setBusy('');
          onToast(`Nạp hỏng ở file ${f.name}. Có thể máy đã hết dung lượng.`);
          reload();
          return;
        }
      }
      setBusy('');
      reload();
      onToast(`Đã nạp ${done} file vào kho.`);
    },
    [onToast, reload],
  );

  if (!audioSupported()) {
    return (
      <div className="rounded-3xl bg-amber-50 border-4 border-amber-300 p-4">
        <p className="font-extrabold text-amber-900">Trình duyệt này không cho lưu âm thanh.</p>
        <p className="mt-1 text-sm font-bold text-amber-800">
          Bé vẫn học bình thường bằng giọng máy. Thử lại bằng Chrome hoặc Safari ở chế độ thường
          (không phải cửa sổ ẩn danh).
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-3xl bg-white border-2 border-slate-200 p-4">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-800">
          <Music size={20} /> Bản thu thật của sách
        </h2>
        <p className="mt-1 text-sm font-bold text-slate-500">
          Giải nén đĩa tiếng của sách rồi chọn cả thư mục. Tên file là khoá: <code>track03.mp3</code>{' '}
          khớp với khoá <code>track03</code>. Không khai báo khoá riêng thì id của bài nghe hoặc của
          câu hỏi chính là khoá: đặt tên file <code>g5-football-match.mp3</code> là bài đó có bản thu ngay.
          File chỉ nằm trên máy này — sao lưu và đồng bộ không mang nó đi đâu.
        </p>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <BigButton onClick={() => fileRef.current?.click()} disabled={Boolean(busy)}>
            <span className="flex items-center justify-center gap-2">
              <Upload size={20} /> Chọn file mp3
            </span>
          </BigButton>
          <BigButton variant="secondary" onClick={() => folderRef.current?.click()} disabled={Boolean(busy)}>
            <span className="flex items-center justify-center gap-2">
              <FolderOpen size={20} /> Chọn cả thư mục
            </span>
          </BigButton>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="audio/*"
          multiple
          className="hidden"
          onChange={(e) => {
            void takeFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <input
          ref={folderRef}
          type="file"
          multiple
          className="hidden"
          // Chrome/Safari: chọn nguyên thư mục đã giải nén thay vì bấm từng file.
          webkitdirectory=""
          onChange={(e) => {
            void takeFiles(e.target.files);
            e.target.value = '';
          }}
        />

        {busy && <p className="mt-2 text-sm font-extrabold text-sky-700">{busy}</p>}

        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm font-extrabold">
          <span className="rounded-full bg-teal-100 px-3 py-1.5 text-teal-800">
            {clips.length} file · {formatBytes(totalBytes)}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1.5 text-slate-700">
            Nội dung cần {declared.length} bản thu
          </span>
          {missing.length > 0 && (
            <span className="rounded-full bg-rose-100 px-3 py-1.5 text-rose-800">
              Thiếu {missing.length}
            </span>
          )}
        </div>
      </div>

      {missing.length > 0 && (
        <div className="rounded-3xl bg-rose-50 border-4 border-rose-200 p-4">
          <p className="font-extrabold text-rose-900">Chưa có file cho các khoá này</p>
          <p className="mt-0.5 text-sm font-bold text-rose-800">
            Những chỗ đó bé vẫn nghe được bằng giọng máy, chỉ là chưa có bản thu thật.
          </p>
          <ul className="mt-2 flex flex-col gap-1">
            {missing.slice(0, 25).map((m) => (
              <li key={`${m.key}-${m.where}`} className="text-sm font-bold text-rose-900">
                <code className="rounded bg-white px-1.5 py-0.5">{m.key}</code> — {m.where}
              </li>
            ))}
          </ul>
          {missing.length > 25 && (
            <p className="mt-1 text-sm font-bold text-rose-800">… và {missing.length - 25} khoá nữa.</p>
          )}
        </div>
      )}

      {clips.length > 0 && (
        <div className="rounded-3xl bg-white border-2 border-slate-200 p-4">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Lọc theo tên file…"
              aria-label="Lọc theo tên file"
              className="flex-1 min-w-0 rounded-2xl border-2 border-slate-200 px-3 py-2 text-base font-bold text-slate-700"
            />
            <button
              type="button"
              onClick={() => {
                if (!confirm(`Xoá hết ${clips.length} file trong kho?`)) return;
                void clearAudio().then(() => {
                  reload();
                  onToast('Đã dọn sạch kho âm thanh.');
                });
              }}
              className="shrink-0 flex items-center gap-1.5 rounded-2xl bg-rose-100 border-b-4 border-rose-300 px-3 py-2 text-sm font-extrabold text-rose-800 active:border-b-0 active:translate-y-1"
            >
              <Trash2 size={16} /> Xoá hết
            </button>
          </div>

          <ul className="mt-3 flex flex-col divide-y-2 divide-slate-100">
            {shown.slice(0, 200).map((c) => (
              <li key={c.key} className="flex items-center gap-2 py-2">
                <span className="text-xl">{have.has(c.key) ? '🔊' : '🎵'}</span>
                <span className="flex-1 min-w-0">
                  <span className="block truncate text-base font-extrabold text-slate-800">{c.key}</span>
                  <span className="block text-xs font-bold text-slate-400">{formatBytes(c.bytes)}</span>
                </span>
                <button
                  type="button"
                  aria-label={`Xoá ${c.key}`}
                  onClick={() =>
                    void deleteAudio(c.key).then(() => {
                      reload();
                      onToast(`Đã xoá ${c.key}.`);
                    })
                  }
                  className="shrink-0 h-10 w-10 grid place-items-center rounded-2xl bg-slate-100 text-slate-600"
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
          {shown.length > 200 && (
            <p className="mt-1 text-sm font-bold text-slate-500">Đang hiện 200 file đầu, hãy lọc bớt.</p>
          )}
        </div>
      )}
    </div>
  );
}
