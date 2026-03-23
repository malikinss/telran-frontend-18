// ./src/models/Library.js

import Book from "./Book.js";
import ErrorHandler from "../utils/ErrorHandler.js";

/**
 * Represents a library containing a collection of books.
 */
class Library {
	constructor() {
		/**
		 * Internal storage of books indexed by ISBN.
		 * Provides O(1) access instead of O(n).
		 * @type {Map<string, Book>}
		 * @private
		 */
		this._books = new Map();
	}

	/**
	 * Adds a book to the library.
	 *
	 * @param {Book} book - The book instance to add.
	 * @return {boolean} True if added, false if ISBN already exists.
	 * @throws {TypeError} If the argument is not a Book instance.
	 */
	addBook(book) {
		if (!(book instanceof Book)) {
			throw new TypeError("Only instances of Book can be added.");
		}

		if (this.hasBook(book.isbn)) {
			ErrorHandler.alertAndThrow(
				`Book with ISBN ${book.isbn} already exists.`,
				Error,
			);
		}

		this._books.set(book.isbn, book);
		return true;
	}

	/**
	 * Checks if a book with the given ISBN exists.
	 *
	 * @param {string} isbn - ISBN to check.
	 * @return {boolean}
	 */
	hasBook(isbn) {
		return this._books.has(isbn);
	}

	/**
	 * Removes a book by ISBN.
	 *
	 * @param {string} isbn - ISBN of the book to remove.
	 * @return {boolean} True if removed, false if not found.
	 */
	removeBook(isbn) {
		return this._books.delete(isbn);
	}

	/**
	 * Finds a book by ISBN.
	 *
	 * @param {string} isbn - ISBN of the book to find.
	 * @return {Book|null}
	 */
	findBook(isbn) {
		return this._books.get(isbn) || null;
	}

	/**
	 * Returns all books in the library.
	 *
	 * @return {Book[]} Array of books.
	 */
	getAllBooks() {
		return Array.from(this._books.values());
	}

	/**
	 * Returns total number of books.
	 *
	 * @return {number}
	 */
	size() {
		return this._books.size;
	}

	/**
	 * Checks if the library is empty.
	 *
	 * @return {boolean}
	 */
	isEmpty() {
		return this.size() === 0;
	}

	/**
	 * Clears all books from the library.
	 */
	clear() {
		this._books.clear();
	}

	/**
	 * Returns statistics about book publication years.
	 *
	 * @return {{avg: number, min: number, max: number} | null}
	 */
	getStats() {
		if (this.isEmpty()) return null;

		const years = Array.from(this._books.values(), (b) => b.year);

		const sum = years.reduce((acc, y) => acc + y, 0);
		const avg = Math.round(sum / years.length);

		const min = Math.min(...years);
		const max = Math.max(...years);

		return { avg, min, max };
	}
}

export default Library;
