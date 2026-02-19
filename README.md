# Inbox Optimizer

A personalised Gmail inbox cleanup checklist, generated from a live scan of your inbox by Claude.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Add New Project
3. Import the repo — Vercel auto-detects Next.js
4. Hit Deploy

No environment variables required for the static version.

## Project Structure

```
src/
├── app/
│   ├── layout.js       # Root layout + fonts
│   ├── page.js         # Entry point
│   ├── globals.css     # Design tokens + base styles
│   └── data.js         # Inbox categories + stats
└── components/
    ├── InboxOptimizer.jsx        # Main UI component
    └── InboxOptimizer.module.css # Scoped styles
```

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- CSS Modules (no external UI library)
- DM Sans + DM Mono via Google Fonts
