const BASE_URL = 'https://openlibrary.org/search.json?q=';
async function fetchJson(url) {
    try{
        const response=await fetch(url)
        if (!response.ok)
        {throw new Error(`Errore di connessione`)};
        {return await response.json()};
    }
    catch (error){console.error("Errore: ", error)};
        throw error
};
export async function getBookByPrompt(promptInput) {
  
};
export async function getBookDetails(bookKey){

};