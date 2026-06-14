"use client";

import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PasswordScreen } from "@/components/story/password-screen";
import { WelcomeScreen } from "@/components/story/welcome-screen";
import { ChapterNav } from "@/components/story/chapter-nav";
import { TheBeginning } from "@/components/story/the-beginning";
import { Milestones } from "@/components/story/milestones";
import { FavoriteMemories } from "@/components/story/favorite-memories";
import { WhatILoveAboutYou } from "@/components/story/what-i-love";
import { TheFuture } from "@/components/story/the-future";
import { FinalMessage } from "@/components/story/final-message";
import { AmbientEffects, RandomMemoryButton } from "@/components/story/ambient-effects";
import { config } from "@/data/story";

type AppScreen = "password" | "welcome" | "story";

function useSessionAccess(): AppScreen {
  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined") return "password";
    return sessionStorage.getItem("ourstory-access") === "true" ? "welcome" : "password";
  }, []);
  const getServerSnapshot = useCallback(() => "password" as AppScreen, []);
  const subscribe = useCallback(() => () => {}, []);
  const initialScreen = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return initialScreen;
}

export default function Home() {
  const initialScreen = useSessionAccess();
  const [screen, setScreen] = useState<AppScreen>(initialScreen);
  const [currentChapter, setCurrentChapter] = useState(1);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  const handleAccess = useCallback(() => {
    sessionStorage.setItem("ourstory-access", "true");
    setScreen("welcome");
  }, []);

  const handleBegin = useCallback(() => {
    setScreen("story");
  }, []);

  // Intersection observer for chapter tracking
  useEffect(() => {
    if (screen !== "story") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const chapterId = entry.target.getAttribute("data-chapter");
            if (chapterId) {
              setCurrentChapter(Number(chapterId));
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    chapterRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [screen]);

  const navigateToChapter = useCallback((chapter: number) => {
    const ref = chapterRefs.current[chapter - 1];
    if (ref) {
      ref.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#faf7f5]">
      <AnimatePresence mode="wait">
        {screen === "password" && (
          <motion.div
            key="password"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <PasswordScreen onAccess={handleAccess} />
          </motion.div>
        )}

        {screen === "welcome" && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <WelcomeScreen onBegin={handleBegin} />
          </motion.div>
        )}

        {screen === "story" && (
          <motion.div
            key="story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <AmbientEffects />
            <ChapterNav
              currentChapter={currentChapter}
              onNavigate={navigateToChapter}
            />

            {/* Main Content */}
            <main className="pt-14">
              {/* Chapter 1 */}
              <section
                ref={(el) => { chapterRefs.current[0] = el; }}
                data-chapter="1"
                className="scroll-mt-16"
              >
                <TheBeginning />
              </section>

              {/* Divider */}
              <div className="max-w-3xl mx-auto px-6">
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-rose-100" />
                  <div className="w-2 h-2 rounded-full bg-rose-200" />
                  <div className="flex-1 h-px bg-rose-100" />
                </div>
              </div>

              {/* Chapter 2 */}
              <section
                ref={(el) => { chapterRefs.current[1] = el; }}
                data-chapter="2"
                className="scroll-mt-16"
              >
                <Milestones />
              </section>

              {/* Divider */}
              <div className="max-w-3xl mx-auto px-6">
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-rose-100" />
                  <div className="w-2 h-2 rounded-full bg-rose-200" />
                  <div className="flex-1 h-px bg-rose-100" />
                </div>
              </div>

              {/* Chapter 3 */}
              <section
                ref={(el) => { chapterRefs.current[2] = el; }}
                data-chapter="3"
                className="scroll-mt-16"
              >
                <FavoriteMemories />
              </section>

              {/* Divider */}
              <div className="max-w-3xl mx-auto px-6">
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-rose-100" />
                  <div className="w-2 h-2 rounded-full bg-rose-200" />
                  <div className="flex-1 h-px bg-rose-100" />
                </div>
              </div>

              {/* Chapter 4 */}
              <section
                ref={(el) => { chapterRefs.current[3] = el; }}
                data-chapter="4"
                className="scroll-mt-16"
              >
                <WhatILoveAboutYou />
              </section>

              {/* Divider */}
              <div className="max-w-3xl mx-auto px-6">
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-rose-100" />
                  <div className="w-2 h-2 rounded-full bg-rose-200" />
                  <div className="flex-1 h-px bg-rose-100" />
                </div>
              </div>

              {/* Chapter 5 */}
              <section
                ref={(el) => { chapterRefs.current[4] = el; }}
                data-chapter="5"
                className="scroll-mt-16"
              >
                <TheFuture />
              </section>

              {/* Divider */}
              <div className="max-w-3xl mx-auto px-6">
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-rose-100" />
                  <div className="w-2 h-2 rounded-full bg-rose-200" />
                  <div className="flex-1 h-px bg-rose-100" />
                </div>
              </div>

              {/* Chapter 6 */}
              <section
                ref={(el) => { chapterRefs.current[5] = el; }}
                data-chapter="6"
                className="scroll-mt-16"
              >
                <FinalMessage />
              </section>
            </main>

            {/* Random Memory Button */}
            <RandomMemoryButton />

            {/* Footer */}
            <footer className="py-12 text-center">
              <p className="text-gray-300 text-xs font-light tracking-wider">
                Made with love
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
