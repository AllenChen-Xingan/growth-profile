"use client";

import { useProfileStore } from "@/stores/profile-store";
import { SectionHeader } from "../section-header";
import { ProfileCard } from "../profile-card";
import { Heart, Sparkles, Users, CheckCircle } from "lucide-react";

export function ResourceListSection() {
  const { resources } = useProfileStore();

  return (
    <section id="resource-list" className="mb-16 scroll-mt-24">
      <SectionHeader number="五" title="积极资源清单" icon={Heart} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 个人内在资源 */}
        <ProfileCard title="个人内在资源" icon={Sparkles}>
          <ul className="space-y-3">
            {resources.internal.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm text-gray-700 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </ProfileCard>

        {/* 外部支持资源 */}
        <ProfileCard title="外部支持资源" icon={Users}>
          <ul className="space-y-3">
            {resources.external.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm text-gray-700 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </ProfileCard>
      </div>
    </section>
  );
}
