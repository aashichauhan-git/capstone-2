import React from 'react';
import './Pagination.css';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    const diff = Math.abs(i - currentPage);
    if (i === 1 || i === totalPages || diff <= 1) {
      pages.push({ type: 'page', num: i });
    } else if (diff === 2) {
      pages.push({ type: 'ellipsis', num: i });
    }
  }

  return (
    <div className="pagination">
      <button className="page-btn" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>‹</button>
      {pages.map((p, idx) =>
        p.type === 'ellipsis' ? (
          <span key={idx} style={{ color: 'var(--muted)', lineHeight: '36px' }}>…</span>
        ) : (
          <button
            key={p.num}
            className={`page-btn${p.num === currentPage ? ' active' : ''}`}
            onClick={() => onPageChange(p.num)}
          >
            {p.num}
          </button>
        )
      )}
      <button className="page-btn" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>›</button>
    </div>
  );
}
