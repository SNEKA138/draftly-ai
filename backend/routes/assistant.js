const express = require("express");
const User = require("../models/User");
const { protect } = require("../middleware/auth");
const { runPrompt } = require("../utils/gemini");

const router = express.Router();
router.use(protect);

// @route   POST /api/assistant/chat
// body: { message: string, history: [{ role: 'user'|'assistant', content: string }] }
router.post("/chat", async (req, res, next) => {
  try {
    const { message, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    const transcript = history
      .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
      .join("\n");

    const prompt = `You are Draftly AI, a helpful assistant specialized in professional email writing, rewriting, and communication advice.

Conversation so far:
${transcript || "(no previous messages)"}

User: ${message}

Reply helpfully and concisely as the Assistant.`;

    const reply = await runPrompt(prompt);

    await User.findByIdAndUpdate(req.user._id, { $inc: { "stats.aiRequests": 1 } });

    res.json({ reply });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
