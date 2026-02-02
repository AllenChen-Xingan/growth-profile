"use client";

import { Header } from "@/components/layout/header";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/profile/hero-section";
import {
  BasicInfoSection,
  EnergyAnalysisSection,
  DynamicAssessmentSection,
  TraitAssessmentSection,
  BlockPredictionSection,
  ResourceListSection,
  PotentialDirectionSection,
  ParentGuideSection,
} from "@/components/profile/sections";
import { ReadingProgress } from "@/components/ui/reading-progress";
import { FloatingActions } from "@/components/ui/floating-actions";
import { Toaster } from "@/components/ui/sonner";
import { useEffect } from "react";
import { useProfileStore } from "@/stores/profile-store";

export default function Home() {
  const setActiveSection = useProfileStore((state) => state.setActiveSection);

  // 监听滚动，更新当前活跃 section
  useEffect(() => {
    const sections = [
      "basic-info",
      "energy-analysis",
      "dynamic-assessment",
      "trait-assessment",
      "block-prediction",
      "resource-list",
      "potential-direction",
      "parent-guide",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
      }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [setActiveSection]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Reading Progress Bar */}
      <ReadingProgress />

      <Header />

      <div className="flex">
        {/* Sidebar - Desktop only */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-16 p-4">
            <SidebarNav />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <div className="max-w-5xl mx-auto px-4 py-8">
            <HeroSection />
            <BasicInfoSection />
            <EnergyAnalysisSection />
            <DynamicAssessmentSection />
            <TraitAssessmentSection />
            <BlockPredictionSection />
            <ResourceListSection />
            <PotentialDirectionSection />
            <ParentGuideSection />
          </div>
        </main>
      </div>

      <Footer />

      {/* Floating Actions */}
      <FloatingActions />

      {/* Toast Notifications */}
      <Toaster position="top-center" richColors />
    </div>
  );
}
