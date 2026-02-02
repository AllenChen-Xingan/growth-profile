"use client";

import { ArrowUp, Printer, Share2, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";
import { toast } from "sonner";

export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "杨豆豆成长档案",
          text: "基于科学精准定位的个性化教育方案",
          url: window.location.href,
        });
      } catch {
        // User cancelled share
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("链接已复制到剪贴板");
    }
  };

  const handleExport = () => {
    toast.info("正在准备导出...", { duration: 2000 });
    setTimeout(() => {
      window.print();
    }, 500);
  };

  return (
    <TooltipProvider>
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        {/* Share */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="outline"
              className="rounded-full shadow-lg bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700"
              onClick={handleShare}
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">分享</TooltipContent>
        </Tooltip>

        {/* Print/Export */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="outline"
              className="rounded-full shadow-lg bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700"
              onClick={handleExport}
            >
              <Printer className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">打印/导出</TooltipContent>
        </Tooltip>

        {/* Back to Top */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              className={`rounded-full shadow-lg bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 ${
                showBackToTop
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4 pointer-events-none"
              }`}
              onClick={scrollToTop}
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">返回顶部</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
