const express = require("express");
const Email = require("../models/Email");
const { protect } = require("../middleware/auth");

const router = express.Router();
router.use(protect);

// @route   GET /api/dashboard
router.get("/", async (req, res, next) => {
  try {
    const recentEmails = await Email.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(8);

    const activity = recentEmails.map((e) => ({
      id: e._id,
      type: e.type,
      subject: e.subject || "(no subject)",
      createdAt: e.createdAt,
    }));

    res.json({
      stats: req.user.stats,
      recentActivity: activity,
      recentEmails,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
