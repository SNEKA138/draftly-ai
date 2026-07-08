const express = require("express");
const Email = require("../models/Email");
const User = require("../models/User");
const { protect } = require("../middleware/auth");
const { runJsonPrompt } = require("../utils/gemini");

const router = express.Router();
router.use(protect);

const bumpStats = async (userId, field) => {
  await User.findByIdAndUpdate(userId, {
    $inc: { [`stats.${field}`]: 1 },
  });
};

// @route   POST /api/emails/generate
router.post("/generate", async (req, res, next) => {
  try {
    const { recipient, purpose, tone, length, instructions } = req.body;

    if (!purpose) {
      return res.status(400).json({ message: "Purpose is required" });
    }

    const prompt = `Write a professional email.
Recipient: ${recipient || "N/A"}
Purpose: ${purpose}
Tone: ${tone || "Professional"}
Length: ${length || "Medium"}
Additional instructions: ${instructions || "None"}

Return JSON with keys "subject" and "body".`;

    const ai = await runJsonPrompt(prompt);

    const email = await Email.create({
      user: req.user._id,
      type: "generate",
      subject: ai.subject || "",
      body: ai.body || "",
      meta: { recipient, purpose, tone, length, instructions },
    });

    await bumpStats(req.user._id, "emailsGenerated");
    await bumpStats(req.user._id, "aiRequests");

    res.status(201).json({ email });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/emails/improve
router.post("/improve", async (req, res, next) => {
  try {
    const { sourceEmail, mode } = req.body;

    if (!sourceEmail) {
      return res.status(400).json({ message: "Email content is required" });
    }

    const prompt = `Improve the following email. Mode: ${mode || "Improve Grammar"}.
Apply the style implied by the mode (e.g. Professional, Friendly, Formal, Shorter, Longer, or general grammar correction).

Original email:
"""
${sourceEmail}
"""

Return JSON with keys "subject" and "body" for the improved version.`;

    const ai = await runJsonPrompt(prompt);

    const email = await Email.create({
      user: req.user._id,
      type: "improve",
      subject: ai.subject || "",
      body: ai.body || "",
      meta: { sourceEmail, tone: mode },
    });

    await bumpStats(req.user._id, "aiRequests");

    res.status(201).json({ email });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/emails/tone
router.post("/tone", async (req, res, next) => {
  try {
    const { sourceEmail, tone } = req.body;

    if (!sourceEmail || !tone) {
      return res.status(400).json({ message: "Email content and target tone are required" });
    }

    const prompt = `Rewrite the following email in a "${tone}" tone, keeping the core message intact.

Original email:
"""
${sourceEmail}
"""

Return JSON with keys "subject" and "body".`;

    const ai = await runJsonPrompt(prompt);

    const email = await Email.create({
      user: req.user._id,
      type: "tone",
      subject: ai.subject || "",
      body: ai.body || "",
      meta: { sourceEmail, tone },
    });

    await bumpStats(req.user._id, "aiRequests");

    res.status(201).json({ email });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/emails/meeting-notes
router.post("/meeting-notes", async (req, res, next) => {
  try {
    const { notes, meetingType } = req.body;

    if (!notes) {
      return res.status(400).json({ message: "Meeting notes are required" });
    }

    const prompt = `Given these meeting notes (meeting type: ${meetingType || "General"}), produce:
1. A short summary
2. A list of clear action items
3. A follow-up email (subject + body) summarizing outcomes and next steps.

Meeting notes:
"""
${notes}
"""

Return JSON with keys "subject", "body", "summary", and "actionItems" (an array of strings).`;

    const ai = await runJsonPrompt(prompt);

    const email = await Email.create({
      user: req.user._id,
      type: "meeting",
      subject: ai.subject || "",
      body: ai.body || "",
      meta: {
        meetingType,
        summary: ai.summary || "",
        actionItems: ai.actionItems || [],
      },
    });

    await bumpStats(req.user._id, "aiRequests");

    res.status(201).json({ email });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/emails (history, with search/filter)
router.get("/", async (req, res, next) => {
  try {
    const { search, type, favorite } = req.query;
    const query = { user: req.user._id };

    if (type) query.type = type;
    if (favorite === "true") query.favorite = true;
    if (search) {
      query.$or = [
        { subject: { $regex: search, $options: "i" } },
        { body: { $regex: search, $options: "i" } },
      ];
    }

    const emails = await Email.find(query).sort({ createdAt: -1 });
    res.json({ emails });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/emails/:id/favorite
router.put("/:id/favorite", async (req, res, next) => {
  try {
    const email = await Email.findOne({ _id: req.params.id, user: req.user._id });
    if (!email) return res.status(404).json({ message: "Email not found" });

    email.favorite = !email.favorite;
    await email.save();

    await User.findByIdAndUpdate(req.user._id, {
      $inc: { "stats.favorites": email.favorite ? 1 : -1 },
    });

    res.json({ email });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/emails/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const email = await Email.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!email) return res.status(404).json({ message: "Email not found" });
    res.json({ message: "Email deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
