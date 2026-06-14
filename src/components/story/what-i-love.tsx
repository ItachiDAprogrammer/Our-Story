"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { loveReasons } from "@/data/story";
import { Heart } from "lucide-react";

export function WhatILoveAboutYou() {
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
            Chapter Four
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-gray-800 tracking-wide">
            What I Love About You
          </h2>
          <div className="w-16 h-px bg-rose-300 mx-auto mt-6" />
          <p className="mt-4 text-gray-500 font-light text-sm">
            {loveReasons.length} reasons (and counting)
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <Accordion type="single" collapsible className="space-y-2">
            {loveReasons.map((reason, i) => (
              <AccordionItem
                key={i}
                value={`reason-${i}`}
                className="bg-white/60 backdrop-blur-sm rounded-xl border border-rose-100/40 px-5 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden data-[state=open]:shadow-md"
              >
                <AccordionTrigger className="hover:no-underline py-4 group">
                  <div className="flex items-center gap-3 text-left">
                    <span className="w-6 h-6 rounded-full bg-rose-100 flex items-center justify-center shrink-0">
                      <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                    </span>
                    <span className="text-sm sm:text-base font-light text-gray-700 group-hover:text-rose-600 transition-colors font-serif">
                      {reason.title}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-5">
                  <div className="pl-9">
                    <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
                      {reason.explanation}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
