// ===== OPTIONAL BONUS FEATURE =====
// This file contains enhanced features for the bookstore API
// To use these features, replace the controllers in bookController.js with these versions
// and update routes to include query parameters

const { validationResult, query, body } = require('express-validator');
const Book = require('../models/Book');

// ===== BONUS: Pagination on GET /books =====
// Usage: GET /books?page=1&limit=10
exports.getAllBooksBonusWithPagination = async (req, res, next) => {
  try {
    // ===== OPTIONAL BONUS FEATURE =====
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;

    // Validate pagination parameters
    if (page < 1) page = 1;
    if (limit < 1 || limit > 100) limit = 10;

    const skip = (page - 1) * limit;

    const books = await Book.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip);

    const totalBooks = await Book.countDocuments();
    const totalPages = Math.ceil(totalBooks / limit);

    res.status(200).json({
      success: true,
      count: books.length,
      totalBooks,
      currentPage: page,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
      data: books,
    });
    // ===== OPTIONAL BONUS FEATURE =====
  } catch (error) {
    next(error);
  }
};

// ===== BONUS: Search filter by title or author =====
// Usage: GET /books/search?searchTerm=gatsby (searches title and author)
exports.searchBooksBonusAdvanced = async (req, res, next) => {
  try {
    // ===== OPTIONAL BONUS FEATURE =====
    const { searchTerm, page = 1, limit = 10 } = req.query;

    if (!searchTerm || searchTerm.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'searchTerm query parameter is required',
      });
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const books = await Book.find({
      $or: [
        { title: { $regex: searchTerm, $options: 'i' } },
        { author: { $regex: searchTerm, $options: 'i' } },
      ],
    })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const totalBooks = await Book.countDocuments({
      $or: [
        { title: { $regex: searchTerm, $options: 'i' } },
        { author: { $regex: searchTerm, $options: 'i' } },
      ],
    });

    res.status(200).json({
      success: true,
      count: books.length,
      totalBooks,
      searchTerm,
      data: books,
    });
    // ===== OPTIONAL BONUS FEATURE =====
  } catch (error) {
    next(error);
  }
};

// ===== BONUS: Create book with input validation =====
// Uses express-validator for robust validation
exports.createBookBonusValidated = async (req, res, next) => {
  try {
    // ===== OPTIONAL BONUS FEATURE =====
    // Validation checks
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array(),
      });
    }

    const { title, author, price, isbn, publishedDate } = req.body;

    // Create book
    const book = await Book.create({
      title,
      author,
      price,
      isbn,
      publishedDate,
    });

    res.status(201).json({
      success: true,
      data: book,
    });
    // ===== OPTIONAL BONUS FEATURE =====
  } catch (error) {
    next(error);
  }
};

// ===== BONUS: Update book with input validation =====
exports.updateBookBonusValidated = async (req, res, next) => {
  try {
    // ===== OPTIONAL BONUS FEATURE =====
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array(),
      });
    }

    const { id } = req.params;
    const { title, author, price, isbn, publishedDate } = req.body;

    let book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Book not found',
      });
    }

    if (title !== undefined) book.title = title;
    if (author !== undefined) book.author = author;
    if (price !== undefined) book.price = price;
    if (isbn !== undefined) book.isbn = isbn;
    if (publishedDate !== undefined) book.publishedDate = publishedDate;

    book = await book.save();

    res.status(200).json({
      success: true,
      data: book,
    });
    // ===== OPTIONAL BONUS FEATURE =====
  } catch (error) {
    next(error);
  }
};

// ===== BONUS ROUTES FILE TO REPLACE bookRoutes.js =====
// To use bonus features, create a new file called bookRoutes-bonus.js with:

/*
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

// ===== OPTIONAL BONUS FEATURE =====
// Create validation middleware for POST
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

// Update validation middleware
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
*/
// ===== OPTIONAL BONUS FEATURE =====

// ===== HOW TO ENABLE BONUS FEATURES =====
// Step 1: Create .env entry for BONUS_FEATURES=true (optional)
// Step 2: Rename this file to bookControllerBonus.js in controllers folder
// Step 3: Create bookRoutes-bonus.js with the router config above in routes folder
// Step 4: Update app.js to use bonus routes:
//        app.use('/books', require('./routes/bookRoutes-bonus'));
// Step 5: Install express-validator if not already installed:
//        npm install express-validator
// Step 6: Restart server with: npm run dev

// ===== NEW BONUS ENDPOINTS =====
// POST /books - with validation
// GET /books?page=1&limit=10 - with pagination
// GET /books/search?searchTerm=gatsby - search by title or author
// PUT /books/:id - with validation
// DELETE /books/:id - unchanged

module.exports = {
  getAllBooksBonusWithPagination,
  searchBooksBonusAdvanced,
  createBookBonusValidated,
  updateBookBonusValidated,
};
