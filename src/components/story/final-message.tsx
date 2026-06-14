"use client";

import { motion } from "framer-motion";
import { Volume2, Heart } from "lucide-react";
import { finalMessage } from "@/data/story";

export function FinalMessage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-rose-400 text-xs uppercase tracking-[0.3em] mb-3 font-light">
            Chapter Six
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-gray-800 tracking-wide">
            A Letter for You
          </h2>
          <div className="w-16 h-px bg-rose-300 mx-auto mt-6" />
        </motion.div>

        {/* Letter Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Decorative background */}
          <div className="absolute -inset-2 bg-gradient-to-br from-rose-100/40 via-amber-50/30 to-pink-100/40 rounded-3xl blur-sm" />

          <div className="relative bg-white/70 backdrop-blur-sm rounded-2xl border border-rose-100/40 p-6 sm:p-10 shadow-lg">
            {/* Decorative heart */}
            <div className="text-center mb-8">
              <Heart className="w-6 h-6 text-rose-300 fill-rose-300/30 mx-auto" />
            </div>

            {/* Letter content */}
            <div className="prose prose-rose max-w-none">
              {finalMessage.text.split("\n\n").map((paragraph, i) => {
                if (paragraph.trim() === "") return null;
                // Check if it looks like a signature line
                const isSignature =
                  paragraph.trim().toLowerCase() === "yours" ||
                  paragraph.trim().toLowerCase() === "forever and always," ||
                  paragraph.trim().toLowerCase() === "my love,";
                const isGreeting =
                  i === 0 && paragraph.trim().endsWith(",");

                return (
                  <p
                    key={i}
                    className={`text-gray-700 font-light leading-relaxed text-sm sm:text-base ${
                      isGreeting
                        ? "text-gray-800 font-serif italic mb-6"
                        : isSignature
                        ? "text-right text-rose-500 font-serif italic mt-8 text-lg"
                        : "mb-4"
                    }`}
                  >
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {/* Audio */}
            {finalMessage.audio && (
              <div className="mt-8 flex items-center gap-3 p-3 bg-rose-50/50 rounded-xl">
                <Volume2 className="w-4 h-4 text-rose-400 shrink-0" />
                <audio controls className="h-8 w-full">
                  <source src={finalMessage.audio} type="audio/mpeg" />
                </audio>
              </div>
            )}

            {/* Video */}
            {finalMessage.video && (
              <div className="mt-6">
                <video
                  controls
                  className="w-full rounded-xl"
                  src={finalMessage.video}
                />
              </div>
            )}
          </div>
        </motion.div>

        {/* Closing decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-center mt-16"
        >
          <div className="flex items-center justify-center gap-3 text-rose-300">
            <div className="w-8 h-px bg-rose-200" />
            <Heart className="w-4 h-4 fill-rose-300" />
            <div className="w-8 h-px bg-rose-200" />
          </div>
          <p className="text-gray-400 text-xs font-light mt-4 tracking-wider">
            Our story continues…
          </p>
        </motion.div>
      </div>
    </section>
  );
}
