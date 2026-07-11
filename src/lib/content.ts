export const SITE = {
  name: "FanFest 2026",
  tagline: "For creators, by creators.",
  dates: "August 14–16, 2026",
  email: "creators@fanfest2026.com",
} as const;

export const HERO_STATS = [
  { label: "EVENT DATES", value: "AUG 14–16", sub: "2026" },
  { label: "EDITION", value: "2026", sub: "" },
  { label: "EXPECTED FANS", value: "50K+", sub: "" },
  { label: "CREATOR SPOTS", value: "200+", sub: "" },
] as const;

export const FEATURES = [
  {
    icon: "🎤",
    title: "Live Panels & Talks",
    description:
      "Host your own stage session, Q&A, or join a creator roundtable. Real conversations with your real fans.",
  },
  {
    icon: "📸",
    title: "Meet & Greet Booths",
    description:
      "Dedicated creator booths where fans can interact, take photos, and grab exclusive merchandise.",
  },
  {
    icon: "🤝",
    title: "Brand Collaborations",
    description:
      "Connect with top-tier sponsors looking for authentic creator partnerships during the event.",
  },
  {
    icon: "🎮",
    title: "Live Content Challenges",
    description:
      "Compete in cross-creator content battles, streamed live for the audience and judged by fans.",
  },
  {
    icon: "🌐",
    title: "Global Streaming Reach",
    description:
      "The entire event is live-streamed to millions worldwide — your content extends far beyond the venue.",
  },
  {
    icon: "🎉",
    title: "Creator After-Party",
    description:
      "An exclusive closing night celebration — network, celebrate, and create memories off-camera too.",
  },
] as const;

export const BENEFITS = [
  {
    number: "01",
    title: "All-Access Badge",
    description:
      "Backstage, VIP zones, creator lounge, and all event areas throughout the three days.",
    icon: "ticket",
  },
  {
    number: "02",
    title: "Complimentary Accommodation",
    description:
      "Hotel stay covered for the full duration of the event for verified creators.",
    icon: "bed",
  },
  {
    number: "03",
    title: "Dedicated Creator Stage",
    description:
      "Your own scheduled time slot on the creator main stage or breakout rooms.",
    icon: "stage",
  },
  {
    number: "04",
    title: "Professional Content Crew",
    description:
      "On-site videographers and photographers available to document your FanFest moments.",
    icon: "camera",
  },
  {
    number: "05",
    title: "Promotion Package",
    description:
      "Featured on all official FanFest 2026 social media, website, and email marketing to 500K+ subscribers.",
    icon: "megaphone",
  },
  {
    number: "06",
    title: "Exclusive Merch Kit",
    description:
      "Limited-edition FanFest 2026 creator merchandise kit sent to you before the event.",
    icon: "gift",
  },
] as const;

export const CREATOR_TYPES = [
  { icon: "📹", label: "YouTubers" },
  { icon: "🎵", label: "TikTokers" },
  { icon: "📸", label: "Instagrammers" },
  { icon: "🎙️", label: "Podcasters" },
  { icon: "🎮", label: "Streamers" },
  { icon: "✍️", label: "Bloggers" },
  { icon: "🎨", label: "Digital Artists" },
  { icon: "💪", label: "Fitness Creators" },
  { icon: "🍳", label: "Food Creators" },
  { icon: "👗", label: "Fashion Creators" },
] as const;

export const TIMELINE = [
  {
    step: "1",
    date: "MAY 15 – JUN 30, 2026",
    title: "Applications Open",
    description:
      "Submit your creator application form with your details and profile links.",
  },
  {
    step: "2",
    date: "JULY 1 – JULY 15, 2026",
    title: "Review & Selection",
    description:
      "Our team reviews all submissions. Shortlisted creators are contacted directly.",
  },
  {
    step: "3",
    date: "JULY 20, 2026",
    title: "Confirmation & Onboarding",
    description:
      "Selected creators receive official confirmation, event details, and onboarding kit.",
  },
  {
    step: "4",
    date: "AUGUST 14–16, 2026",
    title: "FanFest 2026 — LIVE",
    description:
      "Three days of content, connection, and unforgettable fan experiences.",
  },
] as const;

export const COUNTRIES = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Philippines",
  "Indonesia",
  "Brazil",
  "Other",
] as const;

export const NICHES = [
  "Gaming & Esports",
  "Lifestyle & Vlogging",
  "Fashion & Beauty",
  "Food & Cooking",
  "Fitness & Health",
  "Tech & Reviews",
  "Music & Entertainment",
  "Education & How-to",
  "Travel",
  "Art & Design",
  "Comedy & Skits",
  "Other",
] as const;

export const PLATFORMS = [
  "YOUTUBE",
  "INSTAGRAM",
  "TIKTOK",
  "TWITCH",
  "PODCAST",
  "X (TWITTER)",
  "OTHER",
] as const;

export const FOLLOWER_RANGES = [
  "1K – 10K",
  "10K – 50K",
  "50K – 100K",
  "100K – 500K",
  "500K – 1M",
  "1M+",
] as const;

export const VIEW_RANGES = [
  "Under 1K",
  "1K – 10K",
  "10K – 50K",
  "50K – 100K",
  "100K – 500K",
  "500K+",
] as const;

export const PARTICIPATION_OPTIONS = [
  "HOSTING A PANEL OR TALK",
  "MEET & GREET BOOTH",
  "CREATOR COLLABORATIONS",
  "BRAND SPONSORSHIP OPPORTUNITIES",
  "LIVE CONTENT CHALLENGES",
] as const;

export const REFERRAL_SOURCES = [
  "Instagram",
  "YouTube",
  "TikTok",
  "From another creator",
  "Email / Newsletter",
  "Google Search",
  "Other",
] as const;

export const FAQS = [
  {
    question: "Is there a minimum follower count to apply?",
    answer:
      "There's no hard minimum — we evaluate creators holistically based on content quality, engagement, and audience connection. Even nano-creators with highly engaged communities are welcome.",
  },
  {
    question: "Is travel reimbursement provided?",
    answer:
      "We cover accommodation for all selected creators. Travel reimbursement is offered on a case-by-case basis for international creators. Details are shared in your acceptance letter.",
  },
  {
    question: "Can I apply as a team or co-creators?",
    answer:
      "Yes! You can apply as a duo or small team. Each member should be listed in the application and all relevant social links included.",
  },
  {
    question: "What is the Creator Code of Conduct?",
    answer:
      "FanFest 2026 requires all participating creators to maintain a respectful, inclusive environment for fans and fellow creators. The full CoC is available on our website.",
  },
  {
    question: "Will I be paid to participate?",
    answer:
      "Selected creators receive a comprehensive perks package including accommodation, a dedicated stage slot, and promotional exposure. Paid partnerships are available separately through our brand matching program.",
  },
] as const;
