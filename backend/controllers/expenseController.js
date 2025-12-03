import Expense from "../models/Expense.js";

export const getExpenses = async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
};

export const addExpense = async (req, res) => {
  const { title, amount, category, description, date } = req.body;
  const expense = new Expense({ title, amount, category, description, date });
  const saved = await expense.save();
  res.status(201).json(saved);
};

export const deleteExpense = async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Expense deleted" });
};
