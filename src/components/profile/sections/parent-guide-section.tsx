"use client";

import { useProfileStore } from "@/stores/profile-store";
import { SectionHeader } from "../section-header";
import { ProfileCard } from "../profile-card";
import { BookOpen, Zap, Clock, CheckCircle, RotateCcw } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface CheckedItems {
  [key: string]: boolean;
}

export function ParentGuideSection() {
  const { parentGuide } = useProfileStore();
  const [checkedItems, setCheckedItems] = useState<CheckedItems>({});
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("parent-guide-progress");
    if (saved) {
      setCheckedItems(JSON.parse(saved));
    }
    setMounted(true);
  }, []);

  // Save to localStorage when changed
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("parent-guide-progress", JSON.stringify(checkedItems));
    }
  }, [checkedItems, mounted]);

  const handleCheck = (id: string, checked: boolean) => {
    setCheckedItems((prev) => ({ ...prev, [id]: checked }));
    if (checked) {
      toast.success("已完成一项任务！", { duration: 1500 });
    }
  };

  const resetProgress = () => {
    setCheckedItems({});
    toast.info("进度已重置");
  };

  // Calculate progress
  const totalItems =
    parentGuide.immediate.reduce((acc, s) => acc + s.actions.length, 0) +
    parentGuide.ongoing.reduce((acc, s) => acc + s.actions.length, 0);
  const completedItems = Object.values(checkedItems).filter(Boolean).length;
  const progressPercent = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

  const immediateTotal = parentGuide.immediate.reduce(
    (acc, s) => acc + s.actions.length,
    0
  );
  const immediateCompleted = parentGuide.immediate.reduce(
    (acc, section, sectionIndex) =>
      acc +
      section.actions.filter(
        (_, actionIndex) => checkedItems[`immediate-${sectionIndex}-${actionIndex}`]
      ).length,
    0
  );

  const ongoingTotal = parentGuide.ongoing.reduce(
    (acc, s) => acc + s.actions.length,
    0
  );
  const ongoingCompleted = parentGuide.ongoing.reduce(
    (acc, section, sectionIndex) =>
      acc +
      section.actions.filter(
        (_, actionIndex) => checkedItems[`ongoing-${sectionIndex}-${actionIndex}`]
      ).length,
    0
  );

  return (
    <section id="parent-guide" className="mb-16 scroll-mt-24">
      <SectionHeader number="七" title="家长操作指南" icon={BookOpen} />

      {/* Overall Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-green-500" />
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                执行进度追踪
              </h3>
              <p className="text-sm text-gray-500">
                已完成 {completedItems} / {totalItems} 项
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={resetProgress}
            className="text-gray-500"
          >
            <RotateCcw className="w-4 h-4 mr-1" />
            重置
          </Button>
        </div>
        <Progress value={progressPercent} className="h-3" />
        <div className="flex justify-between mt-2 text-sm text-gray-500">
          <span>即时项: {immediateCompleted}/{immediateTotal}</span>
          <span>持续项: {ongoingCompleted}/{ongoingTotal}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 即时启动项 */}
        <ProfileCard title="即时启动项" icon={Zap}>
          <div className="space-y-5">
            {parentGuide.immediate.map((section, sectionIndex) => (
              <div key={sectionIndex}>
                <h5 className="font-semibold text-blue-700 dark:text-blue-400 mb-3 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-400 text-xs font-bold">
                    {sectionIndex + 1}
                  </div>
                  {section.title}
                </h5>
                <ul className="space-y-2.5 pl-2">
                  {section.actions.map((action, actionIndex) => {
                    const id = `immediate-${sectionIndex}-${actionIndex}`;
                    const isChecked = checkedItems[id] || false;

                    return (
                      <li key={actionIndex} className="flex items-start gap-3">
                        <Checkbox
                          id={id}
                          checked={isChecked}
                          onCheckedChange={(checked) =>
                            handleCheck(id, checked as boolean)
                          }
                          className="mt-0.5"
                        />
                        <label
                          htmlFor={id}
                          className={`text-sm leading-relaxed cursor-pointer transition-all duration-200 ${
                            isChecked
                              ? "text-gray-400 line-through"
                              : "text-gray-700 dark:text-gray-300"
                          }`}
                        >
                          {action}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </ProfileCard>

        {/* 持续跟进项 */}
        <ProfileCard title="持续跟进项" icon={Clock}>
          <div className="space-y-5">
            {parentGuide.ongoing.map((section, sectionIndex) => (
              <div key={sectionIndex}>
                <h5 className="font-semibold text-blue-700 dark:text-blue-400 mb-3 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center text-purple-600 dark:text-purple-400 text-xs font-bold">
                    {sectionIndex + 1}
                  </div>
                  {section.title}
                </h5>
                <ul className="space-y-2.5 pl-2">
                  {section.actions.map((action, actionIndex) => {
                    const id = `ongoing-${sectionIndex}-${actionIndex}`;
                    const isChecked = checkedItems[id] || false;

                    return (
                      <li key={actionIndex} className="flex items-start gap-3">
                        <Checkbox
                          id={id}
                          checked={isChecked}
                          onCheckedChange={(checked) =>
                            handleCheck(id, checked as boolean)
                          }
                          className="mt-0.5"
                        />
                        <label
                          htmlFor={id}
                          className={`text-sm leading-relaxed cursor-pointer transition-all duration-200 ${
                            isChecked
                              ? "text-gray-400 line-through"
                              : "text-gray-700 dark:text-gray-300"
                          }`}
                        >
                          {action}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </ProfileCard>
      </div>
    </section>
  );
}
