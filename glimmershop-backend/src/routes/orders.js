// src/routes/orders.js
import express from 'express';
import {
  createOrder,
  getOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} from '../controllers/order.controller.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// ---------------------------
// Admin routes
// ---------------------------

// Get all orders (admin) with optional query params:
// status=[pending|processing|shipped|delivered|cancelled]
// userId=<userId> | productId=<productId>
// startDate=<YYYY-MM-DD> | endDate=<YYYY-MM-DD>
// page=<number, default 1> | limit=<number, default 20>
router.get('/admin/all', protect, adminOnly, getAllOrders);

// Update order status (admin only)
router.put('/:id/status', protect, adminOnly, updateOrderStatus);

// ---------------------------
// User routes
// ---------------------------

// Create order
router.post('/', protect, createOrder);

// Get all orders of logged-in user with optional query params:
// status=<status> | startDate=<YYYY-MM-DD> | endDate=<YYYY-MM-DD>
// page=<number, default 1> | limit=<number, default 10>
router.get('/', protect, getOrders);

// Get single order (user or admin)
router.get('/:id', protect, getOrderById);

export default router;
