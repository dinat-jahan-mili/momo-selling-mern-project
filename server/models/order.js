const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [
      {
        name: { type: String, required: true },   // e.g., "Egg Momo"
        quantity: { type: Number, required: true },
        price: { type: Number, required: true },  // total price for this item
      },
    ],
    totalPrice: { type: Number, required: true },
    deliveryType: {
      type: String,
      enum: ["room", "hallIntersection", "hallGate"],
      default: "hallGate",
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "canceled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
