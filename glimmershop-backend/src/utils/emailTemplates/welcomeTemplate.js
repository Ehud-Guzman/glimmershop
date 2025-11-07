export const welcomeTemplate = (name) => `
  <div style="
    font-family: 'Segoe UI', sans-serif;
    background: #f9f9f9;
    padding: 30px;
    border-radius: 12px;
    color: #333;
    max-width: 600px;
    margin: auto;
  ">
    <h2 style="color:#007bff;">Welcome to GlimmerShop, ${name} 💎</h2>
    <p>
      Your account has been successfully created! You can now log in and explore
      our premium collection of gadgets, accessories, and tech gear.
    </p>

    <a href="https://glimmershop.netlify.app/login"
      style="
        display:inline-block;
        margin-top:20px;
        background:#007bff;
        color:#fff;
        padding:12px 24px;
        border-radius:8px;
        text-decoration:none;
      ">
      Log In Now
    </a>

    <p style="margin-top:30px;font-size:14px;color:#888;">
      — The GlimmerShop Team 💎
    </p>
  </div>
`;
