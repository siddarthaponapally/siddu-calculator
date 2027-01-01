
import { useState } from "react";
import { evaluate } from "mathjs";
import "./App.css";

const App = () => {
  
  const [display, setDisplay] = useState("0");
  const [result, setResult] = useState("");
  const [mode, setMode] = useState("DEG");
  const [answer, setAnswer] = useState(0);

  const buttons = [
    "2nd", "DEG", "AC", "DEL", "÷",
    "sin", "cos", "tan", "√", "×",
    "sin⁻¹", "cos⁻¹", "tan⁻¹", "x²", "−",
    "log", "ln", "xʸ", "x³", "+",
    "(", ")", "π", "e", "%",
    "7", "8", "9", "n!", "/",
    "4", "5", "6", "Ans", "=",
    "1", "2", "3", "0", "."
  ];

  const handleClick = (value) => {
    if (value === "AC") {
      setDisplay("0");
      setResult("");
      return;
    }

    if (value === "DEL") {
      setDisplay((prev) =>
        prev.length > 1 ? prev.slice(0, -1) : "0"
      );
      return;
    }

    if (value === "DEG") {
      setMode("RAD");
      return;
    }

    if (value === "RAD") {
      setMode("DEG");
      return;
    }

    if (value === "=") {
      try {
        const toRadians = (x) =>
          mode === "DEG" ? (x * Math.PI) / 180 : x;

        const toDegrees = (x) =>
          mode === "DEG" ? (x * 180) / Math.PI : x;

        const scope = {
          sin: (x) => Math.sin(toRadians(x)),
          cos: (x) => Math.cos(toRadians(x)),
          tan: (x) => Math.tan(toRadians(x)),
          asin: (x) => toDegrees(Math.asin(x)),
          acos: (x) => toDegrees(Math.acos(x)),
          atan: (x) => toDegrees(Math.atan(x)),
          ans: answer
        };

        const calculated = evaluate(display, scope);

        if (!Number.isFinite(calculated)) {
          throw new Error("Invalid calculation");
        }

        const formatted = Number(calculated.toPrecision(12));

        setResult(String(formatted));
        setAnswer(formatted);
        setDisplay(String(formatted));
      } catch {
        setResult("Error");
      }

      return;
    }

    const operators = {
      "÷": "/",
      "×": "*",
      "−": "-",
      "+": "+"
    };

    if (operators[value]) {
      setDisplay((prev) =>
        prev === "0" ? operators[value] : prev + operators[value]
      );
      return;
    }

    const scientific = {
      "sin": "sin(",
      "cos": "cos(",
      "tan": "tan(",
      "sin⁻¹": "asin(",
      "cos⁻¹": "acos(",
      "tan⁻¹": "atan(",
      "√": "sqrt(",
      "log": "log10(",
      "ln": "log(",
      "x²": "^2",
      "x³": "^3",
      "xʸ": "^",
      "n!": "!",
      "π": "pi",
      "e": "e",
      "%": "/100",
      "Ans": String(answer)
    };

    const input = scientific[value] || value;

    setDisplay((prev) =>
      prev === "0" && ![".", "^", "!", "/100"].includes(input)
        ? input
        : prev + input
    );

    setResult("");
  };

  return (
    <div className="page">
      <div className="calculator">

        <div className="header">
          <h2>Scientific Calculator</h2>
          <button
            className="mode"
            onClick={() =>
              setMode(mode === "DEG" ? "RAD" : "DEG")
            }
          >
            {mode}
          </button>
        </div>

        <div className="screen">
          <div className="expression">{display}</div>
          <div className="result">{result || "0"}</div>
        </div>

        <div className="button-grid">
          {buttons.map((btn, index) => (
            <button
              key={index}
              onClick={() => handleClick(btn)}
              className={`
                ${["+", "−", "×", "÷", "=", "xʸ"].includes(btn)
                  ? "operator" : ""}
                ${["AC", "DEL"].includes(btn) ? "clear" : ""}
                ${["sin", "cos", "tan", "sin⁻¹",
                  "cos⁻¹", "tan⁻¹", "log", "ln",
                  "√", "x²", "x³", "n!"].includes(btn)
                  ? "scientific" : ""}
                ${btn === "=" ? "equal" : ""}
              `}
            >
              {btn}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;
