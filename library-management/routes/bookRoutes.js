
const express = require("express");
const mongoose = require("mongoose");
const Book = require("../models/Book");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const book = await Book.create(req.body);

    res.status(201).json({
      message: "Book created successfully",
      book
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "ISBN already exists"
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        message: error.message
      });
    }

    console.error("Book creation error:", error);

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const books = await Book.find();

    res.status(200).json(books);

  } catch (error) {
    console.error("Book retrieval error:", error);

    res.status(500).json({
      message: "Internal server error"
    });
  }
});


router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid book ID"
      });
    }

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json(book);

  } catch (error) {
    console.error("Book retrieval error:", error);

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid book ID"
      });
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json({
      message: "Book updated successfully",
      book
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "ISBN already exists"
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        message: error.message
      });
    }

    console.error("Book update error:", error);

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid book ID"
      });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        message: "Please provide at least one field to update"
      });
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json({
      message: "Book updated successfully",
      book
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "ISBN already exists"
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        message: error.message
      });
    }

    console.error("Book update error:", error);

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

// DELETE - Delete a book
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid book ID"
      });
    }

    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json({
      message: "Book deleted successfully"
    });

  } catch (error) {
    console.error("Book deletion error:", error);

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

module.exports = router;
