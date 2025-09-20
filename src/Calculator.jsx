import React, { useState } from 'react';
import './Calculator.css';

function safeEval(expr){
  // allow only digits, operators, parentheses and dot and spaces
  // this is simple sanitization for local project use only.
  if (!/^[0-9+\-*/().\s]+$/.test(expr)) throw new Error('Invalid characters');
  // Prevent expressions like "2++2" being an issue is okay — JS will throw.
  // Use Function to evaluate in a safer scope than eval()
  // Note: for production use, prefer a proper parser library (mathjs).
  // eslint-disable-next-line no-new-func
  return Function(`'use strict'; return (${expr})`)();
}

export default function Calculator(){
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState(null);

  const insert = (value) => {
    // prevent starting expression with * or /
    if (expr === '' && (value === '*' || value === '/')) return;
    setExpr(prev => prev + value);
  };

  const clearAll = () => {
    setExpr('');
    setResult(null);
  };

  const del = () => {
    setExpr(prev => prev.slice(0, -1));
  };

  const calculate = () => {
  try {
    // Evaluate expression with precedence
    const res = safeEval(expr || '0');
    setResult(res);
  } catch (e) {
    console.error(e);
    setResult('Error');
  }
};


  const handleEqual = () => {
    calculate();
  };

  const handleQuickEval = () => {
    // show live evaluation without committing result
    try {
      const r = safeEval(expr || '0');
      setResult(r);
    } catch {
      setResult(null);
    }
  };

  return (
    <div className="calculator-wrap">
      <div className="display">
        <div className="small">{result !== null ? `(${result})` : ''}</div>
        <div className="expression">{expr || '0'}</div>
      </div>

      <div className="ops-row">
        <button className="op" onClick={() => insert('/')}>/</button>
        <button className="op" onClick={() => insert('*')}>*</button>
        <button className="op" onClick={() => insert('+')}>+</button>
        <button className="op" onClick={() => insert('-')}>-</button>
        <button className="op del" onClick={del}>DEL</button>
      </div>

      <div className="pad">
        <button onClick={() => insert('1')}>1</button>
        <button onClick={() => insert('2')}>2</button>
        <button onClick={() => insert('3')}>3</button>

        <button onClick={() => insert('4')}>4</button>
        <button onClick={() => insert('5')}>5</button>
        <button onClick={() => insert('6')}>6</button>

        <button onClick={() => insert('7')}>7</button>
        <button onClick={() => insert('8')}>8</button>
        <button onClick={() => insert('9')}>9</button>

        <button onClick={() => insert('0')}>0</button>
        <button onClick={() => insert('.')}>.</button>
        <button className="equal" onClick={handleEqual}>=</button>
      </div>

      <div className="bottom-row">
        <button className="clear" onClick={clearAll}>C</button>
        <button className="eval" onClick={handleQuickEval}>Eval</button>
      </div>
    </div>
  );
}
