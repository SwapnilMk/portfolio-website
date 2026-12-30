<div align="center">

# Swapnil Mahadik — Developer Portfolio

Personal portfolio, interactive engineering showcase, and technical blog built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion**.

**[Live Site](https://iamswapnil.com)** · **[Projects](https://iamswapnil.com/projects)** · **[Blog](https://iamswapnil.com/blog)** · **[Resume](https://iamswapnil.com/resume)**

![Portfolio Preview](public/projects/portfolio/home.jpg)

</div>

---

## Features

### Home & Interactive Showcase (`/`)
- **Editorial Landing:** Hero with live greeting, About with custom SVG mascots & globe, Experience & Education timeline, Services, How I Work, Testimonials, Bookmarks, and a Footer with a live visitor counter odometer.
- **Interactive Stack:** Physics-based Skill Cloud and Stack Rolodex.
- **Work & Case Studies (`/projects`, `/project/[id]`):** Filterable project catalog with Markdown case studies, screenshot gallery lightbox, dynamic OpenGraph images, synced project favicons, and direct `/#contact` inquiry links.

### Blog & WebGL2 Companion Reader (`/blog`, `/blog/[slug]`)
- **Tag-Filtered Articles:** Smooth `AnimatePresence` filtering across topics (`AI`, `Next.js`, `TypeScript`, `shadcn/ui`, `Tailwind CSS`, `React`).
- **Read Blog Mode:** In-place Web Speech API (`window.speechSynthesis`) narration with neural/natural voice selection, speed control (`0.9x`–`1.5x`), voice switcher, and `Space` / `Esc` shortcuts.
- **WebGL2 Companion Orb:** Draggable 58px (`44px` on mobile) frosted emerald orb with blinking eyes, word-boundary pulse sync, `"Reading"` cursor, hairline light-pulses, and optical loupe magnification (`loupe: 1`) on drag + drop-to-read on any sentence.
- **Rack-Focus & Continuity:** Sentence-level focus highlighting, `localStorage` resume bookmarking, right-edge section minimap ticks, and automatic music pause/resume while reading.

### Live Integrations & APIs
- **GitHub Activity:** Live contribution graph and external open-source PRs for `@SwapnilMk`.
- **Dynamic Island Music Player:** Persistent audio player with Spotify playlist sync (`/api/spotify-playlist`), seek scrubber, and playback speed.
- **Discord Live Presence:** Real-time activity via Lanyard (`/api/discord-status`).
- **Analytics & Contact:** 7-day GA4 Insights chart and rate-limited Google Forms `/api/contact` endpoint.

### Pages & UX Extras
- **Dedicated Pages:** Interactive 3D Bookshelf (`/books`), Certifications (`/certifications`), Favourites (`/favourites`), Guestbook (`/guestbook`), Resume (`/resume`), About (`/about`), Testimonials (`/testimonials`), and Uses (`/uses`).
- **Smooth UX & Fun:** Lenis smooth scrolling, global `MotionProvider` (`reducedMotion="user"`), `Ctrl/Cmd + K` command palette, light/dark theme toggle, Oneko cursor cat, Konami stickers & Fun Arcade modal, plus `/llms.txt` and `/llms-full.txt`.

---

## Tech Stack

| Area | Technologies |
| --- | --- |
| **Framework** | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| **Styling & UI** | Tailwind CSS v4, shadcn/ui, Radix UI, Lucide & Hugeicons |
| **Motion & Graphics** | Motion (`motion/react`), Lenis, WebGL2, Matter.js |
| **Tooling & Tests** | ESLint 9, Prettier, Knip, Node.js test runner |

---

## Getting Started

```bash
git clone https://github.com/SwapnilMk/portfolio-website.git
cd portfolio-website
npm install
cp .env.example .env
npm run dev
```

*(On Windows PowerShell if `.ps1` scripts are restricted, use `npm.cmd`.)*

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

All variables in [`.env.example`](.env.example) are optional — the site falls back gracefully when omitted:

- `GITHUB_TOKEN`: Live GitHub contributions & external PRs for `@SwapnilMk`
- `DISCORD_USER_ID`: Live Discord presence via Lanyard
- `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_PLAYLIST_ID`: Spotify playlist sync for the music player
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID`: Search Console & GA4
- `GA4_PROPERTY_ID`, `GA4_CLIENT_EMAIL`, `GA4_PRIVATE_KEY`: 7-day Insights chart
- `GOOGLE_FORM_LINK`, `GOOGLE_FORM_FIELD_ID_*`: Contact form submissions (`/api/contact`)

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start dev server |
| `npm run build` | Build production bundle |
| `npm run start` | Serve production build |
| `npm test` | Run unit tests (`tests/*.test.ts`) |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run knip` | Check unused files/exports |
| `npm run projects:icons` | Sync project favicons |

---

## Contributing

Contributions are welcome!

1. Fork the repo and create a branch (`git checkout -b fix/your-change`).
2. Make your changes (portfolio data & content live in `config/`).
3. Run checks before opening a PR:
   ```bash
   npm test
   npm run lint
   npx tsc --noEmit
   ```
4. Open a Pull Request with a brief summary of your changes.

---

## Contact

- **Website:** [iamswapnil.com](https://iamswapnil.com)
- **Email:** [info@iamswapnil.com](mailto:info@iamswapnil.com)
- **X:** [@Swapy_mk](https://x.com/Swapy_mk)
- **LinkedIn:** [linkedin.com/in/swapnilmk](https://www.linkedin.com/in/swapnilmk/)
