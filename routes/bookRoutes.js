const express = require('express');
const {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require('../controllers/bookController');

const router = express.Router();

// Create a new book
router.post('/', createBook);

// Get all books
router.get('/', getAllBooks);

// Get single book by ID
router.get('/:id', getBookById);

// Update book by ID
router.put('/:id', updateBook);

// Delete book by ID
router.delete('/:id', deleteBook);

module.exports = router;
