import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = () => {
    if (name === "" || amount === "") return;

    const newExpense = {
      name,
      amount: parseFloat(amount)
    };

    setExpenses([...expenses, newExpense]);
    setName("");
    setAmount("");
  };

  const deleteExpense = (index) => {
    const newExpenses = expenses.filter((_, i) => i !== index);
    setExpenses(newExpenses);
  };

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="container">

      <h1>Expense Tracker</h1>

      <div className="input-section">

        <input
          type="text"
          placeholder="Expense name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={addExpense}>Add</button>

      </div>

      <h3>Total: R{total}</h3>

      <ul>
        {expenses.map((expense, index) => (
          <li key={index}>
            {expense.name} - R{expense.amount}
            <button onClick={() => deleteExpense(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;