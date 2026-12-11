const LedgerEntry = require("../models/LedgerEntry");

// Get Transaction History
const getTransactionHistory = async (req, res) => {
    try {
        const transactions = await LedgerEntry.find({
            $or: [
                { from: req.user._id },
                { to: req.user._id }
            ]
        })
            .populate("from", "name email")
            .populate("to", "name email")
            .populate({
                path: "request",
                select: "hours status completedAt offer",
                populate: {
                    path: "offer",
                    select: "title category"
                }
            })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: transactions.length,
            transactions
        });

    } catch (error) {
        console.error("Get transaction history error:", error);

        return res.status(500).json({
            message: "Error fetching transaction history"
        });
    }
};

module.exports = {
    getTransactionHistory
};