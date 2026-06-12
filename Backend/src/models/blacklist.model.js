const mongoose = require("mongoose");

const blacklistSchema = new mongoose.Schema({
  token: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: "1d", // auto delete after 1 day (same as JWT expiry)
  },
});

module.exports = mongoose.model("Blacklist", blacklistSchema);