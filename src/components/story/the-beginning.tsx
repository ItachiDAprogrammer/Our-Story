"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Calendar, Volume2 } from "lucide-react";
import { beginningEntries } from "@/data/story";

export function TheBeginning() {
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
            Chapter One
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-gray-800 tracking-wide">
            The Beginning
          </h2>
          <div className="w-16 h-px bg-rose-300 mx-auto mt-6" />
        </motion.div>

        {/* Entries */}
        <div className="space-y-16">
          {beginningEntries.map((entry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative"
            >
              {/* Date badge */}
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-3.5 h-3.5 text-rose-400" />
                <span className="text-xs text-rose-400 tracking-wider font-light uppercase">
                  {new Date(entry.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>

              {/* Content card */}
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-rose-100/40 overflow-hidden shadow-sm">
                {entry.image && (
                  <div className="relative w-full h-56 sm:h-72">
                    <Image
                      src={entry.image}
                      alt={entry.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 720px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent" />
                  </div>
                )}
                <div className="p-6 sm:p-8">
                  <h3 className="text-xl sm:text-2xl font-serif font-light text-gray-800 mb-4">
                    {entry.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed font-light text-sm sm:text-base">
                    {entry.description}
                  </p>

                  {entry.audio && (
                    <div className="mt-6 flex items-center gap-3">
                      <Volume2 className="w-4 h-4 text-rose-400" />
                      <audio controls className="h-8 w-full max-w-xs">
                        <source src={entry.audio} type="audio/mpeg" />
                      </audio>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
