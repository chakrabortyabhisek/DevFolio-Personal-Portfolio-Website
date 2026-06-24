# Abhisek Chakraborty — Portfolio

A modern, animated personal portfolio built with **React + Vite**. Includes
dark/light mode, scroll-triggered animations, and a content layer that's
separate from the design — so you can update your info without touching any
component code.

## 1. Run it in VS Code

1. Open this folder (`ac-portfolio`) in VS Code.
2. Open a terminal in VS Code: `Terminal → New Terminal`.
3. Install dependencies (only needed once):
   ```bash
   npm install
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Click the `http://localhost:5173` link that appears in the terminal —
   the site will hot-reload as you edit files.

To build a production-ready version (for deploying to Vercel, Netlify, etc.):
```bash
npm run build
```
This creates a `dist/` folder with the final static site. Preview it locally with:
```bash
npm run preview
```

## 2. Edit your content (no design knowledge needed)

Almost everything text-based lives in **`src/data/resumeData.js`**:
- `profile` — name, title, summary, location, email, social links, resume file path
- `metrics` — the 4 highlight stats in the band under the hero
- `experience` — your work history timeline
- `skillGroups` — skill category cards
- `projects` — project cards, including GitHub/live links
- `education` — degree cards

Just edit the values in that one file and save — the whole site updates.

## 3. Swap the profile photo

Replace `src/assets/profile.png` with your own image (same filename, or update
the import path in `src/components/Hero.jsx`). A square image works best since
it's cropped into a circle automatically.

## 4. Swap the résumé PDF

The "Resume" button in the navbar downloads `public/Abhisek_Chakraborty_CV.pdf`.
Replace that file with an updated version any time — the filename can stay the
same, or you can rename it and update `profile.links.resume` in `resumeData.js`.

## 5. Customize colors & fonts

Open `src/index.css` and look at the `:root` and `[data-theme='light']` blocks
at the top — every color in the site is a CSS variable defined there, so you
can retheme the whole site by changing a handful of hex values. Fonts are
loaded via Google Fonts in `index.html` (Space Grotesk, Inter, JetBrains Mono).

## Project structure

```
ac-portfolio/
├── public/
│   ├── Abhisek_Chakraborty_CV.pdf   ← downloadable resume
│   └── favicon.svg
└── src/
    ├── assets/profile.png            ← profile photo
    ├── data/resumeData.js            ← all editable content
    ├── context/ThemeContext.jsx      ← dark/light mode logic
    ├── components/                   ← Navbar, Hero, Experience, Skills, Projects, Education, Footer
    ├── App.jsx
    ├── main.jsx
    └── index.css                     ← design tokens + all styles
```

## Deploying

This is a static site after `npm run build` — drag the `dist/` folder into
[Netlify Drop](https://app.netlify.com/drop), or connect the repo to
[Vercel](https://vercel.com/new) / Netlify for automatic deploys.
