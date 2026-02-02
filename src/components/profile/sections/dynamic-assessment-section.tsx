"use client";

import { useProfileStore } from "@/stores/profile-store";
import { SectionHeader } from "../section-header";
import { ProfileCard } from "../profile-card";
import { Brain, CheckCircle, Database, Link } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function DynamicAssessmentSection() {
  const { assessmentInsights } = useProfileStore();

  return (
    <section id="dynamic-assessment" className="mb-16 scroll-mt-24">
      <SectionHeader
        number="二"
        title="动态智能评估报告"
        icon={Brain}
        variant="blue"
        timestamp="评估时间：2026-02-01"
      />

      <Card className="shadow-md">
        <CardContent className="p-6">
          {/* 评估报告展示区 */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 mb-6">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-700 mb-2">
                高飞智能评估报告
              </h3>
              <p className="text-gray-600">
                基于AI大模型的多维度智能分析
              </p>
            </div>
          </div>

          {/* 评估特点说明 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h4 className="font-semibold text-blue-600 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                科学识别·精准定位
              </h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">▸</span>
                  <span>追踪51个面部肌肉群30秒运动特征，精准识别思维、情绪、行为模式</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">▸</span>
                  <span>消除"教育玄学"，定位核心潜力与成长雷区，为个性化引导提供数据支撑</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">▸</span>
                  <span>结合孩子课堂表现与居家行为，形成多维度动态评估结论</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-600 mb-3 flex items-center gap-2">
                <Database className="w-5 h-5" />
                大数据·智能决策
              </h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">▸</span>
                  <span>基于国内首个国家网信办备案心理大模型，融合180.9万学生多模态数据</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">▸</span>
                  <span>130亿参数规模+8000万+人数据样本集，确保评估结论科学性与准确性</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">▸</span>
                  <span>动态更新评估结果，支持多次评测对比，跟踪成长轨迹</span>
                </li>
              </ul>
            </div>
          </div>

          {/* 深度解读 */}
          <div className="border-t pt-6">
            <h4 className="font-semibold text-blue-700 mb-4 flex items-center gap-2">
              <Link className="w-5 h-5" />
              评估内容深度解读
            </h4>
            <div className="bg-blue-50 rounded-xl p-5 space-y-5">
              {assessmentInsights.map((insight, index) => (
                <div key={index}>
                  <h5 className="font-semibold text-blue-700 mb-2">
                    {index + 1}. {insight.title}
                  </h5>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {insight.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
