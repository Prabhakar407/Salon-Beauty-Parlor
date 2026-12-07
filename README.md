# Lumière Atelier — Unisex Salon & Beauty Parlor

A responsive React + Vite + Tailwind CSS web application for **Lumière Atelier**, a unisex salon, men's grooming lounge, and botanical beauty parlor.

## Tech Stack
- **React 18** (`react`, `react-dom`, `react-router-dom`)
- **Tailwind CSS v3** (`tailwindcss`, `postcss`, `autoprefixer`)
- **Framer Motion** (`framer-motion`)
- **Lucide React** (`lucide-react`)
- **Vite** (`vite`)

## Project Structure

```text
├── docs/
│   └── references/              # UI/layout design reference screenshots
├── public/
│   └── images/                  # Static served salon photography
│       └── services/            # Service-specific images
├── src/
│   ├── components/
│   │   ├── common/              # Shared UI & motion wrappers
│   │   │   ├── PageTransition.jsx
│   │   │   └── SalonArtwork.jsx
│   │   ├── layout/              # Global chrome (header & footer)
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   └── sections/            # Reusable editorial sections
│   │       ├── OurStorySection.jsx
│   │       └── WhyChooseUsSection.jsx
│   ├── data/
│   │   └── salonData.js         # Navigation, services, packages, stylists, gallery, FAQs
│   ├── pages/                   # Dedicated route pages
│   │   ├── AboutPage.jsx
│   │   ├── BeforeAfterPage.jsx
│   │   ├── BookingPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── GalleryPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── PackagesPage.jsx
│   │   ├── ServicesPage.jsx
│   │   └── WhyChooseUsPage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Scripts
```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle into dist/
npm run preview  # Preview production build
```
