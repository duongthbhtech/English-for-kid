import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { ProgressBar } from './ProgressBar';

interface Props {
  title: string;
  hint?: string;
  step: number;
  totalSteps: number;
  onExit: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export function GameFrame({ title, hint, step, totalSteps, onExit, children, footer }: Props) {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Quay lại"
          onClick={onExit}
          className="h-12 w-12 shrink-0 grid place-items-center rounded-2xl bg-white border-b-4 border-slate-300 text-slate-600 active:border-b-0 active:translate-y-1"
        >
          <ArrowLeft size={26} strokeWidth={2.8} />
        </button>
        <div className="flex-1 min-w-0">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 truncate">{title}</h2>
          {hint ? <p className="text-sm text-slate-500 font-semibold truncate">{hint}</p> : null}
        </div>
        <div className="shrink-0 text-sm font-extrabold text-slate-500">
          {step}/{totalSteps}
        </div>
      </div>
      <ProgressBar value={step} total={totalSteps} />
      <div className="flex-1 min-h-0">{children}</div>
      {footer ? <div className="pt-1">{footer}</div> : null}
    </div>
  );
}
