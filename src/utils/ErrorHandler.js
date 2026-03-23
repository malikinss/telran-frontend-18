// ./src/utils/ErrorHandler.js

/**
 * Simple error handler that shows alert and throws an error.
 */
class ErrorHandler {
	/**
	 * Displays an alert and throws an error.
	 *
	 * @param {string} message - Error message to display and throw.
	 * @param {new (message: string) => Error} [ErrorType=Error] - Error constructor.
	 * @throws {Error}
	 */
	static alertAndThrow(message, ErrorType = Error) {
		if (typeof message !== "string" || !message.trim()) {
			throw new TypeError("Error message must be a non-empty string.");
		}

		const error = new ErrorType(message);

		alert(message);
		throw error;
	}
}

export default ErrorHandler;
