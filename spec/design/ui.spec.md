# 杨豆豆成长档案 - UI 设计规格文档

## 1. 智能分析

### 1.1 应用类型
**SPA (单页应用)** - 选择理由：
- 内容为连续的档案展示，用户需要在各模块间频繁切换
- 数据高度关联，需要共享状态
- 适合流畅的滚动体验和锚点导航

### 1.2 导航结构
**顶部导航 + 侧边目录** - 混合模式：
- 顶部：品牌标识 + 快捷操作
- 侧边/移动端底部：7个主要模块锚点
- 响应式：桌面端侧边固定，移动端变为底部/汉堡菜单

### 1.3 色彩方案 (OKLCH)
**主题：教育成长 - 蓝色系**

| Token | OKLCH | 用途 |
|-------|-------|------|
| `--primary` | `oklch(0.6 0.18 240)` | 主品牌色，按钮、链接 |
| `--primary-light` | `oklch(0.92 0.05 240)` | 卡片背景、hover 态 |
| `--secondary` | `oklch(0.5 0.15 240)` | 二级强调色 |
| `--accent` | `oklch(0.7 0.12 240)` | 装饰元素 |
| `--success` | `oklch(0.65 0.15 145)` | 积极指标 |
| `--warning` | `oklch(0.75 0.15 85)` | 警示信息 |
| `--danger` | `oklch(0.6 0.2 25)` | 风险提示 |

---

## 2. 设计系统

### 2.1 设计 Tokens

```css
@theme inline {
  /* 间距 */
  --spacing-1: 0.25rem;
  --spacing-2: 0.5rem;
  --spacing-3: 0.75rem;
  --spacing-4: 1rem;
  --spacing-6: 1.5rem;
  --spacing-8: 2rem;
  --spacing-12: 3rem;
  --spacing-16: 4rem;

  /* 圆角 */
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-full: 9999px;

  /* 阴影 */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
  --shadow-lg: 0 10px 25px rgba(0,0,0,0.1);
}
```

### 2.2 字体栈

```css
--font-sans: ui-sans-serif, system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
```

---

## 3. 页面布局

### 3.1 响应式断点

| 名称 | 宽度 | 布局特点 |
|------|------|----------|
| Mobile | <640px | 单列，底部导航，汉堡菜单 |
| Tablet | 640-1024px | 单列，顶部导航 |
| Desktop | >1024px | 侧边导航固定，内容区居中 |

### 3.2 核心布局结构

```
Desktop:
┌─────────────────────────────────────────────┐
│ Header (Logo + Quick Actions)               │
├──────────┬──────────────────────────────────┤
│ Sidebar  │ Main Content                     │
│ (固定)   │ ┌────────────────────────────┐   │
│          │ │ Hero Section              │   │
│ - 基础   │ └────────────────────────────┘   │
│ - 评估   │ ┌────────────────────────────┐   │
│ - 特质   │ │ Section Cards             │   │
│ - 卡点   │ │ (Grid Layout)             │   │
│ - 资源   │ └────────────────────────────┘   │
│ - 方向   │                                  │
│ - 指南   │                                  │
└──────────┴──────────────────────────────────┘

Mobile:
┌─────────────────────┐
│ Header (Menu Icon)  │
├─────────────────────┤
│ Hero Section        │
├─────────────────────┤
│ Section Cards       │
│ (Stacked)           │
├─────────────────────┤
│ Bottom Nav (5 tabs) │
└─────────────────────┘
```

---

## 4. 组件规格

### 4.1 核心组件

| 组件 | shadcn/ui | 用途 |
|------|-----------|------|
| NavigationMenu | 自定义 | 侧边/顶部导航 |
| Card | card | 信息卡片容器 |
| Progress | progress | 学科成绩、能力条 |
| Badge | badge | 标签、状态指示 |
| Tabs | tabs | 内容切换 |
| Avatar | avatar | 用户头像 |
| ScrollArea | scroll-area | 长内容滚动 |
| Separator | separator | 分隔线 |
| Tooltip | tooltip | 信息提示 |

### 4.2 自定义组件

#### ProfileCard
```tsx
interface ProfileCardProps {
  title: string;
  icon: LucideIcon;
  children: React.ReactNode;
  variant?: 'default' | 'highlight' | 'warning';
}
```

#### ProgressBar
```tsx
interface ProgressBarProps {
  label: string;
  value: number;
  max?: number;
  description?: string;
  color?: 'primary' | 'success' | 'warning' | 'danger';
}
```

#### SectionHeader
```tsx
interface SectionHeaderProps {
  number: string;
  title: string;
  icon: LucideIcon;
  timestamp?: string;
}
```

#### RadarChart
```tsx
interface RadarChartProps {
  data: { label: string; value: number }[];
  maxValue?: number;
}
```

---

## 5. 状态管理

### 5.1 Store 定义

```typescript
// src/stores/profile-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ProfileState {
  // 基础信息
  profile: {
    name: string;
    gender: string;
    age: number;
    grade: string;
    educationSystem: string;
    academicPerformance: string;
  };

  // 学科表现
  subjects: {
    name: string;
    score: number;
    level: string;
    description: string;
  }[];

  // 特质评估
  traits: {
    label: string;
    value: number;
  }[];

  // 卡点预测
  blockPoints: {
    title: string;
    risk: 'high' | 'medium' | 'low';
    description: string;
  }[];

  // 积极资源
  resources: {
    category: string;
    items: string[];
  }[];

  // 发展方向
  directions: {
    title: string;
    description: string;
    careers: string[];
  }[];

  // 家长指南
  guides: {
    phase: string;
    actions: string[];
  }[];

  // 活跃 section
  activeSection: string;
  setActiveSection: (section: string) => void;
}
```

### 5.2 Mock 数据

详见 `src/stores/mock-data.ts`

---

## 6. 功能模块

### 6.1 P0 核心功能

1. **档案展示页** - 完整展示所有7个模块
2. **锚点导航** - 点击导航跳转到对应模块
3. **响应式布局** - 适配桌面/平板/手机
4. **数据可视化** - 雷达图、进度条、卡片

### 6.2 P1 增强功能

1. **打印/导出** - 导出 PDF 功能
2. **深色模式** - 支持暗色主题
3. **数据编辑** - 允许修改档案内容

---

## 7. 页面模块详情

### 7.1 基础信息 (basic-info)
- 个人基础信息卡片
- 学科表现分析（带进度条）
- 学习行为特征（居家/学校/老师评价）

### 7.2 能量分析 (energy-analysis)
- 能量报告图片
- 能量状态描述
- 风险提示卡片

### 7.3 动态智能评估 (dynamic-assessment)
- 评估报告展示
- 科学识别说明
- 大数据智能决策说明
- 深度解读内容

### 7.4 特质深度评估 (trait-assessment)
- 雷达图（能力与态度）
- 学习动力分析
- 自我效能分析

### 7.5 成才卡点预测 (block-prediction)
- 短期卡点（1-2年）
- 中长期卡点（3-5年）
- 风险等级标识

### 7.6 积极资源清单 (resource-list)
- 个人内在资源
- 外部支持资源
- 分类展示

### 7.7 潜力发展方向 (potential-direction)
- 核心发展方向
- 职业推荐
- 发展路径时间线

### 7.8 家长操作指南 (parent-guide)
- 即时启动项
- 持续跟进项
- 可操作清单

---

## 8. 交互模式

### 8.1 加载状态
- Skeleton 骨架屏加载
- 分段加载长内容

### 8.2 反馈机制
- Toast 提示操作结果
- 滚动时导航高亮

### 8.3 空状态
- 友好的空数据提示
- 引导用户操作

---

## 9. 无障碍访问

- [ ] 键盘导航支持
- [ ] 焦点可见性
- [ ] 颜色对比度 >= 4.5:1
- [ ] 语义化 HTML 结构
- [ ] ARIA 标签

---

## 10. 扩展点

### 10.1 数据库迁移
- Store 结构可直接映射为数据库表
- API 接口预留 `src/api/profile.ts`

### 10.2 API 实现
- GET /api/profile/:id - 获取档案
- PUT /api/profile/:id - 更新档案
- POST /api/profile - 创建档案

---

## 11. 验收清单

- [ ] 7个模块完整展示
- [ ] 响应式布局正常
- [ ] 导航锚点功能正常
- [ ] 进度条/雷达图渲染正确
- [ ] 移动端体验流畅
- [ ] 颜色主题一致
- [ ] 无 TypeScript 错误
