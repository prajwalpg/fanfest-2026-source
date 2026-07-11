"use client";

import { SITE } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#08080a] mt-auto">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center text-center gap-6">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand text-white font-display text-2xl leading-none">
              F
            </span>
            <span className="font-display text-3xl tracking-wider text-white">
              FanFest <span className="text-brand">2026</span>
            </span>
          </a>

          <p className="text-sm text-zinc-500">{SITE.tagline}</p>

          {/* Dates highlight */}
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand">
            {SITE.dates}
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <a href="#about" className="text-zinc-400 hover:text-white transition-colors">
              About
            </a>
            <a href="#perks" className="text-zinc-400 hover:text-white transition-colors">
              Perks
            </a>
            <a href="#timeline" className="text-zinc-400 hover:text-white transition-colors">
              Timeline
            </a>
            <a href="#apply" className="text-zinc-400 hover:text-white transition-colors">
              Apply
            </a>
            <a href="#faq" className="text-zinc-400 hover:text-white transition-colors">
              FAQ
            </a>
          </nav>

          {/* Divider */}
          <div className="w-full h-px bg-white/5 my-2" />

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs text-zinc-500">
            <span>© 2026 FanFest. All rights reserved.</span>
            <span className="hidden sm:inline text-zinc-700">|</span>
            <a href="#" className="hover:text-brand transition-colors">
              Privacy Policy
            </a>
            <span className="hidden sm:inline text-zinc-700">|</span>
            <a href="#" className="hover:text-brand transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
