"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Volume2, Calendar } from "lucide-react";
import { favoriteMemories } from "@/data/story";

export function FavoriteMemories() {
  const [selectedMemory, setSelectedMemory] = useState<number | null>(null);

  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-rose-400 text-xs uppercase tracking-[0.3em] mb-3 font-light">
            Chapter Three
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-gray-800 tracking-wide">
            Favorite Memories
          </h2>
          <div className="w-16 h-px bg-rose-300 mx-auto mt-6" />
        </motion.div>

        {/* Polaroid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {favoriteMemories.map((memory, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotate: (i % 2 === 0 ? -2 : 2) }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -4, rotate: i % 2 === 0 ? -1 : 1 }}
              onClick={() => setSelectedMemory(i)}
              className="cursor-pointer group"
            >
              {/* Polaroid card */}
              <div className="bg-white rounded-sm p-3 pb-12 shadow-lg shadow-rose-100/30 hover:shadow-xl hover:shadow-rose-200/40 transition-all duration-500">
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-rose-50">
                  <Image
                    src={memory.image}
                    alt={memory.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-rose-900/0 group-hover:bg-rose-900/10 transition-colors duration-500 flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-xs tracking-widest uppercase font-light">
                      View Story
                    </span>
                  </div>
                </div>
                {/* Caption area */}
                <p className="text-center text-gray-600 text-sm font-light mt-3 font-serif italic">
                  {memory.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedMemory !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedMemory(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4 }}
              className="bg-[#faf7f5] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <div className="sticky top-0 z-10 flex justify-end p-4 bg-[#faf7f5]/90 backdrop-blur-sm">
                <button
                  onClick={() => setSelectedMemory(null)}
                  className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Image */}
              <div className="relative w-full h-64 sm:h-80">
                <Image
                  src={favoriteMemories[selectedMemory].image}
                  alt={favoriteMemories[selectedMemory].caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-3.5 h-3.5 text-rose-400" />
                  <span className="text-xs text-rose-400 tracking-wider font-light uppercase">
                    {new Date(favoriteMemories[selectedMemory].date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-light text-gray-800 mb-4">
                  {favoriteMemories[selectedMemory].caption}
                </h3>

                <p className="text-gray-600 leading-relaxed font-light">
                  {favoriteMemories[selectedMemory].story}
                </p>

                {favoriteMemories[selectedMemory].audio && (
                  <div className="mt-6 flex items-center gap-3 p-3 bg-white/60 rounded-xl">
                    <Volume2 className="w-4 h-4 text-rose-400 shrink-0" />
                    <audio controls className="h-8 w-full">
                      <source src={favoriteMemories[selectedMemory].audio!} type="audio/mpeg" />
                    </audio>
                  </div>
                )}

                {favoriteMemories[selectedMemory].video && (
                  <div className="mt-6">
                    <video
                      controls
                      className="w-full rounded-xl"
                      src={favoriteMemories[selectedMemory].video}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
