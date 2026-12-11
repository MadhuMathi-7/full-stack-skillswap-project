const LedgerEntry = require("../models/LedgerEntry");
const SessionRequest = require("../models/SessionRequest");
const SkillOffer = require("../models/SkillOffer");
const { z } = require("zod");

// Validation schema for creating a session request
const sessionRequestSchema = z.object({
    offerId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid skill offer ID"),
    hours: z.number().int().min(1).max(3),
    message: z.string().trim().min(5, "Message must have at least 5 characters")
});

// 1. Create Session Request
const createSessionRequest = async (req, res) => {
    try {
        const result = sessionRequestSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: "Validation failed",
                errors: result.error.issues
            });
        }

        const { offerId, hours, message } = result.data;

        const skillOffer = await SkillOffer.findById(offerId);

        if (!skillOffer) {
            return res.status(404).json({
                message: "Skill offer not found"
            });
        }

        if (skillOffer.user.toString() === req.user._id.toString()) {
            return res.status(400).json({
                message: "You cannot request your own skill offer"
            });
        }
        // Calculate requester's available balance
const receivedEntries = await LedgerEntry.find({
    to: req.user._id
});

const spentEntries = await LedgerEntry.find({
    from: req.user._id
});

const totalReceived = receivedEntries.reduce(
    (total, entry) => total + entry.hours,
    0
);

const totalSpent = spentEntries.reduce(
    (total, entry) => total + entry.hours,
    0
);

const balance = totalReceived - totalSpent;

// Check whether the requester has enough hours
if (balance < hours) {
    return res.status(400).json({
        message: "Insufficient time balance",
        availableHours: balance,
        requiredHours: hours
    });
}

        const sessionRequest = await SessionRequest.create({
            offer: skillOffer._id,
            requester: req.user._id,
            provider: skillOffer.user,
            hours,
            message
        });

        return res.status(201).json({
            message: "Session request created successfully",
            sessionRequest
        });

    } catch (error) {
        console.error("Create session request error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// 2. Get Sent Requests
const getSentRequests = async (req, res) => {
    try {
        const requests = await SessionRequest.find({
            requester: req.user._id
        })
            .populate("offer", "title category level")
            .populate("provider", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: requests.length,
            requests
        });

    } catch (error) {
        console.error("Get sent requests error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// 3. Get Received Requests
const getReceivedRequests = async (req, res) => {
    try {
        const requests = await SessionRequest.find({
            provider: req.user._id
        })
            .populate("offer", "title category level")
            .populate("requester", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: requests.length,
            requests
        });

    } catch (error) {
        console.error("Get received requests error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// 4. Accept Session Request
const acceptSessionRequest = async (req, res) => {
    try {
        const sessionRequest = await SessionRequest.findById(req.params.id);

        if (!sessionRequest) {
            return res.status(404).json({
                message: "Session request not found"
            });
        }

        if (sessionRequest.provider.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to accept this request"
            });
        }

        if (sessionRequest.status !== "pending") {
            return res.status(400).json({
                message: "Only pending requests can be accepted"
            });
        }

        sessionRequest.status = "accepted";
        await sessionRequest.save();

        return res.status(200).json({
            message: "Session request accepted successfully",
            sessionRequest
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid session request ID"
            });
        }

        console.error("Accept request error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// 5. Reject Session Request
const rejectSessionRequest = async (req, res) => {
    try {
        const sessionRequest = await SessionRequest.findById(req.params.id);

        if (!sessionRequest) {
            return res.status(404).json({
                message: "Session request not found"
            });
        }

        if (sessionRequest.provider.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to reject this request"
            });
        }

        if (sessionRequest.status !== "pending") {
            return res.status(400).json({
                message: "Only pending requests can be rejected"
            });
        }

        sessionRequest.status = "declined";
        await sessionRequest.save();

        return res.status(200).json({
            message: "Session request rejected successfully",
            sessionRequest
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid session request ID"
            });
        }

        console.error("Reject request error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
const confirmSessionCompletion = async (req, res) => {
  try {
    const { id } = req.params;

    const sessionRequest = await SessionRequest.findById(id);

    if (!sessionRequest) {
      return res.status(404).json({
        message: "Session request not found",
      });
    }

    if (sessionRequest.status !== "accepted") {
      return res.status(400).json({
        message: "Only accepted sessions can be completed",
      });
    }

    const userId = req.user._id.toString();

    const requesterId = sessionRequest.requester.toString();
    const providerId = sessionRequest.provider.toString();

    if (userId === requesterId) {
      if (sessionRequest.requesterConfirmedCompletion) {
        return res.status(400).json({
          message: "You have already confirmed completion",
        });
      }

      sessionRequest.requesterConfirmedCompletion = true;
    } else if (userId === providerId) {
      if (sessionRequest.providerConfirmedCompletion) {
        return res.status(400).json({
          message: "You have already confirmed completion",
        });
      }

      sessionRequest.providerConfirmedCompletion = true;
    } else {
      return res.status(403).json({
        message: "You are not allowed to confirm this session",
      });
    }

    if (
  sessionRequest.requesterConfirmedCompletion &&
  sessionRequest.providerConfirmedCompletion
) {
  // Check whether a transaction already exists
  const existingEntry = await LedgerEntry.findOne({
    type: "session",
    request: sessionRequest._id
  });

  // Create one transaction only
  if (!existingEntry) {
    await LedgerEntry.create({
      hours: sessionRequest.hours,
      type: "session",
      from: sessionRequest.requester,
      to: sessionRequest.provider,
      request: sessionRequest._id
    });
  }

  sessionRequest.status = "completed";
  sessionRequest.completedAt = new Date();
}

    await sessionRequest.save();

    return res.status(200).json({
      message:
        sessionRequest.status === "completed"
          ? "Session completed successfully"
          : "Completion confirmed. Waiting for the other user.",
      sessionRequest,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error confirming session completion",
      error: error.message,
    });
  }
};

module.exports = {
    createSessionRequest,
    getSentRequests,
    getReceivedRequests,
    acceptSessionRequest,
    confirmSessionCompletion,
    rejectSessionRequest
};
