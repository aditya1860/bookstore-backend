import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    author: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    genre: {
      type: String
    },
    stock: {
      type: Number,
      default: 0
    },
    description: {
      type: String
    },
    imageUrl: {
      type: String
    }
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);
export default Book;
