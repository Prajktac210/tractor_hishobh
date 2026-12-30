
const mongoose = require("mongoose");

const tractorSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User"
    },
    tractorName: {
      type: String,
      required: true
    },
    brand: {
      type: String,
      required: true
    },
    model: {
      type: String,
      required: true
    },
    registrationNumber: {
      type: String,
      required: true,
      unique: true
    },
    horsepower: {
      type: Number
    },
    purchaseDate: {
      type: Date
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Tractor", tractorSchema);
