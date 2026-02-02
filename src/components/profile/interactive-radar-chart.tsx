"use client";

import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface RadarChartProps {
  data: { label: string; value: number }[];
  maxValue?: number;
  size?: number;
}

export function InteractiveRadarChart({
  data,
  maxValue = 100,
  size = 320,
}: RadarChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [animationComplete, setAnimationComplete] = useState(false);

  const center = size / 2;
  const radius = (size / 2) * 0.75;
  const angleStep = (2 * Math.PI) / data.length;

  // Start animation after mount
  useState(() => {
    setTimeout(() => setAnimationComplete(true), 100);
  });

  const getPoint = (index: number, value: number) => {
    const angle = angleStep * index - Math.PI / 2;
    const r = (value / maxValue) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1];
  const gridPolygons = gridLevels.map((level) => {
    const points = data
      .map((_, i) => {
        const point = getPoint(i, level * maxValue);
        return `${point.x},${point.y}`;
      })
      .join(" ");
    return points;
  });

  const dataPoints = data
    .map((item, i) => {
      const animatedValue = animationComplete ? item.value : 0;
      const point = getPoint(i, animatedValue);
      return `${point.x},${point.y}`;
    })
    .join(" ");

  const axes = data.map((item, i) => {
    const endPoint = getPoint(i, maxValue);
    const labelPoint = getPoint(i, maxValue * 1.18);
    return {
      line: { x1: center, y1: center, x2: endPoint.x, y2: endPoint.y },
      label: { x: labelPoint.x, y: labelPoint.y, text: item.label },
      value: item.value,
    };
  });

  const getStatusColor = (value: number) => {
    if (value >= 70) return "text-green-600";
    if (value >= 50) return "text-blue-600";
    if (value >= 30) return "text-yellow-600";
    return "text-red-600";
  };

  const getStatusText = (value: number) => {
    if (value >= 70) return "优秀";
    if (value >= 50) return "良好";
    if (value >= 30) return "待提升";
    return "需关注";
  };

  return (
    <TooltipProvider>
      <div className="flex justify-center">
        <svg width={size} height={size} className="overflow-visible">
          {/* Background gradient */}
          <defs>
            <radialGradient id="radarBg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#eff6ff" />
              <stop offset="100%" stopColor="#dbeafe" />
            </radialGradient>
            <linearGradient id="dataGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.3" />
            </linearGradient>
          </defs>

          {/* Grid polygons */}
          {gridPolygons.map((points, i) => (
            <polygon
              key={i}
              points={points}
              fill={i === gridPolygons.length - 1 ? "url(#radarBg)" : "none"}
              stroke="#cbd5e1"
              strokeWidth="1"
              className="dark:stroke-gray-600"
            />
          ))}

          {/* Grid labels */}
          {gridLevels.map((level, i) => (
            <text
              key={i}
              x={center + 8}
              y={center - level * radius + 4}
              className="text-[10px] fill-gray-400"
            >
              {Math.round(level * maxValue)}
            </text>
          ))}

          {/* Axis lines */}
          {axes.map((axis, i) => (
            <line
              key={i}
              x1={axis.line.x1}
              y1={axis.line.y1}
              x2={axis.line.x2}
              y2={axis.line.y2}
              stroke="#d1d5db"
              strokeWidth="1"
              className="dark:stroke-gray-600"
            />
          ))}

          {/* Data polygon with animation */}
          <polygon
            points={dataPoints}
            fill="url(#dataGradient)"
            stroke="#3b82f6"
            strokeWidth="2"
            className="transition-all duration-1000 ease-out"
          />

          {/* Interactive data points */}
          {data.map((item, i) => {
            const animatedValue = animationComplete ? item.value : 0;
            const point = getPoint(i, animatedValue);
            const isHovered = hoveredIndex === i;

            return (
              <Tooltip key={i}>
                <TooltipTrigger asChild>
                  <g
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className="cursor-pointer"
                  >
                    {/* Hover ring */}
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={isHovered ? 12 : 0}
                      fill="#3b82f6"
                      fillOpacity="0.2"
                      className="transition-all duration-200"
                    />
                    {/* Main point */}
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={isHovered ? 7 : 5}
                      fill="#3b82f6"
                      stroke="white"
                      strokeWidth="2"
                      className="transition-all duration-200"
                    />
                  </g>
                </TooltipTrigger>
                <TooltipContent className="p-3">
                  <div className="text-center">
                    <div className="font-semibold">{item.label}</div>
                    <div className={`text-2xl font-bold ${getStatusColor(item.value)}`}>
                      {item.value}分
                    </div>
                    <div className={`text-sm ${getStatusColor(item.value)}`}>
                      {getStatusText(item.value)}
                    </div>
                  </div>
                </TooltipContent>
              </Tooltip>
            );
          })}

          {/* Labels */}
          {axes.map((axis, i) => (
            <text
              key={i}
              x={axis.label.x}
              y={axis.label.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className={`text-xs font-medium transition-all duration-200 ${
                hoveredIndex === i
                  ? "fill-blue-600 font-semibold"
                  : "fill-gray-600 dark:fill-gray-400"
              }`}
            >
              {axis.label.text}
            </text>
          ))}
        </svg>
      </div>
    </TooltipProvider>
  );
}
