import { useEffect, useState } from 'react';

type StoredTheme = 'light' | 'dark' | null;

function getSystemDark(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function readStored(): StoredTheme {
  try {
    const val = localStorage.getItem('color-scheme');
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

export function useTheme() {
  const [stored, setStored] = useState<StoredTheme>(readStored);
  const [systemDark, setSystemDark] = useState<boolean>(getSystemDark);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        setStored(readStored());
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      mq.removeEventListener('change', onChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const isDark = stored ? stored === 'dark' : systemDark;

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', stored ?? 'light dark');
    }
  }, [stored]);

  const toggleTheme = () => {
    const target: 'light' | 'dark' = isDark ? 'light' : 'dark';
    const currentSystem = getSystemDark() ? 'dark' : 'light';
    try {
      if (target === currentSystem) {
        localStorage.removeItem('color-scheme');
        setStored(null);
      } else {
        localStorage.setItem('color-scheme', target);
        setStored(target);
      }
    } catch {
      setStored(target === currentSystem ? null : target);
    }
  };

  return { isDark, toggleTheme };
}
