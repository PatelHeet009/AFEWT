import React, { useState } from 'react';

function D17() {
  const [submittedEmail, setSubmittedEmail] = useState('');

  function handleSubmit(event) {
    event.preventDefault(); // Prevents the page from reloading
    const formData = new FormData(event.target);
    const email = formData.get('email');
    
    setSubmittedEmail(email);
    alert('Subscribed Successfully: ' + email);
  }

  return (
    <div>
      <h2>Subscribe Form</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          name="email" 
          placeholder="Enter Email" 
          required 
        />
        <button type="submit">Subscribe</button>
      </form>
      
      {submittedEmail && <p>Subscribed with: {submittedEmail}</p>}
    </div>
  );
}

export default D17;
