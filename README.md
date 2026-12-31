# Shakib Munshi — Portfolio Website

A responsive React + Vite + Tailwind CSS personal portfolio for **Shakib Munshi** (Data Analyst & BI Developer).

## Folder Structure

```text
my-portfolio/
├── public/
│   ├── images/          # Dashboard preview images (Blinkit, Walmart, PhonePe, E-commerce)
│   ├── icons/           # Favicon SVG
│   └── assets/          # Static public assets folder
├── src/
│   ├── assets/          # Portfolio data & project/certification metadata (data.js)
│   ├── components/      # Modular UI sections, modals, custom cursor & scroll-to-top
│   ├── pages/           # Home page composing all sections & interactions
│   ├── styles/          # Tailwind CSS + custom animations & GPU mobile styles
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository on [Vercel](https://vercel.com/new).
3. Vercel auto-detects **Vite** (`npm run build` → `dist/`) via `vercel.json`.
4. Click **Deploy**.

## Customization

- Update personal links, email, portrait URL, projects, and certifications in `src/assets/data.js`.
- Replace dashboard preview images inside `public/images/`.
- Social links (WhatsApp, GitHub, Upwork, Fiverr) can be updated directly in `src/components/Contact.jsx` and `src/components/Modals.jsx`.
