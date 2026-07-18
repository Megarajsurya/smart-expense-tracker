const express = require("express");
const router = express.Router();

const { addTransaction } = require("../controllers/transactionController");

// POST /api/transactions
router.post("/", addTransaction);

module.exports = router;