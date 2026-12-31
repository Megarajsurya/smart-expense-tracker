const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema(
  {
    owner: { type: String, required: true, unique: true, sparse: true, select: false },
    monthlyRevenue: {
      type: Number,
      default: 0,
      min: 0,
    },
    monthlyBudget: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Budget", budgetSchema);
