import '../css/style.css'
import { openLibrary } from './openLibraryApi';

document.addEventListener('DOMContentLoaded', () => {
  const searchButton=document.getElementById(`search-button`);
  const resetButton=document.getElementById(`reset-button`);
  const promptInput=document.getElementById(`prompt`);
  const appDiv=document.getElementById(`app`);
  const form=document.getElementById(`form`);
  const loadingDiv=document.getElementById(`loading`);
  const errorDiv=document.getElementById(`error`);
  const resultDiv=document.getElementById(`result`);

  searchButton.addEventListener(`click`,()=>{

  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    errorDiv.textContent = '';
    resultDiv.replaceChildren();
  });

  resetButton.addEventListener('click', () => {
    promptInput.value = '';
    errorDiv.textContent = '';
    resultDiv.replaceChildren();
    promptInput.focus();
  });
});