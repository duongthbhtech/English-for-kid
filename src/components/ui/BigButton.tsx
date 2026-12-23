import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-amber-400 border-amber-600 text-amber-950 hover:bg-amber-300',
  secondary: 'bg-sky-400 border-sky-600 text-sky-950 hover:bg-sky-300',
  ghost: 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50',
  danger: 'bg-rose-400 border-rose-600 text-rose-950 hover:bg-rose-300',
};

interface Props {
  children: ReactNode;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export function BigButton({ children, onClick, variant = 'primary', className = '', disabled, ariaLabel }: Props) {
  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.95 }}
      onClick={onClick}
      className={`min-h-[56px] min-w-[56px] px-5 py-3 text-xl font-bold rounded-3xl border-b-4 active:border-b-0 active:translate-y-1 transition-colors disabled:opacity-40 disabled:active:translate-y-0 disabled:active:border-b-4 ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
