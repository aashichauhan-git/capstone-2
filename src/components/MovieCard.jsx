import React, { useState } from 'react';
import './MovieCard.css';

export default function MovieCard({ movie, inWatchlist, onOpenModal, onToggleWatchlist }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="card-wrap">
      <div className="movie-card" onClick={() => onOpenModal(movie.id)}>
        {movie.poster && !imgError ? (
          <img
            className="movie-poster"
            src={movie.poster}
            alt={movie.title}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="movie-poster-placeholder">
            <div className="poster-icon">🎬</div>
          </div>
        )}
        <div className="movie-info">
          <div className="movie-title">{movie.title}</div>
          <div className="movie-meta">
            <span className="movie-year">{movie.year}</span>
            <span className="movie-rating">⭐ {movie.rating}</span>
          </div>
          <span className="badge-genre">{movie.genre}</span>
        </div>
      </div>
      <button
        className="fav-btn"
        onClick={(e) => { e.stopPropagation(); onToggleWatchlist(movie.id); }}
        title={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
      >
        {inWatchlist ? '❤️' : '🤍'}
      </button>
    </div>
  );
}
