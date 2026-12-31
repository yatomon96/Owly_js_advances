import '../css/style.css'

document.addeventListener('DOMContentLoaded', () => {
  const searchButton=document.getElementById(`search-button`);
  const resetButton=document.getElementById(`reset-button`);
  const promptInput=document.getElementById(`prompt`);
  const appDiv=document.getElementById(`app`);
  const form=document.getElementById(`form`);
  const loadingDiv=document.getElementById(`loading`);
  const errordiv=document.getElementById(`error`);
  const resultDiv=document.getElementById(`result`);


  resetButton.addeventListener(`click`,()=>{
    promptInput.value="";
    promptInput.focus();
  })
});