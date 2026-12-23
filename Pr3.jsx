import React from "react";
import useOnlineStatus from "../../hooks/useOnlineStatus";

function Pr3() {
  const online = useOnlineStatus();

  return (
    <div>
      <h2>useDebugValue Example</h2>

      <h3>
        Internet Status: {online ? "Online" : "Offline"}
      </h3>
    </div>
  );
}

export default Pr3;