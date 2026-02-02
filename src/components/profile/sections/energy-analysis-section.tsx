"use client";

import { useProfileStore } from "@/stores/profile-store";
import { ProfileCard } from "../profile-card";
import { Zap, AlertTriangle, User, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function EnergyAnalysisSection() {
  const { energyAnalysis } = useProfileStore();

  return (
    <section id="energy-analysis" className="mb-16 scroll-mt-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 能量报告图示 */}
        <Card className="shadow-md hover:shadow-lg transition-all duration-300">
          <CardContent className="p-6">
            <div className="aspect-square bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center">
              <div className="text-center p-6">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                  <Zap className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-blue-700 mb-2">
                  能量状态分析
                </h3>
                <p className="text-sm text-gray-600">
                  基于行为观察与访谈的综合评估
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 能量分析详情 */}
        <ProfileCard title="能量分析" icon={Zap}>
          <div className="space-y-5">
            {/* 孩子能量状态 */}
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-blue-600" />
                <span className="font-semibold text-blue-700">孩子能量状态</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {energyAnalysis.child}
              </p>
            </div>

            {/* 家长能量状态 */}
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-purple-600" />
                <span className="font-semibold text-purple-700">妈妈能量状态</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {energyAnalysis.parent}
              </p>
            </div>

            {/* 风险提示 */}
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-yellow-600" />
                <span className="font-semibold text-yellow-700">核心风险</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {energyAnalysis.risk}
              </p>
            </div>
          </div>
        </ProfileCard>
      </div>
    </section>
  );
}
