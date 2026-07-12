# Developer Portfolio

A modern, responsive, dark-mode-first personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

The static site is output to `dist/`, ready to deploy to Vercel, Netlify, GitHub Pages, or any static host.

## Customize it for you

Everything is written with placeholder content — swap it out before publishing:

| What | Where |
|---|---|
| Name, title, bio, roles | `src/components/Hero.jsx`, `src/components/About.jsx` |
| Skills & proficiency levels | `src/data/skills.js` |
| Projects | `src/data/projects.js` |
| Experience timeline | `src/data/experience.js` |
| Certificates | `src/data/certificates.js` |
| Social links & contact info | `src/components/Hero.jsx`, `src/components/Footer.jsx`, `src/components/Contact.jsx` |
| Colors / fonts / tokens | `tailwind.config.js`, `src/index.css` |
| Profile photo | Replace the Unsplash URL in `Hero.jsx` with your own image (e.g. drop a file in `src/assets/` and import it) |
| Resume | Add your PDF as `public/resume.pdf` — the download buttons already point to `/resume.pdf` |

### Contact form (EmailJS)

The contact form uses [EmailJS](https://www.emailjs.com/) so messages can be sent without a backend.

1. Create a free EmailJS account, an email service, and a template.
2. Open `src/components/Contact.jsx` and replace:
   ```js
   const SERVICE_ID = 'your_service_id'
   const TEMPLATE_ID = 'your_template_id'
   const PUBLIC_KEY = 'your_public_key'
   ```
   with the values from your EmailJS dashboard.

Until you configure these, submitting the form simulates a successful send so you can demo the UI — no emails are actually sent.

## Tech stack

- React 18 + Vite
- Tailwind CSS (custom design tokens: primary `#2563EB`, secondary `#06B6D4`, dark background `#0F172A`)
- Framer Motion for animations and scroll reveals
- React Icons
- EmailJS for the contact form

## Notes

- Dark mode is the default; the toggle in the navbar switches to a light theme (colors are driven by CSS variables in `src/index.css`, so light mode isn't just an afterthought).
- `prefers-reduced-motion` is respected globally.
- Images currently reference Unsplash placeholders — swap for real project screenshots and certificate images before publishing.
