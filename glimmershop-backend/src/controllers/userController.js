import User from "../models/User.js";
import bcrypt from "bcryptjs";
import Log from "../models/Logs.js";
import { sendEmail } from "../utils/email.js";
import { body, validationResult } from "express-validator";
import sanitizeHtml from 'sanitize-html';

// 🔹 Input Sanitization Utility
const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return sanitizeHtml(input, {
    allowedTags: [], // No HTML tags allowed
    allowedAttributes: {},
    allowedIframeHostnames: []
  }).trim().substring(0, 255); // Limit length
};

// 🔹 Email Validation
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// 🔹 Centralized logging utility
const logAction = async (actor, action, target, metadata = {}) => {
  try {
    await Log.create({
      action,
      actor: { id: actor._id, name: actor.name, email: actor.email },
      target: { id: target?._id, name: target?.name, email: target?.email },
      metadata,
    });
  } catch (err) {
    console.error("Logging failed:", err.message);
  }
};

// ---------------------------
// VALIDATION MIDDLEWARE
// ---------------------------

export const validateProfileUpdate = [
  body('name')
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters')
    .custom((value) => {
      // Check for HTML/script tags
      if (/<script|<\/script|javascript:|on\w+=/i.test(value)) {
        throw new Error('Invalid characters in name');
      }
      return true;
    }),
  
  body('email')
    .optional()
    .isEmail()
    .withMessage('Please provide a valid email'),
  
  body('password')
    .optional()
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters')
];

// ---------------------------
// GET USERS (admin, paginated + search)
export const getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;
    
    // Validate and sanitize inputs
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit))); // Max 100 per page
    const sanitizedSearch = sanitizeInput(search);

    const query = {
      isDeleted: false,
      $or: [
        { name: { $regex: sanitizedSearch, $options: "i" } },
        { email: { $regex: sanitizedSearch, $options: "i" } },
      ],
    };

    const skip = (pageNum - 1) * limitNum;

    const users = await User.find(query)
      .select("-password -refreshToken")
      .limit(limitNum)
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await User.countDocuments(query);

    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
      users,
    });
  } catch (error) {
    console.error("Get users error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
      // Removed detailed error message for security
    });
  }
};

// GET SINGLE USER
export const getUserById = async (req, res) => {
  try {
    // Validate user ID format
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ success: false, message: "Invalid user ID" });
    }

    const user = await User.findById(req.params.id).select("-password -refreshToken");
    if (!user || user.isDeleted) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, user });
  } catch (error) {
    console.error("Get user by ID error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
};

// UPDATE PROFILE (self) - FIXED VERSION
export const updateProfile = [
  validateProfileUpdate,
  
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array()
        });
      }

      const user = await User.findById(req.user.id);
      if (!user) {
        return res.status(404).json({ success: false, message: "User not found" });
      }

      // Sanitize and update fields safely
      if (req.body.name) {
        user.name = sanitizeInput(req.body.name);
      }

      if (req.body.email) {
        const sanitizedEmail = sanitizeInput(req.body.email);
        
        // Validate email format
        if (!isValidEmail(sanitizedEmail)) {
          return res.status(400).json({ 
            success: false, 
            message: "Please provide a valid email address" 
          });
        }

        // Check if email is already taken by another user
        const existingUser = await User.findOne({ 
          email: sanitizedEmail, 
          _id: { $ne: user._id } 
        });
        
        if (existingUser) {
          return res.status(400).json({ 
            success: false, 
            message: "Email is already registered" 
          });
        }

        user.email = sanitizedEmail.toLowerCase();
      }

      if (req.body.password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(req.body.password, salt);
      }

      await user.save();

      // Email notification
      try {
        await sendEmail(
          user.email,
          "Profile Updated",
          `<p>Hi ${user.name}, your profile has been updated successfully.</p>`
        );
      } catch (emailError) {
        console.error("Email sending failed:", emailError);
        // Don't fail the request if email fails
      }

      await logAction(req.user, "UPDATED_PROFILE", user);

      res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user: { 
          _id: user._id, 
          name: user.name, 
          email: user.email, 
          role: user.role 
        },
      });
    } catch (error) {
      console.error("Update profile error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Server error" 
      });
    }
  }
];

// UPDATE USER (admin) - FIXED VERSION
export const updateUser = [
  validateProfileUpdate,
  body('role')
    .optional()
    .isIn(['user', 'admin'])
    .withMessage('Role must be either user or admin'),

  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array()
        });
      }

      // Validate user ID format
      if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ success: false, message: "Invalid user ID" });
      }

      const user = await User.findById(req.params.id);
      if (!user || user.isDeleted) {
        return res.status(404).json({ success: false, message: "User not found" });
      }

      const oldRole = user.role;

      // Sanitize and update fields safely
      if (req.body.name) {
        user.name = sanitizeInput(req.body.name);
      }

      if (req.body.email) {
        const sanitizedEmail = sanitizeInput(req.body.email);
        
        if (!isValidEmail(sanitizedEmail)) {
          return res.status(400).json({ 
            success: false, 
            message: "Please provide a valid email address" 
          });
        }

        // Check if email is already taken by another user
        const existingUser = await User.findOne({ 
          email: sanitizedEmail, 
          _id: { $ne: user._id } 
        });
        
        if (existingUser) {
          return res.status(400).json({ 
            success: false, 
            message: "Email is already registered" 
          });
        }

        user.email = sanitizedEmail.toLowerCase();
      }

      if (req.body.role) {
        user.role = req.body.role;
      }

      await user.save();

      await logAction(req.user, "UPDATED_USER", user);
      if (oldRole !== user.role) {
        await logAction(req.user, "CHANGED_ROLE", user, { newRole: user.role });
      }

      res.status(200).json({ 
        success: true, 
        message: "User updated successfully", 
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          isDeleted: user.isDeleted
        }
      });
    } catch (error) {
      console.error("Update user error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Server error" 
      });
    }
  }
];

// SOFT DELETE USER (admin) - Already secure, but improved error handling
export const deleteUser = async (req, res) => {
  try {
    // Validate user ID format
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ success: false, message: "Invalid user ID" });
    }

    const user = await User.findById(req.params.id);
    if (!user || user.isDeleted) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Prevent self-deletion
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ 
        success: false, 
        message: "Cannot delete your own account" 
      });
    }

    user.isDeleted = true;
    await user.save();

    await logAction(req.user, "DELETED_USER", user);

    res.status(200).json({ success: true, message: "User soft-deleted successfully" });
  } catch (error) {
    console.error("Delete user error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
};

// RESTORE USER (admin) - Already secure, but improved error handling
export const restoreUser = async (req, res) => {
  try {
    // Validate user ID format
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ success: false, message: "Invalid user ID" });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.isDeleted = false;
    await user.save();

    await logAction(req.user, "RESTORED_USER", user);

    res.status(200).json({ success: true, message: "User restored successfully" });
  } catch (error) {
    console.error("Restore user error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
};