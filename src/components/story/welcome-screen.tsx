"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, ChevronDown } from "lucide-react";
import { config } from "@/data/story";

interface WelcomeScreenProps {
  onBegin: () => void;
}

function useRelationshipCounter(startDate: string) {
  const [duration, setDuration] = useState({ years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const start = new Date(startDate);
    const update = () => {
      const now = new Date();
      const diff = now.getTime() - start.getTime();
      const seconds = Math.floor(diff / 1000) % 60;
      const minutes = Math.floor(diff / (1000 * 60)) % 60;
      const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
      const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
      const years = Math.floor(totalDays / 365.25);
      const remainingDays = totalDays - Math.floor(years * 365.25);
      const months = Math.floor(remainingDays / 30.44);
      const days = Math.floor(remainingDays - months * 30.44);
      setDuration({ years, months, days, hours, minutes, seconds });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [startDate]);

  return duration;
}

export function WelcomeScreen({ onBegin }: WelcomeScreenProps) {
  const duration = useRelationshipCounter(config.relationshipStartDate);

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden">
      {/* Hero Image Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${config.hero.heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {/* Decorative heart */}
          <motion.div
            className="mb-6"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart className="w-8 h-8 text-rose-300 mx-auto fill-rose-300/50" />
          </motion.div>

          {/* Title */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-light text-white tracking-wider mb-4">
            {config.hero.title}
          </h1>

          {/* Relationship Duration */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-6 mb-8"
          >
            <p className="text-white/70 text-xs uppercase tracking-[0.3em] mb-3 font-light">
              Together for
            </p>
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              {[
                { value: duration.years, label: "Years" },
                { value: duration.months, label: "Months" },
                { value: duration.days, label: "Days" },
                { value: duration.hours, label: "Hours" },
                { value: duration.minutes, label: "Min" },
                { value: duration.seconds, label: "Sec" },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="text-xl sm:text-2xl md:text-3xl font-light text-white tabular-nums">
                    {String(item.value).padStart(2, "0")}
                  </div>
                  <div className="text-[10px] sm:text-xs text-white/50 uppercase tracking-wider font-light">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-white/80 text-base sm:text-lg font-light leading-relaxed max-w-md mx-auto"
          >
            {config.hero.subtitle}
          </motion.p>
        </motion.div>

        {/* Begin Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12"
        >
          <button
            onClick={onBegin}
            className="group px-10 py-4 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 text-white font-light tracking-widest hover:bg-white/25 hover:border-white/50 transition-all duration-500 text-sm"
          >
            <span className="flex items-center gap-2">
              Begin Our Story
              <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </span>
          </button>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#faf7f5] to-transparent" />
    </div>
  );
}
