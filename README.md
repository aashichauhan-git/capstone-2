# 🎬 MovieVerse – React Edition

A fully converted React application from the original HTML/CSS/JS capstone project.

## 📁 Project Structure

```
movieverse/
├── index.html                  # Vite HTML entry
├── vite.config.js              # Vite configuration
├── package.json
└── src/
    ├── main.jsx                # React DOM entry point
    ├── App.jsx                 # Root component (routing, state)
    ├── data/
    │   └── movies.js           # All 50 movie records + genre list
    ├── hooks/
    │   ├── useWatchlist.js     # Watchlist state + localStorage
    │   └── useTheme.js         # Light/dark theme toggle
    ├── components/
    │   ├── Navbar.jsx / .css   # Sticky navigation bar
    │   ├── MovieCard.jsx / .css# Individual movie card
    │   ├── MovieModal.jsx / .css# Detail modal popup
    │   ├── Toast.jsx / .css    # Notification toast
    │   └── Pagination.jsx / .css# Page navigation
    ├── pages/
    │   ├── Home.jsx / .css     # Browse + search + filter
    │   ├── Watchlist.jsx / .css# Saved movies page
    │   └── Dashboard.jsx / .css# Analytics with bar charts
    └── styles/
        └── index.css           # Global CSS variables + reset
```

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## ✨ Features

- 🔍 Real-time search with debounce
- 🎭 Genre filtering
- 📊 Sort by rating, year, or title
- ❤️ Watchlist with localStorage persistence
- 🌙 Dark / ☀️ Light theme toggle
- 📈 Analytics dashboard with bar charts
- 🎬 Movie detail modal
- 📄 Pagination (12 per page)
- 📱 Responsive design

## 🛠 Tech Stack

- **React 18** (Hooks-based, no class components)
- **Vite** (build tool)
- **CSS Modules** (per-component CSS files)
- **localStorage** (watchlist persistence)
