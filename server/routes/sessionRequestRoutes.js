const express = require("express");
const router = express.Router();

const {
    createSessionRequest,
    getSentRequests,
    getReceivedRequests,
    acceptSessionRequest,
    confirmSessionCompletion,
    rejectSessionRequest
} = require("../controllers/sessionRequestController");

const authenticate = require("../middleware/authMiddleware");

// Create a new session request
router.post("/", authenticate, createSessionRequest);

// View requests sent by the logged-in user
router.get("/sent", authenticate, getSentRequests);

// View requests received by the logged-in user
router.get("/received", authenticate, getReceivedRequests);

// Accept a session request
router.patch("/:id/accept", authenticate, acceptSessionRequest);

// Reject a session request
router.patch("/:id/reject", authenticate, rejectSessionRequest);
router.patch("/:id/confirm-completion", authenticate, confirmSessionCompletion);

module.exports = router;