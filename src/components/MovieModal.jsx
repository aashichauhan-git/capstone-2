import React, { useEffect, useState } from 'react';
import './MovieModal.css';

export default function MovieModal({ movie, inWatchlist, onClose, onToggleWatchlist }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    document.body.style.overflow = movie ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [movie]);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal modal-relative">
        <button className="close-btn" onClick={onClose}>✕</button>
        {movie.poster && !imgError ? (
          <img className="modal-hero" src={movie.poster} alt={movie.title} onError={() => setImgError(true)} />
        ) : (
          <div className="modal-hero-placeholder">🎬</div>
        )}
        <div className="modal-body">
          <h2 className="modal-title">{movie.title}</h2>
          <div className="modal-badges">
            <span className="badge badge-red">{movie.genre}</span>
            <span className="badge badge-gold">⭐ {movie.rating}</span>
            <span className="badge badge-gray">{movie.year}</span>
            <span className="badge badge-gray">🕐 {movie.runtime}</span>
          </div>
          <p className="modal-overview">{movie.overview}</p>
          <div className="modal-stats">
            <div className="stat-box">
              <div className="stat-val">{movie.rating}</div>
              <div className="stat-key">IMDb Rating</div>
            </div>
            <div className="stat-box">
              <div className="stat-val">{movie.votes}</div>
              <div className="stat-key">Total Votes</div>
            </div>
            <div className="stat-box">
              <div className="stat-val">{movie.year}</div>
              <div className="stat-key">Release Year</div>
            </div>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: 6 }}>
            🎬 <b style={{ color: 'var(--text)' }}>Director:</b> {movie.director}
          </p>
          <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: 20 }}>
            🎭 <b style={{ color: 'var(--text)' }}>Cast:</b> {movie.cast}
          </p>
          <div className="modal-actions">
            <button className="btn btn-primary" onClick={() => onToggleWatchlist(movie.id)}>
              {inWatchlist ? '❤️ Remove from Watchlist' : '🤍 Add to Watchlist'}
            </button>
            <button className="btn btn-outline" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}
