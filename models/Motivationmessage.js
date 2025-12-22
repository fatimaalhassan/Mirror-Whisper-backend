const mongoose = require("mongoose");

const motivationMessageSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    language: { type: String, default: "en" },
    isActive: { type: Boolean, default: true },

    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.MotivationMessage ||
  mongoose.model("MotivationMessage", motivationMessageSchema);
