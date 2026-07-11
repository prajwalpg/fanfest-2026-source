# FanFest 2026 — Creator Event Landing Page

A pixel-accurate, fully responsive recreation of the [FanFest 2026](https://fan-fest-2026.vercel.app/) creator-event landing page, built as a full-stack Next.js 16 application with an AI-powered assistant.

> **Create. Connect. Dominate.** — The biggest fan-powered creator event of the year. August 14–16, 2026.

---

## Features

### Frontend
- **Hero section** with bold Bebas Neue display typography, animated entrance, and live stats (dates, edition, expected fans, creator spots).
- **Marquee banner** with an infinite scrolling ticker of event highlights.
- **"Where Creators Meet Their Fans"** — 6 feature cards with emoji icons and hover effects.
- **"What You Get"** — 6 numbered creator-perk cards with Lucide icons.
- **"Who Can Apply?"** — 10 creator-type cards in a responsive grid.
- **Application Timeline** — 4-step alternating timeline with red markers.
- **Creator Application Form** — comprehensive multi-section form with:
  - Personal information
  - Creator profile (niche, platforms, follower/view ranges, links)
  - Participation preferences
  - Consent checkboxes
  - Client-side validation + loading/success states
- **FAQ accordion** — 5 expandable questions with smooth animations.
- **Footer** with branding, dates, and links.
- **Sticky header** with backdrop blur, mobile hamburger menu, and smooth-scroll nav.
- **Framer Motion animations** throughout (scroll-reveal, stagger, hover transitions).
- **Fully responsive** — mobile-first design tested at 390px, 768px, and 1440px.

### Backend
- **Next.js API Routes** (`/api/applications`) with full validation (email, URL, required fields, duplicate detection).
- **Prisma ORM + SQLite** database persisting every application with a `status` workflow (`pending` → `reviewing` → `accepted` / `rejected`).
- **Admin list endpoint** (`GET /api/applications`) returning the latest 100 submissions.

### AI Assistant (FestBot)
- A floating, LLM-powered chat widget (bottom-right) that answers questions about FanFest 2026 — dates, perks, eligibility, timeline, and FAQs.
- Backed by the **z-ai-web-dev-sdk** LLM with a rich system prompt seeded from the site's real content.
- Multi-turn conversation with typing indicator and quick-suggestion chips.

---

## Tech Stack

| Layer | Technology |
|------|------------|
| Framework | **Next.js 16** (App Router) |
| Language | **TypeScript 5** |
| Styling | **Tailwind CSS 4** + custom design tokens |
| UI Components | **shadcn/ui** (New York) + **Lucide** icons |
| Animations | **Framer Motion** |
| Database | **Prisma ORM** + **SQLite** |
| AI | **z-ai-web-dev-sdk** (LLM chat completions) |
| Fonts | **Bebas Neue** (display) + **DM Sans** (body) |

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18+ or [Bun](https://bun.sh/)
- A package manager: `npm`, `pnpm`, `yarn`, or `bun`

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd fan-fest-2026

# 2. Install dependencies
bun install        # or: npm install

# 3. Set up the database
cp .env.example .env   # then edit DATABASE_URL if needed
bun run db:push        # creates the SQLite DB & applies the schema

# 4. Start the dev server
bun run dev            # or: npm run dev
```

The app runs at **http://localhost:3000**.

### Available Scripts

| Script | Description |
|--------|-------------|
| `bun run dev` | Start the dev server (port 3000) |
| `bun run build` | Production build |
| `bun run start` | Start the production server |
| `bun run lint` | Run ESLint |
| `bun run db:push` | Push the Prisma schema to the database |
| `bun run db:generate` | Regenerate the Prisma Client |
| `bun run db:migrate` | Create & apply a migration |
| `bun run db:reset` | Reset the database |

---

## Project Structure

```
.
├── prisma/
│   └── schema.prisma           # Application model
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── applications/   # Form submission + list endpoint
│   │   │   └── ai-chat/        # FestBot LLM endpoint
│   │   ├── globals.css         # Dark theme + design tokens
│   │   ├── layout.tsx          # Fonts + metadata
│   │   └── page.tsx            # Page composition
│   ├── components/
│   │   └── sections/           # Header, Hero, Marquee, Features, Benefits,
│   │                           # Eligibility, Timeline, ApplicationForm,
│   │                           # FAQ, Footer, ChatAssistant
│   ├── lib/
│   │   ├── content.ts          # All site copy & options
│   │   ├── db.ts               # Prisma client
│   │   └── utils.ts            # cn() helper
│   └── hooks/                  # use-toast, use-mobile
├── public/
└── package.json
```

---

## API Reference

### `POST /api/applications`
Submit a creator application.

**Body** (JSON):
```jsonc
{
  "firstName": "Jordan",
  "lastName": "Rivera",
  "email": "jordan@example.com",
  "country": "India",
  "creatorHandle": "@jordancreates",
  "contentNiche": "Gaming & Esports",
  "platforms": ["YOUTUBE", "TIKTOK"],
  "followerRange": "50K – 100K",
  "primaryLink": "https://youtube.com/@jordancreates",
  "aboutYourself": "I create gaming content...",
  "agreeTerms": true
}
```
Returns `201` with the created application id, or `400/409` with an error message.

### `GET /api/applications`
Returns the latest 100 applications (id, name, handle, niche, country, range, status, date).

### `POST /api/ai-chat`
Chat with FestBot.

**Body**:
```jsonc
{ "messages": [{ "role": "user", "content": "What are the dates?" }] }
```
Returns `{ "reply": "FanFest 2026 runs from August 14–16, 2026! ..." }`.

---

## Design System

- **Background**: near-black (`oklch(0.07 0.005 285)`)
- **Surface**: `#121214` / `#18181b`
- **Brand red**: `#FF3C3C` (primary CTA, accents, focus rings)
- **Text**: `#F4F4F5` (primary), `#A1A1AA` (muted)
- **Display font**: Bebas Neue (hero, headings, numbers)
- **Body font**: DM Sans
- **Buttons**: pill-shaped (`rounded-full`), red glow on hover
- **Cards**: subtle borders (`border-white/5`), hover lifts to `border-brand/30`

---

## Deployment

This app is ready to deploy on **Vercel**, **Netlify**, or any Node host.

### Vercel (recommended)
1. Push the repo to GitHub.
2. Import the project in Vercel (https://vercel.com/new).
3. Framework preset is auto-detected as **Next.js** — keep defaults.
4. Under **Environment Variables**, add:
   - `DATABASE_URL` = `file:/tmp/fanfest.db`
   - `ZAI_API_KEY` = *(your z-ai API key — required for the FestBot chatbot)*
5. Click **Deploy**. The `postinstall` hook runs `prisma generate` automatically, and the build runs `prisma generate && next build`.
6. The app creates its SQLite table on first request (serverless-safe), so the form works out of the box. Note: on Vercel's serverless runtime, SQLite data is **ephemeral** (resets on cold starts). For persistent storage in production, switch to a managed database:
   - Update `prisma/schema.prisma` → `provider = "postgresql"`
   - Set `DATABASE_URL` to your Postgres connection string (e.g. [Neon](https://neon.tech), [Supabase](https://supabase.com), or Vercel Postgres)
   - Remove the `ensureSchema()` calls (managed DBs keep their schema)

### Other hosts
- **Netlify**: import from GitHub, add the same env vars, deploy.
- **Render**: create a Web Service from the GitHub repo, add env vars, deploy.
- **Railway**: connect the repo, add env vars, deploy.

---

## License

This project is a technical assignment recreation. All "FanFest" branding is fictional and used for demonstration purposes only.
