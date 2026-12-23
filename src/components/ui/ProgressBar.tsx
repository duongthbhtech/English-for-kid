export function ProgressBar({ value, total }: { value: number; total: number }) {
  const pct = total > 0 ? Math.min(100, Math.round((value / total) * 100)) : 0;
  return (
    <div className="w-full">
      <div className="h-4 w-full rounded-full bg-white/70 border-2 border-white overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-lime-400 to-emerald-500 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
