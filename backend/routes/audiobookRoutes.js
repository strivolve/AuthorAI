const express = require("express");

const {
  generateAudiobook,
} = require("../controller/audiobookController");
const protect = require("../middlewares/authMiddlewares");

const router = express.Router();

// Apply protect middleware to all routes
router.use(protect);

router.post("/generate", generateAudiobook);

module.exports = router;