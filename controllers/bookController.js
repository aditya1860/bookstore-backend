import Book from "../models/Book.js";

// ===================== GET ALL BOOKS (USER + ADMIN) =====================
export const getBooks = async (req, res) => {
  try {
    const keyword = req.query.search
      ? {
          $or: [
            { title: { $regex: req.query.search, $options: "i" } },
            { author: { $regex: req.query.search, $options: "i" } }
          ]
        }
      : {};

    const books = await Book.find(keyword);
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch books" });
  }
};

// ===================== ADD BOOK (ADMIN ONLY) =====================
export const addBook = async (req, res) => {
  try {
    const { title, author, price } = req.body;

    if (!title || !author || !price) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const book = await Book.create({
      title,
      author,
      price
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: "Failed to add book" });
  }
};

// ===================== DELETE BOOK (ADMIN ONLY) =====================
export const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete book" });
  }
};
