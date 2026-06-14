"use client";

import { motion } from "framer-motion";
import { Calendar, Sparkles } from "lucide-react";
import { futurePlans } from "@/data/story";

export function TheFuture() {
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
            Chapter Five
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-gray-800 tracking-wide">
            The Future
          </h2>
          <div className="w-16 h-px bg-rose-300 mx-auto mt-6" />
          <p className="mt-4 text-gray-500 font-light text-sm">
            Dreams we share, promises we keep
          </p>
        </motion.div>

        {/* Future Plans Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {futurePlans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`bg-white/60 backdrop-blur-sm rounded-2xl border border-rose-100/40 p-6 shadow-sm hover:shadow-md transition-all duration-300 ${
                i === futurePlans.length - 1 && futurePlans.length % 2 !== 0
                  ? "sm:col-span-2"
                  : ""
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4 text-rose-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-serif font-light text-gray-800 mb-2">
                    {plan.title}
                  </h3>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">
                    {plan.description}
                  </p>
                  {plan.targetDate && (
                    <div className="flex items-center gap-2 mt-3">
                      <Calendar className="w-3 h-3 text-rose-300" />
                      <span className="text-xs text-rose-300 tracking-wider font-light">
                        Target:{" "}
                        {new Date(plan.targetDate).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                        })}
                      </span>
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
