// ===== OPTIONAL BONUS ROUTES FILE =====
// Save this as routes/bookRoutes-bonus.js to enable bonus features
// Then update app.js to use: const bookRoutes = require('./routes/bookRoutes-bonus');

const express = require('express');
const { body, query, validationResult } = require('express-validator');
const Book = require('../models/Book');

const router = express.Router();

// ===== OPTIONAL BONUS FEATURE =====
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

// ===== OPTIONAL BONUS FEATURE =====
// Create a new book with validation
router.post('/', createBookValidation, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array(),
      });
    }

    const { title, author, price, isbn, publishedDate } = req.body;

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
  } catch (error) {
    next(error);
  }
});

// ===== OPTIONAL BONUS FEATURE =====
// Get all books with pagination
router.get('/', paginationValidation, async (req, res, next) => {
  try {
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;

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
  } catch (error) {
    next(error);
  }
});

// ===== OPTIONAL BONUS FEATURE =====
// Search books by title or author
router.get('/search', searchValidation, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array(),
      });
    }

    const { searchTerm, page = 1, limit = 10 } = req.query;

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
      currentPage: parseInt(page),
      data: books,
    });
  } catch (error) {
    next(error);
  }
});

// Get single book by ID
router.get('/:id', async (req, res, next) => {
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
});

// ===== OPTIONAL BONUS FEATURE =====
// Update book by ID with validation
router.put('/:id', updateBookValidation, async (req, res, next) => {
  try {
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
  } catch (error) {
    next(error);
  }
});

// Delete book by ID
router.delete('/:id', async (req, res, next) => {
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
});

module.exports = router;
// ===== OPTIONAL BONUS FEATURE =====
