const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema(
  {
    monthlyRevenue: {
      type: Number,
      default: 0,
    },
    monthlyBudget: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Budget", budgetSchema);
