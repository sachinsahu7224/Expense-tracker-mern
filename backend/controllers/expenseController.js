const Expense = require("../models/Expense");

const getExpenses = async (req, res) => {
  const expenses = await Expense.find({ user: req.user });
  res.json(expenses);
};

const addExpense = async (req, res) => {
  const { title, amount, category } = req.body;
  const expense = await Expense.create({ user: req.user, title, amount, category });
  res.status(201).json(expense);
};

const deleteExpense = async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  if (!expense) return res.status(404).json({ message: "Expense not found" });

  await expense.deleteOne();
  res.json({ message: "Expense deleted successfully" });
};

module.exports = { getExpenses, addExpense, deleteExpense };
