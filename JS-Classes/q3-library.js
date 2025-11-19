class Book {
  constructor(title, author, isbn, isIssued = false) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.isIssued = isIssued;
  }

  issueBook() {
    if (this.isIssued) return false;
    this.isIssued = true;
    return true;
  }

  returnBook() {
    if (!this.isIssued) return false;
    this.isIssued = false;
    return true;
  }
}

const books = [
  new Book("The Pragmatic Programmer", "Hunt & Thomas", "9780135957059"),
  new Book("Clean Code", "Robert C. Martin", "9780132350884"),
  new Book("JavaScript: The Good Parts", "Douglas Crockford", "9780596517748"),
  new Book("You Don't Know JS", "Kyle Simpson", "9781491904244"),
  new Book("Design Patterns", "Gamma et al.", "9780201633610", true)
];

const getAvailableBooks = () => books.filter(book => !book.isIssued);

const issueBookByIsbn = isbn => {
  const book = books.find(entry => entry.isbn === isbn);
  if (!book) return { success: false, message: "Book not found." };
  if (!book.issueBook()) return { success: false, message: "Book is already issued." };
  return { success: true, message: `Issued: ${book.title}` };
};

const logAvailableBooks = () => {
  const available = getAvailableBooks();
  if (!available.length) {
    console.log("No books available.");
    return;
  }
  available.forEach(book => {
    console.log(`${book.title} by ${book.author} | ISBN: ${book.isbn}`);
  });
};

logAvailableBooks();

window.issueBookByIsbn = issueBookByIsbn;
window.logAvailableBooks = logAvailableBooks;
