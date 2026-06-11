interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  segments: DonutSegment[];
  size?: number;
}

function getSegmentMidpoint(startPct: number, endPct: number, radius: number) {
  const midPct = (startPct + endPct) / 2;
  const angle = (midPct / 100) * 360 - 90;
  const rad = (angle * Math.PI) / 180;
  return {
    x: 50 + radius * Math.cos(rad),
    y: 50 + radius * Math.sin(rad),
  };
}
export default function DonutChart({ segments }: DonutChartProps) {
  const segmentsWithPositions = segments.reduce(
    (acc, segment) => {
      const start = acc.cumulative;
      const end = acc.cumulative + segment.value;
      acc.items.push({ ...segment, start, end });
      acc.cumulative = end;
      return acc;
    },
    {
      cumulative: 0,
      items: [] as (DonutSegment & { start: number; end: number })[],
    },
  ).items;

  return (
    <svg viewBox="0 0 100 100" className="w-44 h-44 -rotate-90">
      {segmentsWithPositions.map((segment) => {
        const { start, end } = segment;
        const mid = getSegmentMidpoint(start, end, 32);
        const startAngle = (start / 100) * 2 * Math.PI;
        const endAngle = (end / 100) * 2 * Math.PI;
        const x1 = 50 + 38 * Math.sin(startAngle);
        const y1 = 50 - 38 * Math.cos(startAngle);
        const x2 = 50 + 38 * Math.sin(endAngle);
        const y2 = 50 - 38 * Math.cos(endAngle);
        const largeArc = segment.value > 50 ? 1 : 0;

        return (
          <g key={segment.label}>
            <path
              d={`M 50 50 L ${x1} ${y1} A 38 38 0 ${largeArc} 1 ${x2} ${y2} Z`}
              fill={segment.color}
            />
            {segment.value > 5 && (
              <text
                x={mid.x}
                y={mid.y}
                style={{
                  rotate: "90deg",
                  transformOrigin: `${mid.x}px ${mid.y}px`,
                }}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="5"
                fontWeight="700"
                fill="white">
                {segment.value}%
              </text>
            )}
          </g>
        );
      })}
      <circle cx="50" cy="50" r="24" className="fill-white" />
    </svg>
  );
}