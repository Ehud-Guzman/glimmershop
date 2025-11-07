export const resetPasswordTemplate = (name, resetLink) => `
  <div style="
    font-family: 'Segoe UI', sans-serif;
    background: #f7f9fc;
    padding: 30px;
    border-radius: 12px;
    color: #333;
    max-width: 600px;
    margin: auto;
  ">
    <h2 style="color:#007bff;">Password Reset Request 🔐</h2>
    <p>Hi ${name},</p>
    <p>We received a request to reset your password for your GlimmerShop account.</p>
    <p>Click the button below to reset it:</p>

    <a href="${resetLink}"
      style="
        display:inline-block;
        margin-top:15px;
        background:#007bff;
        color:#fff;
        padding:12px 24px;
        border-radius:8px;
        text-decoration:none;
      ">
      Reset Password
    </a>

    <p style="margin-top:25px;font-size:14px;color:#666;">
      If you didn't request this, you can safely ignore this email.
    </p>

    <p style="margin-top:20px;font-size:14px;color:#888;">
      — The GlimmerShop Security Team 💎
    </p>
  </div>
`;
