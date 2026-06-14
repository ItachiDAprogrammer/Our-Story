"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Shuffle } from "lucide-react";
import { favoriteMemories } from "@/data/story";

// Deterministic particle configs to avoid hydration mismatch
const PARTICLE_CONFIGS = [
  { x: 5, isHeart: true, size: 0.5, duration: 14, delay: 0 },
  { x: 15, isHeart: false, size: 0.4, duration: 16, delay: 2 },
  { x: 25, isHeart: true, size: 0.6, duration: 12, delay: 4 },
  { x: 35, isHeart: false, size: 0.3, duration: 18, delay: 1 },
  { x: 45, isHeart: true, size: 0.5, duration: 15, delay: 3 },
  { x: 55, isHeart: false, size: 0.45, duration: 13, delay: 5 },
  { x: 65, isHeart: true, size: 0.55, duration: 17, delay: 2.5 },
  { x: 75, isHeart: false, size: 0.35, duration: 14, delay: 4.5 },
  { x: 85, isHeart: true, size: 0.5, duration: 16, delay: 1.5 },
  { x: 95, isHeart: false, size: 0.4, duration: 12, delay: 3.5 },
  { x: 10, isHeart: true, size: 0.6, duration: 18, delay: 0.5 },
  { x: 50, isHeart: false, size: 0.35, duration: 15, delay: 2 },
  { x: 70, isHeart: true, size: 0.45, duration: 13, delay: 4 },
  { x: 30, isHeart: false, size: 0.5, duration: 16, delay: 1 },
  { x: 90, isHeart: true, size: 0.55, duration: 14, delay: 3 },
];

export function AmbientEffects() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {PARTICLE_CONFIGS.map((cfg, i) => (
        <motion.div
          key={i}
          className="absolute text-rose-200/20"
          style={{ left: `${cfg.x}%`, bottom: "-5%" }}
          initial={{ y: 0, opacity: 0, scale: cfg.size }}
          animate={{
            y: -1100,
            opacity: [0, 0.6, 0.6, 0],
            rotate: cfg.isHeart ? 360 : 180,
          }}
          transition={{
            duration: cfg.duration,
            repeat: Infinity,
            delay: cfg.delay,
            ease: "linear",
          }}
        >
          {cfg.isHeart ? (
            <Heart className="w-3 h-3 fill-current" />
          ) : (
            <div className="w-1 h-1 rounded-full bg-rose-200/30" />
          )}
        </motion.div>
      ))}
    </div>
  );
}

export function RandomMemoryButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [randomMemory, setRandomMemory] = useState(0);

  const pickRandom = () => {
    const idx = Math.floor(Math.random() * favoriteMemories.length);
    setRandomMemory(idx);
    setIsOpen(true);
  };

  return (
    <>
      <motion.button
        onClick={pickRandom}
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm shadow-lg shadow-rose-100/30 border border-rose-100/40 flex items-center justify-center text-rose-400 hover:text-rose-500 hover:shadow-xl transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Random Memory"
      >
        <Shuffle className="w-5 h-5" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#faf7f5] rounded-2xl max-w-md w-full p-6 shadow-2xl max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-4">
                <Heart className="w-5 h-5 text-rose-400 fill-rose-400 mx-auto mb-2" />
                <p className="text-xs text-rose-400 uppercase tracking-widest font-light">
                  A Random Memory
                </p>
              </div>
              <h3 className="text-xl font-serif font-light text-gray-800 text-center mb-4">
                {favoriteMemories[randomMemory].caption}
              </h3>
              <p className="text-gray-600 text-sm font-light leading-relaxed">
                {favoriteMemories[randomMemory].story}
              </p>
              <button
                onClick={() => setIsOpen(false)}
                className="mt-6 w-full py-2.5 rounded-xl bg-rose-50 text-rose-400 text-sm font-light tracking-wider hover:bg-rose-100 transition-colors"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
