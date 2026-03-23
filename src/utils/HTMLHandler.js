// ./src/utils/HTMLHandler.js

/**
 * Utility class for working with DOM elements.
 */
class HTMLHandler {
	/**
	 * Creates a DOM node with optional text content.
	 *
	 * @param {string} tag - HTML tag name.
	 * @param {string} [content] - Text content.
	 * @return {HTMLElement}
	 */
	static createNode(tag, content) {
		const node = document.createElement(tag);

		if (content !== undefined) {
			node.textContent = String(content);
		}

		return node;
	}

	/**
	 * Clears all children of a container.
	 *
	 * @param {HTMLElement} container
	 */
	static clearContainer(container) {
		if (!(container instanceof HTMLElement)) {
			throw new TypeError("Container must be a valid HTMLElement.");
		}
		container.innerHTML = "";
	}

	/**
	 * Appends a child node to a container.
	 *
	 * @param {HTMLElement} container
	 * @param {Node} child
	 */
	static append(container, child) {
		container.appendChild(child);
	}

	/**
	 * Creates a button with a click handler.
	 *
	 * @param {string} text - Button text.
	 * @param {(event: MouseEvent) => void} action - Click handler.
	 * @return {HTMLButtonElement}
	 */
	static createButton(text, action) {
		const btn = document.createElement("button");
		btn.textContent = text;

		if (typeof action === "function") {
			btn.addEventListener("click", action);
		}

		return btn;
	}

	/**
	 * Returns input element value by ID.
	 *
	 * @param {string} id
	 * @return {string}
	 * @throws {Error} If element is not found.
	 */
	static getInput(id) {
		const input = document.getElementById(id);

		if (!(input instanceof HTMLInputElement)) {
			throw new Error(`Input element with id '${id}' not found.`);
		}

		return input.value.trim();
	}

	/**
	 * Collects form data by input IDs.
	 *
	 * @param {string[]} inputIds
	 * @return {Record<string, string>}
	 */
	static getFormInput(inputIds) {
		return inputIds.reduce((acc, id) => {
			acc[id] = HTMLHandler.getInput(id);
			return acc;
		}, {});
	}

	/**
	 * Clears a single input field.
	 *
	 * @param {string} id
	 */
	static clearInput(id) {
		const input = document.getElementById(id);

		if (input instanceof HTMLInputElement) {
			input.value = "";
		}
	}

	/**
	 * Clears multiple input fields.
	 *
	 * @param {string[]} inputIds
	 */
	static clearForm(inputIds) {
		inputIds.forEach((id) => HTMLHandler.clearInput(id));
	}

	/**
	 * Appends multiple paragraphs to a container.
	 *
	 * @param {string[]} items
	 * @param {HTMLElement} container
	 */
	static addParagraphs(items, container) {
		items.forEach((item) => {
			const node = HTMLHandler.createNode("p", item);
			HTMLHandler.append(container, node);
		});
	}

	/**
	 * Finds a single element inside a container.
	 *
	 * @param {ParentNode} container
	 * @param {string} selector
	 * @return {Element|null}
	 */
	static findElement(container, selector) {
		return container.querySelector(selector);
	}

	/**
	 * Finds multiple elements inside a container.
	 *
	 * @param {ParentNode} container
	 * @param {string} selector
	 * @return {NodeListOf<Element>}
	 */
	static findElements(container, selector) {
		return container.querySelectorAll(selector);
	}

	/**
	 * Returns element by ID.
	 *
	 * @param {string} id
	 * @return {HTMLElement|null}
	 */
	static getElementById(id) {
		return document.getElementById(id);
	}
}

export default HTMLHandler;
