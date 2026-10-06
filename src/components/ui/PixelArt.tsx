type PixelArtProps = {
  rows: readonly string[];
  className?: string;
};

type PixelRun = { x: number; y: number; width: number };

function toPixelRuns(rows: readonly string[]): PixelRun[] {
  return rows.flatMap((row, y) =>
    [...row.matchAll(/#+/g)].map((match) => ({
      x: match.index,
      y,
      width: match[0].length,
    })),
  );
}

export function PixelArt({ rows, className }: PixelArtProps) {
  const width = Math.max(...rows.map((row) => row.length));

  return (
    <svg
      viewBox={`0 0 ${width} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden
      className={className}
    >
      {toPixelRuns(rows).map(({ x, y, width: runWidth }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={runWidth} height={1} />
      ))}
    </svg>
  );
}
