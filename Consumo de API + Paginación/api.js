

const API_BASE = 'https://pokeapi.co/api/v2';

const CORS_PROXIES = [
  url => `https://corsproxy.io/?${encodeURIComponent(url)}`,
  url => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  url => url, // petición directa
];

let workingProxyIdx = 2;

async function fetchWithProxy(url, idx) {
  const proxiedUrl = CORS_PROXIES[idx](url);
  const response = await fetch(proxiedUrl);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function fetchWithFallback(url) {
  try {
    return await fetchWithProxy(url, workingProxyIdx);
  } catch (_) {}

  for (let i = 0; i < CORS_PROXIES.length; i++) {
    if (i === workingProxyIdx) continue;
    try {
      const data = await fetchWithProxy(url, i);
      workingProxyIdx = i;
      return data;
    } catch (e) {
      if (i === CORS_PROXIES.length - 1) throw e;
    }
  }
}

async function fetchPage(page, limit) {
  const offset = (page - 1) * limit;
  const url = `${API_BASE}/pokemon?limit=${limit}&offset=${offset}`;
  return fetchWithFallback(url);
}

async function fetchPokemonDetail(url) {
  return fetchWithFallback(url);
}