// ./src/view/LibraryView.js

import Book from "../models/Book.js";
import Library from "../models/Library.js";
import HTMLHandler from "../utils/HTMLHandler.js";

const MESSAGES = {
	size: "Total books in library:",
	list: "List of the books:",
	avgY: "Average Year:",
	minY: "Min Year:",
	maxY: "Max Year:",
};

/**
 * Handles rendering and interaction of the Library UI.
 */
class LibraryView {
	constructor() {
		this.libraryDataContainer = HTMLHandler.getElementById("libraryData");
		this.libraryStatsContainer =
			HTMLHandler.getElementById("libraryStats");

		this.library = new Library();
		this.inputIds = ["isbn", "title", "author", "year"];
		this.addButton = HTMLHandler.getElementById("addBook");

		this._bindEvents();
		this.render();
	}

	/**
	 * Binds UI event listeners.
	 * @private
	 */
	_bindEvents() {
		if (!this.addButton) {
			throw new Error("Add button not found.");
		}

		if (!this.libraryDataContainer) {
			throw new Error("Library data container not found.");
		}

		this.addButton.addEventListener(
			"click",
			this._handleAddBook.bind(this),
		);

		this.libraryDataContainer.addEventListener("click", (event) =>
			this._handleDeleteClick(event),
		);
	}

	/**
	 * Handles delete button clicks using event delegation.
	 *
	 * @param {MouseEvent} event
	 * @private
	 */
	_handleDeleteClick(event) {
		const target = event.target;

		if (target instanceof HTMLButtonElement && target.dataset.isbn) {
			this.library.removeBook(target.dataset.isbn);
			this._updateView();
		}
	}

	/**
	 * Handles adding a new book.
	 * @private
	 */
	_handleAddBook() {
		const data = HTMLHandler.getFormInput(this.inputIds);

		try {
			const book = Book.fromObject(data);
			const isAdded = this.library.addBook(book);

			if (isAdded) {
				this._updateView();
				HTMLHandler.clearForm(this.inputIds);
			}
		} catch (e) {
			if (e instanceof Error) console.warn(e.message);
		}
	}

	// ---------- RENDER ----------

	/** Initial render of the library view. */
	render() {
		this._updateView();
	}

	/**
	 * Updates entire library view including data and statistics.
	 * @private
	 */
	_updateView() {
		if (this.library.isEmpty()) {
			HTMLHandler.clearContainer(this.libraryDataContainer);
			HTMLHandler.clearContainer(this.libraryStatsContainer);
			return;
		}

		this._renderLibraryData();
		this._renderStats();
	}

	/**
	 * Renders library data section.
	 * @private
	 */
	_renderLibraryData() {
		HTMLHandler.clearContainer(this.libraryDataContainer);
		this._renderInfo();
		this._renderLibrary();
	}

	/** Renders library info like total books and list header. @private */
	_renderInfo() {
		const items = [
			`${MESSAGES.size} ${this.library.size()}`,
			MESSAGES.list,
		];

		HTMLHandler.addParagraphs(items, this.libraryDataContainer);
	}

	/** Renders all books in the library. @private */
	_renderLibrary() {
		const books = this.library.getAllBooks();
		if (books.length > 0) {
			books.forEach((book) => this._addBookToList(book));
		}
	}

	/**
	 * Adds a single book to the list, creating OL if needed.
	 * @param {Book} book
	 * @private
	 */
	_addBookToList(book) {
		let libraryList = HTMLHandler.findElement(
			this.libraryDataContainer,
			"ol",
		);
		if (!libraryList) {
			libraryList = HTMLHandler.createNode("ol");
			HTMLHandler.append(this.libraryDataContainer, libraryList);
		}
		HTMLHandler.append(libraryList, this._renderBookRecord(book));
	}

	/**
	 * Renders statistics section.
	 * @private
	 */
	_renderStats() {
		HTMLHandler.clearContainer(this.libraryStatsContainer);
		const stats = this.library.getStats();

		const titles = [
			`${MESSAGES.avgY} ${stats.avg}`,
			`${MESSAGES.minY} ${stats.min}`,
			`${MESSAGES.maxY} ${stats.max}`,
		];

		HTMLHandler.addParagraphs(titles, this.libraryStatsContainer);
	}

	/**
	 * Renders a single book as a list item with a delete button.
	 *
	 * @param {Book} book
	 * @return {HTMLLIElement}
	 * @private
	 */
	_renderBookRecord(book) {
		const bookRecord = HTMLHandler.createNode("li", book.toString());
		const deleteBtn = HTMLHandler.createButton("Delete");
		deleteBtn.dataset.isbn = book.isbn;
		HTMLHandler.append(bookRecord, deleteBtn);
		return bookRecord;
	}
}

export default LibraryView;
