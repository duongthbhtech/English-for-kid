import { Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  onClick: () => void;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const SIZES = { sm: 'h-12 w-12', md: 'h-16 w-16', lg: 'h-20 w-20' };
const ICONS = { sm: 22, md: 30, lg: 38 };

export function SpeakerButton({ onClick, size = 'md', label = 'Nghe lại' }: Props) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={`${SIZES[size]} grid place-items-center rounded-full bg-sky-400 border-b-4 border-sky-600 text-white active:border-b-0 active:translate-y-1 shrink-0`}
    >
      <Volume2 size={ICONS[size]} strokeWidth={2.6} />
    </motion.button>
  );
}
