import React from 'react';
import './Navbar.css';

export default function Navbar({ activePage, onNavigate, isLight, onToggleTheme }) {
  return (
    <nav className="navbar">
      <a className="nav-logo" href="#">MOVIE<span>VERSE</span></a>
      <div className="nav-tabs">
        {['home', 'watchlist', 'dashboard'].map((page, i) => (
          <button
            key={page}
            className={`nav-tab${activePage === page ? ' active' : ''}`}
            onClick={() => onNavigate(page)}
          >
            {['🏠 Home', '❤️ Watchlist', '📊 Dashboard'][i]}
          </button>
        ))}
      </div>
      <div className="nav-right">
        <span className="theme-label">{isLight ? '☀️ Light' : '🌙 Dark'}</span>
        <button
          className={`dark-toggle${isLight ? ' light-mode' : ''}`}
          onClick={onToggleTheme}
          aria-label="Toggle theme"
        />
      </div>
    </nav>
  );
}
