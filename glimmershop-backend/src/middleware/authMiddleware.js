// src/middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// 🔹 Protect routes (any logged-in user)
export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized — no token" });
  }

  try {
    // Decode token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch user from DB
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found — invalid token" });
    }

    // Attach user to request
    req.user = user;

    // Optional: auto-derive isAdmin from role if not present
    if (req.user.role === "admin") {
      req.user.isAdmin = true;
    }

    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    res.status(401).json({ message: "Not authorized — invalid or expired token" });
  }
};

// 🔹 Admin-only access
export const adminOnly = (req, res, next) => {
  if (req.user?.role === "admin" || req.user?.isAdmin) {
    next();
  } else {
    res.status(403).json({ message: "Access denied — admin only" });
  }
};
