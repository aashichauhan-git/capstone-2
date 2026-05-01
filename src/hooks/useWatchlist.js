import { useState, useCallback } from 'react';

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mv_watchlist') || '[]');
    } catch {
      return [];
    }
  });

  const toggleWatchlist = useCallback((id) => {
    setWatchlist(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      localStorage.setItem('mv_watchlist', JSON.stringify(next));
      return next;
    });
    return watchlist.includes(id) ? 'Removed from Watchlist' : '❤️ Added to Watchlist!';
  }, [watchlist]);

  const isInWatchlist = useCallback((id) => watchlist.includes(id), [watchlist]);

  return { watchlist, toggleWatchlist, isInWatchlist };
}
