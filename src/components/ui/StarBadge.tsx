import { Star } from 'lucide-react';

export function StarBadge({ count, size = 'md' }: { count: number; size?: 'sm' | 'md' }) {
  const isSm = size === 'sm';
  return (
    <div
      className={`flex items-center gap-1.5 rounded-full bg-amber-100 border-2 border-amber-300 ${
        isSm ? 'px-2.5 py-1 text-sm' : 'px-3.5 py-1.5 text-lg'
      } font-extrabold text-amber-800`}
    >
      <Star size={isSm ? 16 : 20} className="fill-amber-400 text-amber-500" />
      {count}
    </div>
  );
}
