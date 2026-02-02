"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  label: string;
  value: number;
  max?: number;
  sublabel?: string;
  description?: string;
  color?: "primary" | "success" | "warning" | "danger";
}

export function ProgressBar({
  label,
  value,
  max = 100,
  sublabel,
  description,
  color = "primary",
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const colorStyles = {
    primary: "from-blue-500 to-blue-600",
    success: "from-green-500 to-green-600",
    warning: "from-yellow-500 to-orange-500",
    danger: "from-red-500 to-red-600",
  };

  // 根据分数自动选择颜色
  const autoColor =
    percentage >= 60
      ? "success"
      : percentage >= 40
      ? "warning"
      : "danger";
  const finalColor = color === "primary" ? autoColor : color;

  return (
    <div className="mb-4">
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="text-gray-700 font-medium">{label}</span>
        {sublabel && (
          <span className="text-sm text-gray-500">{sublabel}</span>
        )}
      </div>
      <div className="h-2.5 bg-blue-100 rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full bg-gradient-to-r transition-all duration-500",
            colorStyles[finalColor]
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {description && (
        <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
