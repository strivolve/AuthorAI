const Book = require("../Models/Book");
const fs = require("fs");
const path = require("path");
const gtts = require("node-gtts")("en");

// @desc    Generate audiobook from chapter or book
// @route   POST /api/audiobook/generate
// @access  Private
const generateAudiobook = async (req, res) => {
  try {
    const { bookId, chapterId, voice, speed, format, scope } = req.body;
    const selectedFormat = format === "wav" ? "wav" : "mp3";

    if (!bookId) {
      return res.status(400).json({ message: "Book ID is required" });
    }

    // Fetch book from database
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    let textToConvert = "";
    let filename = "";

    if (scope === "chapter") {
      if (!chapterId) {
        return res.status(400).json({ message: "Chapter ID is required for chapter scope" });
      }

      const chapter = book.chapters.id(chapterId);
      if (!chapter) {
        return res.status(404).json({ message: "Chapter not found" });
      }

      textToConvert = markdownToPlainText(chapter.content);
      filename = `audiobook_${bookId}_chapter_${chapterId}.${selectedFormat}`;
    } else {
      // Full book
      textToConvert = book.chapters
        .map(chapter => `${chapter.title}\n\n${markdownToPlainText(chapter.content)}`)
        .join("\n\n");

      filename = `audiobook_${bookId}_full.${selectedFormat}`;
    }

    if (!textToConvert.trim()) {
      return res.status(400).json({ message: "No content to convert to audio" });
    }

    const outputFilename = filename.replace(/\.(mp3|wav)$/i, ".mp3");
    const audioPath = path.join(__dirname, "../uploads/audio", outputFilename);

    fs.mkdirSync(path.dirname(audioPath), { recursive: true });
    await new Promise((resolve, reject) => {
      gtts.save(audioPath, textToConvert, (err) => {
        if (err) {
          return reject(err);
        }
        resolve();
      });
    });

    const audioUrl = `${req.protocol}://${req.get("host")}/uploads/audio/${outputFilename}`;

    res.status(200).json({
      message: "Audiobook generated successfully",
      audioUrl,
      filename: outputFilename,
      duration: "estimated",
      format: "mp3",
      voice: voice || "alloy",
      speed: speed || "1.0",
      note: format === "wav" ? "WAV requested, delivered as MP3 because local generation only supports MP3." : undefined,
    });

  } catch (error) {
    console.error("Error generating audiobook:", error);
    res.status(500).json({
      message: "Failed to generate audiobook",
      error: error.message
    });
  }
};

// Helper function to convert markdown to plain text
const markdownToPlainText = (markdown) => {
  return markdown
    // Remove headers
    .replace(/^#{1,6}\s+(.*$)/gm, '$1\n')
    // Remove bold and italic
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    // Remove links
    .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
    // Remove images
    .replace(/!\[([^\]]*)\]\([^\)]+\)/g, '')
    // Remove code blocks
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`([^`]+)`/g, '$1')
    // Remove blockquotes
    .replace(/^>\s+(.*$)/gm, '$1')
    // Remove lists
    .replace(/^[\s]*[-\*\+]\s+(.*$)/gm, '$1')
    .replace(/^[\s]*\d+\.\s+(.*$)/gm, '$1')
    // Clean up extra whitespace
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

module.exports = {
  generateAudiobook,
};