const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  type: {
    type: String,
    enum: ["lost", "found"],
    required: true
  },

  image: {
    type: String
  },

  location: {
    type: String,
    required: true
  },

  date: {
    type: Date,
    default: Date.now
  },

  status: {
    type: String,
    enum: [
      "pending",
      "approved",
      "claimed",
      "completed"
    ],
    default: "pending"
  },

  meetingPoint: {
    type: String,
    default: "Department Office"
  },

  meetingTime: {
    type: String,
    default: "10 AM - 4 PM"
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }

});

module.exports = mongoose.model("Item", itemSchema);