import express from "express";
import {
  getCart,
  addItem,
  updateItemQuantity,
  removeItem,
  clearCart,
} from "../controllers/cart.controller.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, getCart);
router.post("/additem", protect, addItem);
router.put("/update/:productId", protect, updateItemQuantity);
router.delete("/remove/:productId", protect, removeItem);
router.delete("/clear", protect, clearCart);

export default router;
