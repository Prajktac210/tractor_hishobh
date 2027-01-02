
const Expense = require("../models/Expense");
const Tractor = require("../models/Tractor");

// ADD EXPENSE
exports.addExpense = async (req, res) => {
  try {
    const {
      tractorId,
      expenseDate,
      expenseType,
      amount,
      description
    } = req.body;

    if (!tractorId || !expenseType || amount === undefined || amount === "") {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields"
      });
    }

    const tractor = await Tractor.findOne({
      _id: tractorId,
      ownerId: req.user.id
    });

    if (!tractor) {
      return res.status(404).json({
        success: false,
        message: "Tractor not found"
      });
    }

    const expense = await Expense.create({
      ownerId: req.user.id,
      tractorId,
      expenseDate: expenseDate || Date.now(),
      expenseType,
      amount: Number(amount),
      description
    });

    res.status(201).json({
      success: true,
      message: "Expense added successfully",
      expense
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL EXPENSES
exports.getAllExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({
      ownerId: req.user.id
    })
      .populate("tractorId", "tractorName brand model registrationNumber")
      .sort({ expenseDate: -1 });

    res.status(200).json({
      success: true,
      count: expenses.length,
      expenses
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE EXPENSE
exports.updateExpense = async (req, res) => {
  try {
    const {
      tractorId,
      expenseDate,
      expenseType,
      amount,
      description
    } = req.body;

    const expense = await Expense.findOne({
      _id: req.params.id,
      ownerId: req.user.id
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found"
      });
    }

    if (tractorId) {
      const tractor = await Tractor.findOne({
        _id: tractorId,
        ownerId: req.user.id
      });

      if (!tractor) {
        return res.status(404).json({
          success: false,
          message: "Tractor not found"
        });
      }

      expense.tractorId = tractorId;
    }

    if (expenseDate) expense.expenseDate = expenseDate;
    if (expenseType) expense.expenseType = expenseType;

    if (amount !== undefined) {
      if (Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
        return res.status(400).json({
          success: false,
          message: "Amount must be greater than zero"
        });
      }

      expense.amount = Number(amount);
    }

    if (description !== undefined) {
      expense.description = description;
    }

    await expense.save();

    res.status(200).json({
      success: true,
      message: "Expense updated successfully",
      expense
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE EXPENSE
exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      ownerId: req.user.id
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Expense deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
