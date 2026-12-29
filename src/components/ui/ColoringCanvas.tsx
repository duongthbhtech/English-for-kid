import type { Ref } from 'react';
import { paintOf, pieceKeys, type ColoringPicture } from '../../data/coloring';

const INK = '#3a2a3a';

/** Vẽ một bức tranh với màu đã tô. Có `onTap` thì chạm được từng mảnh. */
export function ColoringCanvas({ picture, fills, onTap, svgRef, className = '' }: {
  picture: ColoringPicture;
  fills: Record<string, string>;
  onTap?: (key: string, part: string) => void;
  svgRef?: Ref<SVGSVGElement>;
  className?: string;
}) {
  const keys = pieceKeys(picture);
  return (
    <svg ref={svgRef} viewBox="0 0 300 300" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden={onTap ? undefined : true}>
      {picture.pieces.map(([part, d], i) => (
        <path
          key={keys[i]}
          d={d}
          fill={paintOf(fills[keys[i]])?.hex ?? '#fff'}
          stroke={INK}
          strokeWidth={picture.thin ? 2.8 : 4}
          strokeLinejoin="round"
          {...(onTap && {
            role: 'button',
            'aria-label': `${picture.parts[part].en} · ${picture.parts[part].vi}`,
            'data-piece': keys[i],
            'data-paint': fills[keys[i]] ?? '',
            onClick: () => onTap(keys[i], part),
            style: { cursor: 'pointer', outline: 'none', transition: 'fill 0.2s' },
          })}
        />
      ))}
      <g pointerEvents="none">
        {picture.ink && <path d={picture.ink} fill="none" stroke={INK} strokeWidth={picture.thin ? 2.4 : 3.6} strokeLinecap="round" strokeLinejoin="round" />}
        {picture.dots && <path d={picture.dots} fill={INK} />}
      </g>
    </svg>
  );
}
