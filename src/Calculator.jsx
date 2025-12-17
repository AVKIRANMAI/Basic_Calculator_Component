import React, { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operation, setOperation] = useState("Add");
  const [results, setResults] = useState([]);

  const handleCalculate = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    let result = 0;

    if (isNaN(a) || isNaN(b)) {
      alert("Please enter valid numbers");
      return;
    }

    switch (operation) {
      case "Add":
        result = a + b;
        break;
      case "Subtract":
        result = a - b;
        break;
      case "Multiply":
        result = a * b;
        break;
      default:
        break;
    }

    // Append new result to results array
    setResults([...results, `${a} ${operation} ${b} = ${result}`]);
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", width: "300px" }}>
      <h2>Basic Calculator</h2>

      {/* Input fields */}
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        placeholder="Enter first number"
      />
      <br /><br />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        placeholder="Enter second number"
      />
      <br /><br />

      {/* Dropdown */}
      <select value={operation} onChange={(e) => setOperation(e.target.value)}>
        <option value="Add">Add</option>
        <option value="Subtract">Subtract</option>
        <option value="Multiply">Multiply</option>
      </select>
      <br /><br />

      {/* Button */}
      <button onClick={handleCalculate}>Perform Action</button>

      {/* Results */}
      <div style={{ marginTop: "20px" }}>
        <h3>Results:</h3>
        <ul>
          {results.map((res, index) => (
            <li key={index}>{res}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Calculator;
