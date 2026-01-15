const Book = require("../models/Book");

const getBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

const addBook = async (req, res) => {
  const { title, author, price } = req.body;

  const book = await Book.create({
    title,
    author,
    price,
  });

  res.status(201).json(book);
};

const deleteBook = async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book deleted" });
};

module.exports = { getBooks, addBook, deleteBook };
