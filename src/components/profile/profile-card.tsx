"use client";

import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ProfileCardProps {
  title: string;
  icon: LucideIcon;
  children: React.ReactNode;
  variant?: "default" | "highlight" | "warning";
  className?: string;
}

export function ProfileCard({
  title,
  icon: Icon,
  children,
  variant = "default",
  className,
}: ProfileCardProps) {
  const variantStyles = {
    default: "border-transparent",
    highlight: "border-blue-200 bg-blue-50/50",
    warning: "border-yellow-200 bg-yellow-50/50",
  };

  return (
    <Card
      className={cn(
        "shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1",
        variantStyles[variant],
        className
      )}
    >
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-blue-600 flex items-center gap-2">
          <Icon className="w-5 h-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
