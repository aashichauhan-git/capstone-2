import React from 'react';
import MovieCard from '../components/MovieCard';
import { ALL_MOVIES } from '../data/movies';
import './Watchlist.css';

export default function Watchlist({ watchlist, onToggleWatchlist, onOpenModal }) {
  const movies = ALL_MOVIES.filter(m => watchlist.includes(m.id));

  return (
    <div id="page-watchlist">
      <section className="section" style={{ paddingTop: 32 }}>
        <div className="section-header">
          <h2 className="section-title">MY WATCHLIST</h2>
          <div className="section-line"></div>
          <span className="section-badge">{movies.length} film{movies.length !== 1 ? 's' : ''}</span>
        </div>
        {movies.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🎬</div>
            <p>Your watchlist is empty.<br />Browse movies and hit ❤️ to save them.</p>
          </div>
        ) : (
          <div className="watchlist-grid">
            {movies.map(m => (
              <MovieCard
                key={m.id}
                movie={m}
                inWatchlist={true}
                onOpenModal={onOpenModal}
                onToggleWatchlist={onToggleWatchlist}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
