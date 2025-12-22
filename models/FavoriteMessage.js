const mongoose = require("mongoose");
const favoriteMessageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    messageId: { type: mongoose.Schema.Types.ObjectId, ref: "MotivationMessage", required: true },
  },
  { timestamps: true }
);
favoriteMessageSchema.index({ userId: 1, messageId: 1 }, { unique: true });
module.exports = mongoose.model("FavoriteMessage", favoriteMessageSchema);










