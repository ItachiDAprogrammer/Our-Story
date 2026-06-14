"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Lock, Heart } from "lucide-react";
import { config } from "@/data/story";

interface PasswordScreenProps {
  onAccess: () => void;
}

// Deterministic positions to avoid hydration mismatch
const HEART_CONFIGS = [
  { x: 8, scale: 0.7, rotate: 45, duration: 10, delay: 0 },
  { x: 22, scale: 0.9, rotate: 120, duration: 12, delay: 1.5 },
  { x: 35, scale: 0.6, rotate: 200, duration: 9, delay: 3 },
  { x: 48, scale: 0.8, rotate: 80, duration: 11, delay: 0.8 },
  { x: 62, scale: 0.5, rotate: 300, duration: 14, delay: 2.2 },
  { x: 75, scale: 0.85, rotate: 150, duration: 10, delay: 4 },
  { x: 88, scale: 0.65, rotate: 250, duration: 13, delay: 1 },
  { x: 15, scale: 0.75, rotate: 30, duration: 11, delay: 3.5 },
  { x: 42, scale: 0.55, rotate: 180, duration: 15, delay: 2.5 },
  { x: 58, scale: 0.8, rotate: 270, duration: 9, delay: 4.5 },
  { x: 72, scale: 0.6, rotate: 60, duration: 12, delay: 0.5 },
  { x: 92, scale: 0.7, rotate: 330, duration: 14, delay: 2 },
];

export function PasswordScreen({ onAccess }: PasswordScreenProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === config.password) {
      setError(false);
      onAccess();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-amber-50 to-pink-50 px-4">
      {/* Ambient floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {HEART_CONFIGS.map((cfg, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-200/30"
            initial={{
              x: `${cfg.x}%`,
              y: "110%",
              scale: cfg.scale,
            }}
            animate={{
              y: "-10%",
              rotate: cfg.rotate,
            }}
            transition={{
              duration: cfg.duration,
              repeat: Infinity,
              delay: cfg.delay,
              ease: "linear",
            }}
          >
            <Heart className="w-4 h-4 fill-current" />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-sm relative z-10"
      >
        <div className="text-center mb-8">
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-100 mb-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Lock className="w-7 h-7 text-rose-500" />
          </motion.div>
          <h1 className="text-2xl font-serif font-light text-gray-800 tracking-wide">
            This story is private
          </h1>
          <p className="text-gray-500 mt-2 text-sm font-light">
            Enter the password to continue
          </p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          animate={shake ? { x: [0, -10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.5 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg shadow-rose-100/50 p-6 border border-rose-100/50"
        >
          <div className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl border border-rose-200/50 bg-white/50 text-center text-gray-700 placeholder:text-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-300/50 focus:border-rose-300 transition-all text-lg tracking-wider"
              autoFocus
            />
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-rose-500 text-sm text-center font-light"
              >
                That&apos;s not quite right. Try again?
              </motion.p>
            )}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light tracking-wider hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-md shadow-rose-200/50 active:scale-[0.98]"
            >
              Enter
            </button>
          </div>
        </motion.form>

        <p className="text-center text-xs text-gray-400 mt-6 font-light">
          Made with love, for your eyes only
        </p>
      </motion.div>
    </div>
  );
}
