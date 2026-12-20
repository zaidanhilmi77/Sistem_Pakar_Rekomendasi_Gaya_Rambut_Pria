import { FaceShapeKey } from '../types';

interface FaceShapeIconProps {
  shape: FaceShapeKey;
  active?: boolean;
}

export function FaceShapeIcon({ shape, active = false }: FaceShapeIconProps) {
  const pathByShape: Record<FaceShapeKey, string> = {
    oval: 'M24 6 C34 6 39 14 39 24 C39 35 32 43 24 43 C16 43 9 35 9 24 C9 14 14 6 24 6 Z',
    bulat: 'M24 8 C35 8 42 15 42 25 C42 35 34 42 24 42 C14 42 6 35 6 25 C6 15 13 8 24 8 Z',
    persegi: 'M12 10 L36 10 Q40 10 40 15 L40 31 Q40 40 31 41 L24 42 L17 41 Q8 40 8 31 L8 15 Q8 10 12 10 Z',
    lonjong: 'M24 4 C32 4 36 11 36 24 C36 37 31 44 24 44 C17 44 12 37 12 24 C12 11 16 4 24 4 Z',
  };

  return (
    <svg
      viewBox="0 0 48 48"
      className={`w-9 h-9 shrink-0 transition-colors ${
        active
          ? 'stroke-[#0A0A0A] dark:stroke-white fill-[#0A0A0A]/10 dark:fill-white/15'
          : 'stroke-neutral-400 dark:stroke-neutral-500 fill-neutral-400/10 dark:fill-neutral-700/20'
      }`}
      aria-hidden="true"
    >
      <path
        d={pathByShape[shape]}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <line
        x1="15"
        y1="22"
        x2="33"
        y2="22"
        strokeWidth="0.9"
        strokeDasharray="2 2"
        opacity="0.55"
      />
      <line
        x1="24"
        y1="10"
        x2="24"
        y2="39"
        strokeWidth="0.9"
        strokeDasharray="2 2"
        opacity="0.45"
      />
    </svg>
  );
}
