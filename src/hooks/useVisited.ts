import { useCallback, useState } from 'react';

const STORAGE_KEY = 'istanbul-sahabeleri-visited-v1';

function loadVisited(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function useVisited() {
  const [visitedIds, setVisitedIds] = useState<string[]>(loadVisited);

  const toggleVisited = useCallback((id: string) => {
    setVisitedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota / privacy mode errors
      }
      return next;
    });
  }, []);

  const isVisited = useCallback(
    (id: string) => visitedIds.includes(id),
    [visitedIds]
  );

  return { visitedIds, isVisited, toggleVisited };
}
