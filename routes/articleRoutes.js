const express = require("express");
const router = express.Router();

const {
  createArticle,
  getArticles,
} = require("../controllers/articleController");

const protect = require("../middleware/authMiddleware");

// Protected: only logged-in users can create
router.post("/", protect, createArticle);

// Public: anyone can read articles
router.get("/", getArticles);

module.exports = router;
