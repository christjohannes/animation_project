const TICK_LENGTH = 6;

export const AxisBottom = ({ xScale, pixelsPerTick, label }) => {
  const range = xScale.range();
  const width = range[1] - range[0];
  const numberOfTicksTarget = Math.floor(width / pixelsPerTick);

  // Create a number formatter
  const formatNumber = (num) => num.toLocaleString(); // e.g., 10000 -> "10,000"

  return (
    <>
      {/* Axis line */}
      <line x1={range[0]} y1={0} x2={range[1]} y2={0} stroke="currentColor" fill="none" />

      {/* Ticks */}
      {xScale.ticks(numberOfTicksTarget).map((value) => (
        <g key={value} transform={`translate(${xScale(value)}, 0)`}>
          <line y2={TICK_LENGTH} stroke="currentColor" />
          <text
            style={{
              fontSize: "12px",
              fontFamily: "var(--font-text)",
              textAnchor: "middle",
              transform: "translateY(20px)"
            }}
          >
            {formatNumber(value)}
          </text>
        </g>
      ))}

    </>
  );
};