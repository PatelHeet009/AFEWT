
import React, { useActionState } from "react";

async function feedbackAction(previousState, formData) {

  const feedback = formData.get("feedback");

  await new Promise(resolve =>
    setTimeout(resolve, 1000)
  );

  return "Feedback Submitted Successfully!";
}

function D19() {
  const [message, formAction] =
    useActionState(feedbackAction, "");

  return (
    <div>
      <h2>Feedback Form</h2>

      <form action={formAction}>
        <textarea
          name="feedback"
          placeholder="Enter Your Feedback"
          required
        />

        <button type="submit">
          Submit Feedback
        </button>
      </form>

      <h3>{message}</h3>
    </div>
  );
}

export default D19;
