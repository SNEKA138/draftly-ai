const express = require("express");
const Template = require("../models/Template");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

const router = express.Router();
router.use(protect);

// @route   GET /api/templates
router.get("/", async (req, res, next) => {
  try {
    const { search } = req.query;
    const query = { user: req.user._id };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { body: { $regex: search, $options: "i" } },
      ];
    }

    const templates = await Template.find(query).sort({ createdAt: -1 });
    res.json({ templates });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/templates
router.post("/", async (req, res, next) => {
  try {
    const { title, category, subject, body } = req.body;
    if (!title || !body) {
      return res.status(400).json({ message: "Title and body are required" });
    }

    const template = await Template.create({
      user: req.user._id,
      title,
      category,
      subject,
      body,
    });

    await User.findByIdAndUpdate(req.user._id, { $inc: { "stats.templatesSaved": 1 } });

    res.status(201).json({ template });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/templates/:id
router.put("/:id", async (req, res, next) => {
  try {
    const template = await Template.findOne({ _id: req.params.id, user: req.user._id });
    if (!template) return res.status(404).json({ message: "Template not found" });

    const { title, category, subject, body } = req.body;
    if (title !== undefined) template.title = title;
    if (category !== undefined) template.category = category;
    if (subject !== undefined) template.subject = subject;
    if (body !== undefined) template.body = body;

    await template.save();
    res.json({ template });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/templates/:id/favorite
router.put("/:id/favorite", async (req, res, next) => {
  try {
    const template = await Template.findOne({ _id: req.params.id, user: req.user._id });
    if (!template) return res.status(404).json({ message: "Template not found" });

    template.favorite = !template.favorite;
    await template.save();
    res.json({ template });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/templates/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const template = await Template.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!template) return res.status(404).json({ message: "Template not found" });

    await User.findByIdAndUpdate(req.user._id, { $inc: { "stats.templatesSaved": -1 } });

    res.json({ message: "Template deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
