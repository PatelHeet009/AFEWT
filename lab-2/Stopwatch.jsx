import React, { useState, useEffect, useRef } from 'react';

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Store the interval ID without causing re-renders
  const timerIdRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      // Start the timer and save its ID in the ref
      timerIdRef.current = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    }

    // Cleanup function: stops the timer when paused or unmounted
    return () => {
      clearInterval(timerIdRef.current);
    };
  }, [isRunning]);

  const handleReset = () => {
    setIsRunning(false);
    clearInterval(timerIdRef.current);
    setSeconds(0);
  };

  return (
    <div>
      <h2>Stopwatch</h2>
      <h1>{seconds}s</h1>

      <button onClick={() => setIsRunning(true)} disabled={isRunning}>
        Start
      </button>
      <button onClick={() => setIsRunning(false)} disabled={!isRunning}>
        Stop
      </button>
      <button onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}

export default Stopwatch;
