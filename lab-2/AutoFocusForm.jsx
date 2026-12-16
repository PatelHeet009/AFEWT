import React, { useRef, useEffect } from 'react';

function AutoFocusForm() {
  // 1. Create a reference for the first input
  const firstInputRef = useRef(null);

  // 2. Focus the input once when the component mounts
  useEffect(() => {
    firstInputRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Form submitted!');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>First Name: </label>
        {/* 3. Attach the ref to the first input */}
        <input 
          type="text" 
          ref={firstInputRef} 
          placeholder="Type here..." 
        />
      </div>

      <div>
        <label>Email: </label>
        <input 
          type="email" 
          placeholder="Enter email..." 
        />
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default AutoFocusForm;
