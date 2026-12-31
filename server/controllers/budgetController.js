const Budget = require("../models/budget");

const getBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({ owner: req.owner }).lean();
    res.json({ success: true, data: budget || { monthlyRevenue: 0, monthlyBudget: 0 } });
  } catch (_error) {
    res.status(500).json({ success: false, message: "Unable to load budget." });
  }
};

const saveBudget = async (req, res) => {
  const { monthlyRevenue, monthlyBudget } = req.body || {};
  if (![monthlyRevenue, monthlyBudget].every(n => typeof n === "number" && Number.isFinite(n) && n >= 0)) {
    return res.status(400).json({ success: false, message: "Budget and revenue must be non-negative numbers." });
  }
  try {
    const data = await Budget.findOneAndUpdate({ owner: req.owner }, { $set: { monthlyRevenue, monthlyBudget } },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }).lean();
    res.json({ success: true, message: "Budget saved", data });
  } catch (_error) {
    res.status(500).json({ success: false, message: "Unable to save budget." });
  }
};
module.exports = { getBudget, saveBudget };
