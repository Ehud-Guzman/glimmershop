// src/app.js
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import rateLimit from "express-rate-limit";



// ✅ Routes
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import logRoutes from "./routes/logRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cart.js";
import orderRoutes from "./routes/orders.js";
import testEmailRoutes from "./routes/testEmail.js";
import categoriesRoutes from './routes/categories.js';
// ✅ Middleware
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";


import notificationRoutes from './routes/notifications.js';

const app = express();

// ---------------------------
// 🧱 Security & Global Middlewares
// ---------------------------
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin: process.env.CLIENT_URL || "*", credentials: true }));
app.use(express.json({ limit: "10mb" }));
app.use(compression());
app.use(morgan("dev"));

// Prevent NoSQL injections & XSS


// ---------------------------
// 🛡️ Rate Limiting
// ---------------------------
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: "Too many requests from this IP, please try again later.",
});
app.use("/api", apiLimiter);

// Login-specific rate limiter
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  message: "Too many login attempts, please try again after 15 minutes.",
});
app.use("/api/auth/login", loginLimiter);

// ---------------------------
// 🛣️ API Routes
// ---------------------------
app.get("/", (req, res) => {
  res.status(200).json({ message: "Welcome to GlimmerShop API 💎" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/logs", logRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api", testEmailRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/notifications', notificationRoutes);

// ---------------------------
// ⚠️ Error Handling
// ---------------------------
app.use(notFound);
app.use(errorHandler);

export default app;
