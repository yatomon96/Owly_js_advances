import '../css/style.css'
import { getBookByPrompt,getBookDetails } from './openLibraryApi';

document.addEventListener('DOMContentLoaded', () => {
  const searchButton=document.getElementById(`search-button`);
  const resetButton=document.getElementById(`reset-button`);
  const promptInput=document.getElementById(`prompt`);
  const appDiv=document.getElementById(`app`);
  const form=document.getElementById(`form`);
  const loadingDiv=document.getElementById(`loading`);
  const errorDiv=document.getElementById(`error`);
  const resultDiv=document.getElementById(`result`);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    switch(promptInput.value.trim()){
      case"":{
        errorDiv.textContent="Please enter a genre or a a book title.";
        setTimeout(()=>{
        errorDiv.textContent=""},500)
        break;
      };
      default:{
        loadingDiv.display="block";
        getBookByPrompt(promptInput.value)
        .then((data)=>{
          loadingDiv.display="none";
        })
      };
    };
    resultDiv.replaceChildren();
  });

  resetButton.addEventListener('click', () => {
    promptInput.value = '';
    errorDiv.textContent = '';
    resultDiv.replaceChildren();
    promptInput.focus();
  });
});
