# Quick Start Guide

## 🚀 Get Up and Running in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Create .env File
Copy `.env.example` to `.env` and update MongoDB URI:
```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/bookstore?retryWrites=true&w=majority
```

### 3. Start the Server
**Development (with auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server runs on: `http://localhost:5000`

---

## 📝 First API Test

### Using cURL

**Create a book:**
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

**Get all books:**
```bash
curl http://localhost:5000/books
```

**Get one book (replace ID):**
```bash
curl http://localhost:5000/books/{book_id}
```

**Update a book:**
```bash
curl -X PUT http://localhost:5000/books/{book_id} \
  -H "Content-Type: application/json" \
  -d '{"price": 15.99}'
```

**Delete a book:**
```bash
curl -X DELETE http://localhost:5000/books/{book_id}
```

---

## 🧪 Using Postman

1. **Open Postman**
2. **Create new request**
3. **Set Method:** POST
4. **Set URL:** http://localhost:5000/books
5. **Go to Body tab → raw → JSON**
6. **Paste:**
   ```json
   {
     "title": "1984",
     "author": "George Orwell",
     "price": 13.99,
     "isbn": "978-0-451-52494-2",
     "publishedDate": "1949-06-08"
   }
   ```
7. **Click Send**

---

## 📚 Project Structure

```
bookstore-api/
├── app.js                    # Main server file
├── package.json             # Dependencies
├── .env.example            # Template for environment variables
├── .gitignore              # Git ignore rules
├── config/
│   └── db.js              # Database connection
├── models/
│   └── Book.js            # Mongoose schema
├── controllers/
│   ├── bookController.js   # Core CRUD logic
│   └── bookControllerBonus.js  # Optional enhanced features
├── routes/
│   ├── bookRoutes.js       # Core routes
│   └── bookRoutes-bonus.js # Optional routes with features
├── middleware/
│   └── errorMiddleware.js  # Error handling
├── README.md               # Full documentation
├── BONUS_FEATURES.md       # Optional features guide
└── QUICKSTART.md           # This file
```

---

## ✅ Checklist

- [ ] Node.js installed (`node --version`)
- [ ] MongoDB Atlas account created
- [ ] `.env` file created with MongoDB URI
- [ ] Dependencies installed (`npm install`)
- [ ] Server running (`npm run dev`)
- [ ] First API test successful (create book)

---

## 🐛 Troubleshooting

### Port already in use
```bash
# Change PORT in .env
PORT=3000
```

### MongoDB connection fails
- Check MongoDB URI in `.env`
- Ensure IP whitelist on MongoDB Atlas includes your IP
- Check credentials are correct

### Module not found error
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### nodemon not found
```bash
npm install nodemon --save-dev
```

---

## 📖 Next Steps

1. **Read README.md** for complete API documentation
2. **Check BONUS_FEATURES.md** to enable pagination, search, and validation
3. **Explore controllers/bookController.js** to understand CRUD implementation
4. **Deploy to production** (Heroku, AWS, etc.)

---

## 🔗 Useful Links

- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Express.js Docs](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [Postman](https://www.postman.com/)
- [Node.js Docs](https://nodejs.org/docs/)

---

## 📞 Common Issues & Solutions

**Q: Can't connect to MongoDB?**
A: Verify MONGO_URI, IP whitelist, and credentials

**Q: Server crashes immediately?**
A: Check PORT (default 5000), ensure no other app using it

**Q: Validation errors on POST?**
A: All fields required: title, author, price, isbn, publishedDate

**Q: Want bonus features?**
A: Read BONUS_FEATURES.md and follow setup steps

---

🎉 **You're ready to build!**
