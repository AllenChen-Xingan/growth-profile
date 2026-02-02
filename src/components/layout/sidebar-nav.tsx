"use client";

import { useProfileStore } from "@/stores/profile-store";
import { cn } from "@/lib/utils";
import {
  User,
  Zap,
  Brain,
  LineChart,
  AlertTriangle,
  Heart,
  Compass,
  BookOpen,
} from "lucide-react";

const navItems = [
  { id: "basic-info", label: "基础信息", icon: User },
  { id: "energy-analysis", label: "能量分析", icon: Zap },
  { id: "dynamic-assessment", label: "智能评估", icon: Brain },
  { id: "trait-assessment", label: "特质评估", icon: LineChart },
  { id: "block-prediction", label: "卡点预测", icon: AlertTriangle },
  { id: "resource-list", label: "积极资源", icon: Heart },
  { id: "potential-direction", label: "发展方向", icon: Compass },
  { id: "parent-guide", label: "家长指南", icon: BookOpen },
];

interface SidebarNavProps {
  className?: string;
}

export function SidebarNav({ className }: SidebarNavProps) {
  const { activeSection, setActiveSection } = useProfileStore();

  const handleClick = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className={cn("space-y-1", className)}>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;

        return (
          <button
            key={item.id}
            onClick={() => handleClick(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            )}
          >
            <Icon className="w-4 h-4" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
