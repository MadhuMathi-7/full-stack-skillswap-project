
const mongoose = require("mongoose");

const ledgerEntrySchema = new mongoose.Schema(
  {
    hours: {
      type: Number,
      required: true,
      min: 1
    },

    type: {
      type: String,
      enum: ["signup", "session"],
      required: true
    },

    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    request: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SessionRequest",
      default: null
    }
  },
  {
    timestamps: true
  }
);

const LedgerEntry = mongoose.model(
  "LedgerEntry",
  ledgerEntrySchema
);
// Prevent duplicate session transactions
ledgerEntrySchema.index(
  { type: 1, request: 1 },
  {
    unique: true,
    partialFilterExpression: {
      type: "session"
    }
  }
);
module.exports = LedgerEntry;
