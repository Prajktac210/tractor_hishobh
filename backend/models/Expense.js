
const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    tractorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tractor",
      required: true
    },

    expenseDate: {
      type: Date,
      required: true,
      default: Date.now
    },

    expenseType: {
      type: String,
      enum: [
        "Diesel",
        "Repair",
        "Servicing",
        "Insurance",
        "Maintenance",
        "Other"
      ],
      required: true
    },

    amount: {
      type: Number,
      required: true,
      min: 1
    },

    description: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);
