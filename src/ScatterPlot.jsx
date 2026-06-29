import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { scaleLinear, mean, sum } from 'd3';
import { AxisBottom } from './AxisBottom.jsx';
import { AxisLeft } from './AxisLeft.jsx';
import { Tooltip } from './Tooltip.jsx';

const computeR2 = (data, slope, intercept) => {
  const yMean = mean(data, (d) => d.y);
  const ssTotal = sum(data, (d) => (d.y - yMean) ** 2);
  const ssResidual = sum(data, (d) => (d.y - (slope * d.x + intercept)) ** 2);
  return 1 - ssResidual / ssTotal;
};

const linearRegression = (data) => {
  const xMean = mean(data, (d) => d.x);
  const yMean = mean(data, (d) => d.y);
  const slope =
    sum(data, (d) => (d.x - xMean) * (d.y - yMean)) /
    sum(data, (d) => (d.x - xMean) ** 2);
  const intercept = yMean - slope * xMean;
  return { slope, intercept };
};

const MARGIN = { top: 30, right: 30, bottom: 100, left: 40 };

export function ScatterPlot({ data, width = 500, height = 450 }) {
  const [interactionData, setInteractionData] = useState(null);

  const boundsWidth = width - MARGIN.left - MARGIN.right;
  const boundsHeight = height - MARGIN.top - MARGIN.bottom;

  const xScale = scaleLinear().domain([0, 11]).range([0, boundsWidth]);
  const yScale = scaleLinear().domain([0, 11]).range([boundsHeight, 0]);

  const { slope, intercept } = linearRegression(data);
  const r2 = computeR2(data, slope, intercept);
  const x1 = xScale(0);
  const y1 = yScale(slope * 0 + intercept);
  const x2 = xScale(11);
  const y2 = yScale(slope * 11 + intercept);

  const circles = data.map((d, i) => (
    <motion.circle
      key={i}
      r={5}
      fill="#4f80ff"
      fillOpacity={0.3}
      stroke="#4f80ff"
      strokeOpacity={0.8}
      strokeWidth={1}
      initial={{ opacity: 0, cx: xScale(d.x), cy: yScale(d.y) }}
      animate={{ opacity: 1, cx: xScale(d.x), cy: yScale(d.y) }}
      exit={{ opacity: 0, cx: xScale(d.x), cy: yScale(d.y) }}
      transition={{ type: 'spring', stiffness: 100, damping: 18 }}
      style={{ cursor: 'pointer' }}
      onMouseEnter={() => setInteractionData({
        xPos: xScale(d.x) + MARGIN.left,
        yPos: yScale(d.y) + MARGIN.top,
        x: d.x,
        y: d.y,
      })}
      onMouseLeave={() => setInteractionData(null)}
    />
  ));

  return (
    <div style={{ position: 'relative', width, height }}>
    <svg width={width} height={height}>
      <g transform={`translate(${MARGIN.left}, ${MARGIN.top})`}>
        <motion.line
          animate={{ x1, y1, x2, y2 }}
          transition={{ type: 'spring', stiffness: 100, damping: 18 }}
          stroke="#99AFC2"
          strokeWidth={1}
          strokeOpacity={0.8}
        />
        <AnimatePresence>{circles}</AnimatePresence>
        <motion.text
          x={0}
          y={boundsHeight + MARGIN.bottom / 2 - 10}
          textAnchor="start"
          dominantBaseline="auto"
          animate={{ opacity: 1 }}
          style={{ fontSize: '12px', fontFamily: 'InterBold', fill: 'var(--accent)' }}
        >
          R² = {r2.toFixed(2)}
        </motion.text>
        <motion.text
          x={0}
          y={boundsHeight + MARGIN.bottom / 2 + 8}
          textAnchor="start"
          dominantBaseline="auto"
          animate={{ opacity: 1 }}
          style={{ fontSize: '12px', fontFamily: 'InterBold', fill: 'var(--accent)' }}
        >
          Correlation = {(Math.sign(slope) * Math.sqrt(r2)).toFixed(2)}
        </motion.text>
        <g transform={`translate(0, ${boundsHeight})`}>
          <AxisBottom xScale={xScale} pixelsPerTick={70} label="Label →" />
        </g>
        <AxisLeft yScale={yScale} pixelsPerTick={80} boundsWidth={boundsWidth} label="↑ Label " />
      </g>
    </svg>
    <Tooltip interactionData={interactionData} width={width} height={height} />
    </div>
  );
}
