// src/routes/testEmail.js
import express from "express";
import { sendEmail, generateWelcomeEmail, generateResetPasswordEmail, generateOrderConfirmationEmail } from "../utils/email.js";

const router = express.Router();

// ---------- Test Welcome Email ----------
router.get("/test-email/welcome", async (req, res) => {
  try {
    const testEmail = "nyamuehud@gmail.com";
    const html = generateWelcomeEmail("Guzman");
    await sendEmail(testEmail, "Welcome to GlimmerShop 🎉", html);
    res.json({ message: "Welcome email sent successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- Test Reset Password Email ----------
router.get("/test-email/reset", async (req, res) => {
  try {
    const testEmail = "nyamuehud@gmail.com";
    const resetLink = "https://glimmershop.test/reset?token=123456"; // dummy link
    const html = generateResetPasswordEmail("Guzman", resetLink);
    await sendEmail(testEmail, "Reset Your GlimmerShop Password 🔒", html);
    res.json({ message: "Reset password email sent successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- Test Order Confirmation Email ----------
router.get("/test-email/order", async (req, res) => {
  try {
    const testEmail = "nyamuehud@gmail.com";
    const orderData = {
      id: "ORD123456",
      items: [
        { name: "Laptop", qty: 1, price: 1200 },
        { name: "Mouse", qty: 2, price: 40 },
      ],
      total: 1280,
    };
    const html = generateOrderConfirmationEmail("Guzman", orderData);
    await sendEmail(testEmail, "Your GlimmerShop Order Confirmation 💰", html);
    res.json({ message: "Order confirmation email sent successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
