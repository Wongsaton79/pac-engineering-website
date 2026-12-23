import { useState, useEffect, useCallback } from 'react';

export interface RouteState {
  path: string;
  segments: string[];
}

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const clean = raw.startsWith('/') ? raw : `/${raw}`;
  const trimmed = clean.length > 1 && clean.endsWith('/') ? clean.slice(0, -1) : clean;
  const segments = trimmed.split('/').filter(Boolean);
  return { path: trimmed, segments };
}

export function useHashRouter() {
  const [route, setRoute] = useState<RouteState>(() => parseHash());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((targetPath: string) => {
    const normalized = targetPath.startsWith('/') ? targetPath : `/${targetPath}`;
    if (window.location.hash === `#${normalized}`) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = `#${normalized}`;
  }, []);

  return { route, navigate };
}
