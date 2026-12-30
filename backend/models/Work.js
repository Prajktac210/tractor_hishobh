
const mongoose = require("mongoose");

const workSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true
    },

    tractorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tractor",
      required: true
    },

    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      default: null
    },

    workDate: {
      type: Date,
      required: true
    },

    workType: {
      type: String,
      enum: ["Hourly", "Per Acre"],
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 0
    },

    rate: {
      type: Number,
      required: true,
      min: 0
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },

    description: {
      type: String,
      trim: true
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Partial", "Paid"],
      default: "Pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Work", workSchema);
