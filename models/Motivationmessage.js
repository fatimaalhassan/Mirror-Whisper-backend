const mongoose = require("mongoose");
const motivationMessageSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    language: { type: String, default: "en" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);
module.exports = mongoose.model("MotivationMessage", motivationMessageSchema);
