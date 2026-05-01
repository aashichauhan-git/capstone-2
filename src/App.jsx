import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import MovieModal from './components/MovieModal';
import Home from './pages/Home';
import Watchlist from './pages/Watchlist';
import Dashboard from './pages/Dashboard';
import { useWatchlist } from './hooks/useWatchlist';
import { useTheme } from './hooks/useTheme';
import { ALL_MOVIES } from './data/movies';
import './styles/index.css';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [modalMovieId, setModalMovieId] = useState(null);
  const [toast, setToast] = useState({ message: '', visible: false });
  const { watchlist, toggleWatchlist, isInWatchlist } = useWatchlist();
  const { isLight, toggleTheme } = useTheme();

  const showToast = useCallback((msg) => {
    setToast({ message: msg, visible: true });
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 2000);
  }, []);

  const handleToggleWatchlist = useCallback((id) => {
    const msg = toggleWatchlist(id);
    showToast(msg);
  }, [toggleWatchlist, showToast]);

  const handleOpenModal = useCallback((id) => setModalMovieId(id), []);
  const handleCloseModal = useCallback(() => setModalMovieId(null), []);

  const modalMovie = modalMovieId ? ALL_MOVIES.find(m => m.id === modalMovieId) : null;

  return (
    <>
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        isLight={isLight}
        onToggleTheme={toggleTheme}
      />

      <Toast message={toast.message} visible={toast.visible} />

      {activePage === 'home' && (
        <Home
          watchlist={watchlist}
          onToggleWatchlist={handleToggleWatchlist}
          onOpenModal={handleOpenModal}
        />
      )}
      {activePage === 'watchlist' && (
        <Watchlist
          watchlist={watchlist}
          onToggleWatchlist={handleToggleWatchlist}
          onOpenModal={handleOpenModal}
        />
      )}
      {activePage === 'dashboard' && (
        <Dashboard watchlist={watchlist} />
      )}

      {modalMovie && (
        <MovieModal
          movie={modalMovie}
          inWatchlist={isInWatchlist(modalMovie.id)}
          onClose={handleCloseModal}
          onToggleWatchlist={(id) => { handleToggleWatchlist(id); }}
        />
      )}
    </>
  );
}
