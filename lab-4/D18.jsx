
import React, { useActionState } from "react";

function greetingAction(previousState, formData) {
  const name = formData.get("name");

  return "Hello, " + name + "!";
}

function D18() {
  const [message, formAction] =
    useActionState(greetingAction, "");

  return (
    <div>
      <h2>Greeting Form</h2>

      <form action={formAction}>
        <input
          type="text"
          name="name"
          placeholder="Enter Your Name"
          required
        />

        <button type="submit">
          Greet
        </button>
      </form>

      <h3>{message}</h3>
    </div>
  );
}

export default D18;
