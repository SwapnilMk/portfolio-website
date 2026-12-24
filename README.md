# Swapnil Mahadik — Portfolio

Personal portfolio and engineering showcase built with Next.js, TypeScript, Tailwind CSS, and Motion, live at [iamswapnil.com](https://iamswapnil.com).

## Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **Styling & UI:** Tailwind CSS v4, shadcn/ui, Radix UI, Lucide & Simple Icons
- **Animations:** Motion & custom CSS / SVG scenes
- **Tooling:** ESLint, Prettier, Knip, Node test runner

## Run Locally

Clone the repository, install dependencies, and start the dev server:

```bash
git clone https://github.com/SwapnilMk/portfolio-website.git
cd portfolio-website
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

All integrations in [`.env.example`](.env.example) are optional — the site falls back gracefully when they are omitted:

- `GITHUB_TOKEN`: Fetches live GitHub contribution data for `@SwapnilMk`
- `DISCORD_USER_ID`: Enables live Discord presence via Lanyard
- `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_PLAYLIST_ID`: Populates the music player from a Spotify playlist
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID`: Search Console & GA4 tracking
- `GA4_PROPERTY_ID`, `GA4_CLIENT_EMAIL`, `GA4_PRIVATE_KEY`: Powers the 7-day Insights chart
- `GOOGLE_FORM_LINK`, `GOOGLE_FORM_FIELD_ID_*`: Handles `/api/contact` submissions

## Scripts

| Command                                   | Description                                    |
| ----------------------------------------- | ---------------------------------------------- |
| `npm run dev`                             | Start the Next.js development server           |
| `npm run build`                           | Build the production bundle                    |
| `npm run start`                           | Serve the production build                     |
| `npm test`                                | Run unit tests (`tests/*.test.ts`)             |
| `npm run lint`                            | Run ESLint                                     |
| `npm run format` / `npm run format:check` | Format or check formatting with Prettier       |
| `npm run knip`                            | Detect unused files, dependencies, and exports |
| `npm run projects:icons`                  | Sync project favicons                          |

## Contact

- Website: [iamswapnil.com](https://iamswapnil.com)
- Email: [info@iamswapnil.com](mailto:info@iamswapnil.com)
- X / Twitter: [@Swapy_mk](https://x.com/Swapy_mk)
- LinkedIn: [linkedin.com/in/swapnilmk](https://www.linkedin.com/in/swapnilmk/)
- Support: [Buy me a coffee](https://www.buymeacoffee.com/mswapnilmk)
