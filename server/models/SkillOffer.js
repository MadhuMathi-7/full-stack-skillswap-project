
const mongoose = require("mongoose");

const skillOfferSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Music",
        "Languages",
        "Tech",
        "Cooking",
        "Crafts",
        "Fitness",
        "Academic",
        "Other"
      ]
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

const SkillOffer = mongoose.model(
  "SkillOffer",
  skillOfferSchema
);

module.exports = SkillOffer;
