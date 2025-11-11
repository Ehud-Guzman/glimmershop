import jwt from "jsonwebtoken";
import User from "../models/User.js";
import rateLimit from "express-rate-limit";
import { body, validationResult } from "express-validator";

// ---------------------------
// 🔐 JWT Utilities
// ---------------------------
const generateAccessToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

const generateRefreshToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: "7d",
  });

// ---------------------------
// ⚡ Rate Limiters
// ---------------------------
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // max 10 requests per IP
  message: { success: false, message: "Too many attempts, try later" },
});

// ---------------------------
// ✅ Register
// ---------------------------
export const registerUser = [
  // Validation
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be 6+ chars"),
  body("role").optional().isIn(["user", "admin"]).withMessage("Invalid role"),

  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    try {
      const { name, email, password, role } = req.body;

      const existingUser = await User.findOne({ email });
      if (existingUser)
        return res.status(400).json({ success: false, message: "Email already registered" });

      const user = await User.create({ name, email, password, role });

      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken(user);

      user.refreshToken = refreshToken;
      await user.save();

      res.status(201).json({
        success: true,
        user: { _id: user._id, name: user.name, email: user.email, role: user.role },
        tokens: { accessToken, refreshToken },
      });
    } catch (error) {
      console.error("❌ registerUser:", error.message);
      res.status(500).json({ success: false, message: "Server error" });
    }
  },
];

// ---------------------------
// ✅ Login
// ---------------------------
export const loginUser = [
  body("email").isEmail().withMessage("Valid email required"),
  body("password").notEmpty().withMessage("Password required"),

  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user || !(await user.matchPassword(password)))
        return res.status(401).json({ success: false, message: "Invalid credentials" });

      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken(user);

      user.refreshToken = refreshToken;
      await user.save();

      res.status(200).json({
        success: true,
        user: { _id: user._id, name: user.name, email: user.email, role: user.role },
        tokens: { accessToken, refreshToken },
      });
    } catch (error) {
      console.error("❌ loginUser:", error.message);
      res.status(500).json({ success: false, message: "Server error" });
    }
  },
];

// ---------------------------
// 🔁 Refresh Access Token
// ---------------------------
export const refreshAccessToken = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken)
    return res.status(401).json({ success: false, message: "No refresh token provided" });

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.id);
    if (!user || user.refreshToken !== refreshToken)
      return res.status(403).json({ success: false, message: "Invalid refresh token" });

    const newAccessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user);

    user.refreshToken = newRefreshToken;
    await user.save();

    res.status(200).json({ success: true, tokens: { accessToken: newAccessToken, refreshToken: newRefreshToken } });
  } catch (error) {
    console.error("❌ refreshAccessToken:", error.message);
    res.status(403).json({ success: false, message: "Refresh token expired or invalid" });
  }
};

// ---------------------------
// 🚪 Logout
// ---------------------------
export const logoutUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    user.refreshToken = null;
    await user.save();

    res.status(200).json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    console.error("❌ logoutUser:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// ---------------------------
// ✅ Verify User (for frontend auth check)
// ---------------------------
export const verifyUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password -refreshToken");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    res.status(200).json({ success: true, user });
  } catch (error) {
    console.error("❌ verifyUser:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
