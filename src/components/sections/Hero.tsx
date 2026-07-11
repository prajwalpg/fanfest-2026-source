"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { HERO_STATS } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute inset-0 radial-spotlight" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />

      {/* Floating glow orbs */}
      <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-brand/20 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        {/* Open applications badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-medium tracking-wide text-brand">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            🎬 OPEN APPLICATIONS — LIMITED SPOTS
          </div>
        </motion.div>

        {/* Main heading */}
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-white leading-[0.85] tracking-tight"
          >
            <span className="block text-[18vw] sm:text-[15vw] md:text-[13vw] lg:text-[11rem] xl:text-[13rem]">
              CREATE.
            </span>
            <span className="block text-[18vw] sm:text-[15vw] md:text-[13vw] lg:text-[11rem] xl:text-[13rem] text-brand text-glow">
              CONNECT.
            </span>
            <span className="block text-[18vw] sm:text-[15vw] md:text-[13vw] lg:text-[11rem] xl:text-[13rem]">
              DOMINATE.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mx-auto mt-8 max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed"
          >
            FanFest 2026 is calling on creators like you to be part of the
            biggest fan-powered event of the year. Share your world, grow your
            audience, and make history.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#apply"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 text-base font-semibold text-white transition-all hover:bg-[#ff5252] hover:shadow-[0_0_40px_-5px_rgba(255,60,60,0.7)] active:scale-95"
            >
              Apply as a Creator
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/25"
            >
              Learn More
            </a>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5"
        >
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-background/60 backdrop-blur-sm px-4 py-6 sm:py-8 text-center"
            >
              <div className="font-display text-4xl sm:text-5xl text-white">
                {stat.value}
              </div>
              <div className="mt-2 text-[11px] sm:text-xs font-semibold tracking-widest text-zinc-500">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 text-zinc-500"
      >
        <span className="text-[10px] tracking-widest">SCROLL</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
