const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    googleId: { type: String, required: true },   // unique Google account ID
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ["admin", "customer"], default: "customer" },
    gender: { type: String, enum: ["male", "female"], required: true },
    hall: { type: String, required: true },       // for delivery rules
    roomNumber: { type: String },                 // optional if female
    phone: { type: String },                      // optional
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
