# 📦 Google Drive Submission Guide — FanFest 2026

This guide walks you through preparing and submitting your assignment to Google Drive.

---

## What's Inside This Package

```
fanfest-2026/
├── src/                  ← Complete source code (Next.js 16 + TypeScript)
│   ├── app/              ← Pages, API routes, global styles
│   ├── components/       ← UI + page sections (Hero, Form, FAQ, Chatbot...)
│   ├── lib/              ← DB client, content data, utilities
│   └── hooks/            ← React hooks
├── prisma/
│   └── schema.prisma     ← Database schema (Application model)
├── public/               ← Static assets
├── .env.example          ← Environment variable template
├── .gitignore
├── components.json       ← shadcn/ui config
├── eslint.config.mjs
├── next.config.ts
├── package.json          ← Dependencies & scripts
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── README.md             ← Full setup instructions  ✅ (required)
├── Hosted_Link.txt       ← Paste your hosted URL    ✅ (required)
└── SUBMISSION_GUIDE.md   ← This file
```

---

## Step 1 — Test Locally (verify it works)

```bash
cd fanfest-2026
bun install          # or: npm install
cp .env.example .env
bun run db:push      # creates the SQLite database
bun run dev          # starts at http://localhost:3000
```

Open http://localhost:3000 — you should see the FanFest 2026 landing page.
Try the application form and the FestBot chat widget (bottom-right).

---

## Step 2 — Deploy to a Public URL

### Option A: Vercel (recommended, free, ~2 min)
1. Push the `fanfest-2026` folder to a new GitHub repository.
2. Go to https://vercel.com → "Add New..." → "Project".
3. Import your GitHub repo.
4. Set Environment Variable: `DATABASE_URL = file:./db/custom.db`
5. Click **Deploy**.
6. Copy the resulting URL (e.g. `https://fan-fest-2026.vercel.app`).

### Option B: Netlify / Render / Railway
Same idea — import from GitHub, add the `DATABASE_URL` env var, deploy.

---

## Step 3 — Update Hosted_Link.txt

Open `Hosted_Link.txt` and replace the placeholder line:

```
>> https://<your-deployment>.vercel.app
```

with your real deployed URL, e.g.:

```
>> https://fan-fest-2026-johndoe.vercel.app
```

---

## Step 4 — Upload to Google Drive

1. Go to https://drive.google.com and sign in.
2. Click **New** → **New folder** → name it e.g. `FanFest 2026 - Full Stack Assignment`.
3. Upload the **entire `fanfest-2026` folder** (with all files) into it.
   - Right-click the folder → **Upload folder** (or drag-and-drop).
   - ⚠️ **Do NOT upload `node_modules`** — it's huge and unnecessary.
     (Recipients run `npm install` themselves.)
   - ⚠️ **Do NOT upload `.next`** (build cache).
4. Confirm these three required items are present:
   - ✅ Complete source code (`src/`, `prisma/`, `package.json`, configs...)
   - ✅ `README.md` (with setup instructions)
   - ✅ `Hosted_Link.txt` (with your public URL)

---

## Step 5 — Make the Folder Public

1. In Google Drive, right-click your submission folder.
2. Click **Share** → **Share**.
3. Under "General access", change it to:
   **"Anyone with the link"** → **"Viewer"**.
4. Click **Copy link**.
5. Paste that link as your submission.

Example link format:
```
https://drive.google.com/drive/folders/1aBcDeFgHiJkLmNoPqRsTuVwXyZ
```

---

## ✅ Submission Checklist

| Requirement | Status |
|-------------|--------|
| Complete source code uploaded | ☐ |
| README.md with setup instructions | ☐ |
| Hosted_Link.txt with public URL | ☐ |
| Folder set to "Anyone with the link" | ☐ |
| Only the Google Drive folder link submitted | ☐ |

---

## Need a quick zip instead of a folder?

If you prefer, zip the project (excluding `node_modules` and `.next`) and
upload the single `.zip` file to Google Drive. A ready-made
`fanfest-2026-source.zip` is provided alongside this guide.

```bash
# recreate the zip manually if needed:
zip -r fanfest-2026-source.zip fanfest-2026 \
  -x "*/node_modules/*" \
  -x "*/.next/*" \
  -x "*/db/custom.db" \
  -x "*.log"
```

That's it — you're ready to submit! 🎉
