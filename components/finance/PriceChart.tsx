"use client";

import type { PricePoint } from "@/lib/types";

interface PriceChartProps {
  data: PricePoint[];
  positive?: boolean;
  height?: number;
}

const VIEW_W = 600;
const VIEW_H = 220;
const PAD_TOP = 12;
const PAD_BOTTOM = 24;

export function PriceChart({
  data,
  positive = true,
  height = 260,
}: PriceChartProps) {
  const color = positive ? "#12805C" : "#C4372B";

  if (data.length < 2) {
    return (
      <div
        style={{ height }}
        className="flex items-center justify-center text-xs text-gray-600"
      >
        Sin datos suficientes para mostrar el gráfico.
      </div>
    );
  }

  const values = data.map((d) => d.v);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const plotH = VIEW_H - PAD_TOP - PAD_BOTTOM;
  const step = VIEW_W / (data.length - 1);

  const points = data.map((d, i) => {
    const x = i * step;
    const y =
      PAD_TOP + plotH - ((d.v - min) / range) * plotH;

    return { x, y, t: d.t };
  });

  const linePath = points
    .map(
      (p, i) =>
        `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
    )
    .join(" ");

  const areaPath =
    `${linePath} ` +
    `L ${points[points.length - 1].x.toFixed(1)} ${VIEW_H - PAD_BOTTOM} ` +
    `L ${points[0].x.toFixed(1)} ${VIEW_H - PAD_BOTTOM} Z`;

  return (
    <div style={{ width: "100%", height }}>
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="none"
        width="100%"
        height="100%"
        role="img"
        aria-label="Evolución del precio"
      >
        <defs>
          <linearGradient
            id="price-chart-gradient"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor={color}
              stopOpacity={0.18}
            />
            <stop
              offset="100%"
              stopColor={color}
              stopOpacity={0}
            />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1={0}
            x2={VIEW_W}
            y1={PAD_TOP + plotH * f}
            y2={PAD_TOP + plotH * f}
            stroke="#EEF1F6"
            strokeWidth={1}
          />
        ))}

        <path
          d={areaPath}
          fill="url(#price-chart-gradient)"
        />

        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {points.map((p, i) => (
          <text
            key={i}
            x={p.x}
            y={VIEW_H - 6}
            textAnchor="middle"
            fontSize={11}
            fill="#5B6472"
            fontFamily="Inter, sans-serif"
          >
            {p.t}
          </text>
        ))}
      </svg>
    </div>
  );
}
