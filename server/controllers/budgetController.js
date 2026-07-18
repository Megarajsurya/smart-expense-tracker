const Budget = require("../models/budget");

const getBudget = async (req, res) => {
  try {
    let budget = await Budget.findOne();

    if (!budget) {
      budget = await Budget.create({ monthlyRevenue: 0, monthlyBudget: 0 });
    }

    res.status(200).json({ success: true, data: budget });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const saveBudget = async (req, res) => {
  try {
    const { monthlyRevenue, monthlyBudget } = req.body;

    let budget = await Budget.findOne();

    if (!budget) {
      budget = new Budget();
    }

    budget.monthlyRevenue = monthlyRevenue ?? budget.monthlyRevenue;
    budget.monthlyBudget = monthlyBudget ?? budget.monthlyBudget;

    await budget.save();

    res.status(200).json({ success: true, message: "Budget saved", data: budget });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getBudget, saveBudget };
