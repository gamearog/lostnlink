# LostLink — Kinetic Orange Brutalism Progress

## Design System & Stack
- Framework: Next.js 16.4.6 (App Router, React 19.3, TypeScript, Cache Components & Partial Prefetching)
- Styling: Tailwind CSS v4 (`@theme inline`) locked strictly to `#FF4D00` (Primary Orange), `#000000` (Solid Black), and `#FFFFFF` (Pure White) — zero light/dark theme toggle
- Fonts: `Archivo Black` (uppercase display headlines, `-0.04em` tracking, `0.85–0.9` line-height), `Space Mono` (navigation, technical metadata, labels), `Inter` (readable body copy)
- Motion: `motion/react` + `gsap` (`ScrollTrigger`) + GPU CSS marquees & 12s linear circular SVG rotation, with `prefers-reduced-motion` support
- Icons: `lucide-react`

## Completed Work
- [x] Transformed design tokens and typography in `src/app/globals.css` and `src/app/layout.tsx`
- [x] Removed `ThemeToggle` and all non-brutalist color tokens (no light/dark theme switch)
- [x] Built floating pill navigation (`LandingNav.tsx`) with `LOSTLINK` plate, black pill center links, white hover inversion, and responsive mobile drawer
- [x] Built fullscreen `#FF4D00` Hero (`HeroSection.tsx`) with choreographed `LOST / IS NOT / FOREVER.` reveal, `2px` divider, metadata row, and 144px rotating circular SVG scroll indicator (`SCROLL DOWN • SCROLL DOWN •`)
- [x] Built `-2deg` skewed dual-direction kinetic marquee (`MarqueeSection`), Problem Story (`ProblemSection` with clip-path reveals), 5-step How It Works (`HowItWorksSection`), 6-item Brutalist Service List (`BrutalistServiceList` with `translate-x-4` + `45deg` arrow reveal), Interactive AI Matching showcase (`AiMatchingSection`), Giant CTA (`LOST SOMETHING? LET'S FIND IT.`), and brutalist Footer (`BrutalistFooter`)
- [x] Transformed the entire `/app/*` workspace (`AppShell`, Overview, Report Lost, Report Found, My Reports, AI Matches, Claims, Notifications, Settings) to Kinetic Orange Brutalism
- [x] Kept `DEMO MODE = OFF` by default in Settings with isolated Demo Data toggle/reset (including black backpack + red keychain scenario)
- [x] Verified `npx tsc --noEmit`, `npm run lint`, `npm run build`, and HTTP 200 across all 10 routes + `POST /api/match`

## Notes
- `chrome_devtools` MCP remains unavailable on this machine due to the unmatched quote in the Windows system `PATH` (`C:\Program Files\nodejs"`), so live browser rendering should be checked locally via `npm run dev` at `http://localhost:3000`.
