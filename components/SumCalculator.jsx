import React, { useState } from "react";
import "./SumCalculator.css";

const SumCalculator = () => {
  const [number1, setNumber1] = useState("");
  const [number2, setNumber2] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    if (number1.trim() === "" || number2.trim() === "") {
      setError("⚠️ Please enter both numbers.");
      setResult(null);
      return;
    }

    const num1 = parseFloat(number1);
    const num2 = parseFloat(number2);

    if (isNaN(num1) || isNaN(num2)) {
      setError("🚫 Invalid input. Please enter valid numbers.");
      setResult(null);
      return;
    }

    setError("");
    setResult(num1 + num2);
  };

  return (
    <div className="calculator-container">
      <h2>🧮 Sum Calculator</h2>

      <div className="input-group">
        <label>Number 1:</label>
        <input
          type="text"
          value={number1}
          onChange={(e) => setNumber1(e.target.value)}
          placeholder="Enter first number"
        />
      </div>

      <div className="input-group">
        <label>Number 2:</label>
        <input
          type="text"
          value={number2}
          onChange={(e) => setNumber2(e.target.value)}
          placeholder="Enter second number"
        />
      </div>

      <button onClick={handleCalculate}>Calculate Sum</button>

      {error && <p className="error">{error}</p>}
      {result !== null && !error && <p className="result">Result: {result}</p>}
    </div>
  );
};

export default SumCalculator;
