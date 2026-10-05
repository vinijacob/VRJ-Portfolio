const doorPanelRows = [82, 138, 194, 250];
const doorPanelColumns = [44, 110];

export function TardisIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 320"
      aria-hidden
      className={className}
      strokeWidth={2}
    >
      <rect
        x="88"
        y="1"
        width="24"
        height="6"
        className="fill-tardis stroke-ink"
      />
      <rect
        x="92"
        y="7"
        width="16"
        height="16"
        className="fill-accent stroke-ink motion-safe:animate-pulse"
      />
      <rect
        x="40"
        y="23"
        width="120"
        height="12"
        className="fill-tardis stroke-ink"
      />
      <rect
        x="30"
        y="35"
        width="140"
        height="12"
        className="fill-tardis stroke-ink"
      />
      <rect
        x="24"
        y="47"
        width="152"
        height="24"
        className="fill-ink stroke-ink"
      />
      <text
        x="100"
        y="64"
        textAnchor="middle"
        className="fill-surface font-mono text-[13px] tracking-[0.2em]"
      >
        POLICE BOX
      </text>
      <rect
        x="24"
        y="71"
        width="152"
        height="231"
        className="fill-tardis stroke-ink"
      />
      <rect
        x="24"
        y="71"
        width="14"
        height="231"
        className="fill-tardis stroke-ink"
      />
      <rect
        x="162"
        y="71"
        width="14"
        height="231"
        className="fill-tardis stroke-ink"
      />
      <rect
        x="96"
        y="71"
        width="8"
        height="231"
        className="fill-tardis stroke-ink"
      />
      {doorPanelColumns.map((x) =>
        doorPanelRows.map((y, row) => (
          <g key={`${x}-${y}`}>
            <rect
              x={x}
              y={y}
              width="46"
              height="48"
              className={
                row === 0 ? "fill-surface stroke-ink" : "fill-tardis stroke-ink"
              }
            />
            {row === 0 && (
              <path
                d={`M${x + 15.3} ${y} V${y + 48} M${x + 30.6} ${y} V${y + 48} M${x} ${y + 24} H${x + 46}`}
                className="stroke-ink"
              />
            )}
          </g>
        )),
      )}
      <rect
        x="52"
        y="146"
        width="30"
        height="32"
        className="fill-surface stroke-ink"
      />
      <rect
        x="16"
        y="302"
        width="168"
        height="15"
        className="fill-tardis stroke-ink"
      />
    </svg>
  );
}
