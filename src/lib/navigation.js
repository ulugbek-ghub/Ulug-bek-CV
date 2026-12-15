export const ROUTE_ORDER = ['/', '/projects', '/contact', '/about'];

function normalizePath(pathname) {
  if (!pathname) return '/';
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.replace(/\/+$/, '') || '/';
  }
  return pathname;
}

export function computeIsForward(current, previous) {
  if (!previous) return true;

  const normalizedCurrent = normalizePath(current);
  const normalizedPrevious = normalizePath(previous);
  const currentIndex = ROUTE_ORDER.indexOf(normalizedCurrent);
  const prevIndex = ROUTE_ORDER.indexOf(normalizedPrevious);

  if (currentIndex !== -1 && prevIndex !== -1) {
    return currentIndex > prevIndex;
  }

  return true;
}
