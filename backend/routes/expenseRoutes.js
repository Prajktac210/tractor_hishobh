
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addExpense,
  getAllExpenses,
  updateExpense,
  deleteExpense
} = require("../controllers/expenseController");

router.use(authMiddleware);

router.post("/add", addExpense);
router.get("/", getAllExpenses);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

module.exports = router;
