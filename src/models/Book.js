// ./src/models/Book.js

import ErrorHandler from "../utils/ErrorHandler.js";

/**
 * Represents a book entity in a library.
 */
class Book {
	/**
	 * Creates a new Book instance.
	 *
	 * @param {string} isbn - Unique identifier of the book.
	 * @param {string} title - Title of the book.
	 * @param {string} author - Author of the book.
	 * @param {number|string} year - Year of publishing.
	 * @throws {TypeError} If any required field is invalid.
	 */
	constructor(isbn, title, author, year) {
		const validated = Book._validate({ isbn, title, author, year });

		this.isbn = validated.isbn;
		this.title = validated.title;
		this.author = validated.author;
		this.year = validated.year;

		Object.freeze(this);
	}

	/**
	 * Returns a human-readable string representation of the book.
	 *
	 * @return {string} Formatted string.
	 */
	toString() {
		return `${this.title} by ${this.author} (${this.year}) [ISBN: ${this.isbn}]`;
	}

	/**
	 * Validates and normalizes book data.
	 *
	 * @param {{isbn: string, title: string, author: string, year: number|string}} data
	 * @return {{isbn: string, title: string, author: string, year: number}}
	 * @throws {TypeError} If validation fails.
	 * @private
	 */
	static _validate({ isbn, title, author, year }) {
		if (typeof isbn !== "string" || !isbn.trim()) {
			ErrorHandler.alertAndThrow(
				"ISBN must be a non-empty string.",
				TypeError,
			);
		}

		if (typeof title !== "string" || !title.trim()) {
			ErrorHandler.alertAndThrow(
				"Title must be a non-empty string.",
				TypeError,
			);
		}

		if (typeof author !== "string" || !author.trim()) {
			ErrorHandler.alertAndThrow(
				"Author must be a non-empty string.",
				TypeError,
			);
		}

		const parsedYear = Number(year);
		if (!Number.isInteger(parsedYear) || parsedYear <= 0) {
			ErrorHandler.alertAndThrow(
				"Year must be a positive integer.",
				TypeError,
			);
		}

		return {
			isbn: isbn.trim(),
			title: title.trim(),
			author: author.trim(),
			year: parsedYear,
		};
	}

	/**
	 * Creates a Book instance from a plain object.
	 *
	 * @param {{isbn: string, title: string, author: string, year: number|string}} obj
	 * @return {Book}
	 */
	static fromObject(obj) {
		if (!obj || typeof obj !== "object") {
			ErrorHandler.alertAndThrow("Invalid object provided.", TypeError);
		}

		return new Book(obj.isbn, obj.title, obj.author, obj.year);
	}

	/**
	 * Compares two books by ISBN.
	 *
	 * @param {Book} other
	 * @return {boolean}
	 */
	equals(other) {
		return other instanceof Book && this.isbn === other.isbn;
	}
}

export default Book;
