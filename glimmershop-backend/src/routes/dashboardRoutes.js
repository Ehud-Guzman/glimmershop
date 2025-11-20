import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js"; // ADD THIS IMPORT

const router = express.Router();

// GET /api/admin/dashboard/stats
router.get("/stats", protect, adminOnly, (req, res) => { // ADD MIDDLEWARE HERE
  // Dummy data for now — replace with real DB queries later
  const stats = {
    users: 120,      // total users
    orders: 45,      // total orders
    revenue: 15000,  // total revenue in currency units
    products: 78     // total products
  };

  res.json(stats);
});

export default router;