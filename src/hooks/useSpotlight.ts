// src/hooks/useSpotlight.ts
import { useCallback, type MouseEvent } from 'react';

export function useSpotlight<T extends HTMLElement>() {
  const onMouseMove = useCallback((e: MouseEvent<T>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  }, []);

  return { onMouseMove };
}
