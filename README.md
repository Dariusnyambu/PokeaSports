# PokeaSports ⚽

**Africa's #1 Football News Platform** — a premium React + Vite web application combining football news, live scores, transfers, standings, predictions and a full contact page.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

Open **http://localhost:5173** in your browser.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky responsive navbar
│   ├── Footer.jsx          # Full footer with contact info
│   ├── NewsCard.jsx        # Reusable article card (3 variants)
│   ├── HeroSlider.jsx      # Animated breaking news slider
│   ├── LiveScoresWidget.jsx# Live scores sidebar widget
│   ├── StandingsTable.jsx  # EPL table component
│   └── UI.jsx              # BackToTop, AdBanner, SectionHeader, etc.
├── pages/
│   ├── HomePage.jsx        # Full home with all sections
│   ├── NewsDetailPage.jsx  # Article reader with sidebar
│   ├── ContactPage.jsx     # ★ Premium contact page
│   ├── OtherPages.jsx      # Transfers, LiveScores, Fixtures, Standings, Predictions, Search
│   └── NotFoundPage.jsx    # 404
├── layouts/
│   └── MainLayout.jsx      # Page wrapper with Navbar + Footer
├── data/
│   └── mockData.js         # All sample football content
└── styles/
    └── globals.css         # Tailwind + custom utilities
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#0B1220` |
| Cards | `#121A2B` |
| Accent Lime | `#A3FF12` |
| Accent Blue | `#00B7FF` |
| Text | `#FFFFFF` |
| Secondary | `#94A3B8` |
| Font Heading | Bebas Neue |
| Font Body | Inter |

---

## 📱 Pages

| Route | Page |
|-------|------|
| `/` | Home — hero slider, news, transfers, standings, predictions |
| `/news/:slug` | Article detail |
| `/transfers` | Transfer rumours tracker |
| `/live-scores` | Live & recent scores |
| `/fixtures` | Upcoming match fixtures |
| `/standings` | Full EPL table |
| `/predictions` | Match predictions |
| `/contact` | ★ Contact page |
| `/search` | Search results |
| `*` | 404 |

---

## ✉️ Contact Page Features

- **Hero** with stadium background and dark overlay
- **Contact info cards** — Phone: 0708 039 015, Email, Hours, Location
- **Contact form** with full validation, loading state, success screen
- **Social media buttons** — Facebook, Instagram, TikTok, X, YouTube
- **Google Maps placeholder** with office location UI
- **Animated FAQ** accordion with 5 categories
- **CTA strip** with call + email buttons

---

## 🛠 Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Framer Motion 11** — page transitions, scroll reveals, card animations
- **React Router DOM 6** — client-side routing
- **React Helmet Async** — SEO meta tags
- **Lucide React** — icon library

---

## 📞 Contact

- **Phone:** 0708 039 015
- **Email:** info@pokeasports.com
- **Location:** Nairobi, Kenya
