# Portfolio — UI/UX Designer · UX Researcher · AI-enhanced

React + TypeScript + Vite. Motion (`motion/react`), Lucide icons, React Router. No UI framework, no 3D library, no image files: every visual is CSS/SVG, so the whole site is ~165 kB of JS gzipped.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview
```

## Where to edit

| What | File |
| --- | --- |
| **All text, projects, links, skills, testimonials, contact, form behaviour** | `src/data/portfolio.ts` |
| **Brand colours, font stack, radii, easing** | `src/theme/tokens.ts` (written to CSS variables at startup) |
| Neue Montreal font files (licensed, not bundled) | `src/assets/fonts/` — see the README in that folder |
| Section styles | `src/styles/*.css` |

### Replace the placeholders
- Name, email, availability: `identity` (the availability pill in the nav, hero and contact all read from it).
- Projects: edit or add entries to `projects`. Each one gets a home-page composition (`layout`: `wide | offset | stage | split`) and a full case-study page at `#/work/<slug>`.
- Real screenshots: set `image: '/your-file.jpg'` on a project (put files in `public/`) and it replaces the built-in mockup.
- Metrics: results are flagged `demo: true` and show a **Demo** badge. Set `demo: false` once they are real.
- Testimonials: set `placeholder: false` per item to remove the badge.
- Portrait: set `about.portrait.src`.
- Social links: `socials` (currently point at each platform's home page).

### Contact form
No backend is faked. With `contact.formEndpoint` empty, the form opens the visitor's email app with the message pre-filled. Set it to a form service URL (Formspree, Basin, Getform, your own API) and it POSTs JSON `{ name, email, type, message }` with success/error states.

### Routing
`HashRouter` is used so it deploys anywhere with no server rewrites (`/#/work/...`). For clean URLs swap to `BrowserRouter` in `src/App.tsx` and add an SPA fallback on your host.

## Design notes
- **Brand kit**: warm near-black `#161316`, brown `#453027`, orange `#FF6D29`, grey `#BABABA`, white. Pills, the light-leak glow and the ↘ arrow are the brand motifs. Tints are derived with `color-mix()`, so no new hues exist.
- **Hero**: a CSS-3D stack (research → structure → interface). It tilts with the cursor and collapses from exploded "complexity" to one clear interface as you scroll.
- **Accessibility**: semantic landmarks, skip link, visible focus, keyboard-operable nodes/tabs/accordions, `prefers-reduced-motion` honoured, hover-only content also reachable by focus/tap.
- **Performance**: no raster images, no 3D library, fonts subset by Fontsource, motion is transform/opacity only.
