
import React from "react";
import SubmitButton from "../../hooks/SubmitButton";


async function submitAction(formData) {

  await new Promise(resolve =>
    setTimeout(resolve, 2000)
  );

  alert("Form Submitted Successfully!");
}

function D20() {

  return (
    <div>
      <h2>Submit Form</h2>

      <form action={submitAction}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          required
        />

        <SubmitButton/>

      </form>
    </div>
  );
}

export default D20;
