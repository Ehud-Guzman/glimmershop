import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import { sendEmail, generateOrderConfirmationEmail } from "../utils/email.js";
import { logAction } from "./log.utils.js";

// ---------------------------
// 🛒 Create order
export const createOrder = async (req, res) => {
  try {
    const { paymentMethod = "cash" } = req.body;

    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
    if (!cart || !cart.items.length)
      return res.status(400).json({ success: false, message: "Cart is empty" });

    // Stock check
    for (const item of cart.items) {
      if (item.quantity > item.product.stock)
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${item.product.name}`,
        });
    }

    const total = cart.items.reduce((sum, i) => sum + i.quantity * i.product.price, 0);

    const order = await Order.create({
      user: req.user._id,
      items: cart.items.map(i => ({
        product: i.product._id,
        quantity: i.quantity,
        price: i.product.price,
      })),
      total,
      paymentMethod,
      status: "pending",
    });

    // Decrement stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.quantity } });
    }

    cart.items = [];
    await cart.save();

    // Send confirmation email
    try {
      const html = generateOrderConfirmationEmail(order);
      await sendEmail(req.user.email, `Order Confirmation #${order._id}`, html);
    } catch (emailError) {
      console.error("⚠️ Order email failed:", emailError.message);
    }

    await logAction(req.user, "CREATED_ORDER", order);

    res.status(201).json({ success: true, message: "Order placed successfully", order });
  } catch (error) {
    console.error("❌ createOrder error:", error.message);
    res.status(500).json({ success: false, message: "Failed to create order" });
  }
};

// ---------------------------
// Get user orders
export const getOrders = async (req, res) => {
  try {
    const { status, startDate, endDate, page = 1, limit = 10 } = req.query;
    const filter = { user: req.user._id };

    if (status) filter.status = status;
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const skip = (page - 1) * limit;

    const orders = await Order.find(filter)
      .populate("items.product", "name price images category brand")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments(filter);

    res.status(200).json({
      success: true,
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      totalPages: Math.ceil(total / limit),
      orders,
    });
  } catch (error) {
    console.error("❌ getOrders error:", error.message);
    res.status(500).json({ success: false, message: "Failed to fetch orders" });
  }
};

// ---------------------------
// Get single order
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "items.product",
      "name price images category brand"
    );

    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    if (!req.user.isAdmin && req.user._id.toString() !== order.user.toString())
      return res.status(403).json({ success: false, message: "Access denied" });

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error("❌ getOrderById error:", error.message);
    res.status(500).json({ success: false, message: "Failed to fetch order" });
  }
};

// ---------------------------
// Admin: Get all orders
export const getAllOrders = async (req, res) => {
  try {
    if (!req.user.isAdmin) return res.status(403).json({ success: false, message: "Admin access required" });

    const { status, userId, productId, startDate, endDate, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (userId) filter.user = userId;
    if (productId) filter["items.product"] = productId;
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const skip = (page - 1) * limit;

    const orders = await Order.find(filter)
      .populate("items.product", "name price images category brand user")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments(filter);

    res.status(200).json({
      success: true,
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      totalPages: Math.ceil(total / limit),
      orders,
    });
  } catch (error) {
    console.error("❌ getAllOrders error:", error.message);
    res.status(500).json({ success: false, message: "Failed to fetch all orders" });
  }
};

// ---------------------------
// Admin: Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    if (!req.user.isAdmin) return res.status(403).json({ success: false, message: "Admin access required" });

    const { status } = req.body;
    const validStatuses = ["pending", "processing", "shipped", "delivered", "cancelled"];
    if (!validStatuses.includes(status))
      return res.status(400).json({ success: false, message: "Invalid status value" });

    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    await logAction(req.user, "UPDATED_ORDER_STATUS", order, { status });

    res.status(200).json({ success: true, message: `Order status updated to ${status}`, order });
  } catch (error) {
    console.error("❌ updateOrderStatus error:", error.message);
    res.status(500).json({ success: false, message: "Failed to update order status" });
  }
};
