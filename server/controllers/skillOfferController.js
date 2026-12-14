
const SkillOffer = require("../models/SkillOffer");
const { z } = require("zod");

// Validation schema
const skillOfferSchema = z.object({
    title: z.string().trim().min(3, "Title must have at least 3 characters"),
    description: z.string().trim().min(10, "Description must have at least 10 characters"),
    category: z.string().trim().min(2, "Category is required"),
    level: z.enum(["Beginner", "Intermediate", "Advanced"])
});

// 1. Create Skill Offer
const createSkillOffer = async (req, res) => {
    try {
        const result = skillOfferSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: "Validation failed",
                errors: result.error.issues
            });
        }

        const skillOffer = await SkillOffer.create({
            ...result.data,
            user: req.user._id
        });

        return res.status(201).json({
            message: "Skill offer created successfully",
            skillOffer
        });
    } catch (error) {
        console.error("Create skill offer error:", error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// 2. Get All Skill Offers
const getAllSkillOffers = async (req, res) => {
    try {
        const skillOffers = await SkillOffer.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: skillOffers.length,
            skillOffers
        });
    } catch (error) {
        console.error("Get skill offers error:", error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// Get My Skill Offers
const getMySkillOffers = async (req, res) => {
    try {
        const skillOffers = await SkillOffer.find({
            user: req.user._id
        })
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: skillOffers.length,
            skillOffers
        });
    } catch (error) {
        console.error("Get my skill offers error:", error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


// 3. Get Skill Offer By ID
const getSkillOfferById = async (req, res) => {
    try {
        const skillOffer = await SkillOffer.findById(req.params.id)
            .populate("user", "name email");

        if (!skillOffer) {
            return res.status(404).json({
                message: "Skill offer not found"
            });
        }

        return res.status(200).json({ skillOffer });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid skill offer ID"
            });
        }

        console.error("Get skill offer error:", error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// 4. Update Skill Offer
const updateSkillOffer = async (req, res) => {
    try {
        const result = skillOfferSchema.partial().safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: "Validation failed",
                errors: result.error.issues
            });
        }

        if (Object.keys(result.data).length === 0) {
            return res.status(400).json({
                message: "Provide at least one field to update"
            });
        }

        const skillOffer = await SkillOffer.findById(req.params.id);

        if (!skillOffer) {
            return res.status(404).json({
                message: "Skill offer not found"
            });
        }

        if (skillOffer.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to update this skill offer"
            });
        }

        Object.assign(skillOffer, result.data);
        await skillOffer.save();

        return res.status(200).json({
            message: "Skill offer updated successfully",
            skillOffer
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid skill offer ID"
            });
        }

        console.error("Update skill offer error:", error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// 5. Delete Skill Offer
const deleteSkillOffer = async (req, res) => {
    try {
        const skillOffer = await SkillOffer.findById(req.params.id);

        if (!skillOffer) {
            return res.status(404).json({
                message: "Skill offer not found"
            });
        }

        if (skillOffer.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to delete this skill offer"
            });
        }

        await skillOffer.deleteOne();

        return res.status(200).json({
            message: "Skill offer deleted successfully"
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid skill offer ID"
            });
        }

        console.error("Delete skill offer error:", error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = {
    createSkillOffer,
    getAllSkillOffers,
    getMySkillOffers,
    getSkillOfferById,
    updateSkillOffer,
    deleteSkillOffer
};
