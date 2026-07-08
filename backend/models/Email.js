const mongoose = require("mongoose");

const emailSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: ["generate", "improve", "tone", "meeting"],
      required: true,
    },
    subject: { type: String, default: "" },
    body: { type: String, required: true },
    meta: {
      recipient: String,
      purpose: String,
      tone: String,
      length: String,
      instructions: String,
      sourceEmail: String,
      meetingType: String,
      summary: String,
      actionItems: [String],
    },
    favorite: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Email", emailSchema);
