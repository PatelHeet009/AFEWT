import React, { useState, useEffect, useRef } from 'react';

function PreviousCounter() {
  const [count, setCount] = useState(0);
  
  // 1. Create a ref to store the previous value
  const prevCountRef = useRef(null);

  // 2. Update the ref AFTER the component renders with the current count
  useEffect(() => {
    prevCountRef.current = count;
  }, [count]);

  return (
    <div>
      <h2>Counter Tracker</h2>
      <p>Current Value: <strong>{count}</strong></p>
      <p>Previous Value: <strong>{prevCountRef.current ?? 'None'}</strong></p>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

export default PreviousCounter;
