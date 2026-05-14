const mongoose = require("mongoose");

const claimSchema = new mongoose.Schema({

  item: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Item",
    required: true
  },

  claimantName: {
    type: String,
    required: true
  },

  answers: {

    color: {
      type: String,
      required: true
    },

    brand: {
      type: String,
      required: true
    },

    uniqueMark: {
      type: String,
      required: true
    }

  },

  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Claim", claimSchema);