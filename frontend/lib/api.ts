export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:8000/api';

export function getAccessToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('iqs_access');
}
export function setTokens(access:string, refresh:string) {
  localStorage.setItem('iqs_access', access);
  localStorage.setItem('iqs_refresh', refresh);
}
export function clearTokens() {
  localStorage.removeItem('iqs_access');
  localStorage.removeItem('iqs_refresh');
}
export async function apiFetch<T>(path:string, options:RequestInit = {}): Promise<T> {
  const token = getAccessToken();
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) headers.set('Content-Type','application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const res = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  if (!res.ok) {
    let detail = 'Something went wrong';
    try { const data = await res.json(); detail = data.detail || JSON.stringify(data); } catch { detail = await res.text(); }
    throw new Error(detail);
  }
  if (res.headers.get('content-type')?.includes('application/json')) return res.json();
  return res as T;
}
export async function downloadFile(path:string, filename:string) {
  const token = getAccessToken();
  const res = await fetch(`${API_BASE_URL}${path}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  if (!res.ok) throw new Error('Download failed');
  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  window.URL.revokeObjectURL(url);
}
export const endpoints = {
  register:'/auth/register/', login:'/auth/login/', google:'/auth/google/', me:'/auth/me/', passwordReset:'/auth/password-reset/', passwordResetConfirm:'/auth/password-reset/confirm/',
  portfolios:'/portfolios/', investments:'/investments/', gold:'/gold/', fd:'/fixed-deposits/', rd:'/recurring-deposits/', sips:'/sips/',
  watchlist:'/watchlist/', summary:'/portfolio-summary/', feedback:'/feedback/', notifications:'/notifications/', reportsExport:'/reports/export/',
};
