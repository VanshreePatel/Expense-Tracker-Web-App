const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let transactions = [];

app.get('/transactions', (req, res) => {
  res.json(transactions);
});

app.post('/transactions', (req, res) => {
  const newTransaction = req.body;
  transactions.push(newTransaction);
  res.json({ message: 'Added!', data: newTransaction });
});

app.listen(5000, () => console.log('Server running on port 5000'));

