const Book = require('../models/Book');

// Create a new book
exports.createBook = async (req, res, next) => {
  try {
    const { title, author, price, isbn, publishedDate } = req.body;

    // Validate required fields
    if (!title || !author || !price || !isbn || !publishedDate) {
      return res.status(400).json({
        success: false,
        error: 'Please provide all required fields: title, author, price, isbn, publishedDate',
      });
    }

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
  } catch (error) {
    next(error);
  }
};

// Get all books
exports.getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    next(error);
  }
};

// Get single book by ID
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

// Update book by ID
exports.updateBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, author, price, isbn, publishedDate } = req.body;

    let book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Book not found',
      });
    }

    // Update fields if provided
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
};

// Delete book by ID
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
