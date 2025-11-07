import User from "../models/User.js";
import bcrypt from "bcryptjs";
import Log from "../models/Logs.js";
import { sendEmail } from "../utils/email.js";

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
// GET USERS (admin, paginated + search)
export const getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;
    const query = {
      isDeleted: false,
      $or: [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ],
    };

    const skip = (Number(page) - 1) * Number(limit);

    const users = await User.find(query)
      .select("-password")
      .limit(Number(limit))
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await User.countDocuments(query);

    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / limit),
      users,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// GET SINGLE USER
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user || user.isDeleted) return res.status(404).json({ success: false, message: "User not found" });

    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// UPDATE PROFILE (self)
export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    ["name", "email"].forEach(field => {
      if (req.body[field]) user[field] = req.body[field];
    });

    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(req.body.password, salt);
    }

    await user.save();

    // Email notification
    await sendEmail(
      user.email,
      "Profile Updated",
      `<p>Hi ${user.name}, your profile has been updated successfully.</p>`
    );

    await logAction(req.user, "UPDATED_PROFILE", user);

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: { _id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// UPDATE USER (admin)
export const updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user || user.isDeleted) return res.status(404).json({ success: false, message: "User not found" });

    const oldRole = user.role;
    ["name", "email", "role"].forEach(field => {
      if (req.body[field]) user[field] = req.body[field];
    });

    await user.save();

    await logAction(req.user, "UPDATED_USER", user);
    if (oldRole !== user.role) await logAction(req.user, "CHANGED_ROLE", user, { newRole: user.role });

    res.status(200).json({ success: true, message: "User updated successfully", user });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// SOFT DELETE USER (admin)
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user || user.isDeleted) return res.status(404).json({ success: false, message: "User not found" });

    user.isDeleted = true;
    await user.save();

    await logAction(req.user, "DELETED_USER", user);

    res.status(200).json({ success: true, message: "User soft-deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// RESTORE USER (admin)
export const restoreUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    user.isDeleted = false;
    await user.save();

    await logAction(req.user, "RESTORED_USER", user);

    res.status(200).json({ success: true, message: "User restored successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};
