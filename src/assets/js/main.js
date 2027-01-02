import '../css/style.css';
import { getBookByPrompt } from './openLibraryApi';

document.addEventListener('DOMContentLoaded', () => {
  const resetButton = document.getElementById('reset-button');
  const promptInput = document.getElementById('prompt');
  const form = document.getElementById('form');
  const loadingDiv = document.getElementById('loading');
  const errorDiv = document.getElementById('error');
  const resultDiv = document.getElementById('result');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const prompt = promptInput.value.trim();
    errorDiv.textContent = '';
    resultDiv.replaceChildren();

    if (!prompt) {
      errorDiv.textContent = 'Please enter a genre or a book title.';
      return;
    }

    loadingDiv.hidden = false;

    try {
      const data = await getBookByPrompt(prompt);

      if (data.docs.length === 0) {
        errorDiv.textContent = 'No results found. Please try again.';
      }
    } catch (error) {
      errorDiv.textContent = 'Could not load books. Please try again.';
      console.error('Book search failed:', error);
    } finally {
      loadingDiv.hidden = true;
    }
  });

  resetButton.addEventListener('click', () => {
    promptInput.value = '';
    errorDiv.textContent = '';
    resultDiv.replaceChildren();
    promptInput.focus();
  });
});
