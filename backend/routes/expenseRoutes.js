import express from "express";
import Expense from "../models/Expense.js";

const router = express.Router();

// GET all expenses
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find(); // fetch all expenses
    res.json(expenses);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching expenses" });
  }
});

// POST new expense
router.post("/", async (req, res) => {
  try {
    const expense = await Expense.create(req.body);
    res.status(201).json(expense);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error adding expense" });
  }
});

// DELETE expense
router.delete("/:id", async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Expense deleted" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error deleting expense" });
  }
});

export default router;
