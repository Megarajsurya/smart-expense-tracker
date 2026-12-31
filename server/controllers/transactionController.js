const Transaction = require("../models/transaction");

const getTransactions = async (req, res) => {
  try {
    const data = await Transaction.find({ owner: req.owner }).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data });
  } catch (_error) {
    res.status(500).json({ success: false, message: "Unable to load transactions." });
  }
};

const addTransaction = async (req, res) => {
  const { title, amount, type, category, description = "", date } = req.body || {};
  if (typeof title !== "string" || !title.trim() || title.length > 150 ||
      typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0 ||
      !["income", "expense"].includes(type) ||
      typeof category !== "string" || !category.trim() || category.length > 100 ||
      typeof description !== "string" || description.length > 1000 ||
      !date || !Number.isFinite(new Date(date).getTime())) {
    return res.status(400).json({ success: false, message: "Enter a valid title, positive amount, category and date." });
  }
  try {
    const saved = await Transaction.create({ owner: req.owner, title, amount, type, category, description, date });
    const data = saved.toObject();
    delete data.owner;
    res.status(201).json({ success: true, message: "Transaction added successfully", data });
  } catch (_error) {
    res.status(500).json({ success: false, message: "Unable to save transaction." });
  }
};

const deleteTransaction = async (req, res) => {
  if (!/^[a-f0-9]{24}$/i.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid transaction." });
  try {
    const result = await Transaction.deleteOne({ _id: req.params.id, owner: req.owner });
    if (!result.deletedCount) return res.status(404).json({ success: false, message: "Transaction not found." });
    res.json({ success: true, message: "Transaction deleted." });
  } catch (_error) {
    res.status(500).json({ success: false, message: "Unable to delete transaction." });
  }
};
module.exports = { getTransactions, addTransaction, deleteTransaction };
