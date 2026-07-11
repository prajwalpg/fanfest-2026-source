"use client";

import { motion } from "framer-motion";
import { TIMELINE } from "@/lib/content";

export function Timeline() {
  return (
    <section
      id="timeline"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#0b0b0d]"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold tracking-widest text-brand mb-4"
          >
            KEY DATES
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-none"
          >
            Application <span className="text-brand">Timeline</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="mt-16 relative">
          {/* Vertical line - desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/10 to-transparent" />

          <div className="space-y-8 lg:space-y-0">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center ${
                  i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                {/* Card */}
                <div
                  className={`relative rounded-2xl border border-white/5 bg-[#121214] p-6 sm:p-8 transition-all hover:border-brand/30 ${
                    i % 2 === 0 ? "lg:text-right" : ""
                  }`}
                >
                  <div
                    className={`flex items-center gap-3 ${
                      i % 2 === 0 ? "lg:justify-end" : ""
                    }`}
                  >
                    <span className="font-display text-6xl text-brand/20 leading-none">
                      {item.step}
                    </span>
                  </div>
                  <div
                    className={`mt-2 inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold tracking-wide text-brand ${
                      i % 2 === 0 ? "lg:ml-auto" : ""
                    }`}
                  >
                    {item.date}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>

                {/* Center dot - desktop */}
                <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand ring-4 ring-background">
                    <div className="h-1.5 w-1.5 rounded-full bg-white" />
                  </div>
                </div>

                {/* spacer for grid */}
                <div className="hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
