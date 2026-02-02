"use client";

import { useProfileStore } from "@/stores/profile-store";
import { SectionHeader } from "../section-header";
import { ProfileCard } from "../profile-card";
import { ProgressBar } from "../progress-bar";
import { User, BookOpen, Clock, Circle } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function BasicInfoSection() {
  const { profile, subjects, learningBehaviors } = useProfileStore();

  return (
    <section id="basic-info" className="mb-16 scroll-mt-24">
      <SectionHeader number="一" title="基础信息" icon={User} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 个人基础信息 */}
        <ProfileCard title="个人基础信息" icon={User}>
          <div className="space-y-3">
            {[
              { label: "性别", value: profile.gender },
              { label: "年龄", value: `${profile.age}岁` },
              { label: "当前年级", value: profile.grade },
              { label: "教育体系", value: profile.educationSystem },
            ].map((item) => (
              <div
                key={item.label}
                className="flex justify-between pb-2 border-b border-gray-100"
              >
                <span className="text-gray-500">{item.label}</span>
                <span className="font-medium text-gray-800">{item.value}</span>
              </div>
            ))}
            <div className="pt-1">
              <span className="text-gray-500 block mb-1">学业表现</span>
              <p className="text-sm text-gray-700 leading-relaxed">
                {profile.academicPerformance}
              </p>
            </div>
          </div>
        </ProfileCard>

        {/* 学科表现分析 */}
        <ProfileCard title="学科表现分析" icon={BookOpen}>
          <div className="space-y-4">
            {subjects.map((subject) => (
              <ProgressBar
                key={subject.name}
                label={subject.name}
                value={subject.score}
                sublabel={subject.level}
                description={subject.description}
              />
            ))}
          </div>
        </ProfileCard>

        {/* 学习行为特征 */}
        <ProfileCard
          title="学习行为特征"
          icon={Clock}
          className="md:col-span-2"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 居家学习表现 */}
            <div>
              <h4 className="font-semibold text-blue-700 mb-3">居家学习表现</h4>
              <ul className="space-y-3">
                {learningBehaviors.home.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Circle className="w-2 h-2 mt-2 text-blue-500 fill-blue-500 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-gray-800 text-sm">
                        {item.title}
                      </span>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* 学校课堂表现 */}
            <div>
              <h4 className="font-semibold text-blue-700 mb-3">学校课堂表现</h4>
              <ul className="space-y-3">
                {learningBehaviors.school.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Circle className="w-2 h-2 mt-2 text-blue-500 fill-blue-500 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-gray-800 text-sm">
                        {item.title}
                      </span>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* 老师评价 */}
            <div>
              <h4 className="font-semibold text-blue-700 mb-3">老师评价</h4>
              <ul className="space-y-3">
                {learningBehaviors.teacher.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Circle className="w-2 h-2 mt-2 text-blue-500 fill-blue-500 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-gray-800 text-sm">
                        {item.title}
                      </span>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                        {item.content}
                      </p>
                    </div>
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
