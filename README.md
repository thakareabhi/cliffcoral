# Cliff & Coral — Landing Page v3

## Deploy to Vercel (2 minutes)

```bash
# 1. Unzip and install
unzip CliffAndCoral_LandingPage_v3.zip
cd cliffcoral
npm install

# 2. Preview locally
npm run dev
# → http://localhost:3000

# 3. Deploy
npx vercel --prod
# or: push to GitHub → import at vercel.com → auto-deploys
```

## What's in this build

| Section             | What it does                                                    |
|---------------------|-----------------------------------------------------------------|
| Nav                 | Fixed, darkens on scroll. Stay / Destinations dropdowns.        |
| Hero                | Full-bleed Ken Burns zoom. Staggered fade-in animations.        |
| Booking Bar         | Destination, stay type, dates, guests → WhatsApp pre-fill.      |
| Why Book Direct     | 4 benefit pills aligned with wireframe spec.                    |
| Stays               | 3-property grid (tall + 2 stacked). Dual CTAs per card.         |
| Marquee             | Auto-scrolling brand ticker. Pauses on hover.                   |
| Gallery Accordion   | 5 panels — flex-expand on hover.                                |
| Stats Bar           | Animated count-up numbers on scroll entry.                      |
| Experience          | 4-column grid with decorative watermark text behind it.         |
| Discover Varkala    | Split grid with mosaic image layout + local highlights.         |
| Rooms Scroller      | Horizontal scroll card rail. Snap-to-card on mobile.            |
| Testimonials        | 3-column reviews + OTA trust scores.                            |
| Featured Photos     | Asymmetric CSS grid photo mosaic.                               |
| WhatsApp CTA        | Full-width band with direct booking button.                     |
| Footer              | 5-col: brand / book / contact / policies / expansion waitlist.  |

## Updating WhatsApp number
Search `917899704979` in `pages/index.js` — replace all instances.

## Adding a new property
Add an entry to the `STAYS` array in `pages/index.js`.
Add its images to `public/images/`.

## Tech
- Next.js 14 · React 18 · Zero UI dependencies
- Fonts: DM Serif Display + Jost via Google Fonts
- Vercel auto-detects framework — no config needed beyond vercel.json
