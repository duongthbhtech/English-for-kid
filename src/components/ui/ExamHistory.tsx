import { TrendingDown, TrendingUp } from 'lucide-react';
import type { ExamResult } from '../../types';

const KIND_LABEL: Record<ExamResult['kind'], string> = {
  practice: 'Đề luyện',
  bank: 'Nâng cao',
  entrance: 'Thi thử vào 6',
  toefl: 'TOEFL Primary',
  lqd: 'Lớp E Lê Quý Đôn',
  private: 'Đề của bố mẹ',
  listening: 'Nghe hiểu',
};

function pct(r: ExamResult): number {
  return r.total ? Math.round((r.score / r.total) * 100) : 0;
}

export function ExamHistory({ history, limit = 8 }: { history: ExamResult[]; limit?: number }) {
  if (!history.length) {
    return (
      <p className="text-sm font-bold text-slate-400">
        Chưa có lần làm bài nào. Nộp bài xong là điểm được lưu lại ở đây.
      </p>
    );
  }

  const shown = history.slice(0, limit);
  const avg = Math.round(history.reduce((s, r) => s + pct(r), 0) / history.length);
  const best = Math.max(...history.map(pct));

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-2.5">
        <span className="rounded-full bg-slate-100 border-2 border-slate-200 px-3 py-1 text-sm font-extrabold text-slate-700">
          {history.length} lần làm
        </span>
        <span className="rounded-full bg-sky-100 border-2 border-sky-200 px-3 py-1 text-sm font-extrabold text-sky-800">
          Trung bình {avg} điểm
        </span>
        <span className="rounded-full bg-lime-100 border-2 border-lime-200 px-3 py-1 text-sm font-extrabold text-lime-800">
          Cao nhất {best} điểm
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        {shown.map((r, i) => {
          const p = pct(r);
          // So với lần làm ngay trước đó (lịch sử xếp mới nhất lên đầu).
          const prev = shown[i + 1];
          const trend = prev ? p - pct(prev) : 0;
          return (
            <div
              key={`${r.takenAt}-${r.examId}`}
              className="flex items-center gap-2.5 rounded-2xl border-2 border-slate-200 bg-white px-3 py-2"
            >
              <span
                className={`shrink-0 w-14 text-center rounded-xl py-1 text-sm font-extrabold ${
                  p >= 80 ? 'bg-lime-100 text-lime-800' : p >= 50 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-700'
                }`}
              >
                {r.score}/{r.total}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-extrabold text-slate-800 truncate">{r.title}</span>
                <span className="block text-xs font-bold text-slate-400">
                  {KIND_LABEL[r.kind]} · {new Date(r.takenAt).toLocaleString('vi-VN')} · ⭐{r.stars}
                </span>
              </span>
              {trend !== 0 && (
                <span
                  className={`shrink-0 flex items-center gap-0.5 text-xs font-extrabold ${
                    trend > 0 ? 'text-lime-700' : 'text-rose-600'
                  }`}
                >
                  {trend > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {Math.abs(trend)}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {history.length > limit && (
        <p className="mt-2 text-xs font-bold text-slate-400">
          Hiện {limit} lần gần nhất trên tổng {history.length} lần đã lưu.
        </p>
      )}
    </div>
  );
}
