import { useState, useEffect } from 'react';

export function useTheme() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('light', isLight);
  }, [isLight]);

  const toggleTheme = () => setIsLight(prev => !prev);

  return { isLight, toggleTheme };
}
