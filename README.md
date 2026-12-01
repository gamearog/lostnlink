# LOSTLINK

**NOTHING LOST SHOULD STAY LOST.**

LostLink is an AI-powered lost-and-found discovery and recovery platform designed with a Kinetic Orange Brutalism identity (`#FF4D00`, `#000000`, `#FFFFFF`) and powered by Next.js 16, TypeScript, Tailwind CSS v4, Motion, and GSAP ScrollTrigger.

## Features

- **Public Storytelling Landing Page (`/`)**: Fullscreen kinetic hero with 144px rotating SVG scroll indicator, skewed dual-direction marquees, scroll-triggered problem storytelling, 5-step process, brutalist interactive service list, and live AI compatibility comparison.
- **Operational Workspace (`/app`)**: Compact sidebar navigation across Overview, Report Lost, Report Found, My Reports, AI Matches, Claims, Notifications, and Settings.
- **Hybrid AI Matching Engine (`/api/match`)**: Combines canvas-extracted 12-bin color histograms & 4×4 spatial contour grids, synonym-expanded semantic text similarity, Haversine geospatial distance, and temporal decay scoring.
- **Private Ownership Claims**: Requires private distinguishing verification details rather than treating AI similarity scores as proof of ownership.
- **Isolated Demo Mode (`OFF` by default)**: Toggleable in `/app/settings` under **Enable Demo Data** without mixing demo records with real user submissions.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploying to Vercel via GitHub

1. Create a new GitHub repository and upload or push the contents of this `lostnlink` folder.
2. Import the repository in Vercel (`https://vercel.com/new`).
3. Leave the Framework Preset as **Next.js** (default `npm run build` and output directory `.next`).
4. Click **Deploy** — no environment variables are required for core matching, reporting, claims, notifications, or Demo Mode.
