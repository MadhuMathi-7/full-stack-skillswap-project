
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { z } = require("zod");

// Registration validation
const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must have at least 2 characters"),

  email: z.string().trim().email("Enter a valid email").transform(
    (value) => value.toLowerCase()
  ),

  password: z.string().min(8, "Password must have at least 8 characters")
});

// Register controller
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

    // 3. Hash the password
    const passwordHash = await bcrypt.hash(password, 10);

    // 4. Create user in MongoDB
    const user = await User.create({
      name,
      email,
      passwordHash
    });

    // 5. Generate JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 6. Return response without password hash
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

    // Handle duplicate email race condition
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

module.exports = { registerUser };
