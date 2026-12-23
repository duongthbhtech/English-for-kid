import { Mic, MicOff } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  listening: boolean;
  supported: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export function MicButton({ listening, supported, onClick, disabled }: Props) {
  return (
    <motion.button
      type="button"
      aria-label={listening ? 'Đang nghe bé nói' : 'Bấm để nói'}
      disabled={disabled || !supported}
      whileTap={{ scale: 0.92 }}
      animate={listening ? { scale: [1, 1.08, 1] } : { scale: 1 }}
      transition={listening ? { repeat: Infinity, duration: 1 } : { duration: 0.2 }}
      onClick={onClick}
      className={`h-24 w-24 grid place-items-center rounded-full border-b-[6px] text-white shadow-lg disabled:opacity-40 ${
        listening ? 'bg-rose-500 border-rose-700' : 'bg-emerald-500 border-emerald-700'
      } active:border-b-0 active:translate-y-1.5`}
    >
      {supported ? <Mic size={44} strokeWidth={2.4} /> : <MicOff size={44} strokeWidth={2.4} />}
    </motion.button>
  );
}
