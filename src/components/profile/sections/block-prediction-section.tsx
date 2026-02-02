"use client";

import { useProfileStore } from "@/stores/profile-store";
import { SectionHeader } from "../section-header";
import { ProfileCard } from "../profile-card";
import { AlertTriangle, Clock, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function BlockPredictionSection() {
  const { blockPoints } = useProfileStore();

  const riskColors = {
    high: "bg-red-100 text-red-700 border-red-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    low: "bg-green-100 text-green-700 border-green-200",
  };

  const riskLabels = {
    high: "高风险",
    medium: "中风险",
    low: "低风险",
  };

  return (
    <section id="block-prediction" className="mb-16 scroll-mt-24">
      <SectionHeader number="四" title="成才卡点预测" icon={AlertTriangle} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 短期卡点 */}
        <ProfileCard title="短期卡点（1-2年）" icon={Clock}>
          <div className="space-y-4">
            {blockPoints.shortTerm.map((point, index) => (
              <div
                key={index}
                className={cn(
                  "p-4 rounded-lg border",
                  point.risk === "high"
                    ? "bg-red-50 border-red-200"
                    : point.risk === "medium"
                    ? "bg-yellow-50 border-yellow-200"
                    : "bg-green-50 border-green-200"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-semibold text-gray-800">{point.title}</h5>
                  <Badge className={riskColors[point.risk]}>
                    {riskLabels[point.risk]}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </ProfileCard>

        {/* 中长期卡点 */}
        <ProfileCard title="中长期卡点（3-5年）" icon={Calendar}>
          <div className="space-y-4">
            {blockPoints.longTerm.map((point, index) => (
              <div
                key={index}
                className={cn(
                  "p-4 rounded-lg border",
                  point.risk === "high"
                    ? "bg-red-50 border-red-200"
                    : point.risk === "medium"
                    ? "bg-yellow-50 border-yellow-200"
                    : "bg-green-50 border-green-200"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-semibold text-gray-800">{point.title}</h5>
                  <Badge className={riskColors[point.risk]}>
                    {riskLabels[point.risk]}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </ProfileCard>
      </div>
    </section>
  );
}
