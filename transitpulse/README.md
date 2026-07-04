# TransitPulse — AI Website Generation (Task 3)

A concept startup site for **TransitPulse**, a live bus-tracking product for
tier-2/tier-3 cities — built as a fully custom React app (not a page builder
export) with a reactive 3D background, scroll/mouse-driven animation, and a
responsive, performance-tuned layout.

## What's inside

- **React 18 + Vite** — fast dev server, optimized production build
- **Three.js background** (`src/components/ThreeBackground.jsx`) — an ambient
  "transit network" of nodes, routes, and moving pulses that reacts to mouse
  parallax and rotates/dollies as you scroll
- **Framer Motion** — scroll-reveal animations, staggered entrances, animated
  stat counters, mobile menu transitions
- **Sections**: Navbar, Hero (with a live "departure board"), About (mission +
  animated stats), Services, Features, Testimonials, Contact (working
  client-side form), Footer
- **Performance safeguards built in**:
  - Node/line/pulse counts scale down automatically on small screens
  - Capped device pixel ratio, single draw call for route lines
  - Animation loop pauses when the browser tab is hidden
  - `prefers-reduced-motion` is respected (background stops spinning, cursor
    glow disables itself)
  - Three.js and Framer Motion are split into separate JS chunks so the
    initial page load stays light

## Run it locally

```bash
npm install
npm run dev       # http://localhost:5173
```

## Build for production

```bash
npm run build      # outputs to /dist
npm run preview     # preview the production build locally
```

## Deploying (for your Drive/LinkedIn proof)

The `dist` folder is a static site — drag-and-drop it onto **Netlify Drop**
(https://app.netlify.com/drop), or connect the repo to **Vercel** or
**Netlify** for continuous deployment. Either gives you a public link to
include in your Task 3 submission.

## Customizing

- Copy/colors/stats live directly inside each component file in
  `src/components/` — no CMS or config file to hunt through.
- Design tokens (colors, fonts, spacing) are CSS variables at the top of
  `src/index.css` — change them once and the whole site updates.
- The contact form in `Contact.jsx` currently simulates a submission. Wire
  the `onSubmit` handler to your own backend (e.g. the Nodemailer/Express
  service or EmailJS setup from your portfolio project) when you're ready to
  receive real messages.

## Completing Task 3's checklist

1. Deploy the built site (Netlify Drop is fastest) and copy the live link.
2. Take a few screenshots of the Home, About, Services, and Contact sections.
3. Save this project folder + screenshots + link in your Drive folder.
4. Share the link on LinkedIn, tagging InAmigos Foundation, and screenshot
   that post as proof.
