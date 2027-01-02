export function displayBookDetails(book) {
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
export function displayBookList(books){
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = '<ul class="book-list">';
  books.forEach(book => {
    const listItem = document.createElement('li');
    listItem.textContent = book.title;
    listItem.classList.add(`book-item`);
    listItem.addEventListener('click', () => displayBookDetails(book));
    resultDiv.querySelector('.book-list').appendChild(listItem);
  });
}