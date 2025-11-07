export const orderConfirmationTemplate = (name, orderId, total, items) => {
  const itemList = items
    .map(
      (item) => `
      <li style="margin-bottom: 8px;">
        <strong>${item.name}</strong> — ${item.quantity} × Ksh ${item.price.toLocaleString()}
      </li>`
    )
    .join("");

  return `
    <div style="
      font-family: 'Segoe UI', sans-serif;
      background: #f7f9fc;
      padding: 30px;
      border-radius: 12px;
      color: #333;
      max-width: 600px;
      margin: auto;
    ">
      <h2 style="color:#007bff;">Order Confirmation ✅</h2>
      <p>Hi ${name},</p>
      <p>Thanks for shopping with <strong>GlimmerShop</strong>! Your order has been confirmed.</p>
      
      <div style="background:#fff;padding:15px;border-radius:8px;margin-top:15px;">
        <p><strong>Order ID:</strong> ${orderId}</p>
        <p><strong>Total:</strong> Ksh ${total.toLocaleString()}</p>
        <ul>${itemList}</ul>
      </div>

      <p style="margin-top:20px;">
        You’ll receive another email once your order has been shipped.
      </p>

      <a href="https://glimmershop.netlify.app/orders/${orderId}"
        style="
          display:inline-block;
          margin-top:20px;
          background:#007bff;
          color:#fff;
          padding:12px 24px;
          border-radius:8px;
          text-decoration:none;
        ">
        View Order
      </a>

      <p style="margin-top:30px;font-size:14px;color:#888;">
        — The GlimmerShop Team 💎
      </p>
    </div>
  `;
};
