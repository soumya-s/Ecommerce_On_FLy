import express from "express";
import { Book } from "../models/bookModel.js";

const router = express.Router();

router.post("/addBook", async (req, res) => {
  try {
    console.log(req.body);
    const book = await Book.create(req.body);
    res.status(201).send(book);
  } catch (err) {
    console.log(err);
  }
  res.status(500).json({ error: "Failed to create book" });
});

router.get("/getBooks", async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to retrieve books" });
  }
});

router.get("/getBooks/:id", async (req, res) => {
  const id = req.params.id;
  console.log(id);
  try {
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.status(200).json(book);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to retrieve book" });
  }
});

router.delete("/deleteBook/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const book = await Book.findByIdAndDelete(id);
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to delete book" });
  }
});
router.put("/updateBook/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const book = await Book.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.status(200).json(book);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to update book" });
  }
});
export default router;
