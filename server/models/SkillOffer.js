
const mongoose = require("mongoose");

const skillOfferSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      required: true
    }
  },
  {
    timestamps: true
  }
);

const SkillOffer = mongoose.model("SkillOffer", skillOfferSchema);

module.exports = SkillOffer;
