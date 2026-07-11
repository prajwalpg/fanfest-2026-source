"use client";

import { motion } from "framer-motion";
import { CREATOR_TYPES } from "@/lib/content";

export function Eligibility() {
  return (
    <section id="eligibility" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold tracking-widest text-brand mb-4"
          >
            ELIGIBILITY
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-none"
          >
            Who Can <span className="text-brand">Apply?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-zinc-400"
          >
            We welcome creators across every niche, platform, and audience size.
            If you create — this is for you.
          </motion.p>
        </div>

        {/* Creator types grid */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CREATOR_TYPES.map((type, i) => (
            <motion.div
              key={type.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 5) * 0.05 }}
              className="group relative flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/5 bg-[#121214] p-6 transition-all hover:border-brand/30 hover:bg-[#161618] hover:-translate-y-1 cursor-default"
            >
              <span className="text-4xl transition-transform group-hover:scale-125">
                {type.icon}
              </span>
              <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                {type.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
