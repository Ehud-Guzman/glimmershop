// src/utils/email.js
import dotenv from "dotenv";
dotenv.config();
import nodemailer from "nodemailer";
import express from "express";

import { welcomeTemplate } from "../utils/emailTemplates/welcomeTemplate.js";
import { resetPasswordTemplate } from "../utils/emailTemplates/resetPasswordTemplate.js";
import { orderConfirmationTemplate } from "../utils/emailTemplates/orderConfirmationTemplate.js";

const router = express.Router();

// --- 🧠 Debugging Info ---
console.log("🧠 Email Debug:", {
  user: process.env.EMAIL_USER,
  pass: process.env.EMAIL_PASS ? "✅ loaded" : "❌ missing",
});

// --- 📬 Setup Nodemailer Transporter ---
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_PROVIDER || "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// --- 🔍 Verify Transporter ---
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Email transporter setup failed:", error.message);
  } else {
    console.log("✅ Email transporter ready to send messages");
  }
});

// --- ✉️ Main Send Function ---
export const sendEmail = async (to, subject, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"GlimmerShop" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
    console.log(`📨 Email sent to ${to}: ${info.messageId}`);
    return info;
  } catch (error) {
    console.error("⚠️ Email sending failed:", error.message);
    throw new Error(
      "Email could not be sent. Check your .env credentials or Gmail settings."
    );
  }
};

// --- 💌 Template Helpers ---
export const generateWelcomeEmail = (userName) =>
  welcomeTemplate(userName);

export const generateResetPasswordEmail = (resetLink) =>
  resetPasswordTemplate(resetLink);

export const generateOrderConfirmationEmail = (order) =>
  orderConfirmationTemplate(order);

// --- 🧪 Test Email Route ---
router.get("/test-email", async (req, res) => {
  try {
    const testEmail = "nyamuehud@gmail.com"; // change if needed
    const html = generateWelcomeEmail("Guzman");
    await sendEmail(testEmail, "Test Welcome Email", html);
    res.status(200).json({ success: true, message: "Test email sent!" });
  } catch (error) {
    console.error("❌ Test email failed:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
