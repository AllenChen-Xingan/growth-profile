"use client";

import { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SectionHeaderProps {
  number: string;
  title: string;
  icon: LucideIcon;
  timestamp?: string;
  variant?: "default" | "blue";
}

export function SectionHeader({
  number,
  title,
  icon: Icon,
  timestamp,
  variant = "default",
}: SectionHeaderProps) {
  const gradientClass =
    variant === "blue"
      ? "bg-gradient-to-r from-blue-600 to-blue-500"
      : "bg-gradient-to-r from-blue-700 to-blue-500";

  const titleClass =
    variant === "blue" ? "text-blue-600" : "text-blue-700";

  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-full ${gradientClass} flex items-center justify-center shadow-md`}
        >
          <Icon className="w-5 h-5 text-white" />
        </div>
        <h2 className={`text-2xl font-bold ${titleClass}`}>
          {number}、{title}
        </h2>
      </div>
      {timestamp && (
        <Badge variant="secondary" className="text-xs">
          {timestamp}
        </Badge>
      )}
    </div>
  );
}
