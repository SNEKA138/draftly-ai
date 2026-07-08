const mongoose = require("mongoose");

const templateSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    category: { type: String, default: "General" },
    subject: { type: String, default: "" },
    body: { type: String, required: true },
    favorite: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Template", templateSchema);
