"use client";

const ITEMS = [
  "CREATORS WANTED",
  "AUG 14–16, 2026",
  "200+ CREATOR SPOTS",
  "50K+ EXPECTED FANS",
  "GLOBAL STREAMING REACH",
  "LIMITED SPOTS",
  "APPLY NOW",
  "FOR CREATORS, BY CREATORS",
];

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-brand py-3">
      <div className="flex w-max animate-marquee">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <div key={i} className="flex items-center gap-6 px-6">
            <span className="font-display text-xl tracking-wider text-white whitespace-nowrap">
              {item}
            </span>
            <span className="text-white/40">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
