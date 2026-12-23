import React from "react";
import useLocalStorage from "../../hooks/useLocalStorage";

function Pr2() {
  const [name, setName] = useLocalStorage("username", "");

  return (
    <div>
      <h2>useLocalStorage Example</h2>

      <input
        type="text"
        placeholder="Enter username"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h3>Username: {name}</h3>

      <p>Your name is saved in localStorage.</p>
    </div>
  );
}

export default Pr2;