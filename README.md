# Sagar Hasan · Portfolio

Personal site for Sagar Hasan, full-stack software engineer (TypeScript, Node.js, React, SQL, AI integration).

Built with React 18, TypeScript and Vite. No UI framework: one hand-written stylesheet, light and dark themes, about 57 kB of gzipped JavaScript.

## Run it

```bash
npm install
npm run dev        # http://localhost:8081
npm test           # content and routing checks (Vitest)
npm run build      # type-checks, then builds to dist/
npm run preview    # serve the production build
```

## Edit content

Every fact on the page lives in `src/site/data.ts`. Change text there, not in the components.
The resume download is `public/Sagar_Hasan_Resume.pdf`; replace that file to update it.

## Tailored links for applications

Add `?for=<key>` to the URL to greet a specific team and frame the "fit" section around their role:

- `https://<your-domain>/?for=fieldnation`

Add more targets in `src/site/roles.ts`. Without the parameter the site stays general.

## Deploy

- **Vercel or Netlify:** import the repo. Build command `npm run build`, output folder `dist`.
- **Docker:** `docker build -t portfolio . && docker run -p 8080:80 portfolio`, then open http://localhost:8080.

CI (`.github/workflows/ci.yml`) runs the type check, tests and build on every push and pull request.

## Layout

```
src/
  main.tsx          entry
  site/
    App.tsx         nav, theme, page layout
    sections.tsx    hero, fit, AI, experience, work, skills, proof, contact
    ui.tsx          Reveal, SectionHead, ScrollProgress
    data.ts         all content
    roles.ts        ?for= tailoring
    site.css        design tokens and styles
    data.test.ts    tests
public/             favicon, robots.txt, resume PDF
```

The earlier MUI-based components are still in `src/components/` but no longer used. Delete them, and the MUI and framer-motion packages, once you are happy with the new design.
