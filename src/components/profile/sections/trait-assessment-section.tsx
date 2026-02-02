"use client";

import { useProfileStore } from "@/stores/profile-store";
import { SectionHeader } from "../section-header";
import { ProfileCard } from "../profile-card";
import { InteractiveRadarChart } from "../interactive-radar-chart";
import { LineChart, Flame, Sparkles, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function TraitAssessmentSection() {
  const { traits, learningMotivation, selfEfficacy } = useProfileStore();

  return (
    <section id="trait-assessment" className="mb-16 scroll-mt-24">
      <SectionHeader number="三" title="特质深度评估" icon={LineChart} />

      <Card className="shadow-md mb-6">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-blue-600 flex items-center gap-2">
            <LineChart className="w-5 h-5" />
            能力与态度评估雷达图
          </CardTitle>
        </CardHeader>
        <CardContent>
          <InteractiveRadarChart data={traits} size={320} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 学习动力分析 */}
        <ProfileCard title="学习动力分析" icon={Flame}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">当前状态</span>
              <Badge variant="destructive">{learningMotivation.status}</Badge>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              {learningMotivation.description}
            </p>
            <div className="pt-3 border-t">
              <h5 className="font-medium text-blue-700 mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                改善建议
              </h5>
              <ul className="space-y-2">
                {learningMotivation.suggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-gray-600"
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ProfileCard>

        {/* 自我效能分析 */}
        <ProfileCard title="自我效能分析" icon={Sparkles}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">当前状态</span>
              <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                {selfEfficacy.status}
              </Badge>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              {selfEfficacy.description}
            </p>
            <div className="pt-3 border-t">
              <h5 className="font-medium text-blue-700 mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                改善建议
              </h5>
              <ul className="space-y-2">
                {selfEfficacy.suggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-gray-600"
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ProfileCard>
      </div>
    </section>
  );
}
