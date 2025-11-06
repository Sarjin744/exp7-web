import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [income, setIncome] = useState("");
  const [rent, setRent] = useState("");
  const [food, setFood] = useState("");
  const [transport, setTransport] = useState("");
  const [others, setOthers] = useState("");
  const [balance, setBalance] = useState(null);
  const [message, setMessage] = useState("");
  const [color, setColor] = useState("");

  const calculateBalance = () => {
    if (!income || !rent || !food || !transport || !others) {
      alert("⚠️ Please fill all fields before calculating!");
      return;
    }

    if (
      income < 0 ||
      rent < 0 ||
      food < 0 ||
      transport < 0 ||
      others < 0
    ) {
      alert("⚠️ All values must be positive!");
      return;
    }

    const totalExpenses =
      parseFloat(rent) +
      parseFloat(food) +
      parseFloat(transport) +
      parseFloat(others);
    const remaining = parseFloat(income) - totalExpenses;

    setBalance(remaining);

    if (remaining < 0) {
      setMessage("⚠️ You are overspending!");
      setColor("text-danger fw-bold");
    } else {
      setMessage("✅ Good job managing your expenses!");
      setColor("text-success fw-bold");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center text-primary mb-4">
          💰 Budget Calculator App
        </h2>

        <div className="mb-3">
          <label className="form-label">Monthly Income:</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter monthly income"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Rent / EMI:</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter rent or EMI amount"
            value={rent}
            onChange={(e) => setRent(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Food Expenses:</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter food expenses"
            value={food}
            onChange={(e) => setFood(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Transport Expenses:</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter transport expenses"
            value={transport}
            onChange={(e) => setTransport(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Other Expenses:</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter other expenses"
            value={others}
            onChange={(e) => setOthers(e.target.value)}
          />
        </div>

        <button className="btn btn-success w-100" onClick={calculateBalance}>
          Calculate Balance
        </button>

        {balance !== null && (
          <div className="text-center mt-4">
            <h4 className={color}>Remaining Balance: ₹{balance.toFixed(2)}</h4>
            <p className={color}>{message}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
