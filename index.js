const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let expenses = [];

app.get("/api/expenses", (req, res) => {
  res.json(expenses);
});

app.post("/api/expenses", (req, res) => {
  const expense = req.body;
  expenses.push(expense);
  res.json({ message: "Expense added successfully!" });
});

app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
