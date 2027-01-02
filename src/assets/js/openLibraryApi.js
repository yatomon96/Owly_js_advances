const BASE_URL = 'https://openlibrary.org';

async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

export function getBooksByCategory(category) {
  const subject = category.trim().toLowerCase().replace(/\s+/g, '_');
  return fetchJson(`${BASE_URL}/subjects/${encodeURIComponent(subject)}.json`);
}