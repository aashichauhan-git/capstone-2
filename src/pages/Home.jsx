import React, { useState, useMemo, useCallback } from 'react';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';
import { ALL_MOVIES, GENRES } from '../data/movies';
import './Home.css';

const PER_PAGE = 12;

export default function Home({ watchlist, onToggleWatchlist, onOpenModal }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);
  const [debounceTimer, setDebounceTimer] = useState(null);
  const [inputValue, setInputValue] = useState('');

  const handleSearchInput = (val) => {
    setInputValue(val);
    clearTimeout(debounceTimer);
    const t = setTimeout(() => { setSearchQuery(val); setCurrentPage(1); }, 350);
    setDebounceTimer(t);
  };

  const handleSearch = () => { setSearchQuery(inputValue); setCurrentPage(1); };

  const handleGenre = (genre) => { setActiveGenre(genre); setCurrentPage(1); };

  const filteredMovies = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return ALL_MOVIES.filter(m => {
      const matchGenre = activeGenre === 'All' || m.genre === activeGenre;
      const matchSearch = !q || m.title.toLowerCase().includes(q) || m.director.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q);
      return matchGenre && matchSearch;
    });
  }, [searchQuery, activeGenre]);

  const sortedMovies = useMemo(() => {
    const copy = [...filteredMovies];
    if (sortBy === 'rating') copy.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'year') copy.sort((a, b) => b.year - a.year);
    else if (sortBy === 'title') copy.sort((a, b) => a.title.localeCompare(b.title));
    return copy;
  }, [filteredMovies, sortBy]);

  const totalPages = Math.ceil(sortedMovies.length / PER_PAGE);
  const pageMovies = sortedMovies.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const sectionTitle = searchQuery
    ? `RESULTS FOR "${searchQuery.toUpperCase()}"`
    : activeGenre !== 'All' ? `${activeGenre.toUpperCase()} MOVIES` : 'TRENDING NOW';
  const sectionBadge = searchQuery
    ? `${filteredMovies.length} found`
    : activeGenre !== 'All' ? activeGenre : 'Popular';

  return (
    <div id="page-home">
      <section className="hero-section">
        <h1 className="hero-title">MOVIE<span>VERSE</span></h1>
        <p className="hero-sub">Discover, explore &amp; track your favourite films — all in one place.</p>
        <div className="search-wrap">
          <input
            type="text"
            placeholder="Search movies, genres, years…"
            value={inputValue}
            onChange={e => handleSearchInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
          <button className="search-btn" onClick={handleSearch}>Search</button>
        </div>
      </section>

      <div className="filters-row">
        <span className="filter-label">Genre:</span>
        {GENRES.map(genre => (
          <button
            key={genre}
            className={`filter-chip${activeGenre === genre ? ' active' : ''}`}
            onClick={() => handleGenre(genre)}
          >
            {genre}
          </button>
        ))}
        <select
          className="sort-select"
          value={sortBy}
          onChange={e => { setSortBy(e.target.value); setCurrentPage(1); }}
        >
          <option value="default">Sort: Default</option>
          <option value="rating">Sort: Rating ↓</option>
          <option value="year">Sort: Year ↓</option>
          <option value="title">Sort: Title A-Z</option>
        </select>
        <span className="results-count">{sortedMovies.length} movie{sortedMovies.length !== 1 ? 's' : ''}</span>
      </div>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">{sectionTitle}</h2>
          <div className="section-line"></div>
          <span className="section-badge">{sectionBadge}</span>
        </div>
        <div className="movie-grid">
          {pageMovies.map(m => (
            <MovieCard
              key={m.id}
              movie={m}
              inWatchlist={watchlist.includes(m.id)}
              onOpenModal={onOpenModal}
              onToggleWatchlist={onToggleWatchlist}
            />
          ))}
        </div>
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={(p) => { setCurrentPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
      </section>
    </div>
  );
}
