import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import { logAction } from "./log.utils.js"; // centralized logging

// ---------------------------
// 🛒 Get user cart
export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
    res.status(200).json({
      success: true,
      cart: cart || { items: [] },
    });
  } catch (error) {
    console.error("❌ getCart error:", error.message);
    res.status(500).json({ success: false, message: "Failed to fetch cart" });
  }
};

// ---------------------------
// ➕ Add item to cart
export const addItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId || !quantity)
      return res.status(400).json({ success: false, message: "Product ID and quantity required" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    if (quantity > product.stock)
      return res.status(400).json({ success: false, message: "Quantity exceeds stock" });

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = new Cart({ user: req.user._id, items: [] });

    const existingItem = cart.items.find(i => i.product.toString() === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
      existingItem.price = product.price;
    } else {
      cart.items.push({ product: productId, quantity, price: product.price });
    }

    await cart.save();
    const populatedCart = await cart.populate("items.product");

    await logAction(req.user, "ADDED_ITEM_TO_CART", { productId, quantity });

    res.status(200).json({ success: true, cart: populatedCart });
  } catch (error) {
    console.error("❌ addItem error:", error.message);
    res.status(500).json({ success: false, message: "Failed to add item to cart" });
  }
};

// ---------------------------
// ♻️ Update item quantity
export const updateItemQuantity = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    const item = cart.items.find(i => i.product.toString() === productId);
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    if (quantity > product.stock)
      return res.status(400).json({ success: false, message: "Quantity exceeds stock" });

    item.quantity = quantity;
    item.price = product.price;

    await cart.save();
    const populatedCart = await cart.populate("items.product");

    await logAction(req.user, "UPDATED_CART_ITEM", { productId, quantity });

    res.status(200).json({ success: true, cart: populatedCart });
  } catch (error) {
    console.error("❌ updateItemQuantity error:", error.message);
    res.status(500).json({ success: false, message: "Failed to update cart item" });
  }
};

// ---------------------------
// ❌ Remove item from cart
export const removeItem = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.items = cart.items.filter(i => i.product.toString() !== productId);
    await cart.save();
    const populatedCart = await cart.populate("items.product");

    await logAction(req.user, "REMOVED_CART_ITEM", { productId });

    res.status(200).json({ success: true, cart: populatedCart });
  } catch (error) {
    console.error("❌ removeItem error:", error.message);
    res.status(500).json({ success: false, message: "Failed to remove item" });
  }
};

// ---------------------------
// 🧹 Clear cart
export const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.items = [];
    await cart.save();

    await logAction(req.user, "CLEARED_CART");

    res.status(200).json({ success: true, message: "Cart cleared successfully" });
  } catch (error) {
    console.error("❌ clearCart error:", error.message);
    res.status(500).json({ success: false, message: "Failed to clear cart" });
  }
};
