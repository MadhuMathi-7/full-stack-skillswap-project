
const express = require("express");
const router = express.Router();

const {
    createSkillOffer,
    getAllSkillOffers,
    getMySkillOffers,
    getSkillOfferById,
    updateSkillOffer,
    deleteSkillOffer
} = require("../controllers/skillOfferController");

const authenticate = require("../middleware/authMiddleware");

// Create a skill offer
router.post("/", authenticate, createSkillOffer);

// Get all skill offers
router.get("/", getAllSkillOffers);
// Get logged-in user's skill offers
router.get("/my-skills", authenticate, getMySkillOffers);

// Get a single skill offer
router.get("/:id", getSkillOfferById);

// Update a skill offer
router.put("/:id", authenticate, updateSkillOffer);

// Delete a skill offer
router.delete("/:id", authenticate, deleteSkillOffer);


module.exports = router;
