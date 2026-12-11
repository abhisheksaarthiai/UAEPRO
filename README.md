# UAEPros Website — React Source Code

## Stack
- React 18 + React Router 6
- Vite 5
- Tailwind CSS 3
- Google Fonts: Inter + Manrope

## Setup

```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## Project Structure

```
src/
  App.jsx         — All pages, components and routing
  index.css       — Design system, animations, global styles
  main.jsx        — Entry point
index.html        — HTML shell with meta/SEO tags
```

## Notes

The complete UAEPros website is delivered as a single-file HTML artifact. 
The React codebase includes:
- Full Home page (hero, stat row, who-cards, entities, FAQ, CTA)
- Full Pricing page (3-tier plans)
- Full About page
- Full Contact + Demo pages
- Privacy Policy + Terms of Service
- Shared Nav with topbar, mobile tray, dropdowns
- Shared MiniFooter
- Scroll reveal animations
- FAQ accordion
- Form submit state
- Page routing (useState-based SPA)

Pages with heavy tab content (Features, Solutions, Blog, Free Tools, Case Study)
are stubbed to redirect — extend them by moving their content from the HTML 
artifact into dedicated page components in this codebase.

## Domain
https://uaepros.com

## Login
https://user.uaepros.com
