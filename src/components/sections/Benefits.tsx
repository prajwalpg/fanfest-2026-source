"use client";

import { motion } from "framer-motion";
import {
  Ticket,
  BedDouble,
  Mic2 as StageIcon,
  Clapperboard,
  Megaphone,
  Gift,
} from "lucide-react";
import { BENEFITS } from "@/lib/content";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ticket: Ticket,
  bed: BedDouble,
  stage: StageIcon,
  camera: Clapperboard,
  megaphone: Megaphone,
  gift: Gift,
};

export function Benefits() {
  return (
    <section id="perks" className="relative py-20 sm:py-28 lg:py-32 bg-[#0b0b0d]">
      {/* top divider glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold tracking-widest text-brand mb-4"
          >
            CREATOR PERKS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-none"
          >
            What You <span className="text-brand">Get</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-zinc-400"
          >
            Every creator who joins FanFest 2026 gets a full support package
            designed to help you shine.
          </motion.p>
        </div>

        {/* Benefit cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENEFITS.map((benefit, i) => {
            const Icon = ICONS[benefit.icon] ?? Ticket;
            return (
              <motion.div
                key={benefit.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-[#161618] to-[#101012] p-7 transition-all hover:border-brand/30"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-all group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-5xl text-white/5 transition-colors group-hover:text-brand/20">
                    {benefit.number}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
