# Bookstore API

## Project Overview

A professional RESTful API for managing a bookstore built with Node.js, Express, and MongoDB. The API supports full CRUD (Create, Read, Update, Delete) operations for books with proper error handling and validation.

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **dotenv** - Environment variable management
- **nodemon** - Development server auto-restart
- **express-validator** - Input validation (bonus feature)

## Installation Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd bookstore-api
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env`
     ```bash
     cp .env.example .env
     ```
   - Update `.env` with your MongoDB connection string and port

## How to Run Locally

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## Environment Variables Setup

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/bookstore?retryWrites=true&w=majority
```

### Getting MongoDB URI:
1. Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Create database user credentials
4. Get connection string and replace `username`, `password`, and `cluster`

## API Endpoints

| Action          | Method | Endpoint       | Description |
| --------------- | ------ | -------------- | ----------- |
| Create Book     | POST   | `/books`       | Create a new book |
| Get All Books   | GET    | `/books`       | Retrieve all books |
| Get Single Book | GET    | `/books/:id`   | Retrieve a specific book by ID |
| Update Book     | PUT    | `/books/:id`   | Update a book by ID |
| Delete Book     | DELETE | `/books/:id`   | Delete a book by ID |
| Health Check    | GET    | `/`            | Check API status |

## Sample Request - Create Book (POST)

### Request Body:
```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "price": 12.99,
  "isbn": "978-0-7432-7356-5",
  "publishedDate": "1925-04-10"
}
```

### cURL Example:
```bash
curl -X POST http://localhost:5000/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "price": 12.99,
    "isbn": "978-0-7432-7356-5",
    "publishedDate": "1925-04-10"
  }'
```

## Example Response Formats

### Successful Response (201 Created):
```json
{
  "success": true,
  "data": {
    "_id": "60f7b3c3e1f0f1a1b2c3d4e5",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "price": 12.99,
    "isbn": "978-0-7432-7356-5",
    "publishedDate": "1925-04-10T00:00:00.000Z",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z",
    "__v": 0
  }
}
```

### Get All Books Response (200 OK):
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "60f7b3c3e1f0f1a1b2c3d4e5",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "price": 12.99,
      "isbn": "978-0-7432-7356-5",
      "publishedDate": "1925-04-10T00:00:00.000Z",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z",
      "__v": 0
    },
    {
      "_id": "60f7b3c3e1f0f1a1b2c3d4e6",
      "title": "To Kill a Mockingbird",
      "author": "Harper Lee",
      "price": 14.99,
      "isbn": "978-0-06-112008-4",
      "publishedDate": "1960-07-11T00:00:00.000Z",
      "createdAt": "2024-01-15T10:35:00.000Z",
      "updatedAt": "2024-01-15T10:35:00.000Z",
      "__v": 0
    }
  ]
}
```

### Error Response (400 Bad Request):
```json
{
  "success": false,
  "error": "Duplicate value for field: isbn"
}
```

### Not Found Response (404):
```json
{
  "success": false,
  "error": "Book not found"
}
```

## Postman Testing Instructions

### 1. Import Collection:
- Open Postman
- Click **Import** → **Raw Text** or **Link**
- (Alternatively, create requests manually following below)

### 2. Create Test Requests:

#### POST - Create Book
- **URL:** `http://localhost:5000/books`
- **Method:** POST
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "title": "1984",
  "author": "George Orwell",
  "price": 13.99,
  "isbn": "978-0-451-52494-2",
  "publishedDate": "1949-06-08"
}
```

#### GET - Get All Books
- **URL:** `http://localhost:5000/books`
- **Method:** GET

#### GET - Get Single Book
- **URL:** `http://localhost:5000/books/{book_id}`
- **Method:** GET
- Replace `{book_id}` with actual MongoDB ObjectId

#### PUT - Update Book
- **URL:** `http://localhost:5000/books/{book_id}`
- **Method:** PUT
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "price": 15.99,
  "title": "Updated Title"
}
```

#### DELETE - Delete Book
- **URL:** `http://localhost:5000/books/{book_id}`
- **Method:** DELETE

### 3. Testing Workflow:
1. Create a book (POST) - note the returned `_id`
2. Get all books (GET) - verify book was created
3. Get single book (GET) using returned `_id`
4. Update the book (PUT) with new data
5. Delete the book (DELETE) using `_id`
6. Get all books again - verify deletion

## Book Model Schema

```javascript
{
  title: String (required),
  author: String (required),
  price: Number (required, min: 0),
  isbn: String (required, unique),
  publishedDate: Date (required),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## Error Handling

The API includes comprehensive error handling:
- **400 Bad Request** - Invalid input or duplicate ISBN
- **404 Not Found** - Book doesn't exist
- **500 Internal Server Error** - Server error

All errors return consistent JSON format:
```json
{
  "success": false,
  "error": "Error message here"
}
```

## Project Structure

```
bookstore-api/
├── app.js                 # Main Express app
├── package.json           # Dependencies and scripts
├── .env.example           # Environment variables template
├── config/
│   └── db.js             # MongoDB connection logic
├── models/
│   └── Book.js           # Mongoose Book schema
├── controllers/
│   └── bookController.js # CRUD business logic
├── routes/
│   └── bookRoutes.js     # Route definitions
├── middleware/
│   └── errorMiddleware.js # Centralized error handling
└── README.md             # Documentation
```

## License

ISC

---

### Support & Notes

- Ensure MongoDB Atlas cluster is active and IP whitelist includes your current IP
- Use valid ISBN formats
- PublishedDate should be in ISO 8601 format (YYYY-MM-DD)
- All timestamps are in UTC
