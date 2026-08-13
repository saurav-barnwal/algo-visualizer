const mongoose = require("mongoose");

const searchHistorySchema =
  new mongoose.Schema({

    algorithm: String,

    array: [Number],

    target: Number,

    result: String,

    steps: Number,

    createdAt: {
      type: Date,
      default: Date.now
    }

  });

module.exports =
  mongoose.model(
    "SearchHistory",
    searchHistorySchema
  );