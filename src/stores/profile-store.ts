import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  MOCK_PROFILE,
  MOCK_SUBJECTS,
  MOCK_LEARNING_BEHAVIORS,
  MOCK_ENERGY_ANALYSIS,
  MOCK_ASSESSMENT_INSIGHTS,
  MOCK_TRAITS,
  MOCK_LEARNING_MOTIVATION,
  MOCK_SELF_EFFICACY,
  MOCK_BLOCK_POINTS,
  MOCK_RESOURCES,
  MOCK_DIRECTIONS,
  MOCK_PARENT_GUIDE,
} from "./mock-data";

export interface Profile {
  name: string;
  gender: string;
  age: number;
  grade: string;
  educationSystem: string;
  academicPerformance: string;
  avatar: string | null;
}

export interface Subject {
  name: string;
  score: number;
  level: string;
  description: string;
}

export interface LearningBehavior {
  title: string;
  content: string;
}

export interface EnergyAnalysis {
  child: string;
  parent: string;
  risk: string;
}

export interface AssessmentInsight {
  title: string;
  content: string;
}

export interface Trait {
  label: string;
  value: number;
}

export interface MotivationAnalysis {
  status: string;
  description: string;
  suggestions: string[];
}

export interface BlockPoint {
  title: string;
  risk: "high" | "medium" | "low";
  description: string;
}

export interface Direction {
  title: string;
  description: string;
  careers: string[];
  path: string[];
}

export interface GuideSection {
  title: string;
  actions: string[];
}

interface ProfileState {
  // 基础信息
  profile: Profile;
  subjects: Subject[];
  learningBehaviors: {
    home: LearningBehavior[];
    school: LearningBehavior[];
    teacher: LearningBehavior[];
  };

  // 能量分析
  energyAnalysis: EnergyAnalysis;

  // 动态评估
  assessmentInsights: AssessmentInsight[];

  // 特质评估
  traits: Trait[];
  learningMotivation: MotivationAnalysis;
  selfEfficacy: MotivationAnalysis;

  // 卡点预测
  blockPoints: {
    shortTerm: BlockPoint[];
    longTerm: BlockPoint[];
  };

  // 积极资源
  resources: {
    internal: string[];
    external: string[];
  };

  // 发展方向
  directions: Direction[];

  // 家长指南
  parentGuide: {
    immediate: GuideSection[];
    ongoing: GuideSection[];
  };

  // UI 状态
  activeSection: string;
  setActiveSection: (section: string) => void;

  // 数据操作
  updateProfile: (profile: Partial<Profile>) => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      // 初始化数据
      profile: MOCK_PROFILE,
      subjects: MOCK_SUBJECTS,
      learningBehaviors: MOCK_LEARNING_BEHAVIORS,
      energyAnalysis: MOCK_ENERGY_ANALYSIS,
      assessmentInsights: MOCK_ASSESSMENT_INSIGHTS,
      traits: MOCK_TRAITS,
      learningMotivation: MOCK_LEARNING_MOTIVATION,
      selfEfficacy: MOCK_SELF_EFFICACY,
      blockPoints: MOCK_BLOCK_POINTS,
      resources: MOCK_RESOURCES,
      directions: MOCK_DIRECTIONS,
      parentGuide: MOCK_PARENT_GUIDE,

      // UI 状态
      activeSection: "basic-info",
      setActiveSection: (section) => set({ activeSection: section }),

      // 数据操作
      updateProfile: (profileUpdate) =>
        set((state) => ({
          profile: { ...state.profile, ...profileUpdate },
        })),
    }),
    {
      name: "growth-profile-storage",
    }
  )
);
