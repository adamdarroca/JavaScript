/**
 * Solution: Exercise 3 - Object Manipulation
 */

const book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  year: 1925,
  pages: 180
};

function describeBook(book) {
  return `"${book.title}" by ${book.author} (${book.year}) - ${book.pages} pages`;
}

function isClassic(book) {
  return book.year < 1970;
}

const library = [
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960, pages: 324 },
  { title: 'The Catcher in the Rye', author: 'J.D. Salinger', year: 1951, pages: 277 },
  { title: 'The Hunger Games', author: 'Suzanne Collins', year: 2008, pages: 374 }
];

console.log(describeBook(book));
console.log('Is classic?', isClassic(book));
console.log('Classics in library:', library.filter(isClassic).map(b => b.title));

/*
 * Output:
 * "The Great Gatsby" by F. Scott Fitzgerald (1925) - 180 pages
 * Is classic? true
 * Classics in library: ['To Kill a Mockingbird', 'The Catcher in the Rye']
 */
