# BONUS FEATURES - Optional Enhancements

## Overview

This document describes optional bonus features for the Bookstore API that can be enabled to enhance functionality with pagination, search, and input validation.

---

## ✨ Available Bonus Features

### 1. Pagination on GET /books

**Feature:** Retrieve books with page and limit parameters

**Endpoint:**
```
GET /books?page=1&limit=10
```

**Query Parameters:**
- `page` (optional): Page number (default: 1, minimum: 1)
- `limit` (optional): Books per page (default: 10, maximum: 100)

**Example Request:**
```bash
curl "http://localhost:5000/books?page=2&limit=5"
```

**Example Response:**
```json
{
  "success": true,
  "count": 5,
  "totalBooks": 42,
  "currentPage": 2,
  "totalPages": 9,
  "hasNextPage": true,
  "hasPrevPage": true,
  "data": [
    {
      "_id": "...",
      "title": "...",
      "author": "...",
      "price": 12.99,
      "isbn": "...",
      "publishedDate": "...",
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

---

### 2. Search/Filter by Title or Author

**Feature:** Search books by title or author name (case-insensitive)

**Endpoint:**
```
GET /books/search?searchTerm=gatsby&page=1&limit=10
```

**Query Parameters:**
- `searchTerm` (required): Search term (searches both title and author fields)
- `page` (optional): Page number (default: 1)
- `limit` (optional): Results per page (default: 10, maximum: 100)

**Example Requests:**
```bash
# Search for a specific title
curl "http://localhost:5000/books/search?searchTerm=gatsby"

# Search for an author
curl "http://localhost:5000/books/search?searchTerm=Orwell"

# With pagination
curl "http://localhost:5000/books/search?searchTerm=the&page=1&limit=5"
```

**Example Response:**
```json
{
  "success": true,
  "count": 3,
  "totalBooks": 3,
  "searchTerm": "gatsby",
  "data": [
    {
      "_id": "...",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "price": 12.99,
      "isbn": "978-0-7432-7356-5",
      "publishedDate": "1925-04-10T00:00:00.000Z",
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

---

### 3. Input Validation using express-validator

**Feature:** Robust input validation for POST and PUT requests with detailed error messages

**Validation Rules:**
- **title**: Required, max 200 characters
- **author**: Required, max 100 characters
- **price**: Required, must be positive number
- **isbn**: Required, 10-20 characters unique
- **publishedDate**: Required, ISO 8601 format (YYYY-MM-DD)

**Example Error Response (400):**
```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    {
      "type": "field",
      "value": "",
      "msg": "Title is required",
      "path": "title",
      "location": "body"
    },
    {
      "type": "field",
      "value": "-5.99",
      "msg": "Price must be a positive number",
      "path": "price",
      "location": "body"
    }
  ]
}
```

---

## 🚀 How to Enable Bonus Features

### Step 1: Install express-validator (if not already installed)
```bash
npm install express-validator
```

### Step 2: Review bonus files
- Check `controllers/bookControllerBonus.js` for bonus functions
- Review validation logic and pagination implementation

### Step 3: Update Routes File

Replace `routes/bookRoutes.js` with the bonus version, or create `routes/bookRoutes-bonus.js`:

```javascript
const express = require('express');
const { body, query } = require('express-validator');
const {
  createBookBonusValidated,
  getAllBooksBonusWithPagination,
  getBookById,
  updateBookBonusValidated,
  deleteBook,
  searchBooksBonusAdvanced,
} = require('../controllers/bookControllerBonus');

const router = express.Router();

// Validation middleware for POST
const createBookValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 1, max: 200 })
    .withMessage('Title must be between 1 and 200 characters'),
  body('author')
    .trim()
    .notEmpty()
    .withMessage('Author is required')
    .isLength({ min: 1, max: 100 })
    .withMessage('Author must be between 1 and 100 characters'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('isbn')
    .trim()
    .notEmpty()
    .withMessage('ISBN is required')
    .isLength({ min: 10, max: 20 })
    .withMessage('ISBN must be between 10 and 20 characters'),
  body('publishedDate')
    .isISO8601()
    .withMessage('Published date must be in ISO 8601 format (YYYY-MM-DD)'),
];

// Validation middleware for PUT
const updateBookValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Title must be between 1 and 200 characters'),
  body('author')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Author must be between 1 and 100 characters'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('isbn')
    .optional()
    .trim()
    .isLength({ min: 10, max: 20 })
    .withMessage('ISBN must be between 10 and 20 characters'),
  body('publishedDate')
    .optional()
    .isISO8601()
    .withMessage('Published date must be in ISO 8601 format (YYYY-MM-DD)'),
];

// Pagination validation middleware
const paginationValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
];

// Search validation middleware
const searchValidation = [
  query('searchTerm')
    .notEmpty()
    .withMessage('searchTerm parameter is required')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Search term must be between 1 and 100 characters'),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
];

// Routes with bonus features
router.post('/', createBookValidation, createBookBonusValidated);
router.get('/', paginationValidation, getAllBooksBonusWithPagination);
router.get('/search', searchValidation, searchBooksBonusAdvanced);
router.get('/:id', getBookById);
router.put('/:id', updateBookValidation, updateBookBonusValidated);
router.delete('/:id', deleteBook);

module.exports = router;
```

### Step 4: Update app.js

Replace the route import in `app.js`:

**Before:**
```javascript
const bookRoutes = require('./routes/bookRoutes');
app.use('/books', bookRoutes);
```

**After (with bonus features):**
```javascript
const bookRoutes = require('./routes/bookRoutes-bonus');
app.use('/books', bookRoutes);
```

### Step 5: Update bookControllerBonus.js imports

In `controllers/bookControllerBonus.js`, keep the getBookById and deleteBook from the original controller or copy them:

```javascript
const Book = require('../models/Book');

// Copy getBookById and deleteBook from bookController.js
exports.getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Book not found',
      });
    }
    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await Book.findByIdAndDelete(id);
    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Book not found',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

// ... rest of bonus functions
```

### Step 6: Restart server

```bash
npm run dev
```

---

## 📋 Testing Bonus Features

### Pagination Example (Postman)

1. **Create 20+ books** using POST `/books`
2. **Test pagination:**
   - `GET /books?page=1&limit=5` → First 5 books
   - `GET /books?page=2&limit=5` → Next 5 books
   - `GET /books?page=1&limit=100` → All books (limited to 100)

### Search Example (Postman)

1. **Search by title:**
   ```
   GET /books/search?searchTerm=gatsby
   ```

2. **Search by author:**
   ```
   GET /books/search?searchTerm=Fitzgerald
   ```

3. **Search with pagination:**
   ```
   GET /books/search?searchTerm=the&page=1&limit=5
   ```

### Validation Example (Postman)

**Valid Request:**
```json
{
  "title": "New Book",
  "author": "John Doe",
  "price": 19.99,
  "isbn": "978-0123456789",
  "publishedDate": "2024-01-15"
}
```

**Invalid Request (missing title):**
```json
{
  "author": "John Doe",
  "price": 19.99,
  "isbn": "978-0123456789",
  "publishedDate": "2024-01-15"
}
```
Response:
```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    {
      "type": "field",
      "msg": "Title is required",
      "path": "title",
      "location": "body"
    }
  ]
}
```

---

## 📊 Bonus Features Summary Table

| Feature | Endpoint | Method | Parameters | Status |
|---------|----------|--------|------------|--------|
| Pagination | `/books` | GET | page, limit | ✅ Bonus |
| Search | `/books/search` | GET | searchTerm, page, limit | ✅ Bonus |
| Validation (POST) | `/books` | POST | N/A | ✅ Bonus |
| Validation (PUT) | `/books/:id` | PUT | N/A | ✅ Bonus |

---

## ⚠️ Important Notes

- Bonus features are **completely optional**
- Original API in `bookRoutes.js` works independently without bonus features
- Activate only if needed
- All error handling remains the same
- Database schema doesn't change
- Bonus features backward compatible with original endpoints

---

## Troubleshooting

**Issue:** `Cannot find module 'express-validator'`
- **Solution:** Run `npm install express-validator`

**Issue:** Route conflict between `/books` and `/books/search`
- **Solution:** Place search route BEFORE the `/:id` route (shown in example above)

**Issue:** Validation errors not showing
- **Solution:** Ensure validation middleware is applied before controller function

---
