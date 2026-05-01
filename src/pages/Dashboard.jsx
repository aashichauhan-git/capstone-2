import React, { useMemo } from 'react';
import { ALL_MOVIES } from '../data/movies';
import './Dashboard.css';

function BarChart({ items, colorClass }) {
  const max = Math.max(...items.map(i => i.count));
  return (
    <div className="bar-chart">
      {items.map(({ label, count }) => (
        <div key={label} className="bar-item">
          <span className="bar-label">{label}</span>
          <div className="bar-track">
            <div className={`bar-fill${colorClass ? ' ' + colorClass : ''}`} style={{ width: `${(count / max * 100).toFixed(0)}%` }} />
          </div>
          <span className="bar-count">{count}</span>
        </div>
      ))}
    </div>
  );
}

export default function Dashboard({ watchlist }) {
  const stats = useMemo(() => {
    const total = ALL_MOVIES.length;
    const avgRating = (ALL_MOVIES.reduce((a, m) => a + m.rating, 0) / total).toFixed(1);
    const topRated = ALL_MOVIES.reduce((a, m) => m.rating > a.rating ? m : a);
    const genreCounts = {};
    ALL_MOVIES.forEach(m => { genreCounts[m.genre] = (genreCounts[m.genre] || 0) + 1; });
    const sortedGenres = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]).map(([label, count]) => ({ label, count }));
    const dirCounts = {};
    ALL_MOVIES.forEach(m => { dirCounts[m.director] = (dirCounts[m.director] || 0) + 1; });
    const topDirs = Object.entries(dirCounts).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([label, count]) => ({
      label: label.length > 18 ? label.split(' ').pop() : label, count
    }));
    const decadeCounts = {};
    ALL_MOVIES.forEach(m => { const d = Math.floor(m.year / 10) * 10; decadeCounts[d] = (decadeCounts[d] || 0) + 1; });
    const sortedDecades = Object.entries(decadeCounts).sort((a, b) => a[0] - b[0]).map(([d, count]) => ({ label: d + 's', count }));
    return { total, avgRating, topRated, sortedGenres, topDirs, sortedDecades };
  }, []);

  return (
    <div id="page-dashboard">
      <section className="section" style={{ paddingTop: 32 }}>
        <div className="section-header">
          <h2 className="section-title">ANALYTICS DASHBOARD</h2>
          <div className="section-line"></div>
        </div>
        <div className="dashboard-grid">
          <div className="dash-card">
            <div className="dash-card-title">Total Movies</div>
            <div className="dash-card-val">{stats.total}</div>
            <div className="dash-card-sub">In the database</div>
          </div>
          <div className="dash-card">
            <div className="dash-card-title">Avg. IMDb Rating</div>
            <div className="dash-card-val">{stats.avgRating}</div>
            <div className="dash-card-sub">⭐ Across all genres</div>
          </div>
          <div className="dash-card">
            <div className="dash-card-title">My Watchlist</div>
            <div className="dash-card-val">{watchlist.length}</div>
            <div className="dash-card-sub">❤️ Saved films</div>
          </div>
          <div className="dash-card">
            <div className="dash-card-title">Highest Rated</div>
            <div className="dash-card-val" style={{ fontSize: '1.2rem', lineHeight: 1.3 }}>{stats.topRated.title}</div>
            <div className="dash-card-sub">⭐ {stats.topRated.rating} — {stats.topRated.year}</div>
          </div>
          <div className="dash-card" style={{ gridColumn: 'span 2' }}>
            <div className="dash-card-title">Movies by Genre</div>
            <BarChart items={stats.sortedGenres} />
          </div>
          <div className="dash-card">
            <div className="dash-card-title">Top Directors</div>
            <BarChart items={stats.topDirs} colorClass="gold" />
          </div>
          <div className="dash-card">
            <div className="dash-card-title">Movies by Decade</div>
            <BarChart items={stats.sortedDecades} colorClass="blue" />
          </div>
        </div>
      </section>
    </div>
  );
}
