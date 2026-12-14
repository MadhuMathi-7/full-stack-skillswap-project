
const User = require("../models/User");
const LedgerEntry = require("../models/LedgerEntry");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { z } = require("zod");

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign(
    { userId: userId },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// Registration validation
const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must have at least 2 characters"),

  email: z.string().trim().email("Enter a valid email").transform(
    (value) => value.toLowerCase()
  ),

  password: z.string().min(8, "Password must have at least 8 characters")
});

// Login validation
const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email").transform(
    (value) => value.toLowerCase()
  ),

  password: z.string().min(8, "Password must have at least 8 characters")
});

// REGISTER USER
const registerUser = async (req, res) => {
  try {
    // 1. Validate input
    const result = registerSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path[0],
          message: issue.message
        }))
      });
    }

    const { name, email, password } = result.data;

    // 2. Check whether email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    // 3. Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // 4. Create user
    const user = await User.create({
      name,
      email,
      passwordHash
    });

    // 5. Give new user 2 signup hours
    try {
      await LedgerEntry.create({
        hours: 2,
        type: "signup",
        to: user._id
      });
    } catch (ledgerError) {
      // Remove user if signup ledger creation fails
      await User.findByIdAndDelete(user._id);

      console.error("Signup ledger error:", ledgerError);

      return res.status(500).json({
        message: "Failed to initialize signup hours"
      });
    }

    // 6. Generate JWT token
    const token = generateToken(user._id);

    // 7. Return successful response
    return res.status(201).json({
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Registration error:", error);

    // Handle duplicate email error
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};

// LOGIN USER
const loginUser = async (req, res) => {
  try {
    // 1. Validate input
    const result = loginSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues
      });
    }

    const { email, password } = result.data;

    // 2. Find user by email
    // Explicitly select passwordHash because User schema may use select: false
    const user = await User.findOne({ email }).select("+passwordHash");

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // 3. Compare password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // 4. Generate JWT
    const token = generateToken(user._id);

    // 5. Return response
    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Login failed"
    });
  }
};

// GET LOGGED-IN USER PROFILE
const getMe = async (req, res) => {
  try {
    // User is attached by authentication middleware
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Calculate balance from ledger entries
    const ledgerEntries = await LedgerEntry.find({
      to: user._id
    });

    const receivedHours = ledgerEntries.reduce(
      (total, entry) => total + entry.hours,
      0
    );

    const givenEntries = await LedgerEntry.find({
      from: user._id
    });

    const givenHours = givenEntries.reduce(
      (total, entry) => total + entry.hours,
      0
    );

    const balance = receivedHours - givenHours;

    return res.status(200).json({
      message: "Profile fetched successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        bio: user.bio
      },
      balance
    });

  } catch (error) {
    console.error("Profile error:", error);

    return res.status(500).json({
      message: "Unable to fetch profile"
    });
  }
};

// UPDATE USER PROFILE
const updateProfile = async (req, res) => {
  try {
    const updateSchema = z.object({
      name: z.string().trim().min(2, "Name must have at least 2 characters").optional(),
      bio: z.string().trim().max(300, "Bio cannot exceed 300 characters").optional()
    }).refine(
      (data) => data.name !== undefined || data.bio !== undefined,
      { message: "Provide at least one field to update" }
    );

    const result = updateSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues
      });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      result.data,
      {
        new: true,
        runValidators: true
      }
    ).select("-passwordHash");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json({
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        bio: user.bio
      }
    });

  } catch (error) {
    console.error("Update profile error:", error);

    return res.status(500).json({
      message: "Unable to update profile"
    });
  }
};

// Export all controllers
module.exports = {
  registerUser,
  loginUser,
  getMe,
  updateProfile
};