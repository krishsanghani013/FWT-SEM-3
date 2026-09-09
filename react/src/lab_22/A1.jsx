import React, { useState } from "react";
function A1() {
  const [display, setDisplay] = useState("");

  const clickButton = (value) => {
    setDisplay(display + value);
  };

  const calculate = () => {
    try {
      setDisplay(eval(display));
    } catch {
      setDisplay("Error");
    }
  };
  const clear = () => {
    setDisplay("");
  };
  const deleteLast = () => {
    setDisplay(display.slice(0, -1));
  };
  return (
    <div className="calculator-page">
      <style>{`
        .calculator-page {
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 24px;
          background: #eef2f7;
          font-family: Arial, sans-serif;
        }

        .calculator {
          width: min(100%, 320px);
          padding: 24px;
          border-radius: 16px;
          background: #1f2937;
          box-shadow: 0 16px 35px rgba(15, 23, 42, 0.2);
        }

        .calculator-title {
          margin: 0 0 18px;
          color: #f8fafc;
          text-align: center;
          font-size: 24px;
        }

        .calculator-display {
          box-sizing: border-box;
          width: 100%;
          margin-bottom: 16px;
          padding: 12px;
          border: 0;
          border-radius: 8px;
          background: #f8fafc;
          color: #111827;
          font-size: 26px;
          text-align: right;
        }

        .calculator-keypad {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }

        .calculator-button {
          min-height: 52px;
          border: 0;
          border-radius: 8px;
          background: #475569;
          color: #f8fafc;
          cursor: pointer;
          font-size: 20px;
          transition: background 0.15s, transform 0.15s;
        }

        .calculator-button:hover {
          background: #64748b;
        }

        .calculator-button:active {
          transform: scale(0.96);
        }

        .operator-button {
          background: #0f766e;
        }

        .operator-button:hover {
          background: #0d9488;
        }

        .equals-button {
          background: #ea580c;
        }

        .equals-button:hover {
          background: #f97316;
        }

        .action-button {
          grid-column: span 2;
          background: #64748b;
          font-size: 16px;
        }

        .clear-button {
          background: #be123c;
        }

        .clear-button:hover {
          background: #e11d48;
        }
      `}</style>
      <div className="calculator">
        <h2 className="calculator-title">Calculator</h2>
        <input className="calculator-display" type="text" value={display} readOnly />
        <div className="calculator-keypad">
          <button className="calculator-button" onClick={() => clickButton("7")}>7</button>
          <button className="calculator-button" onClick={() => clickButton("8")}>8</button>
          <button className="calculator-button" onClick={() => clickButton("9")}>9</button>
          <button className="calculator-button operator-button" onClick={() => clickButton("/")}>/</button>
          <button className="calculator-button" onClick={() => clickButton("4")}>4</button>
          <button className="calculator-button" onClick={() => clickButton("5")}>5</button>
          <button className="calculator-button" onClick={() => clickButton("6")}>6</button>
          <button className="calculator-button operator-button" onClick={() => clickButton("*")}>*</button>
          <button className="calculator-button" onClick={() => clickButton("1")}>1</button>
          <button className="calculator-button" onClick={() => clickButton("2")}>2</button>
          <button className="calculator-button" onClick={() => clickButton("3")}>3</button>
          <button className="calculator-button operator-button" onClick={() => clickButton("-")}>-</button>
          <button className="calculator-button" onClick={() => clickButton("0")}>0</button>
          <button className="calculator-button" onClick={() => clickButton(".")}>.</button>
          <button className="calculator-button equals-button" onClick={calculate}>=</button>
          <button className="calculator-button operator-button" onClick={() => clickButton("+")}>+</button>
          <button className="calculator-button action-button" onClick={deleteLast}>Delete</button>
          <button className="calculator-button action-button clear-button" onClick={clear}>Clear</button>
        </div>
      </div>
    </div>
  );
}
export default A1;
