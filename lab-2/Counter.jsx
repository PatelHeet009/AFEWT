import React, { useState } from 'react';

function Counter() {
  // Initialize state to 0
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(prev => prev + 1)} style={button}>
        Increment (+)
      </button>
      <button onClick={() => setCount(prev => prev - 1)} style={button}>
        Decrement (-)
      </button>
      <button onClick={() => setCount(0)} style={button}>
        Reset
      </button>
    </div>
  );
}

// Simple inline styles for the buttons
const button = {
  margin: '0 8px',
  padding: '10px 18px',
  fontSize: '16px',
  cursor: 'pointer',
};

export default Counter;