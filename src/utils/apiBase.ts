/**
 * Dynamic API Base URL resolver.
 * - Same-domain mode: returns '' (so calls like /api/... work directly on the same domain / Vercel).
 * - Separated Backend mode: returns the remote backend URL (e.g. https://c-guru-api.onrender.com).
 */
export function getApiBaseUrl(): string {
  if (typeof window !== 'undefined') {
    // 1. Check custom configured backend URL in localStorage
    const saved = localStorage.getItem('cguru_backend_api_url');
    if (saved && saved.trim()) {
      return saved.trim().replace(/\/+$/, '');
    }
  }

  // 2. Check Vite environment variable
  const envUrl = (import.meta as any).env?.VITE_BACKEND_API_URL;
  if (envUrl && typeof envUrl === 'string' && envUrl.trim()) {
    return envUrl.trim().replace(/\/+$/, '');
  }

  // 3. Default: relative path (same host)
  return '';
}

export function buildApiUrl(path: string): string {
  const base = getApiBaseUrl();
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
