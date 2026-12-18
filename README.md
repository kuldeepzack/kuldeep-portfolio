# Kuldeep Singh — developer portfolio

A single-page React and Vite portfolio with a procedural SVG hero, filterable project studies, an experience timeline, and a contact form.

## Development

Use a current Node.js LTS release.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

- Update projects, tags, and career details in `src/portfolio/work.js`.
- Styling and motion live in `src/portfolio/portfolio.css`; the procedural graphic is in `src/portfolio/Orb.jsx`.
- Replace `public/kuldeep-singh-resume.pdf` to refresh both download links. The file is publicly downloadable when deployed.
- The contact form uses the existing Web3Forms destination and provides a direct email fallback. It displays success only after a successful provider response.
- Vercel serves the single-page entry point for the existing section URLs. For other static hosts, configure a history fallback for those paths.
- The animated hero and scroll reveals respect the visitor's reduced-motion preference.
