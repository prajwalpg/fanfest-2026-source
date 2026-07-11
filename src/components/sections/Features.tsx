"use client";

import { motion } from "framer-motion";
import { FEATURES } from "@/lib/content";

export function Features() {
  return (
    <section id="about" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold tracking-widest text-brand mb-4"
          >
            WHAT IS FANFEST 2026
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-none"
          >
            Where Creators
            <br />
            Meet Their <span className="text-brand">Fans</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-zinc-400"
          >
            Three days of panels, activations, live streams, brand
            collaborations, and unforgettable fan moments — all under one roof.
          </motion.p>
        </div>

        {/* Feature cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#121214] p-7 transition-all hover:border-brand/30 hover:bg-[#161618]"
            >
              {/* hover glow */}
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-brand/0 via-brand/0 to-brand/0 opacity-0 transition-opacity group-hover:opacity-100 group-hover:from-brand/5 group-hover:to-transparent" />

              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-2xl transition-transform group-hover:scale-110">
                  {feature.icon}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {feature.description}
                </p>
              </div>

              {/* corner accent */}
              <div className="absolute top-0 right-0 h-20 w-20 rounded-bl-full bg-brand/0 transition-colors group-hover:bg-brand/5" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
