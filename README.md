# Krishna Sai Portfolio

A personal portfolio website built with React, Vite, and Framer Motion. It includes sections for projects, skills, certificates, blog posts, resume, about, and contact.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Contact form configuration

The contact form uses EmailJS. Add the required `VITE_EMAILJS_*` values to a local `.env` file. The `.env` file is ignored by Git and should not be committed. Values prefixed with `VITE_` are included in browser code, so only use EmailJS credentials intended for public client-side use.
