const baseUrl = 'https://openlibrary.org';
const searchUrl = `${baseUrl}/search.json`;

async function fetchJson(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Connection error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Errore:', error);
    throw error;
  }
}

export async function getBookByPrompt(promptInput) {
  const url = `${searchUrl}?q=${encodeURIComponent(promptInput)}`;
  return fetchJson(url);
}

export async function getBookDetails(bookKey) {
  const url = `${baseUrl}${bookKey}.json`;
  return fetchJson(url);
}