import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    refreshToken: {
      type: String,
      default: null,
    },
    // Add notification settings here
    notificationSettings: {
      email: {
        orders: { type: Boolean, default: true },
        promotions: { type: Boolean, default: true },
        security: { type: Boolean, default: true },
        productUpdates: { type: Boolean, default: false }
      },
      push: {
        orders: { type: Boolean, default: true },
        promotions: { type: Boolean, default: false },
        security: { type: Boolean, default: true },
        productUpdates: { type: Boolean, default: true }
      },
      sms: {
        orders: { type: Boolean, default: false },
        promotions: { type: Boolean, default: false },
        security: { type: Boolean, default: true },
        productUpdates: { type: Boolean, default: false }
      }
    }
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password for login
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;