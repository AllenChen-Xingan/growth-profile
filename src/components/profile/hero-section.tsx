"use client";

import { useProfileStore } from "@/stores/profile-store";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User } from "lucide-react";

export function HeroSection() {
  const { profile } = useProfileStore();

  return (
    <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-12 md:py-16 rounded-2xl shadow-lg mb-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2 drop-shadow-md">
              {profile.name}成长档案
            </h1>
            <p className="text-blue-100 text-lg">
              基于科学精准定位的个性化教育方案
            </p>
          </div>
          <Avatar className="w-24 h-24 md:w-32 md:h-32 border-4 border-white/30 shadow-xl">
            <AvatarFallback className="bg-white/20 text-white text-4xl md:text-5xl">
              <User className="w-12 h-12 md:w-16 md:h-16" />
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
}
