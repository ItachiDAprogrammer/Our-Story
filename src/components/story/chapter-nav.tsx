"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { config } from "@/data/story";

interface ChapterNavProps {
  currentChapter: number;
  onNavigate: (chapter: number) => void;
}

export function ChapterNav({ currentChapter, onNavigate }: ChapterNavProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#faf7f5]/80 backdrop-blur-md border-b border-rose-100/30">
      <div className="max-w-3xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-1 overflow-x-auto scrollbar-hide">
          {config.chapters.map((chapter) => {
            const isActive = currentChapter === chapter.number;
            const isVisited = currentChapter > chapter.number;
            return (
              <button
                key={chapter.id}
                onClick={() => onNavigate(chapter.number)}
                className={`flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm transition-all duration-300 whitespace-nowrap ${
                  isActive
                    ? "bg-rose-100 text-rose-700 font-normal"
                    : isVisited
                    ? "text-rose-400 hover:text-rose-600"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] transition-all duration-300 ${
                    isActive
                      ? "bg-rose-400 text-white"
                      : isVisited
                      ? "bg-rose-200 text-rose-500"
                      : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {isVisited ? <Check className="w-3 h-3" /> : chapter.number}
                </span>
                <span className="hidden sm:inline font-light tracking-wide">
                  {chapter.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
