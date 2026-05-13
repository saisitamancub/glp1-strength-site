# GLP-1 Strength & Metabolic Support

Evidence-informed educational website for adults using GLP-1 or GLP-1/GIP medications who want to preserve muscle, support cardiometabolic health, and prepare better questions for their own licensed clinician.

**Tech stack:** React 18 · Vite 5 · Tailwind CSS 3 · React Router 6

---

## Local development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Deploy to Vercel via GitHub

### Step 1 — Push to GitHub

```bash
cd glp1-site

git init
git add .
git commit -m "Initial commit"

# Create a new repo at github.com/new, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 2 — Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (GitHub login recommended).
2. Click **"Add New Project"**.
3. Click **"Import"** next to your GitHub repo.
4. Vercel auto-detects Vite. Confirm settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. Click **"Deploy"**.

Vercel builds and deploys automatically. Every push to `main` triggers a new deployment.

### Step 3 — Custom domain (optional)

In your Vercel project → **Settings → Domains** → add your custom domain and follow the DNS instructions.

---

## Placeholder links to update before launch

| Location | Placeholder | Replace with |
|---|---|---|
| `StarterGuide.jsx` | `#free-guide-download` | Email signup / ConvertKit / Beehiiv link |
| `PaidToolkit.jsx` | `#gumroad-or-stripe-link` | Gumroad or Stripe payment link |
| `Privacy.jsx` | `[placeholder — add contact email]` | Your contact email |
| `index.html` | favicon | Add `/public/favicon.ico` |

---

## Project structure

```
src/
├── components/
│   ├── Layout.jsx          # Wraps all pages with Navbar + Footer
│   ├── Navbar.jsx          # Responsive sticky nav
│   ├── Footer.jsx          # Footer with emergency strip
│   ├── CitationLink.jsx    # Inline [N] citation badges
│   └── DisclaimerBanner.jsx
├── data/
│   └── references.js       # All 13 references — update URLs here
├── pages/
│   ├── Home.jsx
│   ├── Education.jsx
│   ├── StarterGuide.jsx
│   ├── PaidToolkit.jsx
│   ├── Trackers.jsx        # Interactive local-only trackers
│   ├── About.jsx
│   ├── References.jsx
│   ├── Disclaimer.jsx
│   ├── Privacy.jsx
│   ├── Terms.jsx
│   └── articles/
│       ├── Article1.jsx    # What GLP-1 medications do
│       ├── Article2.jsx    # Muscle preservation
│       ├── Article3.jsx    # Resistance training
│       ├── Article4.jsx    # What to track
│       ├── Article5.jsx    # Cardiometabolic health
│       └── Article6.jsx    # Side effects
├── App.jsx                 # Route definitions
├── main.jsx
└── index.css               # Tailwind + custom component classes
```

---

## Medical / legal notes

- This website is educational only. It does not provide medical advice or create a physician-patient relationship.
- All medical claims include inline citations to primary sources.
- No user health data is collected or stored on any server.
- Tracker data lives only in browser in-memory state and is cleared on page refresh.
- Review `src/pages/Disclaimer.jsx` and `src/pages/Privacy.jsx` with your attorney before launch.

---

## License

Copyright © 2026. All rights reserved. Educational content may be shared for personal non-commercial use with attribution.
