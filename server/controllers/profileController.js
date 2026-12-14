
const User = require("../models/User");
const SessionRequest = require("../models/SessionRequest");

// View My Profile
const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select(
      "name email bio location profilePicture createdAt"
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json({
      message: "Profile fetched successfully",
      profile: user
    });
  } catch (error) {
    console.error("Get profile error:", error);

    return res.status(500).json({
      message: "Error fetching profile"
    });
  }
};

const updateMyProfile = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "bio",
      "location",
      "profilePicture"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide at least one field to update"
      });
    }

    if (
      updates.name !== undefined &&
      (typeof updates.name !== "string" || updates.name.trim().length < 2)
    ) {
      return res.status(400).json({
        message: "Name must have at least 2 characters"
      });
    }

    for (const field of ["bio", "location", "profilePicture"]) {
      if (updates[field] !== undefined && typeof updates[field] !== "string") {
        return res.status(400).json({
          message: `${field} must be a string`
        });
      }
    }

    for (const field of Object.keys(updates)) {
      if (typeof updates[field] === "string") {
        updates[field] = updates[field].trim();
      }
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("name email bio location profilePicture createdAt");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json({
      message: "Profile updated successfully",
      profile: user
    });

  } catch (error) {
    console.error("Update profile error:", error);

    return res.status(500).json({
      message: "Error updating profile"
    });
  }
};

const SkillOffer = require("../models/SkillOffer");

// View My Skill Offers
const getMySkillOffers = async (req, res) => {
  try {
    const offers = await SkillOffer.find({
      user: req.userId
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Your skill offers fetched successfully",
      count: offers.length,
      offers
    });

  } catch (error) {
    console.error("Get my skill offers error:", error);

    return res.status(500).json({
      message: "Error fetching your skill offers"
    });
  }
};

const getMyCompletedSessions = async (req, res) => {
  try {
    const sessions = await SessionRequest.find({
      $or: [
        { requester: req.userId },
        { provider: req.userId }
      ],
      status: "completed"
    })
      .populate("requester", "name email")
      .populate("provider", "name email")
      .populate("offer", "title category level")
      .sort({ completedAt: -1 });

    return res.status(200).json({
      message: "Completed sessions fetched successfully",
      count: sessions.length,
      sessions
    });

  } catch (error) {
    console.error("Get completed sessions error:", error);

    return res.status(500).json({
      message: "Error fetching completed sessions"
    });
  }
};


module.exports = {
  getMyProfile,
  updateMyProfile,
  getMySkillOffers,
  getMyCompletedSessions
};
