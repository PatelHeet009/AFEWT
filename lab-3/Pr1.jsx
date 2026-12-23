import React from "react";
import useToggle from "../../hooks/useToggle";

function Pr1() {
  const [show, toggle] = useToggle();

  return (
    <div>
      <h2>useToggle Example</h2>

      <button onClick={toggle}>
        {show ? "Hide Panel" : "Show Panel"}
      </button>

      {show && (
        <div>
          <h3>Hello React!</h3>
        </div>
      )}
    </div>
  );
}

export default Pr1;