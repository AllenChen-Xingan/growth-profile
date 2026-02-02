"use client";

import { Baby } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
              <Baby className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold">乐高飞成长档案</span>
          </div>
          <p className="text-gray-400 text-sm">
            基于科学精准定位的个性化教育方案
          </p>
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} 版权所有
          </p>
        </div>
      </div>
    </footer>
  );
}
