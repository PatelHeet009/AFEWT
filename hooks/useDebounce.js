import { useState, useEffect, useDebugValue } from "react";

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  useDebugValue(debouncedValue);

  return debouncedValue;
}

export default useDebounce;