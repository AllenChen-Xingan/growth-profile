"use client";

import { useProfileStore } from "@/stores/profile-store";
import { SectionHeader } from "../section-header";
import { Compass, Briefcase, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function PotentialDirectionSection() {
  const { directions } = useProfileStore();

  return (
    <section id="potential-direction" className="mb-16 scroll-mt-24">
      <SectionHeader number="六" title="潜力发展方向" icon={Compass} />

      <div className="space-y-6">
        {directions.map((direction, index) => (
          <Card key={index} className="shadow-md hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold text-blue-600 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
                {direction.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-700 leading-relaxed">
                {direction.description}
              </p>

              {/* 职业推荐 */}
              <div>
                <h5 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  推荐职业方向
                </h5>
                <div className="flex flex-wrap gap-2">
                  {direction.careers.map((career, careerIndex) => (
                    <Badge
                      key={careerIndex}
                      variant="secondary"
                      className="bg-blue-100 text-blue-700"
                    >
                      {career}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* 发展路径 */}
              <div>
                <h5 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-blue-600" />
                  发展路径
                </h5>
                <div className="relative pl-4 border-l-2 border-blue-200 space-y-4">
                  {direction.path.map((step, stepIndex) => (
                    <div key={stepIndex} className="relative">
                      <div className="absolute -left-[21px] w-4 h-4 rounded-full bg-blue-500 border-2 border-white" />
                      <p className="text-sm text-gray-600 pl-4">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
