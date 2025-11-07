import express from "express";
import {
  getUsers,
  getUserById,
  updateProfile,
  updateUser,
  deleteUser,
  restoreUser,
} from "../controllers/userController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🧍‍♂️ USER SELF ROUTES
router.get("/profile", protect, (req, res) => res.json(req.user));
router.put("/profile", protect, updateProfile);

// 🧑‍💼 ADMIN MANAGEMENT ROUTES
router.get("/", protect, adminOnly, getUsers);              // List all users
router.get("/:id", protect, adminOnly, getUserById);        // View single user
router.put("/:id", protect, adminOnly, updateUser);         // Edit any user
router.delete("/:id", protect, adminOnly, deleteUser);      // Soft delete user
router.put("/:id/restore", protect, adminOnly, restoreUser); // Restore deleted user

export default router;
