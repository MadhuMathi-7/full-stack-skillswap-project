const express = require("express");
const router = express.Router();

const {
    getTransactionHistory
} = require("../controllers/ledgerController");

const authenticate = require("../middleware/authMiddleware");

// Get logged-in user's transaction history
router.get("/", authenticate, getTransactionHistory);

module.exports = router;