"use client";

interface RadarChartProps {
  data: { label: string; value: number }[];
  maxValue?: number;
  size?: number;
}

export function RadarChart({
  data,
  maxValue = 100,
  size = 300,
}: RadarChartProps) {
  const center = size / 2;
  const radius = (size / 2) * 0.75;
  const angleStep = (2 * Math.PI) / data.length;

  // 生成多边形顶点
  const getPoint = (index: number, value: number) => {
    const angle = angleStep * index - Math.PI / 2;
    const r = (value / maxValue) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  // 生成网格线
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

  // 生成数据多边形
  const dataPoints = data
    .map((item, i) => {
      const point = getPoint(i, item.value);
      return `${point.x},${point.y}`;
    })
    .join(" ");

  // 生成轴线和标签
  const axes = data.map((item, i) => {
    const endPoint = getPoint(i, maxValue);
    const labelPoint = getPoint(i, maxValue * 1.15);
    return {
      line: { x1: center, y1: center, x2: endPoint.x, y2: endPoint.y },
      label: { x: labelPoint.x, y: labelPoint.y, text: item.label },
      value: item.value,
    };
  });

  return (
    <div className="flex justify-center">
      <svg width={size} height={size} className="overflow-visible">
        {/* 网格 */}
        {gridPolygons.map((points, i) => (
          <polygon
            key={i}
            points={points}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="1"
          />
        ))}

        {/* 轴线 */}
        {axes.map((axis, i) => (
          <line
            key={i}
            x1={axis.line.x1}
            y1={axis.line.y1}
            x2={axis.line.x2}
            y2={axis.line.y2}
            stroke="#d1d5db"
            strokeWidth="1"
          />
        ))}

        {/* 数据区域 */}
        <polygon
          points={dataPoints}
          fill="rgba(59, 130, 246, 0.3)"
          stroke="#3b82f6"
          strokeWidth="2"
        />

        {/* 数据点 */}
        {data.map((item, i) => {
          const point = getPoint(i, item.value);
          return (
            <circle
              key={i}
              cx={point.x}
              cy={point.y}
              r="5"
              fill="#3b82f6"
              stroke="white"
              strokeWidth="2"
            />
          );
        })}

        {/* 标签 */}
        {axes.map((axis, i) => (
          <text
            key={i}
            x={axis.label.x}
            y={axis.label.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-xs fill-gray-600 font-medium"
          >
            {axis.label.text}
          </text>
        ))}

        {/* 数值标签 */}
        {data.map((item, i) => {
          const point = getPoint(i, item.value);
          const offset = item.value > 50 ? -15 : 15;
          return (
            <text
              key={`value-${i}`}
              x={point.x}
              y={point.y + offset}
              textAnchor="middle"
              className="text-xs fill-blue-600 font-semibold"
            >
              {item.value}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
