# Shoykat Saha Subrata — Portfolio

A premium, animated personal portfolio for a Native Android / Flutter
mobile developer. Built with React, Vite, Tailwind CSS, and Framer Motion,
ready to deploy on Netlify for free.

## Design

A "scanner console" identity, drawn from the OCR / barcode-scanning work
in the projects section: viewfinder reticle corners, a scan-line sweep,
monospace data readouts, and a cyan/amber PASS-FAIL accent pair on a dark
charcoal base — rather than a generic gradient-SaaS look.

## Tech stack

- React 18 + Vite
- Tailwind CSS (custom design tokens in `tailwind.config.js`)
- Framer Motion (page-load sequence, scroll reveals, hover micro-interactions)
- React Icons
- EmailJS (`@emailjs/browser`) for the contact form
- Dark/light mode with `localStorage` persistence

**Note on the spec:** the original brief listed Typed.js for the hero
typing effect. This build uses a small custom `useTypewriter` hook instead
(zero extra dependency, same effect) — see `src/components/Hero.jsx`.
React Router wasn't needed since this is a single scrolling page with
anchor links; add it later if you split into multiple routes.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Add your content

1. **Resume** — your PDF is already placed at
   `public/Shoykat_Saha_Subrata_Resume.pdf` (from your upload). Replace it
   any time by dropping a new PDF with the same filename.

2. **Project screenshots** — drop images into
   `public/images/projects/` and reference them in
   `src/data/portfolioData.js` under each project's `screenshots` array.
   See `public/images/projects/README.txt`.

3. **Social preview image** — add a 1200×630px `og-image.png` to `public/`.

4. **Contact form (EmailJS)**
   - Create a free account at https://www.emailjs.com
   - Create an Email Service and a Template with fields: `user_name`,
     `user_email`, `subject`, `message`
   - Copy `.env.example` to `.env` and fill in your Service ID, Template
     ID, and Public Key
   - Restart `npm run dev` after adding the `.env` file

5. **GitHub stats** — already wired to your GitHub username
   (`Shoykat361`) via github-readme-stats. No setup needed.

## Deploy to Netlify (free)

**Option A — drag & drop**
```bash
npm run build
```
Then drag the generated `dist/` folder into https://app.netlify.com/drop

**Option B — connect your GitHub repo**
1. Push this project to a GitHub repository
2. In Netlify: "Add new site" → "Import an existing project" → pick the repo
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add your EmailJS keys under Site settings → Environment variables
   (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`,
   `VITE_EMAILJS_PUBLIC_KEY`)
6. Deploy

`netlify.toml` is already configured with the build command, publish
directory, and SPA redirect rule.

## Project structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── Shoykat_Saha_Subrata_Resume.pdf
│   └── images/projects/          ← your screenshots go here
├── src/
│   ├── components/                ← one file per section
│   ├── context/ThemeContext.jsx
│   ├── data/portfolioData.js      ← all text content lives here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── netlify.toml
└── package.json
```

To change any text on the site — bio, skills, experience, projects,
services, testimonials, certificates, education — edit
`src/data/portfolioData.js`. Nothing else needs to change.
# My-Protfolio
# My-Protfolio
