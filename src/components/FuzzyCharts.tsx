import { DefuzzificationCurvePoint, FuzzyVariableDef } from '../types';
import { evaluateMembership, FUZZY_VARIABLES } from '../lib/fuzzyEngine';

interface MembershipChartProps {
  variable: FuzzyVariableDef;
  currentValue?: number;
  compact?: boolean;
}

export function MembershipChart({ variable, currentValue, compact = false }: MembershipChartProps) {
  const width = 420;
  const height = compact ? 150 : 190;
  const padLeft = 36;
  const padRight = 16;
  const padTop = 14;
  const padBottom = 28;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toX = (val: number) => padLeft + ((val - variable.min) / (variable.max - variable.min)) * plotW;
  const toY = (mu: number) => padTop + (1 - mu) * plotH;

  const samples = 120;
  const termPaths = variable.terms.map((term) => {
    const pts: string[] = [];
    for (let i = 0; i <= samples; i++) {
      const xVal = variable.min + ((variable.max - variable.min) * i) / samples;
      const mu = evaluateMembership(xVal, term.shape);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(xVal).toFixed(2)} ${toY(mu).toFixed(2)}`);
    }
    return {
      term,
      d: pts.join(' '),
      activeMu: currentValue !== undefined ? evaluateMembership(currentValue, term.shape) : null,
    };
  });

  const xTicks = 5;
  const tickValues = Array.from({ length: xTicks }, (_, i) =>
    variable.min + ((variable.max - variable.min) * i) / (xTicks - 1)
  );

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
        <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{variable.name}</h4>
        {currentValue !== undefined && (
          <span className="font-mono text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">
            x = {variable.id === 'faceRatio' ? currentValue.toFixed(2) : currentValue.toFixed(1)}
          </span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={`Kurva fungsi keanggotaan untuk ${variable.name}`}
      >
        {/* Grid lines */}
        {[0, 0.5, 1].map((g) => (
          <g key={g}>
            <line
              x1={padLeft}
              y1={toY(g)}
              x2={width - padRight}
              y2={toY(g)}
              className="stroke-neutral-200 dark:stroke-neutral-800"
              strokeWidth="1"
            />
            <text
              x={padLeft - 6}
              y={toY(g) + 3.5}
              textAnchor="end"
              className="fill-neutral-400 dark:fill-neutral-500 font-mono text-[10px]"
            >
              {g.toFixed(1)}
            </text>
          </g>
        ))}

        {/* X ticks */}
        {tickValues.map((tv) => (
          <text
            key={tv}
            x={toX(tv)}
            y={height - 8}
            textAnchor="middle"
            className="fill-neutral-500 dark:fill-neutral-400 font-mono text-[10px]"
          >
            {variable.id === 'faceRatio' ? tv.toFixed(2) : tv.toFixed(0)}
          </text>
        ))}

        {/* Curves */}
        {termPaths.map(({ term, d }) => (
          <path
            key={term.id}
            d={d}
            fill="none"
            stroke={term.color}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        ))}

        {/* Active vertical indicator */}
        {currentValue !== undefined && (
          <>
            <line
              x1={toX(currentValue)}
              y1={padTop}
              x2={toX(currentValue)}
              y2={height - padBottom}
              className="stroke-[#0A0A0A] dark:stroke-white"
              strokeWidth="1.25"
              strokeDasharray="4 3"
            />
            {termPaths.map(({ term, activeMu }) =>
              activeMu !== null && activeMu > 0 ? (
                <circle
                  key={`dot-${term.id}`}
                  cx={toX(currentValue)}
                  cy={toY(activeMu)}
                  r="4"
                  fill={term.color}
                  className="stroke-white dark:stroke-[#121212]"
                  strokeWidth="1.5"
                />
              ) : null
            )}
          </>
        )}
      </svg>

      {/* Clean unboxed legend */}
      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
        {termPaths.map(({ term, activeMu }) => (
          <div key={`leg-${term.id}`} className="flex items-center gap-1.5">
            <span
              className="inline-block w-2.5 h-0.5 rounded-full"
              style={{ backgroundColor: term.color }}
              aria-hidden="true"
            />
            <span>{term.label}</span>
            {activeMu !== null && (
              <span className="font-mono text-neutral-900 dark:text-neutral-100 tabular-nums">
                {activeMu.toFixed(2)}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

interface DefuzzificationChartProps {
  curve: DefuzzificationCurvePoint[];
  centroid: number;
}

export function DefuzzificationChart({ curve, centroid }: DefuzzificationChartProps) {
  const width = 560;
  const height = 220;
  const padLeft = 40;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 32;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toX = (z: number) => padLeft + (z / 100) * plotW;
  const toY = (mu: number) => padTop + (1 - mu) * plotH;

  const outVar = FUZZY_VARIABLES.styleIndex;

  // Base membership outlines
  const basePaths = outVar.terms.map((term) => {
    const pts: string[] = [];
    for (let z = 0; z <= 100; z += 1) {
      pts.push(`${z === 0 ? 'M' : 'L'} ${toX(z).toFixed(2)} ${toY(evaluateMembership(z, term.shape)).toFixed(2)}`);
    }
    return { term, d: pts.join(' ') };
  });

  // Aggregated filled polygon
  const aggLinePts = curve.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.z).toFixed(2)} ${toY(p.aggregated).toFixed(2)}`);
  const aggLineD = aggLinePts.join(' ');
  const aggFillD = `${aggLineD} L ${toX(100).toFixed(2)} ${toY(0).toFixed(2)} L ${toX(0).toFixed(2)} ${toY(0).toFixed(2)} Z`;

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={`Kurva agregasi dan defuzzifikasi centroid dengan nilai ${centroid}`}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line
              x1={padLeft}
              y1={toY(g)}
              x2={width - padRight}
              y2={toY(g)}
              className="stroke-neutral-200 dark:stroke-neutral-800"
              strokeWidth="1"
            />
            <text
              x={padLeft - 6}
              y={toY(g) + 3.5}
              textAnchor="end"
              className="fill-neutral-400 dark:fill-neutral-500 font-mono text-[10px]"
            >
              {g.toFixed(2)}
            </text>
          </g>
        ))}

        {[0, 20, 40, 60, 80, 100].map((tick) => (
          <text
            key={tick}
            x={toX(tick)}
            y={height - 10}
            textAnchor="middle"
            className="fill-neutral-500 dark:fill-neutral-400 font-mono text-[10px]"
          >
            {tick}
          </text>
        ))}

        {/* Base curves lightly dashed */}
        {basePaths.map(({ term, d }) => (
          <path
            key={term.id}
            d={d}
            fill="none"
            stroke={term.color}
            strokeWidth="1.2"
            strokeDasharray="3 3"
            opacity="0.55"
          />
        ))}

        {/* Aggregated shaded area */}
        <path d={aggFillD} className="fill-[#0A0A0A]/12 dark:fill-white/15" />
        <path
          d={aggLineD}
          fill="none"
          className="stroke-[#0A0A0A] dark:stroke-white"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Centroid vertical line */}
        <line
          x1={toX(centroid)}
          y1={padTop}
          x2={toX(centroid)}
          y2={height - padBottom}
          className="stroke-[#C81E1E] dark:stroke-[#F87171]"
          strokeWidth="2"
          strokeDasharray="5 3"
        />
        <circle
          cx={toX(centroid)}
          cy={padTop + 6}
          r="4.5"
          className="fill-[#C81E1E] dark:fill-[#F87171] stroke-white dark:stroke-[#121212]"
          strokeWidth="1.5"
        />
        <text
          x={toX(centroid) > width - 110 ? toX(centroid) - 8 : toX(centroid) + 8}
          y={padTop + 10}
          textAnchor={toX(centroid) > width - 110 ? 'end' : 'start'}
          className="fill-[#B91C1C] dark:fill-[#FCA5A5] font-mono text-[11px] font-medium"
        >
          z* = {centroid.toFixed(2)}
        </text>
      </svg>

      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block w-3 h-2 bg-[#0A0A0A]/14 dark:bg-white/20 border border-[#0A0A0A] dark:border-white"
            aria-hidden="true"
          />
          <span>Area Agregasi (MAX)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block w-3 h-0.5 bg-[#C81E1E] dark:bg-[#F87171]"
            aria-hidden="true"
          />
          <span>Titik Centroid (z*)</span>
        </div>
        <span className="text-neutral-400 dark:text-neutral-600" aria-hidden="true">·</span>
        <span>0–38 Minimalis</span>
        <span className="text-neutral-400 dark:text-neutral-600" aria-hidden="true">·</span>
        <span>38–62 Seimbang</span>
        <span className="text-neutral-400 dark:text-neutral-600" aria-hidden="true">·</span>
        <span>62–100 Dinamis</span>
      </div>
    </div>
  );
}
