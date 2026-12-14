const ledgerRoutes = require("./routes/ledgerRoutes");
const profileRoutes = require("./routes/profileRoutes");
const sessionRequestRoutes = require("./routes/sessionRequestRoutes");
const skillOfferRoutes = require("./routes/skillOfferRoutes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/skills", skillOfferRoutes);
app.use("/api/session-requests", sessionRequestRoutes);
app.use("/api/ledger", ledgerRoutes);
app.use("/api/profile", profileRoutes);
// Authentication routes
app.use("/api/auth", authRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Welcome to SkillSwap Backend!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
