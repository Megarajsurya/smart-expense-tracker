const STORAGE_KEY = 'smart-expense-tracker-browser-key';

function getTrackerKey() {
  let key = localStorage.getItem(STORAGE_KEY);
  if (!key || !/^[a-f0-9]{64}$/i.test(key)) {
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    key = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(STORAGE_KEY, key);
  }
  return key;
}

export async function request(path, options = {}) {
  const base = (import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000' : '')).replace(/\/$/, '');
  if (!base) throw new Error('API URL is not configured.');
  let response;
  try {
    response = await fetch(base + path, {
      ...options,
      headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), 'X-Tracker-Key': getTrackerKey() },
    });
  } catch {
    throw new Error('Unable to reach the backend. It may be waking up; please retry shortly.');
  }
  let data;
  try { data = await response.json(); } catch { throw new Error('Backend is not ready. Please try again shortly.'); }
  if (!response.ok || data.success === false) throw new Error(data.message || 'Request failed.');
  return data;
}
