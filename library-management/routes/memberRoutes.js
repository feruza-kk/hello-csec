
const express = require("express");
const mongoose = require("mongoose");
const Member = require("../models/Member");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const member = await Member.create(req.body);

    res.status(201).json({
      message: "Member created successfully",
      member
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        message: error.message
      });
    }

    console.error("Member creation error:", error);

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const members = await Member.find();

    res.status(200).json(members);

  } catch (error) {
    console.error("Member retrieval error:", error);

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid member ID"
      });
    }

    const member = await Member.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        message: "Member not found"
      });
    }

    res.status(200).json(member);

  } catch (error) {
    console.error("Member retrieval error:", error);

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid member ID"
      });
    }

    const member = await Member.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!member) {
      return res.status(404).json({
        message: "Member not found"
      });
    }

    res.status(200).json({
      message: "Member updated successfully",
      member
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        message: error.message
      });
    }

    console.error("Member update error:", error);

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

// PATCH - Partially update a member
router.patch("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid member ID"
      });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        message: "Please provide at least one field to update"
      });
    }

    const member = await Member.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!member) {
      return res.status(404).json({
        message: "Member not found"
      });
    }

    res.status(200).json({
      message: "Member updated successfully",
      member
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        message: error.message
      });
    }

    console.error("Member update error:", error);

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid member ID"
      });
    }

    const member = await Member.findByIdAndDelete(req.params.id);

    if (!member) {
      return res.status(404).json({
        message: "Member not found"
      });
    }

    res.status(200).json({
      message: "Member deleted successfully"
    });

  } catch (error) {
    console.error("Member deletion error:", error);

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

module.exports = router;
