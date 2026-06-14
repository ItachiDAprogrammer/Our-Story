"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { milestones } from "@/data/story";

export function Milestones() {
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
            Chapter Two
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-gray-800 tracking-wide">
            Milestones
          </h2>
          <div className="w-16 h-px bg-rose-300 mx-auto mt-6" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-rose-200/60 sm:-translate-x-px" />

          <div className="space-y-8 sm:space-y-12">
            {milestones.map((milestone, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="relative flex items-start gap-4 sm:gap-0"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 sm:left-1/2 w-3 h-3 rounded-full bg-rose-300 border-2 border-white shadow-sm -translate-x-1.5 sm:-translate-x-1.5 mt-6 z-10" />

                  {/* Mobile: all left-aligned, Desktop: alternating */}
                  <div className={`ml-10 sm:ml-0 sm:w-1/2 ${isLeft ? "sm:pr-12" : "sm:pl-12 sm:ml-auto"}`}>
                    <div className="bg-white/60 backdrop-blur-sm rounded-xl border border-rose-100/40 p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-3 h-3 text-rose-400" />
                        <span className="text-xs text-rose-400 tracking-wider font-light">
                          {new Date(milestone.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-serif font-light text-gray-800 mb-1">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-500 text-sm font-light leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
