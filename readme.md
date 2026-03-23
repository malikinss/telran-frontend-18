# Homework 18 - Library Management System (Statistics)

## Task Definition

Refactor **Homework 17 – Library Management System** to include **library statistics**.  
Requirements:

- Display statistics inside `<div id="libraryStats"></div>`.
- Statistics must include:
    - Average publication year (`avg year`)
    - Minimum publication year (`min year`)
    - Maximum publication year (`max year`)
- Statistics must **update automatically** on adding or deleting books.
- If no books exist, show "No statistics available".

---

## Description

This project extends the previous library system with **real-time statistics** for book publication years.  
It uses **vanilla JavaScript** with a modular structure for clarity, maintainability, and scalability.

---

## Purpose

- Teach dynamic DOM manipulation.
- Handle **form-based data input** instead of prompts.
- Practice **object-oriented JavaScript** with classes for Book, Library, and View.
- Demonstrate **real-time data aggregation** (average, min, max).
- Enforce data validation and **unique ISBNs**.

---

## Project Structure

```
/
├─ index.html             # Main page with form, libraryData, libraryStats
├─ src/
│  ├─ homework.js         # Entry point
│  ├─ models/
│  │  ├─ Book.js          # Book entity with validation
│  │  └─ Library.js       # Library collection and statistics
│  ├─ utils/
│  │  ├─ HTMLHandler.js   # DOM utilities
│  │  └─ ErrorHandler.js  # Error handling and alerts
│  └─ view/
│     └─ LibraryView.js   # Renders UI and updates statistics
```

---

## How It Works

1. User fills out the **book form** (ISBN, Title, Author, Year) and clicks **Add book**.
2. The system validates input and ensures **unique ISBN**.
3. Book is added to the **Library model**.
4. Library view updates dynamically:
    - Adds book to the list.
    - Updates **total books** count.
    - Updates **statistics** (average, min, max year).
5. User can delete any book using the **Delete** button; the view and statistics update automatically.
6. If the library is empty, statistics section displays "No statistics available".

---

## Output Example

Library with books:

```

Total books in library: 4
List of the books:

1. 1984 by George Orwell (1949) [ISBN: 9780451524935] [Delete]
2. Brave New World by Aldous Huxley (1932) [ISBN: 9780060850524] [Delete]
3. Fahrenheit 451 by Ray Bradbury (1953) [ISBN: 9781451673319] [Delete]
4. Dune by Frank Herbert (1965) [ISBN: 9780441172719] [Delete]

Average Year: 1949
Min Year: 1932
Max Year: 1965

```

---

## Usage

1. Open `index.html` in a browser.
2. Fill out the **book form** and click **Add book**.
3. Delete books using the **Delete** button.
4. Observe real-time updates in the book list and statistics.

---

## Dependencies

- Vanilla JavaScript (ES6 modules)
- No external libraries required
- Modern browser with ES6 support

---

## Project Status

✅ Fully functional:

- Add/remove books
- Automatic statistics calculation
- Form validation and unique ISBN enforcement
- Dynamic DOM updates

---

## License

## MIT License

## Conclusion

This project demonstrates a dynamic **Library Management System** with **real-time statistics** using modular JavaScript, event handling, and DOM manipulation.  
It emphasizes best practices in **OOP**, **data validation**, and **user feedback**.

---

Made with ❤️ and **HTML, CSS, JavaScript (ES6), DOM manipulation** by Sam-Shepsel Malikin 🎓
