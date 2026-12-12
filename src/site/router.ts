import { useSyncExternalStore } from 'react';

/** The site is a handful of pages behind a hash router: `#/colors`, `#/docs/Button`. */
function currentPath(): string {
  const hash = window.location.hash.replace(/^#/, '');
  const path = hash.startsWith('/') ? hash : '/';
  return path.split('?')[0].replace(/\/+$/, '') || '/';
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

export function usePath(): string {
  return useSyncExternalStore(subscribe, currentPath, () => '/');
}

export function navigate(path: string): void {
  window.location.hash = path;
}
