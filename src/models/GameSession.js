const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  userId: String,
  game: String,
  startTime: Number,
  endTime: Number,
  duration: Number
});

module.exports = mongoose.model("GameSession", schema);