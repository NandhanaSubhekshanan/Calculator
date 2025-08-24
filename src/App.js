import React, { useState } from "react";
import "./App.css"; // for styling

function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  // Handle button click
  const handleClick = (value) => {
    setInput(input + value);
  };

  // Clear input
  const clearInput = () => {
    setInput("");
    setResult("");
  };

  // Backspace
  const backspace = () => {
    setInput(input.slice(0, -1));
  };

  // Calculate result
  const calculate = () => {
    try {
      let evalResult = eval(input); // ⚠️ Simple evaluation
      setResult(evalResult);
    } catch (err) {
      setResult("Error");
    }
  };

  return (
    <div className="calculator">
      <h1>Scientific Calculator</h1>

      <div className="display">
        <div className="input">{input}</div>
        <div className="result">{result}</div>
      </div>

      <div className="buttons">
        {/* Number & operators */}
        {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","+"].map((btn) => (
          <button
            key={btn}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}

        {/* Extra functions */}
        <button className="equal-btn" onClick={calculate}>=</button>
        <button className="clear-btn" onClick={clearInput}>C</button>
        <button className="backspace-btn" onClick={backspace}>⌫</button>
        <button className="brack-btn" onClick={() => handleClick("(")}>(</button>
        <button className="brack-btn" onClick={() => handleClick(")")}>)</button>
        <button onClick={() => handleClick("Math.sqrt(")}>√</button>
        <button onClick={() => handleClick("Math.sin(")}>sin</button>
        <button onClick={() => handleClick("Math.cos(")}>cos</button>
        <button onClick={() => handleClick("Math.tan(")}>tan</button>
        <button onClick={() => handleClick("Math.log(")}>log</button>
        <button onClick={() => handleClick("Math.exp(")}>exp</button>
        <button onClick={() => handleClick("**")}>^</button>
        <button onClick={() => handleClick("Math.PI")}>π</button>
        
        {/* String functions */}
        <h3>String Functions</h3>
  
        <button className="str-func" onClick={() => handleClick('"hello".length')}>length</button>
        <button className="str-func" onClick={() => handleClick('"hello".toUpperCase()')}>upper</button>
        <button className="str-func" onClick={() => handleClick('"hello".toLowerCase()')}>lower</button>
        <button className="str-func" onClick={() => handleClick('"hello".charAt(1)')}>char</button>
        <button className="str-func" onClick={() => handleClick('"hello".concat(" world")')}>concat</button>
        <button className="str-func" onClick={() => handleClick('"hello".slice(0,3)')}>slice</button>
        <button className="str-func" onClick={() => handleClick('"hello".replace("he","yo")')}>replace</button>
        <button className="str-func" onClick={() => handleClick('"hello".includes("he")')}>includes</button>

      </div>
    </div>
  );
}

export default Calculator;
