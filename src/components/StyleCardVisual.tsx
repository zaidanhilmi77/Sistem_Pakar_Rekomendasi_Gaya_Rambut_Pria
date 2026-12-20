import { useState } from 'react';
import { Scissors } from 'lucide-react';
import { HairstyleItem } from '../types';

interface StyleCardVisualProps {
  style: HairstyleItem;
  aspectClass?: string;
  objectPositionClass?: string;
}

export function StyleCardVisual({
  style,
  aspectClass = 'aspect-[4/3]',
  objectPositionClass = 'object-[50%_20%]',
}: StyleCardVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (style.imageUrl && !imgFailed) {
    return (
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-neutral-200 dark:bg-neutral-800`}>
        <img
          src={style.imageUrl}
          alt={`Foto asli referensi potongan rambut pria ${style.name}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover ${objectPositionClass} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden bg-gradient-to-br ${style.accentTone} p-5 flex flex-col justify-between text-white`}
    >
      <div className="flex items-center justify-between text-xs text-white/75">
        <span className="capitalize">{style.length}</span>
        <span className="font-mono tabular-nums">z {style.targetStyleIndex}</span>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="font-display text-lg font-semibold leading-tight text-white">{style.name}</p>
          <p className="text-xs text-white/75 mt-1">{style.categoryLabel}</p>
        </div>
        <Scissors className="w-5 h-5 text-white/60 shrink-0" aria-hidden="true" />
      </div>
    </div>
  );
}
