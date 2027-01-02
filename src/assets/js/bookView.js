export function displayBookList(books){
  const resultDiv = document.getElementById('result');
  const booklist=document.createElement(`div`);
  booklist.classList.add(`book-list`);
  books.forEach((book) => {
    const card=document.createElement(`article`);
    card.className=`book-article`;

    const booktitle=document.createElement(`h3`);
    booktitle.textContent=book.title;

    const bookauthor=document.createElement(`p`);
    bookauthor.textContent =
    book.authors?.map((author) => author.name).join(', ') || 'Unknown author';

    const btnViewMore=document.createElement(`button`);
    btnViewMore.type=`button`;
    btnViewMore.className=`btn-viewMore`;
    btnViewMore.textContent=`More details`;
    btnViewMore.addEventListener(`click`,displayBookDetails(book));
    
    card.append(booktitle,bookauthor,btnViewMore);
    booklist.appendChild(card);
  });
resultDiv.replaceChildren(booklist);
};

function displayBookDetails(book) {
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = `
  <div class="book-details">
  <h3>${book.title}</h3>
  <p><strong>Author:</strong> ${book.author}</p>
  <p><strong>Genre:</strong> ${book.genre}</p>
  <p><strong>Published:</strong> ${book.published}</p>
  <p><strong>Description:</strong> ${book.description}</p>
  </div>
  `;
}