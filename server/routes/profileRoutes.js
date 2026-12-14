
const express = require("express");
const router = express.Router();

const {
  getMyProfile,
  updateMyProfile,
  getMySkillOffers,
  getMyCompletedSessions
} = require("../controllers/profileController");
const authenticate = require("../middleware/authMiddleware");

// View My Profile
// Update My Profile
router.patch("/", authenticate, updateMyProfile);
router.get("/", authenticate, getMyProfile);
// View My Skill Offers
router.get("/my-skills", authenticate, getMySkillOffers);
router.get("/completed-sessions", authenticate, getMyCompletedSessions);

module.exports = router;
