
const mongoose = require("mongoose");

const sessionRequestSchema = new mongoose.Schema(
  {
    // Skill offer selected by the requester
    offer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SkillOffer",
      required: true
    },

    // User who wants to learn
    requester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // User who will teach
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Requested session duration
    hours: {
      type: Number,
      required: true,
      min: 1,
      max: 3
    },

    // Message from the requester
    message: {
      type: String,
      required: true,
      trim: true
    },

    // Current request status
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "declined",
        "cancelled",
        "completed"
      ],
      default: "pending"
    },
    requesterConfirmedCompletion: {
       type: Boolean,
       default: false
    },

    providerConfirmedCompletion: {
       type: Boolean,
       default: false
    },

    completedAt: {
        type: Date,
        default: null
    }
  },
  {
    timestamps: true
  }
);

const SessionRequest = mongoose.model(
  "SessionRequest",
  sessionRequestSchema
);

module.exports = SessionRequest;
